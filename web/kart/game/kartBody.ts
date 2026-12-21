import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { CHARACTER_FOR_TOPPER } from './driverModel';
import { RacerConfig } from '../types';
import {surfaceTexture} from './artDirection';
import {hasHeroAsset,addHeroAsset} from './heroAssets';

// Visual bodies use the same wheelbase and attachment points, keeping driving consistent.
export function createKartBody(body: THREE.Group, config: RacerConfig) {
  const character=CHARACTER_FOR_TOPPER[config.topper||'cap']||'mario';
  const royal=character==='peach'||character==='daisy',heavy=character==='bowser'||character==='donkeykong';
  const buggy=character==='yoshi'||character==='toad';
  const mat=(color:THREE.ColorRepresentation,roughness=.26,metalness=.14)=>{
    const m=new THREE.MeshPhysicalMaterial({color,roughness,metalness,clearcoat:roughness<.5?(metalness<.35?.88:.35):0,clearcoatRoughness:.14});m.userData.preserveShading=true;return m;
  };
  const emissiveMat=(color:THREE.ColorRepresentation,emissive:THREE.ColorRepresentation,intensity=.45,roughness=.15)=>{
    const m=new THREE.MeshPhysicalMaterial({color,emissive,emissiveIntensity:intensity,roughness,metalness:.05,clearcoat:.9,clearcoatRoughness:.1});m.userData.preserveShading=true;return m;
  };
  const paint=mat(config.color,.22,.16),cream=mat(0xfff6e5,.28,.08),dark=mat(0x1b212e,.62,.08),chrome=mat(0xdce8f2,.15,.84),gold=mat(0xffc940,.2,.78);
  const secondary=mat(character==='mario'||character==='luigi'?0x2454d6:character==='toad'?0xf23d3d:character==='yoshi'?0xfff6dc:character==='bowser'?0x1d232f:character==='donkeykong'?0x8c4c20:0xffda78,.26,.14);
  const accent=mat(character==='bowser'?0x268e4a:character==='peach'?0xe44a90:character==='daisy'?0xf47a1f:character==='yoshi'?0xf45d26:character==='donkeykong'?0xd92f28:0x2b62e8,.24,.18);
  const headGlow=emissiveMat(0xfff8e2,0xffe8a8,.45),tailGlow=emissiveMat(0xff3838,0xff1e1e,.5);
  dark.roughnessMap=surfaceTexture('rubber');
  const trim=royal||character==='bowser'?gold:chrome;
  const sphere=new THREE.SphereGeometry(1,22,16);
  function mesh(geometry:THREE.BufferGeometry,m:THREE.Material,x:number,y:number,z:number){const o=new THREE.Mesh(geometry,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;body.add(o);return o;}
  function rounded(m:THREE.Material,x:number,y:number,z:number,w:number,h:number,d:number,r=.08){return mesh(new RoundedBoxGeometry(w,h,d,3,Math.min(r,h/2-.001,w/2-.001,d/2-.001)),m,x,y,z);}
  function ellipsoid(m:THREE.Material,x:number,y:number,z:number,sx:number,sy:number,sz:number){const o=mesh(sphere,m,x,y,z);o.scale.set(sx,sy,sz);return o;}

  if(character==='steve'){
    // Authentic blocky Minecraft Iron Minecart with steel rim rails, corner brackets, rivets, glowstone headlights, and rear furnace booster.
    const iron=mat(0x88909c,.36,.58),ironBright=mat(0xb2bac6,.28,.66),ironDark=mat(0x4a505a,.48,.46),ironFloor=mat(0x2c3038,.72,.28);
    const stone=mat(0x6c7076,.82,.04),stoneDark=mat(0x363940,.85,.06),ember=emissiveMat(0xff9838,0xff5212,.85,.3);
    const glowstone=emissiveMat(0xffe680,0xffc83d,.75,.25),redstone=emissiveMat(0xff3030,0xe01818,.8,.2);
    const oak=mat(0x8c6234,.72,.02),grass=mat(0x52a83c,.72,.02),dirt=mat(0x7c5332,.8,.02),diamond=mat(0x3ce6e0,.18,.35);
    const box=(m:THREE.Material,x:number,y:number,z:number,w:number,h:number,d:number,name?:string)=>{
      const o=mesh(new THREE.BoxGeometry(w,h,d),m,x,y,z);if(name)o.name=name;return o;
    };
    // Lower undercarriage frame & hollow minecart floor (open top so Steve sits inside!).
    box(ironDark,0,.22,0,1.26,.14,2.28,'chassis');
    box(ironFloor,0,.32,0,1.28,.10,2.08,'sculpted-body-shell');
    // Four genuine hollow iron walls around the minecart cockpit.
    for(const s of [-1,1])box(iron,s*.61,.52,0,.11,.36,2.14);
    for(const z of [-1.01,1.01])box(iron,0,.52,z,1.32,.36,.12);
    // Chunky bright iron top rim rails wrapping all four sides.
    for(const s of [-1,1])box(ironBright,s*.63,.72,0,.14,.09,2.22);
    for(const z of [-1.04,1.04])box(ironBright,0,.72,z,1.38,.09,.14);
    // Dark steel corner brackets, side ribs, and pixel rivets along the minecart hull.
    for(const s of [-1,1]){
      for(const z of [-1.02,1.02])box(ironDark,s*.655,.50,z,.07,.46,.16);
      for(const z of [-.52,0,.52]){
        box(ironDark,s*.668,.50,z,.04,.40,.08);
        box(ironBright,s*.685,.60,z,.025,.055,.055);
        box(ironBright,s*.685,.40,z,.025,.055,.055);
      }
      // Side iron rail fenders and axle mounts.
      box(ironDark,s*.68,.30,.85,.12,.10,.36);
      box(ironDark,s*.68,.30,-.85,.12,.10,.36);
      // Front glowstone headlights + iron frames.
      box(ironDark,s*.42,.54,1.09,.22,.20,.06);
      box(glowstone,s*.42,.54,1.12,.14,.12,.04);
      // Rear redstone taillights + iron frames.
      box(ironDark,s*.46,.55,-1.09,.18,.16,.06);
      box(redstone,s*.46,.55,-1.12,.12,.10,.04);
    }
    // Front & rear iron rail bumpers + wooden minecart seat bench.
    box(ironBright,0,.27,1.20,1.40,.14,.18);
    box(ironDark,0,.27,-1.18,1.36,.12,.16);
    box(oak,0,.54,-.38,.86,.10,.36);
    box(oak,0,.72,-.54,.84,.28,.10);
    // Rear Minecart Furnace booster with glowing embers & dual iron exhaust chimneys.
    box(stone,0,.56,-1.02,.56,.44,.42);
    box(stoneDark,0,.49,-1.235,.36,.16,.04);
    box(ember,0,.49,-1.248,.28,.10,.03);
    box(stoneDark,0,.67,-1.235,.38,.08,.04);
    for(const s of [-1,1]){
      box(ironDark,s*.24,.38,-1.28,.13,.13,.34);
      box(ironFloor,s*.24,.38,-1.455,.09,.09,.02);
    }
    // Iconic mini Minecraft Grass & Diamond emblem on the front nose.
    const emblem=new THREE.Group();emblem.name='steve-emblem';emblem.position.set(0,.54,1.09);body.add(emblem);
    const badge=(w:number,h:number,d:number,m:THREE.Material,x=0,y=0,z=0)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=true;emblem.add(o);};
    badge(.24,.24,.06,dirt,0,-.02,0);
    badge(.245,.08,.065,grass,0,.07,0);
    badge(.06,.06,.07,diamond,-.05,-.03,.005);
    badge(.05,.05,.07,diamond,.06,.01,.005);
    // Rear blocky race-number plate.
    const plate=new THREE.Group();plate.position.set(0,.78,-1.14);plate.rotation.y=Math.PI;body.add(plate);
    plate.add(new THREE.Mesh(new THREE.BoxGeometry(.26,.19,.03),ironBright));
    const segments:Record<number,number[]>={1:[1,2],2:[0,1,6,4,3],3:[0,1,6,2,3],4:[5,6,1,2],5:[0,5,6,2,3],6:[0,5,6,4,2,3],7:[0,1,2],8:[0,1,2,3,4,5,6],9:[0,1,2,3,5,6],0:[0,1,2,3,4,5]};
    const positions=[[0,.06],[.04,.03],[.04,-.03],[0,-.06],[-.04,-.03],[-.04,.03],[0,0]];
    for(const i of segments[config.number%10]||segments[0]){const horiz=i===0||i===3||i===6;const o=new THREE.Mesh(new THREE.BoxGeometry(horiz?.055:.012,horiz?.012:.045,.01),ironFloor);o.position.set(positions[i][0],positions[i][1],.02);plate.add(o);}
    body.userData.character=character;
    return {paint,secondary:ironBright,dark:ironDark,chrome:iron,trim:ironBright,character,heavy:false};
  }

  if(character==='mario'&&hasHeroAsset('kart')){
    addHeroAsset(body,'kart');
    // Add signature swept twin chrome exhaust headers and glowing lights to Mario's hero kart.
    for(const s of [-1,1]){
      const upperPipe=mesh(new THREE.CylinderGeometry(.062,.048,.48,14),chrome,s*.35,.64,-1.04);
      upperPipe.rotation.x=1.08;upperPipe.rotation.z=-s*.18;
      const lowerPipe=mesh(new THREE.CylinderGeometry(.054,.044,.4,12),chrome,s*.42,.5,-.98);
      lowerPipe.rotation.x=1.18;lowerPipe.rotation.z=-s*.22;
      ellipsoid(headGlow,s*.46,.47,1.19,.068,.055,.022);
      ellipsoid(tailGlow,s*.48,.51,-1.09,.075,.04,.025);
    }
    body.userData.character=character;
    return {paint,secondary,dark,chrome,trim,character,heavy};
  }

  const floor=rounded(dark,0,.23,0,heavy?1.32:1.25,.14,2.35,.06);floor.name='chassis';
  // Swept body shell with archetype-tuned silhouette proportions.
  const bodyScale=heavy?1.08:royal?1.03:buggy?.96:1;
  const sections=new THREE.CatmullRomCurve3([
    new THREE.Vector3(.04*bodyScale,.38,-1.06),
    new THREE.Vector3(.5*bodyScale,.4,-.84),
    new THREE.Vector3(.59*bodyScale,.41,-.3),
    new THREE.Vector3(.49*bodyScale,.39,.25),
    new THREE.Vector3(.56*bodyScale,.4,.75),
    new THREE.Vector3(.06*bodyScale,.36,1.24),
  ]);
  const bodyPositions:number[]=[],bodyUV:number[]=[],bodyIndices:number[]=[];
  for(let i=0;i<=40;i++){const p=sections.getPoint(i/40);for(let j=0;j<=24;j++){const a=j/24*Math.PI*2;bodyPositions.push(Math.cos(a)*p.x,p.y+Math.sin(a)*(heavy?.19:.17),p.z);bodyUV.push(j/24,i/40);if(i<40&&j<24){const k=i*25+j;bodyIndices.push(k,k+25,k+1,k+1,k+25,k+26);}}}
  for(let i=0;i<bodyIndices.length;i+=3){const b=bodyIndices[i+1];bodyIndices[i+1]=bodyIndices[i+2];bodyIndices[i+2]=b;}
  const bodyGeometry=new THREE.BufferGeometry();bodyGeometry.setAttribute('position',new THREE.Float32BufferAttribute(bodyPositions,3));bodyGeometry.setAttribute('uv',new THREE.Float32BufferAttribute(bodyUV,2));bodyGeometry.setIndex(bodyIndices);bodyGeometry.computeVertexNormals();
  mesh(bodyGeometry,character==='bowser'?secondary:paint,0,0,0).name='sculpted-body-shell';

  // Bucket seat with padded bolsters and stitched backrest.
  const seat=rounded(dark,0,.67,-.39,.62,.64,.2,.085);seat.rotation.x=.12;
  rounded(royal?gold:secondary,0,.84,-.45,.52,.19,.12,.05);
  for(const s of [-1,1])rounded(dark,s*.31,.62,-.32,.09,.44,.22,.04);
  for(const x of [-.17,0,.17])rounded(accent,x,.64,-.27,.025,.35,.022,.01);

  // Archetype side pods, fenders, and suspension.
  for(const s of [-1,1]){
    const podMat=character==='bowser'?secondary:royal?paint:secondary;
    const pod=ellipsoid(podMat,s*.64,.4,-.12,heavy?.24:royal?.23:.21,heavy?.25:royal?.21:.19,royal?.78:.71);pod.name='side-pod';
    rounded(trim,s*(heavy?.7:.68),.36,-.08,.075,.065,1.06,.03);
    if(character==='bowser'){
      // Sculpted flame-gold side trim accent on Bowser's muscle kart.
      rounded(gold,s*.69,.44,.04,.045,.07,.82,.02);
    }
    const frontFender=mesh(new THREE.TorusGeometry(.3,.056,10,24,Math.PI),character==='bowser'?secondary:paint,s*.72,.29,.85);frontFender.rotation.y=Math.PI/2;
    const arm=mesh(new THREE.CylinderGeometry(.028,.028,.65,10),chrome,s*.43,.24,.85);arm.rotation.z=Math.PI/2;
    const spring=mesh(new THREE.TorusGeometry(.058,.016,6,12),buggy?accent:trim,s*.53,.29,.85);spring.rotation.y=Math.PI/2;
    const fender=mesh(new THREE.TorusGeometry(.37,.078,8,20,Math.PI),character==='bowser'?secondary:paint,s*.77,.34,-.85);fender.rotation.y=Math.PI/2;
  }

  // Hood & archetype nose styling.
  const hood=ellipsoid(character==='bowser'?secondary:paint,0,.43,.77,heavy?.63:.56,royal?.24:.21,character==='luigi'?.68:.61);hood.name='hood';
  const hoodSpot=(m:THREE.Material,x:number,z:number,radius:number)=>{
    const n=new THREE.Vector3((x-hood.position.x)/hood.scale.x,0,(z-hood.position.z)/hood.scale.z);n.y=Math.sqrt(Math.max(0,1-n.x*n.x-n.z*n.z));
    const u=new THREE.Vector3(1,0,0).addScaledVector(n,-n.x).normalize(),v=n.clone().cross(u).normalize();
    const positions:number[]=[],indices:number[]=[];
    const put=(direction:THREE.Vector3)=>positions.push(hood.position.x+direction.x*(hood.scale.x+.004),hood.position.y+direction.y*(hood.scale.y+.004),hood.position.z+direction.z*(hood.scale.z+.004));
    put(n);
    for(let ring=1;ring<=3;ring++)for(let i=0;i<18;i++){const a=i*Math.PI/9,t=radius/Math.min(hood.scale.x,hood.scale.z)*ring/3;put(n.clone().multiplyScalar(Math.cos(t)).addScaledVector(u,Math.cos(a)*Math.sin(t)).addScaledVector(v,Math.sin(a)*Math.sin(t)));}
    for(let i=0;i<18;i++)indices.push(0,1+i,1+(i+1)%18);
    for(let ring=1;ring<3;ring++)for(let i=0;i<18;i++){const a=1+(ring-1)*18+i,b=1+(ring-1)*18+(i+1)%18,c=1+ring*18+i,d=1+ring*18+(i+1)%18;indices.push(a,c,d,a,d,b);}
    const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));geo.setIndex(indices);geo.computeVertexNormals();mesh(geo,m,0,0,0);
  };

  if(character==='luigi'){
    // Classic pipe-frame racing stripe + intake nose + angled twin chrome exhaust headers.
    rounded(cream,0,.62,.76,.14,.04,.82,.02);
    for(const s of [-1,1]){
      const upperPipe=mesh(new THREE.CylinderGeometry(.062,.048,.48,12),chrome,s*.35,.64,-1.04);
      upperPipe.rotation.x=1.08;upperPipe.rotation.z=-s*.18;
    }
  }else if(royal){
    // Royal Sport Coupe: sweeping gold hood spear + curved tinted windshield visor.
    rounded(gold,0,.62,.74,.22,.055,.86,.025);
    const visorMat=new THREE.MeshPhysicalMaterial({color:character==='peach'?0xffd4eb:0xffe4a8,roughness:.08,metalness:.1,clearcoat:1,transparent:true,opacity:.52});
    visorMat.userData.preserveShading=true;
    const visor=mesh(new THREE.CylinderGeometry(.45,.5,.14,20,1,true,-Math.PI*.36,Math.PI*.72),visorMat,0,.65,.43);
    visor.rotation.x=-.42;
    const visorRim=mesh(new THREE.TorusGeometry(.45,.022,8,20,Math.PI*.74),gold,0,.71,.4);
    visorRim.rotation.x=Math.PI/2-.42;visorRim.rotation.z=Math.PI*.13;
  }else if(character==='toad'){
    hood.material=cream;
    for(const [x,z,r]of [[0,.9,.16],[-.3,.64,.105],[.3,.64,.105]])hoodSpot(secondary,x,z,r);
    // Off-road buggy roll bar & front bullbar.
    const rollBar=mesh(new THREE.TorusGeometry(.42,.038,8,20,Math.PI),cream,0,.8,-.42);rollBar.rotation.x=-.15;
    const bullbar=mesh(new THREE.TorusGeometry(.36,.032,8,16,Math.PI),chrome,0,.38,1.32);bullbar.rotation.x=Math.PI*.4;
  }else if(character==='yoshi'){
    hood.material=cream;hood.scale.set(.54,.31,.61);hood.position.y=.46;
    for(const [x,z,r]of [[0,.88,.16],[-.28,.64,.11],[.27,.61,.1]])hoodSpot(paint,x,z,r);
    // Off-road buggy roll-cage arch & front brush guard.
    const rollBar=mesh(new THREE.TorusGeometry(.43,.038,8,20,Math.PI),cream,0,.82,-.44);rollBar.rotation.x=-.15;
    const bullbar=mesh(new THREE.TorusGeometry(.36,.032,8,16,Math.PI),cream,0,.38,1.32);bullbar.rotation.x=Math.PI*.4;
  }else if(character==='bowser'){
    // Heavy Muscle Monster: supercharger blower intake, spiked shoulder trim, heavy gold bumper.
    hood.material=secondary;hood.scale.set(.63,.29,.6);
    rounded(chrome,0,.76,.8,.28,.16,.34,.04);
    rounded(gold,0,.81,.88,.24,.09,.18,.025);
    rounded(dark,0,.81,.98,.18,.06,.04,.01);
    for(const s of [-1,1])for(const z of [.64,1.02]){const spike=mesh(new THREE.ConeGeometry(.07,.2,10),cream,s*.44,.68,z);spike.rotation.z=-s*.35;}
    rounded(gold,0,.34,1.34,1.42,.18,.18,.07);
    for(const s of [-1,1]){
      const stack=mesh(new THREE.CylinderGeometry(.068,.055,.52,12),gold,s*.48,.76,-.95);
      stack.rotation.x=-.22;stack.rotation.z=-s*.18;
    }
  }else if(character==='donkeykong'){
    hood.visible=false;
    const wood=mat(0x9a5529,.52,.04),hoop=mat(0x432919,.38,.25);
    const barrel=mesh(new THREE.CylinderGeometry(.49,.49,.92,16),wood,0,.43,.79);barrel.rotation.x=Math.PI/2;barrel.scale.z=.64;
    for(const z of [.39,.53,1.05,1.19]){const band=mesh(new THREE.TorusGeometry(.492,.029,6,20),hoop,0,.43,z);band.scale.y=.64;}
    for(let i=0;i<8;i++){const a=i*Math.PI*2/8;rounded(hoop,Math.sin(a)*.49,.43+Math.cos(a)*.49*.64,.8,.015,.018,.68,.006);}
    for(const s of [-1,1]){
      const stack=mesh(new THREE.CylinderGeometry(.065,.052,.48,12),gold,s*.46,.74,-.96);
      stack.rotation.x=-.2;stack.rotation.z=-s*.16;
    }
  }

  // Front bumper, grille, glowing headlights, and taillights.
  if(character!=='bowser')rounded(trim,0,.25,1.27,1.42,.16,.24,.07);
  rounded(dark,0,.39,1.3,.56,.15,.038,.015);
  for(let i=-2;i<=2;i++)rounded(chrome,i*.098,.39,1.326,.024,.1,.014,.005);
  for(const s of [-1,1]){
    const surround=ellipsoid(trim,s*.48,.49,1.17,.108,.092,.046);surround.rotation.y=s*.15;
    ellipsoid(headGlow,s*.48,.49,1.214,.076,.062,.025);
    ellipsoid(tailGlow,s*.49,.51,-1.085,.09,.048,.034);
  }

  // Engine block with chrome cooling ribs and dual rear exhausts.
  rounded(dark,0,.44,-.88,.62,.34,.54,.07);
  for(let i=0;i<5;i++)rounded(chrome,0,.44+i*.052,-.9,.67,.018,.48,.007);
  for(const s of [-1,1]){
    const pipe=mesh(new THREE.CylinderGeometry(.082,.066,.42,12),chrome,s*.24,.38,-1.24);pipe.rotation.x=Math.PI/2;
    const opening=mesh(new THREE.CircleGeometry(.058,10),dark,s*.24,.38,-1.455);opening.rotation.y=Math.PI;
  }

  // Archetype rear spoiler / wing.
  const wingY=royal?1.0:heavy?.9:buggy?.84:.82;
  for(const s of [-1,1])rounded(trim,s*.39,wingY-.18,-1.04,.055,.34,.06,.02);
  const wing=rounded(royal?paint:character==='bowser'?gold:secondary,0,wingY,-1.06,heavy?1.64:1.45,.095,.36,.04);wing.name='rear-wing';
  for(const s of [-1,1])rounded(character==='bowser'?secondary:paint,s*(heavy?.8:.7),wingY+.038,-1.06,.072,.23,.38,.025);
  if(character==='bowser')for(const x of [-.52,0,.52])mesh(new THREE.ConeGeometry(.065,.21,10),cream,x,wingY+.15,-1.06);
  if(royal){
    for(const s of [-1,1])ellipsoid(gold,s*.64,wingY+.14,-1.04,.05,.05,.05);
  }

  // Raised identity badges stay crisp without canvas textures.
  const emblem=new THREE.Group();emblem.name=character+'-emblem';emblem.position.set(0,.61,1.02);emblem.rotation.x=-.7;body.add(emblem);
  if(character==='donkeykong'){emblem.position.set(0,.56,1.29);emblem.rotation.x=0;}
  const badge=(geo:THREE.BufferGeometry,m:THREE.Material,x=0,y=0,z=0)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=true;emblem.add(o);return o;};
  const disk=badge(new THREE.CylinderGeometry(.18,.18,.025,20),royal?gold:cream);disk.rotation.x=Math.PI/2;
  const glyph=(points:number[][],m=paint)=>{const p=new THREE.Shape();p.moveTo(points[0][0],points[0][1]);points.slice(1).forEach(v=>p.lineTo(v[0],v[1]));p.closePath();badge(new THREE.ExtrudeGeometry(p,{depth:.015,bevelEnabled:true,bevelSegments:2,bevelSize:.003,bevelThickness:.003}),m,0,0,.02);};
  if(character==='mario')glyph([[-.09,-.09],[-.09,.09],[-.05,.09],[0,.015],[.05,.09],[.09,.09],[.09,-.09],[.05,-.09],[.05,.02],[0,-.045],[-.05,.02],[-.05,-.09]]);
  else if(character==='luigi')glyph([[-.06,.1],[-.06,-.09],[.07,-.09],[.07,-.05],[-.015,-.05],[-.015,.1]]);
  else if(character==='peach')glyph([[-.12,-.06],[-.13,.07],[-.055,.015],[0,.12],[.055,.015],[.13,.07],[.12,-.06]],mat(0xdc468c));
  else if(character==='daisy'){
    for(let i=0;i<6;i++){const a=i*Math.PI/3;const petal=badge(new THREE.SphereGeometry(.052,10,8),cream,Math.sin(a)*.077,Math.cos(a)*.077,.035);petal.scale.z=.3;}
    const center=badge(new THREE.SphereGeometry(.047,10,8),paint,0,0,.055);center.scale.z=.3;
  }else if(character==='toad'){
    const mushroom=badge(new THREE.SphereGeometry(.113,14,10,0,Math.PI*2,0,Math.PI/2),secondary,0,-.015,.025);mushroom.rotation.x=Math.PI/2;
    const stalk=badge(new RoundedBoxGeometry(.075,.085,.025,1,.015),cream,0,-.07,.035);stalk.name='mushroom-stem';
  }else if(character==='yoshi'){
    const egg=badge(new THREE.SphereGeometry(.105,12,10),cream,0,0,.035);egg.scale.set(.8,1,.2);
    const spot=badge(new THREE.SphereGeometry(.035,10,8),paint,.025,.02,.06);spot.scale.z=.25;
  }else if(character==='bowser')glyph([[-.1,-.09],[-.12,.03],[-.055,.02],[-.04,.1],[0,.035],[.04,.1],[.055,.02],[.12,.03],[.1,-.09]],accent);
  else glyph([[-.065,.105],[-.065,-.015],[-.115,-.105],[-.055,-.105],[0,-.05],[.055,-.105],[.115,-.105],[.065,-.015],[.065,.105]],mat(0xd52f28));

  // Race-number plate on the rear.
  const plate=new THREE.Group();plate.position.set(0,.59,-1.185);plate.rotation.y=Math.PI;body.add(plate);
  const plateBase=new THREE.Mesh(new RoundedBoxGeometry(.26,.19,.024,1,.02),cream);plate.add(plateBase);
  const segments:Record<number,number[]>={1:[1,2],2:[0,1,6,4,3],3:[0,1,6,2,3],4:[5,6,1,2],5:[0,5,6,2,3],6:[0,5,6,4,2,3],7:[0,1,2],8:[0,1,2,3,4,5,6],9:[0,1,2,3,5,6],0:[0,1,2,3,4,5]};
  const positions=[[0,.06],[.04,.03],[.04,-.03],[0,-.06],[-.04,-.03],[-.04,.03],[0,0]];
  for(const i of segments[config.number%10]||segments[0]){const horiz=i===0||i===3||i===6;const o=new THREE.Mesh(new THREE.BoxGeometry(horiz?.055:.012,horiz?.012:.045,.008),dark);o.position.set(positions[i][0],positions[i][1],.018);plate.add(o);}
  body.userData.character=character;
  return { paint,secondary,dark,chrome,trim,character,heavy };
}
