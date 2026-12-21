import {updateKartEffects} from './kartEffects';
import {SPEED_MULT} from '../../../src/games/kart-speeds.js';
import {RenderBudget} from '../../render-budget.js';
import {queuePadEdges,consumeItemEdges, type PadEdges} from './padEdges';
import {wrongWay,WRONG_WAY_DELAY} from './drivingFeedback';
import {WrongWayAudio} from './wrongWayAudio';
import {updateRaceHud} from './raceHud';
import {animateDriverReaction} from './driverAnimation';
import { createGlider } from './courseFeatures';
import { TimeTrial, trialKey } from './timeTrial';
import ITEM_IMAGES from '../../../public/kart-items.json';
import { ITEM_NAMES, createItemModel } from './itemModels';
import { DRIVERS, resolveDriver } from '../../../src/games/kart-roster.js';
import * as THREE from 'three';
import { RacerConfig, RacerState, InputState } from '../types';
import { TrackSystem } from './track';
import { createKartMesh, KartMeshHandles } from './kartModel';
import { ParticleSystem } from './particles';
import { KartPhysicsEngine } from './kartPhysics';
import { AIController } from './aiController';
import { CameraController } from './camera';
import { soundEngine, voicePan } from './audio';
import { ItemSystem, ItemEvent, ItemKind } from './items';
import { courseById } from './tracks';
import { sfx } from './sfx';
import {DriverVoiceDirector,type DriverCall} from './driverVoice';
import { TrackMusic, preloadCourseTrack } from './music';
import { applyCartoonStyle, blobShadow, toonify, toonGradient, BoostPad } from './style';
import { configureArtRenderer, addArtLighting } from './artDirection';
import {animateHeroDriver} from './heroAssets';

// One TV, up to four players on phones, split screen like a console kart racer.
// The race runs here on the TV; phones only send their controls.

export interface CouchPlayer { id: string; name: string; color: string; topper?: string; driver?: string; stats?: { spd: number; acc: number; hnd: number } }
export interface PadInput { steer: number; gas: boolean; brake: boolean; drift: boolean; item: boolean; aim?: 'front' | 'back' }
export interface CouchResult { id: string; name: string; color: string; human: boolean; rank: number; time: number | null; bestLap: number | null }
export interface CouchOptions {
  players: CouchPlayer[];
  laps?: number;
  items?: boolean;
  course?: string; // meadow | sunset | frosty | neon
  speed?: 'chill' | 'fast' | 'turbo';
  cpus?: boolean; // false for Time Trial
  quality?: 'low' | 'high';
  music?: boolean; // force music in autopilot/demo
  inputTimeoutMs?: number; // zero for local event-driven controls
  practice?: boolean; // local testing never writes Time Trial records
  autopilot?: boolean; // demo / attract mode: the computer drives the player karts too
  onFinish?: (results: CouchResult[]) => void;
  onCelebration?: () => void; // TV owns victory music so it survives engine disposal
  onEvent?: (e: ItemEvent | { type: string; racer: string; lap?: number; rank?: number; final?: boolean; level?: number }) => void;
}

const CPU = DRIVERS.map(d => ({ ...d, accent: '#ffffff' }));
function tune(spd: number, acc: number, hnd: number, mult: number) {
  return { weight: spd >= 5 ? 3 : acc >= 5 ? 1 : 2, topSpeed: (41.5 + (spd - 3) * 1.1) * mult, acceleration: (30 + (acc - 3) * 2.6) * mult, handling: (3.2 + (hnd - 3) * 0.18) * (mult > 1 ? 1.08 : 1) };
}
const TOPPERS = ['cap', 'cat', 'bunny', 'crown', 'horns', 'bow', 'antenna'];
const GRID = 8;

const ICONS = Object.fromEntries(Object.entries(ITEM_IMAGES).map(([id, src]) => [id, '<img src="' + src + '" alt="' + (ITEM_NAMES[id as ItemKind] || 'Item') + '" style="display:block;width:100%;height:100%;object-fit:contain"/>'])) as Record<ItemKind, string>;

const ITEM_LABEL: Record<string, [string, string]> = {
  banana: ['Banana', 'drop behind'], green: ['Green Shell', 'fires straight'], red: ['Red Shell', 'chases next kart'],
  blue: ['Spiny Shell', 'hits 1st place'], boost: ['Mushroom', 'speed burst'], star: ['Super Star', 'unstoppable'],
  bolt: ['Lightning', 'shrinks everyone'], fake: ['Fake Item Box', 'fake item box'], coin: ['Coins', 'more top speed'],
  horn: ['Super Horn', 'blast nearby'], bomb: ['Bob-omb', 'throw · explodes'], ink: ['Blooper', 'blinds leaders'],
  golden: ['Golden Mushroom', 'boost spam 7s'], ride: ['Bullet Bill', 'auto-drive fast'], ghost: ['Boo', 'steal an item'],
};
function ordinal(n: number) { return n + (n === 1 ? 'st' : n === 2 ? 'nd' : n === 3 ? 'rd' : 'th'); }
function fmtTime(t: number | null) {
  if (t == null) return '--';
  const m = Math.floor(t / 60);
  const s = t - m * 60;
  return m + ':' + (s < 10 ? '0' : '') + s.toFixed(1);
}

interface Racer {
  state: RacerState;
  handles: KartMeshHandles;
  ai?: AIController;
  human?: PadEdges & { lastInputAt?:number; disconnected?:boolean; awayFor?:number; wrongWayTime?:number; rescueAt?:number; idx: number; cam: CameraController; pad: PadInput; itemWas: boolean; gasAt: number; hud: HTMLElement; map: HTMLCanvasElement; banner: HTMLElement; ink: HTMLElement; edge?: HTMLElement; lastWall?: number; whooshAt?: number; finishedShown: boolean; skipWas?: boolean; lastRank?: number; lastBump?: number; driftLvl?: number; wasDrifting?: boolean; onDirt?: boolean; rankCalm?: number };
}

export class CouchEngine {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private track: TrackSystem;
  private particles = new ParticleSystem();
  private physics: KartPhysicsEngine;
  private items: ItemSystem | null = null;
  private racers: Racer[] = [];
  private humans: Racer[] = [];
  private overview: CameraController; // fills the spare quarter with 3 players
  private overlay: HTMLElement;
  private banner: HTMLElement;
  private clock = new THREE.Clock(false);
  private raf = 0;
  private phase: 'intro' | 'countdown' | 'racing' | 'done' | 'replay' | 'podium' = 'intro';
  private introT = 0;
  private countdown = 0;
  private step = -1;
  private laps: number;
  private elapsed = 0;
  private disposed = false;
  private paused=false;
  private voices=new DriverVoiceDirector();
  private wrongWayAudio = new WrongWayAudio();
  private voice(r:Racer,call:DriverCall){if(!this.disposed&&!this.paused&&(!this.opts.autopilot||this.opts.music))this.voices?.play(r.state.config.id,r.state.config.topper||'cap',call);}
  public setPaused(value:boolean){
    if(this.paused!==value)for(const racer of this.humans){const h=racer.human;if(!h)continue;Object.assign(h.pad,{steer:0,gas:false,brake:false,drift:false,item:false});h.itemEdges=[];h.driftTap=false;h.itemWas=false;}
    this.paused=value;this.music?.setPaused?.(value);if(value){soundEngine.stopEngine();this.voices?.stop();}
  }
  private whenRunning(action:()=>void){if(this.disposed)return;if(this.paused){setTimeout(()=>this.whenRunning(action),250);return;}action();}
  private artLighting?: {dispose:()=>void};
  private finalLapMusic = false;
  private music: any = null;
  private trial: TimeTrial | null = null;
  private style: { pads: BoostPad[]; update: (t: number) => void };
  private gradient = toonGradient();
  private shadows = new Map<string, THREE.Mesh>();
  private renderBudget = new RenderBudget();
  private padCooldown = new Map<string, number>();

