// Realistic beach arena. The TV camera never leaves its tripod: it only pans,
// tilts and zooms, so the whole arena is one path-traced picture (Blender
// Cycles, art-source/volley-pro/arena.py) and only players, ball and net are
// live. The crowd is a small looping video laid over the same picture.
import * as THREE from 'three';
import {HDRLoader} from 'three/addons/loaders/HDRLoader.js';

// Must match CAM, AIM, HFOV, ASPECT and the crowd crop in arena.py.
export const PLATE={cam:new THREE.Vector3(2,6.3,23.5),aim:new THREE.Vector3(0,1.7,0),hfov:72,aspect:2.2,crowd:[.16,.56]};
const F=PLATE.aim.clone().sub(PLATE.cam).normalize(),R=F.clone().cross(new THREE.Vector3(0,1,0)).normalize(),U=R.clone().cross(F),TX=Math.tan(PLATE.hfov*Math.PI/360),TY=TX/PLATE.aspect;
export const plateAngles=(p,out)=>{const x=p.x-PLATE.cam.x,y=p.y-PLATE.cam.y,z=p.z-PLATE.cam.z,d=x*F.x+y*F.y+z*F.z;out.x=(x*R.x+y*R.y+z*R.z)/d;out.y=(x*U.x+y*U.y+z*U.z)/d;return out;};
export const plateDirection=(x,y,out)=>out.copy(F).addScaledVector(R,x).addScaledVector(U,y).add(PLATE.cam);
export const PLATE_LIMIT={x:TX,y:TY};
const plateUv=`uniform vec3 uF,uR,uU,uCam;uniform vec2 uTan;vec2 plateUv(vec3 d){float f=max(dot(d,uF),1e-4);return .5+.5*vec2(dot(d,uR),dot(d,uU))/(f*uTan);}`;
const plateUniforms=()=>({uF:{value:F},uR:{value:R},uU:{value:U},uCam:{value:PLATE.cam},uTan:{value:new THREE.Vector2(TX,TY)}});

