import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { attachItemGlb } from './glbModels';
import type { ItemKind } from './items';
import {hasHeroAsset,addHeroAsset} from './heroAssets';

// Shared geometry for thrown/held items, power-up effects and rendered HUD icons.
export const ITEM_NAMES: Record<ItemKind, string> = {
  banana: 'Banana', green: 'Green Shell', red: 'Red Shell', blue: 'Spiny Shell',
  boost: 'Mushroom', star: 'Super Star', bolt: 'Lightning', fake: 'Fake Item Box',
  coin: 'Coin', horn: 'Super Horn', bomb: 'Bob-omb', ink: 'Blooper',
  golden: 'Golden Mushroom', ride: 'Bullet Bill', ghost: 'Boo',
};
function material(color: number, metalness = .04, roughness = .28, emissive = 0, emissiveIntensity = 0) {
  const m = new THREE.MeshPhysicalMaterial({
    color, roughness, metalness,
    clearcoat: metalness > .5 ? .55 : .68,
    clearcoatRoughness: .16,
    emissive, emissiveIntensity,
  });
  m.userData.preserveShading = true; return m;
}
export function createItemModel(kind: ItemKind | 'box'): THREE.Group {
  const g = new THREE.Group(); g.name = 'item-' + kind;
  const asset=kind==='boost'?'mushroom':kind==='green'?'shell':null;
  if(asset&&hasHeroAsset(asset)){addHeroAsset(g,asset);return g;}
  const white = material(0xfffaf0, .02, .22), ink = material(0x131a2c, .06, .16), yellow = material(0xffd428, .28, .22);
  const gold = material(0xffcf32, .78, .18, 0xffaa10, .14);
  const add = (geo: THREE.BufferGeometry, m: THREE.Material, x = 0, y = 0, z = 0, parent: THREE.Object3D = g) => {
    const mesh = new THREE.Mesh(geo, m); mesh.position.set(x, y, z); mesh.castShadow = mesh.receiveShadow = true; parent.add(mesh); return mesh;
  };
  const ball = (m: THREE.Material, x: number, y: number, z: number, sx: number, sy = sx, sz = sx, p: THREE.Object3D = g) => {
    const mesh = add(new THREE.SphereGeometry(1, 24, 18), m, x, y, z, p); mesh.scale.set(sx, sy, sz); return mesh;
  };
  const tube = (m: THREE.Material, points: number[][], radius: number, p: THREE.Object3D = g) => add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map(v => new THREE.Vector3(...v as [number, number, number]))), 18, radius, 8, false), m, 0, 0, 0, p);
  const eyes = (y: number, z: number, spacing = .15, height = .13, p: THREE.Object3D = g) => {
    for (const s of [-1, 1]) {
      const eyeMesh = add(new THREE.SphereGeometry(1, 12, 10), ink, s * spacing, y, z, p);
      eyeMesh.scale.set(.056, height, .036);
      // Forward-facing catchlight cap gives items lively toy-like eyes while keeping front normals outward.
      const glint = add(new THREE.SphereGeometry(1, 8, 6, 0, Math.PI * 2, 0, Math.PI / 2), white, s * spacing - .015, y + height * .34, z + .034, p);
      glint.rotation.x = Math.PI / 2;
      glint.scale.set(.019, .012, .026);
    }
  };
  const extrude = (points: number[][], m: THREE.Material, depth: number, p: THREE.Object3D = g) => {
    const shape = new THREE.Shape();
    const corner = .16;
    points.forEach((v, i) => {
      const prev = points[(i + points.length - 1) % points.length], next = points[(i + 1) % points.length];
      const a = [v[0] + (prev[0] - v[0]) * corner, v[1] + (prev[1] - v[1]) * corner];
      const b = [v[0] + (next[0] - v[0]) * corner, v[1] + (next[1] - v[1]) * corner];
      if (!i) shape.moveTo(a[0], a[1]); else shape.lineTo(a[0], a[1]);
      shape.quadraticCurveTo(v[0], v[1], b[0], b[1]);
    });
    shape.closePath();
    if (kind === 'star') {
      // Inflated front/back surfaces, rather than a flat extruded badge.
      const contour=shape.getPoints(8);contour.pop();
      const vertices:number[]=[],indices:number[]=[],count=contour.length,rings=14;
      for(const side of [1,-1])for(let ring=0;ring<=rings;ring++)for(const p of contour) {
        const t=ring/rings,x=p.x*t,y=(p.y-.73)*t;
        vertices.push(x,.73+y,side*(.12+.18*Math.max(0,1-(x*x+y*y)/(.72*.72))));
      }
      const faceSize=(rings+1)*count;
      for(let side=0;side<2;side++)for(let ring=0;ring<rings;ring++)for(let j=0;j<count;j++) {
        const a=side*faceSize+ring*count+j,b=side*faceSize+ring*count+(j+1)%count,c=a+count,d=b+count;
        if(!side)indices.push(a,c,b,b,c,d);else indices.push(a,b,c,b,d,c);
      }
      for(let j=0;j<count;j++){const a=rings*count+j,b=rings*count+(j+1)%count;indices.push(a,b,a+faceSize,b,b+faceSize,a+faceSize);}
      for(let i=0;i<indices.length;i+=3){const b=indices[i+1];indices[i+1]=indices[i+2];indices[i+2]=b;}
      const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));geo.setIndex(indices);geo.computeVertexNormals();
      return add(geo,m,0,0,0,p);
    }
    return add(new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelSize: .075, bevelThickness: .09, bevelSegments: 5, curveSegments: 8, steps: 1 }), m, 0, 0, -depth / 2, p);
  };
  if (kind === 'green' || kind === 'red' || kind === 'blue') {
    const shell = material(kind === 'green' ? 0x1fc24e : kind === 'red' ? 0xf22d36 : 0x2468f2, .06, .18);
    const seam = material(kind === 'green' ? 0x076e28 : kind === 'red' ? 0x991628 : 0x113694, .05, .42);
    const body = new THREE.Group(); body.name = 'shell'; g.add(body);
    ball(yellow, 0, .25, 0, .56, .22, .62, body);
    const undersideSeam=material(0xe6a622, .05, .36);
    for (let i=0;i<8;i++) { const a=i*Math.PI/4;ball(undersideSeam,Math.sin(a)*.43,.22,Math.cos(a)*.48,.025,.12,.025,body); }
    const dome=add(new THREE.SphereGeometry(1,32,20,0,Math.PI*2,0,Math.PI/2),seam,0,.4,0,body);dome.scale.set(.59,.51,.65);
    const rim = add(new THREE.TorusGeometry(.58, .125, 16, 48), white, 0, .33, 0, body); rim.rotation.x = Math.PI / 2; rim.scale.y = 1.1;
    // Seven separately modeled convex enamel plates over a recessed dark shell.
    const plate=(start:number,end:number,center=false)=>{
      const vertices:number[]=[],indices:number[]=[],n=24,rings=10;
      for(let j=0;j<=rings;j++)for(let k=0;k<=n;k++){
        const t=j/rings,a=start+(end-start)*k/n;
        const sector=((a+Math.PI/6)%(Math.PI/3)+Math.PI/3)%(Math.PI/3)-Math.PI/6;
        const boundary=.38*Math.cos(Math.PI/6)/Math.cos(sector);
        const r=center?t*(boundary-.012):(boundary+.012)*(1-t)+.985*t;
        const height=.4+.51*Math.sqrt(1-r*r)+.014+.018*Math.sin(Math.PI*t);
        vertices.push(Math.sin(a)*.59*r,height,Math.cos(a)*.65*r);
        if(j<rings&&k<n){const q=j*(n+1)+k;indices.push(q,q+n+1,q+1,q+1,q+n+1,q+n+2);}
      }
      const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));geo.setIndex(indices);geo.computeVertexNormals();add(geo,shell,0,0,0,body);
    };
    plate(0,Math.PI*2,true);for(let i=0;i<6;i++)plate(i*Math.PI/3+.018,(i+1)*Math.PI/3-.018);
    if (kind === 'blue') {
      const collar=material(0xdbe5f2,.55,.22);
      for (let i=0;i<5;i++) {
        const a=i*Math.PI*2/5,sx=Math.sin(a)*.37,sz=Math.cos(a)*.4;
        add(new THREE.ConeGeometry(.125,.38,20),white,sx,.95,sz,body);
        const ring=add(new THREE.TorusGeometry(.11,.024,8,16),collar,sx,.78,sz,body);ring.rotation.x=Math.PI/2;
      }
      add(new THREE.ConeGeometry(.145,.46,20),white,0,1.12,0,body);
      const topRing=add(new THREE.TorusGeometry(.13,.026,8,16),collar,0,.92,0,body);topRing.rotation.x=Math.PI/2;
      for(const s of [-1,1]) {
        const wing=ball(white,s*.73,.75,-.08,.24,.44,.1,body);wing.rotation.z=-s*.55;
        for(let i=0;i<4;i++) {
          const feather=ball(white,s*(.81+i*.135),.84+i*.095,-.1+i*.035,.108,.48-i*.065,.076,body);feather.rotation.z=-s*.62;
        }
      }
    }
  } else if (kind === 'boost' || kind === 'golden') {
    const stem=material(0xffeed0,.02,.32),capMaterial=kind==='golden'?gold:material(0xf03248,.06,.2);
    ball(stem,0,.32,.02,.35,.31,.32);
    const profile=[new THREE.Vector2(0,.57),new THREE.Vector2(.48,.57),new THREE.Vector2(.65,.59),new THREE.Vector2(.7,.65)];
    for(let j=1;j<=20;j++){const a=Math.PI/2*(1-j/20);profile.push(new THREE.Vector2(Math.sin(a)*.7,.65+Math.cos(a)*.65));}
    const cap=add(new THREE.LatheGeometry(profile,44),capMaterial);cap.scale.z=.62/.7;cap.name='mushroom-cap';
    for(const [theta,phi,r] of [[.18,0,.22],[1,-.85,.23],[1,.85,.23],[1.45,0,.2],[1.4,1.9,.19],[1.4,-1.9,.19]]) {
      const positions:number[]=[],normals:number[]=[],indices:number[]=[];
      const center=new THREE.Vector3(Math.sin(theta)*Math.sin(phi),Math.cos(theta),Math.sin(theta)*Math.cos(phi));
      const u=new THREE.Vector3(Math.cos(phi),0,-Math.sin(phi)),v=new THREE.Vector3().crossVectors(center,u);
      for(let ring=0;ring<=5;ring++)for(let j=0;j<=24;j++) {const a=j/24*Math.PI*2,t=ring/5*r;
        const q=center.clone().addScaledVector(u,Math.cos(a)*t/.66).addScaledVector(v,Math.sin(a)*t/.55).normalize();
        positions.push(q.x*.704,.65+q.y*.654,q.z*.624);const n=new THREE.Vector3(q.x/.7,q.y/.65,q.z/.62).normalize();normals.push(n.x,n.y,n.z);
        if(ring<5&&j<24){const k=ring*25+j;indices.push(k,k+25,k+1,k+1,k+25,k+26);}
      }
      const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));geo.setAttribute('normal',new THREE.Float32BufferAttribute(normals,3));geo.setIndex(indices);add(geo,white);
    }
    eyes(.31,.325,.12,.115);
    if(kind==='golden') {
      // Royal jeweled crown perched on the Golden Mushroom.
      const ruby=material(0xf22e58,.15,.12,0xd91840,.25);
      add(new THREE.CylinderGeometry(.25,.21,.16,18),gold,0,1.32,0);
      for(let i=0;i<5;i++){
        const a=i*Math.PI*2/5;
        add(new THREE.ConeGeometry(.07,.19,12),gold,Math.sin(a)*.21,1.48,Math.cos(a)*.21);
        ball(gold,Math.sin(a)*.21,1.59,Math.cos(a)*.21,.045);
      }
      ball(ruby,0,1.33,.22,.058,.07,.035);
    }
  } else if (kind === 'banana') {
    const peel=material(0xffdc26,.04,.24);
    ball(peel,0,.64,0,.185,.49,.175);
    add(new THREE.CylinderGeometry(.095,.12,.14,20),material(0x8c5928,.02,.48),0,1.14,0);
    for(let i=0;i<3;i++) {const a=i*Math.PI*2/3,x=Math.sin(a),z=Math.cos(a);
      const curve=new THREE.CatmullRomCurve3([new THREE.Vector3(0,.68,0),new THREE.Vector3(x*.3,.28,z*.3),new THREE.Vector3(x*.66,.17,z*.66),new THREE.Vector3(x*.88,.35,z*.88)]);
      const vertices:number[]=[],indices:number[]=[];
      for(let j=0;j<=24;j++){const t=j/24,p=curve.getPoint(t),width=.04+.185*Math.sin(Math.PI*(.06+t*.92));
        const tangent=curve.getTangent(t),side=new THREE.Vector3(z,0,-x),up=new THREE.Vector3().crossVectors(tangent,side).normalize();
        for(let k=0;k<=12;k++){const a=k/12*Math.PI*2;const q=p.clone().addScaledVector(side,Math.cos(a)*width).addScaledVector(up,Math.sin(a)*.055);vertices.push(q.x,q.y,q.z);
          if(j<24&&k<12){const n=j*13+k;indices.push(n,n+1,n+13,n+1,n+14,n+13);}}
      }
      const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));geo.setIndex(indices);geo.computeVertexNormals();add(geo,peel);
      const tip=curve.getPoint(1);ball(peel,tip.x,tip.y,tip.z,.048,.056,.048);
    }
    eyes(.78,.168,.066,.088);
    tube(ink,[[-.07,.62,.165],[0,.585,.185],[.07,.62,.165]],.014);
  } else if (kind === 'star' || kind === 'bolt') {
    const radiantGold=material(0xffdc30,.58,.16,0xffaa00,.24);
    if(kind==='star') {
      const points=Array.from({length:10},(_,i)=>{const a=i*Math.PI/5,r=i%2?.33:.73;return [Math.sin(a)*r,.73+Math.cos(a)*r];});
      extrude(points,radiantGold,.28);eyes(.78,.32,.13,.165);
    } else extrude([[.12,1.5],[-.47,.65],[-.06,.65],[-.3,.03],[.54,.92],[.13,.92],[.39,1.5]],radiantGold,.22);
  } else if (kind === 'bomb') {
    const bodyMat=material(0x162038,.28,.18);
    const sparkMat=material(0xffb420,.1,.15,0xff7a00,.85);
    ball(bodyMat,0,.62,0,.55);
    for(const s of [-1,1]) {ball(white,s*.15,.7,.555,.078,.165,.038);ball(gold,s*.28,.15,.2,.28,.18,.35);}
    add(new THREE.CylinderGeometry(.145,.185,.16,14),material(0x76859c,.65,.22),0,1.15,0);
    tube(material(0xd8ad70,.05,.45),[[0,1.22,0],[.05,1.48,0],[.26,1.5,0]],.045);
    const flame=ball(sparkMat,.27,1.5,0,.135);flame.name='flame';
    const keyStem=add(new THREE.CylinderGeometry(.052,.052,.3,14),gold,.59,.72,-.1);keyStem.rotation.z=Math.PI/2;
    for(const h of [-1,1]){const key=add(new THREE.TorusGeometry(.125,.055,12,22),gold,.78,.72+h*.135,-.1);key.rotation.y=Math.PI/2;}
  } else if (kind === 'ghost') {
    const pearl=material(0xfffcff,.04,.22,0xdceeff,.1);
    ball(pearl,0,.72,0,.62,.62,.5);
    for(const s of [-1,1]){const arm=ball(pearl,s*.59,.7,.04,.25,.15,.14);arm.rotation.z=s*.65;}
    const tail=ball(pearl,0,.23,-.29,.26,.2,.32);tail.rotation.x=-.4;
    const mouth=ball(material(0x5e152c,.04,.35),0,.55,.475,.29,.23,.075);mouth.name='boo-mouth';
    const tongue=ball(material(0xf5668e,.04,.24),.02,.36,.565,.165,.215,.1);tongue.rotation.x=-.3;
    for(const s of [-1,1]){
      ball(ink,s*.19,.94,.46,.068,.125,.04);
      ball(white,s*.19-.015,.985,.495,.02,.028,.012);
      tube(ink,[[s*.09,1.03,.47],[s*.22,1.09,.43]],.022);
      const fang=add(new THREE.ConeGeometry(.056,.17,18),white,s*.17,.64,.56);fang.rotation.z=Math.PI;
    }
  } else if (kind === 'ink') {
    const pearl=material(0xf8fbff,.05,.22);
    const mantle=add(new THREE.LatheGeometry([[0,.53],[.25,.55],[.4,.69],[.46,.88],[.41,1.08],[.28,1.3],[.12,1.49],[0,1.58]].map(([r,y])=>new THREE.Vector2(r,y)),36),pearl);mantle.scale.z=.78;
    ball(ink,0,.8,.3,.35,.155,.042);
    for(const s of [-1,1]){ball(white,s*.13,.81,.342,.078,.115,.026);ball(ink,s*.13,.805,.365,.038,.062,.014);}
    for(let i=0;i<6;i++){const a=i*Math.PI/3;tube(pearl,[[Math.sin(a)*.23,.55,Math.cos(a)*.19],[Math.sin(a)*.36,.2,Math.cos(a)*.3],[Math.sin(a)*.52,.26,Math.cos(a)*.44]],.086);}
  } else if (kind === 'ride') {
    const gunmetal=material(0x161d2c,.48,.22);
    const cuffMat=material(0x9fb0c4,.75,.2);
    const thrusterMat=material(0xffaa20,.1,.15,0xff6200,.9);
    ball(gunmetal,0,.66,0,.58,.58,1.02);
    add(new THREE.TorusGeometry(.5,.082,10,24),cuffMat,0,.66,-.72);
    for(const s of [-1,1]){
      ball(white,s*.3,.86,.85,.195,.185,.058).rotation.y=s*.3;
      ball(ink,s*.29,.87,.905,.064,.115,.032);
      ball(white,s*.275,.91,.932,.022,.028,.012);
      // Boxing-glove fists & stubby arms.
      ball(gunmetal,s*.55,.53,-.02,.14,.12,.14);
      ball(white,s*.68,.46,.08,.24,.22,.24);
      ball(white,s*.55,.48,.24,.1,.11,.1);
    }
    const brow=material(0x0a101a,.3,.2);
    for(const s of [-1,1]){const b=add(new RoundedBoxGeometry(.36,.095,.08,3,.025),brow,s*.3,1.03,.88);b.rotation.z=-s*.32;}
    const flame=ball(thrusterMat,0,.66,-1.02,.36,.36,.52);flame.name='flame';
  } else if (kind === 'coin') {
    const profile=[[0,-.088],[.49,-.088],[.54,-.062],[.56,0],[.54,.062],[.49,.088],[0,.088]].map(([r,y])=>new THREE.Vector2(r,y));
    const coin=add(new THREE.LatheGeometry(profile,44),gold,0,.65,0);coin.rotation.x=Math.PI/2;
    const rimGold=material(0xfff099,.82,.14,0xffbb20,.15);
    const ridgeGold=material(0xd48b0c,.75,.22);
    for(const s of [-1,1]){
      add(new THREE.TorusGeometry(.445,.038,8,28),rimGold,0,.65,s*.1);
      add(new RoundedBoxGeometry(.105,.55,.055,2,.026),ridgeGold,0,.65,s*.12);
    }
  } else if (kind === 'horn') {
    const red=material(0xf2383e,.12,.2),brass=material(0xffcc36,.78,.18);
    add(new RoundedBoxGeometry(.72,.67,.55,4,.095),red,0,.48,-.12);
    const profile=[[.12,0],[.15,.2],[.23,.36],[.39,.53],[.5,.62],[.52,.66],[.48,.68],[.36,.56],[.2,.38],[.115,.2]].map(([r,y])=>new THREE.Vector2(r,y));
    const bell=add(new THREE.LatheGeometry(profile,36),brass,0,.68,-.03);bell.rotation.x=Math.PI/2;
    ball(ink,0,.68,.17,.125,.125,.028);add(new THREE.TorusGeometry(.495,.038,12,36),brass,0,.68,.63);
    for(const s of [-1,1])for(const t of [-1,1])ball(brass,s*.27,.48+t*.23,.165,.038,.038,.026);
    add(new THREE.TorusGeometry(.16,.024,8,20),brass,0,.84,-.3).rotation.x=Math.PI/2;
    ball(red,0,.89,-.3,.165,.1,.165);
  } else {
    const fake=kind==='fake';
    const frame=material(0xffffff,.05,.15,fake?0xffb8cc:0xd8f8ff,.35);
    const glass=material(fake?0xf25c84:0x78e8ff,.08,.1,fake?0x661028:0x14507a,.22);glass.transparent=true;glass.opacity=.58;glass.depthWrite=false;
    glass.iridescence=fake?.35:.95;glass.iridescenceIOR=1.3;glass.iridescenceThicknessRange=[120,420];glass.clearcoat=1;
    add(new RoundedBoxGeometry(1.1,1.1,1.1,5,.14),glass,0,.6,0);
    const edgeMaterials=[
      material(fake?0xff80a4:0x7cf8ff,.25,.18,fake?0xff3870:0x22e4ff,.4),
      material(fake?0xff5c94:0xd098ff,.25,.18,fake?0xff2266:0xa655ff,.4),
      material(fake?0xffa898:0x88ffbe,.25,.18,fake?0xff6644:0x28ff99,.4),
    ];
    for(let axis=0;axis<3;axis++)for(const s of [-1,1])for(const t of [-1,1]) {
      const coords=axis===0?[0,.6+s*.49,t*.49]:axis===1?[s*.49,.6,t*.49]:[s*.49,.6+t*.49,0];
      const dims=axis===0?[1.04,.058,.058]:axis===1?[.058,1.04,.058]:[.058,.058,1.04];
      add(new RoundedBoxGeometry(dims[0],dims[1],dims[2],3,.025),edgeMaterials[axis],coords[0],coords[1],coords[2]);
    }
    for(let side=0;side<4;side++){
      const face=new THREE.Group();face.position.y=.6;face.rotation.y=side*Math.PI/2;
      if(fake)face.rotation.z=Math.PI; // Classic inverted '?' tell on Fake Item Box!
      g.add(face);
      tube(frame,[[-.18,.18,.585],[-.15,.34,.585],[.12,.36,.585],[.24,.21,.585],[.13,.05,.585],[0,-.04,.585],[0,-.13,.585]],.068,face);
      ball(frame,0,-.32,.585,.078,.078,.038,face);
    }
    g.name=fake?'item-fake':'item-box';
  }
  // Merge the static pieces by material: 20 question boxes should not cost hundreds of draws.
  g.updateMatrixWorld(true);
  const batches = new Map<THREE.Material, THREE.BufferGeometry[]>(), originals: THREE.Mesh[] = [];
  g.traverse(o => {
    if (!(o as THREE.Mesh).isMesh || o.name === 'flame') return;
    const mesh = o as THREE.Mesh, m = mesh.material as THREE.Material;
    if (!batches.has(m)) batches.set(m, []);
    const geo = mesh.geometry.index ? mesh.geometry.toNonIndexed() : mesh.geometry.clone();
    geo.deleteAttribute('uv');
    geo.applyMatrix4(mesh.matrixWorld);batches.get(m)!.push(geo);originals.push(mesh);
  });
  for (const mesh of originals) {mesh.removeFromParent();mesh.geometry.dispose();}
  for (const [m, pieces] of batches) {
    const geo = mergeGeometries(pieces);if(!geo)throw new Error('Item geometry could not be merged');
    const mesh = new THREE.Mesh(geo, m);mesh.castShadow = mesh.receiveShadow = true;g.add(mesh);
    pieces.forEach(p => p.dispose());
  }
  attachItemGlb(g, kind);
  return g;
}