  constructor(private container: HTMLElement, private opts: CouchOptions) {
    if (!opts.autopilot || opts.music) preloadCourseTrack(opts.course || 'meadow');
    this.laps = opts.laps || 3;
    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(this.renderBudget.resize(container.clientWidth,container.clientHeight,opts.quality==='high'?Math.min(window.devicePixelRatio,1.5):1));
    this.renderer.setSize(container.clientWidth, container.clientHeight);
    this.renderer.shadowMap.enabled = opts.quality !== 'low';
    // One shared world shadow map per frame, reused by every split-screen view.
    this.renderer.shadowMap.autoUpdate = false;
    configureArtRenderer(this.renderer);
    this.renderer.setScissorTest(true);
    container.appendChild(this.renderer.domElement);
    this.renderer.domElement.style.display = 'block';

    const th = courseById(opts.course).theme;
    this.artLighting=addArtLighting(this.scene,this.renderer,th);

    this.track = new TrackSystem(this.scene, opts.course);
    this.track.adventure.onEvent=(state,event)=>{
      const racer=this.humans.find(r=>r.state===state);if(!racer)return;
      const route=this.track.adventure;
      const messages={enter:route.theme.name.toUpperCase(),exit:'SHORTCUT!',snow:'SNOW SMASH!'};
      this.say(racer,messages[event],'#7af0cc',1500);
    };
    this.track.features.onEvent = (state, event) => {
      const r = this.humans.find(r => r.state === state); if (!r) return;
      if(event==='touchdown'){soundEngine.playLanding(this.humans.length>1?.7:1);return;}
      const messages = { jump:'TAP DRIFT FOR A TRICK', glide:'GLIDER! STEER TO FLY', trick:'TRICK! LAND FOR BOOST', landing:'TRICK BOOST!', hazard:'WATCH THE OBSTACLES!' };
      this.say(r,messages[event],event==='hazard'?'#ff9c61':'#69f1ec',event==='glide'?2200:1300);
      if(event==='landing')soundEngine.playBoostSound();
      if(event==='glide')sfx.gliderOpen();
      if(event==='trick'){sfx.trick();this.voice(r,'trick');}
      if(event==='hazard')this.voice(r,'hit');
      if(event==='hazard')sfx.bump();
    };
    this.scene.add(this.particles.group);
    this.physics = new KartPhysicsEngine(this.track, this.particles);
    this.physics.totalLaps = this.laps;
    if (opts.items !== false || (opts.cpus===false&&!opts.autopilot)) {
      this.items = new ItemSystem(this.scene, this.track,opts.items!==false);
      this.items.onEvent = (e) => this.onItemEvent(e);
    }
    this.style = applyCartoonStyle(this.scene, this.track);
    // Sharp road and curb stripes at low viewing angles (otherwise red/white blurs to pink)
    const aniso = Math.min(8, this.renderer.capabilities.getMaxAnisotropy());
    this.scene.traverse((o) => { const m = (o as THREE.Mesh).material as any; if (m && m.map) { m.map.anisotropy = aniso; m.map.needsUpdate = true; } });
    this.overview = new CameraController(1);
    this.overview.setView('topdown');

    this.overlay = document.createElement('div');
    this.overlay.style.cssText = 'position:absolute;inset:0;pointer-events:none;font-family:Inter,Segoe UI,Roboto,sans-serif;color:#fff';
    container.style.position = container.style.position || 'relative';
    container.appendChild(this.overlay);
    this.banner = document.createElement('div');
    this.banner.style.cssText = 'position:absolute;left:50%;top:42%;transform:translate(-50%,-50%);font:900 120px/1 "Space Grotesk",Inter,sans-serif;text-shadow:0 6px 0 rgba(0,0,0,.35),0 0 30px rgba(0,0,0,.4);transition:transform .15s;white-space:nowrap';
    this.overlay.appendChild(this.banner);

    this.build();
    soundEngine.setVoiceCount(this.humans.length);
    if(opts.cpus===false&&!opts.autopilot&&!opts.practice)for(const racer of this.humans)this.items?.grantMushrooms(racer.state.config.id,3);
    window.addEventListener('resize', this.onResize);
  }

  private build() {
    const players = this.opts.players.slice(0, 4);
    const configs: RacerConfig[] = [];
    const mult = SPEED_MULT[this.opts.speed || 'fast'] || 1;
    players.forEach((p, i) => {
      const driver = resolveDriver(p.driver, p.topper);
      const st = p.stats || driver;
      configs.push({
        id: p.id, name: p.name, isPlayer: true, audioLead: i === 0, audioVoice: i,
        color: driver.color, accentColor: '#ffffff', helmetColor: driver.color, visorColor: '#0f172a',
        number: i + 1, ...tune(st.spd, st.acc, st.hnd, mult), driftMultiplier: 1.35,
        topper: driver.topper,
      });
    });
    const used = new Set(players.map((p) => resolveDriver(p.driver, p.topper).id));
    for (const c of this.opts.cpus === false ? [] : CPU) {
      if (configs.length >= GRID) break;
      if (used.has(c.id) || used.has(c.color.toLowerCase())) continue;
      const t = tune(c.spd, c.acc, c.hnd, mult);
      configs.push({
        id: 'cpu-' + c.id, name: c.name, isPlayer: false,
        color: c.color, accentColor: c.accent, helmetColor: c.color, visorColor: '#0f172a',
        number: configs.length + 1, topSpeed: t.topSpeed * (0.95 + Math.random() * 0.04), acceleration: t.acceleration * 0.95,
        handling: t.handling, weight: t.weight, driftMultiplier: 1.3, aiAggression: 0.9 + Math.random() * 0.3, topper: c.topper,
      });
    }
    // Humans start at the back like a console Grand Prix
    const order = configs.filter((c) => !c.isPlayer).concat(configs.filter((c) => c.isPlayer));
    order.forEach((cfg, idx) => {
      const handles = createKartMesh(cfg);
      handles.driverHead.scale.setScalar(1.18); // big cartoon heads
      toonify(handles.rootGroup, this.gradient);
      this.scene.add(handles.rootGroup);
      const shadow = blobShadow();
      this.scene.add(shadow);
      this.shadows.set(cfg.id, shadow);
      const state: RacerState = {
        config: cfg,
        position: { x: idx % 2 ? 3.5 : -3.5, y: 0.1, z: -6 - idx * 5.5 },
        rotation: { y: Math.PI, pitch: 0, roll: 0 },
        speed: 0, angularVelocity: 0, steerAngle: 0, isDrifting: false, driftDirection: 0, driftTime: 0, driftLevel: 0,
        boostTimer: 0, boostMultiplier: 1, currentLap: 1, lapDistance: 0, totalDistance: 0, splineProgress: 0,
        checkpointIndex: 0, lapTimes: [], currentLapTime: 0, bestLapTime: null, totalRaceTime: 0, rank: idx + 1,
        isFinished: false, invulnerableTimer: 0, spinOutTimer: 0, shrinkTimer: 0, starTimer: 0,
      };
      const r: Racer = { state, handles };
      if (cfg.isPlayer) {
        const hud = document.createElement('div');
        hud.style.cssText = 'position:absolute;box-sizing:border-box;padding:2.2vh 2vw;display:flex;flex-direction:column;justify-content:space-between';
        this.overlay.appendChild(hud);
        const map = document.createElement('canvas');
        map.width = map.height = 256;
        map.style.cssText = 'position:absolute;pointer-events:none;filter:drop-shadow(0 4px 8px rgba(0,0,0,.45))';
        this.overlay.appendChild(map);
        const ink = document.createElement('div');
        ink.style.cssText = 'position:absolute;pointer-events:none;opacity:0;overflow:hidden';
        this.overlay.appendChild(ink);
        // Wall-hit flash: the edge of this player's view that struck scenery glows orange.
        const edge = document.createElement('div');
        edge.style.cssText = 'position:absolute;pointer-events:none;opacity:0';
        this.overlay.appendChild(edge);
        const banner = document.createElement('div');
        banner.style.cssText = 'position:absolute;pointer-events:none;text-align:center;font:italic 900 64px/1 "Space Grotesk",Inter,sans-serif;color:#fff;-webkit-text-stroke:5px #1b1b3a;paint-order:stroke fill;opacity:0;white-space:nowrap';
        this.overlay.appendChild(banner);
        r.human = { idx: this.humans.length, cam: new CameraController(1), lastInputAt:performance.now(),pad: { steer: 0, gas: false, brake: false, drift: false, item: false }, itemWas: false, gasAt: -1, hud, map, banner, ink, edge, finishedShown: false };
        this.humans.push(r);
      } else {
        r.ai = new AIController(this.track, state);
      }
      this.racers.push(r);
    });
    this.onResize();
  }