function crowdVideo(url){
  const v=document.createElement('video');v.muted=true;v.loop=true;v.playsInline=true;v.preload='auto';v.setAttribute('muted','');v.id='crowd-loop';
  const webm=v.canPlayType('video/webm; codecs="vp9"'),mp4=v.canPlayType('video/mp4; codecs="avc1.640028"');if(!webm&&!mp4)return null;
  v.src=url(mp4?'crowd.mp4':'crowd.webm');v.play?.().catch(()=>{});return v;
}
export async function loadProVenue(url){
  const T=new THREE.TextureLoader(),tex=(f,srgb=true)=>T.loadAsync(url(f)).then(t=>{if(srgb)t.colorSpace=THREE.SRGBColorSpace;return t;});
  const [env,plate,shade,near,ballColor,ballNormal]=await Promise.all([new HDRLoader().loadAsync(url('sky.hdr')),tex('arena.webp'),tex('arena-shade.webp'),tex('arena-near.webp'),tex('ball-color.webp'),tex('ball-normal.webp',false)]);
  env.mapping=THREE.EquirectangularReflectionMapping;ballColor.anisotropy=ballNormal.anisotropy=8;plate.anisotropy=2;
  for(const t of [near]){t.wrapS=THREE.RepeatWrapping;}
  // Uploaded by hand, only when the clip shows a new frame (12 a second).
  const video=crowdVideo(url);let crowd=null;if(video){crowd=new THREE.Texture(video);crowd.isVideoTexture=true;crowd.update=()=>{};crowd.colorSpace=THREE.NoColorSpace;crowd.generateMipmaps=false;crowd.minFilter=THREE.LinearFilter;}
  // Phones held upright see above and below the main picture.
  let wide=null;const loadWide=()=>wide??=tex('arena-wide.webp').then(t=>{t.wrapS=THREE.RepeatWrapping;return t;});
  if(innerWidth/innerHeight<1.6)await loadWide();
  return {env,plate,shade,near,ballColor,ballNormal,video,crowd,loadWide};
}
const rng=seed=>()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296;};
function canvas(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;}
export function createProVenue(scene,renderer,A,reduced=false){
  const rand=rng(77),std=(color,roughness=.7,extra={})=>new THREE.MeshStandardMaterial({color,roughness,...extra});
  const box=(w,h,d,mat,x,y,z,parent=scene)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;parent.add(m);return m;};
  // Light measured inside the rendered arena, plus the same sun, so players sit in the picture.
  scene.environment=A.env;scene.environmentIntensity=1;scene.background=new THREE.Color('#8fb4cf');scene.fog=null;
  const sun=new THREE.DirectionalLight(new THREE.Color(1,.80,.56),9.5);sun.position.set(-13,7.9,5.2).multiplyScalar(1.6);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-13,right:13,top:8,bottom:-8,near:4,far:50});sun.shadow.normalBias=.022;sun.shadow.bias=-.0003;sun.shadow.radius=2.4;scene.add(sun);
  const blank=new THREE.Texture(),view={...plateUniforms(),uPlate:{value:A.plate},uNear:{value:A.near},uWide:{value:blank},uHasWide:{value:0},uCrowd:{value:A.crowd||blank},uHasCrowd:{value:0},uCheer:{value:0},uClose:{value:0},uDim:{value:1},uStrip:{value:new THREE.Vector2(...PLATE.crowd)}};
  const dome=new THREE.Mesh(new THREE.SphereGeometry(900,48,32),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,depthTest:false,toneMapped:false,uniforms:view,
    vertexShader:'varying vec3 vDir;void main(){vDir=position;gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+position,1.);}',
    fragmentShader:`varying vec3 vDir;uniform sampler2D uPlate,uNear,uWide,uCrowd;uniform float uHasWide,uHasCrowd,uCheer,uClose,uDim;uniform vec2 uStrip;${plateUv}
      vec3 light(vec3 c){return mix(c/12.92,pow((c+.055)/1.055,vec3(2.4)),step(.04045,c));}
      float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
      vec2 globe(vec3 d){return vec2(atan(d.x,-d.z)/6.2831853+.5,asin(clamp(d.y,-1.,1.))/3.1415927+.5);}
      void main(){vec3 d=normalize(vDir),c;
        if(uClose>.5)c=textureLod(uNear,globe(d),0.).rgb;
        else{vec2 uv=plateUv(d);c=texture2D(uPlate,uv).rgb;float strip=(1.-uv.y-uStrip.x)/(uStrip.y-uStrip.x);
          if(uHasCrowd>.5&&strip>0.&&strip<1.){vec2 q=vec2(uv.x,1.-(clamp(strip,.004,.996)*.5));vec3 sit=light(texture2D(uCrowd,q).rgb),up=light(texture2D(uCrowd,q-vec2(0.,.5)).rgb);
            // Sections of the stand rise a moment apart.
            float n=noise(uv*vec2(26.,34.)),m=smoothstep(n*.75,n*.75+.25,uCheer);c=mix(c,mix(sit,up,m),smoothstep(0.,.04,strip)*smoothstep(1.,.96,strip));}
          if(uHasWide>.5){vec2 e=min(uv,1.-uv);float inside=smoothstep(0.,.02,min(e.x,e.y));if(dot(d,uF)<=0.)inside=0.;c=mix(texture2D(uWide,globe(d)).rgb,c,inside);}}
        gl_FragColor=vec4(c*uDim,1.);
        #include <colorspace_fragment>
      }`}));dome.renderOrder=-10;dome.frustumCulled=false;scene.add(dome);
  const wide=()=>A.loadWide().then(t=>{view.uWide.value=t;view.uHasWide.value=1;}).catch(()=>{});if(innerWidth/innerHeight<1.6)wide();
  // Live shadows swap the sunlit sand for the same picture rendered without sun,
  // so a player's shadow never doubles up with one that is already there.
  const feet=Array.from({length:9},()=>new THREE.Vector4(0,9,0,.2)),ground=new THREE.ShadowMaterial({toneMapped:false,transparent:true,depthWrite:false,premultipliedAlpha:true});
  ground.onBeforeCompile=s=>{Object.assign(s.uniforms,plateUniforms(),{uShade:{value:A.shade},uFeet:{value:feet},uClose:view.uClose});
    s.vertexShader='varying vec3 vWorld;\n'+s.vertexShader.replace('#include <fog_vertex>','vWorld=(modelMatrix*vec4(position,1.)).xyz;');
    s.fragmentShader='varying vec3 vWorld;uniform sampler2D uShade;uniform vec4 uFeet[9];uniform float uClose;'+plateUv+'\n'+s.fragmentShader
      .replace('gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );',`float open=1.,lit=0.;DirectionalLightShadow q=directionalLightShadows[0];vec2 texel=vec2(1.7)/q.shadowMapSize;
        for(int i=0;i<6;i++){float a=float(i)*2.4;vec4 c=vDirectionalShadowCoord[0];c.xy+=vec2(cos(a),sin(a))*sqrt((float(i)+.5)/6.)*texel*1.6;lit+=receiveShadow?getShadow(directionalShadowMap[0],q.shadowMapSize,q.shadowIntensity,q.shadowBias,q.shadowRadius,c)/6.:1./6.;}
        for(int i=0;i<9;i++){vec4 f=uFeet[i];vec2 o=(vWorld.xz-f.xz)/f.w;open*=1.-.72*exp(-dot(o,o))*exp(-max(f.y,0.)*7.);}
        gl_FragColor=vec4(mix(texture2D(uShade,plateUv(vWorld-uCam)).rgb,vec3(.16,.13,.11),uClose),1.);`)
      .replace('#include <fog_fragment>','gl_FragColor=vec4(gl_FragColor.rgb*(1.-lit)*open,1.-lit*open);');};
  const sand=new THREE.Mesh(new THREE.PlaneGeometry(34,17),ground);sand.rotation.x=-Math.PI/2;sand.position.set(0,.004,2);sand.receiveShadow=true;sand.renderOrder=-9;scene.add(sand);
  // Net: knotted mesh with real holes, printed tapes, padded posts, antennae.
  const meshTex=canvas(64,64,(g)=>{g.clearRect(0,0,64,64);g.strokeStyle='#12161c';g.lineWidth=7;g.strokeRect(0,0,64,64);});meshTex.wrapS=meshTex.wrapT=THREE.RepeatWrapping;meshTex.repeat.set(98,10);
  const netGeo=new THREE.PlaneGeometry(9.8,1,48,6),net=new THREE.Mesh(netGeo,new THREE.MeshStandardMaterial({map:meshTex,transparent:true,side:THREE.DoubleSide,roughness:.9,depthWrite:false}));net.rotation.y=Math.PI/2;net.position.set(0,1.9,0);scene.add(net);
  const band=text=>canvas(2048,32,(g,w,h)=>{g.fillStyle='#f7c92b';g.fillRect(0,0,w,h);g.fillStyle='#14326b';g.font='900 25px Arial';g.textBaseline='middle';for(let i=0;i<5;i++)g.fillText(text,40+i*410,h/2+2);});
  for(const [y,h,t]of [[2.4,.09,'COUCHPARTY'],[1.4,.07,'BOLLEYVALL']]){const m=std('#ffffff',.6,{map:band(t)});const b=box(9.9,h,.02,m,0,y,0);b.rotation.y=Math.PI/2;}
  const steel=std('#d6dbe0',.35,{metalness:.7}),pad=std('#ffffff',.5,{map:canvas(512,1024,(g,w,h)=>{const l=g.createLinearGradient(0,0,0,h);l.addColorStop(0,'#1a3f86');l.addColorStop(.82,'#14326b');l.addColorStop(.95,'#33436a');l.addColorStop(1,'#8d8172');g.fillStyle=l;g.fillRect(0,0,w,h);
    g.fillStyle='#0c1f47';for(const y of [120,900])g.fillRect(0,y,w,5);g.fillRect(4,0,4,h);g.fillStyle='#f4f1e6';g.font='900 74px Arial';g.textAlign='center';g.textBaseline='middle';for(const x of [w*.25,w*.75]){g.save();g.translate(x,h*.5);g.rotate(-Math.PI/2);g.fillText('COUCHPARTY',0,0);g.restore();}
    for(let i=0;i<260;i++){g.fillStyle='rgba('+(rand()<.5?'255,255,255':'0,0,0')+','+(.02+.03*rand())+')';g.fillRect(rand()*w,rand()*h,20+rand()*120,1+rand()*3);}})});
  for(const z of [-5.35,5.35]){const p=new THREE.Mesh(new THREE.CylinderGeometry(.045,.045,2.62,16),steel);p.position.set(0,1.31,z);p.castShadow=true;scene.add(p);
    const wrap=new THREE.Mesh(new THREE.CylinderGeometry(.15,.15,1.75,24),pad);wrap.position.set(0,.9,z);wrap.castShadow=wrap.receiveShadow=true;scene.add(wrap);
    for(const y of [1.4,2.42]){const r=new THREE.Mesh(new THREE.CylinderGeometry(.008,.008,.42,5),steel);r.rotation.x=Math.PI/2;r.position.set(0,y,z*.965);scene.add(r);}}
  const antenna=canvas(8,128,(g)=>{for(let i=0;i<8;i++){g.fillStyle=i%2?'#ffffff':'#d8232a';g.fillRect(0,i*16,8,16);}});
  for(const z of [-4.5,4.5]){const a=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,1.8,8),std('#fff',.4,{map:antenna}));a.position.set(.02,2.3,z);scene.add(a);}
  let cheer=0,time=0;const netBase=netGeo.attributes.position.array.slice();
  let shown=-1;
  return {sun,feet,wide,ballMaterial:new THREE.MeshPhysicalMaterial({map:A.ballColor,normalMap:A.ballNormal,roughness:.42,sheen:.3,emissive:'#ffffff',emissiveMap:A.ballColor,emissiveIntensity:.22}),
    update(dt,excite,netAge,close=false){
      time+=reduced?0:dt;cheer+=((reduced?0:excite)-cheer)*(1-Math.exp(-(excite>cheer?4.5:.9)*dt));
      view.uCheer.value=cheer;view.uClose.value=close?1:0;
      const v=A.video;if(v&&!reduced&&v.readyState>=2){view.uHasCrowd.value=1;if(v.currentTime!==shown){shown=v.currentTime;A.crowd.needsUpdate=true;}}
      const p=netGeo.attributes.position.array,shake=netAge<1&&!reduced?Math.exp(-netAge*4):0;for(let i=0;i<p.length;i+=3){const across=1-(netBase[i]/4.9)**2;p[i+2]=across*(.03*Math.sin(time*.9+netBase[i])+shake*.24*Math.sin(netAge*24+netBase[i]*1.5)*(.5-netBase[i+1]));}netGeo.attributes.position.needsUpdate=true;
    }};
}
