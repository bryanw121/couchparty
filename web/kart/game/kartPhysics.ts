import * as THREE from 'three';
import {FREE_SHOULDER,softenTrackBoundary} from './trackBounds';
import { RacerState, InputState } from '../types';
import { TrackSystem } from './track';
import { ParticleSystem } from './particles';
import { soundEngine } from './audio';
import { sfx } from './sfx';
import { KartMeshHandles } from './kartModel';
import {animateHeroDriver} from './heroAssets';
import {response} from './motion';
import {animateKartMotion} from './kartMotion';
import {animateDriverReaction} from './driverAnimation';
import {clampDriverWheel} from './driverGrip';

export class KartPhysicsEngine {
  public totalLaps = 3;
  private track: TrackSystem;
  private particles: ParticleSystem;

  constructor(track: TrackSystem, particles: ParticleSystem) {
    this.track = track;
    this.particles = particles;
  }

  public updateRacer(
    state: RacerState,
    input: InputState,
    meshHandles: KartMeshHandles,
    delta: number,
    allRacers: RacerState[]
  ) {
    this.track.features?.step(state, input, delta);
    // Keep the hit penalty, then settle facing the track's forward direction.
    if (state.spinOutTimer > 0) {
      const remaining = state.spinOutTimer;
      state.spinOutTimer = Math.max(0, remaining - delta);
      state.speed *= Math.max(0, 1 - delta * 2);
      const closest = this.track.getClosestTrackPoint(state.position.x,state.position.z);
      state.rotation.y += Math.min(delta, remaining) * 12 * Math.min(1, state.spinOutTimer / .3);
      if (state.spinOutTimer < .3) {
        const forward = Math.atan2(closest.point.tangentX, closest.point.tangentZ);
        const difference = Math.atan2(Math.sin(forward-state.rotation.y), Math.cos(forward-state.rotation.y));
        state.rotation.y += difference * Math.min(1, delta / Math.min(.3, remaining));
      }
      // A pre-hit drift or steering impulse must not turn us back around on recovery.
      state.angularVelocity = 0;
      state.steerSmooth = 0;
      state.slideAngle = 0;
      state.isDrifting = false;
      state.driftDirection = state.driftTime = state.driftLevel = 0;
      state.driftHeld = input.drift;
      state.hopT = 0;
      state.rotation.roll *= Math.max(0, 1 - delta * 10);
      if (state.spinOutTimer === 0) {
        state.speed = Math.max(0, state.speed);
        state.rotation.roll = 0;
      }
      // A spinning kart is still solid: the sliding delivery cart pushes it aside.
      this.track.features?.blockHazards(state);
      state.position.y = (this.track.getDrivingElevation?.(state.position.x,state.position.z)??closest.point.y) + .1 + (state.airHeight || 0);
      if(state.config.isPlayer){const v=state.config.audioVoice??0;soundEngine.updateEngine(state.speed/state.config.topSpeed,false,false,v);soundEngine.updateDriftScreech(false,0,0,v);soundEngine.updateRoadSound(0,'road',v);}
      this.syncMesh(state, meshHandles, delta);
      return;
    }

    if (state.invulnerableTimer > 0) {
      state.invulnerableTimer -= delta;
    }

    // Respawn / Reset requested
    if (input.respawn) {
      this.track.features?.reset(state);
      this.track.adventure?.reset(state);
      this.respawnOnTrack(state);
      return;
    }

    const { config } = state;
    const shortcutEffect=this.track.adventure?.step(state);
    const isGrounded = (state.airHeight || 0) < .15;

    // 1. Check if on road surface or grass
    const closest = this.track.getClosestTrackPoint(state.position.x, state.position.z);
    const halfW = this.track.roadWidth / 2;
    const scY = this.track.onShortcut(state.position.x, state.position.z);
    const onDirt = scY !== null && closest.distanceToCenter > halfW + 0.5;
    const isOffTrack = closest.distanceToCenter > halfW + 0.5 && !onDirt;

    // 2. Handle Boost Timers
    if (state.boostTimer > 0) {
      state.boostTimer -= delta;
      if (state.boostTimer <= 0) {
        state.boostMultiplier = 1.0;
      }
    }

    // 3. Calculate Effective Max Speed & Acceleration
    let effectiveTopSpeed = config.topSpeed * state.boostMultiplier;
    if (state.shrinkTimer && state.shrinkTimer > 0) { state.shrinkTimer -= delta; effectiveTopSpeed *= 0.72; }
    if (state.starTimer && state.starTimer > 0) { state.starTimer -= delta; effectiveTopSpeed *= 1.18; }
    // coins: each one adds a little top speed
    effectiveTopSpeed *= 1 + 0.012 * (state.coins || 0);
    if (state.rideTimer && state.rideTimer > 0) { state.rideTimer -= delta; effectiveTopSpeed *= 1.35; state.speed = Math.max(state.speed, config.topSpeed * 1.45); }
    if (state.ghostTimer && state.ghostTimer > 0) state.ghostTimer -= delta;
    if (state.inkTimer && state.inkTimer > 0) state.inkTimer -= delta;
    let accelRate = config.acceleration;
    // Shortcut dirt: slow, unless you're boosting through it
    if (onDirt && isGrounded && state.boostTimer <= 0 && !(state.starTimer && state.starTimer > 0) && !(state.rideTimer && state.rideTimer>0)) {
      effectiveTopSpeed = Math.min(effectiveTopSpeed, config.topSpeed * (shortcutEffect?.speedRatio??.66));
      // Rough routes scrub speed promptly; coasting in at road speed is not a free shortcut.
      if(state.speed>effectiveTopSpeed)state.speed=THREE.MathUtils.lerp(state.speed,effectiveTopSpeed,Math.min(1,delta*4));
    }

    if (isOffTrack && isGrounded) {
      // grass slows you down, but never to a crawl (boosts power through it)
      if (state.boostTimer <= 0) effectiveTopSpeed = Math.min(effectiveTopSpeed, config.topSpeed * 0.66);
      accelRate *= 0.8;
      // Emit grass dust
      if (Math.abs(state.speed) > 5 && Math.random() < 0.4) {
        this.particles.emitTireSmoke(
          new THREE.Vector3(state.position.x, state.position.y, state.position.z),
          true
        );
      }
    }

    // 4. Throttle & Braking
    if (input.throttle) {
      if (state.speed < effectiveTopSpeed) {
        // quick pickup that eases off near top speed
        const near = Math.max(0, Math.min(1, state.speed / effectiveTopSpeed));
        state.speed += accelRate * (1.35 - 0.85 * near) * delta * (state.boostTimer > 0 ? 1.4 : 1.0);
      } else {
        // Natural deceleration towards top speed if boosted ended
        state.speed -= 10 * delta;
      }
    } else if (input.brake) {
      if (state.speed > 0) {
        state.speed -= 35 * delta; // Strong braking
      } else if (state.speed > -12) {
        state.speed -= 14 * delta; // Reverse
      }
    } else {
      // Natural rolling drag
      const drag = isOffTrack ? 13 : 9;
      if (state.speed > 0) {
        state.speed = Math.max(0, state.speed - drag * delta);
      } else if (state.speed < 0) {
        state.speed = Math.min(0, state.speed + drag * delta);
      }
    }

    // 5. Steering & Drift Mechanics
    const speedRatio = Math.abs(state.speed) / config.topSpeed;
    // Karts can't pivot in place: turning fades in with speed, then holds steady
    const baseSteerSpeed = config.handling * 0.68 * Math.min(1, speedRatio / 0.3)*(shortcutEffect?.grip??1);

    let rawSteer = typeof input.steer === 'number' ? input.steer : 0;
    if (input.steerLeft) rawSteer += 1;
    if (input.steerRight) rawSteer -= 1;
    rawSteer = Math.max(-1, Math.min(1, rawSteer));
    // Continuous dead zone: crossing its edge must not introduce a steering step.
    rawSteer = Math.sign(rawSteer) * Math.max(0, (Math.abs(rawSteer) - .05) / .95);
    // Softer near center, full lock at the ends: small corrections stay small
    rawSteer = Math.sign(rawSteer) * (0.4 * Math.abs(rawSteer) + 0.6 * rawSteer * rawSteer);
    // Calm small high-speed corrections while preserving full steering lock.
    rawSteer *= 1 - .18 * THREE.MathUtils.clamp((speedRatio-.6)/.6,0,1) * (1-Math.abs(rawSteer));
    // Smooth the wheel: phone input arrives in bursts, so ease toward it instead of snapping
    const prev = state.steerSmooth || 0;
    const rate = (Math.abs(rawSteer) < Math.abs(prev) || Math.sign(rawSteer) !== Math.sign(prev)) ? 18 : 14;
    state.steerSmooth = prev + (rawSteer - prev) * response(rate, delta);
    if (Math.abs(state.steerSmooth) < 0.002 && rawSteer === 0) state.steerSmooth = 0;
    const steerIn = rawSteer;
    rawSteer = state.steerSmooth;

    // Hop: pressing drift makes the kart hop; steer while airborne and you land in a drift that way
    const pressed = input.drift && !state.driftHeld;
    state.driftHeld = input.drift;
    if (isGrounded && pressed && !state.isDrifting && (state.hopT || 0) <= 0 && Math.abs(state.speed) > 6) {
      state.hopT = 0.22;
      if (state.config.isPlayer && state.config.audioLead !== false) sfx.hop();
    }
    if ((state.hopT || 0) > 0) {
      state.hopT! -= delta;
      if (state.hopT! <= 0 && input.drift && !state.isDrifting && Math.abs(state.speed) > 10 && Math.abs(steerIn) > 0.1) {
        state.isDrifting = true;
        state.driftDirection = Math.sign(steerIn);
        state.driftTime = 0;
        state.driftLevel = 0;
      }
    }

    // Continue or Cancel Drift
    if (state.isDrifting && isGrounded) {
      if (!input.drift || Math.abs(state.speed) < 8) {
        // Release Drift -> TRIGGER MINI TURBO BOOST!
        if (state.driftLevel > 0) {
          this.triggerDriftBoost(state);
        }
        state.isDrifting = false;
        state.driftDirection = 0;
        state.driftTime = 0;
        state.driftLevel = 0;
      } else {
        // Charge builds significantly faster when curving inward into the drift
        const into = Math.max(-1, Math.min(1, rawSteer * state.driftDirection));
        state.driftTime += delta * (0.65 + 1.15 * Math.max(0, into));

        // Boost levels: blue (0.55s), orange (1.25s), purple ultra (2.1s)
        if (state.driftTime > 2.1) {
          state.driftLevel = 3;
        } else if (state.driftTime > 1.25) {
          state.driftLevel = 2;
        } else if (state.driftTime > 0.55) {
          state.driftLevel = 1;
        }

        // Responsive Mario-Kart-style drift arc control:
        // Curving inward (+1) carves much tighter than normal steering (1.12x handling);
        // neutral (0) holds a smooth medium arc (0.62x);
        // curving outward (-1) widens/straightens the line cleanly (0.16x) to hug exits.
        const driftSteerMod = Math.max(-1, Math.min(1, rawSteer * state.driftDirection));
        const arcFactor = driftSteerMod >= 0
          ? 0.62 + driftSteerMod * 0.50
          : 0.62 + driftSteerMod * 0.46;
        const driftAngularSpeed = config.handling * arcFactor * state.driftDirection;
        state.angularVelocity = THREE.MathUtils.lerp(state.angularVelocity, driftAngularSpeed, response(10, delta));

        // Visual roll & slide angle scale with inward/outward joystick curve
        state.rotation.roll = THREE.MathUtils.lerp(
          state.rotation.roll,
          -state.driftDirection * (0.15 + 0.08 * driftSteerMod),
          response(10, delta)
        );

        // Emit drift sparks from rear tires
        if (state.driftLevel > 0) {
          const sparkWorldPos = new THREE.Vector3();
          if (state.driftDirection > 0) {
            meshHandles.rearRightWheel.getWorldPosition(sparkWorldPos);
          } else {
            meshHandles.rearLeftWheel.getWorldPosition(sparkWorldPos);
          }
          this.particles.emitDriftSparks(sparkWorldPos, state.driftLevel, state.rotation.y);
        }
      }
    }
    if (!state.isDrifting || !isGrounded) {
      // Normal standard steering
      const settlingDrift = Math.abs(state.slideAngle || 0) > .01;
      const turnResponse = response(settlingDrift ? 8 : 12, delta);
      if (rawSteer !== 0 && Math.abs(state.speed) > 0.5) {
        const reverseFactor = state.speed < 0 ? -1 : 1;
        state.angularVelocity = THREE.MathUtils.lerp(state.angularVelocity, rawSteer * baseSteerSpeed * reverseFactor, turnResponse);
      } else {
        state.angularVelocity = THREE.MathUtils.lerp(state.angularVelocity, 0, settlingDrift ? turnResponse : response(14, delta));
      }

      state.rotation.roll = THREE.MathUtils.lerp(
        state.rotation.roll,
        -rawSteer * 0.08 * speedRatio,
        response(8, delta)
      );
    }

    // Apply angular velocity to kart heading
    state.rotation.y += state.angularVelocity * delta;

    // 6. Forward Velocity & Slide Vector
    // Ease into and out of the drift slide instead of jumping sideways; inward steer kicks tail out further
    const driftCurve = state.isDrifting ? Math.max(-1, Math.min(1, rawSteer * state.driftDirection)) : 0;
    const targetSlide = state.isDrifting ? state.driftDirection * (0.24 + 0.10 * driftCurve) : 0;
    state.slideAngle = THREE.MathUtils.lerp(state.slideAngle || 0, targetSlide, response(state.isDrifting ? 7 : 8, delta));
    const heading = state.rotation.y + state.slideAngle;

    const vx = Math.sin(heading) * state.speed;
    const vz = Math.cos(heading) * state.speed;

    if (state.isGliding) {
      const roadHeading = Math.atan2(closest.point.tangentX, closest.point.tangentZ);
      const difference = Math.atan2(Math.sin(roadHeading-state.rotation.y),Math.cos(roadHeading-state.rotation.y));
      state.rotation.y += difference * Math.min(1, delta * .7);
    }
    const previousPosition={x:state.position.x,z:state.position.z};
    state.position.x += vx * delta;
    state.position.z += vz * delta;
    // Bump shove decays fast
    if (state.bumpX || state.bumpZ) {
      state.position.x += (state.bumpX || 0) * delta;
      state.position.z += (state.bumpZ || 0) * delta;
      const k = Math.exp(-delta * 6);
      state.bumpX = (state.bumpX || 0) * k; state.bumpZ = (state.bumpZ || 0) * k;
      if (Math.abs(state.bumpX) + Math.abs(state.bumpZ) < 0.05) state.bumpX = state.bumpZ = 0;
    }

    // Follow terrain elevation smoothly
    const surface=this.track.getDrivingElevation?.(state.position.x,state.position.z)??(onDirt?scY!:closest.point.y);
    const targetHeight=surface+.1+(state.airHeight||0);
    state.position.y=Math.max(targetHeight,THREE.MathUtils.lerp(state.position.y,targetHeight,response(12,delta)));

    // 7. Let players explore the shoulder and take boost jumps freely. Only
    // grounded karts far outside it get a gradual return, not an invisible hit.
    if (isGrounded && !onDirt && closest.distanceToCenter > halfW + FREE_SHOULDER - 1) {
      const edge=this.track.getClosestTrackPoint(state.position.x,state.position.z);
      if(softenTrackBoundary(state,edge.point,this.track.roadWidth,delta)==='recover')this.recoverRacer(state);
    }

    // 8. Kart-to-Kart Collisions
    this.handleKartCollisions(state, allRacers);
    if(this.track.solids?.resolve(state.position,previousPosition)){
      this.bounceOffScenery(state,heading);
    }
    this.track.features?.blockHazards(state);

    // 9. Particle emissions for boost & exhaust
    if (state.boostTimer > 0) {
      const exhaustWorldPos = new THREE.Vector3();
      meshHandles.rootGroup.getWorldPosition(exhaustWorldPos);
      this.particles.emitBoostFlames(exhaustWorldPos, state.rotation.y);
    }

    // 10. Update Lap & Track Progress
    this.updateProgression(state);

    // 11. Sync Visual 3D Mesh
    this.syncMesh(state, meshHandles, delta);

    // 12. Audio: every human kart has its own motor voice, panned to their side of the TV
    if (state.config.isPlayer && !state.isFinished && state.speed < -2) sfx.reverse();
    if (state.config.isPlayer) {
      const voice = state.config.audioVoice ?? 0;
      if (state.isFinished) { soundEngine.stopEngine(voice); return; }
      soundEngine.updateEngine(
        state.speed / config.topSpeed,
        input.throttle,
        state.boostTimer > 0,
        voice
      );
      soundEngine.updateDriftScreech(state.isDrifting, state.driftLevel, state.speed, voice);
      soundEngine.updateRoadSound(state.speed,!isGrounded?'air':isOffTrack||onDirt?'rough':'road', voice);
    }
  }