  // ---------- controls from phones ----------
  // Seconds a phone must stay silent before an unfinished racer stops holding up the results.
  private static readonly AWAY_SECONDS = 10;
  public setInput(id: string, pad: Partial<PadInput>) {
    if(this.paused)return;
    const r = this.humans.find((h) => h.state.config.id === id);
    if (!r || !r.human) return;
    queuePadEdges(r.human,pad);
    if (pad.gas && !r.human.pad.gas) r.human.gasAt = this.countdown;
    Object.assign(r.human.pad, pad);r.human.lastInputAt=performance.now();r.human.disconnected=false;
  }
  public recover(id:string){
    const racer=this.humans.find(r=>r.state.config.id===id);
    if(!racer?.human||this.phase!=='racing'||racer.state.isFinished||performance.now()-(racer.human.rescueAt??-1e9)<5000)return false;
    racer.human.rescueAt=performance.now();racer.human.wrongWayTime=0;this.physics.recoverRacer(racer.state);this.say(racer,'BACK ON TRACK','#8cecff',1200);return true;
  }

  // Place, lap and item for each phone player (sent to their phone a few times a second).
  public hudInfo() {
    return this.humans.map((r) => {
      const h = this.items?.usable(r.state.config.id);
      return {
        p: r.state.config.id,
        rank: r.state.rank,
        of: this.racers.length,
        lap: Math.min(r.state.currentLap, this.laps),
        item: h ? (h.kind || 'rolling') : null,
        n: h && h.kind ? h.count : 0,
        reserve:this.items?.deployed.has(r.state.config.id)?(this.items.held.get(r.state.config.id)?.kind|| (this.items.held.has(r.state.config.id)?'rolling':null)):null,
        done: r.state.isFinished,
        wrongWay:this.phase==='racing'&&!r.state.isFinished&&(r.human?.wrongWayTime||0)>WRONG_WAY_DELAY,
      };
    });
  }

  public start() {
    soundEngine.init();
    try { this.renderer.compile(this.scene, this.cine); } catch {}
    this.clock.start();
    this.loop();
  }

  public dispose() {
    if(this.disposed)return;
    this.disposed = true;
    this.voices?.stop();
    cancelAnimationFrame(this.raf);
    soundEngine.stopEngine();
    this.music?.stop();
    window.removeEventListener('resize', this.onResize);
    this.trial?.dispose();
    this.artLighting?.dispose();
    this.renderer.dispose();
    this.renderer.forceContextLoss?.();this.scene.clear();
    this.container.innerHTML = '';
  }

  // ---------- layout ----------
  private views(): Array<{ x: number; y: number; w: number; h: number }> {
    const W = this.container.clientWidth, H = this.container.clientHeight;
    const n = this.humans.length;
    if (n <= 1) return [{ x: 0, y: 0, w: W, h: H }];
    if (n === 2) return [{ x: 0, y: H / 2, w: W, h: H / 2 }, { x: 0, y: 0, w: W, h: H / 2 }];
    return [
      { x: 0, y: H / 2, w: W / 2, h: H / 2 }, { x: W / 2, y: H / 2, w: W / 2, h: H / 2 },
      { x: 0, y: 0, w: W / 2, h: H / 2 }, { x: W / 2, y: 0, w: W / 2, h: H / 2 },
    ];
  }

  private onResize = () => {
    const W = this.container.clientWidth, H = this.container.clientHeight;
    this.renderer.setPixelRatio(this.renderBudget.resize(W,H,this.opts.quality==='high'?Math.min(window.devicePixelRatio,1.5):1));
    this.renderer.setSize(W, H);
    const vs = this.views();
    this.humans.forEach((r, i) => {
      const v = vs[i];
      r.human!.cam.onResize(v.w, v.h);
      Object.assign(r.human!.hud.style, { left: v.x + 'px', top: H - v.y - v.h + 'px', width: v.w + 'px', height: v.h + 'px' });
      // Mini map: lower right (place moved up beside the lap), so the left column isn't stacked three deep
      const size = Math.round(Math.min(v.h * 0.36, v.w * 0.2, 210));
      const pad = Math.round(Math.min(v.w, v.h) * 0.03);
      Object.assign(r.human!.ink.style, { left: v.x + 'px', top: H - v.y - v.h + 'px', width: v.w + 'px', height: v.h + 'px' });
      Object.assign(r.human!.edge.style, { left: v.x + 'px', top: H - v.y - v.h + 'px', width: v.w + 'px', height: v.h + 'px' });
      Object.assign(r.human!.banner.style, { left: v.x + 'px', width: v.w + 'px', top: H - v.y - v.h + v.h * 0.26 + 'px', fontSize: Math.round(Math.min(v.h * 0.13, 72)) + 'px' });
      Object.assign(r.human!.map.style, { width: size + 'px', height: size + 'px', left: v.x + v.w - size - pad + 'px', top: H - v.y - size - pad + 'px' });
    });
    if (vs[3] && this.humans.length === 3) this.overview.onResize(vs[3].w, vs[3].h);
    this.banner.style.fontSize = (this.humans.length > 2 ? 80 : 120) + 'px';
  };

  // ---------- loop ----------
  private loop = () => {
    if (this.disposed) return;
    this.raf = requestAnimationFrame(this.loop);
    const elapsed=this.clock.getDelta(),scale=document.hidden?null:this.renderBudget.sample(elapsed*1000);
    if(scale!==null)this.renderer.setPixelRatio(scale);
    const delta = Math.min(elapsed, 0.05);
    if(this.paused){this.render();return;}
    this.elapsed += delta;
    if (this.phase === 'intro') { this.update(delta); this.introFrame(delta); }
    else if (this.phase === 'replay') this.replayFrame(delta);
    else if (this.phase === 'podium') this.podiumFrame(delta);
    else this.update(delta);
    this.render();
  };

