import * as THREE from 'three';
import { RacerConfig } from '../types';
import { applySculptAssets, markSculptSources } from './sculptAssets';
import {surfaceTexture} from './artDirection';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {hasHeroAsset,createHeroDriver} from './heroAssets';
import {attachDriverGlb} from './glbModels';

export const CHARACTER_FOR_TOPPER: Record<string, string> = { cap: 'mario', cat: 'luigi', bow: 'peach', bunny: 'daisy', horns: 'yoshi', antenna: 'toad', crown: 'bowser', bear: 'donkeykong', block: 'steve' };

// Shared by the race and offline portrait renderer. Stable toppers preserve existing rooms.
export function createDriver(body: THREE.Group, config: RacerConfig, quality: 'race' | 'portrait' = 'race', sculpted=true): THREE.Group {
  const existingParts=new Set(body.children);
  const materials=new Map<string,THREE.MeshPhysicalMaterial>();
  const who = CHARACTER_FOR_TOPPER[config.topper || 'cap'] || 'mario';
  if(who==='mario'&&sculpted&&hasHeroAsset('mario'))return createHeroDriver(body);
  const mat = (color: THREE.ColorRepresentation, roughness = .44, metalness = 0, clearcoat?: number) => {
    const cc=clearcoat!==undefined?clearcoat:(metalness>.3?.55:.14);
    const key=[color,roughness,metalness,cc].join(':');if(materials.has(key))return materials.get(key)!;
    const m = new THREE.MeshPhysicalMaterial({ color, roughness, metalness,clearcoat:cc,clearcoatRoughness:.24 }); m.userData.preserveShading = true;materials.set(key,m);return m;
  };
  const skin = mat(0xffc79e,.46,0,.1), white = mat(0xfffaf0,.24,0,.28), ink = mat(0x141926,.16,0,.75), brown = mat(0x4b2415,.52,0,.12);
  const glossWhite = mat(0xffffff,.1,0,1), glossInk = mat(0x0f1420,.08,0,1);
  const gold = mat(0xffca36,.2,.72,.6), red = mat(0xe62d32,.52), green = mat(0x1db349,.52), blue = mat(0x2355d4,.55);
  for(const cloth of [red,green,blue]){cloth.roughness=.66;cloth.sheen=.32;cloth.sheenColor.copy(cloth.color);cloth.roughnessMap=surfaceTexture('fabric');}
  const sphere = new THREE.SphereGeometry(1,24,18);
  const add = (p: THREE.Group, m: THREE.Material, x: number, y: number, z: number, sx: number, sy: number, sz: number) => {
    const o = new THREE.Mesh(sphere,m); o.position.set(x,y,z); o.scale.set(sx,sy,sz); o.castShadow = o.receiveShadow = true; p.add(o); return o;
  };
  const tube = (p: THREE.Group, m: THREE.Material, pts: number[][], r: number) => {
    const curve = new THREE.CatmullRomCurve3(pts.map(v => new THREE.Vector3(v[0],v[1],v[2])));
    const o = new THREE.Mesh(new THREE.TubeGeometry(curve,quality === 'portrait' ? 18 : 12,r,quality === 'portrait' ? 8 : 6,false),m); o.castShadow = true; p.add(o); return o;
  };
  const shape = (p: THREE.Group, m: THREE.Material, pts: number[][], z: number, depth = .025) => {
    const path = new THREE.Shape(); path.moveTo(pts[0][0],pts[0][1]); pts.slice(1).forEach(v=>path.lineTo(v[0],v[1])); path.closePath();
    const o = new THREE.Mesh(new THREE.ExtrudeGeometry(path,{depth,steps:1,bevelEnabled:true,bevelSegments:2,bevelSize:.007,bevelThickness:.007}),m); o.position.z=z; o.castShadow=true; p.add(o); return o;
  };
  const cone = (p: THREE.Group,m: THREE.Material,x:number,y:number,z:number,r:number,h:number,tilt=0) => {
    const o=new THREE.Mesh(new THREE.ConeGeometry(r,h,14),m); o.position.set(x,y,z); o.rotation.z=tilt; o.castShadow=true; p.add(o); return o;
  };
  const head=new THREE.Group(); head.name=who+'-head'; head.position.set(0,1.05,-.14); body.add(head);
  head.userData.character=who;head.userData.blinkEyes=[];
  // Expressive glossy vinyl-toy eyes with outer iris ring, bright inner iris, deep pupil, and dual catchlights.
  const eye=(p:THREE.Group,x:number,y:number,z:number,sx=.074,sy=.104,color=0x2475db)=>{
    const g=new THREE.Group();g.name=who+'-blink-eye';g.position.set(x,y,z);p.add(g);head.userData.blinkEyes.push(g);
    const irisOuter=new THREE.Color(color).multiplyScalar(.55).getHex();
    add(g,glossWhite,0,0,0,sx,sy,.048);
    add(g,mat(irisOuter,.12,0,1),.004,0,.042,sx*.54,sy*.72,.015);
    add(g,mat(color,.1,0,1),.005,-.006,.048,sx*.44,sy*.6,.014);
    add(g,glossInk,.006,0,.056,sx*.26,sy*.44,.01);
    add(g,glossWhite,-.012,sy*.28,.064,sx*.18,sy*.19,.006);
    add(g,glossWhite,.018,-sy*.22,.062,sx*.09,sy*.1,.005);
  };
  const smile=(p:THREE.Group,y:number,z:number,w:number)=>tube(p,mat(0x9b3c2d),[[-w,y+.018,z],[-w*.5,y-.015,z+.018],[0,y-.028,z+.024],[w*.6,y-.01,z+.014],[w,y+.025,z]],.009);
  const limbs=(cloth:THREE.Material,glove=white,cuff?:THREE.Material)=>{
    for(const s of [-1,1]){
      add(body,cloth,s*.29,.74,-.04,.13,.19,.135).rotation.z=s*.34;
      add(body,cloth,s*.28,.63,.12,.095,.18,.1).rotation.x=-.9;
      if(cuff)add(body,cuff,s*.25,.63,.21,.102,.088,.045);
      add(body,glove,s*.21,.64,.265,.108,.098,.092);
      add(body,glove,s*.15,.66,.285,.048,.062,.062);
      add(body,brown,s*.19,.36,.34,.145,.115,.22);
    }
  };

  if(who==='mario'||who==='luigi'){
    const luigi=who==='luigi',shirt=luigi?green:red;
    add(body,shirt,0,.7,-.13,.3,luigi?.34:.29,.24); add(body,blue,0,.5,-.05,.29,.2,.26); add(body,blue,0,.65,.075,.2,.19,.08);
    for(const s of [-1,1]){add(body,blue,s*.17,.77,.055,.05,.18,.055);add(body,gold,s*.17,.7,.128,.042,.042,.018);}
    limbs(shirt,white,white);
    add(head,skin,0,.015,.005,luigi?.29:.32,luigi?.37:.32,.27); add(head,brown,0,.045,-.12,.31,.3,.21);
    for(const s of [-1,1]){
      add(head,skin,s*.14,-.105,.13,.18,.16,.16); add(head,skin,s*.31,-.01,-.005,.085,.115,.068);
      add(head,mat(0xe99573),s*.327,-.012,.038,.04,.065,.022);add(head,brown,s*.248,.035,.095,.045,.1,.065);
      eye(head,s*.105,.09,.235,.076,luigi?.122:.106,0x2478e0);
      tube(head,brown,[[s*.042,.22,.248],[s*.105,.25,.234],[s*.175,.218,.215]],.026);
    }
    add(head,skin,0,-.01,.29,luigi?.108:.13,.116,.15);
    const moustache = new THREE.Shape();
    moustache.moveTo(-.22,-.068); moustache.quadraticCurveTo(-.12,-.105,0,-.082); moustache.quadraticCurveTo(.12,-.105,.22,-.068);
    moustache.quadraticCurveTo(.225,-.168,.15,-.148); moustache.quadraticCurveTo(.115,-.198,.072,-.162);
    moustache.quadraticCurveTo(.036,-.198,0,-.162); moustache.quadraticCurveTo(-.036,-.198,-.072,-.162);
    moustache.quadraticCurveTo(-.115,-.198,-.15,-.148); moustache.quadraticCurveTo(-.225,-.168,-.22,-.068);
    const whiskers = new THREE.Mesh(new THREE.ExtrudeGeometry(moustache,{depth:.032,bevelEnabled:true,bevelSegments:3,bevelSize:.009,bevelThickness:.009,curveSegments:12}),brown);
    whiskers.position.z=.268; head.add(whiskers);
    smile(head,-.194,.235,.092);
    add(head,shirt,0,luigi?.345:.31,-.015,.355,.205,.315);add(head,shirt,0,.245,.165,.355,.036,.265);add(head,shirt,0,.23,.215,.34,.018,.235);
    add(head,white,0,.358,.282,.094,.082,.02);
    const emblem=shape(head,shirt,luigi?[[-.034,.35],[-.034,.26],[.038,.26],[.038,.282],[-.01,.282],[-.01,.35]]:[[-.054,.265],[-.054,.345],[-.03,.345],[0,.303],[.03,.345],[.054,.345],[.054,.265],[.032,.265],[.032,.311],[0,.279],[-.032,.311],[-.032,.265]],.304,.007);emblem.position.y=.05;
  }else if(who==='peach'||who==='daisy'){
    const daisy=who==='daisy',hair=mat(daisy?0xa44416:0xffcf48,.34,0,.22),dress=mat(daisy?0xffbd24:0xf582ba,.45,0,.18),trim=mat(daisy?0xf47a16:0xdc3e89,.36,0,.22),jewel=mat(daisy?0x20c4a4:0x2292f0,.08,.22,1);
    dress.sheen=.35;dress.sheenColor.copy(dress.color);
    add(body,dress,0,.65,-.13,.3,.34,.25);limbs(dress,white,trim);for(const s of [-1,1])add(body,dress,s*.27,.82,-.09,.165,.155,.155);
    add(body,trim,0,.57,.08,.25,.13,.11);add(body,gold,0,.70,.13,.078,.098,.036);add(body,jewel,0,.70,.165,.05,.07,.022);
    add(head,hair,0,.015,-.13,.34,.38,.24);
    // One continuous facial surface avoids protruding separate jaw/nose lobes.
    const faceGeometry = new THREE.SphereGeometry(1,quality === 'portrait' ? 48 : 30,quality === 'portrait' ? 36 : 22);
    const facePositions = faceGeometry.attributes.position;
    for(let i=0;i<facePositions.count;i++){
      const ux=facePositions.getX(i),uy=facePositions.getY(i),uz=facePositions.getZ(i);
      const jawTaper=uy<-.15?1-(-uy-.15)*.18:1;
      const x=ux*.245*jawTaper,y=uy*.255+.02;
      const nose=uz>0?.033*Math.exp(-((x/.035)**2)-(((y+.012)/.045)**2)):0;
      facePositions.setXYZ(i,x,y,uz*.22+.035+nose);
    }
    faceGeometry.computeVertexNormals();
    const face=new THREE.Mesh(faceGeometry,skin);face.name='princess-face';face.castShadow=face.receiveShadow=true;head.add(face);
    for(const s of [-1,1]){
      add(head,hair,s*.262,-.11,-.055,.11,daisy?.24:.38,.15).rotation.z=s*.15;
      add(head,hair,s*.272,-.31,-.04,.125,.14,.17);
      eye(head,s*.092,.04,.226,.07,.098,daisy?0x1fb2bc:0x2794e0);
      tube(head,ink,[[s*.038,.108,.248],[s*.09,.143,.248],[s*.152,.115,.236],[s*.184,.138,.216]],.012);
      tube(head,hair,[[s*.045,.192,.206],[s*.1,.21,.195],[s*.162,.184,.17]],.013);
      add(head,mat(0xf59a98,.5),s*.156,-.09,.214,.05,.026,.008);
      add(head,gold,s*.258,-.105,.087,.048,.062,.036);add(head,jewel,s*.258,-.105,.118,.034,.045,.018);
    }
    const lips=mat(0xe04f78,.24,0,.45);
    add(head,lips,-.012,-.11,.24,.02,.01,.008);add(head,lips,.012,-.11,.24,.02,.01,.008);
    add(head,lips,0,-.123,.238,.028,.008,.007);
    // Layered swept bangs for a fuller royal hairstyle silhouette.
    add(head,hair,-.12,.225,.14,.17,.07,.08).rotation.z=-.36;
    add(head,hair,.125,.22,.13,.165,.078,.08).rotation.z=.44;
    add(head,hair,0,.25,.12,.14,.065,.08);
    add(head,hair,.025,.15,.226,.065,.105,.044);
    const crown=new THREE.Mesh(new THREE.CylinderGeometry(.185,.155,.135,16),gold);crown.position.set(0,.345,-.025);head.add(crown);
    const crownBand=new THREE.Mesh(new THREE.TorusGeometry(.16,.016,8,18),gold);crownBand.rotation.x=Math.PI/2;crownBand.position.set(0,.285,-.025);head.add(crownBand);
    for(let i=0;i<5;i++){const a=i*Math.PI*2/5;cone(head,gold,Math.sin(a)*.158,.47,Math.cos(a)*.158-.025,.052,.165);add(head,gold,Math.sin(a)*.158,.554,Math.cos(a)*.158-.025,.026,.026,.026);}
    add(head,mat(0xf53b6e,.1,.2,1),0,.36,.162,.048,.058,.02);
    for(const s of [-1,1])add(head,jewel,s*.135,.355,.08,.034,.042,.018);
  }else if(who==='toad'){
    add(body,white,0,.64,-.13,.26,.29,.22);
    for(const s of [-1,1]){add(body,blue,s*.185,.74,-.04,.105,.225,.225);tube(body,gold,[[s*.13,.89,.12],[s*.12,.73,.172],[s*.13,.57,.12]],.018);}
    limbs(skin,skin);
    add(head,skin,0,-.07,.015,.285,.275,.245);
    for(const s of [-1,1]){
      const g=new THREE.Group();g.name='toad-blink-eye';g.position.set(s*.094,-.042,.246);head.add(g);head.userData.blinkEyes.push(g);
      add(g,glossInk,0,0,0,.028,.068,.014);
      add(g,glossWhite,-.006,.024,.014,.011,.018,.006);
      add(g,glossWhite,.008,-.018,.013,.006,.008,.005);
    }
    smile(head,-.18,.228,.075);
    add(head,white,0,.245,-.025,.485,.345,.415);
    for(const [a,e]of [[0,.2],[Math.PI/2,.45],[-Math.PI/2,.45],[Math.PI,.3],[0,1.2]]){
      const n=new THREE.Vector3(Math.sin(a)*Math.cos(e),Math.sin(e),Math.cos(a)*Math.cos(e));
      const spot=add(head,red,n.x*.478,.245+n.y*.34,-.025+n.z*.41,.148,.148,.02);spot.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),n);
    }
  }else if(who==='yoshi'){
    add(body,green,0,.68,-.15,.31,.33,.27);add(body,white,0,.67,.066,.225,.28,.1);limbs(green,green);
    add(head,green,0,.045,-.045,.28,.34,.24);
    for(const s of [-1,1]){add(head,green,s*.135,.2,.03,.152,.222,.152);eye(head,s*.124,.21,.152,.082,.13,0x202736);}
    add(head,white,0,-.155,.2,.295,.118,.245);add(head,green,0,-.03,.235,.348,.248,.318);
    for(const s of [-1,1]){add(head,mat(0x167832,.3),s*.12,.045,.516,.026,.018,.009);add(head,white,s*.18,-.115,.16,.11,.095,.12);}
    smile(head,-.2,.34,.2);
    const orange=mat(0xf55d24,.32,0,.35);for(let i=0;i<3;i++)cone(head,orange,0,.31-i*.17,-.225,.08,.185);
    add(body,red,0,.77,-.365,.235,.105,.165);add(body,white,0,.73,-.365,.245,.045,.175);
    add(body,green,0,.48,-.42,.17,.14,.32);for(const s of [-1,1])add(body,orange,s*.19,.37,.34,.15,.12,.23);
  }else if(who==='bowser'){
    const yellow=mat(0xeea82d,.42,0,.18),muzzle=mat(0xffe096,.44,0,.14),shell=mat(0x218c48,.32,0,.42),orange=mat(0xd43b1a,.42,0,.2);
    add(body,yellow,0,.69,-.13,.39,.36,.29);add(body,muzzle,0,.63,.11,.28,.29,.12);limbs(yellow,yellow,ink);
    add(body,shell,0,.78,-.38,.41,.41,.19);add(body,white,0,.78,-.32,.43,.43,.07);
    for(const s of [-1,1])for(let i=0;i<2;i++)cone(body,white,s*.23,.88-i*.22,-.52,.058,.2,s*.4);
    add(head,yellow,0,0,-.035,.365,.325,.275);add(head,muzzle,0,-.14,.25,.365,.195,.225);add(head,mat(0x69241f,.4),0,-.16,.438,.245,.07,.018);
    // Spiked black collar around neck.
    const collar=new THREE.Mesh(new THREE.TorusGeometry(.24,.035,8,16),ink);collar.rotation.x=Math.PI/2;collar.position.set(0,.88,-.06);body.add(collar);
    for(const s of [-1,1]){
      eye(head,s*.148,.09,.21,.088,.102,0xd83b1e);
      add(head,orange,s*.152,.188,.228,.148,.054,.058).rotation.z=s*.28;
      cone(head,white,s*.305,.295,-.015,.084,.31,-s*.42);
      add(head,ink,s*.245,.19,-.015,.07,.035,.07).rotation.z=-s*.42;
      add(head,mat(0x99702f),s*.16,-.045,.428,.026,.019,.012);
      cone(head,white,s*.175,-.13,.455,.038,.1,Math.PI);
      add(body,ink,s*.32,.58,.13,.138,.078,.125);for(let i=0;i<3;i++)add(body,white,s*.32+Math.sin(i*2)*.09,.61+Math.cos(i*2)*.06,.225,.026,.028,.032);
    }
    for(let i=0;i<5;i++)cone(head,orange,(i-2)*.068,.45-Math.abs(i-2)*.035,-.07,.076,.26,-(i-2)*.15).rotation.x=-.3;
  }else if(who==='steve'){
    // Blocky Minecraft adventurer with classic cyan tunic, blue jeans, pixel face, and diamond pickaxe on back.
    const box=(p:THREE.Group,m:THREE.Material,x:number,y:number,z:number,w:number,h:number,d:number)=>{
      const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o;
    };
    const steveSkin=mat(0xc8966e,.56,0,.04),steveHair=mat(0x422814,.62,0,.04),steveBeard=mat(0x5a351e,.6,0,.04);
    const steveNose=mat(0xb07d58,.58,0,.04),steveEye=mat(0x3f48cc,.14,0,.45),steveShirt=mat(0x2fa8b8,.64,0,.04);
    const steveShirtDark=mat(0x227d8a,.64,0,.04),stevePants=mat(0x3b479e,.66,0,.04),steveShoe=mat(0x595d66,.65,0,.06);
    const oak=mat(0x8b6236,.68,0,.04),diamond=mat(0x3ce6e0,.18,.28,.75),diamondEdge=mat(0x1ba3a8,.22,.22,.6);
    // Blocky torso, collar notch, jeans, and boots.
    box(body,steveShirt,0,.74,-.13,.46,.42,.24);
    box(body,steveShirtDark,0,.91,-.008,.18,.08,.025);
    box(body,stevePants,0,.48,-.06,.45,.18,.32);
    for(const s of [-1,1]){
      // Short-sleeve cyan shoulders + blocky tan forearms gripping the steering wheel.
      const upper=box(body,steveShirt,s*.31,.82,-.04,.16,.22,.16);upper.rotation.x=-.55;upper.rotation.z=s*.16;
      const fore=box(body,steveSkin,s*.24,.70,.15,.14,.14,.28);fore.rotation.y=-s*.22;
      box(body,stevePants,s*.13,.45,.18,.18,.16,.28);
      box(body,steveShoe,s*.13,.41,.35,.18,.15,.14);
    }
    // Iconic diamond pickaxe slung diagonally across his back (clearly visible in chase cam!).
    const pick=new THREE.Group();pick.position.set(.05,.86,-.29);pick.rotation.z=-.62;pick.rotation.y=.08;body.add(pick);
    box(pick,oak,0,-.06,0,.058,.58,.048);
    box(pick,diamond,0,.22,0,.42,.082,.058);
    box(pick,diamond,-.22,.15,0,.09,.10,.058);box(pick,diamond,.22,.15,0,.09,.10,.058);
    box(pick,diamondEdge,-.27,.08,0,.065,.078,.054);box(pick,diamondEdge,.27,.08,0,.065,.078,.054);
    // Classic 8x8 voxel head (scaled 0.48m cube) with stepped hair cap, sideburns, pixel eyes, nose, and goatee.
    box(head,steveSkin,0,.08,0,.48,.48,.48);
    // Hair top, back, and stepped forehead/sideburn fringe.
    box(head,steveHair,0,.305,0,.50,.095,.50);
    box(head,steveHair,0,.11,-.225,.50,.44,.065);
    box(head,steveHair,0,.23,.232,.50,.068,.045);
    for(const s of [-1,1]){
      box(head,steveHair,s*.232,.17,.02,.045,.20,.48);
      box(head,steveHair,s*.21,.18,.232,.085,.075,.045);
      // Blinkable pixel eyes: white sclera on outside, indigo iris on inside (classic Steve!).
      const g=new THREE.Group();g.name='steve-blink-eye';g.position.set(s*.115,.075,.246);head.add(g);head.userData.blinkEyes.push(g);
      box(g,glossWhite,s*.032,0,0,.062,.062,.018);
      box(g,steveEye,-s*.03,0,.003,.062,.062,.018);
    }
    // Nose and classic goatee/smile.
    box(head,steveNose,0,.005,.248,.115,.062,.024);
    box(head,steveBeard,0,-.088,.246,.22,.058,.02);
    for(const s of [-1,1])box(head,steveBeard,s*.08,-.042,.246,.06,.05,.02);
  }else{
    const fur=mat(0x763a1c,.58,0,.08),muzzle=mat(0xecbc84,.46,0,.1);
    add(body,fur,0,.67,-.12,.4,.38,.3);add(body,muzzle,0,.67,.13,.27,.29,.1);limbs(fur,fur);
    add(head,fur,0,.03,-.03,.385,.385,.285);
    for(const s of [-1,1]){
      add(head,fur,s*.345,-.005,-.04,.105,.135,.072);add(head,muzzle,s*.355,0,.012,.052,.072,.026);
      add(head,muzzle,s*.115,.06,.199,.145,.185,.079);eye(head,s*.12,.08,.262,.068,.084,0x82471e);
    }
    for(const s of [-1,1])add(head,muzzle,s*.125,.168,.246,.175,.074,.062).rotation.z=s*.16;
    add(head,muzzle,0,-.15,.24,.315,.205,.195);add(head,fur,0,-.045,.404,.108,.06,.036);
    for(const s of [-1,1])add(head,ink,s*.036,-.053,.435,.016,.012,.008);
    smile(head,-.22,.384,.18);
    for(let i=0;i<3;i++)cone(head,fur,(i-1)*.085,.42-Math.abs(i-1)*.025,-.06,.092,.22,-(i-1)*.3);
    tube(body,red,[[-.19,.86,.03],[0,.78,.2],[.19,.86,.03]],.035);
    shape(body,red,[[0,.78],[-.088,.62],[0,.39],[.088,.62]],.226,.019);
    add(body,gold,0,.62,.248,.045,.016,.008);
  }
  markSculptSources(body,head,who,existingParts);
  if(sculpted)applySculptAssets(body,head,who);
  if(sculpted)for(const parent of [body,head]){
    const batches=new Map<THREE.Material,THREE.BufferGeometry[]>();
    for(const child of [...parent.children]){
      const mesh=child as THREE.Mesh;if(!mesh.isMesh||mesh.name==='princess-face'||existingParts.has(child))continue;
      mesh.updateMatrix();const geo=mesh.geometry.index?mesh.geometry.toNonIndexed():mesh.geometry.clone();geo.applyMatrix4(mesh.matrix);
      const normal=geo.attributes.normal,position=geo.attributes.position,uv=new Float32Array(position.count*2),normals=new Float32Array(position.count*3);
      for(let i=0;i<position.count;i++){normals.set([normal.getX(i),normal.getY(i),normal.getZ(i)],i*3);uv[i*2]=position.getX(i)*2;uv[i*2+1]=position.getY(i)*2;}
      geo.setAttribute('normal',new THREE.BufferAttribute(normals,3));geo.setAttribute('uv',new THREE.BufferAttribute(uv,2));
      const material=mesh.material as THREE.Material;if(!batches.has(material))batches.set(material,[]);batches.get(material)!.push(geo);mesh.removeFromParent();
    }
    for(const [material,parts] of batches){const geo=mergeGeometries(parts);if(!geo)throw new Error('Unable to batch driver sculpt');const mesh=new THREE.Mesh(geo,material);mesh.name=who+'-sculpted-'+(parent===head?'head':'body');mesh.castShadow=mesh.receiveShadow=true;parent.add(mesh);parts.forEach(p=>p.dispose());}
  }
  const driverBodyParts=body.children.filter(c=>!existingParts.has(c)&&c!==head);
  attachDriverGlb(body,head,who,driverBodyParts);
  return head;
}