  // Scenery is solid: kill the speed going into it (head-on stops, a glancing
  // scrape keeps most of it), push the kart back a little, and record the hit
  // so the TV, phone and speakers can react.
  private bounceOffScenery(state: RacerState, heading: number) {
    const hit = this.track.solids?.lastHit;
    state.bumpX = state.bumpZ = 0;
    if (!hit) { state.speed *= 0.9; return; }
    const into = -(Math.sin(heading) * hit.normalX + Math.cos(heading) * hit.normalZ) * Math.sign(state.speed || 1);
    if (into <= 0) return; // moving away already
    const impact = Math.abs(state.speed) * into;
    if (impact <= 3 && Math.abs(state.speed) > 8 && state.config.isPlayer && !state.isFinished) {
      const now = performance.now();
      if (!state.scrapeAt || now - state.scrapeAt > 120) { state.scrapeAt = now; sfx.scrape(Math.abs(state.speed) / 43); }
    }
    state.speed *= 1 - 0.9 * into;
    state.bumpX = hit.normalX * Math.min(10, impact * 0.35);
    state.bumpZ = hit.normalZ * Math.min(10, impact * 0.35);
    const now = performance.now();
    if (impact > 3 && (!state.wallHit || now - state.wallHit.at > 250)) {
      state.wallHit = { at: now, power: Math.min(1, impact / 30), normalX: hit.normalX, normalZ: hit.normalZ };
      if (state.config.isPlayer && !state.isFinished) sfx.wall(state.wallHit.power);
    }
  }