  private update(delta: number) {
    this.track.features.active = this.phase === 'racing';
    this.track.update(this.elapsed, delta);
    this.tickCountdown(delta);
    const states = this.racers.map((r) => r.state);
    const uses = new Set<string>();
    const idle: InputState = { throttle: false, brake: false, steerLeft: false, steerRight: false, drift: false, respawn: false, cameraToggle: false };

    for (const r of this.racers) {
      if(r.human&&this.phase!=='racing'){r.human.itemEdges=[];r.human.driftTap=false;}
      let input = idle;
      if (this.phase !== 'countdown' && this.phase !== 'intro') {
        if ((r.state.rideTimer || 0) > 0) {
          if (!r.ai) r.ai = new AIController(this.track, r.state);
          input = r.ai.update(delta, states);
        } else if (r.human && this.opts.autopilot) {
          if (!r.ai) r.ai = new AIController(this.track, r.state);
          input = r.ai.update(delta, states);
          // Demo films may still press the item button for the computer driver.
          if (this.items && this.phase === 'racing') consumeItemEdges(r.human,(down,aim)=>{if(down)this.items!.press(r.state.config.id,states,aim);else this.items!.release(r.state.config.id,states,aim);});
        } else if (r.human) {
          const timeout=this.opts.inputTimeoutMs??2000;
          if(timeout>0&&performance.now()-(r.human.lastInputAt??performance.now())>timeout){
            r.human.disconnected=true;r.human.itemEdges=[];r.human.driftTap=false;Object.assign(r.human.pad,{steer:0,gas:false,brake:false,drift:false,item:false});
          }
          const p = r.human.pad;
          if (r.state.isFinished) input = r.ai ? r.ai.update(delta, states) : { ...idle, throttle: true };
          else input = { throttle: p.gas, brake: p.brake, steerLeft: false, steerRight: false, steer: p.steer, drift: p.drift||!!r.human.driftTap, respawn: false, cameraToggle: false };
          r.human.driftTap=false;
          if (this.items && this.phase === 'racing') {
            consumeItemEdges(r.human,(down,aim)=>{if(down)this.items!.press(r.state.config.id,states,aim);else this.items!.release(r.state.config.id,states,aim);});
          }
          r.human.itemWas = p.item;
        } else if (r.ai) {
          input = r.ai.update(delta, states);
          if ((r.state.inkTimer || 0) > 0) input = { ...input, steer: (input.steer || 0) + Math.sin(this.elapsed * 3 + r.state.position.x) * 0.5 };
        }
      }
      if(r.human){r.human.wrongWayTime=this.phase==='racing'?wrongWay(r.state,this.track,r.human.wrongWayTime||0,delta):0;}
      const lapBefore = r.state.currentLap;
      // Include the crossing frame in the lap being completed, then let physics reset its clock.
      if(this.phase==='racing'&&!r.state.isFinished){r.state.currentLapTime+=delta;r.state.totalRaceTime+=delta;}
      this.physics.updateRacer(r.state, input, r.handles, delta, states);
      if (this.phase === 'racing' && !r.state.isFinished) {
        if(r.human)this.trial?.capture(r.state);
        if (r.state.currentLap !== lapBefore && r.state.currentLap <= this.laps) {
          this.opts.onEvent?.({ type: 'lap', racer: r.state.config.id, lap: r.state.currentLap, final: r.state.currentLap === this.laps });
          if (r.human) this.say(r, r.state.currentLap === this.laps ? 'FINAL LAP!' : 'LAP ' + r.state.currentLap, r.state.currentLap === this.laps ? '#ffc83d' : '#ffffff', 1500);
          if (r.human && r.state.currentLap === this.laps && !this.finalLapMusic) { this.finalLapMusic = true; soundEngine.duckMusic(0.4, 0.7); this.music?.finalLap(); }
        }
        if (r.state.currentLap > this.laps) {
          r.state.isFinished = true;
          r.state.finishRank = this.racers.filter((o) => o.state.isFinished).length;
          if (r.state.finishRank === 1) { this.winnerFrame = this.frames.length; this.winnerId = r.state.config.id; }
          if (r.human) {
            if (!r.ai) r.ai = new AIController(this.track, r.state);
            this.opts.onEvent?.({ type: 'finish', racer: r.state.config.id, rank: r.state.finishRank });
            this.say(r, r.state.finishRank === 1 ? '1ST PLACE!' : 'FINISH!', r.state.finishRank === 1 ? '#ffc83d' : '#ffffff', 2200);
            this.voice(r,r.state.finishRank===1?'win':'finish');
            soundEngine.duckMusic(0.5, 1.2);
            soundEngine.playFinishFanfare();
            if(this.trial?.finish(r.state))this.say(r,this.trial.saved?'NEW RECORD SAVED!':'NEW BEST THIS SESSION!', '#69f1ec',3000);
          }
        }
      }
    }

    this.wrongWayAudio.update(
      this.phase === 'racing' && (!this.opts.autopilot || !!this.opts.music) &&
      this.humans.some(r => !r.state.isFinished && (r.human?.wrongWayTime || 0) > WRONG_WAY_DELAY),
      delta, () => sfx.wrongWay(),
    );

    // Standings: finished racers keep their finishing place, the rest by distance
    const sorted = [...this.racers].sort((a, b) => {
      const fa = a.state.finishRank || 99, fb = b.state.finishRank || 99;
      if (fa !== fb) return fa - fb;
      return b.state.totalDistance - a.state.totalDistance;
    });
    sorted.forEach((r, i) => { r.state.rank = i + 1; });
    if (this.phase === 'racing') { this.detectMoments(); this.record(); }

    if (this.items && this.phase !== 'countdown' && this.phase !== 'intro') {
      this.items.update(delta, this.elapsed, states, uses, (id, s) => {
        const r = this.racers.find((x) => x.state.config.id === id);
        if (r) r.handles.rootGroup.scale.setScalar(THREE.MathUtils.lerp(r.handles.rootGroup.scale.x, s, delta * 6));
      });
    }
    this.style.update(this.elapsed);
    for (const r of this.racers) {
      let glider = r.handles.rootGroup.getObjectByName('kart-glider');
      if(r.state.isGliding && !glider){glider=createGlider(r.state.config.color);r.handles.rootGroup.add(glider);}
      if(glider)glider.visible=!!r.state.isGliding&&!r.state.isFinished;
      const riding = (r.state.rideTimer || 0) > 0;
      let bullet = r.handles.rootGroup.getObjectByName('bullet-bill-powerup');
      if (riding && !bullet) {
        bullet = createItemModel('ride'); bullet.name = 'bullet-bill-powerup'; bullet.scale.setScalar(1.8);
        bullet.position.y = .25; r.handles.rootGroup.add(bullet);
      }
      if (bullet) bullet.visible = riding;
      for (const part of [r.handles.bodyGroup, r.handles.frontLeftWheel, r.handles.frontRightWheel, r.handles.rearLeftWheel, r.handles.rearRightWheel]) part.visible = !riding;
      updateKartEffects(r.handles.rootGroup,r.handles.bodyGroup,(r.state.starTimer||0)>0,(r.state.ghostTimer||0)>0,this.elapsed);
      if (r.human) {
        const ink = (r.state.inkTimer || 0) > 0;
        const el = r.human.ink;
        if (ink && el.style.opacity !== '1') { el.innerHTML = inkSplats(); el.style.transition = 'opacity .1s'; el.style.opacity = '1'; animateSplats(el); }
        else if (!ink && el.style.opacity === '1') { el.style.transition = 'opacity .9s'; el.style.opacity = '0'; }
      }
      const sh = this.shadows.get(r.state.config.id);
      if (sh) { sh.position.set(r.state.position.x, r.state.position.y - (r.state.airHeight || 0) + 0.06, r.state.position.z); sh.rotation.z = r.state.rotation.y; sh.scale.setScalar(r.handles.rootGroup.scale.x); }
      const cd = (this.padCooldown.get(r.state.config.id) || 0) - delta;
      this.padCooldown.set(r.state.config.id, cd);
      if (cd <= 0 && this.phase === 'racing') {
        for (const pad of this.style.pads) {
          const dx = r.state.position.x - pad.x, dz = r.state.position.z - pad.z;
          if (dx * dx + dz * dz < 7) {
            r.state.boostTimer = Math.max(r.state.boostTimer, 1.1);
            r.state.boostMultiplier = Math.max(r.state.boostMultiplier, 1.45);
            r.state.speed = Math.max(r.state.speed, r.state.config.topSpeed * 1.15);
            this.padCooldown.set(r.state.config.id, 0.8);
            if (r.human) soundEngine.playBoostSound();
            break;
          }
        }
      }
    }
    if(this.trial && this.phase === 'racing')this.trial.updateGhost(this.humans[0]?.state.totalRaceTime || 0);
    this.particles.update(delta);
    for (const r of this.humans) r.human!.cam.update(r.state, delta);
    if (this.humans.length === 3) this.overview.update(sorted[0].state, delta);
    this.drawHud();
    this.drawMaps();

    // Every human who is still here gets to cross the line. Winning must not start
    // a cutoff that takes control away from the remaining racers. Someone whose phone
    // is gone doesn't hold up the others, and is placed by how far they got.
    if (this.phase === 'racing') {
      for (const r of this.humans) r.human!.awayFor = r.human!.disconnected ? (r.human!.awayFor || 0) + delta : 0;
      const waiting = this.humans.some((r) => !r.state.isFinished && (r.human!.awayFor || 0) < CouchEngine.AWAY_SECONDS);
      if (!waiting && this.humans.some((r) => r.state.isFinished)) this.finish(sorted);
    }
  }

  // ---------- course flyover before the countdown ----------
  private introFrame(delta: number) {
    const D = 5.5;
    if (this.introT === 0) {
      this.hideHud(true);
      const th = courseById(this.opts.course);
      this.banner.innerHTML = '<div style="font-size:.85em">' + escapeHtml(th.name.toUpperCase()) + '</div><div style="font-size:.35em;letter-spacing:.08em;color:#ffc83d;margin-top:.3em">' + this.laps + ' LAPS · ' + this.racers.length + ' KARTS</div>';
      this.banner.style.color = '#ffffff';
      this.banner.style.top = '18%';
    }
    this.introT += delta;
    const P = this.track.trackPoints;
    let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
    for (const p of P) { x0 = Math.min(x0, p.x); x1 = Math.max(x1, p.x); z0 = Math.min(z0, p.z); z1 = Math.max(z1, p.z); }
    const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, R = Math.max(x1 - x0, z1 - z0) * 0.75;
    const t = Math.min(1, this.introT / D);
    const lead = this.humans[0] || this.racers[0];
    if (t < 0.75) {
      // slow sweep around the whole course from high up
      const k = t / 0.75, a = -Math.PI / 2 + k * Math.PI * 1.1;
      this.cine.position.set(cx + Math.cos(a) * R, 150 - k * 70, cz + Math.sin(a) * R);
      this.cine.lookAt(cx, 0, cz);
    } else {
      // swoop down behind the grid
      const k = (t - 0.75) / 0.25, e = k * k * (3 - 2 * k);
      const s = lead.state, h = s.rotation.y;
      const from = new THREE.Vector3(cx + Math.cos(-Math.PI / 2 + Math.PI * 1.1) * R, 80, cz + Math.sin(-Math.PI / 2 + Math.PI * 1.1) * R);
      const to = new THREE.Vector3(s.position.x - Math.sin(h) * 9, s.position.y + 4, s.position.z - Math.cos(h) * 9);
      this.cine.position.lerpVectors(from, to, e);
      const look = new THREE.Vector3(cx, 0, cz).lerp(new THREE.Vector3(s.position.x + Math.sin(h) * 10, s.position.y, s.position.z + Math.cos(h) * 10), e);
      this.cine.lookAt(look);
    }
    if (this.introT >= D) {
      this.phase = 'countdown';
      this.hideHud(false);
      this.banner.innerHTML = '';
      this.banner.style.top = '42%';
    }
  }

