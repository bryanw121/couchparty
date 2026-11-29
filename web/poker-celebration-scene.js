// Original, real 3D card mascots. No outside models, footage, or textures.
import * as T from 'three';
export const DURATIONS={'full-house':3.2,flush:2.8,'four-kind':3.8,'royal-flush':4.8,'three-kind':2.2,straight:2.5,'straight-flush':4,'split-pot':2.6,pot:1.7};
const clamp=T.MathUtils.clamp;
const ease=(t,a,b)=>{const x=clamp((t-a)/(b-a),0,1);return x*x*(3-2*x);};
const bounce=(t,a,b)=>Math.sin(Math.PI*ease(t,a,b));
const COLORS=[0xff697d,0x55dcca,0xffce61,0xa28bff,0x5ab5ff];
export function buildCelebration(kind='full-house',cards=[],makeCanvas=()=>document.createElement('canvas')) {
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(35,16/9,.1,60);
  camera.position.set(0,3.5,15.5);camera.lookAt(0,1.2,0);
  const world=new T.Group();scene.add(world);
  scene.add(new T.HemisphereLight(0xd9e9ff,0x30204e,2.5));
  const key=new T.DirectionalLight(0xffe4b9,4);key.position.set(-4,7,6);scene.add(key);
  key.castShadow=true;key.shadow.mapSize.set(512,512);key.shadow.normalBias=.025;Object.assign(key.shadow.camera,{left:-7,right:7,top:7,bottom:-5,near:.5,far:25});
  const rim=new T.DirectionalLight(0x9289ff,3);rim.position.set(5,3,-4);scene.add(rim);
  const mats=new Map(),textures=[];
  const material=c=>{if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.32,metalness:c===0xffce61?.5:.08}));return mats.get(c);};
  function mesh(g,c,parent=world,x=0,y=0,z=0){const m=new T.Mesh(g,material(c));m.position.set(x,y,z);m.castShadow=g.type==='ExtrudeGeometry'||g.type==='BoxGeometry';m.receiveShadow=true;parent.add(m);return m;}
  const box=(w,h,d,c,p,x=0,y=0,z=0)=>mesh(new T.BoxGeometry(w,h,d),c,p,x,y,z);
  const ball=(r,c,p,x=0,y=0,z=0)=>mesh(new T.SphereGeometry(r,16,10),c,p,x,y,z);
  const disk=(r,h,c,p,x=0,y=0,z=0)=>mesh(new T.CylinderGeometry(r,r,h,24),c,p,x,y,z);
  function tube(points,r,c,p=world){return mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(q=>new T.Vector3(...q))),24,r,8,false),c,p);}
  function crown(p,y=1.9){const g=new T.Group();p.add(g);g.position.y=y;disk(.38,.16,0xffce61,g);for(let i=0;i<5;i++){const a=i*Math.PI*2/5;mesh(new T.ConeGeometry(.12,.4,4),0xffce61,g,Math.sin(a)*.31,.22,Math.cos(a)*.31);ball(.055,0xff697d,g,Math.sin(a)*.31,.44,Math.cos(a)*.31);}return g;}
  function chip(p,x,y,z,c){const g=new T.Group();p.add(g);g.position.set(x,y,z);disk(.19,.075,c,g);const trim=mesh(new T.TorusGeometry(.14,.012,4,16),0xfff7e6,g,0,.041,0);trim.rotation.x=-Math.PI/2;return g;}
  function mascot(card='As',color=0x55dcca){
    const g=new T.Group();world.add(g);
    const shape=new T.Shape(),w=.64,h=.9,r=.15;
    shape.moveTo(-w+r,-h);shape.lineTo(w-r,-h);shape.quadraticCurveTo(w,-h,w,-h+r);shape.lineTo(w,h-r);shape.quadraticCurveTo(w,h,w-r,h);shape.lineTo(-w+r,h);shape.quadraticCurveTo(-w,h,-w,h-r);shape.lineTo(-w,-h+r);shape.quadraticCurveTo(-w,-h,-w+r,-h);
    mesh(new T.ExtrudeGeometry(shape,{depth:.12,bevelEnabled:true,bevelSegments:3,steps:1,bevelSize:.055,bevelThickness:.045}),0xfff7e6,g,0,1.2,0);
    const cv=makeCanvas();cv.width=256;cv.height=384;const ctx=cv.getContext('2d');
    ctx.fillStyle='#fff7e6';ctx.fillRect(0,0,256,384);
    const suit=card[1]||'s',symbol={s:'♠',h:'♥',d:'♦',c:'♣'}[suit],red=suit==='h'||suit==='d';
    ctx.fillStyle=red?'#d84359':'#203349';ctx.font='bold 62px sans-serif';ctx.textAlign='left';ctx.fillText(card[0]==='T'?'10':card[0],18,65);ctx.font='55px sans-serif';ctx.fillText(symbol,18,120);
    ctx.textAlign='center';ctx.font='76px sans-serif';ctx.fillText(symbol,128,322);
    // Friendly raised eyes and a smiling mouth, with no printed fake card ranks.
    const texture=new T.CanvasTexture(cv);texture.colorSpace=T.SRGBColorSpace;textures.push(texture);
    const face=new T.Mesh(new T.PlaneGeometry(1.22,1.73),new T.MeshStandardMaterial({map:texture,roughness:.5}));face.position.set(0,1.2,.173);g.add(face);
    for(const x of [-.22,.22]){ball(.12,0xffffff,g,x,1.38,.21);ball(.065,0x1b2340,g,x,1.37,.31);ball(.022,0xffffff,g,x-.02,1.4,.365);ball(.07,0xffa5a0,g,x*1.6,1.12,.2);}
    tube([[-.15,1.08,.22],[0,1.02,.25],[.15,1.08,.22]],.025,0x432b49,g);
    const arms=[];for(const side of [-1,1]){const arm=new T.Group();g.add(arm);arm.position.set(side*.66,1.15,.02);ball(.1,color,arm);tube([[0,0,0],[side*.2,-.15,.03],[side*.3,-.3,.14]],.06,color,arm);ball(.13,0xfff7e6,arm,side*.3,-.3,.14);arms.push(arm);box(.29,.17,.42,color,g,side*.3,.16,.13);tube([[side*.27,.35,0],[side*.3,.15,.05]],.055,color,g);}
    g.userData={arms,card};return g;
  }
  // Soft contact shadow and a lacquered little stage catch all the key lights.
  const stage=disk(5.1,.16,0x282d53,world,0,-.12,0);stage.scale.z=.65;
  const halo=mesh(new T.TorusGeometry(4.9,.035,8,80),0xffce61,world,0,-.02,0);halo.rotation.x=-Math.PI/2;halo.scale.y=.65;
  const ordered=cards.length?cards:['As','Ks','Qs','Js','Ts'];
  const actors=[],props=[],updates=[];
  function actor(i,x,z=0){const a=mascot(ordered[i%ordered.length],COLORS[i%5]);a.position.set(x,0,z);a.rotation.y=-x*.055;actors.push(a);return a;}
  const particles=new T.Group();world.add(particles);
  for(let i=0;i<16;i++){const c=chip(particles,0,0,0,COLORS[i%5]);c.scale.setScalar(.6);props.push(c);}
  updates.push(t=>props.forEach((p,i)=>{const u=clamp((t-.7-i*.008)/2,0,1),a=i*2.399;p.visible=u>0&&u<1;p.position.set(Math.cos(a)*u*6,1+Math.sin(u*Math.PI)*3-u,Math.sin(a)*u*2-1);p.rotation.set(u*9,i,u*7);p.scale.setScalar(.6*(1-u*.6));}));
  if(kind==='full-house'){
    // Three teammates lower the roof over the pair waiting in the house.
    const house=new T.Group();world.add(house);
    box(3.5,.18,2.1,0xffce61,house,0,.06,0);for(const x of [-1.65,1.65])box(.16,1.6,1.8,0x55dcca,house,x,.9,0);
    for(let i=0;i<5;i++)actor(i,i<3?(i-1)*2.5:(i-3.5)*1.35,i<3?-.65:.25);
    const roof=new T.Group();world.add(roof);for(const s of [-1,1]){const panel=box(2.2,.16,2.5,0xff697d,roof,s*.85,0,0);panel.rotation.z=-s*.5;}
    box(.35,.8,.45,0xffce61,roof,.9,.4,-.4);
    updates.push(t=>{roof.position.y=3.9-ease(t,.3,1.2)*1.5+bounce(t,1.2,1.5)*.15;actors[1].position.y=2.7+bounce(t,.3,1.2)*.5;for(let i=0;i<3;i++)actors[i].userData.arms.forEach((a,j)=>a.rotation.z=(j?1:-1)*(1.7-ease(t,1.2,1.7)*.5));});
  }else if(kind==='flush'){
    const wave=new T.Group();world.add(wave);const curls=[];
    for(let i=0;i<5;i++){const ring=mesh(new T.TorusGeometry(1+i*.35,.13,10,48,Math.PI*1.75),i%2?0x98ffef:0x28bdda,wave);ring.rotation.x=-Math.PI/2+.35;ring.position.set(0,.15+i*.07,-.7);curls.push(ring);}
    for(let i=0;i<5;i++){const a=actor(i,(i-2)*1.55);const surf=box(1.5,.12,.6,COLORS[i],a,0,.02,0);surf.rotation.z=.06;}
    updates.push(t=>{curls.forEach((r,i)=>r.rotation.z=t*(.6+i*.08));actors.forEach((a,i)=>{a.position.y=.25+Math.sin(t*4+i*.8)*.3;a.position.z=Math.cos(t*3+i)*.5;a.rotation.z=Math.sin(t*3+i*.8)*.15;});});
  }else if(kind==='four-kind'){
    for(let i=0;i<4;i++)crown(actor(i,(i-1.5)*1.8),2.12);
    const shock=mesh(new T.TorusGeometry(1,.065,8,64),0xffce61,world,0,1.5,1);shock.scale.setScalar(.01);
    updates.push(t=>{const hit=ease(t,.5,1.2);actors.forEach((a,i)=>{a.position.x=(i-1.5)*(1.8-hit*.35);a.position.y=bounce(t,.5,1.4)*.25;a.userData.arms[i<2?1:0].rotation.z=(i<2?1:-1)*hit*1.5;});const u=ease(t,1.1,2);shock.scale.setScalar(.1+u*5);shock.visible=t>1.1&&t<2;});
  }else if(kind==='royal-flush'){
    const throne=new T.Group();world.add(throne);box(2.6,.4,1.8,0xffce61,throne,0,.5,-.3);box(2.6,2.8,.4,0xffce61,throne,0,1.8,-1);box(2.1,2.3,.45,0x9b386b,throne,0,1.8,-.74);for(const x of [-1.35,1.35])box(.3,1,1.8,0xffce61,throne,x,.9,-.3);
    const king=actor(0,0,.3);world.remove(king);throne.add(king);king.position.y=.65;
    const c=crown(king,3.4),flames=[];for(const x of [-.8,.8]){const flame=mesh(new T.ConeGeometry(.3,1.2,16),0xffa347,throne,x,-.3,-.3);flame.rotation.z=Math.PI;flames.push(flame);}
    for(let i=1;i<5;i++)actor(i,i<3?-2.5-(i-1)*1.2:2.5+(i-3)*1.2,-.5);
    updates.push(t=>{c.position.y=3.4-ease(t,.2,1)*1.25;throne.position.y=ease(t,1.2,3)*1.1;throne.rotation.z=Math.sin(t*12)*.025*ease(t,1.2,2);flames.forEach((f,i)=>{f.visible=t>1.1;f.scale.y=.6+Math.sin(t*24+i)*.2;});});
  }else if(kind==='three-kind'){
    for(let i=0;i<3;i++)actor(i,(i-1)*2.2);
    const drum=disk(.5,.6,0xff697d,actors[1],0,.75,.7);drum.rotation.x=Math.PI/2;
    for(const i of [0,2]){const guitar=new T.Group();actors[i].add(guitar);ball(.32,COLORS[i],guitar,0,.7,.5);ball(.24,COLORS[i],guitar,.2,.95,.5);const neck=box(.14,.9,.12,0xffce61,guitar,.4,1.35,.5);neck.rotation.z=-.45;}
    updates.push(t=>actors.forEach((a,i)=>{a.rotation.z=Math.sin(t*12+i)*.09*(1-ease(t,1.5,2));a.userData.arms.forEach((arm,j)=>arm.rotation.z=Math.sin(t*19+i+j)*.6);a.position.y=bounce(t,.3,1.4)*.18;}));
  }else if(kind==='straight'){
    for(let i=0;i<5;i++){const a=actor(i,(i-2)*1.7);for(const x of [-.35,.35])for(const z of [-.02,.28]){const wheel=disk(.1,.09,0xffce61,a,x,.07,z);wheel.rotation.x=Math.PI/2;}}
    updates.push(t=>actors.forEach((a,i)=>{a.position.x=(i-2)*1.7+(1-ease(t,i===4?.6:0,i===4?1.55:.7))*(i===4?7:-7);a.rotation.z=Math.sin(t*7+i*.6)*.08;a.userData.arms.forEach((arm,j)=>arm.rotation.z=(j?1:-1)*.6);}));
  }else if(kind==='straight-flush'){
    const train=new T.Group();world.add(train);
    for(let i=0;i<5;i++){const a=actor(i,(i-2)*1.65);world.remove(a);train.add(a);a.position.y=.6;box(1.5,.45,1,0x55dcca,train,a.position.x,.5,.1);for(const x of [-.5,.5]){const wheel=disk(.27,.15,0xffce61,train,a.position.x+x,.25,.62);wheel.rotation.x=Math.PI/2;}}
    const engine=disk(.5,1.4,0xff697d,train,4.25,.95,.1);engine.rotation.z=Math.PI/2;disk(.2,.6,0xffce61,train,4.5,1.7,.1);box(.8,.9,1.1,0x55dcca,train,3.6,1.25,.1);
    updates.push(t=>{train.position.x=-12+ease(t,0,1)*12+ease(t,2.4,3.6)*15;train.position.y=Math.sin(t*18)*.025;});
  }else if(kind==='split-pot'){
    const a=actor(0,-2),b=actor(1,2);const bowls=[];
    for(const x of [-1,1]){const bowl=new T.Group();world.add(bowl);bowl.position.set(x*1.35,.65,.9);const cup=mesh(new T.SphereGeometry(.65,24,12,0,Math.PI*2,Math.PI/2,Math.PI/2),0xffce61,bowl);cup.material.side=T.DoubleSide;const lip=mesh(new T.TorusGeometry(.65,.035,8,32),0xffce61,bowl);lip.rotation.x=-Math.PI/2;bowls.push(bowl);for(let j=0;j<6;j++)chip(bowl,(j%3-1)*.24,-.15-Math.floor(j/3)*.08,0,COLORS[j%5]);}
    const hands=new T.Group();world.add(hands);for(const side of [-1,1]){tube([[side*.74,1.15,.02],[side*.4,1.12,.4],[side*.1,1.1,.6]],.065,side<0?COLORS[0]:COLORS[1],hands);ball(.16,0xfff7e6,hands,side*.08,1.1,.6);}
    updates.push(t=>{const h=ease(t,.4,1);a.position.x=-2+h*.6;b.position.x=2-h*.6;a.userData.arms[1].rotation.z=h*1.1;b.userData.arms[0].rotation.z=-h*1.1;hands.visible=t>.8;a.userData.arms[1].visible=b.userData.arms[0].visible=t<=.8;hands.position.y=Math.sin(t*12)*.07*(1-ease(t,1.5,2));bowls.forEach((b,i)=>b.position.y=.65+bounce(t,.2+i*.1,.9+i*.1)*.4);});
  }else{
    actor(0,0);for(let i=0;i<12;i++)chip(world,(i%4-1.5)*.45,.1+Math.floor(i/4)*.1,.7,COLORS[i%5]);
    updates.push(t=>actors[0].userData.arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*ease(t,.1,.6)*1.5));
  }
  function update(t){updates.forEach(fn=>fn(t));world.rotation.y=Math.sin(t*.7)*.065;return t<(DURATIONS[kind]||1.7);}
  function dispose(){const geos=new Set(),allMats=new Set();scene.traverse(o=>{if(o.geometry)geos.add(o.geometry);if(o.material)(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>allMats.add(m));});geos.forEach(g=>g.dispose());allMats.forEach(m=>m.dispose());textures.forEach(t=>t.dispose());}
  update(0);return {scene,camera,actors,update,dispose,duration:DURATIONS[kind]||1.7};
}