  private triggerDriftBoost(state: RacerState) {
    let boostDuration = 0.85;
    let multiplier = 1.38;
    let snapRatio = 1.22;

    if (state.driftLevel === 2) {
      boostDuration = 1.45;
      multiplier = 1.52;
      snapRatio = 1.30;
    } else if (state.driftLevel === 3) {
      boostDuration = 2.05;
      multiplier = 1.68;
      snapRatio = 1.38;
    }

    state.boostTimer = boostDuration;
    state.boostMultiplier = multiplier;
    state.speed = Math.max(state.speed, state.config.topSpeed * snapRatio);

    if (state.config.isPlayer) {
      soundEngine.playBoostSound();
    }
  }

  public triggerStartBoost(state: RacerState) {
    state.boostTimer = 1.8;
    state.boostMultiplier = 1.45;
    state.speed = state.config.topSpeed * 1.2;
    if (state.config.isPlayer) {
      soundEngine.playBoostSound();
    }
  }

  private handleKartCollisions(state: RacerState, allRacers: RacerState[]) {

    for (const other of allRacers) {
      if (other.config.id === state.config.id || Math.abs((state.airHeight || 0) - (other.airHeight || 0)) > 2) continue;
      if ((state.ghostTimer || 0) > 0 || (other.ghostTimer || 0) > 0) continue;

      // Karts are long, not round: test two capsules (body length along the
      // heading) so noses and tails no longer sink into each other.
      if (Math.abs(state.position.x - other.position.x) > 4 || Math.abs(state.position.z - other.position.z) > 4) continue;
      const contact = capsuleContact(state, other);
      if (!contact) continue;
      const {dx, dz, dist} = contact;

      if (dist < KART_RADIUS * 2 && dist > 0.001) {
        // Collision overlap resolution
        const overlap = KART_RADIUS * 2 - dist;
        const nx = dx / dist;
        const nz = dz / dist;

        // Heavier karts move less and shove harder
        const wa = state.config.weight || 2, wb = other.config.weight || 2;
        const shareA = wb / (wa + wb), shareB = wa / (wa + wb);
        state.position.x += nx * overlap * shareA;
        state.position.z += nz * overlap * shareA;
        other.position.x -= nx * overlap * shareB;
        other.position.z -= nz * overlap * shareB;

        // Sideways shove, stronger the harder they hit
        const closing = Math.min(30, Math.abs(state.speed - other.speed) + 6);
        const now = performance.now();
        if (!state.bumpedAt || now - state.bumpedAt > 250) {
          const star = (r: RacerState) => (r.starTimer && r.starTimer > 0 ? 3 : 1);
          state.bumpX = (state.bumpX || 0) + nx * closing * 0.55 * shareA * star(other) / star(state);
          state.bumpZ = (state.bumpZ || 0) + nz * closing * 0.55 * shareA * star(other) / star(state);
          other.bumpX = (other.bumpX || 0) - nx * closing * 0.55 * shareB * star(state) / star(other);
          other.bumpZ = (other.bumpZ || 0) - nz * closing * 0.55 * shareB * star(state) / star(other);
          state.bumpedAt = other.bumpedAt = now;
          if ((state.config.isPlayer && !state.isFinished) || (other.config.isPlayer && !other.isFinished)) sfx.bump();
        }

        // Exchange some speed (light karts lose more)
        const avgSpeed = (state.speed * wa + other.speed * wb) / (wa + wb);
        state.speed = THREE.MathUtils.lerp(state.speed, avgSpeed, 0.5 * shareA);
        other.speed = THREE.MathUtils.lerp(other.speed, avgSpeed, 0.5 * shareB);
      }
    }
  }