  private tickCountdown(delta: number) {
    if (this.phase === 'intro') return;
    if (this.phase !== 'countdown' && this.countdown > 5) return;
    this.countdown += delta;
    const t = this.countdown;
    const step = t < 1 ? 0 : t < 2 ? 1 : t < 3 ? 2 : t < 4 ? 3 : t < 5 ? 4 : 5;
    if (step === this.step) return;
    this.step = step;
    const text = ['', '3', '2', '1', 'GO!', ''][step];
    this.banner.textContent = text;
    this.banner.style.color = step === 4 ? '#5ee6c8' : '#ffffff';
    this.banner.style.transform = 'translate(-50%,-50%) scale(1.25)';
    setTimeout(() => { this.banner.style.transform = 'translate(-50%,-50%) scale(1)'; }, 120);
    if (step >= 1 && step <= 3) { soundEngine.playCountdownBeep(false, step); this.track.setStartingLights(step); }
    if (step === 4) {
      soundEngine.playCountdownBeep(true);
      this.track.setStartingLights(4);
      this.phase = 'racing';
      if(this.humans[0])this.voice(this.humans[0],'start');
      if(this.opts.cpus === false && !this.opts.autopilot && !this.opts.practice && this.humans.length) {
        let storage:Storage|null=null;try{storage=window.localStorage;}catch{}
        this.trial=new TimeTrial(storage,trialKey(this.opts.course||'meadow',this.opts.speed||'fast',this.laps),this.scene,this.humans[0].state.config);
        for(const r of this.humans)this.trial.capture(r.state,true);
      }
      if (!this.opts.autopilot || this.opts.music) { this.music = new TrackMusic(this.opts.course || 'meadow'); this.music.start(); }
      // Rocket start: pressed gas during the last half second before GO
      for (const r of this.humans) {
        const at = r.human!.gasAt;
        if (r.human!.pad.gas && at >= 3.5 && at < 4.05) this.physics.triggerStartBoost(r.state);
      }
    }
    if (step === 5) this.track.setStartingLights(0);
  }

  private finish(sorted: Racer[]) {
    this.phase = 'done';
    const results: CouchResult[] = sorted.map((r, i) => ({
      id: r.state.config.id, name: r.state.config.name, color: r.state.config.color, human: !!r.human,
      rank: i + 1, time: r.state.isFinished ? r.state.totalRaceTime : null, bestLap: r.state.bestLapTime,
    }));
    this.banner.textContent = 'FINISH!';
    this.banner.style.color = '#ffc83d';
    this.finalOrder = sorted;
    if(this.trial?.ghost)this.trial.ghost.visible=false;
    this.music?.stop();
    soundEngine.stopEngine();
    if (!this.opts.autopilot || this.opts.music) this.opts.onCelebration?.();
    // Short replay of the winner crossing the line, then the podium, then results
    // (the podium starts the moment the replay ends, so there's no dead time in between)
    this.finishResults = results;
    setTimeout(() => this.whenRunning(()=>this.startReplay()), 900);
  }

