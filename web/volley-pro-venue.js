// Realistic beach arena: photographed sky light, trampled sand, stands and a
// crowd drawn from rendered people. Everything is instanced or baked for TVs.
import * as THREE from 'three';
import {HDRLoader} from 'three/addons/loaders/HDRLoader.js';

export async function loadProVenue(url){
  const T=new THREE.TextureLoader(),tex=(f,srgb,repeat)=>T.loadAsync(url(f)).then(t=>{if(srgb)t.colorSpace=THREE.SRGBColorSpace;if(repeat)t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;return t;});
  const [sky,sandColor,sandNormal,water,crowd,ballColor,ballNormal]=await Promise.all([new HDRLoader().loadAsync(url('sky.hdr')),tex('sand-color.webp',true,true),tex('sand-normal.webp',false,true),tex('water-normal.webp',false,true),tex('crowd.webp',true),tex('ball-color.webp',true),tex('ball-normal.webp',false)]);
  sky.mapping=THREE.EquirectangularReflectionMapping;crowd.anisotropy=2;
  return {sky,sandColor,sandNormal,water,crowd,ballColor,ballNormal};
}
const rng=seed=>()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296;};
function canvas(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;}
export function createProVenue(scene,renderer,A,reduced=false){
  const rand=rng(77),std=(color,roughness=.7,extra={})=>new THREE.MeshStandardMaterial({color,roughness,...extra});
  const box=(w,h,d,mat,x,y,z,parent=scene)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;parent.add(m);return m;};
  // The photographed sky lights the scene; one sun casts the shadows.
  scene.environment=A.sky;scene.environmentRotation.y=2.5;scene.environmentIntensity=.95;scene.background=new THREE.Color('#bdd3de');
  const dome=new THREE.Mesh(new THREE.SphereGeometry(1400,32,24),new THREE.MeshBasicMaterial({side:THREE.BackSide,fog:false,depthWrite:false,map:canvas(8,512,(g,w,h)=>{const l=g.createLinearGradient(0,0,0,h);[[0,'#2f74b5'],[.3,'#4f94cb'],[.44,'#8fbfdf'],[.495,'#cfe1e8'],[1,'#cfe1e8']].forEach(([a,c])=>l.addColorStop(a,c));g.fillStyle=l;g.fillRect(0,0,w,h);})}));dome.renderOrder=-10;dome.frustumCulled=false;scene.add(dome);
  scene.fog=new THREE.Fog('#bcd2dd',70,900);
  const sun=new THREE.DirectionalLight('#ffe2b4',5);sun.position.set(-13,17,11);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-15,right:15,top:11,bottom:-12,near:4,far:50});sun.shadow.normalBias=.012;sun.shadow.radius=2.2;scene.add(sun);
  // Sand. Two scales of the same trampled surface hide the repeat.
  const sand=new THREE.MeshStandardMaterial({map:A.sandColor,normalMap:A.sandNormal,roughness:.96,normalScale:new THREE.Vector2(1.3,1.3)});
  sand.onBeforeCompile=s=>{
    s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`
      vec4 sandA=texture2D(map,vMapUv),sandB=texture2D(map,vMapUv.yx*.37+.31);
      diffuseColor*=vec4(sandA.rgb*mix(vec3(1.),sandB.rgb/vec3(.70,.52,.29),.55),1.);`)
     .replace('vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;','vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0; mapN.xy+=(texture2D(normalMap,vNormalMapUv.yx*.37+.31).yx*2.-1.)*.7; mapN.xy+=(texture2D(normalMap,vNormalMapUv*5.3).xy*2.-1.)*.35;');
  };
  const ground=new THREE.Mesh(new THREE.PlaneGeometry(160,62),sand);ground.rotation.x=-Math.PI/2;ground.position.z=0;ground.receiveShadow=true;
  const uv=ground.geometry.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*160/6.5,uv.getY(i)*62/6.5);scene.add(ground);
  // Sea behind the far stand.
  A.water.repeat.set(130,64);const sea=new THREE.Mesh(new THREE.PlaneGeometry(4400,2200),new THREE.MeshStandardMaterial({color:'#0f5a72',roughness:.24,metalness:.05,normalMap:A.water,normalScale:new THREE.Vector2(.2,.2)}));sea.rotation.x=-Math.PI/2;sea.position.set(0,-.35,-1131);scene.add(sea);
  // Court webbing, pulled tight just above the sand.
  const tape=std('#1c4fa8',.62);
  for(const z of [-4.5,4.5])box(18.08,.022,.07,tape,0,.016,z);for(const x of [-9,9])box(.07,.022,9.08,tape,x,.016,0);
  // Net: knotted mesh with real holes, printed tapes, padded posts, antennae.
  const meshTex=canvas(64,64,(g)=>{g.clearRect(0,0,64,64);g.strokeStyle='#12161c';g.lineWidth=7;g.strokeRect(0,0,64,64);});meshTex.wrapS=meshTex.wrapT=THREE.RepeatWrapping;meshTex.repeat.set(98,10);
  const netGeo=new THREE.PlaneGeometry(9.8,1,48,6),net=new THREE.Mesh(netGeo,new THREE.MeshStandardMaterial({map:meshTex,transparent:true,side:THREE.DoubleSide,roughness:.9,depthWrite:false}));net.rotation.y=Math.PI/2;net.position.set(0,1.9,0);scene.add(net);
  const band=text=>canvas(2048,32,(g,w,h)=>{g.fillStyle='#f7c92b';g.fillRect(0,0,w,h);g.fillStyle='#14326b';g.font='900 25px Arial';g.textBaseline='middle';for(let i=0;i<5;i++)g.fillText(text,40+i*410,h/2+2);});
  for(const [y,h,t]of [[2.4,.09,'COUCHPARTY'],[1.4,.07,'BOLLEYVALL']]){const m=std('#ffffff',.6,{map:band(t)});const b=box(9.9,h,.02,m,0,y,0);b.rotation.y=Math.PI/2;}
  const steel=std('#d6dbe0',.35,{metalness:.7}),pad=std('#14326b',.55);
  for(const z of [-5.35,5.35]){const p=new THREE.Mesh(new THREE.CylinderGeometry(.045,.045,2.62,16),steel);p.position.set(0,1.31,z);p.castShadow=true;scene.add(p);
    const wrap=new THREE.Mesh(new THREE.CylinderGeometry(.15,.15,1.75,24),pad);wrap.position.set(0,.9,z);wrap.castShadow=wrap.receiveShadow=true;scene.add(wrap);
    for(const y of [1.4,2.42]){const r=new THREE.Mesh(new THREE.CylinderGeometry(.008,.008,.42,5),steel);r.rotation.x=Math.PI/2;r.position.set(0,y,z*.965);scene.add(r);}}
  const antenna=canvas(8,128,(g)=>{for(let i=0;i<8;i++){g.fillStyle=i%2?'#ffffff':'#d8232a';g.fillRect(0,i*16,8,16);}});
  for(const z of [-4.5,4.5]){const a=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,1.8,8),std('#fff',.4,{map:antenna}));a.position.set(.02,2.3,z);scene.add(a);}
  // LED boards ring the free zone.
  const board=(w,words,bg,fg)=>canvas(2048,96,(g,W,H)=>{const l=g.createLinearGradient(0,0,W,0);bg.forEach((c,i)=>l.addColorStop(i/(bg.length-1),c));g.fillStyle=l;g.fillRect(0,0,W,H);g.fillStyle=fg;g.font='italic 900 62px Arial';g.textBaseline='middle';g.textAlign='center';words.forEach((t,i)=>g.fillText(t,(i+.5)*W/words.length,H/2+3));});
  const ledBack=std('#1b222b',.5);
  function led(w,x,z,ry,words,bg,fg){const g=new THREE.Group();g.position.set(x,.42,z);g.rotation.y=ry;scene.add(g);box(w,.84,.14,ledBack,0,0,0,g);const f=new THREE.Mesh(new THREE.PlaneGeometry(w-.05,.76),new THREE.MeshBasicMaterial({map:board(w,words,bg,fg)}));f.material.color.setScalar(.92);f.position.z=.075;g.add(f);}
  led(8.6,-8.9,-7.6,0,['COUCHPARTY','PLAY FROM YOUR PHONE'],['#0b3b46','#12a594'],'#f4fbf8');led(8.6,0,-7.6,0,['BOLLEYVALL','BOLLEYVALL'],['#14326b','#1d4f9e','#14326b'],'#f7c92b');led(8.6,8.9,-7.6,0,['SCAN  ·  JOIN  ·  SPIKE','COUCHPARTY'],['#f0532d','#8c1f2a'],'#fff4ea');
  led(10,-13.6,-1.6,Math.PI/2,['BOLLEYVALL','COUCHPARTY'],['#0b3b46','#12a594'],'#f4fbf8');led(10,13.6,-1.6,-Math.PI/2,['COUCHPARTY','BOLLEYVALL'],['#f0532d','#8c1f2a'],'#fff4ea');
  // Stands, seats and the crowd.
  const deck=std('#8b97a6',.8),riser=std('#223a63',.7),seatMat=std('#5f7ba6',.7),people=[],seats=[];
  function stand(cx,cz,ry,width,rows,front){
    const g=new THREE.Group();g.position.set(cx,0,cz);g.rotation.y=ry;scene.add(g);
    for(let r=0;r<rows;r++){const y=front+r*.46;box(width,y,.86,riser,0,y/2,-r*.86,g).castShadow=false;box(width,.05,.9,deck,0,y,-r*.86,g).castShadow=false;
      const n=Math.floor(width/.56);for(let i=0;i<n;i++){const x=-width/2+.36+i*.56;if(Math.abs((x+width*1.5)%(width/3)-width/6)>width/6-.42)continue; // aisles
        const local=new THREE.Vector3(x+(rand()-.5)*.1,y,-r*.86-.1).applyAxisAngle(new THREE.Vector3(0,1,0),ry).add(g.position);seats.push([local,ry]);if(rand()<.93)people.push([local,ry]);}}
    // Back rail with sponsor cloth.
    const top=front+rows*.46;box(width,1,.05,riser,0,top+.3,-rows*.86+.2,g).castShadow=false;
  }
  stand(0,-9.6,0,30,8,.75);stand(-16.6,-2.2,Math.PI/2,15,6,.7);stand(16.6,-2.2,-Math.PI/2,15,6,.7);
  const seatMesh=new THREE.InstancedMesh(new THREE.BoxGeometry(.42,.3,.05),seatMat,seats.length),o=new THREE.Object3D();
  seats.forEach(([p,ry],i)=>{o.position.set(p.x-Math.sin(ry)*.3,p.y+.3,p.z-Math.cos(ry)*.3);o.rotation.set(0,ry,0);o.updateMatrix();seatMesh.setMatrixAt(i,o.matrix);});seatMesh.receiveShadow=true;scene.add(seatMesh);
  const card=new THREE.PlaneGeometry(1.18,2.36),info=new Float32Array(people.length*4);
  const crowdMat=new THREE.MeshBasicMaterial({map:A.crowd,alphaTest:.45,side:THREE.DoubleSide,alphaToCoverage:true}),uniforms={uTime:{value:0},uCheer:{value:0},uBlur:{value:1.8},uDim:{value:.6}};
  crowdMat.onBeforeCompile=s=>{Object.assign(s.uniforms,uniforms);
    s.vertexShader='attribute vec4 aInfo;uniform float uTime,uCheer;varying float vTone;\n'+s.vertexShader
      .replace('#include <uv_vertex>',`float up=step(1.-uCheer,aInfo.y*.98);float cell=aInfo.x+up*32.;vMapUv=vec2((mod(cell,8.)+(aInfo.w>.5?1.-uv.x:uv.x))/8.,1.-(floor(cell/8.)+1.-uv.y)/8.);vTone=.78+.34*aInfo.z;`)
      .replace('#include <begin_vertex>',`vec3 transformed=position;transformed.y+=up*abs(sin(uTime*(6.+aInfo.z*2.5)+aInfo.y*40.))*.13;transformed.x+=sin(uTime*(.6+aInfo.z)+aInfo.y*30.)*.02*(position.y+1.18);`);
    // A small mip bias throws the stands gently out of focus, like a long TV lens.
    s.fragmentShader='varying float vTone;uniform float uBlur,uDim;\n'+s.fragmentShader.replace('#include <map_fragment>','vec4 person=texture2D(map,vMapUv,uBlur);person.rgb=mix(vec3(dot(person.rgb,vec3(.3,.55,.15))),person.rgb,.35+.65*uDim)*mix(vec3(.8,.9,1.08),vec3(1.),uDim);diffuseColor*=vec4(person.rgb*vTone*uDim,person.a);');};
  const crowd=new THREE.InstancedMesh(card,crowdMat,people.length);
  const recent=[];function pick(){let n;do n=Math.floor(rand()*32);while(recent.includes(n));recent.push(n);if(recent.length>14)recent.shift();return n;} // no twins side by side
  people.forEach(([p,ry],i)=>{const s=.94+rand()*.1;o.position.set(p.x+Math.sin(ry)*.02,p.y+1.16*s-.38,p.z);o.rotation.set(0,ry*.55,0);o.scale.setScalar(s);o.updateMatrix();crowd.setMatrixAt(i,o.matrix);info.set([pick(),rand(),rand(),rand()],i*4);});
  card.setAttribute('aInfo',new THREE.InstancedBufferAttribute(info,4));crowd.frustumCulled=false;scene.add(crowd);
  // Flags along the top rail.
  const flags=[];for(let i=0;i<11;i++){const x=-14+i*2.8,pole=new THREE.Mesh(new THREE.CylinderGeometry(.025,.03,3.6,6),steel);pole.position.set(x,6.2,-16.6);scene.add(pole);
    const geo=new THREE.PlaneGeometry(1.5,.9,10,3);geo.translate(.75,0,0);const f=new THREE.Mesh(geo,std(['#12a594','#f0532d','#f7c92b','#1d4f9e'][i%4],.8,{side:THREE.DoubleSide}));f.position.set(x,7.45,-16.6);scene.add(f);flags.push({f,base:geo.attributes.position.array.slice(),phase:i*1.7});}
  let cheer=0,time=0;const netBase=netGeo.attributes.position.array.slice();
  return {sun,people:people.length,ballMaterial:new THREE.MeshStandardMaterial({map:A.ballColor,normalMap:A.ballNormal,roughness:.5,emissive:'#ffffff',emissiveMap:A.ballColor,emissiveIntensity:.35}),
    update(dt,excite,netAge,close=false){
      // In play the stands fall into shade so the ball stands out.
      uniforms.uBlur.value=close?2.6:1.8;uniforms.uDim.value=close?1:.74;
      time+=reduced?0:dt;cheer+=((reduced?Math.min(excite,.4):excite)-cheer)*(1-Math.exp(-(excite>cheer?5:1.1)*dt));uniforms.uTime.value=time;uniforms.uCheer.value=cheer;
      A.water.offset.set(time*.006,time*.011);
      for(const {f,base,phase}of flags){const a=f.geometry.attributes.position.array;for(let i=0;i<a.length;i+=3){const x=base[i];a[i+2]=Math.sin(x*4-time*6+phase)*.13*x;a[i+1]=base[i+1]-x*x*.05;}f.geometry.attributes.position.needsUpdate=true;}
      const p=netGeo.attributes.position.array,shake=netAge<1&&!reduced?Math.exp(-netAge*4):0;for(let i=0;i<p.length;i+=3){const across=1-(netBase[i]/4.9)**2;p[i+2]=across*(.03*Math.sin(time*.9+netBase[i])+shake*.24*Math.sin(netAge*24+netBase[i]*1.5)*(.5-netBase[i+1]));}netGeo.attributes.position.needsUpdate=true;
    }};
}