  private updateProgression(state: RacerState) {
    if(state.isFinished)return;
    const closest = this.track.getClosestTrackPoint(state.position.x, state.position.z);
    const totalPoints = this.track.trackPoints.length;
    const currentIndex = closest.index;

    // Checkpoint navigation
    const prevIndex = state.checkpointIndex;
    const forwardDiff = (currentIndex - prevIndex + totalPoints) % totalPoints;

    // Ensure forward progression
    if (forwardDiff > 0 && forwardDiff < totalPoints / 3) {
      state.checkpointIndex = currentIndex;
      state.splineProgress = currentIndex / totalPoints;

      // Lap completion detection (passing from near end of track to near start)
      if (prevIndex > totalPoints * 0.85 && currentIndex < totalPoints * 0.15) {
        state.currentLap += 1;
        state.lapTimes.push(state.currentLapTime);

        if (state.bestLapTime === null || state.currentLapTime < state.bestLapTime) {
          state.bestLapTime = state.currentLapTime;
        }

        if (state.config.isPlayer) {
          soundEngine.playLapChime(state.currentLap === (this.totalLaps || 3));
        }

        state.currentLapTime = 0;
      }
    }

    // Total distance traveled metric for live ranking
    state.totalDistance = (state.currentLap - 1) * this.track.totalLength + closest.point.distance;
  }