  // ---------- replay + podium ----------
  private frames: Float32Array[] = [];
  private winnerFrame = -1;
  private winnerId = '';
  private finalOrder: Racer[] = [];
  private cine = new THREE.PerspectiveCamera(50, 16 / 9, 0.1, 1500);
  private replayAt = 0;
  private confetti: THREE.Mesh[] = [];
  private labels: HTMLElement[] = [];
  private recTick = 0;
  private lastRecAt = -1;
  private record() {
    if (this.elapsed - this.lastRecAt < 1 / 30) return; // ~30 frames a second, whatever the TV's frame rate
    this.lastRecAt = this.elapsed;
    const f = new Float32Array(this.racers.length * 5);
    this.racers.forEach((r, i) => { const s = r.state; f.set([s.position.x, s.position.y, s.position.z, s.rotation.y + (s.slideAngle || 0) * 0.6, s.rotation.roll], i * 5); });
    this.frames.push(f);
  }
  private hideHud(hide: boolean) {
    for (const r of this.humans) { r.human!.hud.style.display = r.human!.map.style.display = r.human!.banner.style.display = hide ? 'none' : ''; }
  }
  private finishResults: CouchResult[] = [];
  private startReplay() {
    if (this.disposed) return;
    if (this.winnerFrame < 0 || !this.frames.length) { this.startPodium(); return; }
    this.phase = 'replay';
    this.replayAt = Math.max(0, this.winnerFrame - 90);
    for (const r of this.humans) r.human!.skipWas = r.human!.pad.item || r.human!.pad.drift;
    this.hideHud(true);
    this.banner.innerHTML = '<span style="font-size:.35em;letter-spacing:.1em;color:#ff5d5d">● REPLAY</span><div style="font-size:.16em;letter-spacing:.04em;color:#fff;margin-top:.4em">Tap Item or Drift to skip</div>';
    this.banner.style.top = '8%';
    this.banner.style.left = '10%';
  }
  private replayFrame(delta = 1 / 60) {
    const end = Math.min(this.frames.length - 1, this.winnerFrame + 30);
    // Any phone tapping Item or Drift skips straight to the podium
    for (const r of this.humans) { const h = r.human!, down = h.pad.item || h.pad.drift; if (down && !h.skipWas) { this.startPodium(); return; } h.skipWas = down; }
    const i = Math.min(end, Math.floor(this.replayAt));
    const f = this.frames[i];
    if (!f || i >= end) { this.startPodium(); return; }
    this.racers.forEach((r, k) => {
      const g = r.handles.rootGroup;
      g.position.set(f[k * 5], f[k * 5 + 1], f[k * 5 + 2]);
      g.rotation.y = f[k * 5 + 3];
      g.rotation.z = f[k * 5 + 4];
      const sh = this.shadows.get(r.state.config.id);
      if (sh) { sh.position.set(f[k * 5], f[k * 5 + 1] + 0.06, f[k * 5 + 2]); sh.rotation.z = f[k * 5 + 3]; }
    });
    const wi = this.racers.findIndex((r) => r.state.config.id === this.winnerId);
    const wx = f[wi * 5], wy = f[wi * 5 + 1], wz = f[wi * 5 + 2], wh = f[wi * 5 + 3];
    const t = (i - (this.winnerFrame - 90)) / 120;
    if (t < 0.5) {
      // low tracking shot from the side
      const side = 7, back = 3 - t * 6;
      this.cine.position.set(wx + Math.cos(wh) * side - Math.sin(wh) * back, wy + 1.4, wz - Math.sin(wh) * side - Math.cos(wh) * back);
    } else {
      // fixed camera beside the finish gantry
      const P = this.track.trackPoints, p0 = P[P.length - 6];
      this.cine.position.set(p0.x - p0.normalX * 15, p0.y + 3.5, p0.z - p0.normalZ * 15);
    }
    this.cine.lookAt(wx, wy + 0.8, wz);
    this.replayAt += Math.min(0.1, delta) * 30 * 0.85; // frames were recorded at ~30/s; slight slow motion
  }
  private startPodium() {
    if (this.disposed || this.phase === 'podium') return;
    setTimeout(() => this.whenRunning(()=>{this.phase = 'done'; this.opts.onFinish?.(this.finishResults);}), 7000);
    this.phase = 'podium';
    if (!this.opts.onCelebration) soundEngine.playFinishFanfare();
    const top = this.finalOrder.slice(0, 3);
    const p0 = this.track.trackPoints[Math.floor(this.track.trackPoints.length * 0.06)];
    const base = new THREE.Vector3(p0.x, p0.y, p0.z);
    const hd = Math.atan2(p0.tangentX, p0.tangentZ) + Math.PI; // podium faces back down the straight
    const fx = Math.sin(hd), fz = Math.cos(hd), rx = Math.cos(hd), rz = -Math.sin(hd);
    this.racers.forEach((r) => { if (!top.includes(r)) { r.handles.rootGroup.visible = false; const sh = this.shadows.get(r.state.config.id); if (sh) sh.visible = false; } });
    const blocks = [[0, 2.4, '#ffc83d'], [-4.6, 1.6, '#c9d3e6'], [4.6, 1.0, '#e08a4c']] as const;
    this.podiumKarts = [];
    top.forEach((r, i) => {
      const [off, h, col] = blocks[i];
      const block = new THREE.Mesh(new THREE.BoxGeometry(4.2, h, 4.2), new THREE.MeshStandardMaterial({ color: col as string, roughness: 0.4 }));
      block.position.set(base.x + rx * off, base.y + h / 2, base.z + rz * off);
      block.rotation.y = hd;
      const num = document.createElement('canvas'); num.width = num.height = 128;
      const g = num.getContext('2d')!; g.fillStyle = '#1b1b3a'; g.font = 'italic 900 96px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(i + 1), 64, 70);
      const plate = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(num), transparent: true }));
      plate.position.set(block.position.x + fx * 2.12, base.y + h / 2, block.position.z + fz * 2.12);
      plate.rotation.y = hd;
      this.scene.add(block, plate);
      const kg = r.handles.rootGroup;
      kg.visible = true;
      const glider=kg.getObjectByName('kart-glider'),bullet=kg.getObjectByName('bullet-bill-powerup');
      if(glider)glider.visible=false;if(bullet)bullet.visible=false;
      for(const part of [r.handles.bodyGroup,r.handles.frontLeftWheel,r.handles.frontRightWheel,r.handles.rearLeftWheel,r.handles.rearRightWheel])part.visible=true;
      r.handles.bodyGroup.rotation.set(0,0,0);
      kg.position.set(block.position.x, base.y + h, block.position.z);
      kg.rotation.set(0, hd, 0);
      this.podiumKarts.push({ r, y: base.y + h, i });
      const lab = document.createElement('div');
      lab.style.cssText = 'position:absolute;transform:translate(-50%,-100%);text-align:center;font:italic 900 34px "Space Grotesk",Inter,sans-serif;color:#fff;-webkit-text-stroke:4px #1b1b3a;paint-order:stroke fill;white-space:nowrap';
      lab.innerHTML = '<span style="color:' + (['#ffc83d', '#dfe7ff', '#f0a46b'][i]) + '">' + ['1ST', '2ND', '3RD'][i] + '</span> ' + escapeHtml(r.state.config.name);
      this.overlay.appendChild(lab);
      this.labels.push(lab);
    });
    this.cine.position.set(base.x + fx * 12, base.y + 4.5, base.z + fz * 12);
    this.cine.lookAt(base.x, base.y + 2, base.z);
    this.podiumCenter = base;
    this.podiumDir = { fx, fz };
    // confetti
    const cols = [0xff5d8f, 0xffc83d, 0x4cc9f0, 0x5ee6c8, 0x9b6bff, 0xffffff];
    for (let i = 0; i < 160; i++) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(0.25, 0.4), new THREE.MeshBasicMaterial({ color: cols[i % cols.length], side: THREE.DoubleSide }));
      m.position.set(base.x + (Math.random() - 0.5) * 18, base.y + 6 + Math.random() * 10, base.z + (Math.random() - 0.5) * 18);
      m.userData.v = 1.5 + Math.random() * 2;
      this.scene.add(m);
      this.confetti.push(m);
    }
    const w = top[0];
    this.banner.innerHTML = escapeHtml(w.state.config.name) + ' WINS!';
    this.banner.style.color = '#ffc83d';
    this.banner.style.top = '9%';
    this.banner.style.left = '50%';
    this.banner.style.fontSize = '72px';
  }
  private podiumKarts: Array<{ r: Racer; y: number; i: number }> = [];
  private podiumCenter = new THREE.Vector3();
  private podiumDir = { fx: 0, fz: 1 };
  private podiumFrame(delta: number) {
    const t = this.elapsed;
    for (const k of this.podiumKarts) {
      const g = k.r.handles.rootGroup;
      const hop = k.i === 0 ? Math.abs(Math.sin(t * 5)) * 0.9 : Math.abs(Math.sin(t * 4 + k.i)) * 0.4;
      g.position.y = k.y + hop;
      if (k.i === 0) g.rotation.y += delta * (Math.sin(t * 0.7) > 0.6 ? 6 : 0);
      k.r.handles.driverHead.rotation.z = Math.sin(t * 8 + k.i) * 0.25;
      animateHeroDriver(k.r.handles.driverHead,delta,0,0,false,true);
      animateDriverReaction(k.r.handles.driverHead,delta,{celebrate:true});
      const v = g.position.clone(); v.y += 3.2; v.project(this.cine);
      const W = this.container.clientWidth, H = this.container.clientHeight;
      const lab = this.labels[k.i];
      if (lab) { lab.style.left = (v.x * 0.5 + 0.5) * W + 'px'; lab.style.top = (-v.y * 0.5 + 0.5) * H + 'px'; }
    }
    for (const m of this.confetti) {
      m.position.y -= m.userData.v * delta;
      m.rotation.x += delta * 4; m.rotation.y += delta * 3;
      if (m.position.y < this.podiumCenter.y) m.position.y += 16;
    }
    // slow orbit
    const a = Math.sin(t * 0.3) * 0.35;
    const { fx, fz } = this.podiumDir;
    const cx = fx * Math.cos(a) - fz * Math.sin(a), cz = fx * Math.sin(a) + fz * Math.cos(a);
    this.cine.position.set(this.podiumCenter.x + cx * 12, this.podiumCenter.y + 4.5, this.podiumCenter.z + cz * 12);
    this.cine.lookAt(this.podiumCenter.x, this.podiumCenter.y + 2.2, this.podiumCenter.z);
  }

  private onItemEvent(e: ItemEvent) {
    this.opts.onEvent?.(e);
    const me = this.humans.find((r) => r.state.config.id === e.racer);
    const by = e.by ? this.humans.find((r) => r.state.config.id === e.by) : undefined;
    const human = (r?: Racer) => !!r && !r.state.isFinished;
    if(e.type==='use'&&human(me))this.voice(me!,['boost','golden','ride'].includes(e.item||'')?'boost':'item');
    if (e.type === 'hit') {
      if (me) { this.say(me, e.item === 'blue' ? 'ZAPPED!' : 'HIT!', '#ff5d5d'); if (human(me)) {sfx.ouch();this.voice(me,'hit');} }
      if (by && by !== me) { this.say(by, 'NICE HIT!', '#5ee6c8'); this.voice(by,'overtake'); }
    } else if (e.type === 'use' && human(me) && ['banana', 'fake', 'green', 'red', 'blue', 'bomb'].includes(e.item || '')) {
      sfx.throwItem(e.item, e.aim === 'back' || ((e.item === 'banana' || e.item === 'fake') && e.aim !== 'front'));
    } else if (e.type === 'pickup' && human(me)) sfx.pickup();
    else if (e.type === 'roll' && human(me)) sfx.rouletteTick(e.step || 0);
    else if (e.type === 'ready' && human(me)) sfx.itemReady(e.item);
    else if (e.type === 'block' && me) this.say(me, 'BLOCKED!', '#8fb4ff', 900);
    else if (e.type === 'bolt') { sfx.zap(); for (const r of this.humans) if (r !== me && !((r.state.starTimer || 0) > 0)) this.say(r, 'SHRUNK!', '#fff15a'); }
    else if (e.type === 'use' && me && e.item === 'star') { this.say(me, 'STAR POWER!', '#ffd34d'); sfx.star(); }
    else if (e.type === 'use' && me && e.item === 'ride') { this.say(me, 'BULLET BILL!', '#94a3b8'); sfx.bulletBill(); }
    else if (e.type === 'use' && me && e.item === 'ride') this.say(me, 'ROCKET RIDE!', '#ff7a00');
    else if (e.type === 'use' && me && e.item === 'ghost') { this.say(me, 'GHOST!', '#e8ecff'); sfx.ghost(); }
    else if (e.type === 'use' && me && e.item === 'coin') { this.say(me, '+2 COINS', '#ffc83d', 700); sfx.coin(); }
    else if (e.type === 'use' && me && e.item === 'ink') sfx.squirt();
    else if (e.type === 'use' && me && e.item === 'golden') this.say(me, 'GOLDEN TURBO!', '#ffc83d', 700);
    else if (e.type === 'ink' && me) { this.say(me, 'SPLAT!', '#c9a8ff'); sfx.splat(); }
    else if (e.type === 'steal') { if (me || by) sfx.steal(); if (me) this.say(me, 'STOLEN!', '#ff5d5d'); if (by && by !== me) this.say(by, 'GOT IT!', '#5ee6c8'); }
    else if (e.type === 'horn' && me) { this.say(me, 'HONK!', '#ffffff', 700); sfx.horn(); }
    else if (e.type === 'boom') sfx.boom();
  }

  // ---------- drawing ----------
  private render() {
    this.renderer.shadowMap.needsUpdate = this.renderer.shadowMap.enabled;
    if (this.phase === 'replay' || this.phase === 'podium' || this.phase === 'intro') {
      const W = this.container.clientWidth, H = this.container.clientHeight;
      this.cine.aspect = W / H; this.cine.updateProjectionMatrix();
      this.renderer.setViewport(0, 0, W, H);
      this.renderer.setScissor(0, 0, W, H);
      this.renderer.render(this.scene, this.cine);
      return;
    }
    const vs = this.views();
    this.humans.forEach((r, i) => {
      const v = vs[i];
      this.renderer.setViewport(v.x, v.y, v.w, v.h);
      this.renderer.setScissor(v.x, v.y, v.w, v.h);
      this.renderer.render(this.scene, r.human!.cam.camera);
    });
    if (this.humans.length === 3) {
      const v = vs[3];
      this.renderer.setViewport(v.x, v.y, v.w, v.h);
      this.renderer.setScissor(v.x, v.y, v.w, v.h);
      this.renderer.render(this.scene, this.overview.camera);
    }
  }


  // ---------- announcer banners + phone moments ----------
  private say(r: Racer, text: string, color = '#ffffff', ms = 1100) {
    const b = r.human!.banner;
    b.textContent = text;
    b.style.color = color;
    b.animate([
      { opacity: 0, transform: 'scale(2.2) rotate(-6deg)' },
      { opacity: 1, transform: 'scale(1) rotate(-4deg)', offset: 0.15 },
      { opacity: 1, transform: 'scale(1.05) rotate(-4deg)', offset: 0.75 },
      { opacity: 0, transform: 'scale(0.9) translateY(-20px) rotate(-4deg)' },
    ], { duration: ms, easing: 'cubic-bezier(.2,.9,.3,1.2)', fill: 'forwards' });
  }
  private emit(e: any) { this.opts.onEvent?.(e); }
  private flashWall(r: Racer, hit: { power: number; normalX: number; normalZ: number }) {
    const h = r.human!, el = h.edge, heading = r.state.rotation.y;
    if (!el) return;
    // Direction to the wall in the kart's frame: ahead, or off to the screen's left/right.
    const wx = -hit.normalX, wz = -hit.normalZ;
    const ahead = wx * Math.sin(heading) + wz * Math.cos(heading), right = -wx * Math.cos(heading) + wz * Math.sin(heading);
    const side = ahead > 0.7 ? 'front' : right > 0 ? 'right' : 'left';
    const glow = 'rgba(255,140,40,' + (0.45 + 0.4 * hit.power).toFixed(2) + ')';
    el.style.background = side === 'front' ? 'radial-gradient(ellipse at center, transparent 55%, ' + glow + ')' : 'linear-gradient(' + (side === 'right' ? 'to left' : 'to right') + ', ' + glow + ', transparent 28%)';
    const reduced = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    el.animate?.([{ opacity: 1 }, { opacity: 0 }], { duration: 380, easing: 'ease-out' });
    if (!reduced) h.cam.shake?.(0.25 + 0.5 * hit.power);
  }
  private detectMoments() {
    for (const r of this.humans) {
      const h = r.human!, s = r.state, id = s.config.id;
      if (s.isFinished) continue;
      // overtakes (debounced so jostling doesn't spam)
      h.rankCalm = (h.rankCalm || 0) - 1;
      if (h.lastRank !== undefined && s.rank < h.lastRank && h.rankCalm <= 0) { sfx.overtake(); this.voice(r,'overtake'); this.say(r, s.rank === 1 ? 'TAKE THE LEAD!' : 'OVERTAKE!', '#5ee6c8'); this.emit({ type: 'overtake', racer: id, rank: s.rank }); h.rankCalm = 45; }
      h.lastRank = s.rank;
      // scenery hits: phone buzz, TV edge flash, small camera shake
      if (s.wallHit && s.wallHit.at !== h.lastWall) { h.lastWall = s.wallHit.at; this.emit({ type: 'wall', racer: id, level: 1 + Math.round(s.wallHit.power * 2) }); this.flashWall(r, s.wallHit); }
      // AI karts rushing past are heard on your side of the TV
      const now = performance.now();
      if (!h.whooshAt || now - h.whooshAt > 1400) for (const o of this.racers) {
        if (o.human || o.state.isFinished) continue;
        const dx = o.state.position.x - s.position.x, dz = o.state.position.z - s.position.z;
        if (dx * dx + dz * dz < 25 && Math.abs(o.state.speed - s.speed) > 6) { h.whooshAt = now; sfx.whoosh(voicePan(h.idx, this.humans.length)); break; }
      }
      // bumps
      if (s.bumpedAt && s.bumpedAt !== h.lastBump) { h.lastBump = s.bumpedAt; this.emit({ type: 'bump', racer: id }); }
      // drift boost level released
      if (s.isDrifting && s.driftLevel > (h.driftLvl || 0)) sfx.driftLevel(s.driftLevel);
      if (s.isDrifting) h.driftLvl = s.driftLevel;
      if (h.wasDrifting && !s.isDrifting && (h.driftLvl || 0) > 0) {
        const lv = h.driftLvl || 1;
        this.say(r, lv === 3 ? 'ULTRA BOOST!' : lv === 2 ? 'SUPER BOOST!' : 'BOOST!', lv === 3 ? '#c084fc' : lv === 2 ? '#fb923c' : '#38bdf8', 800);
        this.voice(r,'boost');
        this.emit({ type: 'mtboost', racer: id, level: lv });
        h.driftLvl = 0;
      }
      if (s.isDrifting && s.driftLevel > (h.driftLvl === undefined ? 0 : -1)) { /* level tracked above */ }
      h.wasDrifting = s.isDrifting;
    }
  }

  // ---------- mini map ----------
  private mapBase: HTMLCanvasElement | null = null;
  private mapXf = { cx: 0, cz: 0, k: 1 };
  private toMap(x: number, z: number): [number, number] { return [128 + (x - this.mapXf.cx) * this.mapXf.k, 128 + (z - this.mapXf.cz) * this.mapXf.k]; }
  private buildMapBase() {
    const pts = this.track.trackPoints;
    let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
    for (const p of pts) { x0 = Math.min(x0, p.x); x1 = Math.max(x1, p.x); z0 = Math.min(z0, p.z); z1 = Math.max(z1, p.z); }
    this.mapXf = { cx: (x0 + x1) / 2, cz: (z0 + z1) / 2, k: 220 / Math.max(x1 - x0, z1 - z0) };
    const c = document.createElement('canvas');
    c.width = c.height = 256;
    const g = c.getContext('2d')!;
    const path = () => { g.beginPath(); pts.forEach((p, i) => { const [x, y] = this.toMap(p.x, p.z); if (i) g.lineTo(x, y); else g.moveTo(x, y); }); g.closePath(); };
    g.lineJoin = 'round'; g.lineCap = 'round';
    path(); g.strokeStyle = '#1b1b3a'; g.lineWidth = 22; g.stroke();
    path(); g.strokeStyle = '#ffffff'; g.lineWidth = 15; g.stroke();
    path(); g.strokeStyle = '#c9d3e6'; g.lineWidth = 9; g.stroke();
    // checkered start line
    const p0 = pts[0], [sx, sy] = this.toMap(p0.x, p0.z);
    const ang = Math.atan2(p0.normalZ, p0.normalX);
    g.save(); g.translate(sx, sy); g.rotate(ang);
    for (let i = -3; i < 3; i++) for (let j = 0; j < 2; j++) { g.fillStyle = (i + j) % 2 ? '#1b1b3a' : '#ffffff'; g.fillRect(i * 3, j * 3 - 3, 3, 3); }
    g.restore();
    this.mapBase = c;
  }
  private drawMaps() {
    if (!this.mapBase) this.buildMapBase();
    const pulse = 0.5 + 0.5 * Math.sin(this.elapsed * 6);
    // back to front: CPUs, then other players, then the leader on top
    const order = [...this.racers].sort((a, b) => (a.human ? 1 : 0) - (b.human ? 1 : 0) || b.state.rank - a.state.rank);
    for (const me of this.humans) {
      const g = me.human!.map.getContext('2d')!;
      g.clearRect(0, 0, 256, 256);
      g.drawImage(this.mapBase!, 0, 0);
      const shortcut=this.track.shortcut;
      if(shortcut){const a=this.toMap(shortcut.ax,shortcut.az),b=this.toMap(shortcut.bx,shortcut.bz);g.save();g.setLineDash([5,4]);g.strokeStyle=this.track.adventure.mapColor;g.lineWidth=4;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke();g.restore();}
      for (const r of order) {
        if (r === me) continue;
        const [x, y] = this.toMap(r.state.position.x, r.state.position.z);
        const rad = r.human ? 9 : 6.5;
        g.beginPath(); g.arc(x, y, rad, 0, Math.PI * 2);
        g.fillStyle = r.state.config.color; g.fill();
        g.lineWidth = r.human ? 3.5 : 2.5; g.strokeStyle = r.human ? '#ffffff' : '#1b1b3a'; g.stroke();
      }
      // you: biggest dot, pulsing ring, pointer for your heading
      const [x, y] = this.toMap(me.state.position.x, me.state.position.z);
      const h = me.state.rotation.y;
      g.beginPath(); g.arc(x, y, 15 + pulse * 5, 0, Math.PI * 2); g.strokeStyle = 'rgba(255,200,61,' + (0.9 - pulse * 0.6) + ')'; g.lineWidth = 4; g.stroke();
      g.save(); g.translate(x, y); g.rotate(Math.atan2(Math.cos(h), Math.sin(h)));
      g.beginPath(); g.moveTo(21, 0); g.lineTo(9, -8); g.lineTo(9, 8); g.closePath(); g.fillStyle = '#ffc83d'; g.fill(); g.lineWidth = 2.5; g.strokeStyle = '#1b1b3a'; g.stroke();
      g.restore();
      g.beginPath(); g.arc(x, y, 11, 0, Math.PI * 2); g.fillStyle = me.state.config.color; g.fill(); g.lineWidth = 4; g.strokeStyle = '#ffffff'; g.stroke();
      g.beginPath(); g.arc(x, y, 13.5, 0, Math.PI * 2); g.lineWidth = 2; g.strokeStyle = '#1b1b3a'; g.stroke();
    }
  }

  private drawHud() {
    for (const r of this.humans) {
      const s=r.state,h=this.items?.usable(s.config.id),reserve=this.items?.deployed.has(s.config.id)?this.items.held.get(s.config.id):undefined,lap=Math.min(s.currentLap,this.laps);
      updateRaceHud(r.human!.hud,{
        player:r.human!.idx+1,name:s.config.name,color:s.config.color,rank:s.rank,lap,laps:this.laps,
        finalLap:lap===this.laps&&!s.isFinished&&this.phase==='racing',finished:s.isFinished,
        time:fmtTime(Math.floor(s.totalRaceTime*10)/10),coins:s.coins||0,drifting:s.isDrifting,
        warning:r.human!.disconnected?'CONTROLLER LOST':undefined,
        wrongWay:this.phase==='racing'&&(r.human!.wrongWayTime||0)>WRONG_WAY_DELAY,
        driftTime:s.driftTime,boosting:s.boostTimer>0,icon:h?ICONS[h.shown]:'',
        itemLabel:(h?.kind&&ITEM_LABEL[h.kind]?ITEM_LABEL[h.kind][0]:h&&!h.kind?'ROLLING…':'ITEM')+(reserve?' · NEXT: '+(reserve.kind?ITEM_LABEL[reserve.kind]?.[0]||reserve.kind:'ROLLING…'):''),
        count:h?.count||0,rolling:!!h&&!h.kind,
        trial:this.trial?'TIME TRIAL · BEST '+(this.trial.best?fmtTime(this.trial.best.time):'—')+' · LAP '+(this.trial.best?.bestLap?fmtTime(this.trial.best.bestLap):'—')+' · '+(this.trial.previous?'RACE THE GHOST':'SET YOUR FIRST RECORD'):undefined,
      },this.humans.length>1);
    }
  }
}