  private respawnOnTrack(state: RacerState) {
    const closest = this.track.getClosestTrackPoint(state.position.x, state.position.z);
    state.position.x = closest.point.x;
    state.position.y = closest.point.y + 0.1;
    state.position.z = closest.point.z;

    // Face track tangent forward
    state.rotation.y = Math.atan2(closest.point.tangentX, closest.point.tangentZ);
    state.rotation.roll = 0;
    state.rotation.pitch = 0;
    state.speed = 0;
    state.angularVelocity = 0;
    state.isDrifting = false;
    state.driftLevel = 0;
    state.boostTimer = 0;
    state.invulnerableTimer = 1.5;
    state.spinOutTimer=0;state.steerSmooth=0;state.slideAngle=0;state.driftDirection=state.driftTime=0;state.hopT=0;
    state.bumpX=state.bumpZ=0;state.boostMultiplier=1;
  }
  public recoverRacer(state:RacerState){this.track.features?.reset(state);this.track.adventure?.reset(state);this.respawnOnTrack(state);}

  private syncMesh(state: RacerState, meshHandles: KartMeshHandles, delta: number) {
    const { rootGroup, bodyGroup, frontLeftWheel, frontRightWheel, rearLeftWheel, rearRightWheel, steeringWheel, driverHead } = meshHandles;

    // Root position & main yaw rotation
    const hop = (state.hopT || 0) > 0 ? Math.sin((1 - state.hopT! / 0.26) * Math.PI) * 0.45 : 0;
    rootGroup.position.set(state.position.x, state.position.y + hop, state.position.z);
    rootGroup.rotation.y = state.rotation.y;

    // Body roll (drift lean) and pitch
    bodyGroup.rotation.z = state.rotation.roll + (state.trickRoll || 0);
    bodyGroup.rotation.x = state.rotation.pitch;

    // Wheels rotation (rolling with speed)
    const wheelRotSpeed = (state.speed / 0.3) * delta;
    frontLeftWheel.children[0].rotation.x += wheelRotSpeed;
    frontRightWheel.children[0].rotation.x += wheelRotSpeed;
    rearLeftWheel.children[0].rotation.x += wheelRotSpeed;
    rearRightWheel.children[0].rotation.x += wheelRotSpeed;

    // Front wheels steering angle
    const targetSteer = state.isDrifting
      ? state.driftDirection * 0.45
      : (state.angularVelocity / 2.5);
    frontLeftWheel.rotation.y = THREE.MathUtils.lerp(frontLeftWheel.rotation.y, targetSteer, delta * 15);
    frontRightWheel.rotation.y = THREE.MathUtils.lerp(frontRightWheel.rotation.y, targetSteer, delta * 15);

    // Steering wheel turning
    clampDriverWheel(steeringWheel,-targetSteer*1.8,driverHead.userData.character||'');

    // Driver head looks into turn
    driverHead.rotation.y = THREE.MathUtils.lerp(driverHead.rotation.y, targetSteer * 0.8, delta * 10);
    animateHeroDriver(driverHead,delta,targetSteer,Math.abs(state.speed),state.isDrifting,state.isFinished);
    animateKartMotion(state,meshHandles,delta);
    animateDriverReaction(driverHead,delta,{hit:state.spinOutTimer>0,boost:state.boostTimer>0,air:(state.airHeight||0)>.3,steer:state.angularVelocity});
  }
}