// ---------- ink splats: ragged blobs with arms, droplets, drips and a wet shine ----------
function splatPath(cx: number, cy: number, r: number) {
  const n = 22, pts: Array<[number, number]> = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const arm = Math.random() < 0.28 ? 1.35 + Math.random() * 0.55 : 0.78 + Math.random() * 0.28;
    pts.push([cx + Math.cos(a) * r * arm, cy + Math.sin(a) * r * arm]);
  }
  // smooth closed curve through the points
  let d = '';
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    if (i === 0) d += 'M' + p1[0].toFixed(1) + ' ' + p1[1].toFixed(1);
    const c1x = p1[0] + (p2[0] - p0[0]) / 6, c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6, c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += 'C' + c1x.toFixed(1) + ' ' + c1y.toFixed(1) + ' ' + c2x.toFixed(1) + ' ' + c2y.toFixed(1) + ' ' + p2[0].toFixed(1) + ' ' + p2[1].toFixed(1);
  }
  return d + 'Z';
}
function inkSplats() {
  let html = '';
  const spots = [[28, 38, 30], [64, 48, 36], [46, 66, 24], [78, 26, 20], [16, 70, 18]];
  spots.forEach(([x, y, size], k) => {
    const jx = x + (Math.random() - 0.5) * 12, jy = y + (Math.random() - 0.5) * 12, sz = size * (0.85 + Math.random() * 0.35);
    const id = 'ink' + Math.random().toString(36).slice(2, 7);
    let drops = '';
    for (let i = 0; i < 7; i++) {
      const a = Math.random() * Math.PI * 2, dist = 58 + Math.random() * 30, rr = 2.5 + Math.random() * 5;
      drops += '<circle cx="' + (100 + Math.cos(a) * dist).toFixed(1) + '" cy="' + (100 + Math.sin(a) * dist).toFixed(1) + '" r="' + rr.toFixed(1) + '"/>';
    }
    let drips = '';
    for (let i = 0; i < 3; i++) {
      const dx = 70 + Math.random() * 60, w = 5 + Math.random() * 6, len = 30 + Math.random() * 60;
      drips += '<g class="drip" style="transform-origin:' + dx + 'px 120px"><rect x="' + (dx - w / 2).toFixed(1) + '" y="110" width="' + w.toFixed(1) + '" height="' + len.toFixed(1) + '" rx="' + (w / 2).toFixed(1) + '"/><circle cx="' + dx.toFixed(1) + '" cy="' + (110 + len).toFixed(1) + '" r="' + (w * 0.8).toFixed(1) + '"/></g>';
    }
    html += '<svg class="splat" viewBox="0 0 200 240" style="position:absolute;left:' + jx.toFixed(1) + '%;top:' + jy.toFixed(1) + '%;width:' + sz.toFixed(1) + '%;transform:translate(-50%,-42%) rotate(' + Math.round(Math.random() * 360) + 'deg);filter:drop-shadow(0 6px 8px rgba(0,0,0,.45));opacity:0" data-k="' + k + '">' +
      '<defs><radialGradient id="' + id + '" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#5b34a3"/><stop offset=".55" stop-color="#34196b"/><stop offset="1" stop-color="#1c0c3f"/></radialGradient></defs>' +
      '<g fill="url(#' + id + ')">' + drips + '<path d="' + splatPath(100, 100, 52) + '"/>' + drops + '</g>' +
      '<ellipse cx="82" cy="76" rx="20" ry="11" fill="#fff" opacity=".22" transform="rotate(-25 82 76)"/><circle cx="104" cy="66" r="5" fill="#fff" opacity=".3"/></svg>';
  });
  return html;
}
function animateSplats(el: HTMLElement) {
  el.querySelectorAll<SVGElement>('svg.splat').forEach((svg) => {
    const k = Number(svg.getAttribute('data-k')) || 0, base = svg.style.transform;
    svg.animate([
      { opacity: 0, transform: base + ' scale(0.2)' },
      { opacity: 1, transform: base + ' scale(1.18)', offset: 0.55 },
      { opacity: 1, transform: base + ' scale(1)' },
    ], { duration: 260, delay: k * 110, easing: 'cubic-bezier(.2,1.4,.4,1)', fill: 'forwards' });
    svg.querySelectorAll<SVGGElement>('g.drip').forEach((d) => {
      d.animate([{ transform: 'scaleY(0.05)' }, { transform: 'scaleY(1)' }], { duration: 2600, delay: 400 + k * 110, easing: 'ease-in', fill: 'forwards' });
    });
  });
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] as string));
}