// Kart footprint as a capsule: about 2m wide and 3.1m long, matching the bodies.
export const KART_RADIUS = 0.98, KART_HALF_LENGTH = 0.56;
function closestOnSegment(px: number, pz: number, ax: number, az: number, bx: number, bz: number) {
  const ex = bx - ax, ez = bz - az, len = ex * ex + ez * ez;
  const t = len > 1e-9 ? Math.max(0, Math.min(1, ((px - ax) * ex + (pz - az) * ez) / len)) : 0;
  return [ax + ex * t, az + ez * t];
}
/** Closest points between two kart capsules: the push direction and distance. */
export function capsuleContact(a: RacerState, b: RacerState) {
  const seg = (s: RacerState) => {
    const fx = Math.sin(s.rotation.y) * KART_HALF_LENGTH, fz = Math.cos(s.rotation.y) * KART_HALF_LENGTH;
    return [s.position.x - fx, s.position.z - fz, s.position.x + fx, s.position.z + fz];
  };
  const [a0x, a0z, a1x, a1z] = seg(a), [b0x, b0z, b1x, b1z] = seg(b);
  let best: { dx: number; dz: number; dist: number } | null = null;
  // Segment-segment distance in 2D: the minimum is at an endpoint of one of them
  // unless they cross, which a centre-line test covers below.
  const tryPair = (px: number, pz: number, qx: number, qz: number, sign: number) => {
    const dx = (px - qx) * sign, dz = (pz - qz) * sign, dist = Math.hypot(dx, dz);
    if (!best || dist < best.dist) best = { dx, dz, dist };
  };
  for (const [px, pz] of [[a0x, a0z], [a1x, a1z]]) { const [qx, qz] = closestOnSegment(px, pz, b0x, b0z, b1x, b1z); tryPair(px, pz, qx, qz, 1); }
  for (const [px, pz] of [[b0x, b0z], [b1x, b1z]]) { const [qx, qz] = closestOnSegment(px, pz, a0x, a0z, a1x, a1z); tryPair(px, pz, qx, qz, -1); }
  const found = best as { dx: number; dz: number; dist: number } | null;
  if (!found) return null;
  if (found.dist < 0.001) {
    // Crossed centre lines: push apart along the line between kart centres.
    const dx = a.position.x - b.position.x, dz = a.position.z - b.position.z, d = Math.hypot(dx, dz) || 0.001;
    return { dx: dx / d * 0.002, dz: dz / d * 0.002, dist: 0.002 };
  }
  return found;
}
