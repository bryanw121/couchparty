(()=>{var Lp=0,Cu=1,Dp=2;var Qs=1,Np=2,Kr=3,ni=0,un=1,Ht=2,Zn=0,Us=1,fn=2,Iu=3,Pu=4,zp=5;var as=100,Up=101,Fp=102,Bp=103,Op=104,kp=200,Hp=201,Gp=202,Vp=203,Il=204,Pl=205,Wp=206,Xp=207,qp=208,Yp=209,Zp=210,Kp=211,Jp=212,$p=213,jp=214,Ll=0,Dl=1,Nl=2,Fs=3,zl=4,Ul=5,Fl=6,Bl=7,cc=0,Qp=1,em=2,ii=0,ya=1,va=2,_a=3,er=4,Ma=5,ba=6,Ea=7,fu="attached",tm="detached",Lu=300,xs=301,tr=302,hc=303,uc=304,Ta=306,pi=1e3,Xn=1001,Dr=1002,Yt=1003,dc=1004;var nr=1005;var Qt=1006,Jr=1007;var si=1008;var Cn=1009,Du=1010,Nu=1011,$r=1012,fc=1013,ri=1014,On=1015,_n=1016,pc=1017,mc=1018,jr=1020,zu=35902,Uu=35899,Fu=1021,Bu=1022,kn=1023,mi=1026,ys=1027,gc=1028,xc=1029,vs=1030,yc=1031;var vc=1033,Sa=33776,wa=33777,Aa=33778,Ra=33779,_c=35840,Mc=35841,bc=35842,Ec=35843,Tc=36196,Sc=37492,wc=37496,Ac=37488,Rc=37489,Ca=37490,Cc=37491,Ic=37808,Pc=37809,Lc=37810,Dc=37811,Nc=37812,zc=37813,Uc=37814,Fc=37815,Bc=37816,Oc=37817,kc=37818,Hc=37819,Gc=37820,Vc=37821,Wc=36492,Xc=36494,qc=36495,Yc=36283,Zc=36284,Ia=36285,Kc=36286;var Bs=2300,Os=2301,Cl=2302,pu=2303,mu=2400,gu=2401,xu=2402,nm=2500;var Ou=0,Pa=1,Qr=2,im=3200;var eo=0,sm=1,Xi="",Vt="srgb",Tn="srgb-linear",Bo="linear",wt="srgb";var Ds=7680;var yu=519,rm=512,om=513,am=514,Jc=515,lm=516,cm=517,$c=518,hm=519,Ol=35044;var ku="300 es",ti=2e3,Nr=2001;function wg(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ag(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function zr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function um(){let n=zr("canvas");return n.style.display="block",n}var Gf={},Ur=null;function Oo(...n){let e="THREE."+n.shift();Ur?Ur("log",e,...n):console.log(e,...n)}function dm(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ke(...n){n=dm(n);let e="THREE."+n.shift();if(Ur)Ur("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function rt(...n){n=dm(n);let e="THREE."+n.shift();if(Ur)Ur("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function zs(...n){let e=n.join(" ");e in Gf||(Gf[e]=!0,Ke(...n))}function fm(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var pm={[Ll]:Dl,[Nl]:Fl,[zl]:Bl,[Fs]:Ul,[Dl]:Ll,[Fl]:Nl,[Bl]:zl,[Ul]:Fs},gi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vf=1234567,No=Math.PI/180,ks=180/Math.PI;function qn(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]+"-"+gn[e&255]+gn[e>>8&255]+"-"+gn[e>>16&15|64]+gn[e>>24&255]+"-"+gn[t&63|128]+gn[t>>8&255]+"-"+gn[t>>16&255]+gn[t>>24&255]+gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]).toLowerCase()}function pt(n,e,t){return Math.max(e,Math.min(t,n))}function Hu(n,e){return(n%e+e)%e}function Rg(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Cg(n,e,t){return n!==e?(t-n)/(e-n):0}function zo(n,e,t){return(1-t)*n+t*e}function Ig(n,e,t,i){return zo(n,e,1-Math.exp(-t*i))}function Pg(n,e=1){return e-Math.abs(Hu(n,e*2)-e)}function Lg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Dg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Ng(n,e){return n+Math.floor(Math.random()*(e-n+1))}function zg(n,e){return n+Math.random()*(e-n)}function Ug(n){return n*(.5-Math.random())}function Fg(n){n!==void 0&&(Vf=n);let e=Vf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Bg(n){return n*No}function Og(n){return n*ks}function kg(n){return(n&n-1)===0&&n!==0}function Hg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Gg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Vg(n,e,t,i,s){let r=Math.cos,o=Math.sin,l=r(t/2),a=o(t/2),h=r((e+i)/2),u=o((e+i)/2),d=r((e-i)/2),c=o((e-i)/2),f=r((i-e)/2),p=o((i-e)/2);switch(s){case"XYX":n.set(l*u,a*d,a*c,l*h);break;case"YZY":n.set(a*c,l*u,a*d,l*h);break;case"ZXZ":n.set(a*d,a*c,l*u,l*h);break;case"XZX":n.set(l*u,a*p,a*f,l*h);break;case"YXY":n.set(a*f,l*u,a*p,l*h);break;case"ZYZ":n.set(a*p,a*f,l*u,l*h);break;default:Ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ei(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Rt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var _s={DEG2RAD:No,RAD2DEG:ks,generateUUID:qn,clamp:pt,euclideanModulo:Hu,mapLinear:Rg,inverseLerp:Cg,lerp:zo,damp:Ig,pingpong:Pg,smoothstep:Lg,smootherstep:Dg,randInt:Ng,randFloat:zg,randFloatSpread:Ug,seededRandom:Fg,degToRad:Bg,radToDeg:Og,isPowerOfTwo:kg,ceilPowerOfTwo:Hg,floorPowerOfTwo:Gg,setQuaternionFromProperEuler:Vg,normalize:Rt,denormalize:ei},Yu=class Yu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Yu.prototype.isVector2=!0;var pe=Yu,yn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,l){let a=i[s+0],h=i[s+1],u=i[s+2],d=i[s+3],c=r[o+0],f=r[o+1],p=r[o+2],y=r[o+3];if(d!==y||a!==c||h!==f||u!==p){let x=a*c+h*f+u*p+d*y;x<0&&(c=-c,f=-f,p=-p,y=-y,x=-x);let g=1-l;if(x<.9995){let E=Math.acos(x),T=Math.sin(E);g=Math.sin(g*E)/T,l=Math.sin(l*E)/T,a=a*g+c*l,h=h*g+f*l,u=u*g+p*l,d=d*g+y*l}else{a=a*g+c*l,h=h*g+f*l,u=u*g+p*l,d=d*g+y*l;let E=1/Math.sqrt(a*a+h*h+u*u+d*d);a*=E,h*=E,u*=E,d*=E}}e[t]=a,e[t+1]=h,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,o){let l=i[s],a=i[s+1],h=i[s+2],u=i[s+3],d=r[o],c=r[o+1],f=r[o+2],p=r[o+3];return e[t]=l*p+u*d+a*f-h*c,e[t+1]=a*p+u*c+h*d-l*f,e[t+2]=h*p+u*f+l*c-a*d,e[t+3]=u*p-l*d-a*c-h*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,l=Math.cos,a=Math.sin,h=l(i/2),u=l(s/2),d=l(r/2),c=a(i/2),f=a(s/2),p=a(r/2);switch(o){case"XYZ":this._x=c*u*d+h*f*p,this._y=h*f*d-c*u*p,this._z=h*u*p+c*f*d,this._w=h*u*d-c*f*p;break;case"YXZ":this._x=c*u*d+h*f*p,this._y=h*f*d-c*u*p,this._z=h*u*p-c*f*d,this._w=h*u*d+c*f*p;break;case"ZXY":this._x=c*u*d-h*f*p,this._y=h*f*d+c*u*p,this._z=h*u*p+c*f*d,this._w=h*u*d-c*f*p;break;case"ZYX":this._x=c*u*d-h*f*p,this._y=h*f*d+c*u*p,this._z=h*u*p-c*f*d,this._w=h*u*d+c*f*p;break;case"YZX":this._x=c*u*d+h*f*p,this._y=h*f*d+c*u*p,this._z=h*u*p-c*f*d,this._w=h*u*d-c*f*p;break;case"XZY":this._x=c*u*d-h*f*p,this._y=h*f*d-c*u*p,this._z=h*u*p+c*f*d,this._w=h*u*d+c*f*p;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],l=t[5],a=t[9],h=t[2],u=t[6],d=t[10],c=i+l+d;if(c>0){let f=.5/Math.sqrt(c+1);this._w=.25/f,this._x=(u-a)*f,this._y=(r-h)*f,this._z=(o-s)*f}else if(i>l&&i>d){let f=2*Math.sqrt(1+i-l-d);this._w=(u-a)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+h)/f}else if(l>d){let f=2*Math.sqrt(1+l-i-d);this._w=(r-h)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(a+u)/f}else{let f=2*Math.sqrt(1+d-i-l);this._w=(o-s)/f,this._x=(r+h)/f,this._y=(a+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,l=t._x,a=t._y,h=t._z,u=t._w;return this._x=i*u+o*l+s*h-r*a,this._y=s*u+o*a+r*l-i*h,this._z=r*u+o*h+i*a-s*l,this._w=o*u-i*l-s*a-r*h,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,l=this.dot(e);l<0&&(i=-i,s=-s,r=-r,o=-o,l=-l);let a=1-t;if(l<.9995){let h=Math.acos(l),u=Math.sin(h);a=Math.sin(a*h)/u,t=Math.sin(t*h)/u,this._x=this._x*a+i*t,this._y=this._y*a+s*t,this._z=this._z*a+r*t,this._w=this._w*a+o*t,this._onChangeCallback()}else this._x=this._x*a+i*t,this._y=this._y*a+s*t,this._z=this._z*a+r*t,this._w=this._w*a+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Zu=class Zu{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,l=e.z,a=e.w,h=2*(o*s-l*i),u=2*(l*t-r*s),d=2*(r*i-o*t);return this.x=t+a*h+o*d-l*u,this.y=i+a*u+l*h-r*d,this.z=s+a*d+r*u-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,l=t.y,a=t.z;return this.x=s*a-r*l,this.y=r*o-i*a,this.z=i*l-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Fh.copy(this).projectOnVector(e),this.sub(Fh)}reflect(e){return this.sub(Fh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Zu.prototype.isVector3=!0;var U=Zu,Fh=new U,Wf=new yn,Ku=class Ku{constructor(e,t,i,s,r,o,l,a,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,l,a,h)}set(e,t,i,s,r,o,l,a,h){let u=this.elements;return u[0]=e,u[1]=s,u[2]=l,u[3]=t,u[4]=r,u[5]=a,u[6]=i,u[7]=o,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],l=i[3],a=i[6],h=i[1],u=i[4],d=i[7],c=i[2],f=i[5],p=i[8],y=s[0],x=s[3],g=s[6],E=s[1],T=s[4],_=s[7],R=s[2],b=s[5],M=s[8];return r[0]=o*y+l*E+a*R,r[3]=o*x+l*T+a*b,r[6]=o*g+l*_+a*M,r[1]=h*y+u*E+d*R,r[4]=h*x+u*T+d*b,r[7]=h*g+u*_+d*M,r[2]=c*y+f*E+p*R,r[5]=c*x+f*T+p*b,r[8]=c*g+f*_+p*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],h=e[7],u=e[8];return t*o*u-t*l*h-i*r*u+i*l*a+s*r*h-s*o*a}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],h=e[7],u=e[8],d=u*o-l*h,c=l*a-u*r,f=h*r-o*a,p=t*d+i*c+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return e[0]=d*y,e[1]=(s*h-u*i)*y,e[2]=(l*i-s*o)*y,e[3]=c*y,e[4]=(u*t-s*a)*y,e[5]=(s*r-l*t)*y,e[6]=f*y,e[7]=(i*a-h*t)*y,e[8]=(o*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,l){let a=Math.cos(r),h=Math.sin(r);return this.set(i*a,i*h,-i*(a*o+h*l)+o+e,-s*h,s*a,-s*(-h*o+a*l)+l+t,0,0,1),this}scale(e,t){return zs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bh.makeScale(e,t)),this}rotate(e){return zs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bh.makeRotation(-e)),this}translate(e,t){return zs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ku.prototype.isMatrix3=!0;var lt=Ku,Bh=new lt,Xf=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qf=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wg(){let n={enabled:!0,workingColorSpace:Tn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===wt&&(s.r=Ui(s.r),s.g=Ui(s.g),s.b=Ui(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===wt&&(s.r=Lr(s.r),s.g=Lr(s.g),s.b=Lr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Xi?Bo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return zs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return zs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Tn]:{primaries:e,whitePoint:i,transfer:Bo,toXYZ:Xf,fromXYZ:qf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:e,whitePoint:i,transfer:wt,toXYZ:Xf,fromXYZ:qf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}}),n}var gt=Wg();function Ui(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Lr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var pr,kl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{pr===void 0&&(pr=zr("canvas")),pr.width=e.width,pr.height=e.height;let s=pr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=pr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=zr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ui(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ui(t[i]/255)*255):t[i]=Ui(t[i]);return{data:t,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Xg=0,Fr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Xg++}),this.uuid=qn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(Oh(s[o].image)):r.push(Oh(s[o]))}else r=Oh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Oh(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?kl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}var qg=0,kh=new U,on=class n extends gi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Xn,s=Xn,r=Qt,o=si,l=kn,a=Cn,h=n.DEFAULT_ANISOTROPY,u=Xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qg++}),this.uuid=qn(),this.name="",this.source=new Fr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=l,this.internalFormat=null,this.type=a,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(kh).x}get height(){return this.source.getSize(kh).y}get depth(){return this.source.getSize(kh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case pi:e.x=e.x-Math.floor(e.x);break;case Xn:e.x=e.x<0?0:1;break;case Dr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case pi:e.y=e.y-Math.floor(e.y);break;case Xn:e.y=e.y<0?0:1;break;case Dr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=Lu;on.DEFAULT_ANISOTROPY=1;var Ju=class Ju{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,a=e.elements,h=a[0],u=a[4],d=a[8],c=a[1],f=a[5],p=a[9],y=a[2],x=a[6],g=a[10];if(Math.abs(u-c)<.01&&Math.abs(d-y)<.01&&Math.abs(p-x)<.01){if(Math.abs(u+c)<.1&&Math.abs(d+y)<.1&&Math.abs(p+x)<.1&&Math.abs(h+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(h+1)/2,_=(f+1)/2,R=(g+1)/2,b=(u+c)/4,M=(d+y)/4,v=(p+x)/4;return T>_&&T>R?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=b/i,r=M/i):_>R?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=b/s,r=v/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=M/r,s=v/r),this.set(i,s,r,t),this}let E=Math.sqrt((x-p)*(x-p)+(d-y)*(d-y)+(c-u)*(c-u));return Math.abs(E)<.001&&(E=1),this.x=(x-p)/E,this.y=(d-y)/E,this.z=(c-u)/E,this.w=Math.acos((h+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ju.prototype.isVector4=!0;var At=Ju,Hl=class extends gi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:i.depth},r=new on(s),o=i.count;for(let l=0;l<o;l++)this.textures[l]=r.clone(),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Fr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},an=class extends Hl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ko=class extends on{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Gl=class extends on{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var lc=class lc{constructor(e,t,i,s,r,o,l,a,h,u,d,c,f,p,y,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,l,a,h,u,d,c,f,p,y,x)}set(e,t,i,s,r,o,l,a,h,u,d,c,f,p,y,x){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=l,g[13]=a,g[2]=h,g[6]=u,g[10]=d,g[14]=c,g[3]=f,g[7]=p,g[11]=y,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new lc().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/mr.setFromMatrixColumn(e,0).length(),r=1/mr.setFromMatrixColumn(e,1).length(),o=1/mr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),l=Math.sin(i),a=Math.cos(s),h=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let c=o*u,f=o*d,p=l*u,y=l*d;t[0]=a*u,t[4]=-a*d,t[8]=h,t[1]=f+p*h,t[5]=c-y*h,t[9]=-l*a,t[2]=y-c*h,t[6]=p+f*h,t[10]=o*a}else if(e.order==="YXZ"){let c=a*u,f=a*d,p=h*u,y=h*d;t[0]=c+y*l,t[4]=p*l-f,t[8]=o*h,t[1]=o*d,t[5]=o*u,t[9]=-l,t[2]=f*l-p,t[6]=y+c*l,t[10]=o*a}else if(e.order==="ZXY"){let c=a*u,f=a*d,p=h*u,y=h*d;t[0]=c-y*l,t[4]=-o*d,t[8]=p+f*l,t[1]=f+p*l,t[5]=o*u,t[9]=y-c*l,t[2]=-o*h,t[6]=l,t[10]=o*a}else if(e.order==="ZYX"){let c=o*u,f=o*d,p=l*u,y=l*d;t[0]=a*u,t[4]=p*h-f,t[8]=c*h+y,t[1]=a*d,t[5]=y*h+c,t[9]=f*h-p,t[2]=-h,t[6]=l*a,t[10]=o*a}else if(e.order==="YZX"){let c=o*a,f=o*h,p=l*a,y=l*h;t[0]=a*u,t[4]=y-c*d,t[8]=p*d+f,t[1]=d,t[5]=o*u,t[9]=-l*u,t[2]=-h*u,t[6]=f*d+p,t[10]=c-y*d}else if(e.order==="XZY"){let c=o*a,f=o*h,p=l*a,y=l*h;t[0]=a*u,t[4]=-d,t[8]=h*u,t[1]=c*d+y,t[5]=o*u,t[9]=f*d-p,t[2]=p*d-f,t[6]=l*u,t[10]=y*d+c}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Yg,e,Zg)}lookAt(e,t,i){let s=this.elements;return Nn.subVectors(e,t),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),ts.crossVectors(i,Nn),ts.lengthSq()===0&&(Math.abs(i.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),ts.crossVectors(i,Nn)),ts.normalize(),ja.crossVectors(Nn,ts),s[0]=ts.x,s[4]=ja.x,s[8]=Nn.x,s[1]=ts.y,s[5]=ja.y,s[9]=Nn.y,s[2]=ts.z,s[6]=ja.z,s[10]=Nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],l=i[4],a=i[8],h=i[12],u=i[1],d=i[5],c=i[9],f=i[13],p=i[2],y=i[6],x=i[10],g=i[14],E=i[3],T=i[7],_=i[11],R=i[15],b=s[0],M=s[4],v=s[8],w=s[12],D=s[1],N=s[5],O=s[9],J=s[13],ne=s[2],X=s[6],Q=s[10],Y=s[14],ae=s[3],ge=s[7],be=s[11],_e=s[15];return r[0]=o*b+l*D+a*ne+h*ae,r[4]=o*M+l*N+a*X+h*ge,r[8]=o*v+l*O+a*Q+h*be,r[12]=o*w+l*J+a*Y+h*_e,r[1]=u*b+d*D+c*ne+f*ae,r[5]=u*M+d*N+c*X+f*ge,r[9]=u*v+d*O+c*Q+f*be,r[13]=u*w+d*J+c*Y+f*_e,r[2]=p*b+y*D+x*ne+g*ae,r[6]=p*M+y*N+x*X+g*ge,r[10]=p*v+y*O+x*Q+g*be,r[14]=p*w+y*J+x*Y+g*_e,r[3]=E*b+T*D+_*ne+R*ae,r[7]=E*M+T*N+_*X+R*ge,r[11]=E*v+T*O+_*Q+R*be,r[15]=E*w+T*J+_*Y+R*_e,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],l=e[5],a=e[9],h=e[13],u=e[2],d=e[6],c=e[10],f=e[14],p=e[3],y=e[7],x=e[11],g=e[15],E=a*f-h*c,T=l*f-h*d,_=l*c-a*d,R=o*f-h*u,b=o*c-a*u,M=o*d-l*u;return t*(y*E-x*T+g*_)-i*(p*E-x*R+g*b)+s*(p*T-y*R+g*M)-r*(p*_-y*b+x*M)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],l=e[9],a=e[2],h=e[6],u=e[10];return t*(o*u-l*h)-i*(r*u-l*a)+s*(r*h-o*a)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],h=e[7],u=e[8],d=e[9],c=e[10],f=e[11],p=e[12],y=e[13],x=e[14],g=e[15],E=t*l-i*o,T=t*a-s*o,_=t*h-r*o,R=i*a-s*l,b=i*h-r*l,M=s*h-r*a,v=u*y-d*p,w=u*x-c*p,D=u*g-f*p,N=d*x-c*y,O=d*g-f*y,J=c*g-f*x,ne=E*J-T*O+_*N+R*D-b*w+M*v;if(ne===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/ne;return e[0]=(l*J-a*O+h*N)*X,e[1]=(s*O-i*J-r*N)*X,e[2]=(y*M-x*b+g*R)*X,e[3]=(c*b-d*M-f*R)*X,e[4]=(a*D-o*J-h*w)*X,e[5]=(t*J-s*D+r*w)*X,e[6]=(x*_-p*M-g*T)*X,e[7]=(u*M-c*_+f*T)*X,e[8]=(o*O-l*D+h*v)*X,e[9]=(i*D-t*O-r*v)*X,e[10]=(p*b-y*_+g*E)*X,e[11]=(d*_-u*b-f*E)*X,e[12]=(l*w-o*N-a*v)*X,e[13]=(t*N-i*w+s*v)*X,e[14]=(y*T-p*R-x*E)*X,e[15]=(u*R-d*T+c*E)*X,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,l=e.y,a=e.z,h=r*o,u=r*l;return this.set(h*o+i,h*l-s*a,h*a+s*l,0,h*l+s*a,u*l+i,u*a-s*o,0,h*a-s*l,u*a+s*o,r*a*a+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,l=t._z,a=t._w,h=r+r,u=o+o,d=l+l,c=r*h,f=r*u,p=r*d,y=o*u,x=o*d,g=l*d,E=a*h,T=a*u,_=a*d,R=i.x,b=i.y,M=i.z;return s[0]=(1-(y+g))*R,s[1]=(f+_)*R,s[2]=(p-T)*R,s[3]=0,s[4]=(f-_)*b,s[5]=(1-(c+g))*b,s[6]=(x+E)*b,s[7]=0,s[8]=(p+T)*M,s[9]=(x-E)*M,s[10]=(1-(c+y))*M,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=mr.set(s[0],s[1],s[2]).length(),l=mr.set(s[4],s[5],s[6]).length(),a=mr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),$n.copy(this);let h=1/o,u=1/l,d=1/a;return $n.elements[0]*=h,$n.elements[1]*=h,$n.elements[2]*=h,$n.elements[4]*=u,$n.elements[5]*=u,$n.elements[6]*=u,$n.elements[8]*=d,$n.elements[9]*=d,$n.elements[10]*=d,t.setFromRotationMatrix($n),i.x=o,i.y=l,i.z=a,this}makePerspective(e,t,i,s,r,o,l=ti,a=!1){let h=this.elements,u=2*r/(t-e),d=2*r/(i-s),c=(t+e)/(t-e),f=(i+s)/(i-s),p,y;if(a)p=r/(o-r),y=o*r/(o-r);else if(l===ti)p=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(l===Nr)p=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return h[0]=u,h[4]=0,h[8]=c,h[12]=0,h[1]=0,h[5]=d,h[9]=f,h[13]=0,h[2]=0,h[6]=0,h[10]=p,h[14]=y,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,i,s,r,o,l=ti,a=!1){let h=this.elements,u=2/(t-e),d=2/(i-s),c=-(t+e)/(t-e),f=-(i+s)/(i-s),p,y;if(a)p=1/(o-r),y=o/(o-r);else if(l===ti)p=-2/(o-r),y=-(o+r)/(o-r);else if(l===Nr)p=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return h[0]=u,h[4]=0,h[8]=0,h[12]=c,h[1]=0,h[5]=d,h[9]=0,h[13]=f,h[2]=0,h[6]=0,h[10]=p,h[14]=y,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};lc.prototype.isMatrix4=!0;var at=lc,mr=new U,$n=new at,Yg=new U(0,0,0),Zg=new U(1,1,1),ts=new U,ja=new U,Nn=new U,Yf=new at,Zf=new yn,xi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],l=s[8],a=s[1],h=s[5],u=s[9],d=s[2],c=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(c,h),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,f),this._z=Math.atan2(a,h)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(pt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-pt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(c,f),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(l,f));break;case"XZY":this._z=Math.asin(-pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(c,h),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Yf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zf.setFromEuler(this),this.setFromQuaternion(Zf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xi.DEFAULT_ORDER="XYZ";var Ho=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Kg=0,Kf=new U,gr=new yn,Ci=new at,Qa=new U,bo=new U,Jg=new U,$g=new yn,Jf=new U(1,0,0),$f=new U(0,1,0),jf=new U(0,0,1),Qf={type:"added"},jg={type:"removed"},xr={type:"childadded",child:null},Hh={type:"childremoved",child:null},kt=class n extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kg++}),this.uuid=qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new U,t=new xi,i=new yn,s=new U(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new at},normalMatrix:{value:new lt}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ho,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return gr.setFromAxisAngle(e,t),this.quaternion.multiply(gr),this}rotateOnWorldAxis(e,t){return gr.setFromAxisAngle(e,t),this.quaternion.premultiply(gr),this}rotateX(e){return this.rotateOnAxis(Jf,e)}rotateY(e){return this.rotateOnAxis($f,e)}rotateZ(e){return this.rotateOnAxis(jf,e)}translateOnAxis(e,t){return Kf.copy(e).applyQuaternion(this.quaternion),this.position.add(Kf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Jf,e)}translateY(e){return this.translateOnAxis($f,e)}translateZ(e){return this.translateOnAxis(jf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Qa.copy(e):Qa.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),bo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(bo,Qa,this.up):Ci.lookAt(Qa,bo,this.up),this.quaternion.setFromRotationMatrix(Ci),s&&(Ci.extractRotation(s.matrixWorld),gr.setFromRotationMatrix(Ci),this.quaternion.premultiply(gr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qf),xr.child=e,this.dispatchEvent(xr),xr.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(jg),Hh.child=e,this.dispatchEvent(Hh),Hh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qf),xr.child=e,this.dispatchEvent(xr),xr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bo,e,Jg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bo,$g,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let h=0,u=a.length;h<u;h++){let d=a[h];r(e.shapes,d)}else r(e.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,h=this.material.length;a<h;a++)l.push(r(e.materials,this.material[a]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];s.animations.push(r(e.animations,a))}}if(t){let l=o(e.geometries),a=o(e.materials),h=o(e.textures),u=o(e.images),d=o(e.shapes),c=o(e.skeletons),f=o(e.animations),p=o(e.nodes);l.length>0&&(i.geometries=l),a.length>0&&(i.materials=a),h.length>0&&(i.textures=h),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),c.length>0&&(i.skeletons=c),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(l){let a=[];for(let h in l){let u=l[h];delete u.metadata,a.push(u)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};kt.DEFAULT_UP=new U(0,1,0);kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Se=class extends kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qg={type:"move"},Br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,l=this._targetRay,a=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){o=!0;for(let y of e.hand.values()){let x=t.getJointPose(y,i),g=this._getHandJoint(h,y);x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=x.radius),g.visible=x!==null}let u=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],c=u.position.distanceTo(d.position),f=.02,p=.005;h.inputState.pinching&&c>f+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&c<=f-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Qg)))}return l!==null&&(l.visible=s!==null),a!==null&&(a.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Se;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},mm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ns={h:0,s:0,l:0},el={h:0,s:0,l:0};function Gh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ie=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=gt.workingColorSpace){return this.r=e,this.g=t,this.b=i,gt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=gt.workingColorSpace){if(e=Hu(e,1),t=pt(t,0,1),i=pt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Gh(o,r,e+1/3),this.g=Gh(o,r,e),this.b=Gh(o,r,e-1/3)}return gt.colorSpaceToWorking(this,s),this}setStyle(e,t=Vt){function i(r){r!==void 0&&parseFloat(r)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){let i=mm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ui(e.r),this.g=Ui(e.g),this.b=Ui(e.b),this}copyLinearToSRGB(e){return this.r=Lr(e.r),this.g=Lr(e.g),this.b=Lr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return gt.workingToColorSpace(xn.copy(this),e),Math.round(pt(xn.r*255,0,255))*65536+Math.round(pt(xn.g*255,0,255))*256+Math.round(pt(xn.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(xn.copy(this),t);let i=xn.r,s=xn.g,r=xn.b,o=Math.max(i,s,r),l=Math.min(i,s,r),a,h,u=(l+o)/2;if(l===o)a=0,h=0;else{let d=o-l;switch(h=u<=.5?d/(o+l):d/(2-o-l),o){case i:a=(s-r)/d+(s<r?6:0);break;case s:a=(r-i)/d+2;break;case r:a=(i-s)/d+4;break}a/=6}return e.h=a,e.s=h,e.l=u,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(xn.copy(this),t),e.r=xn.r,e.g=xn.g,e.b=xn.b,e}getStyle(e=Vt){gt.workingToColorSpace(xn.copy(this),e);let t=xn.r,i=xn.g,s=xn.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ns),this.setHSL(ns.h+e,ns.s+t,ns.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ns),e.getHSL(el);let i=zo(ns.h,el.h,t),s=zo(ns.s,el.s,t),r=zo(ns.l,el.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new Ie;Ie.NAMES=mm;var Go=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ie(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Vo=class extends kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},jn=new U,Ii=new U,Vh=new U,Pi=new U,yr=new U,vr=new U,ep=new U,Wh=new U,Xh=new U,qh=new U,Yh=new At,Zh=new At,Kh=new At,zi=class n{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),jn.subVectors(e,t),s.cross(jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){jn.subVectors(s,t),Ii.subVectors(i,t),Vh.subVectors(e,t);let o=jn.dot(jn),l=jn.dot(Ii),a=jn.dot(Vh),h=Ii.dot(Ii),u=Ii.dot(Vh),d=o*h-l*l;if(d===0)return r.set(0,0,0),null;let c=1/d,f=(h*a-l*u)*c,p=(o*u-l*a)*c;return r.set(1-f-p,p,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(e,t,i,s,r,o,l,a){return this.getBarycoord(e,t,i,s,Pi)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,Pi.x),a.addScaledVector(o,Pi.y),a.addScaledVector(l,Pi.z),a)}static getInterpolatedAttribute(e,t,i,s,r,o){return Yh.setScalar(0),Zh.setScalar(0),Kh.setScalar(0),Yh.fromBufferAttribute(e,t),Zh.fromBufferAttribute(e,i),Kh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Yh,r.x),o.addScaledVector(Zh,r.y),o.addScaledVector(Kh,r.z),o}static isFrontFacing(e,t,i,s){return jn.subVectors(i,t),Ii.subVectors(e,t),jn.cross(Ii).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return jn.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),jn.cross(Ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,l;yr.subVectors(s,i),vr.subVectors(r,i),Wh.subVectors(e,i);let a=yr.dot(Wh),h=vr.dot(Wh);if(a<=0&&h<=0)return t.copy(i);Xh.subVectors(e,s);let u=yr.dot(Xh),d=vr.dot(Xh);if(u>=0&&d<=u)return t.copy(s);let c=a*d-u*h;if(c<=0&&a>=0&&u<=0)return o=a/(a-u),t.copy(i).addScaledVector(yr,o);qh.subVectors(e,r);let f=yr.dot(qh),p=vr.dot(qh);if(p>=0&&f<=p)return t.copy(r);let y=f*h-a*p;if(y<=0&&h>=0&&p<=0)return l=h/(h-p),t.copy(i).addScaledVector(vr,l);let x=u*p-f*d;if(x<=0&&d-u>=0&&f-p>=0)return ep.subVectors(r,s),l=(d-u)/(d-u+(f-p)),t.copy(s).addScaledVector(ep,l);let g=1/(x+y+c);return o=y*g,l=c*g,t.copy(i).addScaledVector(yr,o).addScaledVector(vr,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Un=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,l=r.count;o<l;o++)e.isMesh===!0?e.getVertexPosition(o,Qn):Qn.fromBufferAttribute(r,o),Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),tl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),tl.copy(i.boundingBox)),tl.applyMatrix4(e.matrixWorld),this.union(tl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Eo),nl.subVectors(this.max,Eo),_r.subVectors(e.a,Eo),Mr.subVectors(e.b,Eo),br.subVectors(e.c,Eo),is.subVectors(Mr,_r),ss.subVectors(br,Mr),Cs.subVectors(_r,br);let t=[0,-is.z,is.y,0,-ss.z,ss.y,0,-Cs.z,Cs.y,is.z,0,-is.x,ss.z,0,-ss.x,Cs.z,0,-Cs.x,-is.y,is.x,0,-ss.y,ss.x,0,-Cs.y,Cs.x,0];return!Jh(t,_r,Mr,br,nl)||(t=[1,0,0,0,1,0,0,0,1],!Jh(t,_r,Mr,br,nl))?!1:(il.crossVectors(is,ss),t=[il.x,il.y,il.z],Jh(t,_r,Mr,br,nl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Li=[new U,new U,new U,new U,new U,new U,new U,new U],Qn=new U,tl=new Un,_r=new U,Mr=new U,br=new U,is=new U,ss=new U,Cs=new U,Eo=new U,nl=new U,il=new U,Is=new U;function Jh(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Is.fromArray(n,r);let l=s.x*Math.abs(Is.x)+s.y*Math.abs(Is.y)+s.z*Math.abs(Is.z),a=e.dot(Is),h=t.dot(Is),u=i.dot(Is);if(Math.max(-Math.max(a,h,u),Math.min(a,h,u))>l)return!1}return!0}var nn=new U,sl=new pe,ex=0,Wt=class extends gi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ex++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ol,this.updateRanges=[],this.gpuType=On,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)sl.fromBufferAttribute(this,t),sl.applyMatrix3(e),this.setXY(t,sl.x,sl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix3(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ei(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Rt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ei(t,this.array)),t}setX(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ei(t,this.array)),t}setY(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ei(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ei(t,this.array)),t}setW(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),i=Rt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),i=Rt(i,this.array),s=Rt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),i=Rt(i,this.array),s=Rt(s,this.array),r=Rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ol&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}};var Wo=class extends Wt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Xo=class extends Wt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var st=class extends Wt{constructor(e,t,i){super(new Float32Array(e),t,i)}},tx=new Un,To=new U,$h=new U,wn=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):tx.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;To.subVectors(e,this.center);let t=To.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(To,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):($h.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(To.copy(e.center).add($h)),this.expandByPoint(To.copy(e.center).sub($h))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},nx=0,Wn=new at,jh=new kt,Er=new U,zn=new Un,So=new Un,hn=new U,bt=class n extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nx++}),this.uuid=qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wg(e)?Xo:Wo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new lt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Wn.makeRotationFromQuaternion(e),this.applyMatrix4(Wn),this}rotateX(e){return Wn.makeRotationX(e),this.applyMatrix4(Wn),this}rotateY(e){return Wn.makeRotationY(e),this.applyMatrix4(Wn),this}rotateZ(e){return Wn.makeRotationZ(e),this.applyMatrix4(Wn),this}translate(e,t,i){return Wn.makeTranslation(e,t,i),this.applyMatrix4(Wn),this}scale(e,t,i){return Wn.makeScale(e,t,i),this.applyMatrix4(Wn),this}lookAt(e){return jh.lookAt(e),jh.updateMatrix(),this.applyMatrix4(jh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Er).negate(),this.translate(Er.x,Er.y,Er.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new st(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let i=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let l=t[r];So.setFromBufferAttribute(l),this.morphTargetsRelative?(hn.addVectors(zn.min,So.min),zn.expandByPoint(hn),hn.addVectors(zn.max,So.max),zn.expandByPoint(hn)):(zn.expandByPoint(So.min),zn.expandByPoint(So.max))}zn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)hn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(hn));if(t)for(let r=0,o=t.length;r<o;r++){let l=t[r],a=this.morphTargetsRelative;for(let h=0,u=l.count;h<u;h++)hn.fromBufferAttribute(l,h),a&&(Er.fromBufferAttribute(e,h),hn.add(Er)),s=Math.max(s,i.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Wt(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let l=[],a=[];for(let v=0;v<i.count;v++)l[v]=new U,a[v]=new U;let h=new U,u=new U,d=new U,c=new pe,f=new pe,p=new pe,y=new U,x=new U;function g(v,w,D){h.fromBufferAttribute(i,v),u.fromBufferAttribute(i,w),d.fromBufferAttribute(i,D),c.fromBufferAttribute(r,v),f.fromBufferAttribute(r,w),p.fromBufferAttribute(r,D),u.sub(h),d.sub(h),f.sub(c),p.sub(c);let N=1/(f.x*p.y-p.x*f.y);isFinite(N)&&(y.copy(u).multiplyScalar(p.y).addScaledVector(d,-f.y).multiplyScalar(N),x.copy(d).multiplyScalar(f.x).addScaledVector(u,-p.x).multiplyScalar(N),l[v].add(y),l[w].add(y),l[D].add(y),a[v].add(x),a[w].add(x),a[D].add(x))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let v=0,w=E.length;v<w;++v){let D=E[v],N=D.start,O=D.count;for(let J=N,ne=N+O;J<ne;J+=3)g(e.getX(J+0),e.getX(J+1),e.getX(J+2))}let T=new U,_=new U,R=new U,b=new U;function M(v){R.fromBufferAttribute(s,v),b.copy(R);let w=l[v];T.copy(w),T.sub(R.multiplyScalar(R.dot(w))).normalize(),_.crossVectors(b,w);let N=_.dot(a[v])<0?-1:1;o.setXYZW(v,T.x,T.y,T.z,N)}for(let v=0,w=E.length;v<w;++v){let D=E[v],N=D.start,O=D.count;for(let J=N,ne=N+O;J<ne;J+=3)M(e.getX(J+0)),M(e.getX(J+1)),M(e.getX(J+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Wt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let c=0,f=i.count;c<f;c++)i.setXYZ(c,0,0,0);let s=new U,r=new U,o=new U,l=new U,a=new U,h=new U,u=new U,d=new U;if(e)for(let c=0,f=e.count;c<f;c+=3){let p=e.getX(c+0),y=e.getX(c+1),x=e.getX(c+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,x),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),l.fromBufferAttribute(i,p),a.fromBufferAttribute(i,y),h.fromBufferAttribute(i,x),l.add(u),a.add(u),h.add(u),i.setXYZ(p,l.x,l.y,l.z),i.setXYZ(y,a.x,a.y,a.z),i.setXYZ(x,h.x,h.y,h.z)}else for(let c=0,f=t.count;c<f;c+=3)s.fromBufferAttribute(t,c+0),r.fromBufferAttribute(t,c+1),o.fromBufferAttribute(t,c+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),i.setXYZ(c+0,u.x,u.y,u.z),i.setXYZ(c+1,u.x,u.y,u.z),i.setXYZ(c+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)hn.fromBufferAttribute(e,t),hn.normalize(),e.setXYZ(t,hn.x,hn.y,hn.z)}toNonIndexed(){function e(l,a){let h=l.array,u=l.itemSize,d=l.normalized,c=new h.constructor(a.length*u),f=0,p=0;for(let y=0,x=a.length;y<x;y++){l.isInterleavedBufferAttribute?f=a[y]*l.data.stride+l.offset:f=a[y]*u;for(let g=0;g<u;g++)c[p++]=h[f++]}return new Wt(c,u,d)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let l in s){let a=s[l],h=e(a,i);t.setAttribute(l,h)}let r=this.morphAttributes;for(let l in r){let a=[],h=r[l];for(let u=0,d=h.length;u<d;u++){let c=h[u],f=e(c,i);a.push(f)}t.morphAttributes[l]=a}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,a=o.length;l<a;l++){let h=o[l];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let h in a)a[h]!==void 0&&(e[h]=a[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let a in i){let h=i[a];e.data.attributes[a]=h.toJSON(e.data)}let s={},r=!1;for(let a in this.morphAttributes){let h=this.morphAttributes[a],u=[];for(let d=0,c=h.length;d<c;d++){let f=h[d];u.push(f.toJSON(e.data))}u.length>0&&(s[a]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(t))}let r=e.morphAttributes;for(let h in r){let u=[],d=r[h];for(let c=0,f=d.length;c<f;c++)u.push(d[c].clone(t));this.morphAttributes[h]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let h=0,u=o.length;h<u;h++){let d=o[h];this.addGroup(d.start,d.count,d.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ol,this.updateRanges=[],this.version=0,this.uuid=qn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},En=new U,ls=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)En.fromBufferAttribute(this,t),En.applyMatrix4(e),this.setXYZ(t,En.x,En.y,En.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)En.fromBufferAttribute(this,t),En.applyNormalMatrix(e),this.setXYZ(t,En.x,En.y,En.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)En.fromBufferAttribute(this,t),En.transformDirection(e),this.setXYZ(t,En.x,En.y,En.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=ei(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Rt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ei(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ei(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ei(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ei(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),i=Rt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),i=Rt(i,this.array),s=Rt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),i=Rt(i,this.array),s=Rt(s,this.array),r=Rt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Oo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Wt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Oo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ix=0,dn=class extends gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ix++}),this.uuid=qn(),this.name="",this.type="Material",this.blending=Us,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Il,this.blendDst=Pl,this.blendEquation=as,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=Fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ds,this.stencilZFail=Ds,this.stencilZPass=Ds,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ke(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Us&&(i.blending=this.blending),this.side!==ni&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Il&&(i.blendSrc=this.blendSrc),this.blendDst!==Pl&&(i.blendDst=this.blendDst),this.blendEquation!==as&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Fs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ds&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ds&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ds&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let l in r){let a=r[l];delete a.metadata,o.push(a)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ie().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new pe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pe().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},yi=class extends dn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Tr,wo=new U,Sr=new U,wr=new U,Ar=new pe,Ao=new pe,gm=new at,rl=new U,Ro=new U,ol=new U,tp=new pe,Qh=new pe,np=new pe,Fi=class extends kt{constructor(e=new yi){if(super(),this.isSprite=!0,this.type="Sprite",Tr===void 0){Tr=new bt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Hs(t,5);Tr.setIndex([0,1,2,0,2,3]),Tr.setAttribute("position",new ls(i,3,0,!1)),Tr.setAttribute("uv",new ls(i,2,3,!1))}this.geometry=Tr,this.material=e,this.center=new pe(.5,.5),this.count=1}raycast(e,t){e.camera===null&&rt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Sr.setFromMatrixScale(this.matrixWorld),gm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),wr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Sr.multiplyScalar(-wr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;al(rl.set(-.5,-.5,0),wr,o,Sr,s,r),al(Ro.set(.5,-.5,0),wr,o,Sr,s,r),al(ol.set(.5,.5,0),wr,o,Sr,s,r),tp.set(0,0),Qh.set(1,0),np.set(1,1);let l=e.ray.intersectTriangle(rl,Ro,ol,!1,wo);if(l===null&&(al(Ro.set(-.5,.5,0),wr,o,Sr,s,r),Qh.set(0,1),l=e.ray.intersectTriangle(rl,ol,Ro,!1,wo),l===null))return;let a=e.ray.origin.distanceTo(wo);a<e.near||a>e.far||t.push({distance:a,point:wo.clone(),uv:zi.getInterpolation(wo,rl,Ro,ol,tp,Qh,np,new pe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function al(n,e,t,i,s,r){Ar.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Ao.x=r*Ar.x-s*Ar.y,Ao.y=s*Ar.x+r*Ar.y):Ao.copy(Ar),n.copy(e),n.x+=Ao.x,n.y+=Ao.y,n.applyMatrix4(gm)}var Di=new U,eu=new U,ll=new U,rs=new U,tu=new U,cl=new U,nu=new U,Gs=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Di.copy(this.origin).addScaledVector(this.direction,t),Di.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){eu.copy(e).add(t).multiplyScalar(.5),ll.copy(t).sub(e).normalize(),rs.copy(this.origin).sub(eu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ll),l=rs.dot(this.direction),a=-rs.dot(ll),h=rs.lengthSq(),u=Math.abs(1-o*o),d,c,f,p;if(u>0)if(d=o*a-l,c=o*l-a,p=r*u,d>=0)if(c>=-p)if(c<=p){let y=1/u;d*=y,c*=y,f=d*(d+o*c+2*l)+c*(o*d+c+2*a)+h}else c=r,d=Math.max(0,-(o*c+l)),f=-d*d+c*(c+2*a)+h;else c=-r,d=Math.max(0,-(o*c+l)),f=-d*d+c*(c+2*a)+h;else c<=-p?(d=Math.max(0,-(-o*r+l)),c=d>0?-r:Math.min(Math.max(-r,-a),r),f=-d*d+c*(c+2*a)+h):c<=p?(d=0,c=Math.min(Math.max(-r,-a),r),f=c*(c+2*a)+h):(d=Math.max(0,-(o*r+l)),c=d>0?r:Math.min(Math.max(-r,-a),r),f=-d*d+c*(c+2*a)+h);else c=o>0?-r:r,d=Math.max(0,-(o*c+l)),f=-d*d+c*(c+2*a)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(eu).addScaledVector(ll,c),f}intersectSphere(e,t){Di.subVectors(e.center,this.origin);let i=Di.dot(this.direction),s=Di.dot(Di)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=i-o,a=i+o;return a<0?null:l<0?this.at(a,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,l,a,h=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,c=this.origin;return h>=0?(i=(e.min.x-c.x)*h,s=(e.max.x-c.x)*h):(i=(e.max.x-c.x)*h,s=(e.min.x-c.x)*h),u>=0?(r=(e.min.y-c.y)*u,o=(e.max.y-c.y)*u):(r=(e.max.y-c.y)*u,o=(e.min.y-c.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(l=(e.min.z-c.z)*d,a=(e.max.z-c.z)*d):(l=(e.max.z-c.z)*d,a=(e.min.z-c.z)*d),i>a||l>s)||((l>i||i!==i)&&(i=l),(a<s||s!==s)&&(s=a),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Di)!==null}intersectTriangle(e,t,i,s,r){tu.subVectors(t,e),cl.subVectors(i,e),nu.crossVectors(tu,cl);let o=this.direction.dot(nu),l;if(o>0){if(s)return null;l=1}else if(o<0)l=-1,o=-o;else return null;rs.subVectors(this.origin,e);let a=l*this.direction.dot(cl.crossVectors(rs,cl));if(a<0)return null;let h=l*this.direction.dot(tu.cross(rs));if(h<0||a+h>o)return null;let u=-l*rs.dot(nu);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Je=class extends dn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=cc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ip=new at,Ps=new Gs,hl=new wn,sp=new U,ul=new U,dl=new U,fl=new U,iu=new U,pl=new U,rp=new U,ml=new U,B=class extends kt{constructor(e=new bt,t=new Je){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(r&&l){pl.set(0,0,0);for(let a=0,h=r.length;a<h;a++){let u=l[a],d=r[a];u!==0&&(iu.fromBufferAttribute(d,e),o?pl.addScaledVector(iu,u):pl.addScaledVector(iu.sub(t),u))}t.add(pl)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),hl.copy(i.boundingSphere),hl.applyMatrix4(r),Ps.copy(e.ray).recast(e.near),!(hl.containsPoint(Ps.origin)===!1&&(Ps.intersectSphere(hl,sp)===null||Ps.origin.distanceToSquared(sp)>(e.far-e.near)**2))&&(ip.copy(r).invert(),Ps.copy(e.ray).applyMatrix4(ip),!(i.boundingBox!==null&&Ps.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ps)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,l=r.index,a=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,c=r.groups,f=r.drawRange;if(l!==null)if(Array.isArray(o))for(let p=0,y=c.length;p<y;p++){let x=c[p],g=o[x.materialIndex],E=Math.max(x.start,f.start),T=Math.min(l.count,Math.min(x.start+x.count,f.start+f.count));for(let _=E,R=T;_<R;_+=3){let b=l.getX(_),M=l.getX(_+1),v=l.getX(_+2);s=gl(this,g,e,i,h,u,d,b,M,v),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let x=p,g=y;x<g;x+=3){let E=l.getX(x),T=l.getX(x+1),_=l.getX(x+2);s=gl(this,o,e,i,h,u,d,E,T,_),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(a!==void 0)if(Array.isArray(o))for(let p=0,y=c.length;p<y;p++){let x=c[p],g=o[x.materialIndex],E=Math.max(x.start,f.start),T=Math.min(a.count,Math.min(x.start+x.count,f.start+f.count));for(let _=E,R=T;_<R;_+=3){let b=_,M=_+1,v=_+2;s=gl(this,g,e,i,h,u,d,b,M,v),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let x=p,g=y;x<g;x+=3){let E=x,T=x+1,_=x+2;s=gl(this,o,e,i,h,u,d,E,T,_),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function sx(n,e,t,i,s,r,o,l){let a;if(e.side===un?a=i.intersectTriangle(o,r,s,!0,l):a=i.intersectTriangle(s,r,o,e.side===ni,l),a===null)return null;ml.copy(l),ml.applyMatrix4(n.matrixWorld);let h=t.ray.origin.distanceTo(ml);return h<t.near||h>t.far?null:{distance:h,point:ml.clone(),object:n}}function gl(n,e,t,i,s,r,o,l,a,h){n.getVertexPosition(l,ul),n.getVertexPosition(a,dl),n.getVertexPosition(h,fl);let u=sx(n,e,t,i,ul,dl,fl,rp);if(u){let d=new U;zi.getBarycoord(rp,ul,dl,fl,d),s&&(u.uv=zi.getInterpolatedAttribute(s,l,a,h,d,new pe)),r&&(u.uv1=zi.getInterpolatedAttribute(r,l,a,h,d,new pe)),o&&(u.normal=zi.getInterpolatedAttribute(o,l,a,h,d,new U),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let c={a:l,b:a,c:h,normal:new U,materialIndex:0};zi.getNormal(ul,dl,fl,c.normal),u.face=c,u.barycoord=d}return u}var Co=new At,op=new At,ap=new At,rx=new At,lp=new at,xl=new U,su=new wn,cp=new at,ru=new Gs,qo=class extends B{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=fu,this.bindMatrix=new at,this.bindMatrixInverse=new at,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Un),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,xl),this.boundingBox.expandByPoint(xl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new wn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,xl),this.boundingSphere.expandByPoint(xl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),su.copy(this.boundingSphere),su.applyMatrix4(s),e.ray.intersectsSphere(su)!==!1&&(cp.copy(s).invert(),ru.copy(e.ray).applyMatrix4(cp),!(this.boundingBox!==null&&ru.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ru)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new At,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===fu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===tm?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ke("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;op.fromBufferAttribute(s.attributes.skinIndex,e),ap.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Co.copy(t),t.set(0,0,0,0)):(Co.set(...t,1),t.set(0,0,0)),Co.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=ap.getComponent(r);if(o!==0){let l=op.getComponent(r);lp.multiplyMatrices(i.bones[l].matrixWorld,i.boneInverses[l]),t.addScaledVector(rx.copy(Co).applyMatrix4(lp),o)}}return t.isVector4&&(t.w=Co.w),t.applyMatrix4(this.bindMatrixInverse)}},Or=class extends kt{constructor(){super(),this.isBone=!0,this.type="Bone"}},cs=class extends on{constructor(e=null,t=1,i=1,s,r,o,l,a,h=Yt,u=Yt,d,c){super(null,o,l,a,h,u,s,r,d,c),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},hp=new at,ox=new at,Yo=class n{constructor(e=[],t=[]){this.uuid=qn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ke("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new at)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new at;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let l=e[r]?e[r].matrixWorld:ox;hp.multiplyMatrices(l,t[r]),hp.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new cs(t,e,e,kn,On);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(Ke("Skeleton: No bone found with UUID:",r),o=new Or),this.bones.push(o),this.boneInverses.push(new at().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let l=i[s];e.boneInverses.push(l.toArray())}return e}},hs=class extends Wt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Rr=new at,up=new at,yl=[],dp=new Un,ax=new at,Io=new B,Po=new wn,Vs=class extends B{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new hs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,ax)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Un),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Rr),dp.copy(e.boundingBox).applyMatrix4(Rr),this.boundingBox.union(dp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new wn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Rr),Po.copy(e.boundingSphere).applyMatrix4(Rr),this.boundingSphere.union(Po)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let l=0;l<i.length;l++)i[l]=s[o+l]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Io.geometry=this.geometry,Io.material=this.material,Io.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Po.copy(this.boundingSphere),Po.applyMatrix4(i),e.ray.intersectsSphere(Po)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Rr),up.multiplyMatrices(i,Rr),Io.matrixWorld=up,Io.raycast(e,yl);for(let o=0,l=yl.length;o<l;o++){let a=yl[o];a.instanceId=r,a.object=this,t.push(a)}yl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new hs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new cs(new Float32Array(s*this.count),s,this.count,gc,On));let r=this.morphTexture.source.data.data,o=0;for(let h=0;h<i.length;h++)o+=i[h];let l=this.geometry.morphTargetsRelative?1:1-o,a=s*e;return r[a]=l,r.set(i,a+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ou=new U,lx=new U,cx=new lt,di=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=ou.subVectors(i,t).cross(lx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(ou),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||cx.getNormalMatrix(e),s=this.coplanarPoint(ou).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ls=new wn,hx=new pe(.5,.5),vl=new U,kr=class{constructor(e=new di,t=new di,i=new di,s=new di,r=new di,o=new di){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(i),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ti,i=!1){let s=this.planes,r=e.elements,o=r[0],l=r[1],a=r[2],h=r[3],u=r[4],d=r[5],c=r[6],f=r[7],p=r[8],y=r[9],x=r[10],g=r[11],E=r[12],T=r[13],_=r[14],R=r[15];if(s[0].setComponents(h-o,f-u,g-p,R-E).normalize(),s[1].setComponents(h+o,f+u,g+p,R+E).normalize(),s[2].setComponents(h+l,f+d,g+y,R+T).normalize(),s[3].setComponents(h-l,f-d,g-y,R-T).normalize(),i)s[4].setComponents(a,c,x,_).normalize(),s[5].setComponents(h-a,f-c,g-x,R-_).normalize();else if(s[4].setComponents(h-a,f-c,g-x,R-_).normalize(),t===ti)s[5].setComponents(h+a,f+c,g+x,R+_).normalize();else if(t===Nr)s[5].setComponents(a,c,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ls.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ls.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ls)}intersectsSprite(e){Ls.center.set(0,0,0);let t=hx.distanceTo(e.center);return Ls.radius=.7071067811865476+t,Ls.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ls)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(vl.x=s.normal.x>0?e.max.x:e.min.x,vl.y=s.normal.y>0?e.max.y:e.min.y,vl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(vl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var us=class extends dn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Vl=new U,Wl=new U,fp=new at,Lo=new Gs,_l=new wn,au=new U,pp=new U,Ws=class extends kt{constructor(e=new bt,t=new us){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Vl.fromBufferAttribute(t,s-1),Wl.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Vl.distanceTo(Wl);e.setAttribute("lineDistance",new st(i,1))}else Ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),_l.copy(i.boundingSphere),_l.applyMatrix4(s),_l.radius+=r,e.ray.intersectsSphere(_l)===!1)return;fp.copy(s).invert(),Lo.copy(e.ray).applyMatrix4(fp);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),a=l*l,h=this.isLineSegments?2:1,u=i.index,c=i.attributes.position;if(u!==null){let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let y=f,x=p-1;y<x;y+=h){let g=u.getX(y),E=u.getX(y+1),T=Ml(this,e,Lo,a,g,E,y);T&&t.push(T)}if(this.isLineLoop){let y=u.getX(p-1),x=u.getX(f),g=Ml(this,e,Lo,a,y,x,p-1);g&&t.push(g)}}else{let f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let y=f,x=p-1;y<x;y+=h){let g=Ml(this,e,Lo,a,y,y+1,y);g&&t.push(g)}if(this.isLineLoop){let y=Ml(this,e,Lo,a,p-1,f,p-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Ml(n,e,t,i,s,r,o){let l=n.geometry.attributes.position;if(Vl.fromBufferAttribute(l,s),Wl.fromBufferAttribute(l,r),t.distanceSqToSegment(Vl,Wl,au,pp)>i)return;au.applyMatrix4(n.matrixWorld);let h=e.ray.origin.distanceTo(au);if(!(h<e.near||h>e.far))return{distance:h,point:pp.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var mp=new U,gp=new U,Xs=class extends Ws{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)mp.fromBufferAttribute(t,s),gp.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+mp.distanceTo(gp);e.setAttribute("lineDistance",new st(i,1))}else Ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Zo=class extends Ws{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Hr=class extends dn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},xp=new at,vu=new Gs,bl=new wn,El=new U,Ko=class extends kt{constructor(e=new bt,t=new Hr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),bl.copy(i.boundingSphere),bl.applyMatrix4(s),bl.radius+=r,e.ray.intersectsSphere(bl)===!1)return;xp.copy(s).invert(),vu.copy(e.ray).applyMatrix4(xp);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),a=l*l,h=i.index,d=i.attributes.position;if(h!==null){let c=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let p=c,y=f;p<y;p++){let x=h.getX(p);El.fromBufferAttribute(d,x),yp(El,x,a,s,e,t,this)}}else{let c=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let p=c,y=f;p<y;p++)El.fromBufferAttribute(d,p),yp(El,p,a,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function yp(n,e,t,i,s,r,o){let l=vu.distanceSqToPoint(n);if(l<t){let a=new U;vu.closestPointToPoint(n,a),a.applyMatrix4(i);let h=s.ray.origin.distanceTo(a);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(l),point:a,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Jo=class extends on{constructor(e=[],t=xs,i,s,r,o,l,a,h,u){super(e,t,i,s,r,o,l,a,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},vi=class extends on{constructor(e,t,i,s,r,o,l,a,h){super(e,t,i,s,r,o,l,a,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Bi=class extends on{constructor(e,t,i=ri,s,r,o,l=Yt,a=Yt,h,u=mi,d=1){if(u!==mi&&u!==ys)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let c={width:e,height:t,depth:d};super(c,s,r,o,l,a,u,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Fr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Xl=class extends Bi{constructor(e,t=ri,i=xs,s,r,o=Yt,l=Yt,a,h=mi){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,s,r,o,l,a,h),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},$o=class extends on{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ut=class n extends bt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let a=[],h=[],u=[],d=[],c=0,f=0;p("z","y","x",-1,-1,i,t,e,o,r,0),p("z","y","x",1,-1,i,t,-e,o,r,1),p("x","z","y",1,1,e,i,t,s,o,2),p("x","z","y",1,-1,e,i,-t,s,o,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(a),this.setAttribute("position",new st(h,3)),this.setAttribute("normal",new st(u,3)),this.setAttribute("uv",new st(d,2));function p(y,x,g,E,T,_,R,b,M,v,w){let D=_/M,N=R/v,O=_/2,J=R/2,ne=b/2,X=M+1,Q=v+1,Y=0,ae=0,ge=new U;for(let be=0;be<Q;be++){let _e=be*N-J;for(let re=0;re<X;re++){let we=re*D-O;ge[y]=we*E,ge[x]=_e*T,ge[g]=ne,h.push(ge.x,ge.y,ge.z),ge[y]=0,ge[x]=0,ge[g]=b>0?1:-1,u.push(ge.x,ge.y,ge.z),d.push(re/M),d.push(1-be/v),Y+=1}}for(let be=0;be<v;be++)for(let _e=0;_e<M;_e++){let re=c+_e+X*be,we=c+_e+X*(be+1),ke=c+(_e+1)+X*(be+1),ue=c+(_e+1)+X*be;a.push(re,we,ue),a.push(we,ke,ue),ae+=6}l.addGroup(f,ae,w),f+=ae,c+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},ds=class n extends bt{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],l=[],a=[],h=[],u=t/2,d=Math.PI/2*e,c=t,f=2*d+c,p=i*2+r,y=s+1,x=new U,g=new U;for(let E=0;E<=p;E++){let T=0,_=0,R=0,b=0;if(E<=i){let w=E/i,D=w*Math.PI/2;_=-u-e*Math.cos(D),R=e*Math.sin(D),b=-e*Math.cos(D),T=w*d}else if(E<=i+r){let w=(E-i)/r;_=-u+w*t,R=e,b=0,T=d+w*c}else{let w=(E-i-r)/i,D=w*Math.PI/2;_=u+e*Math.sin(D),R=e*Math.cos(D),b=e*Math.sin(D),T=d+c+w*d}let M=Math.max(0,Math.min(1,T/f)),v=0;E===0?v=.5/s:E===p&&(v=-.5/s);for(let w=0;w<=s;w++){let D=w/s,N=D*Math.PI*2,O=Math.sin(N),J=Math.cos(N);g.x=-R*J,g.y=_,g.z=R*O,l.push(g.x,g.y,g.z),x.set(-R*J,b,R*O),x.normalize(),a.push(x.x,x.y,x.z),h.push(D+v,M)}if(E>0){let w=(E-1)*y;for(let D=0;D<s;D++){let N=w+D,O=w+D+1,J=E*y+D,ne=E*y+D+1;o.push(N,O,J),o.push(O,ne,J)}}}this.setIndex(o),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(a,3)),this.setAttribute("uv",new st(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Yn=class n extends bt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],l=[],a=[],h=new U,u=new pe;o.push(0,0,0),l.push(0,0,1),a.push(.5,.5);for(let d=0,c=3;d<=t;d++,c+=3){let f=i+d/t*s;h.x=e*Math.cos(f),h.y=e*Math.sin(f),o.push(h.x,h.y,h.z),l.push(0,0,1),u.x=(o[c]/e+1)/2,u.y=(o[c+1]/e+1)/2,a.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new st(o,3)),this.setAttribute("normal",new st(l,3)),this.setAttribute("uv",new st(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},He=class n extends bt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,l=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:l,thetaLength:a};let h=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],c=[],f=[],p=0,y=[],x=i/2,g=0;E(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new st(d,3)),this.setAttribute("normal",new st(c,3)),this.setAttribute("uv",new st(f,2));function E(){let _=new U,R=new U,b=0,M=(t-e)/i;for(let v=0;v<=r;v++){let w=[],D=v/r,N=D*(t-e)+e;for(let O=0;O<=s;O++){let J=O/s,ne=J*a+l,X=Math.sin(ne),Q=Math.cos(ne);R.x=N*X,R.y=-D*i+x,R.z=N*Q,d.push(R.x,R.y,R.z),_.set(X,M,Q).normalize(),c.push(_.x,_.y,_.z),f.push(J,1-D),w.push(p++)}y.push(w)}for(let v=0;v<s;v++)for(let w=0;w<r;w++){let D=y[w][v],N=y[w+1][v],O=y[w+1][v+1],J=y[w][v+1];(e>0||w!==0)&&(u.push(D,N,J),b+=3),(t>0||w!==r-1)&&(u.push(N,O,J),b+=3)}h.addGroup(g,b,0),g+=b}function T(_){let R=p,b=new pe,M=new U,v=0,w=_===!0?e:t,D=_===!0?1:-1;for(let O=1;O<=s;O++)d.push(0,x*D,0),c.push(0,D,0),f.push(.5,.5),p++;let N=p;for(let O=0;O<=s;O++){let ne=O/s*a+l,X=Math.cos(ne),Q=Math.sin(ne);M.x=w*Q,M.y=x*D,M.z=w*X,d.push(M.x,M.y,M.z),c.push(0,D,0),b.x=X*.5+.5,b.y=Q*.5*D+.5,f.push(b.x,b.y),p++}for(let O=0;O<s;O++){let J=R+O,ne=N+O;_===!0?u.push(ne,ne+1,J):u.push(ne+1,ne,J),v+=3}h.addGroup(g,v,_===!0?1:2),g+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},en=class n extends He{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,l=Math.PI*2){super(0,e,t,i,s,r,o,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Gr=class n extends bt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];l(s),h(i),u(),this.setAttribute("position",new st(r,3)),this.setAttribute("normal",new st(r.slice(),3)),this.setAttribute("uv",new st(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(E){let T=new U,_=new U,R=new U;for(let b=0;b<t.length;b+=3)f(t[b+0],T),f(t[b+1],_),f(t[b+2],R),a(T,_,R,E)}function a(E,T,_,R){let b=R+1,M=[];for(let v=0;v<=b;v++){M[v]=[];let w=E.clone().lerp(_,v/b),D=T.clone().lerp(_,v/b),N=b-v;for(let O=0;O<=N;O++)O===0&&v===b?M[v][O]=w:M[v][O]=w.clone().lerp(D,O/N)}for(let v=0;v<b;v++)for(let w=0;w<2*(b-v)-1;w++){let D=Math.floor(w/2);w%2===0?(c(M[v][D+1]),c(M[v+1][D]),c(M[v][D])):(c(M[v][D+1]),c(M[v+1][D+1]),c(M[v+1][D]))}}function h(E){let T=new U;for(let _=0;_<r.length;_+=3)T.x=r[_+0],T.y=r[_+1],T.z=r[_+2],T.normalize().multiplyScalar(E),r[_+0]=T.x,r[_+1]=T.y,r[_+2]=T.z}function u(){let E=new U;for(let T=0;T<r.length;T+=3){E.x=r[T+0],E.y=r[T+1],E.z=r[T+2];let _=x(E)/2/Math.PI+.5,R=g(E)/Math.PI+.5;o.push(_,1-R)}p(),d()}function d(){for(let E=0;E<o.length;E+=6){let T=o[E+0],_=o[E+2],R=o[E+4],b=Math.max(T,_,R),M=Math.min(T,_,R);b>.9&&M<.1&&(T<.2&&(o[E+0]+=1),_<.2&&(o[E+2]+=1),R<.2&&(o[E+4]+=1))}}function c(E){r.push(E.x,E.y,E.z)}function f(E,T){let _=E*3;T.x=e[_+0],T.y=e[_+1],T.z=e[_+2]}function p(){let E=new U,T=new U,_=new U,R=new U,b=new pe,M=new pe,v=new pe;for(let w=0,D=0;w<r.length;w+=9,D+=6){E.set(r[w+0],r[w+1],r[w+2]),T.set(r[w+3],r[w+4],r[w+5]),_.set(r[w+6],r[w+7],r[w+8]),b.set(o[D+0],o[D+1]),M.set(o[D+2],o[D+3]),v.set(o[D+4],o[D+5]),R.copy(E).add(T).add(_).divideScalar(3);let N=x(R);y(b,D+0,E,N),y(M,D+2,T,N),y(v,D+4,_,N)}}function y(E,T,_,R){R<0&&E.x===1&&(o[T]=E.x-1),_.x===0&&_.z===0&&(o[T]=R/2/Math.PI+.5)}function x(E){return Math.atan2(E.z,-E.x)}function g(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},qs=class n extends Gr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let l=0,a=r-1,h;for(;l<=a;)if(s=Math.floor(l+(a-l)/2),h=i[s]-o,h<0)l=s+1;else if(h>0)a=s-1;else{a=s;break}if(s=a,i[s]===o)return s/(r-1);let u=i[s],c=i[s+1]-u,f=(o-u)/c;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),l=this.getPoint(r),a=t||(o.isVector2?new pe:new U);return a.copy(l).sub(o).normalize(),a}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new U,s=[],r=[],o=[],l=new U,a=new at;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new U)}r[0]=new U,o[0]=new U;let h=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),c=Math.abs(s[0].z);u<=h&&(h=u,i.set(1,0,0)),d<=h&&(h=d,i.set(0,1,0)),c<=h&&i.set(0,0,1),l.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],l),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),l.crossVectors(s[f-1],s[f]),l.length()>Number.EPSILON){l.normalize();let p=Math.acos(pt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(a.makeRotationAxis(l,p))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(pt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(l.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(a.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Vr=class extends Fn{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,l=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=l,this.aRotation=a}getPoint(e,t=new pe){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+e*r,a=this.aX+this.xRadius*Math.cos(l),h=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),c=a-this.aX,f=h-this.aY;a=c*u-f*d+this.aX,h=c*d+f*u+this.aY}return i.set(a,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ql=class extends Vr{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Gu(){let n=0,e=0,t=0,i=0;function s(r,o,l,a){n=r,e=l,t=-3*r+3*o-2*l-a,i=2*r-2*o+l+a}return{initCatmullRom:function(r,o,l,a,h){s(o,l,h*(l-r),h*(a-o))},initNonuniformCatmullRom:function(r,o,l,a,h,u,d){let c=(o-r)/h-(l-r)/(h+u)+(l-o)/u,f=(l-o)/u-(a-o)/(u+d)+(a-l)/d;c*=u,f*=u,s(o,l,c,f)},calc:function(r){let o=r*r,l=o*r;return n+e*r+t*o+i*l}}}var vp=new U,_p=new U,lu=new Gu,cu=new Gu,hu=new Gu,Wr=class extends Fn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new U){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,l=Math.floor(o),a=o-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:a===0&&l===r-1&&(l=r-2,a=1);let h,u;this.closed||l>0?h=s[(l-1)%r]:(_p.subVectors(s[0],s[1]).add(s[0]),h=_p);let d=s[l%r],c=s[(l+1)%r];if(this.closed||l+2<r?u=s[(l+2)%r]:(vp.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=vp),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(h.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(c),f),x=Math.pow(c.distanceToSquared(u),f);y<1e-4&&(y=1),p<1e-4&&(p=y),x<1e-4&&(x=y),lu.initNonuniformCatmullRom(h.x,d.x,c.x,u.x,p,y,x),cu.initNonuniformCatmullRom(h.y,d.y,c.y,u.y,p,y,x),hu.initNonuniformCatmullRom(h.z,d.z,c.z,u.z,p,y,x)}else this.curveType==="catmullrom"&&(lu.initCatmullRom(h.x,d.x,c.x,u.x,this.tension),cu.initCatmullRom(h.y,d.y,c.y,u.y,this.tension),hu.initCatmullRom(h.z,d.z,c.z,u.z,this.tension));return i.set(lu.calc(a),cu.calc(a),hu.calc(a)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Mp(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,l=n*n,a=n*l;return(2*t-2*i+r+o)*a+(-3*t+3*i-2*r-o)*l+r*n+t}function ux(n,e){let t=1-n;return t*t*e}function dx(n,e){return 2*(1-n)*n*e}function fx(n,e){return n*n*e}function Uo(n,e,t,i){return ux(n,e)+dx(n,t)+fx(n,i)}function px(n,e){let t=1-n;return t*t*t*e}function mx(n,e){let t=1-n;return 3*t*t*n*e}function gx(n,e){return 3*(1-n)*n*n*e}function xx(n,e){return n*n*n*e}function Fo(n,e,t,i,s){return px(n,e)+mx(n,t)+gx(n,i)+xx(n,s)}var jo=class extends Fn{constructor(e=new pe,t=new pe,i=new pe,s=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new pe){let i=t,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return i.set(Fo(e,s.x,r.x,o.x,l.x),Fo(e,s.y,r.y,o.y,l.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Yl=class extends Fn{constructor(e=new U,t=new U,i=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new U){let i=t,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return i.set(Fo(e,s.x,r.x,o.x,l.x),Fo(e,s.y,r.y,o.y,l.y),Fo(e,s.z,r.z,o.z,l.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Qo=class extends Fn{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zl=class extends Fn{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ea=class extends Fn{constructor(e=new pe,t=new pe,i=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new pe){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Uo(e,s.x,r.x,o.x),Uo(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ta=class extends Fn{constructor(e=new U,t=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new U){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Uo(e,s.x,r.x,o.x),Uo(e,s.y,r.y,o.y),Uo(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},na=class extends Fn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),l=r-o,a=s[o===0?o:o-1],h=s[o],u=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return i.set(Mp(l,a.x,h.x,u.x,d.x),Mp(l,a.y,h.y,u.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new pe().fromArray(s))}return this}},Kl=Object.freeze({__proto__:null,ArcCurve:ql,CatmullRomCurve3:Wr,CubicBezierCurve:jo,CubicBezierCurve3:Yl,EllipseCurve:Vr,LineCurve:Qo,LineCurve3:Zl,QuadraticBezierCurve:ea,QuadraticBezierCurve3:ta,SplineCurve:na}),Jl=class extends Fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Kl[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,l=this.curves[r],a=l.getLength(),h=a===0?0:1-o/a;return l.getPointAt(h,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],l=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,a=o.getPoints(l);for(let h=0;h<a.length;h++){let u=a[h];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Kl[s.type]().fromJSON(s))}return this}},ia=class extends Jl{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Qo(this.currentPoint.clone(),new pe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new ea(this.currentPoint.clone(),new pe(e,t),new pe(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let l=new jo(this.currentPoint.clone(),new pe(e,t),new pe(i,s),new pe(r,o));return this.curves.push(l),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new na(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let l=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(e+l,t+a,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,l,a){let h=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+h,t+u,i,s,r,o,l,a),this}absellipse(e,t,i,s,r,o,l,a){let h=new Vr(e,t,i,s,r,o,l,a);if(this.curves.length>0){let d=h.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(h);let u=h.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ys=class extends ia{constructor(e){super(e),this.uuid=qn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new ia().fromJSON(s))}return this}};function yx(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=xm(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let l,a,h;if(i&&(r=Ex(n,e,r,t)),n.length>80*t){l=n[0],a=n[1];let u=l,d=a;for(let c=t;c<s;c+=t){let f=n[c],p=n[c+1];f<l&&(l=f),p<a&&(a=p),f>u&&(u=f),p>d&&(d=p)}h=Math.max(u-l,d-a),h=h!==0?32767/h:0}return sa(r,o,t,l,a,h,0),o}function xm(n,e,t,i,s){let r;if(s===Nx(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=bp(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=bp(o/i|0,n[o],n[o+1],r);return r&&Xr(r,r.next)&&(oa(r),r=r.next),r}function Zs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Xr(t,t.next)||qt(t.prev,t,t.next)===0)){if(oa(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function sa(n,e,t,i,s,r,o){if(!n)return;!o&&r&&Rx(n,i,s,r);let l=n;for(;n.prev!==n.next;){let a=n.prev,h=n.next;if(r?_x(n,i,s,r):vx(n)){e.push(a.i,n.i,h.i),oa(n),n=h.next,l=h.next;continue}if(n=h,n===l){o?o===1?(n=Mx(Zs(n),e),sa(n,e,t,i,s,r,2)):o===2&&bx(n,e,t,i,s,r):sa(Zs(n),e,t,i,s,r,1);break}}}function vx(n){let e=n.prev,t=n,i=n.next;if(qt(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,l=e.y,a=t.y,h=i.y,u=Math.min(s,r,o),d=Math.min(l,a,h),c=Math.max(s,r,o),f=Math.max(l,a,h),p=i.next;for(;p!==e;){if(p.x>=u&&p.x<=c&&p.y>=d&&p.y<=f&&Do(s,l,r,a,o,h,p.x,p.y)&&qt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function _x(n,e,t,i){let s=n.prev,r=n,o=n.next;if(qt(s,r,o)>=0)return!1;let l=s.x,a=r.x,h=o.x,u=s.y,d=r.y,c=o.y,f=Math.min(l,a,h),p=Math.min(u,d,c),y=Math.max(l,a,h),x=Math.max(u,d,c),g=_u(f,p,e,t,i),E=_u(y,x,e,t,i),T=n.prevZ,_=n.nextZ;for(;T&&T.z>=g&&_&&_.z<=E;){if(T.x>=f&&T.x<=y&&T.y>=p&&T.y<=x&&T!==s&&T!==o&&Do(l,u,a,d,h,c,T.x,T.y)&&qt(T.prev,T,T.next)>=0||(T=T.prevZ,_.x>=f&&_.x<=y&&_.y>=p&&_.y<=x&&_!==s&&_!==o&&Do(l,u,a,d,h,c,_.x,_.y)&&qt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;T&&T.z>=g;){if(T.x>=f&&T.x<=y&&T.y>=p&&T.y<=x&&T!==s&&T!==o&&Do(l,u,a,d,h,c,T.x,T.y)&&qt(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;_&&_.z<=E;){if(_.x>=f&&_.x<=y&&_.y>=p&&_.y<=x&&_!==s&&_!==o&&Do(l,u,a,d,h,c,_.x,_.y)&&qt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Mx(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Xr(i,s)&&vm(i,t,t.next,s)&&ra(i,s)&&ra(s,i)&&(e.push(i.i,t.i,s.i),oa(t),oa(t.next),t=n=s),t=t.next}while(t!==n);return Zs(t)}function bx(n,e,t,i,s,r){let o=n;do{let l=o.next.next;for(;l!==o.prev;){if(o.i!==l.i&&Px(o,l)){let a=_m(o,l);o=Zs(o,o.next),a=Zs(a,a.next),sa(o,e,t,i,s,r,0),sa(a,e,t,i,s,r,0);return}l=l.next}o=o.next}while(o!==n)}function Ex(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let l=e[r]*i,a=r<o-1?e[r+1]*i:n.length,h=xm(n,l,a,i,!1);h===h.next&&(h.steiner=!0),s.push(Ix(h))}s.sort(Tx);for(let r=0;r<s.length;r++)t=Sx(s[r],t);return t}function Tx(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Sx(n,e){let t=wx(n,e);if(!t)return e;let i=_m(t,n);return Zs(i,i.next),Zs(t,t.next)}function wx(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(Xr(n,t))return t;do{if(Xr(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>r&&(r=d,o=t.x<t.next.x?t:t.next,d===i))return o}t=t.next}while(t!==e);if(!o)return null;let l=o,a=o.x,h=o.y,u=1/0;t=o;do{if(i>=t.x&&t.x>=a&&i!==t.x&&ym(s<h?i:r,s,a,h,s<h?r:i,s,t.x,t.y)){let d=Math.abs(s-t.y)/(i-t.x);ra(t,n)&&(d<u||d===u&&(t.x>o.x||t.x===o.x&&Ax(o,t)))&&(o=t,u=d)}t=t.next}while(t!==l);return o}function Ax(n,e){return qt(n.prev,n,e.prev)<0&&qt(e.next,n,n.next)<0}function Rx(n,e,t,i){let s=n;do s.z===0&&(s.z=_u(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Cx(s)}function Cx(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,l=0;for(let h=0;h<t&&(l++,o=o.nextZ,!!o);h++);let a=t;for(;l>0||a>0&&o;)l!==0&&(a===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,l--):(s=o,o=o.nextZ,a--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function _u(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Ix(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function ym(n,e,t,i,s,r,o,l){return(s-o)*(e-l)>=(n-o)*(r-l)&&(n-o)*(i-l)>=(t-o)*(e-l)&&(t-o)*(r-l)>=(s-o)*(i-l)}function Do(n,e,t,i,s,r,o,l){return!(n===o&&e===l)&&ym(n,e,t,i,s,r,o,l)}function Px(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Lx(n,e)&&(ra(n,e)&&ra(e,n)&&Dx(n,e)&&(qt(n.prev,n,e.prev)||qt(n,e.prev,e))||Xr(n,e)&&qt(n.prev,n,n.next)>0&&qt(e.prev,e,e.next)>0)}function qt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Xr(n,e){return n.x===e.x&&n.y===e.y}function vm(n,e,t,i){let s=Sl(qt(n,e,t)),r=Sl(qt(n,e,i)),o=Sl(qt(t,i,n)),l=Sl(qt(t,i,e));return!!(s!==r&&o!==l||s===0&&Tl(n,t,e)||r===0&&Tl(n,i,e)||o===0&&Tl(t,n,i)||l===0&&Tl(t,e,i))}function Tl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Sl(n){return n>0?1:n<0?-1:0}function Lx(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&vm(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function ra(n,e){return qt(n.prev,n,n.next)<0?qt(n,e,n.next)>=0&&qt(n,n.prev,e)>=0:qt(n,e,n.prev)<0||qt(n,n.next,e)<0}function Dx(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function _m(n,e){let t=Mu(n.i,n.x,n.y),i=Mu(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function bp(n,e,t,i){let s=Mu(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function oa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Mu(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Nx(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var bu=class{static triangulate(e,t,i=2){return yx(e,t,i)}},Ns=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Ep(e),Tp(i,e);let o=e.length;t.forEach(Ep);for(let a=0;a<t.length;a++)s.push(o),o+=t[a].length,Tp(i,t[a]);let l=bu.triangulate(i,s);for(let a=0;a<l.length;a+=3)r.push(l.slice(a,a+3));return r}};function Ep(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Tp(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var qr=class n extends bt{constructor(e=new Ys([new pe(.5,.5),new pe(-.5,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let l=0,a=e.length;l<a;l++){let h=e[l];o(h)}this.setAttribute("position",new st(s,3)),this.setAttribute("uv",new st(r,2)),this.computeVertexNormals();function o(l){let a=[],h=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,c=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:zx,T,_=!1,R,b,M,v;if(g){T=g.getSpacedPoints(u),_=!0,c=!1;let he=g.isCatmullRomCurve3?g.closed:!1;R=g.computeFrenetFrames(u,he),b=new U,M=new U,v=new U}c||(x=0,f=0,p=0,y=0);let w=l.extractPoints(h),D=w.shape,N=w.holes;if(!Ns.isClockWise(D)){D=D.reverse();for(let he=0,me=N.length;he<me;he++){let le=N[he];Ns.isClockWise(le)&&(N[he]=le.reverse())}}function J(he){let le=10000000000000001e-36,j=he[0];for(let de=1;de<=he.length;de++){let Ue=de%he.length,Re=he[Ue],Ce=Re.x-j.x,P=Re.y-j.y,S=Ce*Ce+P*P,V=Math.max(Math.abs(Re.x),Math.abs(Re.y),Math.abs(j.x),Math.abs(j.y)),te=le*V*V;if(S<=te){he.splice(Ue,1),de--;continue}j=Re}}J(D),N.forEach(J);let ne=N.length,X=D;for(let he=0;he<ne;he++){let me=N[he];D=D.concat(me)}function Q(he,me,le){return me||rt("ExtrudeGeometry: vec does not exist"),he.clone().addScaledVector(me,le)}let Y=D.length;function ae(he,me,le){let j,de,Ue,Re=he.x-me.x,Ce=he.y-me.y,P=le.x-he.x,S=le.y-he.y,V=Re*Re+Ce*Ce,te=Re*S-Ce*P;if(Math.abs(te)>Number.EPSILON){let C=Math.sqrt(V),m=Math.sqrt(P*P+S*S),A=me.x-Ce/C,z=me.y+Re/C,F=le.x-S/m,G=le.y+P/m,ce=((F-A)*S-(G-z)*P)/(Re*S-Ce*P);j=A+Re*ce-he.x,de=z+Ce*ce-he.y;let Z=j*j+de*de;if(Z<=2)return new pe(j,de);Ue=Math.sqrt(Z/2)}else{let C=!1;Re>Number.EPSILON?P>Number.EPSILON&&(C=!0):Re<-Number.EPSILON?P<-Number.EPSILON&&(C=!0):Math.sign(Ce)===Math.sign(S)&&(C=!0),C?(j=-Ce,de=Re,Ue=Math.sqrt(V)):(j=Re,de=Ce,Ue=Math.sqrt(V/2))}return new pe(j/Ue,de/Ue)}let ge=[];for(let he=0,me=X.length,le=me-1,j=he+1;he<me;he++,le++,j++)le===me&&(le=0),j===me&&(j=0),ge[he]=ae(X[he],X[le],X[j]);let be=[],_e,re=ge.concat();for(let he=0,me=ne;he<me;he++){let le=N[he];_e=[];for(let j=0,de=le.length,Ue=de-1,Re=j+1;j<de;j++,Ue++,Re++)Ue===de&&(Ue=0),Re===de&&(Re=0),_e[j]=ae(le[j],le[Ue],le[Re]);be.push(_e),re=re.concat(_e)}let we;if(x===0)we=Ns.triangulateShape(X,N);else{let he=[],me=[];for(let le=0;le<x;le++){let j=le/x,de=f*Math.cos(j*Math.PI/2),Ue=p*Math.sin(j*Math.PI/2)+y;for(let Re=0,Ce=X.length;Re<Ce;Re++){let P=Q(X[Re],ge[Re],Ue);ee(P.x,P.y,-de),j===0&&he.push(P)}for(let Re=0,Ce=ne;Re<Ce;Re++){let P=N[Re];_e=be[Re];let S=[];for(let V=0,te=P.length;V<te;V++){let C=Q(P[V],_e[V],Ue);ee(C.x,C.y,-de),j===0&&S.push(C)}j===0&&me.push(S)}}we=Ns.triangulateShape(he,me)}let ke=we.length,ue=p+y;for(let he=0;he<Y;he++){let me=c?Q(D[he],re[he],ue):D[he];_?(M.copy(R.normals[0]).multiplyScalar(me.x),b.copy(R.binormals[0]).multiplyScalar(me.y),v.copy(T[0]).add(M).add(b),ee(v.x,v.y,v.z)):ee(me.x,me.y,0)}for(let he=1;he<=u;he++)for(let me=0;me<Y;me++){let le=c?Q(D[me],re[me],ue):D[me];_?(M.copy(R.normals[he]).multiplyScalar(le.x),b.copy(R.binormals[he]).multiplyScalar(le.y),v.copy(T[he]).add(M).add(b),ee(v.x,v.y,v.z)):ee(le.x,le.y,d/u*he)}for(let he=x-1;he>=0;he--){let me=he/x,le=f*Math.cos(me*Math.PI/2),j=p*Math.sin(me*Math.PI/2)+y;for(let de=0,Ue=X.length;de<Ue;de++){let Re=Q(X[de],ge[de],j);ee(Re.x,Re.y,d+le)}for(let de=0,Ue=N.length;de<Ue;de++){let Re=N[de];_e=be[de];for(let Ce=0,P=Re.length;Ce<P;Ce++){let S=Q(Re[Ce],_e[Ce],j);_?ee(S.x,S.y+T[u-1].y,T[u-1].x+le):ee(S.x,S.y,d+le)}}}q(),L();function q(){let he=s.length/3;if(c){let me=0,le=Y*me;for(let j=0;j<ke;j++){let de=we[j];xe(de[2]+le,de[1]+le,de[0]+le)}me=u+x*2,le=Y*me;for(let j=0;j<ke;j++){let de=we[j];xe(de[0]+le,de[1]+le,de[2]+le)}}else{for(let me=0;me<ke;me++){let le=we[me];xe(le[2],le[1],le[0])}for(let me=0;me<ke;me++){let le=we[me];xe(le[0]+Y*u,le[1]+Y*u,le[2]+Y*u)}}i.addGroup(he,s.length/3-he,0)}function L(){let he=s.length/3,me=0;k(X,me),me+=X.length;for(let le=0,j=N.length;le<j;le++){let de=N[le];k(de,me),me+=de.length}i.addGroup(he,s.length/3-he,1)}function k(he,me){let le=he.length;for(;--le>=0;){let j=le,de=le-1;de<0&&(de=he.length-1);for(let Ue=0,Re=u+x*2;Ue<Re;Ue++){let Ce=Y*Ue,P=Y*(Ue+1),S=me+j+Ce,V=me+de+Ce,te=me+de+P,C=me+j+P;ye(S,V,te,C)}}}function ee(he,me,le){a.push(he),a.push(me),a.push(le)}function xe(he,me,le){Ge(he),Ge(me),Ge(le);let j=s.length/3,de=E.generateTopUV(i,s,j-3,j-2,j-1);ze(de[0]),ze(de[1]),ze(de[2])}function ye(he,me,le,j){Ge(he),Ge(me),Ge(j),Ge(me),Ge(le),Ge(j);let de=s.length/3,Ue=E.generateSideWallUV(i,s,de-6,de-3,de-2,de-1);ze(Ue[0]),ze(Ue[1]),ze(Ue[3]),ze(Ue[1]),ze(Ue[2]),ze(Ue[3])}function Ge(he){s.push(a[he*3+0]),s.push(a[he*3+1]),s.push(a[he*3+2])}function ze(he){r.push(he.x),r.push(he.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Ux(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let l=t[e.shapes[r]];i.push(l)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Kl[s.type]().fromJSON(s)),new n(i,e.options)}},zx={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],l=e[i*3],a=e[i*3+1],h=e[s*3],u=e[s*3+1];return[new pe(r,o),new pe(l,a),new pe(h,u)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],l=e[t*3+1],a=e[t*3+2],h=e[i*3],u=e[i*3+1],d=e[i*3+2],c=e[s*3],f=e[s*3+1],p=e[s*3+2],y=e[r*3],x=e[r*3+1],g=e[r*3+2];return Math.abs(l-u)<Math.abs(o-h)?[new pe(o,1-a),new pe(h,1-d),new pe(c,1-p),new pe(y,1-g)]:[new pe(l,1-a),new pe(u,1-d),new pe(f,1-p),new pe(x,1-g)]}};function Ux(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Oi=class n extends Gr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},aa=class n extends bt{constructor(e=[new pe(0,-.5),new pe(.5,0),new pe(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=pt(s,0,Math.PI*2);let r=[],o=[],l=[],a=[],h=[],u=1/t,d=new U,c=new pe,f=new U,p=new U,y=new U,x=0,g=0;for(let E=0;E<=e.length-1;E++)switch(E){case 0:x=e[E+1].x-e[E].x,g=e[E+1].y-e[E].y,f.x=g*1,f.y=-x,f.z=g*0,y.copy(f),f.normalize(),a.push(f.x,f.y,f.z);break;case e.length-1:a.push(y.x,y.y,y.z);break;default:x=e[E+1].x-e[E].x,g=e[E+1].y-e[E].y,f.x=g*1,f.y=-x,f.z=g*0,p.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),a.push(f.x,f.y,f.z),y.copy(p)}for(let E=0;E<=t;E++){let T=i+E*u*s,_=Math.sin(T),R=Math.cos(T);for(let b=0;b<=e.length-1;b++){d.x=e[b].x*_,d.y=e[b].y,d.z=e[b].x*R,o.push(d.x,d.y,d.z),c.x=E/t,c.y=b/(e.length-1),l.push(c.x,c.y);let M=a[3*b+0]*_,v=a[3*b+1],w=a[3*b+0]*R;h.push(M,v,w)}}for(let E=0;E<t;E++)for(let T=0;T<e.length-1;T++){let _=T+E*e.length,R=_,b=_+e.length,M=_+e.length+1,v=_+1;r.push(R,b,v),r.push(M,v,b)}this.setIndex(r),this.setAttribute("position",new st(o,3)),this.setAttribute("uv",new st(l,2)),this.setAttribute("normal",new st(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},vn=class n extends Gr{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},fs=class n extends bt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,l=Math.floor(i),a=Math.floor(s),h=l+1,u=a+1,d=e/l,c=t/a,f=[],p=[],y=[],x=[];for(let g=0;g<u;g++){let E=g*c-o;for(let T=0;T<h;T++){let _=T*d-r;p.push(_,-E,0),y.push(0,0,1),x.push(T/l),x.push(1-g/a)}}for(let g=0;g<a;g++)for(let E=0;E<l;E++){let T=E+h*g,_=E+h*(g+1),R=E+1+h*(g+1),b=E+1+h*g;f.push(T,_,b),f.push(_,R,b)}this.setIndex(f),this.setAttribute("position",new st(p,3)),this.setAttribute("normal",new st(y,3)),this.setAttribute("uv",new st(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Bn=class n extends bt{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let l=[],a=[],h=[],u=[],d=e,c=(t-e)/s,f=new U,p=new pe;for(let y=0;y<=s;y++){for(let x=0;x<=i;x++){let g=r+x/i*o;f.x=d*Math.cos(g),f.y=d*Math.sin(g),a.push(f.x,f.y,f.z),h.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,u.push(p.x,p.y)}d+=c}for(let y=0;y<s;y++){let x=y*(i+1);for(let g=0;g<i;g++){let E=g+x,T=E,_=E+i+1,R=E+i+2,b=E+1;l.push(T,_,b),l.push(_,R,b)}}this.setIndex(l),this.setAttribute("position",new st(a,3)),this.setAttribute("normal",new st(h,3)),this.setAttribute("uv",new st(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var nt=class n extends bt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let a=Math.min(o+l,Math.PI),h=0,u=[],d=new U,c=new U,f=[],p=[],y=[],x=[];for(let g=0;g<=i;g++){let E=[],T=g/i,_=o+T*l,R=e*Math.cos(_),b=Math.sqrt(e*e-R*R),M=0;g===0&&o===0?M=.5/t:g===i&&a===Math.PI&&(M=-.5/t);for(let v=0;v<=t;v++){let w=v/t,D=s+w*r;d.x=-b*Math.cos(D),d.y=R,d.z=b*Math.sin(D),p.push(d.x,d.y,d.z),c.copy(d).normalize(),y.push(c.x,c.y,c.z),x.push(w+M,1-T),E.push(h++)}u.push(E)}for(let g=0;g<i;g++)for(let E=0;E<t;E++){let T=u[g][E+1],_=u[g][E],R=u[g+1][E],b=u[g+1][E+1];(g!==0||o>0)&&f.push(T,_,b),(g!==i-1||a<Math.PI)&&f.push(_,R,b)}this.setIndex(f),this.setAttribute("position",new st(p,3)),this.setAttribute("normal",new st(y,3)),this.setAttribute("uv",new st(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ct=class n extends bt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,o=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:l},i=Math.floor(i),s=Math.floor(s);let a=[],h=[],u=[],d=[],c=new U,f=new U,p=new U;for(let y=0;y<=i;y++){let x=o+y/i*l;for(let g=0;g<=s;g++){let E=g/s*r;f.x=(e+t*Math.cos(x))*Math.cos(E),f.y=(e+t*Math.cos(x))*Math.sin(E),f.z=t*Math.sin(x),h.push(f.x,f.y,f.z),c.x=e*Math.cos(E),c.y=e*Math.sin(E),p.subVectors(f,c).normalize(),u.push(p.x,p.y,p.z),d.push(g/s),d.push(y/i)}}for(let y=1;y<=i;y++)for(let x=1;x<=s;x++){let g=(s+1)*y+x-1,E=(s+1)*(y-1)+x-1,T=(s+1)*(y-1)+x,_=(s+1)*y+x;a.push(g,E,_),a.push(E,T,_)}this.setIndex(a),this.setAttribute("position",new st(h,3)),this.setAttribute("normal",new st(u,3)),this.setAttribute("uv",new st(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var la=class n extends bt{constructor(e=new ta(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let l=new U,a=new U,h=new pe,u=new U,d=[],c=[],f=[],p=[];y(),this.setIndex(p),this.setAttribute("position",new st(d,3)),this.setAttribute("normal",new st(c,3)),this.setAttribute("uv",new st(f,2));function y(){for(let T=0;T<t;T++)x(T);x(r===!1?t:0),E(),g()}function x(T){u=e.getPointAt(T/t,u);let _=o.normals[T],R=o.binormals[T];for(let b=0;b<=s;b++){let M=b/s*Math.PI*2,v=Math.sin(M),w=-Math.cos(M);a.x=w*_.x+v*R.x,a.y=w*_.y+v*R.y,a.z=w*_.z+v*R.z,a.normalize(),c.push(a.x,a.y,a.z),l.x=u.x+i*a.x,l.y=u.y+i*a.y,l.z=u.z+i*a.z,d.push(l.x,l.y,l.z)}}function g(){for(let T=1;T<=t;T++)for(let _=1;_<=s;_++){let R=(s+1)*(T-1)+(_-1),b=(s+1)*T+(_-1),M=(s+1)*T+_,v=(s+1)*(T-1)+_;p.push(R,b,v),p.push(b,M,v)}}function E(){for(let T=0;T<=t;T++)for(let _=0;_<=s;_++)h.x=T/t,h.y=_/s,f.push(h.x,h.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Kl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ir(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Sp(s))s.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Sp(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Mn(n){let e={};for(let t=0;t<n.length;t++){let i=ir(n[t]);for(let s in i)e[s]=i[s]}return e}function Sp(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Fx(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Vu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}var oi={clone:ir,merge:Mn},Bx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ox=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Bt=class extends dn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bx,this.fragmentShader=Ox,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ir(e.uniforms),this.uniformsGroups=Fx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ie().setHex(s.value);break;case"v2":this.uniforms[i].value=new pe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new U().fromArray(s.value);break;case"v4":this.uniforms[i].value=new At().fromArray(s.value);break;case"m3":this.uniforms[i].value=new lt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new at().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Yr=class extends Bt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ot=class extends dn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eo,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},An=class extends ot{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return pt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ps=class extends dn{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ie(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eo,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ks=class extends dn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eo,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=cc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},$l=class extends dn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=im,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},jl=class extends dn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function wl(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function kx(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function wp(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,o=0;o!==i;++r){let l=t[r]*e;for(let a=0;a!==e;++a)s[o++]=n[l+a]}return s}function Hx(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let o=r[i];if(o!==void 0)if(Array.isArray(o))do o=r[i],o!==void 0&&(e.push(r.time),t.push(...o)),r=n[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[i],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do o=r[i],o!==void 0&&(e.push(r.time),t.push(o)),r=n[s++];while(r!==void 0)}var _i=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let l=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(i=2,r=l);for(let a=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===a)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let l=i+o>>>1;e<t[l]?o=l:i=l+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ql=class extends _i{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mu,endingEnd:mu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,l=s[r],a=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case gu:r=e,l=2*t-i;break;case xu:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=i}if(a===void 0)switch(this.getSettings_().endingEnd){case gu:o=e,a=2*i-t;break;case xu:o=1,a=i+s[1]-s[0];break;default:o=e-1,a=t}let h=(i-t)*.5,u=this.valueSize;this._weightPrev=h/(t-l),this._weightNext=h/(a-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,h=a-l,u=this._offsetPrev,d=this._offsetNext,c=this._weightPrev,f=this._weightNext,p=(i-t)/(s-t),y=p*p,x=y*p,g=-c*x+2*c*y-c*p,E=(1+c)*x+(-1.5-2*c)*y+(-.5+c)*p+1,T=(-1-f)*x+(1.5+f)*y+.5*p,_=f*x-f*y;for(let R=0;R!==l;++R)r[R]=g*o[u+R]+E*o[h+R]+T*o[a+R]+_*o[d+R];return r}},ec=class extends _i{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,h=a-l,u=(i-t)/(s-t),d=1-u;for(let c=0;c!==l;++c)r[c]=o[h+c]*d+o[a+c]*u;return r}},tc=class extends _i{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},nc=class extends _i{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,h=a-l,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(i-t)/(s-t),y=1-p;for(let x=0;x!==l;++x)r[x]=o[h+x]*y+o[a+x]*p;return r}let c=l*2,f=e-1;for(let p=0;p!==l;++p){let y=o[h+p],x=o[a+p],g=f*c+p*2,E=d[g],T=d[g+1],_=e*c+p*2,R=u[_],b=u[_+1],M=(i-t)/(s-t),v,w,D,N,O;for(let J=0;J<8;J++){v=M*M,w=v*M,D=1-M,N=D*D,O=N*D;let X=O*t+3*N*M*E+3*D*v*R+w*s-i;if(Math.abs(X)<1e-10)break;let Q=3*N*(E-t)+6*D*M*(R-E)+3*v*(s-R);if(Math.abs(Q)<1e-10)break;M=M-X/Q,M=Math.max(0,Math.min(1,M))}r[p]=O*y+3*N*M*T+3*D*v*b+w*x}return r}},Rn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=wl(t,this.TimeBufferType),this.values=wl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:wl(e.times,Array),values:wl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new tc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ec(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ql(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new nc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Bs:t=this.InterpolantFactoryMethodDiscrete;break;case Os:t=this.InterpolantFactoryMethodLinear;break;case Cl:t=this.InterpolantFactoryMethodSmooth;break;case pu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ke("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Bs;case this.InterpolantFactoryMethodLinear:return Os;case this.InterpolantFactoryMethodSmooth:return Cl;case this.InterpolantFactoryMethodBezier:return pu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(rt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(rt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let l=0;l!==r;l++){let a=i[l];if(typeof a=="number"&&isNaN(a)){rt("KeyframeTrack: Time is not a valid number.",this,l,a),e=!1;break}if(o!==null&&o>a){rt("KeyframeTrack: Out of order keys.",this,l,a,o),e=!1;break}o=a}if(s!==void 0&&Ag(s))for(let l=0,a=s.length;l!==a;++l){let h=s[l];if(isNaN(h)){rt("KeyframeTrack: Value is not a valid number.",this,l,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Cl,r=e.length-1,o=1;for(let l=1;l<r;++l){let a=!1,h=e[l],u=e[l+1];if(h!==u&&(l!==1||h!==e[0]))if(s)a=!0;else{let d=l*i,c=d-i,f=d+i;for(let p=0;p!==i;++p){let y=t[d+p];if(y!==t[c+p]||y!==t[f+p]){a=!0;break}}}if(a){if(l!==o){e[o]=e[l];let d=l*i,c=o*i;for(let f=0;f!==i;++f)t[c+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let l=r*i,a=o*i,h=0;h!==i;++h)t[a+h]=t[l+h];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Rn.prototype.ValueTypeName="";Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=Os;var ki=class extends Rn{constructor(e,t,i){super(e,t,i)}};ki.prototype.ValueTypeName="bool";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=Bs;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var ca=class extends Rn{constructor(e,t,i,s){super(e,t,i,s)}};ca.prototype.ValueTypeName="color";var Hi=class extends Rn{constructor(e,t,i,s){super(e,t,i,s)}};Hi.prototype.ValueTypeName="number";var ic=class extends _i{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=(i-t)/(s-t),h=e*l;for(let u=h+l;h!==u;h+=4)yn.slerpFlat(r,0,o,h-l,o,h,a);return r}},Gi=class extends Rn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new ic(this.times,this.values,this.getValueSize(),e)}};Gi.prototype.ValueTypeName="quaternion";Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Vi=class extends Rn{constructor(e,t,i){super(e,t,i)}};Vi.prototype.ValueTypeName="string";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Bs;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var ms=class extends Rn{constructor(e,t,i,s){super(e,t,i,s)}};ms.prototype.ValueTypeName="vector";var ha=class{constructor(e="",t=-1,i=[],s=nm){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=qn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let o=0,l=i.length;o!==l;++o)t.push(Vx(i[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=i.length;r!==o;++r)t.push(Rn.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,o=[];for(let l=0;l<r;l++){let a=[],h=[];a.push((l+r-1)%r,l,(l+1)%r),h.push(0,1,0);let u=kx(a);a=wp(a,1,u),h=wp(h,1,u),!s&&a[0]===0&&(a.push(r),h.push(h[0])),o.push(new Hi(".morphTargetInfluences["+t[l].name+"]",a,h).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let l=0,a=e.length;l<a;l++){let h=e[l],u=h.name.match(r);if(u&&u.length>1){let d=u[1],c=s[d];c||(s[d]=c=[]),c.push(h)}}let o=[];for(let l in s)o.push(this.CreateFromMorphTargetSequence(l,s[l],t,i));return o}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Gx(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Hi;case"vector":case"vector2":case"vector3":case"vector4":return ms;case"color":return ca;case"quaternion":return Gi;case"bool":case"boolean":return ki;case"string":return Vi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function Vx(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Gx(n.type);if(n.times===void 0){let t=[],i=[];Hx(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}var fi={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Ap(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Ap(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Ap(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch(e){return!1}}var sc=class{constructor(e,t,i){let s=this,r=!1,o=0,l=0,a,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){l++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,l),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),a?a(u):u},this.setURLModifier=function(u){return a=u,this},this.addHandler=function(u,d){return h.push(u,d),this},this.removeHandler=function(u){let d=h.indexOf(u);return d!==-1&&h.splice(d,2),this},this.getHandler=function(u){for(let d=0,c=h.length;d<c;d+=2){let f=h[d],p=h[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Mm=new sc,Mi=class{constructor(e){this.manager=e!==void 0?e:Mm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Mi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ni={},Eu=class extends Error{constructor(e,t){super(e),this.response=t}},Zr=class extends Mi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=fi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Ni[e]!==void 0){Ni[e].push({onLoad:t,onProgress:i,onError:s});return}Ni[e]=[],Ni[e].push({onLoad:t,onProgress:i,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),l=this.mimeType,a=this.responseType;fetch(o).then(h=>{if(h.status===200||h.status===0){if(h.status===0&&Ke("FileLoader: HTTP Status 0 received."),typeof ReadableStream=="undefined"||h.body===void 0||h.body.getReader===void 0)return h;let u=Ni[e],d=h.body.getReader(),c=h.headers.get("X-File-Size")||h.headers.get("Content-Length"),f=c?parseInt(c):0,p=f!==0,y=0,x=new ReadableStream({start(g){E();function E(){d.read().then(({done:T,value:_})=>{if(T)g.close();else{y+=_.byteLength;let R=new ProgressEvent("progress",{lengthComputable:p,loaded:y,total:f});for(let b=0,M=u.length;b<M;b++){let v=u[b];v.onProgress&&v.onProgress(R)}g.enqueue(_),E()}},T=>{g.error(T)})}}});return new Response(x)}else throw new Eu(`fetch for "${h.url}" responded with ${h.status}: ${h.statusText}`,h)}).then(h=>{switch(a){case"arraybuffer":return h.arrayBuffer();case"blob":return h.blob();case"document":return h.text().then(u=>new DOMParser().parseFromString(u,l));case"json":return h.json();default:if(l==="")return h.text();{let d=/charset="?([^;"\s]*)"?/i.exec(l),c=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(c);return h.arrayBuffer().then(p=>f.decode(p))}}}).then(h=>{fi.add(`file:${e}`,h);let u=Ni[e];delete Ni[e];for(let d=0,c=u.length;d<c;d++){let f=u[d];f.onLoad&&f.onLoad(h)}}).catch(h=>{let u=Ni[e];if(u===void 0)throw this.manager.itemError(e),h;delete Ni[e];for(let d=0,c=u.length;d<c;d++){let f=u[d];f.onError&&f.onError(h)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Cr=new WeakMap,rc=class extends Mi{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=fi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let d=Cr.get(o);d===void 0&&(d=[],Cr.set(o,d)),d.push({onLoad:t,onError:s})}return o}let l=zr("img");function a(){u(),t&&t(this);let d=Cr.get(this)||[];for(let c=0;c<d.length;c++){let f=d[c];f.onLoad&&f.onLoad(this)}Cr.delete(this),r.manager.itemEnd(e)}function h(d){u(),s&&s(d),fi.remove(`image:${e}`);let c=Cr.get(this)||[];for(let f=0;f<c.length;f++){let p=c[f];p.onError&&p.onError(d)}Cr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){l.removeEventListener("load",a,!1),l.removeEventListener("error",h,!1)}return l.addEventListener("load",a,!1),l.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),fi.add(`image:${e}`,l),r.manager.itemStart(e),l.src=e,l}};var ua=class extends Mi{constructor(e){super(e)}load(e,t,i,s){let r=new on,o=new rc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(l){r.image=l,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Js=class extends kt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},da=class extends Js{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},uu=new at,Rp=new U,Cp=new U,fa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.mapType=Cn,this.map=null,this.mapPass=null,this.matrix=new at,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new kr,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Rp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Rp),Cp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Cp),t.updateMatrixWorld(),uu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(uu,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===Nr||t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(uu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Al=new U,Rl=new yn,ui=new U,pa=class extends kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Al,Rl,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Al,Rl,ui.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Al,Rl,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Al,Rl,ui.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},os=new U,Ip=new pe,Pp=new pe,sn=class extends pa{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ks*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(No*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ks*2*Math.atan(Math.tan(No*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(os.x,os.y).multiplyScalar(-e/os.z),os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(os.x,os.y).multiplyScalar(-e/os.z)}getViewSize(e,t){return this.getViewBounds(e,Ip,Pp),t.subVectors(Pp,Ip)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(No*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/a,t-=o.offsetY*i/h,s*=o.width/a,i*=o.height/h}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Tu=class extends fa{constructor(){super(new sn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=ks*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ma=class extends Js{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Tu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Su=class extends fa{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0}},$s=class extends Js{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Su}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},bi=class extends pa{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,l=s+t,a=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,l-=u*this.view.offsetY,a=l-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},wu=class extends fa{constructor(){super(new bi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},gs=class extends Js{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.shadow=new wu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Wi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var du=new WeakMap,ga=class extends Mi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap=="undefined"&&Ke("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch=="undefined"&&Ke("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=fi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(h=>{du.has(o)===!0?(s&&s(du.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(h),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let l={};l.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",l.headers=this.requestHeader,l.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let a=fetch(e,l).then(function(h){return h.blob()}).then(function(h){return createImageBitmap(h,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(h){fi.add(`image-bitmap:${e}`,h),t&&t(h),r.manager.itemEnd(e)}).catch(function(h){s&&s(h),du.set(a,h),fi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});fi.add(`image-bitmap:${e}`,a),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ir=-90,Pr=1,oc=class extends kt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new sn(Ir,Pr,e,t);s.layers=this.layers,this.add(s);let r=new sn(Ir,Pr,e,t);r.layers=this.layers,this.add(r);let o=new sn(Ir,Pr,e,t);o.layers=this.layers,this.add(o);let l=new sn(Ir,Pr,e,t);l.layers=this.layers,this.add(l);let a=new sn(Ir,Pr,e,t);a.layers=this.layers,this.add(a);let h=new sn(Ir,Pr,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,l,a]=t;for(let h of t)this.remove(h);if(e===ti)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===Nr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,a,h,u]=this.children,d=e.getRenderTarget(),c=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,3,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,4,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,c,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},ac=class extends sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},xa=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Wx.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Wx(){this._document.hidden===!1&&this.reset()}var Wu="\\[\\]\\.:\\/",Xx=new RegExp("["+Wu+"]","g"),Xu="[^"+Wu+"]",qx="[^"+Wu.replace("\\.","")+"]",Yx=/((?:WC+[\/:])*)/.source.replace("WC",Xu),Zx=/(WCOD+)?/.source.replace("WCOD",qx),Kx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xu),Jx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xu),$x=new RegExp("^"+Yx+Zx+Kx+Jx+"$"),jx=["material","materials","bones","map"],Au=class{constructor(e,t,i){let s=i||Nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Nt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Xx,"")}static parseTrackName(e){let t=$x.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);jx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===t||l.uuid===t)return l;let a=i(l.children);if(a)return a}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){rt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){rt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===h){h=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){rt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){rt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(h!==void 0){if(e[h]===void 0){rt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let o=e[s];if(o===void 0){let h=t.nodeName;rt("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Nt.Composite=Au;Nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Nt.prototype.GetterByBindingType=[Nt.prototype._getValue_direct,Nt.prototype._getValue_array,Nt.prototype._getValue_arrayElement,Nt.prototype._getValue_toArray];Nt.prototype.SetterByBindingTypeAndVersioning=[[Nt.prototype._setValue_direct,Nt.prototype._setValue_direct_setNeedsUpdate,Nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_array,Nt.prototype._setValue_array_setNeedsUpdate,Nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_arrayElement,Nt.prototype._setValue_arrayElement_setNeedsUpdate,Nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_fromArray,Nt.prototype._setValue_fromArray_setNeedsUpdate,Nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ME=new Float32Array(1);var js=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=pt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(pt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var $u=class $u{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};$u.prototype.isMatrix2=!0;var Ru=$u;function qu(n,e,t,i){let s=Qx(i);switch(t){case Fu:return n*e;case gc:return n*e/s.components*s.byteLength;case xc:return n*e/s.components*s.byteLength;case vs:return n*e*2/s.components*s.byteLength;case yc:return n*e*2/s.components*s.byteLength;case Bu:return n*e*3/s.components*s.byteLength;case kn:return n*e*4/s.components*s.byteLength;case vc:return n*e*4/s.components*s.byteLength;case Sa:case wa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Aa:case Ra:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Mc:case Ec:return Math.max(n,16)*Math.max(e,8)/4;case _c:case bc:return Math.max(n,8)*Math.max(e,8)/2;case Tc:case Sc:case Ac:case Rc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case wc:case Ca:case Cc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ic:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Pc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Lc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Dc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Nc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case zc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Uc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Fc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Bc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Oc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case kc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Hc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Gc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Vc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Wc:case Xc:case qc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Yc:case Zc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ia:case Kc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Qx(n){switch(n){case Cn:case Du:return{byteLength:1,components:1};case $r:case Nu:case _n:return{byteLength:2,components:1};case pc:case mc:return{byteLength:2,components:4};case ri:case fc:case On:return{byteLength:4,components:1};case zu:case Uu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"185"}}));typeof window!="undefined"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="185");function Wm(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function ty(n){let e=new WeakMap;function t(l,a){let h=l.array,u=l.usage,d=h.byteLength,c=n.createBuffer();n.bindBuffer(a,c),n.bufferData(a,h,u),l.onUploadCallback();let f;if(h instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array!="undefined"&&h instanceof Float16Array)f=n.HALF_FLOAT;else if(h instanceof Uint16Array)l.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=n.SHORT;else if(h instanceof Uint32Array)f=n.UNSIGNED_INT;else if(h instanceof Int32Array)f=n.INT;else if(h instanceof Int8Array)f=n.BYTE;else if(h instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:c,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,a,h){let u=a.array,d=a.updateRanges;if(n.bindBuffer(h,l),d.length===0)n.bufferSubData(h,0,u);else{d.sort((f,p)=>f.start-p.start);let c=0;for(let f=1;f<d.length;f++){let p=d[c],y=d[f];y.start<=p.start+p.count+1?p.count=Math.max(p.count,y.start+y.count-p.start):(++c,d[c]=y)}d.length=c+1;for(let f=0,p=d.length;f<p;f++){let y=d[f];n.bufferSubData(h,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}a.clearUpdateRanges()}a.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let a=e.get(l);a&&(n.deleteBuffer(a.buffer),e.delete(l))}function o(l,a){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,a));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,a),h.version=l.version}}return{get:s,remove:r,update:o}}var ny=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,iy=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,sy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ry=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,oy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ay=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ly=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,cy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hy=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,uy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,py=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,my=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,gy=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,xy=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,yy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_y=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,My=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,by=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ey=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ty=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Sy=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,wy=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Ay=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Ry=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Iy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Py=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ly="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ny=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,zy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Uy=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Fy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,By=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Oy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ky=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vy=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Wy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qy=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yy=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Zy=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Ky=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jy=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$y=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jy=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qy=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,ev=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,tv=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,nv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,iv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sv=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,rv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ov=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,av=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,uv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,dv=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yv=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,vv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_v=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Mv=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,bv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ev=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Sv=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,wv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Av=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Iv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pv=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Lv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Nv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Uv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bv=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Ov=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,kv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Hv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Gv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vv=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Wv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xv=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,qv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kv=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jv=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,$v=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,jv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Qv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,e_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,t_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,n_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,i_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,c_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,h_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,u_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,d_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,f_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,m_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,g_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,x_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,y_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,v_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,__=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,M_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,b_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,E_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,T_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,S_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,w_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,A_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,R_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,C_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,I_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,P_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,L_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,D_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,N_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,z_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,xt={alphahash_fragment:ny,alphahash_pars_fragment:iy,alphamap_fragment:sy,alphamap_pars_fragment:ry,alphatest_fragment:oy,alphatest_pars_fragment:ay,aomap_fragment:ly,aomap_pars_fragment:cy,batching_pars_vertex:hy,batching_vertex:uy,begin_vertex:dy,beginnormal_vertex:fy,bsdfs:py,iridescence_fragment:my,bumpmap_pars_fragment:gy,clipping_planes_fragment:xy,clipping_planes_pars_fragment:yy,clipping_planes_pars_vertex:vy,clipping_planes_vertex:_y,color_fragment:My,color_pars_fragment:by,color_pars_vertex:Ey,color_vertex:Ty,common:Sy,cube_uv_reflection_fragment:wy,defaultnormal_vertex:Ay,displacementmap_pars_vertex:Ry,displacementmap_vertex:Cy,emissivemap_fragment:Iy,emissivemap_pars_fragment:Py,colorspace_fragment:Ly,colorspace_pars_fragment:Dy,envmap_fragment:Ny,envmap_common_pars_fragment:zy,envmap_pars_fragment:Uy,envmap_pars_vertex:Fy,envmap_physical_pars_fragment:Zy,envmap_vertex:By,fog_vertex:Oy,fog_pars_vertex:ky,fog_fragment:Hy,fog_pars_fragment:Gy,gradientmap_pars_fragment:Vy,lightmap_pars_fragment:Wy,lights_lambert_fragment:Xy,lights_lambert_pars_fragment:qy,lights_pars_begin:Yy,lights_toon_fragment:Ky,lights_toon_pars_fragment:Jy,lights_phong_fragment:$y,lights_phong_pars_fragment:jy,lights_physical_fragment:Qy,lights_physical_pars_fragment:ev,lights_fragment_begin:tv,lights_fragment_maps:nv,lights_fragment_end:iv,lightprobes_pars_fragment:sv,logdepthbuf_fragment:rv,logdepthbuf_pars_fragment:ov,logdepthbuf_pars_vertex:av,logdepthbuf_vertex:lv,map_fragment:cv,map_pars_fragment:hv,map_particle_fragment:uv,map_particle_pars_fragment:dv,metalnessmap_fragment:fv,metalnessmap_pars_fragment:pv,morphinstance_vertex:mv,morphcolor_vertex:gv,morphnormal_vertex:xv,morphtarget_pars_vertex:yv,morphtarget_vertex:vv,normal_fragment_begin:_v,normal_fragment_maps:Mv,normal_pars_fragment:bv,normal_pars_vertex:Ev,normal_vertex:Tv,normalmap_pars_fragment:Sv,clearcoat_normal_fragment_begin:wv,clearcoat_normal_fragment_maps:Av,clearcoat_pars_fragment:Rv,iridescence_pars_fragment:Cv,opaque_fragment:Iv,packing:Pv,premultiplied_alpha_fragment:Lv,project_vertex:Dv,dithering_fragment:Nv,dithering_pars_fragment:zv,roughnessmap_fragment:Uv,roughnessmap_pars_fragment:Fv,shadowmap_pars_fragment:Bv,shadowmap_pars_vertex:Ov,shadowmap_vertex:kv,shadowmask_pars_fragment:Hv,skinbase_vertex:Gv,skinning_pars_vertex:Vv,skinning_vertex:Wv,skinnormal_vertex:Xv,specularmap_fragment:qv,specularmap_pars_fragment:Yv,tonemapping_fragment:Zv,tonemapping_pars_fragment:Kv,transmission_fragment:Jv,transmission_pars_fragment:$v,uv_pars_fragment:jv,uv_pars_vertex:Qv,uv_vertex:e_,worldpos_vertex:t_,background_vert:n_,background_frag:i_,backgroundCube_vert:s_,backgroundCube_frag:r_,cube_vert:o_,cube_frag:a_,depth_vert:l_,depth_frag:c_,distance_vert:h_,distance_frag:u_,equirect_vert:d_,equirect_frag:f_,linedashed_vert:p_,linedashed_frag:m_,meshbasic_vert:g_,meshbasic_frag:x_,meshlambert_vert:y_,meshlambert_frag:v_,meshmatcap_vert:__,meshmatcap_frag:M_,meshnormal_vert:b_,meshnormal_frag:E_,meshphong_vert:T_,meshphong_frag:S_,meshphysical_vert:w_,meshphysical_frag:A_,meshtoon_vert:R_,meshtoon_frag:C_,points_vert:I_,points_frag:P_,shadow_vert:L_,shadow_frag:D_,sprite_vert:N_,sprite_frag:z_},Ne={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new U},probesMax:{value:new U},probesResolution:{value:new U}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},Ti={basic:{uniforms:Mn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:Mn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Ie(0)},envMapIntensity:{value:1}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:Mn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:Mn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:Mn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new Ie(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:Mn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:Mn([Ne.points,Ne.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:Mn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:Mn([Ne.common,Ne.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:Mn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:Mn([Ne.sprite,Ne.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distance:{uniforms:Mn([Ne.common,Ne.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distance_vert,fragmentShader:xt.distance_frag},shadow:{uniforms:Mn([Ne.lights,Ne.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};Ti.physical={uniforms:Mn([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};var jc={r:0,b:0,g:0},U_=new at,Xm=new lt;Xm.set(-1,0,0,0,1,0,0,0,1);function F_(n,e,t,i,s,r){let o=new Ie(0),l=s===!0?0:1,a,h,u=null,d=0,c=null;function f(E){let T=E.isScene===!0?E.background:null;if(T&&T.isTexture){let _=E.backgroundBlurriness>0;T=e.get(T,_)}return T}function p(E){let T=!1,_=f(E);_===null?x(o,l):_&&_.isColor&&(x(_,1),T=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(E,T){let _=f(T);_&&(_.isCubeTexture||_.mapping===Ta)?(h===void 0&&(h=new B(new ut(1,1,1),new Bt({name:"BackgroundCubeMaterial",uniforms:ir(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,b,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(U_.makeRotationFromEuler(T.backgroundRotation)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Xm),h.material.toneMapped=gt.getTransfer(_.colorSpace)!==wt,(u!==_||d!==_.version||c!==n.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,c=n.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(a===void 0&&(a=new B(new fs(2,2),new Bt({name:"BackgroundMaterial",uniforms:ir(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(a)),a.material.uniforms.t2D.value=_,a.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,a.material.toneMapped=gt.getTransfer(_.colorSpace)!==wt,_.matrixAutoUpdate===!0&&_.updateMatrix(),a.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||c!==n.toneMapping)&&(a.material.needsUpdate=!0,u=_,d=_.version,c=n.toneMapping),a.layers.enableAll(),E.unshift(a,a.geometry,a.material,0,0,null))}function x(E,T){E.getRGB(jc,Vu(n)),t.buffers.color.setClear(jc.r,jc.g,jc.b,T,r)}function g(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0)}return{getClearColor:function(){return o},setClearColor:function(E,T=1){o.set(E),l=T,x(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,x(o,l)},render:p,addToRenderList:y,dispose:g}}function B_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=c(null),r=s,o=!1;function l(N,O,J,ne,X){let Q=!1,Y=d(N,ne,J,O);r!==Y&&(r=Y,h(r.object)),Q=f(N,ne,J,X),Q&&p(N,ne,J,X),X!==null&&e.update(X,n.ELEMENT_ARRAY_BUFFER),(Q||o)&&(o=!1,_(N,O,J,ne),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function a(){return n.createVertexArray()}function h(N){return n.bindVertexArray(N)}function u(N){return n.deleteVertexArray(N)}function d(N,O,J,ne){let X=ne.wireframe===!0,Q=i[O.id];Q===void 0&&(Q={},i[O.id]=Q);let Y=N.isInstancedMesh===!0?N.id:0,ae=Q[Y];ae===void 0&&(ae={},Q[Y]=ae);let ge=ae[J.id];ge===void 0&&(ge={},ae[J.id]=ge);let be=ge[X];return be===void 0&&(be=c(a()),ge[X]=be),be}function c(N){let O=[],J=[],ne=[];for(let X=0;X<t;X++)O[X]=0,J[X]=0,ne[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:J,attributeDivisors:ne,object:N,attributes:{},index:null}}function f(N,O,J,ne){let X=r.attributes,Q=O.attributes,Y=0,ae=J.getAttributes();for(let ge in ae)if(ae[ge].location>=0){let _e=X[ge],re=Q[ge];if(re===void 0&&(ge==="instanceMatrix"&&N.instanceMatrix&&(re=N.instanceMatrix),ge==="instanceColor"&&N.instanceColor&&(re=N.instanceColor)),_e===void 0||_e.attribute!==re||re&&_e.data!==re.data)return!0;Y++}return r.attributesNum!==Y||r.index!==ne}function p(N,O,J,ne){let X={},Q=O.attributes,Y=0,ae=J.getAttributes();for(let ge in ae)if(ae[ge].location>=0){let _e=Q[ge];_e===void 0&&(ge==="instanceMatrix"&&N.instanceMatrix&&(_e=N.instanceMatrix),ge==="instanceColor"&&N.instanceColor&&(_e=N.instanceColor));let re={};re.attribute=_e,_e&&_e.data&&(re.data=_e.data),X[ge]=re,Y++}r.attributes=X,r.attributesNum=Y,r.index=ne}function y(){let N=r.newAttributes;for(let O=0,J=N.length;O<J;O++)N[O]=0}function x(N){g(N,0)}function g(N,O){let J=r.newAttributes,ne=r.enabledAttributes,X=r.attributeDivisors;J[N]=1,ne[N]===0&&(n.enableVertexAttribArray(N),ne[N]=1),X[N]!==O&&(n.vertexAttribDivisor(N,O),X[N]=O)}function E(){let N=r.newAttributes,O=r.enabledAttributes;for(let J=0,ne=O.length;J<ne;J++)O[J]!==N[J]&&(n.disableVertexAttribArray(J),O[J]=0)}function T(N,O,J,ne,X,Q,Y){Y===!0?n.vertexAttribIPointer(N,O,J,X,Q):n.vertexAttribPointer(N,O,J,ne,X,Q)}function _(N,O,J,ne){y();let X=ne.attributes,Q=J.getAttributes(),Y=O.defaultAttributeValues;for(let ae in Q){let ge=Q[ae];if(ge.location>=0){let be=X[ae];if(be===void 0&&(ae==="instanceMatrix"&&N.instanceMatrix&&(be=N.instanceMatrix),ae==="instanceColor"&&N.instanceColor&&(be=N.instanceColor)),be!==void 0){let _e=be.normalized,re=be.itemSize,we=e.get(be);if(we===void 0)continue;let ke=we.buffer,ue=we.type,q=we.bytesPerElement,L=ue===n.INT||ue===n.UNSIGNED_INT||be.gpuType===fc;if(be.isInterleavedBufferAttribute){let k=be.data,ee=k.stride,xe=be.offset;if(k.isInstancedInterleavedBuffer){for(let ye=0;ye<ge.locationSize;ye++)g(ge.location+ye,k.meshPerAttribute);N.isInstancedMesh!==!0&&ne._maxInstanceCount===void 0&&(ne._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let ye=0;ye<ge.locationSize;ye++)x(ge.location+ye);n.bindBuffer(n.ARRAY_BUFFER,ke);for(let ye=0;ye<ge.locationSize;ye++)T(ge.location+ye,re/ge.locationSize,ue,_e,ee*q,(xe+re/ge.locationSize*ye)*q,L)}else{if(be.isInstancedBufferAttribute){for(let k=0;k<ge.locationSize;k++)g(ge.location+k,be.meshPerAttribute);N.isInstancedMesh!==!0&&ne._maxInstanceCount===void 0&&(ne._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let k=0;k<ge.locationSize;k++)x(ge.location+k);n.bindBuffer(n.ARRAY_BUFFER,ke);for(let k=0;k<ge.locationSize;k++)T(ge.location+k,re/ge.locationSize,ue,_e,re*q,re/ge.locationSize*k*q,L)}}else if(Y!==void 0){let _e=Y[ae];if(_e!==void 0)switch(_e.length){case 2:n.vertexAttrib2fv(ge.location,_e);break;case 3:n.vertexAttrib3fv(ge.location,_e);break;case 4:n.vertexAttrib4fv(ge.location,_e);break;default:n.vertexAttrib1fv(ge.location,_e)}}}}E()}function R(){w();for(let N in i){let O=i[N];for(let J in O){let ne=O[J];for(let X in ne){let Q=ne[X];for(let Y in Q)u(Q[Y].object),delete Q[Y];delete ne[X]}}delete i[N]}}function b(N){if(i[N.id]===void 0)return;let O=i[N.id];for(let J in O){let ne=O[J];for(let X in ne){let Q=ne[X];for(let Y in Q)u(Q[Y].object),delete Q[Y];delete ne[X]}}delete i[N.id]}function M(N){for(let O in i){let J=i[O];for(let ne in J){let X=J[ne];if(X[N.id]===void 0)continue;let Q=X[N.id];for(let Y in Q)u(Q[Y].object),delete Q[Y];delete X[N.id]}}}function v(N){for(let O in i){let J=i[O],ne=N.isInstancedMesh===!0?N.id:0,X=J[ne];if(X!==void 0){for(let Q in X){let Y=X[Q];for(let ae in Y)u(Y[ae].object),delete Y[ae];delete X[Q]}delete J[ne],Object.keys(J).length===0&&delete i[O]}}}function w(){D(),o=!0,r!==s&&(r=s,h(r.object))}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:w,resetDefaultState:D,dispose:R,releaseStatesOfGeometry:b,releaseStatesOfObject:v,releaseStatesOfProgram:M,initAttributes:y,enableAttribute:x,disableUnusedAttributes:E}}function O_(n,e,t){let i;function s(a){i=a}function r(a,h){n.drawArrays(i,a,h),t.update(h,i,1)}function o(a,h,u){u!==0&&(n.drawArraysInstanced(i,a,h,u),t.update(h,i,u))}function l(a,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,a,0,h,0,u);let c=0;for(let f=0;f<u;f++)c+=h[f];t.update(c,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function k_(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let M=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(M){return!(M!==kn&&i.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(M){let v=M===_n&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==Cn&&i.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&M!==On&&!v)}function a(M){if(M==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",u=a(h);u!==h&&(Ke("WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let d=t.logarithmicDepthBuffer===!0,c=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&c===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:l,precision:h,logarithmicDepthBuffer:d,reversedDepthBuffer:c,maxTextures:f,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:E,maxVaryings:T,maxFragmentUniforms:_,maxSamples:R,samples:b}}function H_(n){let e=this,t=null,i=0,s=!1,r=!1,o=new di,l=new lt,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(d,c){let f=d.length!==0||c||i!==0||s;return s=c,i=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,c){t=u(d,c,0)},this.setState=function(d,c,f){let p=d.clippingPlanes,y=d.clipIntersection,x=d.clipShadows,g=n.get(d);if(!s||p===null||p.length===0||r&&!x)r?u(null):h();else{let E=r?0:i,T=E*4,_=g.clippingState||null;a.value=_,_=u(p,c,T,f);for(let R=0;R!==T;++R)_[R]=t[R];g.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=E}};function h(){a.value!==t&&(a.value=t,a.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,c,f,p){let y=d!==null?d.length:0,x=null;if(y!==0){if(x=a.value,p!==!0||x===null){let g=f+y*4,E=c.matrixWorldInverse;l.getNormalMatrix(E),(x===null||x.length<g)&&(x=new Float32Array(g));for(let T=0,_=f;T!==y;++T,_+=4)o.copy(d[T]).applyMatrix4(E,l),o.normal.toArray(x,_),x[_+3]=o.constant}a.value=x,a.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,x}}var Ms=4,bm=[.125,.215,.35,.446,.526,.582],sr=20,G_=256,La=new bi,Em=new Ie,ju=null,Qu=0,ed=0,td=!1,V_=new U,eh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:l=V_}=r;ju=this._renderer.getRenderTarget(),Qu=this._renderer.getActiveCubeFace(),ed=this._renderer.getActiveMipmapLevel(),td=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,s,a,l),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(ju,Qu,ed),this._renderer.xr.enabled=td,e.scissorTest=!1,to(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===xs||e.mapping===tr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ju=this._renderer.getRenderTarget(),Qu=this._renderer.getActiveCubeFace(),ed=this._renderer.getActiveMipmapLevel(),td=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Qt,minFilter:Qt,generateMipmaps:!1,type:_n,format:kn,colorSpace:Tn,depthBuffer:!1},s=Tm(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Tm(e,t,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=W_(r)),this._blurMaterial=q_(r,e,t),this._ggxMaterial=X_(r,e,t)}return s}_compileMaterial(e){let t=new B(new bt,e);this._renderer.compile(t,La)}_sceneToCubeUV(e,t,i,s,r){let a=new sn(90,1,t,i),h=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,c=d.autoClear,f=d.toneMapping;d.getClearColor(Em),d.toneMapping=ii,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new B(new ut,new Je({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1})));let y=this._backgroundBox,x=y.material,g=!1,E=e.background;E?E.isColor&&(x.color.copy(E),e.background=null,g=!0):(x.color.copy(Em),g=!0);for(let T=0;T<6;T++){let _=T%3;_===0?(a.up.set(0,h[T],0),a.position.set(r.x,r.y,r.z),a.lookAt(r.x+u[T],r.y,r.z)):_===1?(a.up.set(0,0,h[T]),a.position.set(r.x,r.y,r.z),a.lookAt(r.x,r.y+u[T],r.z)):(a.up.set(0,h[T],0),a.position.set(r.x,r.y,r.z),a.lookAt(r.x,r.y,r.z+u[T]));let R=this._cubeSize;to(s,_*R,T>2?R:0,R,R),d.setRenderTarget(s),g&&d.render(y,a),d.render(e,a)}d.toneMapping=f,d.autoClear=c,e.background=E}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===xs||e.mapping===tr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=wm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sm());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let l=r.uniforms;l.envMap.value=e;let a=this._cubeSize;to(t,0,0,3*a,2*a),i.setRenderTarget(t),i.render(o,La)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=i}_applyGGXFilter(e,t,i){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,l=this._lodMeshes[i];l.material=o;let a=o.uniforms,h=i/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),d=Math.sqrt(h*h-u*u),c=0+h*1.25,f=d*c,{_lodMax:p}=this,y=this._sizeLods[i],x=3*y*(i>p-Ms?i-p+Ms:0),g=4*(this._cubeSize-y);a.envMap.value=e.texture,a.roughness.value=f,a.mipInt.value=p-t,to(r,x,g,3*y,2*y),s.setRenderTarget(r),s.render(l,La),a.envMap.value=r.texture,a.roughness.value=0,a.mipInt.value=p-i,to(e,x,g,3*y,2*y),s.setRenderTarget(e),s.render(l,La)}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,l){let a=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&rt("blur direction must be either latitudinal or longitudinal!");let u=3,d=this._lodMeshes[s];d.material=h;let c=h.uniforms,f=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*sr-1),y=r/p,x=isFinite(r)?1+Math.floor(u*y):sr;x>sr&&Ke(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${sr}`);let g=[],E=0;for(let M=0;M<sr;++M){let v=M/y,w=Math.exp(-v*v/2);g.push(w),M===0?E+=w:M<x&&(E+=2*w)}for(let M=0;M<g.length;M++)g[M]=g[M]/E;c.envMap.value=e.texture,c.samples.value=x,c.weights.value=g,c.latitudinal.value=o==="latitudinal",l&&(c.poleAxis.value=l);let{_lodMax:T}=this;c.dTheta.value=p,c.mipInt.value=T-i;let _=this._sizeLods[s],R=3*_*(s>T-Ms?s-T+Ms:0),b=4*(this._cubeSize-_);to(t,R,b,3*_,2*_),a.setRenderTarget(t),a.render(d,La)}};function W_(n){let e=[],t=[],i=[],s=n,r=n-Ms+1+bm.length;for(let o=0;o<r;o++){let l=Math.pow(2,s);e.push(l);let a=1/l;o>n-Ms?a=bm[o-n+Ms-1]:o===0&&(a=0),t.push(a);let h=1/(l-2),u=-h,d=1+h,c=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,p=6,y=3,x=2,g=1,E=new Float32Array(y*p*f),T=new Float32Array(x*p*f),_=new Float32Array(g*p*f);for(let b=0;b<f;b++){let M=b%3*2/3-1,v=b>2?0:-1,w=[M,v,0,M+2/3,v,0,M+2/3,v+1,0,M,v,0,M+2/3,v+1,0,M,v+1,0];E.set(w,y*p*b),T.set(c,x*p*b);let D=[b,b,b,b,b,b];_.set(D,g*p*b)}let R=new bt;R.setAttribute("position",new Wt(E,y)),R.setAttribute("uv",new Wt(T,x)),R.setAttribute("faceIndex",new Wt(_,g)),i.push(new B(R,null)),s>Ms&&s--}return{lodMeshes:i,sizeLods:e,sigmas:t}}function Tm(n,e,t){let i=new an(n,e,t);return i.texture.mapping=Ta,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function to(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function X_(n,e,t){return new Bt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:G_,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:ih(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function q_(n,e,t){let i=new Float32Array(sr),s=new U(0,1,0);return new Bt({name:"SphericalGaussianBlur",defines:{n:sr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ih(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function Sm(){return new Bt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ih(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function wm(){return new Bt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ih(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function ih(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}var th=class extends an{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Jo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new ut(5,5,5),r=new Bt({name:"CubemapFromEquirect",uniforms:ir(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:un,blending:Zn});r.uniforms.tEquirect.value=t;let o=new B(s,r),l=t.minFilter;return t.minFilter===si&&(t.minFilter=Qt),new oc(1,10,this).update(e,o),t.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}};function Y_(n){let e=new WeakMap,t=new WeakMap,i=null;function s(c,f=!1){return c==null?null:f?o(c):r(c)}function r(c){if(c&&c.isTexture){let f=c.mapping;if(f===hc||f===uc)if(e.has(c)){let p=e.get(c).texture;return l(p,c.mapping)}else{let p=c.image;if(p&&p.height>0){let y=new th(p.height);return y.fromEquirectangularTexture(n,c),e.set(c,y),c.addEventListener("dispose",h),l(y.texture,c.mapping)}else return null}}return c}function o(c){if(c&&c.isTexture){let f=c.mapping,p=f===hc||f===uc,y=f===xs||f===tr;if(p||y){let x=t.get(c),g=x!==void 0?x.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==g)return i===null&&(i=new eh(n)),x=p?i.fromEquirectangular(c,x):i.fromCubemap(c,x),x.texture.pmremVersion=c.pmremVersion,t.set(c,x),x.texture;if(x!==void 0)return x.texture;{let E=c.image;return p&&E&&E.height>0||y&&E&&a(E)?(i===null&&(i=new eh(n)),x=p?i.fromEquirectangular(c):i.fromCubemap(c),x.texture.pmremVersion=c.pmremVersion,t.set(c,x),c.addEventListener("dispose",u),x.texture):null}}}return c}function l(c,f){return f===hc?c.mapping=xs:f===uc&&(c.mapping=tr),c}function a(c){let f=0,p=6;for(let y=0;y<p;y++)c[y]!==void 0&&f++;return f===p}function h(c){let f=c.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(c){let f=c.target;f.removeEventListener("dispose",u);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function Z_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&zs("WebGLRenderer: "+i+" extension not supported."),s}}}function K_(n,e,t,i){let s={},r=new WeakMap;function o(d){let c=d.target;c.index!==null&&e.remove(c.index);for(let p in c.attributes)e.remove(c.attributes[p]);c.removeEventListener("dispose",o),delete s[c.id];let f=r.get(c);f&&(e.remove(f),r.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function l(d,c){return s[c.id]===!0||(c.addEventListener("dispose",o),s[c.id]=!0,t.memory.geometries++),c}function a(d){let c=d.attributes;for(let f in c)e.update(c[f],n.ARRAY_BUFFER)}function h(d){let c=[],f=d.index,p=d.attributes.position,y=0;if(p===void 0)return;if(f!==null){let E=f.array;y=f.version;for(let T=0,_=E.length;T<_;T+=3){let R=E[T+0],b=E[T+1],M=E[T+2];c.push(R,b,b,M,M,R)}}else{let E=p.array;y=p.version;for(let T=0,_=E.length/3-1;T<_;T+=3){let R=T+0,b=T+1,M=T+2;c.push(R,b,b,M,M,R)}}let x=new(p.count>=65535?Xo:Wo)(c,1);x.version=y;let g=r.get(d);g&&e.remove(g),r.set(d,x)}function u(d){let c=r.get(d);if(c){let f=d.index;f!==null&&c.version<f.version&&h(d)}else h(d);return r.get(d)}return{get:l,update:a,getWireframeAttribute:u}}function J_(n,e,t){let i;function s(d){i=d}let r,o;function l(d){r=d.type,o=d.bytesPerElement}function a(d,c){n.drawElements(i,c,r,d*o),t.update(c,i,1)}function h(d,c,f){f!==0&&(n.drawElementsInstanced(i,c,r,d*o,f),t.update(c,i,f))}function u(d,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,c,0,r,d,0,f);let y=0;for(let x=0;x<f;x++)y+=c[x];t.update(y,i,1)}this.setMode=s,this.setIndex=l,this.render=a,this.renderInstances=h,this.renderMultiDraw=u}function $_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,l){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=l*(r/3);break;case n.LINES:t.lines+=l*(r/2);break;case n.LINE_STRIP:t.lines+=l*(r-1);break;case n.LINE_LOOP:t.lines+=l*r;break;case n.POINTS:t.points+=l*r;break;default:rt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function j_(n,e,t){let i=new WeakMap,s=new At;function r(o,l,a){let h=o.morphTargetInfluences,u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,d=u!==void 0?u.length:0,c=i.get(l);if(c===void 0||c.count!==d){let w=function(){M.dispose(),i.delete(l),l.removeEventListener("dispose",w)};c!==void 0&&c.texture.dispose();let f=l.morphAttributes.position!==void 0,p=l.morphAttributes.normal!==void 0,y=l.morphAttributes.color!==void 0,x=l.morphAttributes.position||[],g=l.morphAttributes.normal||[],E=l.morphAttributes.color||[],T=0;f===!0&&(T=1),p===!0&&(T=2),y===!0&&(T=3);let _=l.attributes.position.count*T,R=1;_>e.maxTextureSize&&(R=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let b=new Float32Array(_*R*4*d),M=new ko(b,_,R,d);M.type=On,M.needsUpdate=!0;let v=T*4;for(let D=0;D<d;D++){let N=x[D],O=g[D],J=E[D],ne=_*R*4*D;for(let X=0;X<N.count;X++){let Q=X*v;f===!0&&(s.fromBufferAttribute(N,X),b[ne+Q+0]=s.x,b[ne+Q+1]=s.y,b[ne+Q+2]=s.z,b[ne+Q+3]=0),p===!0&&(s.fromBufferAttribute(O,X),b[ne+Q+4]=s.x,b[ne+Q+5]=s.y,b[ne+Q+6]=s.z,b[ne+Q+7]=0),y===!0&&(s.fromBufferAttribute(J,X),b[ne+Q+8]=s.x,b[ne+Q+9]=s.y,b[ne+Q+10]=s.z,b[ne+Q+11]=J.itemSize===4?s.w:1)}}c={count:d,texture:M,size:new pe(_,R)},i.set(l,c),l.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let y=0;y<h.length;y++)f+=h[y];let p=l.morphTargetsRelative?1:1-f;a.getUniforms().setValue(n,"morphTargetBaseInfluence",p),a.getUniforms().setValue(n,"morphTargetInfluences",h)}a.getUniforms().setValue(n,"morphTargetsTexture",c.texture,t),a.getUniforms().setValue(n,"morphTargetsTextureSize",c.size)}return{update:r}}function Q_(n,e,t,i,s){let r=new WeakMap;function o(h){let u=s.render.frame,d=h.geometry,c=e.get(h,d);if(r.get(c)!==u&&(e.update(c),r.set(c,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",a)===!1&&h.addEventListener("dispose",a),r.get(h)!==u&&(t.update(h.instanceMatrix,n.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,n.ARRAY_BUFFER),r.set(h,u))),h.isSkinnedMesh){let f=h.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return c}function l(){r=new WeakMap}function a(h){let u=h.target;u.removeEventListener("dispose",a),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:l}}var eM={[ya]:"LINEAR_TONE_MAPPING",[va]:"REINHARD_TONE_MAPPING",[_a]:"CINEON_TONE_MAPPING",[er]:"ACES_FILMIC_TONE_MAPPING",[ba]:"AGX_TONE_MAPPING",[Ea]:"NEUTRAL_TONE_MAPPING",[Ma]:"CUSTOM_TONE_MAPPING"};function tM(n,e,t,i,s,r){let o=new an(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,depthTexture:s?new Bi(e,t):void 0}),l=new an(e,t,{type:_n,depthBuffer:!1,stencilBuffer:!1}),a=new bt;a.setAttribute("position",new st([-1,3,0,-1,-1,0,3,-1,0],3)),a.setAttribute("uv",new st([0,2,0,0,2,0],2));let h=new Yr({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new B(a,h),d=new bi(-1,1,1,-1,0,1),c=null,f=null,p=!1,y,x=null,g=[],E=!1;this.setSize=function(T,_){o.setSize(T,_),l.setSize(T,_);for(let R=0;R<g.length;R++){let b=g[R];b.setSize&&b.setSize(T,_)}},this.setEffects=function(T){g=T,E=g.length>0&&g[0].isRenderPass===!0;let _=o.width,R=o.height;for(let b=0;b<g.length;b++){let M=g[b];M.setSize&&M.setSize(_,R)}},this.begin=function(T,_){if(p||T.toneMapping===ii&&g.length===0)return!1;if(x=_,_!==null){let R=_.width,b=_.height;(o.width!==R||o.height!==b)&&this.setSize(R,b)}return E===!1&&T.setRenderTarget(o),y=T.toneMapping,T.toneMapping=ii,!0},this.hasRenderPass=function(){return E},this.end=function(T,_){T.toneMapping=y,p=!0;let R=o,b=l;for(let M=0;M<g.length;M++){let v=g[M];if(v.enabled!==!1&&(v.render(T,b,R,_),v.needsSwap!==!1)){let w=R;R=b,b=w}}if(c!==T.outputColorSpace||f!==T.toneMapping){c=T.outputColorSpace,f=T.toneMapping,h.defines={},gt.getTransfer(c)===wt&&(h.defines.SRGB_TRANSFER="");let M=eM[f];M&&(h.defines[M]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=R.texture,T.setRenderTarget(x),T.render(u,d),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.depthTexture&&o.depthTexture.dispose(),o.dispose(),l.dispose(),a.dispose(),h.dispose()}}var qm=new on,sd=new Bi(1,1),Ym=new ko,Zm=new Gl,Km=new Jo,Am=[],Rm=[],Cm=new Float32Array(16),Im=new Float32Array(9),Pm=new Float32Array(4);function io(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Am[s];if(r===void 0&&(r=new Float32Array(s),Am[s]=r),e!==0){i.toArray(r,0);for(let o=1,l=0;o!==e;++o)l+=t,n[o].toArray(r,l)}return r}function ln(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function cn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function sh(n,e){let t=Rm[e];t===void 0&&(t=new Int32Array(e),Rm[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function nM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function iM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;n.uniform2fv(this.addr,e),cn(t,e)}}function sM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ln(t,e))return;n.uniform3fv(this.addr,e),cn(t,e)}}function rM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;n.uniform4fv(this.addr,e),cn(t,e)}}function oM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ln(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,i))return;Pm.set(i),n.uniformMatrix2fv(this.addr,!1,Pm),cn(t,i)}}function aM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ln(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,i))return;Im.set(i),n.uniformMatrix3fv(this.addr,!1,Im),cn(t,i)}}function lM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ln(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,i))return;Cm.set(i),n.uniformMatrix4fv(this.addr,!1,Cm),cn(t,i)}}function cM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function hM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;n.uniform2iv(this.addr,e),cn(t,e)}}function uM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;n.uniform3iv(this.addr,e),cn(t,e)}}function dM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;n.uniform4iv(this.addr,e),cn(t,e)}}function fM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function pM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;n.uniform2uiv(this.addr,e),cn(t,e)}}function mM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;n.uniform3uiv(this.addr,e),cn(t,e)}}function gM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;n.uniform4uiv(this.addr,e),cn(t,e)}}function xM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(sd.compareFunction=t.isReversedDepthBuffer()?$c:Jc,r=sd):r=qm,t.setTexture2D(e||r,s)}function yM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Zm,s)}function vM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Km,s)}function _M(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Ym,s)}function MM(n){switch(n){case 5126:return nM;case 35664:return iM;case 35665:return sM;case 35666:return rM;case 35674:return oM;case 35675:return aM;case 35676:return lM;case 5124:case 35670:return cM;case 35667:case 35671:return hM;case 35668:case 35672:return uM;case 35669:case 35673:return dM;case 5125:return fM;case 36294:return pM;case 36295:return mM;case 36296:return gM;case 35678:case 36198:case 36298:case 36306:case 35682:return xM;case 35679:case 36299:case 36307:return yM;case 35680:case 36300:case 36308:case 36293:return vM;case 36289:case 36303:case 36311:case 36292:return _M}}function bM(n,e){n.uniform1fv(this.addr,e)}function EM(n,e){let t=io(e,this.size,2);n.uniform2fv(this.addr,t)}function TM(n,e){let t=io(e,this.size,3);n.uniform3fv(this.addr,t)}function SM(n,e){let t=io(e,this.size,4);n.uniform4fv(this.addr,t)}function wM(n,e){let t=io(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function AM(n,e){let t=io(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function RM(n,e){let t=io(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function CM(n,e){n.uniform1iv(this.addr,e)}function IM(n,e){n.uniform2iv(this.addr,e)}function PM(n,e){n.uniform3iv(this.addr,e)}function LM(n,e){n.uniform4iv(this.addr,e)}function DM(n,e){n.uniform1uiv(this.addr,e)}function NM(n,e){n.uniform2uiv(this.addr,e)}function zM(n,e){n.uniform3uiv(this.addr,e)}function UM(n,e){n.uniform4uiv(this.addr,e)}function FM(n,e,t){let i=this.cache,s=e.length,r=sh(t,s);ln(i,r)||(n.uniform1iv(this.addr,r),cn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=sd:o=qm;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||o,r[l])}function BM(n,e,t){let i=this.cache,s=e.length,r=sh(t,s);ln(i,r)||(n.uniform1iv(this.addr,r),cn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Zm,r[o])}function OM(n,e,t){let i=this.cache,s=e.length,r=sh(t,s);ln(i,r)||(n.uniform1iv(this.addr,r),cn(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Km,r[o])}function kM(n,e,t){let i=this.cache,s=e.length,r=sh(t,s);ln(i,r)||(n.uniform1iv(this.addr,r),cn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Ym,r[o])}function HM(n){switch(n){case 5126:return bM;case 35664:return EM;case 35665:return TM;case 35666:return SM;case 35674:return wM;case 35675:return AM;case 35676:return RM;case 5124:case 35670:return CM;case 35667:case 35671:return IM;case 35668:case 35672:return PM;case 35669:case 35673:return LM;case 5125:return DM;case 36294:return NM;case 36295:return zM;case 36296:return UM;case 35678:case 36198:case 36298:case 36306:case 35682:return FM;case 35679:case 36299:case 36307:return BM;case 35680:case 36300:case 36308:case 36293:return OM;case 36289:case 36303:case 36311:case 36292:return kM}}var rd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=MM(t.type)}},od=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=HM(t.type)}},ad=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(e,t[l.id],i)}}},nd=/(\w+)(\])?(\[|\.)?/g;function Lm(n,e){n.seq.push(e),n.map[e.id]=e}function GM(n,e,t){let i=n.name,s=i.length;for(nd.lastIndex=0;;){let r=nd.exec(i),o=nd.lastIndex,l=r[1],a=r[2]==="]",h=r[3];if(a&&(l=l|0),h===void 0||h==="["&&o+2===s){Lm(t,h===void 0?new rd(l,n,e):new od(l,n,e));break}else{let d=t.map[l];d===void 0&&(d=new ad(l),Lm(t,d)),t=d}}}var no=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let l=e.getActiveUniform(t,o),a=e.getUniformLocation(t,l.name);GM(l,a,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let l=t[r],a=i[l.id];a.needsUpdate!==!1&&l.setValue(e,a.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Dm(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var VM=37297,WM=0;function XM(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let l=o+1;i.push(`${l===e?">":" "} ${l}: ${t[o]}`)}return i.join(`
`)}var Nm=new lt;function qM(n){gt._getMatrix(Nm,gt.workingColorSpace,n);let e=`mat3( ${Nm.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(n)){case Bo:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function zm(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+XM(n.getShaderSource(e),l)}else return r}function YM(n,e){let t=qM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var ZM={[ya]:"Linear",[va]:"Reinhard",[_a]:"Cineon",[er]:"ACESFilmic",[ba]:"AgX",[Ea]:"Neutral",[Ma]:"Custom"};function KM(n,e){let t=ZM[e];return t===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Qc=new U;function JM(){gt.getLuminanceCoefficients(Qc);let n=Qc.x.toFixed(4),e=Qc.y.toFixed(4),t=Qc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $M(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Na).join(`
`)}function jM(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function QM(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,l=1;r.type===n.FLOAT_MAT2&&(l=2),r.type===n.FLOAT_MAT3&&(l=3),r.type===n.FLOAT_MAT4&&(l=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:l}}return t}function Na(n){return n!==""}function Um(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Fm(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var e1=/^[ \t]*#include +<([\w\d./]+)>/gm;function ld(n){return n.replace(e1,n1)}var t1=new Map;function n1(n,e){let t=xt[e];if(t===void 0){let i=t1.get(e);if(i!==void 0)t=xt[i],Ke('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return ld(t)}var i1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bm(n){return n.replace(i1,s1)}function s1(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Om(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var r1={[Qs]:"SHADOWMAP_TYPE_PCF",[Kr]:"SHADOWMAP_TYPE_VSM"};function o1(n){return r1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var a1={[xs]:"ENVMAP_TYPE_CUBE",[tr]:"ENVMAP_TYPE_CUBE",[Ta]:"ENVMAP_TYPE_CUBE_UV"};function l1(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":a1[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var c1={[tr]:"ENVMAP_MODE_REFRACTION"};function h1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":c1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var u1={[cc]:"ENVMAP_BLENDING_MULTIPLY",[Qp]:"ENVMAP_BLENDING_MIX",[em]:"ENVMAP_BLENDING_ADD"};function d1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":u1[n.combine]||"ENVMAP_BLENDING_NONE"}function f1(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function p1(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,l=t.fragmentShader,a=o1(t),h=l1(t),u=h1(t),d=d1(t),c=f1(t),f=$M(t),p=jM(r),y=s.createProgram(),x,g,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Na).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Na).join(`
`),g.length>0&&(g+=`
`)):(x=[Om(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Na).join(`
`),g=[Om(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",c?"#define CUBEUV_TEXEL_WIDTH "+c.texelWidth:"",c?"#define CUBEUV_TEXEL_HEIGHT "+c.texelHeight:"",c?"#define CUBEUV_MAX_MIP "+c.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ii?"#define TONE_MAPPING":"",t.toneMapping!==ii?xt.tonemapping_pars_fragment:"",t.toneMapping!==ii?KM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,YM("linearToOutputTexel",t.outputColorSpace),JM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Na).join(`
`)),o=ld(o),o=Um(o,t),o=Fm(o,t),l=ld(l),l=Um(l,t),l=Fm(l,t),o=Bm(o),l=Bm(l),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===ku?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ku?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let T=E+x+o,_=E+g+l,R=Dm(s,s.VERTEX_SHADER,T),b=Dm(s,s.FRAGMENT_SHADER,_);s.attachShader(y,R),s.attachShader(y,b),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function M(N){if(n.debug.checkShaderErrors){let O=s.getProgramInfoLog(y)||"",J=s.getShaderInfoLog(R)||"",ne=s.getShaderInfoLog(b)||"",X=O.trim(),Q=J.trim(),Y=ne.trim(),ae=!0,ge=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(ae=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,y,R,b);else{let be=zm(s,R,"vertex"),_e=zm(s,b,"fragment");rt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+X+`
`+be+`
`+_e)}else X!==""?Ke("WebGLProgram: Program Info Log:",X):(Q===""||Y==="")&&(ge=!1);ge&&(N.diagnostics={runnable:ae,programLog:X,vertexShader:{log:Q,prefix:x},fragmentShader:{log:Y,prefix:g}})}s.deleteShader(R),s.deleteShader(b),v=new no(s,y),w=QM(s,y)}let v;this.getUniforms=function(){return v===void 0&&M(this),v};let w;this.getAttributes=function(){return w===void 0&&M(this),w};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(y,VM)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=WM++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=R,this.fragmentShader=b,this}var m1=0,cd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new hd(e),t.set(e,i)),i}},hd=class{constructor(e){this.id=m1++,this.code=e,this.usedTimes=0}};function g1(n){return n===vs||n===Ca||n===Ia}function x1(n,e,t,i,s,r){let o=new Ho,l=new cd,a=new Set,h=[],u=new Map,d=i.logarithmicDepthBuffer,c=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return a.add(v),v===0?"uv":`uv${v}`}function y(v,w,D,N,O,J){let ne=N.fog,X=O.geometry,Q=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?N.environment:null,Y=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,ae=e.get(v.envMap||Q,Y),ge=ae&&ae.mapping===Ta?ae.image.height:null,be=f[v.type];v.precision!==null&&(c=i.getMaxPrecision(v.precision),c!==v.precision&&Ke("WebGLProgram.getParameters:",v.precision,"not supported, using",c,"instead."));let _e=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,re=_e!==void 0?_e.length:0,we=0;X.morphAttributes.position!==void 0&&(we=1),X.morphAttributes.normal!==void 0&&(we=2),X.morphAttributes.color!==void 0&&(we=3);let ke,ue,q,L;if(be){let Ye=Ti[be];ke=Ye.vertexShader,ue=Ye.fragmentShader}else{ke=v.vertexShader,ue=v.fragmentShader;let Ye=l.getVertexShaderStage(v),Kt=l.getFragmentShaderStage(v);l.update(v,Ye,Kt),q=Ye.id,L=Kt.id}let k=n.getRenderTarget(),ee=n.state.buffers.depth.getReversed(),xe=O.isInstancedMesh===!0,ye=O.isBatchedMesh===!0,Ge=!!v.map,ze=!!v.matcap,he=!!ae,me=!!v.aoMap,le=!!v.lightMap,j=!!v.bumpMap&&v.wireframe===!1,de=!!v.normalMap,Ue=!!v.displacementMap,Re=!!v.emissiveMap,Ce=!!v.metalnessMap,P=!!v.roughnessMap,S=v.anisotropy>0,V=v.clearcoat>0,te=v.dispersion>0,C=v.iridescence>0,m=v.sheen>0,A=v.transmission>0,z=S&&!!v.anisotropyMap,F=V&&!!v.clearcoatMap,G=V&&!!v.clearcoatNormalMap,ce=V&&!!v.clearcoatRoughnessMap,Z=C&&!!v.iridescenceMap,se=C&&!!v.iridescenceThicknessMap,Me=m&&!!v.sheenColorMap,Te=m&&!!v.sheenRoughnessMap,Ee=!!v.specularMap,Ae=!!v.specularColorMap,Xe=!!v.specularIntensityMap,$e=A&&!!v.transmissionMap,dt=A&&!!v.thicknessMap,H=!!v.gradientMap,Pe=!!v.alphaMap,fe=v.alphaTest>0,De=!!v.alphaHash,Oe=!!v.extensions,ve=ii;v.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(ve=n.toneMapping);let je={shaderID:be,shaderType:v.type,shaderName:v.name,vertexShader:ke,fragmentShader:ue,defines:v.defines,customVertexShaderID:q,customFragmentShaderID:L,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:c,batching:ye,batchingColor:ye&&O._colorsTexture!==null,instancing:xe,instancingColor:xe&&O.instanceColor!==null,instancingMorph:xe&&O.morphTexture!==null,outputColorSpace:k===null?n.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:gt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ge,matcap:ze,envMap:he,envMapMode:he&&ae.mapping,envMapCubeUVHeight:ge,aoMap:me,lightMap:le,bumpMap:j,normalMap:de,displacementMap:Ue,emissiveMap:Re,normalMapObjectSpace:de&&v.normalMapType===sm,normalMapTangentSpace:de&&v.normalMapType===eo,packedNormalMap:de&&v.normalMapType===eo&&g1(v.normalMap.format),metalnessMap:Ce,roughnessMap:P,anisotropy:S,anisotropyMap:z,clearcoat:V,clearcoatMap:F,clearcoatNormalMap:G,clearcoatRoughnessMap:ce,dispersion:te,iridescence:C,iridescenceMap:Z,iridescenceThicknessMap:se,sheen:m,sheenColorMap:Me,sheenRoughnessMap:Te,specularMap:Ee,specularColorMap:Ae,specularIntensityMap:Xe,transmission:A,transmissionMap:$e,thicknessMap:dt,gradientMap:H,opaque:v.transparent===!1&&v.blending===Us&&v.alphaToCoverage===!1,alphaMap:Pe,alphaTest:fe,alphaHash:De,combine:v.combine,mapUv:Ge&&p(v.map.channel),aoMapUv:me&&p(v.aoMap.channel),lightMapUv:le&&p(v.lightMap.channel),bumpMapUv:j&&p(v.bumpMap.channel),normalMapUv:de&&p(v.normalMap.channel),displacementMapUv:Ue&&p(v.displacementMap.channel),emissiveMapUv:Re&&p(v.emissiveMap.channel),metalnessMapUv:Ce&&p(v.metalnessMap.channel),roughnessMapUv:P&&p(v.roughnessMap.channel),anisotropyMapUv:z&&p(v.anisotropyMap.channel),clearcoatMapUv:F&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:G&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ce&&p(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Z&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:se&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:Te&&p(v.sheenRoughnessMap.channel),specularMapUv:Ee&&p(v.specularMap.channel),specularColorMapUv:Ae&&p(v.specularColorMap.channel),specularIntensityMapUv:Xe&&p(v.specularIntensityMap.channel),transmissionMapUv:$e&&p(v.transmissionMap.channel),thicknessMapUv:dt&&p(v.thicknessMap.channel),alphaMapUv:Pe&&p(v.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(de||S),vertexNormals:!!X.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!X.attributes.uv&&(Ge||Pe),fog:!!ne,useFog:v.fog===!0,fogExp2:!!ne&&ne.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||X.attributes.normal===void 0&&de===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:X.attributes.position!==void 0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:we,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:J.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:ve,decodeVideoTexture:Ge&&v.map.isVideoTexture===!0&&gt.getTransfer(v.map.colorSpace)===wt,decodeVideoTextureEmissive:Re&&v.emissiveMap.isVideoTexture===!0&&gt.getTransfer(v.emissiveMap.colorSpace)===wt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ht,flipSided:v.side===un,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Oe&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&v.extensions.multiDraw===!0||ye)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return je.vertexUv1s=a.has(1),je.vertexUv2s=a.has(2),je.vertexUv3s=a.has(3),a.clear(),je}function x(v){let w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(let D in v.defines)w.push(D),w.push(v.defines[D]);return v.isRawShaderMaterial===!1&&(g(w,v),E(w,v),w.push(n.outputColorSpace)),w.push(v.customProgramCacheKey),w.join()}function g(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapCubeUVHeight),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.morphAttributeCount),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbes),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function E(v,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function T(v){let w=f[v.type],D;if(w){let N=Ti[w];D=oi.clone(N.uniforms)}else D=v.uniforms;return D}function _(v,w){let D=u.get(w);return D!==void 0?++D.usedTimes:(D=new p1(n,w,v,s),h.push(D),u.set(w,D)),D}function R(v){if(--v.usedTimes===0){let w=h.indexOf(v);h[w]=h[h.length-1],h.pop(),u.delete(v.cacheKey),v.destroy()}}function b(v){l.remove(v)}function M(){l.dispose()}return{getParameters:y,getProgramCacheKey:x,getUniforms:T,acquireProgram:_,releaseProgram:R,releaseShaderCache:b,programs:h,dispose:M}}function y1(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let l=n.get(o);return l===void 0&&(l={},n.set(o,l)),l}function i(o){n.delete(o)}function s(o,l,a){n.get(o)[l]=a}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function v1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function km(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Hm(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(c){let f=0;return c.isInstancedMesh&&(f+=2),c.isSkinnedMesh&&(f+=1),f}function l(c,f,p,y,x,g){let E=n[e];return E===void 0?(E={id:c.id,object:c,geometry:f,material:p,materialVariant:o(c),groupOrder:y,renderOrder:c.renderOrder,z:x,group:g},n[e]=E):(E.id=c.id,E.object=c,E.geometry=f,E.material=p,E.materialVariant=o(c),E.groupOrder=y,E.renderOrder=c.renderOrder,E.z=x,E.group=g),e++,E}function a(c,f,p,y,x,g){let E=l(c,f,p,y,x,g);p.transmission>0?i.push(E):p.transparent===!0?s.push(E):t.push(E)}function h(c,f,p,y,x,g){let E=l(c,f,p,y,x,g);p.transmission>0?i.unshift(E):p.transparent===!0?s.unshift(E):t.unshift(E)}function u(c,f,p){t.length>1&&t.sort(c||v1),i.length>1&&i.sort(f||km),s.length>1&&s.sort(f||km),p&&(t.reverse(),i.reverse(),s.reverse())}function d(){for(let c=e,f=n.length;c<f;c++){let p=n[c];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:h,finish:d,sort:u}}function _1(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Hm,n.set(i,[o])):s>=r.length?(o=new Hm,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function M1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new Ie};break;case"SpotLight":t={position:new U,direction:new U,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new U,halfWidth:new U,halfHeight:new U};break}return n[e.id]=t,t}}}function b1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var E1=0;function T1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function S1(n){let e=new M1,t=b1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new U);let s=new U,r=new at,o=new at;function l(h){let u=0,d=0,c=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let f=0,p=0,y=0,x=0,g=0,E=0,T=0,_=0,R=0,b=0,M=0;h.sort(T1);for(let w=0,D=h.length;w<D;w++){let N=h[w],O=N.color,J=N.intensity,ne=N.distance,X=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===vs?X=N.shadow.map.texture:X=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=O.r*J,d+=O.g*J,c+=O.b*J;else if(N.isLightProbe){for(let Q=0;Q<9;Q++)i.probe[Q].addScaledVector(N.sh.coefficients[Q],J);M++}else if(N.isDirectionalLight){let Q=e.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let Y=N.shadow,ae=t.get(N);ae.shadowIntensity=Y.intensity,ae.shadowBias=Y.bias,ae.shadowNormalBias=Y.normalBias,ae.shadowRadius=Y.radius,ae.shadowMapSize=Y.mapSize,i.directionalShadow[f]=ae,i.directionalShadowMap[f]=X,i.directionalShadowMatrix[f]=N.shadow.matrix,E++}i.directional[f]=Q,f++}else if(N.isSpotLight){let Q=e.get(N);Q.position.setFromMatrixPosition(N.matrixWorld),Q.color.copy(O).multiplyScalar(J),Q.distance=ne,Q.coneCos=Math.cos(N.angle),Q.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),Q.decay=N.decay,i.spot[y]=Q;let Y=N.shadow;if(N.map&&(i.spotLightMap[R]=N.map,R++,Y.updateMatrices(N),N.castShadow&&b++),i.spotLightMatrix[y]=Y.matrix,N.castShadow){let ae=t.get(N);ae.shadowIntensity=Y.intensity,ae.shadowBias=Y.bias,ae.shadowNormalBias=Y.normalBias,ae.shadowRadius=Y.radius,ae.shadowMapSize=Y.mapSize,i.spotShadow[y]=ae,i.spotShadowMap[y]=X,_++}y++}else if(N.isRectAreaLight){let Q=e.get(N);Q.color.copy(O).multiplyScalar(J),Q.halfWidth.set(N.width*.5,0,0),Q.halfHeight.set(0,N.height*.5,0),i.rectArea[x]=Q,x++}else if(N.isPointLight){let Q=e.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),Q.distance=N.distance,Q.decay=N.decay,N.castShadow){let Y=N.shadow,ae=t.get(N);ae.shadowIntensity=Y.intensity,ae.shadowBias=Y.bias,ae.shadowNormalBias=Y.normalBias,ae.shadowRadius=Y.radius,ae.shadowMapSize=Y.mapSize,ae.shadowCameraNear=Y.camera.near,ae.shadowCameraFar=Y.camera.far,i.pointShadow[p]=ae,i.pointShadowMap[p]=X,i.pointShadowMatrix[p]=N.shadow.matrix,T++}i.point[p]=Q,p++}else if(N.isHemisphereLight){let Q=e.get(N);Q.skyColor.copy(N.color).multiplyScalar(J),Q.groundColor.copy(N.groundColor).multiplyScalar(J),i.hemi[g]=Q,g++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ne.LTC_FLOAT_1,i.rectAreaLTC2=Ne.LTC_FLOAT_2):(i.rectAreaLTC1=Ne.LTC_HALF_1,i.rectAreaLTC2=Ne.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=c;let v=i.hash;(v.directionalLength!==f||v.pointLength!==p||v.spotLength!==y||v.rectAreaLength!==x||v.hemiLength!==g||v.numDirectionalShadows!==E||v.numPointShadows!==T||v.numSpotShadows!==_||v.numSpotMaps!==R||v.numLightProbes!==M)&&(i.directional.length=f,i.spot.length=y,i.rectArea.length=x,i.point.length=p,i.hemi.length=g,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=T,i.pointShadowMap.length=T,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=T,i.spotLightMatrix.length=_+R-b,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=M,v.directionalLength=f,v.pointLength=p,v.spotLength=y,v.rectAreaLength=x,v.hemiLength=g,v.numDirectionalShadows=E,v.numPointShadows=T,v.numSpotShadows=_,v.numSpotMaps=R,v.numLightProbes=M,i.version=E1++)}function a(h,u){let d=0,c=0,f=0,p=0,y=0,x=u.matrixWorldInverse;for(let g=0,E=h.length;g<E;g++){let T=h[g];if(T.isDirectionalLight){let _=i.directional[d];_.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(x),d++}else if(T.isSpotLight){let _=i.spot[f];_.position.setFromMatrixPosition(T.matrixWorld),_.position.applyMatrix4(x),_.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(x),f++}else if(T.isRectAreaLight){let _=i.rectArea[p];_.position.setFromMatrixPosition(T.matrixWorld),_.position.applyMatrix4(x),o.identity(),r.copy(T.matrixWorld),r.premultiply(x),o.extractRotation(r),_.halfWidth.set(T.width*.5,0,0),_.halfHeight.set(0,T.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),p++}else if(T.isPointLight){let _=i.point[c];_.position.setFromMatrixPosition(T.matrixWorld),_.position.applyMatrix4(x),c++}else if(T.isHemisphereLight){let _=i.hemi[y];_.direction.setFromMatrixPosition(T.matrixWorld),_.direction.transformDirection(x),y++}}}return{setup:l,setupView:a,state:i}}function Gm(n){let e=new S1(n),t=[],i=[],s=[];function r(c){d.camera=c,t.length=0,i.length=0,s.length=0}function o(c){t.push(c)}function l(c){i.push(c)}function a(c){s.push(c)}function h(){e.setup(t)}function u(c){e.setupView(t,c)}let d={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:h,setupLightsView:u,pushLight:o,pushShadow:l,pushLightProbeGrid:a}}function w1(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),l;return o===void 0?(l=new Gm(n),e.set(s,[l])):r>=o.length?(l=new Gm(n),o.push(l)):l=o[r],l}function i(){e=new WeakMap}return{get:t,dispose:i}}var A1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,R1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,C1=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],I1=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Vm=new at,Da=new U,id=new U;function P1(n,e,t){let i=new kr,s=new pe,r=new pe,o=new At,l=new $l,a=new jl,h={},u=t.maxTextureSize,d={[ni]:un,[un]:ni,[Ht]:Ht},c=new Bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:A1,fragmentShader:R1}),f=c.clone();f.defines.HORIZONTAL_PASS=1;let p=new bt;p.setAttribute("position",new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new B(p,c),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qs;let g=this.type;this.render=function(b,M,v){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||b.length===0)return;this.type===Np&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Qs);let w=n.getRenderTarget(),D=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),O=n.state;O.setBlending(Zn),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let J=g!==this.type;J&&M.traverse(function(ne){ne.material&&(Array.isArray(ne.material)?ne.material.forEach(X=>X.needsUpdate=!0):ne.material.needsUpdate=!0)});for(let ne=0,X=b.length;ne<X;ne++){let Q=b[ne],Y=Q.shadow;if(Y===void 0){Ke("WebGLShadowMap:",Q,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let ae=Y.getFrameExtents();s.multiply(ae),r.copy(Y.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ae.x),s.x=r.x*ae.x,Y.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ae.y),s.y=r.y*ae.y,Y.mapSize.y=r.y));let ge=n.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=ge,Y.map===null||J===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===Kr){if(Q.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new an(s.x,s.y,{format:vs,type:_n,minFilter:Qt,magFilter:Qt,generateMipmaps:!1}),Y.map.texture.name=Q.name+".shadowMap",Y.map.depthTexture=new Bi(s.x,s.y,On),Y.map.depthTexture.name=Q.name+".shadowMapDepth",Y.map.depthTexture.format=mi,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Yt,Y.map.depthTexture.magFilter=Yt}else Q.isPointLight?(Y.map=new th(s.x),Y.map.depthTexture=new Xl(s.x,ri)):(Y.map=new an(s.x,s.y),Y.map.depthTexture=new Bi(s.x,s.y,ri)),Y.map.depthTexture.name=Q.name+".shadowMap",Y.map.depthTexture.format=mi,this.type===Qs?(Y.map.depthTexture.compareFunction=ge?$c:Jc,Y.map.depthTexture.minFilter=Qt,Y.map.depthTexture.magFilter=Qt):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Yt,Y.map.depthTexture.magFilter=Yt);Y.camera.updateProjectionMatrix()}let be=Y.map.isWebGLCubeRenderTarget?6:1;for(let _e=0;_e<be;_e++){if(Y.map.isWebGLCubeRenderTarget)n.setRenderTarget(Y.map,_e),n.clear();else{_e===0&&(n.setRenderTarget(Y.map),n.clear());let re=Y.getViewport(_e);o.set(r.x*re.x,r.y*re.y,r.x*re.z,r.y*re.w),O.viewport(o)}if(Q.isPointLight){let re=Y.camera,we=Y.matrix,ke=Q.distance||re.far;ke!==re.far&&(re.far=ke,re.updateProjectionMatrix()),Da.setFromMatrixPosition(Q.matrixWorld),re.position.copy(Da),id.copy(re.position),id.add(C1[_e]),re.up.copy(I1[_e]),re.lookAt(id),re.updateMatrixWorld(),we.makeTranslation(-Da.x,-Da.y,-Da.z),Vm.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(Vm,re.coordinateSystem,re.reversedDepth)}else Y.updateMatrices(Q);i=Y.getFrustum(),_(M,v,Y.camera,Q,this.type)}Y.isPointLightShadow!==!0&&this.type===Kr&&E(Y,v),Y.needsUpdate=!1}g=this.type,x.needsUpdate=!1,n.setRenderTarget(w,D,N)};function E(b,M){let v=e.update(y);c.defines.VSM_SAMPLES!==b.blurSamples&&(c.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,c.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new an(s.x,s.y,{format:vs,type:_n})),c.uniforms.shadow_pass.value=b.map.depthTexture,c.uniforms.resolution.value=b.mapSize,c.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(M,null,v,c,y,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(M,null,v,f,y,null)}function T(b,M,v,w){let D=null,N=v.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(N!==void 0)D=N;else if(D=v.isPointLight===!0?a:l,n.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let O=D.uuid,J=M.uuid,ne=h[O];ne===void 0&&(ne={},h[O]=ne);let X=ne[J];X===void 0&&(X=D.clone(),ne[J]=X,M.addEventListener("dispose",R)),D=X}if(D.visible=M.visible,D.wireframe=M.wireframe,w===Kr?D.side=M.shadowSide!==null?M.shadowSide:M.side:D.side=M.shadowSide!==null?M.shadowSide:d[M.side],D.alphaMap=M.alphaMap,D.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,D.map=M.map,D.clipShadows=M.clipShadows,D.clippingPlanes=M.clippingPlanes,D.clipIntersection=M.clipIntersection,D.displacementMap=M.displacementMap,D.displacementScale=M.displacementScale,D.displacementBias=M.displacementBias,D.wireframeLinewidth=M.wireframeLinewidth,D.linewidth=M.linewidth,v.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let O=n.properties.get(D);O.light=v}return D}function _(b,M,v,w,D){if(b.visible===!1)return;if(b.layers.test(M.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&D===Kr)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,b.matrixWorld);let J=e.update(b),ne=b.material;if(Array.isArray(ne)){let X=J.groups;for(let Q=0,Y=X.length;Q<Y;Q++){let ae=X[Q],ge=ne[ae.materialIndex];if(ge&&ge.visible){let be=T(b,ge,w,D);b.onBeforeShadow(n,b,M,v,J,be,ae),n.renderBufferDirect(v,null,J,be,b,ae),b.onAfterShadow(n,b,M,v,J,be,ae)}}}else if(ne.visible){let X=T(b,ne,w,D);b.onBeforeShadow(n,b,M,v,J,X,null),n.renderBufferDirect(v,null,J,X,b,null),b.onAfterShadow(n,b,M,v,J,X,null)}}let O=b.children;for(let J=0,ne=O.length;J<ne;J++)_(O[J],M,v,w,D)}function R(b){b.target.removeEventListener("dispose",R);for(let v in h){let w=h[v],D=b.target.uuid;D in w&&(w[D].dispose(),delete w[D])}}}function L1(n,e){function t(){let H=!1,Pe=new At,fe=null,De=new At(0,0,0,0);return{setMask:function(Oe){fe!==Oe&&!H&&(n.colorMask(Oe,Oe,Oe,Oe),fe=Oe)},setLocked:function(Oe){H=Oe},setClear:function(Oe,ve,je,Ye,Kt){Kt===!0&&(Oe*=Ye,ve*=Ye,je*=Ye),Pe.set(Oe,ve,je,Ye),De.equals(Pe)===!1&&(n.clearColor(Oe,ve,je,Ye),De.copy(Pe))},reset:function(){H=!1,fe=null,De.set(-1,0,0,0)}}}function i(){let H=!1,Pe=!1,fe=null,De=null,Oe=null;return{setReversed:function(ve){if(Pe!==ve){let je=e.get("EXT_clip_control");ve?je.clipControlEXT(je.LOWER_LEFT_EXT,je.ZERO_TO_ONE_EXT):je.clipControlEXT(je.LOWER_LEFT_EXT,je.NEGATIVE_ONE_TO_ONE_EXT),Pe=ve;let Ye=Oe;Oe=null,this.setClear(Ye)}},getReversed:function(){return Pe},setTest:function(ve){ve?k(n.DEPTH_TEST):ee(n.DEPTH_TEST)},setMask:function(ve){fe!==ve&&!H&&(n.depthMask(ve),fe=ve)},setFunc:function(ve){if(Pe&&(ve=pm[ve]),De!==ve){switch(ve){case Ll:n.depthFunc(n.NEVER);break;case Dl:n.depthFunc(n.ALWAYS);break;case Nl:n.depthFunc(n.LESS);break;case Fs:n.depthFunc(n.LEQUAL);break;case zl:n.depthFunc(n.EQUAL);break;case Ul:n.depthFunc(n.GEQUAL);break;case Fl:n.depthFunc(n.GREATER);break;case Bl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}De=ve}},setLocked:function(ve){H=ve},setClear:function(ve){Oe!==ve&&(Oe=ve,Pe&&(ve=1-ve),n.clearDepth(ve))},reset:function(){H=!1,fe=null,De=null,Oe=null,Pe=!1}}}function s(){let H=!1,Pe=null,fe=null,De=null,Oe=null,ve=null,je=null,Ye=null,Kt=null;return{setTest:function(Ut){H||(Ut?k(n.STENCIL_TEST):ee(n.STENCIL_TEST))},setMask:function(Ut){Pe!==Ut&&!H&&(n.stencilMask(Ut),Pe=Ut)},setFunc:function(Ut,li,ci){(fe!==Ut||De!==li||Oe!==ci)&&(n.stencilFunc(Ut,li,ci),fe=Ut,De=li,Oe=ci)},setOp:function(Ut,li,ci){(ve!==Ut||je!==li||Ye!==ci)&&(n.stencilOp(Ut,li,ci),ve=Ut,je=li,Ye=ci)},setLocked:function(Ut){H=Ut},setClear:function(Ut){Kt!==Ut&&(n.clearStencil(Ut),Kt=Ut)},reset:function(){H=!1,Pe=null,fe=null,De=null,Oe=null,ve=null,je=null,Ye=null,Kt=null}}}let r=new t,o=new i,l=new s,a=new WeakMap,h=new WeakMap,u={},d={},c={},f=new WeakMap,p=[],y=null,x=!1,g=null,E=null,T=null,_=null,R=null,b=null,M=null,v=new Ie(0,0,0),w=0,D=!1,N=null,O=null,J=null,ne=null,X=null,Q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,ae=0,ge=n.getParameter(n.VERSION);ge.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec(ge)[1]),Y=ae>=1):ge.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec(ge)[1]),Y=ae>=2);let be=null,_e={},re=n.getParameter(n.SCISSOR_BOX),we=n.getParameter(n.VIEWPORT),ke=new At().fromArray(re),ue=new At().fromArray(we);function q(H,Pe,fe,De){let Oe=new Uint8Array(4),ve=n.createTexture();n.bindTexture(H,ve),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let je=0;je<fe;je++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(Pe,0,n.RGBA,1,1,De,0,n.RGBA,n.UNSIGNED_BYTE,Oe):n.texImage2D(Pe+je,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Oe);return ve}let L={};L[n.TEXTURE_2D]=q(n.TEXTURE_2D,n.TEXTURE_2D,1),L[n.TEXTURE_CUBE_MAP]=q(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),L[n.TEXTURE_2D_ARRAY]=q(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),L[n.TEXTURE_3D]=q(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),k(n.DEPTH_TEST),o.setFunc(Fs),j(!1),de(Cu),k(n.CULL_FACE),me(Zn);function k(H){u[H]!==!0&&(n.enable(H),u[H]=!0)}function ee(H){u[H]!==!1&&(n.disable(H),u[H]=!1)}function xe(H,Pe){return c[H]!==Pe?(n.bindFramebuffer(H,Pe),c[H]=Pe,H===n.DRAW_FRAMEBUFFER&&(c[n.FRAMEBUFFER]=Pe),H===n.FRAMEBUFFER&&(c[n.DRAW_FRAMEBUFFER]=Pe),!0):!1}function ye(H,Pe){let fe=p,De=!1;if(H){fe=f.get(Pe),fe===void 0&&(fe=[],f.set(Pe,fe));let Oe=H.textures;if(fe.length!==Oe.length||fe[0]!==n.COLOR_ATTACHMENT0){for(let ve=0,je=Oe.length;ve<je;ve++)fe[ve]=n.COLOR_ATTACHMENT0+ve;fe.length=Oe.length,De=!0}}else fe[0]!==n.BACK&&(fe[0]=n.BACK,De=!0);De&&n.drawBuffers(fe)}function Ge(H){return y!==H?(n.useProgram(H),y=H,!0):!1}let ze={[as]:n.FUNC_ADD,[Up]:n.FUNC_SUBTRACT,[Fp]:n.FUNC_REVERSE_SUBTRACT};ze[Bp]=n.MIN,ze[Op]=n.MAX;let he={[kp]:n.ZERO,[Hp]:n.ONE,[Gp]:n.SRC_COLOR,[Il]:n.SRC_ALPHA,[Zp]:n.SRC_ALPHA_SATURATE,[qp]:n.DST_COLOR,[Wp]:n.DST_ALPHA,[Vp]:n.ONE_MINUS_SRC_COLOR,[Pl]:n.ONE_MINUS_SRC_ALPHA,[Yp]:n.ONE_MINUS_DST_COLOR,[Xp]:n.ONE_MINUS_DST_ALPHA,[Kp]:n.CONSTANT_COLOR,[Jp]:n.ONE_MINUS_CONSTANT_COLOR,[$p]:n.CONSTANT_ALPHA,[jp]:n.ONE_MINUS_CONSTANT_ALPHA};function me(H,Pe,fe,De,Oe,ve,je,Ye,Kt,Ut){if(H===Zn){x===!0&&(ee(n.BLEND),x=!1);return}if(x===!1&&(k(n.BLEND),x=!0),H!==zp){if(H!==g||Ut!==D){if((E!==as||R!==as)&&(n.blendEquation(n.FUNC_ADD),E=as,R=as),Ut)switch(H){case Us:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fn:n.blendFunc(n.ONE,n.ONE);break;case Iu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Pu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:rt("WebGLState: Invalid blending: ",H);break}else switch(H){case Us:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Iu:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pu:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",H);break}T=null,_=null,b=null,M=null,v.set(0,0,0),w=0,g=H,D=Ut}return}Oe=Oe||Pe,ve=ve||fe,je=je||De,(Pe!==E||Oe!==R)&&(n.blendEquationSeparate(ze[Pe],ze[Oe]),E=Pe,R=Oe),(fe!==T||De!==_||ve!==b||je!==M)&&(n.blendFuncSeparate(he[fe],he[De],he[ve],he[je]),T=fe,_=De,b=ve,M=je),(Ye.equals(v)===!1||Kt!==w)&&(n.blendColor(Ye.r,Ye.g,Ye.b,Kt),v.copy(Ye),w=Kt),g=H,D=!1}function le(H,Pe){H.side===Ht?ee(n.CULL_FACE):k(n.CULL_FACE);let fe=H.side===un;Pe&&(fe=!fe),j(fe),H.blending===Us&&H.transparent===!1?me(Zn):me(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let De=H.stencilWrite;l.setTest(De),De&&(l.setMask(H.stencilWriteMask),l.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),l.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Re(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?k(n.SAMPLE_ALPHA_TO_COVERAGE):ee(n.SAMPLE_ALPHA_TO_COVERAGE)}function j(H){N!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),N=H)}function de(H){H!==Lp?(k(n.CULL_FACE),H!==O&&(H===Cu?n.cullFace(n.BACK):H===Dp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ee(n.CULL_FACE),O=H}function Ue(H){H!==J&&(Y&&n.lineWidth(H),J=H)}function Re(H,Pe,fe){H?(k(n.POLYGON_OFFSET_FILL),(ne!==Pe||X!==fe)&&(ne=Pe,X=fe,o.getReversed()&&(Pe=-Pe),n.polygonOffset(Pe,fe))):ee(n.POLYGON_OFFSET_FILL)}function Ce(H){H?k(n.SCISSOR_TEST):ee(n.SCISSOR_TEST)}function P(H){H===void 0&&(H=n.TEXTURE0+Q-1),be!==H&&(n.activeTexture(H),be=H)}function S(H,Pe,fe){fe===void 0&&(be===null?fe=n.TEXTURE0+Q-1:fe=be);let De=_e[fe];De===void 0&&(De={type:void 0,texture:void 0},_e[fe]=De),(De.type!==H||De.texture!==Pe)&&(be!==fe&&(n.activeTexture(fe),be=fe),n.bindTexture(H,Pe||L[H]),De.type=H,De.texture=Pe)}function V(){let H=_e[be];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function te(){try{n.compressedTexImage2D(...arguments)}catch(H){rt("WebGLState:",H)}}function C(){try{n.compressedTexImage3D(...arguments)}catch(H){rt("WebGLState:",H)}}function m(){try{n.texSubImage2D(...arguments)}catch(H){rt("WebGLState:",H)}}function A(){try{n.texSubImage3D(...arguments)}catch(H){rt("WebGLState:",H)}}function z(){try{n.compressedTexSubImage2D(...arguments)}catch(H){rt("WebGLState:",H)}}function F(){try{n.compressedTexSubImage3D(...arguments)}catch(H){rt("WebGLState:",H)}}function G(){try{n.texStorage2D(...arguments)}catch(H){rt("WebGLState:",H)}}function ce(){try{n.texStorage3D(...arguments)}catch(H){rt("WebGLState:",H)}}function Z(){try{n.texImage2D(...arguments)}catch(H){rt("WebGLState:",H)}}function se(){try{n.texImage3D(...arguments)}catch(H){rt("WebGLState:",H)}}function Me(H){return d[H]!==void 0?d[H]:n.getParameter(H)}function Te(H,Pe){d[H]!==Pe&&(n.pixelStorei(H,Pe),d[H]=Pe)}function Ee(H){ke.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),ke.copy(H))}function Ae(H){ue.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),ue.copy(H))}function Xe(H,Pe){let fe=h.get(Pe);fe===void 0&&(fe=new WeakMap,h.set(Pe,fe));let De=fe.get(H);De===void 0&&(De=n.getUniformBlockIndex(Pe,H.name),fe.set(H,De))}function $e(H,Pe){let De=h.get(Pe).get(H);a.get(Pe)!==De&&(n.uniformBlockBinding(Pe,De,H.__bindingPointIndex),a.set(Pe,De))}function dt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},be=null,_e={},c={},f=new WeakMap,p=[],y=null,x=!1,g=null,E=null,T=null,_=null,R=null,b=null,M=null,v=new Ie(0,0,0),w=0,D=!1,N=null,O=null,J=null,ne=null,X=null,ke.set(0,0,n.canvas.width,n.canvas.height),ue.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:k,disable:ee,bindFramebuffer:xe,drawBuffers:ye,useProgram:Ge,setBlending:me,setMaterial:le,setFlipSided:j,setCullFace:de,setLineWidth:Ue,setPolygonOffset:Re,setScissorTest:Ce,activeTexture:P,bindTexture:S,unbindTexture:V,compressedTexImage2D:te,compressedTexImage3D:C,texImage2D:Z,texImage3D:se,pixelStorei:Te,getParameter:Me,updateUBOMapping:Xe,uniformBlockBinding:$e,texStorage2D:G,texStorage3D:ce,texSubImage2D:m,texSubImage3D:A,compressedTexSubImage2D:z,compressedTexSubImage3D:F,scissor:Ee,viewport:Ae,reset:dt}}function D1(n,e,t,i,s,r,o){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new pe,u=new WeakMap,d=new Set,c,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(C){}function y(C,m){return p?new OffscreenCanvas(C,m):zr("canvas")}function x(C,m,A){let z=1,F=te(C);if((F.width>A||F.height>A)&&(z=A/Math.max(F.width,F.height)),z<1)if(typeof HTMLImageElement!="undefined"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&C instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&C instanceof ImageBitmap||typeof VideoFrame!="undefined"&&C instanceof VideoFrame){let G=Math.floor(z*F.width),ce=Math.floor(z*F.height);c===void 0&&(c=y(G,ce));let Z=m?y(G,ce):c;return Z.width=G,Z.height=ce,Z.getContext("2d").drawImage(C,0,0,G,ce),Ke("WebGLRenderer: Texture has been resized from ("+F.width+"x"+F.height+") to ("+G+"x"+ce+")."),Z}else return"data"in C&&Ke("WebGLRenderer: Image in DataTexture is too big ("+F.width+"x"+F.height+")."),C;return C}function g(C){return C.generateMipmaps}function E(C){n.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(C,m,A,z,F,G=!1){if(C!==null){if(n[C]!==void 0)return n[C];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ce;z&&(ce=e.get("EXT_texture_norm16"),ce||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=m;if(m===n.RED&&(A===n.FLOAT&&(Z=n.R32F),A===n.HALF_FLOAT&&(Z=n.R16F),A===n.UNSIGNED_BYTE&&(Z=n.R8),A===n.UNSIGNED_SHORT&&ce&&(Z=ce.R16_EXT),A===n.SHORT&&ce&&(Z=ce.R16_SNORM_EXT)),m===n.RED_INTEGER&&(A===n.UNSIGNED_BYTE&&(Z=n.R8UI),A===n.UNSIGNED_SHORT&&(Z=n.R16UI),A===n.UNSIGNED_INT&&(Z=n.R32UI),A===n.BYTE&&(Z=n.R8I),A===n.SHORT&&(Z=n.R16I),A===n.INT&&(Z=n.R32I)),m===n.RG&&(A===n.FLOAT&&(Z=n.RG32F),A===n.HALF_FLOAT&&(Z=n.RG16F),A===n.UNSIGNED_BYTE&&(Z=n.RG8),A===n.UNSIGNED_SHORT&&ce&&(Z=ce.RG16_EXT),A===n.SHORT&&ce&&(Z=ce.RG16_SNORM_EXT)),m===n.RG_INTEGER&&(A===n.UNSIGNED_BYTE&&(Z=n.RG8UI),A===n.UNSIGNED_SHORT&&(Z=n.RG16UI),A===n.UNSIGNED_INT&&(Z=n.RG32UI),A===n.BYTE&&(Z=n.RG8I),A===n.SHORT&&(Z=n.RG16I),A===n.INT&&(Z=n.RG32I)),m===n.RGB_INTEGER&&(A===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),A===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),A===n.UNSIGNED_INT&&(Z=n.RGB32UI),A===n.BYTE&&(Z=n.RGB8I),A===n.SHORT&&(Z=n.RGB16I),A===n.INT&&(Z=n.RGB32I)),m===n.RGBA_INTEGER&&(A===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),A===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),A===n.UNSIGNED_INT&&(Z=n.RGBA32UI),A===n.BYTE&&(Z=n.RGBA8I),A===n.SHORT&&(Z=n.RGBA16I),A===n.INT&&(Z=n.RGBA32I)),m===n.RGB&&(A===n.UNSIGNED_SHORT&&ce&&(Z=ce.RGB16_EXT),A===n.SHORT&&ce&&(Z=ce.RGB16_SNORM_EXT),A===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),A===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),m===n.RGBA){let se=G?Bo:gt.getTransfer(F);A===n.FLOAT&&(Z=n.RGBA32F),A===n.HALF_FLOAT&&(Z=n.RGBA16F),A===n.UNSIGNED_BYTE&&(Z=se===wt?n.SRGB8_ALPHA8:n.RGBA8),A===n.UNSIGNED_SHORT&&ce&&(Z=ce.RGBA16_EXT),A===n.SHORT&&ce&&(Z=ce.RGBA16_SNORM_EXT),A===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),A===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function R(C,m){let A;return C?m===null||m===ri||m===jr?A=n.DEPTH24_STENCIL8:m===On?A=n.DEPTH32F_STENCIL8:m===$r&&(A=n.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):m===null||m===ri||m===jr?A=n.DEPTH_COMPONENT24:m===On?A=n.DEPTH_COMPONENT32F:m===$r&&(A=n.DEPTH_COMPONENT16),A}function b(C,m){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==Yt&&C.minFilter!==Qt?Math.log2(Math.max(m.width,m.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?m.mipmaps.length:1}function M(C){let m=C.target;m.removeEventListener("dispose",M),w(m),m.isVideoTexture&&u.delete(m),m.isHTMLTexture&&d.delete(m)}function v(C){let m=C.target;m.removeEventListener("dispose",v),N(m)}function w(C){let m=i.get(C);if(m.__webglInit===void 0)return;let A=C.source,z=f.get(A);if(z){let F=z[m.__cacheKey];F.usedTimes--,F.usedTimes===0&&D(C),Object.keys(z).length===0&&f.delete(A)}i.remove(C)}function D(C){let m=i.get(C);n.deleteTexture(m.__webglTexture);let A=C.source,z=f.get(A);delete z[m.__cacheKey],o.memory.textures--}function N(C){let m=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(m.__webglFramebuffer[z]))for(let F=0;F<m.__webglFramebuffer[z].length;F++)n.deleteFramebuffer(m.__webglFramebuffer[z][F]);else n.deleteFramebuffer(m.__webglFramebuffer[z]);m.__webglDepthbuffer&&n.deleteRenderbuffer(m.__webglDepthbuffer[z])}else{if(Array.isArray(m.__webglFramebuffer))for(let z=0;z<m.__webglFramebuffer.length;z++)n.deleteFramebuffer(m.__webglFramebuffer[z]);else n.deleteFramebuffer(m.__webglFramebuffer);if(m.__webglDepthbuffer&&n.deleteRenderbuffer(m.__webglDepthbuffer),m.__webglMultisampledFramebuffer&&n.deleteFramebuffer(m.__webglMultisampledFramebuffer),m.__webglColorRenderbuffer)for(let z=0;z<m.__webglColorRenderbuffer.length;z++)m.__webglColorRenderbuffer[z]&&n.deleteRenderbuffer(m.__webglColorRenderbuffer[z]);m.__webglDepthRenderbuffer&&n.deleteRenderbuffer(m.__webglDepthRenderbuffer)}let A=C.textures;for(let z=0,F=A.length;z<F;z++){let G=i.get(A[z]);G.__webglTexture&&(n.deleteTexture(G.__webglTexture),o.memory.textures--),i.remove(A[z])}i.remove(C)}let O=0;function J(){O=0}function ne(){return O}function X(C){O=C}function Q(){let C=O;return C>=s.maxTextures&&Ke("WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),O+=1,C}function Y(C){let m=[];return m.push(C.wrapS),m.push(C.wrapT),m.push(C.wrapR||0),m.push(C.magFilter),m.push(C.minFilter),m.push(C.anisotropy),m.push(C.internalFormat),m.push(C.format),m.push(C.type),m.push(C.generateMipmaps),m.push(C.premultiplyAlpha),m.push(C.flipY),m.push(C.unpackAlignment),m.push(C.colorSpace),m.join()}function ae(C,m){let A=i.get(C);if(C.isVideoTexture&&S(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&A.__version!==C.version){let z=C.image;if(z===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(z.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{ee(A,C,m);return}}else C.isExternalTexture&&(A.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,A.__webglTexture,n.TEXTURE0+m)}function ge(C,m){let A=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&A.__version!==C.version){ee(A,C,m);return}else C.isExternalTexture&&(A.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,A.__webglTexture,n.TEXTURE0+m)}function be(C,m){let A=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&A.__version!==C.version){ee(A,C,m);return}t.bindTexture(n.TEXTURE_3D,A.__webglTexture,n.TEXTURE0+m)}function _e(C,m){let A=i.get(C);if(C.isCubeDepthTexture!==!0&&C.version>0&&A.__version!==C.version){xe(A,C,m);return}t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+m)}let re={[pi]:n.REPEAT,[Xn]:n.CLAMP_TO_EDGE,[Dr]:n.MIRRORED_REPEAT},we={[Yt]:n.NEAREST,[dc]:n.NEAREST_MIPMAP_NEAREST,[nr]:n.NEAREST_MIPMAP_LINEAR,[Qt]:n.LINEAR,[Jr]:n.LINEAR_MIPMAP_NEAREST,[si]:n.LINEAR_MIPMAP_LINEAR},ke={[rm]:n.NEVER,[hm]:n.ALWAYS,[om]:n.LESS,[Jc]:n.LEQUAL,[am]:n.EQUAL,[$c]:n.GEQUAL,[lm]:n.GREATER,[cm]:n.NOTEQUAL};function ue(C,m){if(m.type===On&&e.has("OES_texture_float_linear")===!1&&(m.magFilter===Qt||m.magFilter===Jr||m.magFilter===nr||m.magFilter===si||m.minFilter===Qt||m.minFilter===Jr||m.minFilter===nr||m.minFilter===si)&&Ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,re[m.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,re[m.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,re[m.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,we[m.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,we[m.minFilter]),m.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,ke[m.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(m.magFilter===Yt||m.minFilter!==nr&&m.minFilter!==si||m.type===On&&e.has("OES_texture_float_linear")===!1)return;if(m.anisotropy>1||i.get(m).__currentAnisotropy){let A=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,A.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(m.anisotropy,s.getMaxAnisotropy())),i.get(m).__currentAnisotropy=m.anisotropy}}}function q(C,m){let A=!1;C.__webglInit===void 0&&(C.__webglInit=!0,m.addEventListener("dispose",M));let z=m.source,F=f.get(z);F===void 0&&(F={},f.set(z,F));let G=Y(m);if(G!==C.__cacheKey){F[G]===void 0&&(F[G]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,A=!0),F[G].usedTimes++;let ce=F[C.__cacheKey];ce!==void 0&&(F[C.__cacheKey].usedTimes--,ce.usedTimes===0&&D(m)),C.__cacheKey=G,C.__webglTexture=F[G].texture}return A}function L(C,m,A){return Math.floor(Math.floor(C/A)/m)}function k(C,m,A,z){let G=C.updateRanges;if(G.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,m.width,m.height,A,z,m.data);else{G.sort((Te,Ee)=>Te.start-Ee.start);let ce=0;for(let Te=1;Te<G.length;Te++){let Ee=G[ce],Ae=G[Te],Xe=Ee.start+Ee.count,$e=L(Ae.start,m.width,4),dt=L(Ee.start,m.width,4);Ae.start<=Xe+1&&$e===dt&&L(Ae.start+Ae.count-1,m.width,4)===$e?Ee.count=Math.max(Ee.count,Ae.start+Ae.count-Ee.start):(++ce,G[ce]=Ae)}G.length=ce+1;let Z=t.getParameter(n.UNPACK_ROW_LENGTH),se=t.getParameter(n.UNPACK_SKIP_PIXELS),Me=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,m.width);for(let Te=0,Ee=G.length;Te<Ee;Te++){let Ae=G[Te],Xe=Math.floor(Ae.start/4),$e=Math.ceil(Ae.count/4),dt=Xe%m.width,H=Math.floor(Xe/m.width),Pe=$e,fe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,dt),t.pixelStorei(n.UNPACK_SKIP_ROWS,H),t.texSubImage2D(n.TEXTURE_2D,0,dt,H,Pe,fe,A,z,m.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Z),t.pixelStorei(n.UNPACK_SKIP_PIXELS,se),t.pixelStorei(n.UNPACK_SKIP_ROWS,Me)}}function ee(C,m,A){let z=n.TEXTURE_2D;(m.isDataArrayTexture||m.isCompressedArrayTexture)&&(z=n.TEXTURE_2D_ARRAY),m.isData3DTexture&&(z=n.TEXTURE_3D);let F=q(C,m),G=m.source;t.bindTexture(z,C.__webglTexture,n.TEXTURE0+A);let ce=i.get(G);if(G.version!==ce.__version||F===!0){if(t.activeTexture(n.TEXTURE0+A),(typeof ImageBitmap!="undefined"&&m.image instanceof ImageBitmap)===!1){let fe=gt.getPrimaries(gt.workingColorSpace),De=m.colorSpace===Xi?null:gt.getPrimaries(m.colorSpace),Oe=m.colorSpace===Xi||fe===De?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,m.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe)}t.pixelStorei(n.UNPACK_ALIGNMENT,m.unpackAlignment);let se=x(m.image,!1,s.maxTextureSize);se=V(m,se);let Me=r.convert(m.format,m.colorSpace),Te=r.convert(m.type),Ee=_(m.internalFormat,Me,Te,m.normalized,m.colorSpace,m.isVideoTexture);ue(z,m);let Ae,Xe=m.mipmaps,$e=m.isVideoTexture!==!0,dt=ce.__version===void 0||F===!0,H=G.dataReady,Pe=b(m,se);if(m.isDepthTexture)Ee=R(m.format===ys,m.type),dt&&($e?t.texStorage2D(n.TEXTURE_2D,1,Ee,se.width,se.height):t.texImage2D(n.TEXTURE_2D,0,Ee,se.width,se.height,0,Me,Te,null));else if(m.isDataTexture)if(Xe.length>0){$e&&dt&&t.texStorage2D(n.TEXTURE_2D,Pe,Ee,Xe[0].width,Xe[0].height);for(let fe=0,De=Xe.length;fe<De;fe++)Ae=Xe[fe],$e?H&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,Ae.width,Ae.height,Me,Te,Ae.data):t.texImage2D(n.TEXTURE_2D,fe,Ee,Ae.width,Ae.height,0,Me,Te,Ae.data);m.generateMipmaps=!1}else $e?(dt&&t.texStorage2D(n.TEXTURE_2D,Pe,Ee,se.width,se.height),H&&k(m,se,Me,Te)):t.texImage2D(n.TEXTURE_2D,0,Ee,se.width,se.height,0,Me,Te,se.data);else if(m.isCompressedTexture)if(m.isCompressedArrayTexture){$e&&dt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Pe,Ee,Xe[0].width,Xe[0].height,se.depth);for(let fe=0,De=Xe.length;fe<De;fe++)if(Ae=Xe[fe],m.format!==kn)if(Me!==null)if($e){if(H)if(m.layerUpdates.size>0){let Oe=qu(Ae.width,Ae.height,m.format,m.type);for(let ve of m.layerUpdates){let je=Ae.data.subarray(ve*Oe/Ae.data.BYTES_PER_ELEMENT,(ve+1)*Oe/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,ve,Ae.width,Ae.height,1,Me,je)}m.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,Ae.width,Ae.height,se.depth,Me,Ae.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,fe,Ee,Ae.width,Ae.height,se.depth,0,Ae.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $e?H&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,Ae.width,Ae.height,se.depth,Me,Te,Ae.data):t.texImage3D(n.TEXTURE_2D_ARRAY,fe,Ee,Ae.width,Ae.height,se.depth,0,Me,Te,Ae.data)}else{$e&&dt&&t.texStorage2D(n.TEXTURE_2D,Pe,Ee,Xe[0].width,Xe[0].height);for(let fe=0,De=Xe.length;fe<De;fe++)Ae=Xe[fe],m.format!==kn?Me!==null?$e?H&&t.compressedTexSubImage2D(n.TEXTURE_2D,fe,0,0,Ae.width,Ae.height,Me,Ae.data):t.compressedTexImage2D(n.TEXTURE_2D,fe,Ee,Ae.width,Ae.height,0,Ae.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$e?H&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,Ae.width,Ae.height,Me,Te,Ae.data):t.texImage2D(n.TEXTURE_2D,fe,Ee,Ae.width,Ae.height,0,Me,Te,Ae.data)}else if(m.isDataArrayTexture)if($e){if(dt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Pe,Ee,se.width,se.height,se.depth),H)if(m.layerUpdates.size>0){let fe=qu(se.width,se.height,m.format,m.type);for(let De of m.layerUpdates){let Oe=se.data.subarray(De*fe/se.data.BYTES_PER_ELEMENT,(De+1)*fe/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,De,se.width,se.height,1,Me,Te,Oe)}m.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,Me,Te,se.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ee,se.width,se.height,se.depth,0,Me,Te,se.data);else if(m.isData3DTexture)$e?(dt&&t.texStorage3D(n.TEXTURE_3D,Pe,Ee,se.width,se.height,se.depth),H&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,Me,Te,se.data)):t.texImage3D(n.TEXTURE_3D,0,Ee,se.width,se.height,se.depth,0,Me,Te,se.data);else if(m.isFramebufferTexture){if(dt)if($e)t.texStorage2D(n.TEXTURE_2D,Pe,Ee,se.width,se.height);else{let fe=se.width,De=se.height;for(let Oe=0;Oe<Pe;Oe++)t.texImage2D(n.TEXTURE_2D,Oe,Ee,fe,De,0,Me,Te,null),fe>>=1,De>>=1}}else if(m.isHTMLTexture){if("texElementImage2D"in n){let fe=n.canvas;if(fe.hasAttribute("layoutsubtree")||fe.setAttribute("layoutsubtree","true"),se.parentNode!==fe){fe.appendChild(se),d.add(m),fe.onpaint=De=>{let Oe=De.changedElements;for(let ve of d)Oe.includes(ve.image)&&(ve.needsUpdate=!0)},fe.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,se);else{let Oe=n.RGBA,ve=n.RGBA,je=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Oe,ve,je,se)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Xe.length>0){if($e&&dt){let fe=te(Xe[0]);t.texStorage2D(n.TEXTURE_2D,Pe,Ee,fe.width,fe.height)}for(let fe=0,De=Xe.length;fe<De;fe++)Ae=Xe[fe],$e?H&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,Me,Te,Ae):t.texImage2D(n.TEXTURE_2D,fe,Ee,Me,Te,Ae);m.generateMipmaps=!1}else if($e){if(dt){let fe=te(se);t.texStorage2D(n.TEXTURE_2D,Pe,Ee,fe.width,fe.height)}H&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Me,Te,se)}else t.texImage2D(n.TEXTURE_2D,0,Ee,Me,Te,se);g(m)&&E(z),ce.__version=G.version,m.onUpdate&&m.onUpdate(m)}C.__version=m.version}function xe(C,m,A){if(m.image.length!==6)return;let z=q(C,m),F=m.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+A);let G=i.get(F);if(F.version!==G.__version||z===!0){t.activeTexture(n.TEXTURE0+A);let ce=gt.getPrimaries(gt.workingColorSpace),Z=m.colorSpace===Xi?null:gt.getPrimaries(m.colorSpace),se=m.colorSpace===Xi||ce===Z?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,m.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,m.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let Me=m.isCompressedTexture||m.image[0].isCompressedTexture,Te=m.image[0]&&m.image[0].isDataTexture,Ee=[];for(let ve=0;ve<6;ve++)!Me&&!Te?Ee[ve]=x(m.image[ve],!0,s.maxCubemapSize):Ee[ve]=Te?m.image[ve].image:m.image[ve],Ee[ve]=V(m,Ee[ve]);let Ae=Ee[0],Xe=r.convert(m.format,m.colorSpace),$e=r.convert(m.type),dt=_(m.internalFormat,Xe,$e,m.normalized,m.colorSpace),H=m.isVideoTexture!==!0,Pe=G.__version===void 0||z===!0,fe=F.dataReady,De=b(m,Ae);ue(n.TEXTURE_CUBE_MAP,m);let Oe;if(Me){H&&Pe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,De,dt,Ae.width,Ae.height);for(let ve=0;ve<6;ve++){Oe=Ee[ve].mipmaps;for(let je=0;je<Oe.length;je++){let Ye=Oe[je];m.format!==kn?Xe!==null?H?fe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,je,0,0,Ye.width,Ye.height,Xe,Ye.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,je,dt,Ye.width,Ye.height,0,Ye.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,je,0,0,Ye.width,Ye.height,Xe,$e,Ye.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,je,dt,Ye.width,Ye.height,0,Xe,$e,Ye.data)}}}else{if(Oe=m.mipmaps,H&&Pe){Oe.length>0&&De++;let ve=te(Ee[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,De,dt,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(Te){H?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,Ee[ve].width,Ee[ve].height,Xe,$e,Ee[ve].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,dt,Ee[ve].width,Ee[ve].height,0,Xe,$e,Ee[ve].data);for(let je=0;je<Oe.length;je++){let Kt=Oe[je].image[ve].image;H?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,je+1,0,0,Kt.width,Kt.height,Xe,$e,Kt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,je+1,dt,Kt.width,Kt.height,0,Xe,$e,Kt.data)}}else{H?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,Xe,$e,Ee[ve]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,dt,Xe,$e,Ee[ve]);for(let je=0;je<Oe.length;je++){let Ye=Oe[je];H?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,je+1,0,0,Xe,$e,Ye.image[ve]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,je+1,dt,Xe,$e,Ye.image[ve])}}}g(m)&&E(n.TEXTURE_CUBE_MAP),G.__version=F.version,m.onUpdate&&m.onUpdate(m)}C.__version=m.version}function ye(C,m,A,z,F,G){let ce=r.convert(A.format,A.colorSpace),Z=r.convert(A.type),se=_(A.internalFormat,ce,Z,A.normalized,A.colorSpace),Me=i.get(m),Te=i.get(A);if(Te.__renderTarget=m,!Me.__hasExternalTextures){let Ee=Math.max(1,m.width>>G),Ae=Math.max(1,m.height>>G);F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?t.texImage3D(F,G,se,Ee,Ae,m.depth,0,ce,Z,null):t.texImage2D(F,G,se,Ee,Ae,0,ce,Z,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),P(m)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,z,F,Te.__webglTexture,0,Ce(m)):(F===n.TEXTURE_2D||F>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&F<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,z,F,Te.__webglTexture,G),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ge(C,m,A){if(n.bindRenderbuffer(n.RENDERBUFFER,C),m.depthBuffer){let z=m.depthTexture,F=z&&z.isDepthTexture?z.type:null,G=R(m.stencilBuffer,F),ce=m.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;P(m)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ce(m),G,m.width,m.height):A?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ce(m),G,m.width,m.height):n.renderbufferStorage(n.RENDERBUFFER,G,m.width,m.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,C)}else{let z=m.textures;for(let F=0;F<z.length;F++){let G=z[F],ce=r.convert(G.format,G.colorSpace),Z=r.convert(G.type),se=_(G.internalFormat,ce,Z,G.normalized,G.colorSpace);P(m)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ce(m),se,m.width,m.height):A?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ce(m),se,m.width,m.height):n.renderbufferStorage(n.RENDERBUFFER,se,m.width,m.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ze(C,m,A){let z=m.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(m.depthTexture&&m.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let F=i.get(m.depthTexture);if(F.__renderTarget=m,(!F.__webglTexture||m.depthTexture.image.width!==m.width||m.depthTexture.image.height!==m.height)&&(m.depthTexture.image.width=m.width,m.depthTexture.image.height=m.height,m.depthTexture.needsUpdate=!0),z){if(F.__webglInit===void 0&&(F.__webglInit=!0,m.depthTexture.addEventListener("dispose",M)),F.__webglTexture===void 0){F.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture),ue(n.TEXTURE_CUBE_MAP,m.depthTexture);let Me=r.convert(m.depthTexture.format),Te=r.convert(m.depthTexture.type),Ee;m.depthTexture.format===mi?Ee=n.DEPTH_COMPONENT24:m.depthTexture.format===ys&&(Ee=n.DEPTH24_STENCIL8);for(let Ae=0;Ae<6;Ae++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Ee,m.width,m.height,0,Me,Te,null)}}else ae(m.depthTexture,0);let G=F.__webglTexture,ce=Ce(m),Z=z?n.TEXTURE_CUBE_MAP_POSITIVE_X+A:n.TEXTURE_2D,se=m.depthTexture.format===ys?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(m.depthTexture.format===mi)P(m)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,Z,G,0,ce):n.framebufferTexture2D(n.FRAMEBUFFER,se,Z,G,0);else if(m.depthTexture.format===ys)P(m)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,Z,G,0,ce):n.framebufferTexture2D(n.FRAMEBUFFER,se,Z,G,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function he(C){let m=i.get(C),A=C.isWebGLCubeRenderTarget===!0;if(m.__boundDepthTexture!==C.depthTexture){let z=C.depthTexture;if(m.__depthDisposeCallback&&m.__depthDisposeCallback(),z){let F=()=>{delete m.__boundDepthTexture,delete m.__depthDisposeCallback,z.removeEventListener("dispose",F)};z.addEventListener("dispose",F),m.__depthDisposeCallback=F}m.__boundDepthTexture=z}if(C.depthTexture&&!m.__autoAllocateDepthBuffer)if(A)for(let z=0;z<6;z++)ze(m.__webglFramebuffer[z],C,z);else{let z=C.texture.mipmaps;z&&z.length>0?ze(m.__webglFramebuffer[0],C,0):ze(m.__webglFramebuffer,C,0)}else if(A){m.__webglDepthbuffer=[];for(let z=0;z<6;z++)if(t.bindFramebuffer(n.FRAMEBUFFER,m.__webglFramebuffer[z]),m.__webglDepthbuffer[z]===void 0)m.__webglDepthbuffer[z]=n.createRenderbuffer(),Ge(m.__webglDepthbuffer[z],C,!1);else{let F=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,G=m.__webglDepthbuffer[z];n.bindRenderbuffer(n.RENDERBUFFER,G),n.framebufferRenderbuffer(n.FRAMEBUFFER,F,n.RENDERBUFFER,G)}}else{let z=C.texture.mipmaps;if(z&&z.length>0?t.bindFramebuffer(n.FRAMEBUFFER,m.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,m.__webglFramebuffer),m.__webglDepthbuffer===void 0)m.__webglDepthbuffer=n.createRenderbuffer(),Ge(m.__webglDepthbuffer,C,!1);else{let F=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,G=m.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,G),n.framebufferRenderbuffer(n.FRAMEBUFFER,F,n.RENDERBUFFER,G)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function me(C,m,A){let z=i.get(C);m!==void 0&&ye(z.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),A!==void 0&&he(C)}function le(C){let m=C.texture,A=i.get(C),z=i.get(m);C.addEventListener("dispose",v);let F=C.textures,G=C.isWebGLCubeRenderTarget===!0,ce=F.length>1;if(ce||(z.__webglTexture===void 0&&(z.__webglTexture=n.createTexture()),z.__version=m.version,o.memory.textures++),G){A.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(m.mipmaps&&m.mipmaps.length>0){A.__webglFramebuffer[Z]=[];for(let se=0;se<m.mipmaps.length;se++)A.__webglFramebuffer[Z][se]=n.createFramebuffer()}else A.__webglFramebuffer[Z]=n.createFramebuffer()}else{if(m.mipmaps&&m.mipmaps.length>0){A.__webglFramebuffer=[];for(let Z=0;Z<m.mipmaps.length;Z++)A.__webglFramebuffer[Z]=n.createFramebuffer()}else A.__webglFramebuffer=n.createFramebuffer();if(ce)for(let Z=0,se=F.length;Z<se;Z++){let Me=i.get(F[Z]);Me.__webglTexture===void 0&&(Me.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&P(C)===!1){A.__webglMultisampledFramebuffer=n.createFramebuffer(),A.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,A.__webglMultisampledFramebuffer);for(let Z=0;Z<F.length;Z++){let se=F[Z];A.__webglColorRenderbuffer[Z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,A.__webglColorRenderbuffer[Z]);let Me=r.convert(se.format,se.colorSpace),Te=r.convert(se.type),Ee=_(se.internalFormat,Me,Te,se.normalized,se.colorSpace,C.isXRRenderTarget===!0),Ae=Ce(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ae,Ee,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,A.__webglColorRenderbuffer[Z])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(A.__webglDepthRenderbuffer=n.createRenderbuffer(),Ge(A.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(G){t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture),ue(n.TEXTURE_CUBE_MAP,m);for(let Z=0;Z<6;Z++)if(m.mipmaps&&m.mipmaps.length>0)for(let se=0;se<m.mipmaps.length;se++)ye(A.__webglFramebuffer[Z][se],C,m,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,se);else ye(A.__webglFramebuffer[Z],C,m,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);g(m)&&E(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ce){for(let Z=0,se=F.length;Z<se;Z++){let Me=F[Z],Te=i.get(Me),Ee=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Ee=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ee,Te.__webglTexture),ue(Ee,Me),ye(A.__webglFramebuffer,C,Me,n.COLOR_ATTACHMENT0+Z,Ee,0),g(Me)&&E(Ee)}t.unbindTexture()}else{let Z=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Z=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Z,z.__webglTexture),ue(Z,m),m.mipmaps&&m.mipmaps.length>0)for(let se=0;se<m.mipmaps.length;se++)ye(A.__webglFramebuffer[se],C,m,n.COLOR_ATTACHMENT0,Z,se);else ye(A.__webglFramebuffer,C,m,n.COLOR_ATTACHMENT0,Z,0);g(m)&&E(Z),t.unbindTexture()}C.depthBuffer&&he(C)}function j(C){let m=C.textures;for(let A=0,z=m.length;A<z;A++){let F=m[A];if(g(F)){let G=T(C),ce=i.get(F).__webglTexture;t.bindTexture(G,ce),E(G),t.unbindTexture()}}}let de=[],Ue=[];function Re(C){if(C.samples>0){if(P(C)===!1){let m=C.textures,A=C.width,z=C.height,F=n.COLOR_BUFFER_BIT,G=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=i.get(C),Z=m.length>1;if(Z)for(let Me=0;Me<m.length;Me++)t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer);let se=C.texture.mipmaps;se&&se.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ce.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let Me=0;Me<m.length;Me++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(F|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(F|=n.STENCIL_BUFFER_BIT)),Z){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ce.__webglColorRenderbuffer[Me]);let Te=i.get(m[Me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Te,0)}n.blitFramebuffer(0,0,A,z,0,0,A,z,F,n.NEAREST),a===!0&&(de.length=0,Ue.length=0,de.push(n.COLOR_ATTACHMENT0+Me),C.depthBuffer&&C.resolveDepthBuffer===!1&&(de.push(G),Ue.push(G),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ue)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,de))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Z)for(let Me=0;Me<m.length;Me++){t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,ce.__webglColorRenderbuffer[Me]);let Te=i.get(m[Me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,Te,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&a){let m=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[m])}}}function Ce(C){return Math.min(s.maxSamples,C.samples)}function P(C){let m=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&m.__useRenderToTexture!==!1}function S(C){let m=o.render.frame;u.get(C)!==m&&(u.set(C,m),C.update())}function V(C,m){let A=C.colorSpace,z=C.format,F=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||A!==Tn&&A!==Xi&&(gt.getTransfer(A)===wt?(z!==kn||F!==Cn)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",A)),m}function te(C){return typeof HTMLImageElement!="undefined"&&C instanceof HTMLImageElement?(h.width=C.naturalWidth||C.width,h.height=C.naturalHeight||C.height):typeof VideoFrame!="undefined"&&C instanceof VideoFrame?(h.width=C.displayWidth,h.height=C.displayHeight):(h.width=C.width,h.height=C.height),h}this.allocateTextureUnit=Q,this.resetTextureUnits=J,this.getTextureUnits=ne,this.setTextureUnits=X,this.setTexture2D=ae,this.setTexture2DArray=ge,this.setTexture3D=be,this.setTextureCube=_e,this.rebindTextures=me,this.setupRenderTarget=le,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=P,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function N1(n,e){function t(i,s=Xi){let r,o=gt.getTransfer(s);if(i===Cn)return n.UNSIGNED_BYTE;if(i===pc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===mc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===zu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Uu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Du)return n.BYTE;if(i===Nu)return n.SHORT;if(i===$r)return n.UNSIGNED_SHORT;if(i===fc)return n.INT;if(i===ri)return n.UNSIGNED_INT;if(i===On)return n.FLOAT;if(i===_n)return n.HALF_FLOAT;if(i===Fu)return n.ALPHA;if(i===Bu)return n.RGB;if(i===kn)return n.RGBA;if(i===mi)return n.DEPTH_COMPONENT;if(i===ys)return n.DEPTH_STENCIL;if(i===gc)return n.RED;if(i===xc)return n.RED_INTEGER;if(i===vs)return n.RG;if(i===yc)return n.RG_INTEGER;if(i===vc)return n.RGBA_INTEGER;if(i===Sa||i===wa||i===Aa||i===Ra)if(o===wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===_c||i===Mc||i===bc||i===Ec)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===_c)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Mc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===bc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ec)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Tc||i===Sc||i===wc||i===Ac||i===Rc||i===Ca||i===Cc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Tc||i===Sc)return o===wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===wc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ac)return r.COMPRESSED_R11_EAC;if(i===Rc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ca)return r.COMPRESSED_RG11_EAC;if(i===Cc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ic||i===Pc||i===Lc||i===Dc||i===Nc||i===zc||i===Uc||i===Fc||i===Bc||i===Oc||i===kc||i===Hc||i===Gc||i===Vc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ic)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Pc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Lc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Dc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Nc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===zc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Uc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Fc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Bc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Oc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===kc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Hc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Gc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Vc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Wc||i===Xc||i===qc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Wc)return o===wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Xc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===qc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Yc||i===Zc||i===Ia||i===Kc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Yc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Zc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ia)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Kc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===jr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var z1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,U1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,ud=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new $o(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Bt({vertexShader:z1,fragmentShader:U1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new B(new fs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dd=class extends gi{constructor(e,t){super();let i=this,s=null,r=1,o=null,l="local-floor",a=1,h=null,u=null,d=null,c=null,f=null,p=null,y=typeof XRWebGLBinding!="undefined",x=new ud,g={},E=t.getContextAttributes(),T=null,_=null,R=[],b=[],M=new pe,v=null,w=new sn;w.viewport=new At;let D=new sn;D.viewport=new At;let N=[w,D],O=new ac,J=null,ne=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let L=R[q];return L===void 0&&(L=new Br,R[q]=L),L.getTargetRaySpace()},this.getControllerGrip=function(q){let L=R[q];return L===void 0&&(L=new Br,R[q]=L),L.getGripSpace()},this.getHand=function(q){let L=R[q];return L===void 0&&(L=new Br,R[q]=L),L.getHandSpace()};function X(q){let L=b.indexOf(q.inputSource);if(L===-1)return;let k=R[L];k!==void 0&&(k.update(q.inputSource,q.frame,h||o),k.dispatchEvent({type:q.type,data:q.inputSource}))}function Q(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",Y);for(let q=0;q<R.length;q++){let L=b[q];L!==null&&(b[q]=null,R[q].disconnect(L))}J=null,ne=null,x.reset();for(let q in g)delete g[q];e.setRenderTarget(T),f=null,c=null,d=null,s=null,_=null,ue.stop(),i.isPresenting=!1,e.setPixelRatio(v),e.setSize(M.width,M.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){l=q,i.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(q){h=q},this.getBaseLayer=function(){return c!==null?c:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",Y),E.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(M),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let k=null,ee=null,xe=null;E.depth&&(xe=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,k=E.stencil?ys:mi,ee=E.stencil?jr:ri);let ye={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};d=this.getBinding(),c=d.createProjectionLayer(ye),s.updateRenderState({layers:[c]}),e.setPixelRatio(1),e.setSize(c.textureWidth,c.textureHeight,!1),_=new an(c.textureWidth,c.textureHeight,{format:kn,type:Cn,depthTexture:new Bi(c.textureWidth,c.textureHeight,ee,void 0,void 0,void 0,void 0,void 0,void 0,k),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1})}else{let k={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,k),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new an(f.framebufferWidth,f.framebufferHeight,{format:kn,type:Cn,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(a),h=null,o=await s.requestReferenceSpace(l),ue.setContext(s),ue.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Y(q){for(let L=0;L<q.removed.length;L++){let k=q.removed[L],ee=b.indexOf(k);ee>=0&&(b[ee]=null,R[ee].disconnect(k))}for(let L=0;L<q.added.length;L++){let k=q.added[L],ee=b.indexOf(k);if(ee===-1){for(let ye=0;ye<R.length;ye++)if(ye>=b.length){b.push(k),ee=ye;break}else if(b[ye]===null){b[ye]=k,ee=ye;break}if(ee===-1)break}let xe=R[ee];xe&&xe.connect(k)}}let ae=new U,ge=new U;function be(q,L,k){ae.setFromMatrixPosition(L.matrixWorld),ge.setFromMatrixPosition(k.matrixWorld);let ee=ae.distanceTo(ge),xe=L.projectionMatrix.elements,ye=k.projectionMatrix.elements,Ge=xe[14]/(xe[10]-1),ze=xe[14]/(xe[10]+1),he=(xe[9]+1)/xe[5],me=(xe[9]-1)/xe[5],le=(xe[8]-1)/xe[0],j=(ye[8]+1)/ye[0],de=Ge*le,Ue=Ge*j,Re=ee/(-le+j),Ce=Re*-le;if(L.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Ce),q.translateZ(Re),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),xe[10]===-1)q.projectionMatrix.copy(L.projectionMatrix),q.projectionMatrixInverse.copy(L.projectionMatrixInverse);else{let P=Ge+Re,S=ze+Re,V=de-Ce,te=Ue+(ee-Ce),C=he*ze/S*P,m=me*ze/S*P;q.projectionMatrix.makePerspective(V,te,C,m,P,S),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function _e(q,L){L===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(L.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let L=q.near,k=q.far;x.texture!==null&&(x.depthNear>0&&(L=x.depthNear),x.depthFar>0&&(k=x.depthFar)),O.near=D.near=w.near=L,O.far=D.far=w.far=k,(J!==O.near||ne!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),J=O.near,ne=O.far),O.layers.mask=q.layers.mask|6,w.layers.mask=O.layers.mask&-5,D.layers.mask=O.layers.mask&-3;let ee=q.parent,xe=O.cameras;_e(O,ee);for(let ye=0;ye<xe.length;ye++)_e(xe[ye],ee);xe.length===2?be(O,w,D):O.projectionMatrix.copy(w.projectionMatrix),re(q,O,ee)};function re(q,L,k){k===null?q.matrix.copy(L.matrixWorld):(q.matrix.copy(k.matrixWorld),q.matrix.invert(),q.matrix.multiply(L.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(L.projectionMatrix),q.projectionMatrixInverse.copy(L.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=ks*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(c===null&&f===null))return a},this.setFoveation=function(q){a=q,c!==null&&(c.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(O)},this.getCameraTexture=function(q){return g[q]};let we=null;function ke(q,L){if(u=L.getViewerPose(h||o),p=L,u!==null){let k=u.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let ee=!1;k.length!==O.cameras.length&&(O.cameras.length=0,ee=!0);for(let ze=0;ze<k.length;ze++){let he=k[ze],me=null;if(f!==null)me=f.getViewport(he);else{let j=d.getViewSubImage(c,he);me=j.viewport,ze===0&&(e.setRenderTargetTextures(_,j.colorTexture,j.depthStencilTexture),e.setRenderTarget(_))}let le=N[ze];le===void 0&&(le=new sn,le.layers.enable(ze),le.viewport=new At,N[ze]=le),le.matrix.fromArray(he.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(he.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(me.x,me.y,me.width,me.height),ze===0&&(O.matrix.copy(le.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),ee===!0&&O.cameras.push(le)}let xe=s.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=i.getBinding();let ze=d.getDepthInformation(k[0]);ze&&ze.isValid&&ze.texture&&x.init(ze,s.renderState)}if(xe&&xe.includes("camera-access")&&y){e.state.unbindTexture(),d=i.getBinding();for(let ze=0;ze<k.length;ze++){let he=k[ze].camera;if(he){let me=g[he];me||(me=new $o,g[he]=me);let le=d.getCameraImage(he);me.sourceTexture=le}}}}for(let k=0;k<R.length;k++){let ee=b[k],xe=R[k];ee!==null&&xe!==void 0&&xe.update(ee,L,h||o)}we&&we(q,L),L.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:L}),p=null}let ue=new Wm;ue.setAnimationLoop(ke),this.setAnimationLoop=function(q){we=q},this.dispose=function(){}}},F1=new at,Jm=new lt;Jm.set(-1,0,0,0,1,0,0,0,1);function B1(n,e){function t(x,g){x.matrixAutoUpdate===!0&&x.updateMatrix(),g.value.copy(x.matrix)}function i(x,g){g.color.getRGB(x.fogColor.value,Vu(n)),g.isFog?(x.fogNear.value=g.near,x.fogFar.value=g.far):g.isFogExp2&&(x.fogDensity.value=g.density)}function s(x,g,E,T,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(x,g):g.isMeshLambertMaterial?(r(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(x,g),d(x,g)):g.isMeshPhongMaterial?(r(x,g),u(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(x,g),c(x,g),g.isMeshPhysicalMaterial&&f(x,g,_)):g.isMeshMatcapMaterial?(r(x,g),p(x,g)):g.isMeshDepthMaterial?r(x,g):g.isMeshDistanceMaterial?(r(x,g),y(x,g)):g.isMeshNormalMaterial?r(x,g):g.isLineBasicMaterial?(o(x,g),g.isLineDashedMaterial&&l(x,g)):g.isPointsMaterial?a(x,g,E,T):g.isSpriteMaterial?h(x,g):g.isShadowMaterial?(x.color.value.copy(g.color),x.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(x,g){x.opacity.value=g.opacity,g.color&&x.diffuse.value.copy(g.color),g.emissive&&x.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(x.map.value=g.map,t(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.bumpMap&&(x.bumpMap.value=g.bumpMap,t(g.bumpMap,x.bumpMapTransform),x.bumpScale.value=g.bumpScale,g.side===un&&(x.bumpScale.value*=-1)),g.normalMap&&(x.normalMap.value=g.normalMap,t(g.normalMap,x.normalMapTransform),x.normalScale.value.copy(g.normalScale),g.side===un&&x.normalScale.value.negate()),g.displacementMap&&(x.displacementMap.value=g.displacementMap,t(g.displacementMap,x.displacementMapTransform),x.displacementScale.value=g.displacementScale,x.displacementBias.value=g.displacementBias),g.emissiveMap&&(x.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,x.emissiveMapTransform)),g.specularMap&&(x.specularMap.value=g.specularMap,t(g.specularMap,x.specularMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest);let E=e.get(g),T=E.envMap,_=E.envMapRotation;T&&(x.envMap.value=T,x.envMapRotation.value.setFromMatrix4(F1.makeRotationFromEuler(_)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Jm),x.reflectivity.value=g.reflectivity,x.ior.value=g.ior,x.refractionRatio.value=g.refractionRatio),g.lightMap&&(x.lightMap.value=g.lightMap,x.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,x.lightMapTransform)),g.aoMap&&(x.aoMap.value=g.aoMap,x.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,x.aoMapTransform))}function o(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,g.map&&(x.map.value=g.map,t(g.map,x.mapTransform))}function l(x,g){x.dashSize.value=g.dashSize,x.totalSize.value=g.dashSize+g.gapSize,x.scale.value=g.scale}function a(x,g,E,T){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.size.value=g.size*E,x.scale.value=T*.5,g.map&&(x.map.value=g.map,t(g.map,x.uvTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function h(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.rotation.value=g.rotation,g.map&&(x.map.value=g.map,t(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function u(x,g){x.specular.value.copy(g.specular),x.shininess.value=Math.max(g.shininess,1e-4)}function d(x,g){g.gradientMap&&(x.gradientMap.value=g.gradientMap)}function c(x,g){x.metalness.value=g.metalness,g.metalnessMap&&(x.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,x.metalnessMapTransform)),x.roughness.value=g.roughness,g.roughnessMap&&(x.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,x.roughnessMapTransform)),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)}function f(x,g,E){x.ior.value=g.ior,g.sheen>0&&(x.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),x.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(x.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,x.sheenColorMapTransform)),g.sheenRoughnessMap&&(x.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,x.sheenRoughnessMapTransform))),g.clearcoat>0&&(x.clearcoat.value=g.clearcoat,x.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(x.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,x.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(x.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===un&&x.clearcoatNormalScale.value.negate())),g.dispersion>0&&(x.dispersion.value=g.dispersion),g.iridescence>0&&(x.iridescence.value=g.iridescence,x.iridescenceIOR.value=g.iridescenceIOR,x.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(x.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,x.iridescenceMapTransform)),g.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),g.transmission>0&&(x.transmission.value=g.transmission,x.transmissionSamplerMap.value=E.texture,x.transmissionSamplerSize.value.set(E.width,E.height),g.transmissionMap&&(x.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,x.transmissionMapTransform)),x.thickness.value=g.thickness,g.thicknessMap&&(x.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=g.attenuationDistance,x.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(x.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(x.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=g.specularIntensity,x.specularColor.value.copy(g.specularColor),g.specularColorMap&&(x.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,x.specularColorMapTransform)),g.specularIntensityMap&&(x.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,x.specularIntensityMapTransform))}function p(x,g){g.matcap&&(x.matcap.value=g.matcap)}function y(x,g){let E=e.get(g).light;x.referencePosition.value.setFromMatrixPosition(E.matrixWorld),x.nearDistance.value=E.shadow.camera.near,x.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function O1(n,e,t,i){let s={},r={},o=[],l=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function a(_,R){let b=R.program;i.uniformBlockBinding(_,b)}function h(_,R){let b=s[_.id];b===void 0&&(x(_),b=u(_),s[_.id]=b,_.addEventListener("dispose",E));let M=R.program;i.updateUBOMapping(_,M);let v=e.render.frame;r[_.id]!==v&&(c(_),r[_.id]=v)}function u(_){let R=d();_.__bindingPointIndex=R;let b=n.createBuffer(),M=_.__size,v=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,M,v),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,R,b),b}function d(){for(let _=0;_<l;_++)if(o.indexOf(_)===-1)return o.push(_),_;return rt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function c(_){let R=s[_.id],b=_.uniforms,M=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,R);for(let v=0,w=b.length;v<w;v++){let D=b[v];if(Array.isArray(D))for(let N=0,O=D.length;N<O;N++)f(D[N],v,N,M);else f(D,v,0,M)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(_,R,b,M){if(y(_,R,b,M)===!0){let v=_.__offset,w=_.value;if(Array.isArray(w)){let D=0;for(let N=0;N<w.length;N++){let O=w[N],J=g(O);p(O,_.__data,D),typeof O!="number"&&typeof O!="boolean"&&!O.isMatrix3&&!ArrayBuffer.isView(O)&&(D+=J.storage/Float32Array.BYTES_PER_ELEMENT)}}else p(w,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,v,_.__data)}}function p(_,R,b){typeof _=="number"||typeof _=="boolean"?R[0]=_:_.isMatrix3?(R[0]=_.elements[0],R[1]=_.elements[1],R[2]=_.elements[2],R[3]=0,R[4]=_.elements[3],R[5]=_.elements[4],R[6]=_.elements[5],R[7]=0,R[8]=_.elements[6],R[9]=_.elements[7],R[10]=_.elements[8],R[11]=0):ArrayBuffer.isView(_)?R.set(new _.constructor(_.buffer,_.byteOffset,R.length)):_.toArray(R,b)}function y(_,R,b,M){let v=_.value,w=R+"_"+b;if(M[w]===void 0)return typeof v=="number"||typeof v=="boolean"?M[w]=v:ArrayBuffer.isView(v)?M[w]=v.slice():M[w]=v.clone(),!0;{let D=M[w];if(typeof v=="number"||typeof v=="boolean"){if(D!==v)return M[w]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(D.equals(v)===!1)return D.copy(v),!0}}return!1}function x(_){let R=_.uniforms,b=0,M=16;for(let w=0,D=R.length;w<D;w++){let N=Array.isArray(R[w])?R[w]:[R[w]];for(let O=0,J=N.length;O<J;O++){let ne=N[O],X=Array.isArray(ne.value)?ne.value:[ne.value];for(let Q=0,Y=X.length;Q<Y;Q++){let ae=X[Q],ge=g(ae),be=b%M,_e=be%ge.boundary,re=be+_e;b+=_e,re!==0&&M-re<ge.storage&&(b+=M-re),ne.__data=new Float32Array(ge.storage/Float32Array.BYTES_PER_ELEMENT),ne.__offset=b,b+=ge.storage}}}let v=b%M;return v>0&&(b+=M-v),_.__size=b,_.__cache={},this}function g(_){let R={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(R.boundary=4,R.storage=4):_.isVector2?(R.boundary=8,R.storage=8):_.isVector3||_.isColor?(R.boundary=16,R.storage=12):_.isVector4?(R.boundary=16,R.storage=16):_.isMatrix3?(R.boundary=48,R.storage=48):_.isMatrix4?(R.boundary=64,R.storage=64):_.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(R.boundary=16,R.storage=_.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",_),R}function E(_){let R=_.target;R.removeEventListener("dispose",E);let b=o.indexOf(R.__bindingPointIndex);o.splice(b,1),n.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function T(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:a,update:h,dispose:T}}var k1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ei=null;function H1(){return Ei===null&&(Ei=new cs(k1,16,16,vs,_n),Ei.name="DFG_LUT",Ei.minFilter=Qt,Ei.magFilter=Qt,Ei.wrapS=Xn,Ei.wrapT=Xn,Ei.generateMipmaps=!1,Ei.needsUpdate=!0),Ei}var nh=class{constructor(e={}){let{canvas:t=um(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:c=!1,outputBufferType:f=Cn}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let y=f,x=new Set([vc,yc,xc]),g=new Set([Cn,ri,$r,jr,pc,mc]),E=new Uint32Array(4),T=new Int32Array(4),_=new U,R=null,b=null,M=[],v=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,N=!1,O=null,J=null,ne=null,X=null;this._outputColorSpace=Vt;let Q=0,Y=0,ae=null,ge=-1,be=null,_e=new At,re=new At,we=null,ke=new Ie(0),ue=0,q=t.width,L=t.height,k=1,ee=null,xe=null,ye=new At(0,0,q,L),Ge=new At(0,0,q,L),ze=!1,he=new kr,me=!1,le=!1,j=new at,de=new U,Ue=new At,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ce=!1;function P(){return ae===null?k:1}let S=i;function V(I,W){return t.getContext(I,W)}try{let I={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"185"}`),t.addEventListener("webglcontextlost",Kt,!1),t.addEventListener("webglcontextrestored",Ut,!1),t.addEventListener("webglcontextcreationerror",li,!1),S===null){let W="webgl2";if(S=V(W,I),S===null)throw V(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(I){throw rt("WebGLRenderer: "+I.message),I}let te,C,m,A,z,F,G,ce,Z,se,Me,Te,Ee,Ae,Xe,$e,dt,H,Pe,fe,De,Oe,ve;function je(){te=new Z_(S),te.init(),De=new N1(S,te),C=new k_(S,te,e,De),m=new L1(S,te),C.reversedDepthBuffer&&c&&m.buffers.depth.setReversed(!0),J=S.createFramebuffer(),ne=S.createFramebuffer(),X=S.createFramebuffer(),A=new $_(S),z=new y1,F=new D1(S,te,m,z,C,De,A),G=new Y_(D),ce=new ty(S),Oe=new B_(S,ce),Z=new K_(S,ce,A,Oe),se=new Q_(S,Z,ce,Oe,A),H=new j_(S,C,F),Xe=new H_(z),Me=new x1(D,G,te,C,Oe,Xe),Te=new B1(D,z),Ee=new _1,Ae=new w1(te),dt=new F_(D,G,m,se,p,a),$e=new P1(D,se,C),ve=new O1(S,A,C,m),Pe=new O_(S,te,A),fe=new J_(S,te,A),A.programs=Me.programs,D.capabilities=C,D.extensions=te,D.properties=z,D.renderLists=Ee,D.shadowMap=$e,D.state=m,D.info=A}je(),y!==Cn&&(w=new tM(y,t.width,t.height,l,s,r));let Ye=new dd(D,S);this.xr=Ye,this.getContext=function(){return S},this.getContextAttributes=function(){return S.getContextAttributes()},this.forceContextLoss=function(){let I=te.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=te.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(I){I!==void 0&&(k=I,this.setSize(q,L,!1))},this.getSize=function(I){return I.set(q,L)},this.setSize=function(I,W,ie=!0){if(Ye.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}q=I,L=W,t.width=Math.floor(I*k),t.height=Math.floor(W*k),ie===!0&&(t.style.width=I+"px",t.style.height=W+"px"),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,I,W)},this.getDrawingBufferSize=function(I){return I.set(q*k,L*k).floor()},this.setDrawingBufferSize=function(I,W,ie){q=I,L=W,k=ie,t.width=Math.floor(I*ie),t.height=Math.floor(W*ie),this.setViewport(0,0,I,W)},this.setEffects=function(I){if(y===Cn){rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let W=0;W<I.length;W++)if(I[W].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(_e)},this.getViewport=function(I){return I.copy(ye)},this.setViewport=function(I,W,ie,K){I.isVector4?ye.set(I.x,I.y,I.z,I.w):ye.set(I,W,ie,K),m.viewport(_e.copy(ye).multiplyScalar(k).round())},this.getScissor=function(I){return I.copy(Ge)},this.setScissor=function(I,W,ie,K){I.isVector4?Ge.set(I.x,I.y,I.z,I.w):Ge.set(I,W,ie,K),m.scissor(re.copy(Ge).multiplyScalar(k).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(I){m.setScissorTest(ze=I)},this.setOpaqueSort=function(I){ee=I},this.setTransparentSort=function(I){xe=I},this.getClearColor=function(I){return I.copy(dt.getClearColor())},this.setClearColor=function(){dt.setClearColor(...arguments)},this.getClearAlpha=function(){return dt.getClearAlpha()},this.setClearAlpha=function(){dt.setClearAlpha(...arguments)},this.clear=function(I=!0,W=!0,ie=!0){let K=0;if(I){let $=!1;if(ae!==null){let Be=ae.texture.format;$=x.has(Be)}if($){let Be=ae.texture.type,qe=g.has(Be),Fe=dt.getClearColor(),Ze=dt.getClearAlpha(),Qe=Fe.r,ft=Fe.g,yt=Fe.b;qe?(E[0]=Qe,E[1]=ft,E[2]=yt,E[3]=Ze,S.clearBufferuiv(S.COLOR,0,E)):(T[0]=Qe,T[1]=ft,T[2]=yt,T[3]=Ze,S.clearBufferiv(S.COLOR,0,T))}else K|=S.COLOR_BUFFER_BIT}W&&(K|=S.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ie&&(K|=S.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&S.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),O=I},this.dispose=function(){t.removeEventListener("webglcontextlost",Kt,!1),t.removeEventListener("webglcontextrestored",Ut,!1),t.removeEventListener("webglcontextcreationerror",li,!1),dt.dispose(),Ee.dispose(),Ae.dispose(),z.dispose(),G.dispose(),se.dispose(),Oe.dispose(),ve.dispose(),Me.dispose(),Ye.dispose(),Ye.removeEventListener("sessionstart",Nf),Ye.removeEventListener("sessionend",zf),Rs.stop()};function Kt(I){I.preventDefault(),Oo("WebGLRenderer: Context Lost."),N=!0}function Ut(){Oo("WebGLRenderer: Context Restored."),N=!1;let I=A.autoReset,W=$e.enabled,ie=$e.autoUpdate,K=$e.needsUpdate,$=$e.type;je(),A.autoReset=I,$e.enabled=W,$e.autoUpdate=ie,$e.needsUpdate=K,$e.type=$}function li(I){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function ci(I){let W=I.target;W.removeEventListener("dispose",ci),vg(W)}function vg(I){_g(I),z.remove(I)}function _g(I){let W=z.get(I).programs;W!==void 0&&(W.forEach(function(ie){Me.releaseProgram(ie)}),I.isShaderMaterial&&Me.releaseShaderCache(I))}this.renderBufferDirect=function(I,W,ie,K,$,Be){W===null&&(W=Re);let qe=$.isMesh&&$.matrixWorld.determinantAffine()<0,Fe=Eg(I,W,ie,K,$);m.setMaterial(K,qe);let Ze=ie.index,Qe=1;if(K.wireframe===!0){if(Ze=Z.getWireframeAttribute(ie),Ze===void 0)return;Qe=2}let ft=ie.drawRange,yt=ie.attributes.position,tt=ft.start*Qe,Pt=(ft.start+ft.count)*Qe;Be!==null&&(tt=Math.max(tt,Be.start*Qe),Pt=Math.min(Pt,(Be.start+Be.count)*Qe)),Ze!==null?(tt=Math.max(tt,0),Pt=Math.min(Pt,Ze.count)):yt!=null&&(tt=Math.max(tt,0),Pt=Math.min(Pt,yt.count));let $t=Pt-tt;if($t<0||$t===1/0)return;Oe.setup($,K,Fe,ie,Ze);let Jt,Lt=Pe;if(Ze!==null&&(Jt=ce.get(Ze),Lt=fe,Lt.setIndex(Jt)),$.isMesh)K.wireframe===!0?(m.setLineWidth(K.wireframeLinewidth*P()),Lt.setMode(S.LINES)):Lt.setMode(S.TRIANGLES);else if($.isLine){let mn=K.linewidth;mn===void 0&&(mn=1),m.setLineWidth(mn*P()),$.isLineSegments?Lt.setMode(S.LINES):$.isLineLoop?Lt.setMode(S.LINE_LOOP):Lt.setMode(S.LINE_STRIP)}else $.isPoints?Lt.setMode(S.POINTS):$.isSprite&&Lt.setMode(S.TRIANGLES);if($.isBatchedMesh)if(te.get("WEBGL_multi_draw"))Lt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let mn=$._multiDrawStarts,We=$._multiDrawCounts,Dn=$._multiDrawCount,Et=Ze?ce.get(Ze).bytesPerElement:1,Vn=z.get(K).currentProgram.getUniforms();for(let hi=0;hi<Dn;hi++)Vn.setValue(S,"_gl_DrawID",hi),Lt.render(mn[hi]/Et,We[hi])}else if($.isInstancedMesh)Lt.renderInstances(tt,$t,$.count);else if(ie.isInstancedBufferGeometry){let mn=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,We=Math.min(ie.instanceCount,mn);Lt.renderInstances(tt,$t,We)}else Lt.render(tt,$t)};function Df(I,W,ie){I.transparent===!0&&I.side===Ht&&I.forceSinglePass===!1?(I.side=un,I.needsUpdate=!0,$a(I,W,ie),I.side=ni,I.needsUpdate=!0,$a(I,W,ie),I.side=Ht):$a(I,W,ie)}this.compile=function(I,W,ie=null){ie===null&&(ie=I),b=Ae.get(ie),b.init(W),v.push(b),ie.traverseVisible(function($){$.isLight&&$.layers.test(W.layers)&&(b.pushLight($),$.castShadow&&b.pushShadow($))}),I!==ie&&I.traverseVisible(function($){$.isLight&&$.layers.test(W.layers)&&(b.pushLight($),$.castShadow&&b.pushShadow($))}),b.setupLights();let K=new Set;return I.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Be=$.material;if(Be)if(Array.isArray(Be))for(let qe=0;qe<Be.length;qe++){let Fe=Be[qe];Df(Fe,ie,$),K.add(Fe)}else Df(Be,ie,$),K.add(Be)}),b=v.pop(),K},this.compileAsync=function(I,W,ie=null){let K=this.compile(I,W,ie);return new Promise($=>{function Be(){if(K.forEach(function(qe){z.get(qe).currentProgram.isReady()&&K.delete(qe)}),K.size===0){$(I);return}setTimeout(Be,10)}te.get("KHR_parallel_shader_compile")!==null?Be():setTimeout(Be,10)})};let zh=null;function Mg(I){zh&&zh(I)}function Nf(){Rs.stop()}function zf(){Rs.start()}let Rs=new Wm;Rs.setAnimationLoop(Mg),typeof self!="undefined"&&Rs.setContext(self),this.setAnimationLoop=function(I){zh=I,Ye.setAnimationLoop(I),I===null?Rs.stop():Rs.start()},Ye.addEventListener("sessionstart",Nf),Ye.addEventListener("sessionend",zf),this.render=function(I,W){if(W!==void 0&&W.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;O!==null&&O.renderStart(I,W);let ie=Ye.enabled===!0&&Ye.isPresenting===!0,K=w!==null&&(ae===null||ie)&&w.begin(D,ae);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),Ye.enabled===!0&&Ye.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(Ye.cameraAutoUpdate===!0&&Ye.updateCamera(W),W=Ye.getCamera()),I.isScene===!0&&I.onBeforeRender(D,I,W,ae),b=Ae.get(I,v.length),b.init(W),b.state.textureUnits=F.getTextureUnits(),v.push(b),j.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),he.setFromProjectionMatrix(j,ti,W.reversedDepth),le=this.localClippingEnabled,me=Xe.init(this.clippingPlanes,le),R=Ee.get(I,M.length),R.init(),M.push(R),Ye.enabled===!0&&Ye.isPresenting===!0){let qe=D.xr.getDepthSensingMesh();qe!==null&&Uh(qe,W,-1/0,D.sortObjects)}Uh(I,W,0,D.sortObjects),R.finish(),D.sortObjects===!0&&R.sort(ee,xe,W.reversedDepth),Ce=Ye.enabled===!1||Ye.isPresenting===!1||Ye.hasDepthSensing()===!1,Ce&&dt.addToRenderList(R,I),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),me===!0&&Xe.beginShadows();let $=b.state.shadowsArray;if($e.render($,I,W),me===!0&&Xe.endShadows(),(K&&w.hasRenderPass())===!1){let qe=R.opaque,Fe=R.transmissive;if(b.setupLights(),W.isArrayCamera){let Ze=W.cameras;if(Fe.length>0)for(let Qe=0,ft=Ze.length;Qe<ft;Qe++){let yt=Ze[Qe];Ff(qe,Fe,I,yt)}Ce&&dt.render(I);for(let Qe=0,ft=Ze.length;Qe<ft;Qe++){let yt=Ze[Qe];Uf(R,I,yt,yt.viewport)}}else Fe.length>0&&Ff(qe,Fe,I,W),Ce&&dt.render(I),Uf(R,I,W)}ae!==null&&Y===0&&(F.updateMultisampleRenderTarget(ae),F.updateRenderTargetMipmap(ae)),K&&w.end(D),I.isScene===!0&&I.onAfterRender(D,I,W),Oe.resetDefaultState(),ge=-1,be=null,v.pop(),v.length>0?(b=v[v.length-1],F.setTextureUnits(b.state.textureUnits),me===!0&&Xe.setGlobalState(D.clippingPlanes,b.state.camera)):b=null,M.pop(),M.length>0?R=M[M.length-1]:R=null,O!==null&&O.renderEnd()};function Uh(I,W,ie,K){if(I.visible===!1)return;if(I.layers.test(W.layers)){if(I.isGroup)ie=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(W);else if(I.isLightProbeGrid)b.pushLightProbeGrid(I);else if(I.isLight)b.pushLight(I),I.castShadow&&b.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||he.intersectsSprite(I)){K&&Ue.setFromMatrixPosition(I.matrixWorld).applyMatrix4(j);let qe=se.update(I),Fe=I.material;Fe.visible&&R.push(I,qe,Fe,ie,Ue.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||he.intersectsObject(I))){let qe=se.update(I),Fe=I.material;if(K&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Ue.copy(I.boundingSphere.center)):(qe.boundingSphere===null&&qe.computeBoundingSphere(),Ue.copy(qe.boundingSphere.center)),Ue.applyMatrix4(I.matrixWorld).applyMatrix4(j)),Array.isArray(Fe)){let Ze=qe.groups;for(let Qe=0,ft=Ze.length;Qe<ft;Qe++){let yt=Ze[Qe],tt=Fe[yt.materialIndex];tt&&tt.visible&&R.push(I,qe,tt,ie,Ue.z,yt)}}else Fe.visible&&R.push(I,qe,Fe,ie,Ue.z,null)}}let Be=I.children;for(let qe=0,Fe=Be.length;qe<Fe;qe++)Uh(Be[qe],W,ie,K)}function Uf(I,W,ie,K){let{opaque:$,transmissive:Be,transparent:qe}=I;b.setupLightsView(ie),me===!0&&Xe.setGlobalState(D.clippingPlanes,ie),K&&m.viewport(_e.copy(K)),$.length>0&&Ja($,W,ie),Be.length>0&&Ja(Be,W,ie),qe.length>0&&Ja(qe,W,ie),m.buffers.depth.setTest(!0),m.buffers.depth.setMask(!0),m.buffers.color.setMask(!0),m.setPolygonOffset(!1)}function Ff(I,W,ie,K){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[K.id]===void 0){let tt=te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[K.id]=new an(1,1,{generateMipmaps:!0,type:tt?_n:Cn,minFilter:si,samples:Math.max(4,C.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:gt.workingColorSpace})}let Be=b.state.transmissionRenderTarget[K.id],qe=K.viewport||_e;Be.setSize(qe.z*D.transmissionResolutionScale,qe.w*D.transmissionResolutionScale);let Fe=D.getRenderTarget(),Ze=D.getActiveCubeFace(),Qe=D.getActiveMipmapLevel();D.setRenderTarget(Be),D.getClearColor(ke),ue=D.getClearAlpha(),ue<1&&D.setClearColor(16777215,.5),D.clear(),Ce&&dt.render(ie);let ft=D.toneMapping;D.toneMapping=ii;let yt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),b.setupLightsView(K),me===!0&&Xe.setGlobalState(D.clippingPlanes,K),Ja(I,ie,K),F.updateMultisampleRenderTarget(Be),F.updateRenderTargetMipmap(Be),te.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let Pt=0,$t=W.length;Pt<$t;Pt++){let Jt=W[Pt],{object:Lt,geometry:mn,material:We,group:Dn}=Jt;if(We.side===Ht&&Lt.layers.test(K.layers)){let Et=We.side;We.side=un,We.needsUpdate=!0,Bf(Lt,ie,K,mn,We,Dn),We.side=Et,We.needsUpdate=!0,tt=!0}}tt===!0&&(F.updateMultisampleRenderTarget(Be),F.updateRenderTargetMipmap(Be))}D.setRenderTarget(Fe,Ze,Qe),D.setClearColor(ke,ue),yt!==void 0&&(K.viewport=yt),D.toneMapping=ft}function Ja(I,W,ie){let K=W.isScene===!0?W.overrideMaterial:null;for(let $=0,Be=I.length;$<Be;$++){let qe=I[$],{object:Fe,geometry:Ze,group:Qe}=qe,ft=qe.material;ft.allowOverride===!0&&K!==null&&(ft=K),Fe.layers.test(ie.layers)&&Bf(Fe,W,ie,Ze,ft,Qe)}}function Bf(I,W,ie,K,$,Be){I.onBeforeRender(D,W,ie,K,$,Be),I.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),$.onBeforeRender(D,W,ie,K,I,Be),$.transparent===!0&&$.side===Ht&&$.forceSinglePass===!1?($.side=un,$.needsUpdate=!0,D.renderBufferDirect(ie,W,K,$,I,Be),$.side=ni,$.needsUpdate=!0,D.renderBufferDirect(ie,W,K,$,I,Be),$.side=Ht):D.renderBufferDirect(ie,W,K,$,I,Be),I.onAfterRender(D,W,ie,K,$,Be)}function $a(I,W,ie){W.isScene!==!0&&(W=Re);let K=z.get(I),$=b.state.lights,Be=b.state.shadowsArray,qe=$.state.version,Fe=Me.getParameters(I,$.state,Be,W,ie,b.state.lightProbeGridArray),Ze=Me.getProgramCacheKey(Fe),Qe=K.programs;K.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?W.environment:null,K.fog=W.fog;let ft=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;K.envMap=G.get(I.envMap||K.environment,ft),K.envMapRotation=K.environment!==null&&I.envMap===null?W.environmentRotation:I.envMapRotation,Qe===void 0&&(I.addEventListener("dispose",ci),Qe=new Map,K.programs=Qe);let yt=Qe.get(Ze);if(yt!==void 0){if(K.currentProgram===yt&&K.lightsStateVersion===qe)return kf(I,Fe),yt}else Fe.uniforms=Me.getUniforms(I),O!==null&&I.isNodeMaterial&&O.build(I,ie,Fe),I.onBeforeCompile(Fe,D),yt=Me.acquireProgram(Fe,Ze),Qe.set(Ze,yt),K.uniforms=Fe.uniforms;let tt=K.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(tt.clippingPlanes=Xe.uniform),kf(I,Fe),K.needsLights=Sg(I),K.lightsStateVersion=qe,K.needsLights&&(tt.ambientLightColor.value=$.state.ambient,tt.lightProbe.value=$.state.probe,tt.directionalLights.value=$.state.directional,tt.directionalLightShadows.value=$.state.directionalShadow,tt.spotLights.value=$.state.spot,tt.spotLightShadows.value=$.state.spotShadow,tt.rectAreaLights.value=$.state.rectArea,tt.ltc_1.value=$.state.rectAreaLTC1,tt.ltc_2.value=$.state.rectAreaLTC2,tt.pointLights.value=$.state.point,tt.pointLightShadows.value=$.state.pointShadow,tt.hemisphereLights.value=$.state.hemi,tt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,tt.spotLightMatrix.value=$.state.spotLightMatrix,tt.spotLightMap.value=$.state.spotLightMap,tt.pointShadowMatrix.value=$.state.pointShadowMatrix),K.lightProbeGrid=b.state.lightProbeGridArray.length>0,K.currentProgram=yt,K.uniformsList=null,yt}function Of(I){if(I.uniformsList===null){let W=I.currentProgram.getUniforms();I.uniformsList=no.seqWithValue(W.seq,I.uniforms)}return I.uniformsList}function kf(I,W){let ie=z.get(I);ie.outputColorSpace=W.outputColorSpace,ie.batching=W.batching,ie.batchingColor=W.batchingColor,ie.instancing=W.instancing,ie.instancingColor=W.instancingColor,ie.instancingMorph=W.instancingMorph,ie.skinning=W.skinning,ie.morphTargets=W.morphTargets,ie.morphNormals=W.morphNormals,ie.morphColors=W.morphColors,ie.morphTargetsCount=W.morphTargetsCount,ie.numClippingPlanes=W.numClippingPlanes,ie.numIntersection=W.numClipIntersection,ie.vertexAlphas=W.vertexAlphas,ie.vertexTangents=W.vertexTangents,ie.toneMapping=W.toneMapping}function bg(I,W){if(I.length===0)return null;if(I.length===1)return I[0].texture!==null?I[0]:null;_.setFromMatrixPosition(W.matrixWorld);for(let ie=0,K=I.length;ie<K;ie++){let $=I[ie];if($.texture!==null&&$.boundingBox.containsPoint(_))return $}return null}function Eg(I,W,ie,K,$){W.isScene!==!0&&(W=Re),F.resetTextureUnits();let Be=W.fog,qe=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?W.environment:null,Fe=ae===null?D.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:gt.workingColorSpace,Ze=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,Qe=G.get(K.envMap||qe,Ze),ft=K.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,yt=!!ie.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),tt=!!ie.morphAttributes.position,Pt=!!ie.morphAttributes.normal,$t=!!ie.morphAttributes.color,Jt=ii;K.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(Jt=D.toneMapping);let Lt=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,mn=Lt!==void 0?Lt.length:0,We=z.get(K),Dn=b.state.lights;if(me===!0&&(le===!0||I!==be)){let Ft=I===be&&K.id===ge;Xe.setState(K,I,Ft)}let Et=!1;K.version===We.__version?(We.needsLights&&We.lightsStateVersion!==Dn.state.version||We.outputColorSpace!==Fe||$.isBatchedMesh&&We.batching===!1||!$.isBatchedMesh&&We.batching===!0||$.isBatchedMesh&&We.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&We.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&We.instancing===!1||!$.isInstancedMesh&&We.instancing===!0||$.isSkinnedMesh&&We.skinning===!1||!$.isSkinnedMesh&&We.skinning===!0||$.isInstancedMesh&&We.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&We.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&We.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&We.instancingMorph===!1&&$.morphTexture!==null||We.envMap!==Qe||K.fog===!0&&We.fog!==Be||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==Xe.numPlanes||We.numIntersection!==Xe.numIntersection)||We.vertexAlphas!==ft||We.vertexTangents!==yt||We.morphTargets!==tt||We.morphNormals!==Pt||We.morphColors!==$t||We.toneMapping!==Jt||We.morphTargetsCount!==mn||!!We.lightProbeGrid!=b.state.lightProbeGridArray.length>0)&&(Et=!0):(Et=!0,We.__version=K.version);let Vn=We.currentProgram;Et===!0&&(Vn=$a(K,W,$),O&&K.isNodeMaterial&&O.onUpdateProgram(K,Vn,We));let hi=!1,ji=!1,dr=!1,Dt=Vn.getUniforms(),jt=We.uniforms;if(m.useProgram(Vn.program)&&(hi=!0,ji=!0,dr=!0),K.id!==ge&&(ge=K.id,ji=!0),We.needsLights){let Ft=bg(b.state.lightProbeGridArray,$);We.lightProbeGrid!==Ft&&(We.lightProbeGrid=Ft,ji=!0)}if(hi||be!==I){m.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Dt.setValue(S,"projectionMatrix",I.projectionMatrix),Dt.setValue(S,"viewMatrix",I.matrixWorldInverse);let es=Dt.map.cameraPosition;es!==void 0&&es.setValue(S,de.setFromMatrixPosition(I.matrixWorld)),C.logarithmicDepthBuffer&&Dt.setValue(S,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Dt.setValue(S,"isOrthographic",I.isOrthographicCamera===!0),be!==I&&(be=I,ji=!0,dr=!0)}if(We.needsLights&&(Dn.state.directionalShadowMap.length>0&&Dt.setValue(S,"directionalShadowMap",Dn.state.directionalShadowMap,F),Dn.state.spotShadowMap.length>0&&Dt.setValue(S,"spotShadowMap",Dn.state.spotShadowMap,F),Dn.state.pointShadowMap.length>0&&Dt.setValue(S,"pointShadowMap",Dn.state.pointShadowMap,F)),$.isSkinnedMesh){Dt.setOptional(S,$,"bindMatrix"),Dt.setOptional(S,$,"bindMatrixInverse");let Ft=$.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),Dt.setValue(S,"boneTexture",Ft.boneTexture,F))}$.isBatchedMesh&&(Dt.setOptional(S,$,"batchingTexture"),Dt.setValue(S,"batchingTexture",$._matricesTexture,F),Dt.setOptional(S,$,"batchingIdTexture"),Dt.setValue(S,"batchingIdTexture",$._indirectTexture,F),Dt.setOptional(S,$,"batchingColorTexture"),$._colorsTexture!==null&&Dt.setValue(S,"batchingColorTexture",$._colorsTexture,F));let Qi=ie.morphAttributes;if((Qi.position!==void 0||Qi.normal!==void 0||Qi.color!==void 0)&&H.update($,ie,Vn),(ji||We.receiveShadow!==$.receiveShadow)&&(We.receiveShadow=$.receiveShadow,Dt.setValue(S,"receiveShadow",$.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&W.environment!==null&&(jt.envMapIntensity.value=W.environmentIntensity),jt.dfgLUT!==void 0&&(jt.dfgLUT.value=H1()),ji){if(Dt.setValue(S,"toneMappingExposure",D.toneMappingExposure),We.needsLights&&Tg(jt,dr),Be&&K.fog===!0&&Te.refreshFogUniforms(jt,Be),Te.refreshMaterialUniforms(jt,K,k,L,b.state.transmissionRenderTarget[I.id]),We.needsLights&&We.lightProbeGrid){let Ft=We.lightProbeGrid;jt.probesSH.value=Ft.texture,jt.probesMin.value.copy(Ft.boundingBox.min),jt.probesMax.value.copy(Ft.boundingBox.max),jt.probesResolution.value.copy(Ft.resolution)}no.upload(S,Of(We),jt,F)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(no.upload(S,Of(We),jt,F),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Dt.setValue(S,"center",$.center),Dt.setValue(S,"modelViewMatrix",$.modelViewMatrix),Dt.setValue(S,"normalMatrix",$.normalMatrix),Dt.setValue(S,"modelMatrix",$.matrixWorld),K.uniformsGroups!==void 0){let Ft=K.uniformsGroups;for(let es=0,fr=Ft.length;es<fr;es++){let Hf=Ft[es];ve.update(Hf,Vn),ve.bind(Hf,Vn)}}return Vn}function Tg(I,W){I.ambientLightColor.needsUpdate=W,I.lightProbe.needsUpdate=W,I.directionalLights.needsUpdate=W,I.directionalLightShadows.needsUpdate=W,I.pointLights.needsUpdate=W,I.pointLightShadows.needsUpdate=W,I.spotLights.needsUpdate=W,I.spotLightShadows.needsUpdate=W,I.rectAreaLights.needsUpdate=W,I.hemisphereLights.needsUpdate=W}function Sg(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return ae},this.setRenderTargetTextures=function(I,W,ie){let K=z.get(I);K.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),z.get(I.texture).__webglTexture=W,z.get(I.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:ie,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,W){let ie=z.get(I);ie.__webglFramebuffer=W,ie.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(I,W=0,ie=0){ae=I,Q=W,Y=ie;let K=null,$=!1,Be=!1;if(I){let Fe=z.get(I);if(Fe.__useDefaultFramebuffer!==void 0){m.bindFramebuffer(S.FRAMEBUFFER,Fe.__webglFramebuffer),_e.copy(I.viewport),re.copy(I.scissor),we=I.scissorTest,m.viewport(_e),m.scissor(re),m.setScissorTest(we),ge=-1;return}else if(Fe.__webglFramebuffer===void 0)F.setupRenderTarget(I);else if(Fe.__hasExternalTextures)F.rebindTextures(I,z.get(I.texture).__webglTexture,z.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let ft=I.depthTexture;if(Fe.__boundDepthTexture!==ft){if(ft!==null&&z.has(ft)&&(I.width!==ft.image.width||I.height!==ft.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(I)}}let Ze=I.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(Be=!0);let Qe=z.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Qe[W])?K=Qe[W][ie]:K=Qe[W],$=!0):I.samples>0&&F.useMultisampledRTT(I)===!1?K=z.get(I).__webglMultisampledFramebuffer:Array.isArray(Qe)?K=Qe[ie]:K=Qe,_e.copy(I.viewport),re.copy(I.scissor),we=I.scissorTest}else _e.copy(ye).multiplyScalar(k).floor(),re.copy(Ge).multiplyScalar(k).floor(),we=ze;if(ie!==0&&(K=J),m.bindFramebuffer(S.FRAMEBUFFER,K)&&m.drawBuffers(I,K),m.viewport(_e),m.scissor(re),m.setScissorTest(we),$){let Fe=z.get(I.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_CUBE_MAP_POSITIVE_X+W,Fe.__webglTexture,ie)}else if(Be){let Fe=W;for(let Ze=0;Ze<I.textures.length;Ze++){let Qe=z.get(I.textures[Ze]);S.framebufferTextureLayer(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0+Ze,Qe.__webglTexture,ie,Fe)}}else if(I!==null&&ie!==0){let Fe=z.get(I.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,Fe.__webglTexture,ie)}ge=-1},this.readRenderTargetPixels=function(I,W,ie,K,$,Be,qe,Fe=0){if(!(I&&I.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ze=z.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&qe!==void 0&&(Ze=Ze[qe]),Ze){m.bindFramebuffer(S.FRAMEBUFFER,Ze);try{let Qe=I.textures[Fe],ft=Qe.format,yt=Qe.type;if(I.textures.length>1&&S.readBuffer(S.COLOR_ATTACHMENT0+Fe),!C.textureFormatReadable(ft)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!C.textureTypeReadable(yt)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=I.width-K&&ie>=0&&ie<=I.height-$&&S.readPixels(W,ie,K,$,De.convert(ft),De.convert(yt),Be)}finally{let Qe=ae!==null?z.get(ae).__webglFramebuffer:null;m.bindFramebuffer(S.FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(I,W,ie,K,$,Be,qe,Fe=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ze=z.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&qe!==void 0&&(Ze=Ze[qe]),Ze)if(W>=0&&W<=I.width-K&&ie>=0&&ie<=I.height-$){m.bindFramebuffer(S.FRAMEBUFFER,Ze);let Qe=I.textures[Fe],ft=Qe.format,yt=Qe.type;if(I.textures.length>1&&S.readBuffer(S.COLOR_ATTACHMENT0+Fe),!C.textureFormatReadable(ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!C.textureTypeReadable(yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tt=S.createBuffer();S.bindBuffer(S.PIXEL_PACK_BUFFER,tt),S.bufferData(S.PIXEL_PACK_BUFFER,Be.byteLength,S.STREAM_READ),S.readPixels(W,ie,K,$,De.convert(ft),De.convert(yt),0);let Pt=ae!==null?z.get(ae).__webglFramebuffer:null;m.bindFramebuffer(S.FRAMEBUFFER,Pt);let $t=S.fenceSync(S.SYNC_GPU_COMMANDS_COMPLETE,0);return S.flush(),await fm(S,$t,4),S.bindBuffer(S.PIXEL_PACK_BUFFER,tt),S.getBufferSubData(S.PIXEL_PACK_BUFFER,0,Be),S.deleteBuffer(tt),S.deleteSync($t),Be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,W=null,ie=0){let K=Math.pow(2,-ie),$=Math.floor(I.image.width*K),Be=Math.floor(I.image.height*K),qe=W!==null?W.x:0,Fe=W!==null?W.y:0;F.setTexture2D(I,0),S.copyTexSubImage2D(S.TEXTURE_2D,ie,0,0,qe,Fe,$,Be),m.unbindTexture()},this.copyTextureToTexture=function(I,W,ie=null,K=null,$=0,Be=0){let qe,Fe,Ze,Qe,ft,yt,tt,Pt,$t,Jt=I.isCompressedTexture?I.mipmaps[Be]:I.image;if(ie!==null)qe=ie.max.x-ie.min.x,Fe=ie.max.y-ie.min.y,Ze=ie.isBox3?ie.max.z-ie.min.z:1,Qe=ie.min.x,ft=ie.min.y,yt=ie.isBox3?ie.min.z:0;else{let jt=Math.pow(2,-$);qe=Math.floor(Jt.width*jt),Fe=Math.floor(Jt.height*jt),I.isDataArrayTexture?Ze=Jt.depth:I.isData3DTexture?Ze=Math.floor(Jt.depth*jt):Ze=1,Qe=0,ft=0,yt=0}K!==null?(tt=K.x,Pt=K.y,$t=K.z):(tt=0,Pt=0,$t=0);let Lt=De.convert(W.format),mn=De.convert(W.type),We;W.isData3DTexture?(F.setTexture3D(W,0),We=S.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(F.setTexture2DArray(W,0),We=S.TEXTURE_2D_ARRAY):(F.setTexture2D(W,0),We=S.TEXTURE_2D),m.activeTexture(S.TEXTURE0),m.pixelStorei(S.UNPACK_FLIP_Y_WEBGL,W.flipY),m.pixelStorei(S.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),m.pixelStorei(S.UNPACK_ALIGNMENT,W.unpackAlignment);let Dn=m.getParameter(S.UNPACK_ROW_LENGTH),Et=m.getParameter(S.UNPACK_IMAGE_HEIGHT),Vn=m.getParameter(S.UNPACK_SKIP_PIXELS),hi=m.getParameter(S.UNPACK_SKIP_ROWS),ji=m.getParameter(S.UNPACK_SKIP_IMAGES);m.pixelStorei(S.UNPACK_ROW_LENGTH,Jt.width),m.pixelStorei(S.UNPACK_IMAGE_HEIGHT,Jt.height),m.pixelStorei(S.UNPACK_SKIP_PIXELS,Qe),m.pixelStorei(S.UNPACK_SKIP_ROWS,ft),m.pixelStorei(S.UNPACK_SKIP_IMAGES,yt);let dr=I.isDataArrayTexture||I.isData3DTexture,Dt=W.isDataArrayTexture||W.isData3DTexture;if(I.isDepthTexture){let jt=z.get(I),Qi=z.get(W),Ft=z.get(jt.__renderTarget),es=z.get(Qi.__renderTarget);m.bindFramebuffer(S.READ_FRAMEBUFFER,Ft.__webglFramebuffer),m.bindFramebuffer(S.DRAW_FRAMEBUFFER,es.__webglFramebuffer);for(let fr=0;fr<Ze;fr++)dr&&(S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,z.get(I).__webglTexture,$,yt+fr),S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,z.get(W).__webglTexture,Be,$t+fr)),S.blitFramebuffer(Qe,ft,qe,Fe,tt,Pt,qe,Fe,S.DEPTH_BUFFER_BIT,S.NEAREST);m.bindFramebuffer(S.READ_FRAMEBUFFER,null),m.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else if($!==0||I.isRenderTargetTexture||z.has(I)){let jt=z.get(I),Qi=z.get(W);m.bindFramebuffer(S.READ_FRAMEBUFFER,ne),m.bindFramebuffer(S.DRAW_FRAMEBUFFER,X);for(let Ft=0;Ft<Ze;Ft++)dr?S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,jt.__webglTexture,$,yt+Ft):S.framebufferTexture2D(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,jt.__webglTexture,$),Dt?S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,Qi.__webglTexture,Be,$t+Ft):S.framebufferTexture2D(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,Qi.__webglTexture,Be),$!==0?S.blitFramebuffer(Qe,ft,qe,Fe,tt,Pt,qe,Fe,S.COLOR_BUFFER_BIT,S.NEAREST):Dt?S.copyTexSubImage3D(We,Be,tt,Pt,$t+Ft,Qe,ft,qe,Fe):S.copyTexSubImage2D(We,Be,tt,Pt,Qe,ft,qe,Fe);m.bindFramebuffer(S.READ_FRAMEBUFFER,null),m.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else Dt?I.isDataTexture||I.isData3DTexture?S.texSubImage3D(We,Be,tt,Pt,$t,qe,Fe,Ze,Lt,mn,Jt.data):W.isCompressedArrayTexture?S.compressedTexSubImage3D(We,Be,tt,Pt,$t,qe,Fe,Ze,Lt,Jt.data):S.texSubImage3D(We,Be,tt,Pt,$t,qe,Fe,Ze,Lt,mn,Jt):I.isDataTexture?S.texSubImage2D(S.TEXTURE_2D,Be,tt,Pt,qe,Fe,Lt,mn,Jt.data):I.isCompressedTexture?S.compressedTexSubImage2D(S.TEXTURE_2D,Be,tt,Pt,Jt.width,Jt.height,Lt,Jt.data):S.texSubImage2D(S.TEXTURE_2D,Be,tt,Pt,qe,Fe,Lt,mn,Jt);m.pixelStorei(S.UNPACK_ROW_LENGTH,Dn),m.pixelStorei(S.UNPACK_IMAGE_HEIGHT,Et),m.pixelStorei(S.UNPACK_SKIP_PIXELS,Vn),m.pixelStorei(S.UNPACK_SKIP_ROWS,hi),m.pixelStorei(S.UNPACK_SKIP_IMAGES,ji),Be===0&&W.generateMipmaps&&S.generateMipmap(We),m.unbindTexture()},this.initRenderTarget=function(I){z.get(I).__webglFramebuffer===void 0&&F.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?F.setTextureCube(I,0):I.isData3DTexture?F.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?F.setTexture2DArray(I,0):F.setTexture2D(I,0),m.unbindTexture()},this.resetState=function(){Q=0,Y=0,ae=null,m.reset(),Oe.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}};function pd(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},l=n[0].morphTargetsRelative,a=new bt,h=0;for(let u=0;u<n.length;++u){let d=n[u],c=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),c++}if(c!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(l!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(e){let f;if(t)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;a.addGroup(h,f,u),h+=f}}if(t){let u=0,d=[];for(let c=0;c<n.length;++c){let f=n[c].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+u);u+=n[c].attributes.position.count}a.setIndex(d)}for(let u in r){let d=$m(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;a.setAttribute(u,d)}for(let u in o){let d=o[u][0].length;if(d!==0){a.morphAttributes=a.morphAttributes||{},a.morphAttributes[u]=[];for(let c=0;c<d;++c){let f=[];for(let y=0;y<o[u].length;++y)f.push(o[u][y][c]);let p=$m(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;a.morphAttributes[u].push(p)}}}return a}function $m(n){let e,t,i,s=-1,r=0;for(let h=0;h<n.length;++h){let u=n[h];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),l=new Wt(o,t,i),a=0;for(let h=0;h<n.length;++h){let u=n[h];if(u.isInterleavedBufferAttribute){let d=a/t;for(let c=0,f=u.count;c<f;c++)for(let p=0;p<t;p++){let y=u.getComponent(c,p);l.setComponent(c+d,p,y)}}else o.set(u.array,a);a+=u.count*t}return s!==void 0&&(l.gpuType=s),l}function md(n,e){if(e===Ou)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Qr||e===Pa){let t=n.getIndex();if(t===null){let o=[],l=n.getAttribute("position");if(l!==void 0){for(let a=0;a<l.count;a++)o.push(a);n.setIndex(o),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===Qr)for(let o=1;o<=i;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=n.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}function jm(n){let e=new Map,t=new Map,i=n.clone();return Qm(n,i,function(s,r){e.set(r,s),t.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),l=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=l.map(function(a){return t.get(a)}),r.bind(r.skeleton,r.bindMatrix)}),i}function Qm(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)Qm(n.children[i],e.children[i],t)}var rh=class extends Mi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new bd(t)}),this.register(function(t){return new Ed(t)}),this.register(function(t){return new Ld(t)}),this.register(function(t){return new Dd(t)}),this.register(function(t){return new Nd(t)}),this.register(function(t){return new Sd(t)}),this.register(function(t){return new wd(t)}),this.register(function(t){return new Ad(t)}),this.register(function(t){return new Rd(t)}),this.register(function(t){return new Md(t)}),this.register(function(t){return new Cd(t)}),this.register(function(t){return new Td(t)}),this.register(function(t){return new Pd(t)}),this.register(function(t){return new Id(t)}),this.register(function(t){return new vd(t)}),this.register(function(t){return new oh(t,vt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new oh(t,vt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new zd(t)})}load(e,t,i,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let h=Wi.extractUrlBase(e);o=Wi.resolveURL(h,this.path)}else o=Wi.extractUrlBase(e);this.manager.itemStart(e);let l=function(h){s?s(h):console.error(h),r.manager.itemError(e),r.manager.itemEnd(e)},a=new Zr(this.manager);a.setPath(this.path),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(h){try{r.parse(h,o,function(u){t(u),r.manager.itemEnd(e)},l)}catch(u){l(u)}},i,l)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,o={},l={},a=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(a.decode(new Uint8Array(e,0,4))===s0){try{o[vt.KHR_BINARY_GLTF]=new Ud(e)}catch(d){s&&s(d);return}r=JSON.parse(o[vt.KHR_BINARY_GLTF].content)}else r=JSON.parse(a.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let h=new Vd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});h.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let d=this.pluginCallbacks[u](h);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),l[d.name]=d,o[d.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let d=r.extensionsUsed[u],c=r.extensionsRequired||[];switch(d){case vt.KHR_MATERIALS_UNLIT:o[d]=new _d;break;case vt.KHR_DRACO_MESH_COMPRESSION:o[d]=new Fd(r,this.dracoLoader);break;case vt.KHR_TEXTURE_TRANSFORM:o[d]=new Bd;break;case vt.KHR_MESH_QUANTIZATION:o[d]=new Od;break;default:c.indexOf(d)>=0&&l[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}h.setExtensions(o),h.setPlugins(l),h.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function G1(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function tn(n,e,t){let i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}var vt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},vd=class{constructor(e){this.parser=e,this.name=vt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,a=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],h,u=new Ie(16777215);a.color!==void 0&&u.setRGB(a.color[0],a.color[1],a.color[2],Tn);let d=a.range!==void 0?a.range:0;switch(a.type){case"directional":h=new gs(u),h.target.position.set(0,0,-1),h.add(h.target);break;case"point":h=new $s(u),h.distance=d;break;case"spot":h=new ma(u),h.distance=d,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle!==void 0?a.spot.innerConeAngle:0,a.spot.outerConeAngle=a.spot.outerConeAngle!==void 0?a.spot.outerConeAngle:Math.PI/4,h.angle=a.spot.outerConeAngle,h.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,h.target.position.set(0,0,-1),h.add(h.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+a.type)}return h.position.set(0,0,0),Si(h,a),a.intensity!==void 0&&(h.intensity=a.intensity),h.name=t.createUniqueName(a.name||"light_"+e),s=Promise.resolve(h),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],l=(r.extensions&&r.extensions[this.name]||{}).light;return l===void 0?null:this._loadLight(l).then(function(a){return i._getNodeRef(t.cache,l,a)})}},_d=class{constructor(){this.name=vt.KHR_MATERIALS_UNLIT}getMaterialType(){return Je}extendParams(e,t,i){let s=[];e.color=new Ie(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Tn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,Vt))}return Promise.all(s)}},Md=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=tn(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},bd=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return tn(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let i=tn(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let r=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new pe(r,r)}return Promise.all(s)}},Ed=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return tn(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let i=tn(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},Td=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return tn(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let i=tn(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(s)}},Sd=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_SHEEN}getMaterialType(e){return tn(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let i=tn(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ie(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){let r=i.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Tn)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,Vt)),i.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(s)}},wd=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return tn(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let i=tn(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(s)}},Ad=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_VOLUME}getMaterialType(e){return tn(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let i=tn(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;let r=i.attenuationColor||[1,1,1];return t.attenuationColor=new Ie().setRGB(r[0],r[1],r[2],Tn),Promise.all(s)}},Rd=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_IOR}getMaterialType(e){return tn(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let i=tn(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Cd=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return tn(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let i=tn(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));let r=i.specularColorFactor||[1,1,1];return t.specularColor=new Ie().setRGB(r[0],r[1],r[2],Tn),i.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,Vt)),Promise.all(s)}},Id=class{constructor(e){this.parser=e,this.name=vt.EXT_MATERIALS_BUMP}getMaterialType(e){return tn(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let i=tn(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(s)}},Pd=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return tn(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let i=tn(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(s)}},Ld=class{constructor(e){this.parser=e,this.name=vt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Dd=class{constructor(e){this.parser=e,this.name=vt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],l=s.images[o.source],a=i.textureLoader;if(l.uri){let h=i.options.manager.getHandler(l.uri);h!==null&&(a=h)}return i.loadTextureImage(e,o.source,a)}},Nd=class{constructor(e){this.parser=e,this.name=vt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],l=s.images[o.source],a=i.textureLoader;if(l.uri){let h=i.options.manager.getHandler(l.uri);h!==null&&(a=h)}return i.loadTextureImage(e,o.source,a)}},oh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(l){let a=s.byteOffset||0,h=s.byteLength||0,u=s.count,d=s.byteStride,c=new Uint8Array(l,a,h);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,d,c,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*d);return o.decodeGltfBuffer(new Uint8Array(f),u,d,c,s.mode,s.filter),f})})}else return null}},zd=class{constructor(e){this.name=vt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let h of s.primitives)if(h.mode!==Kn.TRIANGLES&&h.mode!==Kn.TRIANGLE_STRIP&&h.mode!==Kn.TRIANGLE_FAN&&h.mode!==void 0)return null;let o=i.extensions[this.name].attributes,l=[],a={};for(let h in o)l.push(this.parser.getDependency("accessor",o[h]).then(u=>(a[h]=u,a[h])));return l.length<1?null:(l.push(this.parser.createNodeMesh(e)),Promise.all(l).then(h=>{let u=h.pop(),d=u.isGroup?u.children:[u],c=h[0].count,f=[];for(let p of d){let y=new at,x=new U,g=new yn,E=new U(1,1,1),T=new Vs(p.geometry,p.material,c);for(let _=0;_<c;_++)a.TRANSLATION&&x.fromBufferAttribute(a.TRANSLATION,_),a.ROTATION&&g.fromBufferAttribute(a.ROTATION,_),a.SCALE&&E.fromBufferAttribute(a.SCALE,_),T.setMatrixAt(_,y.compose(x,g,E));for(let _ in a)if(_==="_COLOR_0"){let R=a[_];T.instanceColor=new hs(R.array,R.itemSize,R.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&p.geometry.setAttribute(_,a[_]);kt.prototype.copy.call(T,p),this.parser.assignFinalMaterial(T),f.push(T)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},s0="glTF",za=12,e0={JSON:1313821514,BIN:5130562},Ud=class{constructor(e){this.name=vt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,za),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==s0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-za,r=new DataView(e,za),o=0;for(;o<s;){let l=r.getUint32(o,!0);o+=4;let a=r.getUint32(o,!0);if(o+=4,a===e0.JSON){let h=new Uint8Array(e,za+o,l);this.content=i.decode(h)}else if(a===e0.BIN){let h=za+o;this.body=e.slice(h,h+l)}o+=l}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Fd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=vt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,l={},a={},h={};for(let u in o){let d=Hd[u]||u.toLowerCase();l[d]=o[u]}for(let u in e.attributes){let d=Hd[u]||u.toLowerCase();if(o[u]!==void 0){let c=i.accessors[e.attributes[u]],f=so[c.componentType];h[d]=f.name,a[d]=c.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(d,c){s.decodeDracoFile(u,function(f){for(let p in f.attributes){let y=f.attributes[p],x=a[p];x!==void 0&&(y.normalized=x)}d(f)},l,h,Tn,c)})})}},Bd=class{constructor(){this.name=vt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Od=class{constructor(){this.name=vt.KHR_MESH_QUANTIZATION}},ah=class extends _i{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=i[r+o];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=l*2,h=l*3,u=s-t,d=(i-t)/u,c=d*d,f=c*d,p=e*h,y=p-h,x=-2*f+3*c,g=f-c,E=1-x,T=g-c+d;for(let _=0;_!==l;_++){let R=o[y+_+l],b=o[y+_+a]*u,M=o[p+_+l],v=o[p+_]*u;r[_]=E*R+T*b+x*M+g*v}return r}},V1=new yn,kd=class extends ah{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return V1.fromArray(r).normalize().toArray(r),r}},Kn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},so={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},t0={9728:Yt,9729:Qt,9984:dc,9985:Jr,9986:nr,9987:si},n0={33071:Xn,33648:Dr,10497:pi},gd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Hd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},bs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},W1={CUBICSPLINE:void 0,LINEAR:Os,STEP:Bs},xd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function X1(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new ot({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ni})),n.DefaultMaterial}function rr(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function Si(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function q1(n,e,t){let i=!1,s=!1,r=!1;for(let h=0,u=e.length;h<u;h++){let d=e[h];if(d.POSITION!==void 0&&(i=!0),d.NORMAL!==void 0&&(s=!0),d.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let o=[],l=[],a=[];for(let h=0,u=e.length;h<u;h++){let d=e[h];if(i){let c=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):n.attributes.position;o.push(c)}if(s){let c=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):n.attributes.normal;l.push(c)}if(r){let c=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):n.attributes.color;a.push(c)}}return Promise.all([Promise.all(o),Promise.all(l),Promise.all(a)]).then(function(h){let u=h[0],d=h[1],c=h[2];return i&&(n.morphAttributes.position=u),s&&(n.morphAttributes.normal=d),r&&(n.morphAttributes.color=c),n.morphTargetsRelative=!0,n})}function Y1(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Z1(n){let e,t=n.extensions&&n.extensions[vt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+yd(t.attributes):e=n.indices+":"+yd(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+yd(n.targets[i]);return e}function yd(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function Gd(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function K1(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var J1=new at,Vd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new G1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,o=-1;if(typeof navigator!="undefined"&&typeof navigator.userAgent!="undefined"){let l=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(l)===!0;let a=l.match(/Version\/(\d+)/);s=i&&a?parseInt(a[1],10):-1,r=l.indexOf("Firefox")>-1,o=r?l.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap=="undefined"||i&&s<17||r&&o<98?this.textureLoader=new ua(this.options.manager):this.textureLoader=new ga(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Zr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){let l={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:i,userData:{}};return rr(r,l,s),Si(l,s),Promise.all(i._invokeAll(function(a){return a.afterRoot&&a.afterRoot(l)})).then(function(){for(let a of l.scenes)a.updateMatrixWorld();e(l)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let l=0,a=o.length;l<a;l++)e[o[l]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(o,l)=>{let a=this.associations.get(o);a!=null&&this.associations.set(l,a);for(let[h,u]of o.children.entries())r(u,l.children[h])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[vt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){i.load(Wi.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=gd[s.type],l=so[s.componentType],a=s.normalized===!0,h=new l(s.count*o);return Promise.resolve(new Wt(h,o,a))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let l=o[0],a=gd[s.type],h=so[s.componentType],u=h.BYTES_PER_ELEMENT,d=u*a,c=s.byteOffset||0,f=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,y,x;if(f&&f!==d){let g=Math.floor(c/f),E="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,T=t.cache.get(E);T||(y=new h(l,g*f,s.count*f/u),T=new Hs(y,f/u),t.cache.add(E,T)),x=new ls(T,a,c%f/u,p)}else l===null?y=new h(s.count*a):y=new h(l,c,s.count*a),x=new Wt(y,a,p);if(s.sparse!==void 0){let g=gd.SCALAR,E=so[s.sparse.indices.componentType],T=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,R=new E(o[1],T,s.sparse.count*g),b=new h(o[2],_,s.sparse.count*a);l!==null&&(x=new Wt(x.array.slice(),x.itemSize,x.normalized)),x.normalized=!1;for(let M=0,v=R.length;M<v;M++){let w=R[M];if(x.setX(w,b[M*a]),a>=2&&x.setY(w,b[M*a+1]),a>=3&&x.setZ(w,b[M*a+2]),a>=4&&x.setW(w,b[M*a+3]),a>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}x.normalized=p}return x})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,o=t.images[r],l=this.textureLoader;if(o.uri){let a=i.manager.getHandler(o.uri);a!==null&&(l=a)}return this.loadTextureImage(e,r,l)}loadTextureImage(e,t,i){let s=this,r=this.json,o=r.textures[e],l=r.images[t],a=(l.uri||l.bufferView)+":"+o.sampler;if(this.textureCache[a])return this.textureCache[a];let h=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=o.name||l.name||"",u.name===""&&typeof l.uri=="string"&&l.uri.startsWith("data:image/")===!1&&(u.name=l.uri);let c=(r.samplers||{})[o.sampler]||{};return u.magFilter=t0[c.magFilter]||Qt,u.minFilter=t0[c.minFilter]||si,u.wrapS=n0[c.wrapS]||pi,u.wrapT=n0[c.wrapT]||pi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Yt&&u.minFilter!==Qt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[a]=h,h}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let o=s.images[e],l=self.URL||self.webkitURL,a=o.uri||"",h=!1;if(o.bufferView!==void 0)a=i.getDependency("bufferView",o.bufferView).then(function(d){h=!0;let c=new Blob([d],{type:o.mimeType});return a=l.createObjectURL(c),a});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(a).then(function(d){return new Promise(function(c,f){let p=c;t.isImageBitmapLoader===!0&&(p=function(y){let x=new on(y);x.needsUpdate=!0,c(x)}),t.load(Wi.resolveURL(d,r.path),p,void 0,f)})}).then(function(d){return h===!0&&l.revokeObjectURL(a),Si(d,o),d.userData.mimeType=o.mimeType||K1(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",a),d});return this.sourceCache[e]=u,u}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),r.extensions[vt.KHR_TEXTURE_TRANSFORM]){let l=i.extensions!==void 0?i.extensions[vt.KHR_TEXTURE_TRANSFORM]:void 0;if(l){let a=r.associations.get(o);o=r.extensions[vt.KHR_TEXTURE_TRANSFORM].extendTexture(o,l),r.associations.set(o,a)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let l="PointsMaterial:"+i.uuid,a=this.cache.get(l);a||(a=new Hr,dn.prototype.copy.call(a,i),a.color.copy(i.color),a.map=i.map,a.sizeAttenuation=!1,this.cache.add(l,a)),i=a}else if(e.isLine){let l="LineBasicMaterial:"+i.uuid,a=this.cache.get(l);a||(a=new us,dn.prototype.copy.call(a,i),a.color.copy(i.color),a.map=i.map,this.cache.add(l,a)),i=a}if(s||r||o){let l="ClonedMaterial:"+i.uuid+":";s&&(l+="derivative-tangents:"),r&&(l+="vertex-colors:"),o&&(l+="flat-shading:");let a=this.cache.get(l);a||(a=i.clone(),r&&(a.vertexColors=!0),o&&(a.flatShading=!0),s&&(a.normalScale&&(a.normalScale.y*=-1),a.clearcoatNormalScale&&(a.clearcoatNormalScale.y*=-1)),this.cache.add(l,a),this.associations.set(a,this.associations.get(i))),i=a}e.material=i}getMaterialType(){return ot}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],o,l={},a=r.extensions||{},h=[];if(a[vt.KHR_MATERIALS_UNLIT]){let d=s[vt.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),h.push(d.extendParams(l,r,t))}else{let d=r.pbrMetallicRoughness||{};if(l.color=new Ie(1,1,1),l.opacity=1,Array.isArray(d.baseColorFactor)){let c=d.baseColorFactor;l.color.setRGB(c[0],c[1],c[2],Tn),l.opacity=c[3]}d.baseColorTexture!==void 0&&h.push(t.assignTexture(l,"map",d.baseColorTexture,Vt)),l.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,l.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(h.push(t.assignTexture(l,"metalnessMap",d.metallicRoughnessTexture)),h.push(t.assignTexture(l,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(c){return c.getMaterialType&&c.getMaterialType(e)}),h.push(Promise.all(this._invokeAll(function(c){return c.extendMaterialParams&&c.extendMaterialParams(e,l)})))}r.doubleSided===!0&&(l.side=Ht);let u=r.alphaMode||xd.OPAQUE;if(u===xd.BLEND?(l.transparent=!0,l.depthWrite=!1):(l.transparent=!1,u===xd.MASK&&(l.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Je&&(h.push(t.assignTexture(l,"normalMap",r.normalTexture)),l.normalScale=new pe(1,1),r.normalTexture.scale!==void 0)){let d=r.normalTexture.scale;l.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&o!==Je&&(h.push(t.assignTexture(l,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(l.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Je){let d=r.emissiveFactor;l.emissive=new Ie().setRGB(d[0],d[1],d[2],Tn)}return r.emissiveTexture!==void 0&&o!==Je&&h.push(t.assignTexture(l,"emissiveMap",r.emissiveTexture,Vt)),Promise.all(h).then(function(){let d=new o(l);return r.name&&(d.name=r.name),Si(d,r),t.associations.set(d,{materials:e}),r.extensions&&rr(s,d,r),d})}createUniqueName(e){let t=Nt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(l){return i[vt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(l,t).then(function(a){return i0(a,l,t)})}let o=[];for(let l=0,a=e.length;l<a;l++){let h=e[l],u=Z1(h),d=s[u];if(d)o.push(d.promise);else{let c;h.extensions&&h.extensions[vt.KHR_DRACO_MESH_COMPRESSION]?c=r(h):c=i0(new bt,h,t),s[u]={primitive:h,promise:c},o.push(c)}}return Promise.all(o)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],o=r.primitives,l=[];for(let a=0,h=o.length;a<h;a++){let u=o[a].material===void 0?X1(this.cache):this.getDependency("material",o[a].material);l.push(u)}return l.push(t.loadGeometries(o)),Promise.all(l).then(function(a){let h=a.slice(0,a.length-1),u=a[a.length-1],d=[];for(let f=0,p=u.length;f<p;f++){let y=u[f],x=o[f],g,E=h[f];if(x.mode===Kn.TRIANGLES||x.mode===Kn.TRIANGLE_STRIP||x.mode===Kn.TRIANGLE_FAN||x.mode===void 0)g=r.isSkinnedMesh===!0?new qo(y,E):new B(y,E),g.isSkinnedMesh===!0&&g.normalizeSkinWeights(),x.mode===Kn.TRIANGLE_STRIP?g.geometry=md(g.geometry,Pa):x.mode===Kn.TRIANGLE_FAN&&(g.geometry=md(g.geometry,Qr));else if(x.mode===Kn.LINES)g=new Xs(y,E);else if(x.mode===Kn.LINE_STRIP)g=new Ws(y,E);else if(x.mode===Kn.LINE_LOOP)g=new Zo(y,E);else if(x.mode===Kn.POINTS)g=new Ko(y,E);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+x.mode);Object.keys(g.geometry.morphAttributes).length>0&&Y1(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),Si(g,r),x.extensions&&rr(s,g,x),t.assignFinalMaterial(g),d.push(g)}for(let f=0,p=d.length;f<p;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return r.extensions&&rr(s,d[0],r),d[0];let c=new Se;r.extensions&&rr(s,c,r),t.associations.set(c,{meshes:e});for(let f=0,p=d.length;f<p;f++)c.add(d[f]);return c})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new sn(_s.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new bi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Si(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),o=s,l=[],a=[];for(let h=0,u=o.length;h<u;h++){let d=o[h];if(d){l.push(d);let c=new at;r!==null&&c.fromArray(r.array,h*16),a.push(c)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[h])}return new Yo(l,a)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],l=[],a=[],h=[],u=[];for(let d=0,c=s.channels.length;d<c;d++){let f=s.channels[d],p=s.samplers[f.sampler],y=f.target,x=y.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,E=s.parameters!==void 0?s.parameters[p.output]:p.output;y.node!==void 0&&(o.push(this.getDependency("node",x)),l.push(this.getDependency("accessor",g)),a.push(this.getDependency("accessor",E)),h.push(p),u.push(y))}return Promise.all([Promise.all(o),Promise.all(l),Promise.all(a),Promise.all(h),Promise.all(u)]).then(function(d){let c=d[0],f=d[1],p=d[2],y=d[3],x=d[4],g=[];for(let T=0,_=c.length;T<_;T++){let R=c[T],b=f[T],M=p[T],v=y[T],w=x[T];if(R===void 0)continue;R.updateMatrix&&R.updateMatrix();let D=i._createAnimationTracks(R,b,M,v,w);if(D)for(let N=0;N<D.length;N++)g.push(D[N])}let E=new ha(r,void 0,g);return Si(E,s),E})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let o=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(l){if(l.isMesh)for(let a=0,h=s.weights.length;a<h;a++)l.morphTargetInfluences[a]=s.weights[a]}),o})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),o=[],l=s.children||[];for(let h=0,u=l.length;h<u;h++)o.push(i.getDependency("node",l[h]));let a=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),a]).then(function(h){let u=h[0],d=h[1],c=h[2];c!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(c,J1)});for(let f=0,p=d.length;f<p;f++)u.add(d[f]);if(u.userData.pivot!==void 0&&d.length>0){let f=u.userData.pivot,p=d[0];u.pivot=new U().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",l=[],a=s._invokeOne(function(h){return h.createNodeMesh&&h.createNodeMesh(e)});return a&&l.push(a),r.camera!==void 0&&l.push(s.getDependency("camera",r.camera).then(function(h){return s._getNodeRef(s.cameraCache,r.camera,h)})),s._invokeAll(function(h){return h.createNodeAttachment&&h.createNodeAttachment(e)}).forEach(function(h){l.push(h)}),this.nodeCache[e]=Promise.all(l).then(function(h){let u;if(r.isBone===!0?u=new Or:h.length>1?u=new Se:h.length===1?u=h[0]:u=new kt,u!==h[0])for(let d=0,c=h.length;d<c;d++)u.add(h[d]);if(r.name&&(u.userData.name=r.name,u.name=o),Si(u,r),r.extensions&&rr(i,u,r),r.matrix!==void 0){let d=new at;d.fromArray(r.matrix),u.applyMatrix4(d)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let d=s.associations.get(u);s.associations.set(u,{...d})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new Se;i.name&&(r.name=s.createUniqueName(i.name)),Si(r,i),i.extensions&&rr(t,r,i);let o=i.nodes||[],l=[];for(let a=0,h=o.length;a<h;a++)l.push(s.getDependency("node",o[a]));return Promise.all(l).then(function(a){for(let u=0,d=a.length;u<d;u++){let c=a[u];c.parent!==null?r.add(jm(c)):r.add(c)}let h=u=>{let d=new Map;for(let[c,f]of s.associations)(c instanceof dn||c instanceof on)&&d.set(c,f);return u.traverse(c=>{let f=s.associations.get(c);f!=null&&d.set(c,f)}),d};return s.associations=h(r),r})}_createAnimationTracks(e,t,i,s,r){let o=[],l=e.name?e.name:e.uuid,a=[];function h(f){f.morphTargetInfluences&&a.push(f.name?f.name:f.uuid)}bs[r.path]===bs.weights?(h(e),e.isGroup&&e.children.forEach(h)):a.push(l);let u;switch(bs[r.path]){case bs.weights:u=Hi;break;case bs.rotation:u=Gi;break;case bs.translation:case bs.scale:u=ms;break;default:i.itemSize===1?u=Hi:u=ms;break}let d=s.interpolation!==void 0?W1[s.interpolation]:Os,c=this._getArrayFromAccessor(i);for(let f=0,p=a.length;f<p;f++){let y=new u(a[f]+"."+bs[r.path],t.array,c,d);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),o.push(y)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=Gd(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof Gi?kd:ah;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function $1(n,e,t){let i=e.attributes,s=new Un;if(i.POSITION!==void 0){let l=t.json.accessors[i.POSITION],a=l.min,h=l.max;if(a!==void 0&&h!==void 0){if(s.set(new U(a[0],a[1],a[2]),new U(h[0],h[1],h[2])),l.normalized){let u=Gd(so[l.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let l=new U,a=new U;for(let h=0,u=r.length;h<u;h++){let d=r[h];if(d.POSITION!==void 0){let c=t.json.accessors[d.POSITION],f=c.min,p=c.max;if(f!==void 0&&p!==void 0){if(a.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),a.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),a.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),c.normalized){let y=Gd(so[c.componentType]);a.multiplyScalar(y)}l.max(a)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(l)}n.boundingBox=s;let o=new wn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=o}function i0(n,e,t){let i=e.attributes,s=[];function r(o,l){return t.getDependency("accessor",o).then(function(a){n.setAttribute(l,a)})}for(let o in i){let l=Hd[o]||o.toLowerCase();l in n.attributes||s.push(r(i[o],l))}if(e.indices!==void 0&&!n.index){let o=t.getDependency("accessor",e.indices).then(function(l){n.setIndex(l)});s.push(o)}return gt.workingColorSpace!==Tn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${gt.workingColorSpace}" not supported.`),Si(n,e),$1(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?q1(n,e.targets,t):n})}var Gt=(n,e,t)=>Math.max(e,Math.min(t,n)),r0=n=>typeof n=="number"&&Number.isFinite(n)?Gt(n,-1,1):0,lh={coastal:{id:"coastal",name:"Coastal Diorama",speedMul:1,gravMul:1,springMul:1},neon:{id:"neon",name:"Split-Synth Neon",speedMul:1.15,gravMul:.9,springMul:1.05},crafted:{id:"crafted",name:"Crafted Storybook",speedMul:1.04,gravMul:.96,springMul:1.14}};function qi(n={}){let e=r0(n.x),t=r0(n.z),i=Math.hypot(e,t);return i>1&&(e/=i,t/=i),{x:e,z:t,jump:n.jump===!0,power:n.power===!0,alt:n.alt===!0,dash:n.dash===!0}}var o0={1:{title:"Ch. 1 \xB7 Awakening at the Pier",intro:"The Starlight Beacon shattered! Let's test our powers \u2014 I'll aim my Sun-Beam at that golden crystal!",speaker:"lumen",voiceId:"ch1_intro"},2:{title:"Ch. 2 \xB7 The Crystal Spiral",intro:"Tempest-9 froze the spiral stairs! Plant Light-Prisms in those glowing wall sockets, Lumen!",speaker:"tide",voiceId:"ch2_intro"},3:{title:"Ch. 3 \xB7 The Storm Crown (Tempest-9)",intro:"THE SKY BELONGS TO THE STORM! You tiny sparks will never relight this tower!",speaker:"boss",voiceId:"ch3_intro"}};function a0(n){return n===1?{spawn:[{x:-11.5,y:.6,z:-1.3},{x:-11.5,y:.6,z:1.3}],checkpoint:{x:-11.5,y:.6,z:0},platforms:[{id:"start",x:-10,y:-.5,z:0,w:6.4,h:1,d:7.4,kind:"wood"},{id:"bridge0",x:-3.8,y:-.21,z:0,w:6.2,h:.42,d:4.4,kind:"light",active:!1},{id:"mid",x:5.2,y:-.5,z:0,w:12.2,h:1,d:7.6,kind:"wood"},{id:"towerShelf",x:10.8,y:3.6,z:-1.4,w:5.8,h:.7,d:4.4,kind:"stone"},{id:"ramp1",x:14,y:-.21,z:0,w:5.8,h:.42,d:4.4,kind:"light",active:!1},{id:"gateDeck",x:23,y:-.5,z:0,w:12.5,h:1,d:7.6,kind:"wood"},{id:"float1",x:30.8,y:-.21,z:0,w:1.8,h:.42,d:3,kind:"float",active:!1},{id:"float2",x:33.4,y:-.21,z:0,w:1.8,h:.42,d:3,kind:"float",active:!1},{id:"float3",x:36,y:-.21,z:0,w:1.8,h:.42,d:3,kind:"float",active:!1},{id:"float4",x:38.6,y:-.21,z:0,w:1.8,h:.42,d:3,kind:"float",active:!1},{id:"float5",x:41.2,y:-.21,z:0,w:1.8,h:.42,d:3,kind:"float",active:!1},{id:"farPier",x:45.25,y:-.5,z:0,w:4,h:1,d:7.6,kind:"wood"},{id:"laneDeck",x:56,y:-.5,z:0,w:17.5,h:1,d:7.6,kind:"wood"},{id:"exitDeck",x:69.4,y:-.5,z:0,w:9.3,h:1,d:7.6,kind:"wood"},{id:"run1",x:80.025,y:-.5,z:0,w:11.95,h:1,d:2.6,kind:"stone"},{id:"bump1",x:94,y:-.21,z:0,w:6,h:.42,d:2.6,kind:"bump",active:!1,timer:0,gap:[86,102]},{id:"run2",x:108.5,y:-.5,z:0,w:13,h:1,d:2.6,kind:"stone"},{id:"bump2",x:123,y:-.21,z:0,w:6,h:.42,d:2.6,kind:"bump",active:!1,timer:0,gap:[115,131]},{id:"run3",x:137.5,y:-.5,z:0,w:13,h:1,d:2.6,kind:"stone"}],pool:{x:36.25,z:0,w:14,d:7.6,y:-.6},liftTimer:0,liftTime:4.5,pumps:[{id:"pumpA",x:28.3,y:0,z:2.8},{id:"pumpB",x:44.2,y:0,z:2.8}],walls:[{id:"seaGate",x:27.7,y:0,z:0,w:.6,h:8,d:7.6,kind:"gate",open:!1},{id:"divider",x:56,y:0,z:0,w:17.5,h:8,d:.4,kind:"rail"},{id:"sunEntry",x:47.6,y:0,z:-2,w:.4,h:8,d:3.6,kind:"sunGate",only:"stitch"},{id:"tideEntry",x:47.6,y:0,z:2,w:.4,h:8,d:3.6,kind:"tideGate",only:"patch"},{id:"ice1",x:50,y:0,z:-2,w:.6,h:8,d:3.6,kind:"ice",breakBy:"patch",open:!1},{id:"dark1",x:54,y:0,z:2,w:.6,h:8,d:3.6,kind:"dark",breakBy:"stitch",open:!1},{id:"ice2",x:58,y:0,z:-2,w:.6,h:8,d:3.6,kind:"ice",breakBy:"patch",open:!1},{id:"dark2",x:62,y:0,z:2,w:.6,h:8,d:3.6,kind:"dark",breakBy:"stitch",open:!1},{id:"chaseGate",x:74.3,y:0,z:0,w:.5,h:8,d:7.6,kind:"gate",open:!1},{id:"cages",x:78,y:0,z:0,w:1.2,h:6,d:2.6,kind:"cages",open:!1},{id:"rock1",x:83,y:0,z:0,w:1.1,h:6,d:2.6,kind:"rock",breakBy:"stitch",open:!1},{id:"rock2",x:107,y:0,z:0,w:1.1,h:6,d:2.6,kind:"rock",breakBy:"stitch",open:!1},{id:"rock3",x:112,y:0,z:0,w:1.1,h:6,d:2.6,kind:"rock",breakBy:"stitch",open:!1},{id:"rock4",x:135,y:0,z:0,w:1.1,h:6,d:2.6,kind:"rock",breakBy:"stitch",open:!1}],goalNeeds:["ice1","dark1","ice2","dark2"],goalOpens:"chaseGate",cages:[{id:"turtle",x:78,z:-.6,by:"stitch"},{id:"gull",x:78,z:.6,by:"patch"}],noCheckpoint:[[29,44],[47,65],[73,150]],views:[{id:"side",x0:74.6,lane0:74.05,dir:0}],chase:{trigger:75.6,startWave:68,speed:4.6,waveX:68,active:!1,done:!1,caught:0,restarts:[{x:76.5,wave:66},{x:104,wave:93.5},{x:133,wave:122.5}],endX:139},crystals:[{id:"sunTut",x:-7.2,y:1.35,z:-1.4,r:1.2,charged:!1,opens:"bridge0",label:"LUMEN: TAP BEAM"}],plates:[],seesaws:[{id:"s1",x:6.2,y:.25,z:-1.4,w:4.8,tilt:0,cooldown:0}],switches:[{id:"bell1",x:12.2,y:4.2,z:-1.4,r:1.2,triggered:!1,opens:"ramp1",label:"RING TOWER BELL"}],latches:[{id:"gate1",x:20.4,y:1.65,z:0,r:1.3,pinned:!1,locked:!1,phase:0,opens:"seaGate"}],springs:[{id:"sp1",x:10.2,y:.1,z:2.2,r:1,power:13.4}],crates:[{id:"saltTut",x:1.4,y:.85,z:0,r:1.35,broken:!1,opens:null,label:"TIDE: TAP WAVE"}],gears:[{id:"g1a",x:-3.8,y:-.35,z:-3.4,r:1.85,speed:.85,angle:0},{id:"g1b",x:14,y:-.35,z:-3.4,r:1.95,speed:-.95,angle:.8}],motes:[{id:"m1",x:-5.2,y:1.1,z:0,taken:!1},{id:"m2",x:-2.4,y:1.1,z:0,taken:!1},{id:"m3",x:8.8,y:3.8,z:-1.4,taken:!1},{id:"m4",x:14,y:1.3,z:0,taken:!1}],enemies:[{id:"crab1",x:3.6,y:0,z:2.2,minX:2.3,maxX:5,vx:1.65,facing:0,state:"patrol",timer:0,shield:"lumen"},{id:"crab1b",x:23.2,y:0,z:2.2,minX:21.8,maxX:24.8,vx:-1.8,facing:Math.PI,state:"patrol",timer:0,shield:"tide"}],pegSockets:[],pegWall:null,goal:{x:141,y:.2,z:0,r:1.8,unlocked:!1},boss:null}:n===2?{spawn:[{x:-8,y:.6,z:-1.2},{x:-8,y:.6,z:1.2}],checkpoint:{x:-8,y:.6,z:0},platforms:[{id:"start",x:-6.5,y:-.5,z:0,w:6.8,h:1,d:7.2,kind:"wood"},{id:"pegBase",x:1.2,y:-.5,z:0,w:8.8,h:1,d:7.2,kind:"wood"},{id:"jarShelf",x:6.4,y:4.1,z:-1.8,w:6.4,h:.7,d:3.8,kind:"stone"},{id:"springIsle",x:12.2,y:.2,z:0,w:6,h:.8,d:6.4,kind:"metal"},{id:"bridge2",x:18.2,y:.39,z:0,w:6.2,h:.42,d:4.2,kind:"light",active:!1},{id:"liftDeck",x:25,y:.1,z:0,w:8,h:1,d:7.2,kind:"wood"},{id:"mirrorDeck",x:35.5,y:.1,z:0,w:13,h:1,d:8.4,kind:"stone"},{id:"darkBase",x:44.2,y:.1,z:0,w:4.4,h:1,d:6,kind:"stone"},{id:"s1",x:48,y:1.4,z:0,w:1.8,h:.4,d:2.4,kind:"dark",dark:!0,lit:!1,active:!1},{id:"s2",x:50.5,y:2.4,z:0,w:1.8,h:.4,d:2.4,kind:"dark",dark:!0,lit:!1,active:!1},{id:"s3",x:53,y:3.4,z:0,w:1.8,h:.4,d:2.4,kind:"dark",dark:!0,lit:!1,active:!1},{id:"s4",x:55.5,y:4.4,z:0,w:1.8,h:.4,d:2.4,kind:"dark",dark:!0,lit:!1,active:!1},{id:"beaconTop",x:61.5,y:5.1,z:0,w:9,h:1,d:6,kind:"stone"},{id:"hallOut",x:68.25,y:5.1,z:0,w:4.5,h:1,d:8,kind:"metal"},{id:"cog1",x:72.42,y:5.3,z:0,w:3.84,h:.6,d:2.4,kind:"cog",active:!1},{id:"cog2",x:76.25,y:5.3,z:0,w:3.84,h:.6,d:2.4,kind:"cog",active:!1},{id:"cog3",x:80.08,y:5.3,z:0,w:3.84,h:.6,d:2.4,kind:"cog",active:!1},{id:"clockBridge",x:76.25,y:5.39,z:0,w:11.5,h:.42,d:3.6,kind:"light",active:!1},{id:"hallIn",x:84,y:5.1,z:0,w:4,h:1,d:8,kind:"metal"},{id:"mazeFloor",x:98,y:5.1,z:0,w:24,h:1,d:14,kind:"metal"}],views:[{id:"tiny",x0:66.5,dir:0,powers:{stitch:"shrink",patch:"windup"}},{id:"top",x0:88,dir:0}],cps:[{x:67.5,y:6.1,z:0},{x:84.5,y:6.1,z:0},{x:89,y:6.1,z:0},{x:96,y:6.1,z:0},{x:104,y:6.1,z:0}],keys:[{id:"key1",x:68.5,y:5.6,z:3},{id:"key2",x:99.5,y:5.6,z:-5.5}],windTimer:0,windTime:5,pads:[{id:"pad1",x:84,y:5.6,z:0,r:1,done:!1,opens:["clockWall","clockBridge"]},{id:"pad2",x:96.5,y:5.6,z:-4.5,r:1,done:!1,opens:["tt1"]},{id:"pad3",x:104.5,y:5.6,z:4,r:1,done:!1,opens:["tt2"]}],walls:[{id:"relayGate",x:29.4,y:.6,z:0,w:.6,h:8,d:8.4,kind:"gate",open:!1},{id:"mirrorExit",x:41.7,y:.6,z:0,w:.6,h:8,d:8.4,kind:"gate",open:!1},{id:"clockWall",x:70.5,y:5.6,z:0,w:.5,h:8,d:8,kind:"clock",open:!1,hole:[-.8,.8]},{id:"wA1",x:94,y:5.6,z:-4.25,w:.5,h:8,d:5.5,kind:"maze",hole:[-5.5,-4.5]},{id:"wA2",x:94,y:5.6,z:4.25,w:.5,h:8,d:5.5,kind:"maze"},{id:"tt1",x:94,y:5.6,z:0,w:.5,h:8,d:3,kind:"turn",open:!1},{id:"wB1",x:102,y:5.6,z:-2.25,w:.5,h:8,d:9.5,kind:"maze",hole:[-5.5,-4.5],jam:!0},{id:"wB2",x:102,y:5.6,z:6.25,w:.5,h:8,d:1.5,kind:"maze"},{id:"tt2",x:102,y:5.6,z:4,w:.5,h:8,d:3,kind:"turn",open:!1}],mirrorRig:{padX:30.6,padZ:0,y:1.6,mirrors:[{id:"mA",x:33,z:0,o:1},{id:"mB",x:33,z:-3,o:1},{id:"mC",x:33,z:3,o:1}],lock:{x:39.5,z:-3,lit:!1,opens:"mirrorExit"},storm:{x:39.5,z:3,tripped:!1,spawns:"stormCrab"}},lanternRadius:4.8,bells:[{id:"bell1",x:50.5,y:3.4,z:-1,rung:!1,lights:["s1","s2"]},{id:"bell2",x:55.5,y:5.4,z:-1,rung:!1,lights:["s3","s4"]}],goalNeeds:["bell2"],crystals:[],plates:[],seesaws:[],switches:[],latches:[{id:"relay2",x:23,y:1.85,z:-1.2,r:1.3,pinned:!1,locked:!1,phase:0,opens:"relayGate"}],springs:[{id:"sp2a",x:4.8,y:.1,z:1.5,r:1.1,power:13.4}],crates:[{id:"fuseJar",x:7.4,y:4.95,z:-1.8,r:1.2,broken:!1,opens:"bridge2",label:"TIDE: SHATTER ICE"}],gears:[{id:"g2a",x:7.5,y:.25,z:1.5,r:1.9,speed:.95,angle:0},{id:"g2b",x:18.2,y:.25,z:-3.2,r:1.85,speed:-1.05,angle:1.1}],motes:[{id:"m2a",x:.6,y:2.6,z:-2.5,taken:!1},{id:"m2b",x:2.7,y:4,z:-2.5,taken:!1},{id:"m2c",x:7.5,y:2.8,z:1.5,taken:!1},{id:"m2d",x:18.2,y:1.6,z:0,taken:!1}],enemies:[{id:"crab2a",x:2.2,y:0,z:1.8,minX:-.8,maxX:3.6,vx:1.75,facing:0,state:"patrol",timer:0,shield:"lumen"},{id:"crab2b",x:12.2,y:.6,z:-1.6,minX:10.4,maxX:14,vx:-1.85,facing:Math.PI,state:"patrol",timer:0,shield:"tide"},{id:"stormCrab",x:37,y:.6,z:1.6,minX:34.6,maxX:40.4,vx:2.1,facing:0,state:"hidden",timer:0,shield:"lumen"}],pegSockets:[{x:.6,y:1.85,z:-2.65},{x:2.7,y:3.25,z:-2.65}],pegWall:{xMin:-2,xMax:5.2,yMin:.8,yMax:4.4,z:-3.2},goal:{x:107.5,y:5.8,z:0,r:1.8,unlocked:!1},boss:null}:{spawn:[{x:-81,y:8.65,z:-1},{x:-82.6,y:8.65,z:1}],checkpoint:{x:-81.8,y:8.65,z:0},platforms:[{id:"cliff",x:-83,y:8.1,z:0,w:10,h:1,d:6,kind:"stone"},{id:"arena",x:0,y:-.5,z:.5,w:22.4,h:1,d:12.8,kind:"stone"}],views:[{id:"chase",x0:-1e3,dir:0,powers:{stitch:"kite",patch:"gust"}},{id:"orbit",x0:-11,dir:0,powers:{stitch:"beam",patch:"wave"}}],clouds:[{id:"cl1",x:-62,y:6,z:0,w:3,h:3,d:3.4,gone:!1},{id:"cl2",x:-45,y:4.5,z:-1.4,w:3,h:3,d:3.4,gone:!1},{id:"cl3",x:-30,y:3.5,z:1.4,w:3,h:3,d:3.4,gone:!1}],gusts:[],glide:{edge:-78,landX:-11.2,fails:0},keys:[{id:"bossKey",x:0,y:0,z:4.6}],windTimer:0,windTime:5,crystals:[],plates:[],seesaws:[],switches:[],latches:[],springs:[{id:"spBossL",x:-4.4,y:.1,z:.6,r:1.1,power:14},{id:"spBossR",x:4.4,y:.1,z:.6,r:1.1,power:14}],crates:[],gears:[{id:"g3L",x:-8.6,y:-.1,z:-2,r:2.1,speed:1.35,angle:0},{id:"g3R",x:8.6,y:-.1,z:-2,r:2.1,speed:-1.35,angle:.5}],motes:[{id:"m3a",x:-4.4,y:3.2,z:.6,taken:!1},{id:"m3b",x:4.4,y:3.2,z:.6,taken:!1}],enemies:[{id:"crab3L",x:-6.2,y:0,z:3.2,minX:-8.2,maxX:-3.2,vx:1.9,facing:0,state:"patrol",timer:0,shield:"lumen"},{id:"crab3R",x:6.2,y:0,z:3.2,minX:3.2,maxX:8.2,vx:-1.9,facing:Math.PI,state:"patrol",timer:0,shield:"tide"}],pegSockets:[],pegWall:null,goal:{x:0,y:.2,z:-3.8,r:2,unlocked:!1},boss:{x:0,y:0,z:-2.6,hp:3,maxHp:3,awake:!1,phasePowers:{3:{stitch:"beam",patch:"wave"},2:{stitch:"shrink",patch:"windup"},1:{stitch:"kite",patch:"gust"}},angle:0,state:"sweep",stateTimer:0,suctionActive:!0,latchX:0,latchY:1.25,latchZ:-.7,coreY:2.35,strikeTimer:3.6,strikeCount:0,big:null,hazards:[]}}}function Yd(n=[],e=1,t="coastal",i={}){let s=[1,2,3].includes(Number(e))?Number(e):1,r=lh[t]?t:"coastal",o=a0(s),l=[0,1].map(u=>{var d,c;return{id:((d=n[u])==null?void 0:d.id)||(u===0?"bot-lumen":"bot-tide"),name:((c=n[u])==null?void 0:c.name)||(u===0?"Lumen":"Tide"),role:u===0?"stitch":"patch",color:u===0?"#F5B841":"#2CC4D6",bot:!n[u],x:o.spawn[u].x,y:o.spawn[u].y,z:o.spawn[u].z,vx:0,vy:0,vz:0,facing:0,grounded:!1,coyote:0,jumpBuf:0,canDoubleJump:!0,powerCd:0,powerAnim:0,dashCd:0,dashTimer:0,dashAnim:0,dashDx:1,dashDz:0,recallHold:0,stun:0,bubble:0,lantern:!1,lanternHold:0,input:qi(),prev:qi(),lastInput:-100,stats:{nails:0,smashes:0,combos:0,falls:0}}}),a=o0[s],h={kind:"coop",variant:r,phase:"playing",scenesOn:!!i.scenes,botSkip:!!i.botSkip,scene:null,sceneNext:null,view:"diorama",viewAt:0,viewDir:0,friend:null,friendUsed:!1,friendEvent:null,paused:!1,time:0,phaseTime:0,chapter:s,chapterTitle:a.title,story:a.intro,speaker:a.speaker,voiceId:a.voiceId,event:1,call:a.title,synergy:!1,level:o,players:l,nails:[],nextNailId:1,beams:[],waves:[],trails:[],pings:[],sparks:[],fx:{beam:0,wave:0,spring:0,dash:0,mote:0,ko:0}};return h.scenesOn&&s===1&&Zd(h,"intro","play"),h}var j1={intro:14,ch1to2:6,ch2to3:6,ending:10};function Zd(n,e,t){n.phase="cutscene",n.scene={id:e,t:0,dur:j1[e]},n.sceneNext=t;for(let i of n.players)i.sceneReady=!1}function Q1(n){let e=n.sceneNext;n.scene=null,n.sceneNext=null;for(let t of n.players)t.prev={...t.input},t.jumpBuf=0;e&&e.load?c0(n,e.load):e==="victory"?(n.phase="victory",n.phaseTime=0):n.phase="playing"}function eb(n,e){let t=n.scene;t.t+=e;let i=!1;for(let s of n.players){let r=s.input||{},o=!!(r.jump||r.power||r.dash||r.alt);if(s.bot){n.botSkip&&t.t>1.2&&n.players.every(l=>l.bot)&&(i=!0);continue}o?s.sceneReady&&t.t>1&&(i=!0):s.sceneReady=!0}(i||t.t>=t.dur)&&Q1(n)}function l0(n,e){lh[e]&&(n.variant=e,n.event++)}function mt(n,e,t,i="lumen",s=null){n.event++,n.call=e,t&&(n.story=t),n.speaker=i,n.voiceId=s}function c0(n,e){let t=a0(e);n.chapter=e,n.level=t,n.nails=[],n.beams=[],n.waves=[],n.trails=[],n.pings=[],n.sparks=[],n.phase="playing",n.phaseTime=0,n.view="diorama",n.viewAt=Math.round((n.time||0)*100)/100,n.viewDir=0;let i=o0[e];n.chapterTitle=i.title,mt(n,i.title,i.intro,i.speaker,i.voiceId);for(let s=0;s<2;s++){let r=n.players[s];r.x=t.spawn[s].x,r.y=t.spawn[s].y,r.z=t.spawn[s].z,r.vx=r.vy=r.vz=0,r.grounded=!1,r.powerAnim=0,r.dashTimer=0,r.dashAnim=0,r.stun=0,r.bubble=0,r.lantern=!1,r.lanternHold=0,r.botClimb=null,r.tiny=!1,r.kite=!1,r.tow=!1}}function h0(n,e,t){if(n.paused)return;let i=n.players.find(r=>r.id===e);if(!i||i.bot)return;if((t==null?void 0:t.reset)===!0){i.input=qi(),i.prev=qi(),i.vx=i.vz=0,i.jumpBuf=0,i.lastInput=n.time;return}let s=qi(t);s.jump&&!i.input.jump&&(i.jumpBuf=.14),i.input=s,i.lastInput=n.time}function tb(n){var i,s,r,o;let e=n.level;if(n.phase==="victory"||n.phase==="cutscene")return null;if(n.chapter===1){let l=e.crystals[0];if(l&&!l.charged)return{x:l.x,y:l.y+1,z:l.z,who:"lumen",action:"BEAM",label:"1. LUMEN: TAP BEAM"};let a=e.crates[0];if(a&&!a.broken)return{x:a.x,y:a.y+1.2,z:a.z,who:"tide",action:"WAVE",label:"2. TIDE: TAP WAVE"};if(!e.switches[0].triggered){if(n.players[0].y>3)return{x:e.switches[0].x,y:e.switches[0].y+1.1,z:e.switches[0].z,who:"lumen",action:"TOUCH",label:"LUMEN: RING TOWER BELL"};let g=e.seesaws[0];return Math.abs(n.players[0].x-(g.x+1.4))<2.2?{x:g.x-1.4,y:g.y+1,z:g.z,who:"tide",action:"WAVE",label:"TIDE: TAP WAVE TO LAUNCH!"}:{x:g.x+1.4,y:g.y+1,z:g.z,who:"lumen",action:"STAND",label:"LUMEN: STAND ON SEESAW"}}let h=e.latches[0];if(!h.pinned)return{x:h.x,y:h.y+1.2,z:h.z,who:"lumen",action:"BEAM",label:"LUMEN: BEAM THE LOCK"};if(!h.locked)return{x:h.x,y:h.y+1.2,z:h.z,who:"tide",action:"WAVE",label:"TIDE: WAVE THE LOCK!"};let u=n.players[0],d=n.players[1];if(Math.min(u.x,d.x)<43.3){if(e.liftTimer>0)return{x:45.25,y:1.4,z:0,who:"both",action:"GO",label:"CRATES UP \u2014 CROSS NOW!"};let x=d.x>43.3?e.pumps[1]:e.pumps[0];return{x:x.x,y:1.6,z:x.z,who:"tide",action:"WAVE",label:"TIDE: WAVE THE PUMP WHEN LUMEN IS READY"}}let c=e.walls.find(x=>x.breakBy&&!x.open);if(c)return{x:c.x,y:2.2,z:c.z,who:c.breakBy==="patch"?"tide":"lumen",action:c.breakBy==="patch"?"WAVE":"BEAM",label:c.breakBy==="patch"?"TIDE: SMASH LUMEN'S ICE":"LUMEN: BURN TIDE'S DARK DOOR"};let f=e.walls.find(x=>x.kind==="cages"&&!x.open);if((i=e.chase)!=null&&i.active&&f)return{x:f.x,y:2.4,z:0,who:"both",action:"CHOOSE",label:"FREE ONE: LUMEN BEAM = TURTLE \xB7 TIDE WAVE = GULL"};let p=e.walls.find(x=>x.kind==="rock"&&!x.open&&x.x>Math.min(u.x,d.x)-1),y=e.platforms.find(x=>x.kind==="bump"&&x.gap[1]>Math.min(u.x,d.x));return(s=e.chase)!=null&&s.active&&y&&(!p||y.gap[0]<p.x)&&!y.active?{x:y.x,y:1.2,z:0,who:"tide",action:"WAVE",label:"TIDE: WAVE A WATER BUMP"}:(r=e.chase)!=null&&r.active&&p?{x:p.x,y:2.4,z:0,who:"lumen",action:"BEAM",label:"LUMEN: BEAM THE ROCK"}:{x:e.goal.x,y:e.goal.y+2.2,z:e.goal.z,who:"both",action:"GO",label:(o=e.chase)!=null&&o.active?"RUN!":"BOTH: ENTER PORTAL"}}if(n.chapter===2){let l=e.crates[0];if(l&&!l.broken){let p=n.nails.filter(y=>{var x;return(x=y.targetId)==null?void 0:x.startsWith("peg-")}).length;if(p<2){let y=e.pegSockets[p]||e.pegSockets[0];return{x:y.x,y:y.y+.9,z:y.z,who:"lumen",action:"BEAM",label:`LUMEN: BEAM SOCKET (${p+1}/2)`}}return{x:l.x,y:l.y+1.2,z:l.z,who:"tide",action:"WAVE",label:"TIDE: CLIMB PRISMS & WAVE ICE!"}}let a=e.latches[0];if(!a.pinned)return{x:a.x,y:a.y+1.2,z:a.z,who:"lumen",action:"BEAM",label:"LUMEN: BEAM THE RELAY"};if(!a.locked)return{x:a.x,y:a.y+1.2,z:a.z,who:"tide",action:"WAVE",label:"TIDE: WAVE THE RELAY!"};let h=e.mirrorRig;if(h&&!h.lock.lit)return $d(h).hit==="lock"?{x:h.padX,y:1.8,z:h.padZ,who:"lumen",action:"BEAM",label:"LUMEN: BEAM FROM THE SUN-PAD"}:{x:33,y:2.6,z:0,who:"tide",action:"WAVE",label:"TIDE: TURN MIRRORS TO AIM THE BEAM"};let u=(e.bells||[]).find(p=>!p.rung);if(u)return{x:u.x,y:u.y+.8,z:u.z,who:"both",action:"HOLD",label:"LUMEN: HOLD BEAM FOR LIGHT \xB7 TIDE: CLIMB & RING"};let d=e.pads||[],c=n.players.find(p=>p.role==="stitch"),f=(e.windTimer||0)>0;if(d.length&&Math.max(...n.players.map(p=>p.x))>62){let p=d.find(y=>!y.done);if(p){let y=p.id==="pad2"?null:p.id==="pad1"?e.keys[0]:e.keys[1];if(p.id!=="pad1"||c.x>66)return c.tiny?y&&!f?{x:y.x,y:y.y+1.4,z:y.z,who:"tide",action:"WAVE",label:"TIDE: WIND THE KEY"}:{x:p.x,y:p.y+1.2,z:p.z,who:"lumen",action:"GO",label:"LUMEN: STAND ON THE PAD"}:{x:c.x,y:c.y+2,z:c.z,who:"lumen",action:"BEAM",label:"LUMEN: SHRINK"}}}return{x:e.goal.x,y:e.goal.y+2.2,z:e.goal.z,who:"both",action:"GO",label:d.length?"BOTH: REACH THE CLOCK HEART":"BOTH: REACH THE BEACON"}}let t=e.boss;if(t&&t.state!=="defeated"){if(t.big){let l=n.players[t.big.target];return{x:l.x,y:l.y+2,z:l.z,who:"both",action:"SAVE",label:l.role==="stitch"?"SAVE LUMEN: TIDE BUBBLE OR LUMEN BEAM!":"SAVE TIDE: LUMEN BEAM OR TIDE BUBBLE!"}}return t.state==="jammed"?{x:t.x,y:t.coreY+1.2,z:t.z,who:"tide",action:"WAVE",label:"TIDE: JUMP & WAVE THE CORE!"}:t.state==="hurt"?{x:t.x,y:t.coreY+1.2,z:t.z,who:"both",action:"WAIT",label:"TEMPEST-9 STUNNED \u2014 GET READY!"}:{x:t.latchX,y:t.latchY+1.1,z:t.latchZ,who:"lumen",action:"BEAM",label:"LUMEN: BEAM STORM-SHIELD!"}}return null}var nb=(n,e,t)=>!n.open&&n.only!==e.role&&!(n.hole&&e.tiny&&e.z>n.hole[0]&&e.z<n.hole[1]&&(!n.jam||((t==null?void 0:t.windTimer)||0)>0));function Kd(n,e,t){let i=Math.max(0,Math.abs(e-n.x)-n.w/2),s=Math.max(0,Math.abs(t-n.z)-n.d/2);return Math.hypot(i,s)}function Jd(n,e){let t=(n.level.walls||[]).find(i=>i.id===e);return t&&(t.open=!0),t}function Xd(n){let e=n.level;if(!e.goalNeeds||e.goal.unlocked)return;let t=i=>{var s,r;return((s=(e.walls||[]).find(o=>o.id===i))==null?void 0:s.open)||((r=(e.bells||[]).find(o=>o.id===i))==null?void 0:r.rung)};e.goalNeeds.every(t)&&(e.goal.unlocked=!0,e.goalOpens&&Jd(n,e.goalOpens))}function $d(n){let e=n.padX,t=n.padZ,i=1,s=0,r=[];for(let o=0;o<8;o++){let l=null,a=40;for(let d of n.mirrors){let c=i?(d.x-e)/i:(d.z-t)/s,f=Math.abs(i?d.z-t:d.x-e);c>.05&&f<.4&&c<a&&(l={kind:"mirror",m:d},a=c)}for(let[d,c]of[["lock",n.lock],["storm",n.storm]]){let f=i?(c.x-e)/i:(c.z-t)/s,p=Math.abs(i?c.z-t:c.x-e);f>.05&&p<.6&&f<a&&(l={kind:d},a=f)}let h=e+i*a,u=t+s*a;if(r.push({x0:e,z0:t,x1:h,z1:u}),!l||l.kind!=="mirror")return{segs:r,hit:l?l.kind:null};e=h,t=u,[i,s]=l.m.o===0?[-s,-i]:[s,i]}return{segs:r,hit:null}}function ib(n,e){var u;if(e.powerCd>0)return;let t=(u=n.level.boss)!=null&&u.big?"beam":Ua(n.level,e);if(t==="kite")return;if(t==="shrink"){e.powerCd=.4,e.powerAnim=.3,e.tiny=!e.tiny,n.sparks.push({x:e.x,y:e.y+.5,z:e.z,color:"#ffe875",ttl:.5}),e.tiny&&mt(n,"Tiny!","I can fit through there now!","lumen",null);return}e.powerCd=.34,e.powerAnim=.34,e.stats.nails++;let i=n.level,s=e.x+Math.cos(e.facing)*5,r=e.y+.7,o=e.z+Math.sin(e.facing)*5,l=null,a=i.boss;if(a&&a.big&&Math.hypot(a.x-e.x,a.z-e.z)<9){let d=n.players[a.big.target];n.beams.push({x0:e.x,y0:e.y+.72,z0:e.z,x1:a.x,y1:a.coreY,z1:a.z,ttl:.42}),n.sparks.push({x:a.big.x,y:.4,z:a.big.z,color:"#ffe875",ttl:.6}),a.big=null,e.powerCd=2.5,e.stats.combos++,n.fx.beam++,mt(n,"Strike blinded!",d===e?"Not today, Tempest!":"I've got you, Tide! My beam needs a moment now.","lumen",null);return}let h=i.mirrorRig;if(h&&Math.hypot(h.padX-e.x,h.padZ-e.z)<1.8){let{segs:d,hit:c}=$d(h);for(let p of d)n.beams.push({x0:p.x0,y0:h.y,z0:p.z0,x1:p.x1,y1:h.y,z1:p.z1,ttl:.7});let f=d[d.length-1];if(n.sparks.push({x:f.x1,y:h.y,z:f.z1,color:c==="storm"?"#ff466e":"#ffe875",ttl:.6}),n.fx.beam++,c==="lock"&&!h.lock.lit)h.lock.lit=!0,Jd(n,h.lock.opens),e.stats.combos++,mt(n,"Mirror lock lit!","The mirrors sent my light right into the lock! Door's open!","lumen",null);else if(c==="storm"&&!h.storm.tripped){h.storm.tripped=!0;let p=(i.enemies||[]).find(y=>y.id===h.storm.spawns);p&&(p.state="patrol"),mt(n,"Storm crystal hit!","Oops, that was the storm crystal! Turn a different mirror, Tide!","lumen",null)}else c||mt(n,"Beam went nowhere","Tide, turn the mirrors so my beam reaches the lock!","lumen",null);return}if(!u0(n,"turtle",e)){for(let d of i.walls||[])if(!d.open&&d.breakBy==="stitch"&&Kd(d,e.x,e.z)<3.2){d.open=!0,e.stats.combos++,n.beams.push({x0:e.x,y0:e.y+.72,z0:e.z,x1:d.x,y1:1.2,z1:Gt(e.z,d.z-d.d/2,d.z+d.d/2),ttl:.42}),n.sparks.push({x:d.x,y:1.2,z:d.z,color:"#ffe875",ttl:.6}),n.fx.beam++,d.kind==="rock"?mt(n,"Rock blasted!","Rock gone! Keep running!","lumen",null):mt(n,"Dark door burned!","Your path's clear, Tide! Now get that ice for me!","lumen",null),Xd(n);return}for(let d of i.crystals||[])if(!d.charged&&Math.hypot(d.x-e.x,d.z-e.z)<8){d.charged=!0,s=d.x,r=d.y,o=d.z,l=d.id;let c=i.platforms.find(f=>f.id===d.opens);c&&(c.active=!0),e.stats.combos++,mt(n,"Sun-Bridge lit!","Whoa, my Sun-Beam lit the bridge! Tide, smash that salt wall ahead with your Tidal Bell!","lumen","ch1_bridge");break}if(!l){for(let d of i.latches)if(!d.locked&&Math.hypot(d.x-e.x,d.z-e.z)<8){s=d.x,r=d.y,o=d.z,l=d.id,d.pinned=!0,mt(n,"Solar lock charged!","Solar Lock charged! Tide, ring your Tidal Bell right next to it!","lumen","ch1_lock_charged");break}}if(!l&&i.boss&&i.boss.awake&&i.boss.state==="sweep"){let d=i.boss,c=d.latchX-e.x,f=d.latchZ-e.z,p=Math.abs(Math.atan2(Math.sin(Math.atan2(f,c)-e.facing),Math.cos(Math.atan2(f,c)-e.facing)));Math.hypot(c,f)<5.5&&p<.9&&(s=d.latchX,r=d.latchY,o=d.latchZ,l="boss-latch",d.state="jammed",d.stateTimer=5.5,d.suctionActive=!1,e.stats.combos++,mt(n,"Storm-shield blinded!","Storm-shield blinded! Tide, bounce off a geyser and Wave that glowing pink core!","lumen","ch3_blind"))}if(!l&&i.pegWall){let d=i.pegWall;if(e.x>=d.xMin-2.5&&e.x<=d.xMax+2.5&&Math.abs(e.z-d.z)<7){let c=n.nails.filter(p=>{var y;return(y=p.targetId)==null?void 0:y.startsWith("peg-")}).length%2,f=i.pegSockets[c]||{x:.6+c*2.1,y:1.85+c*1.4,z:-2.65};s=f.x,r=f.y,o=f.z,l="peg-"+c,n.nails=n.nails.filter(p=>p.targetId!==l),mt(n,"Light-Prism ledge placed!","Light-Prism locked in! Hop right across my ledges, Tide!","lumen","ch2_prism")}}if(!l){for(let d of i.enemies||[])if(d.state==="patrol"&&Math.hypot(d.x-e.x,d.z-e.z)<7.2){if(n.variant==="neon"&&d.shield==="tide")continue;s=d.x,r=d.y+.55,o=d.z,l=d.id,d.state="stunned",d.timer=5.5,n.variant==="neon"&&(e.dashCd=0),e.stats.combos++,n.sparks.push({x:d.x,y:d.y+.6,z:d.z,color:"#ffe875",ttl:.55});break}}if(!(l!=null&&l.startsWith("peg-"))){let d=n.nails.filter(c=>{var f;return!((f=c.targetId)!=null&&f.startsWith("peg-"))});d.length>=2&&(n.nails=n.nails.filter(c=>c!==d[0]))}n.nails.push({id:n.nextNailId++,x:s,y:r,z:o,pinned:!0,driven:!1,targetId:l,age:0}),n.beams.push({x0:e.x,y0:e.y+.72,z0:e.z,x1:s,y1:r,z1:o,ttl:.42}),n.sparks.push({x:s,y:r,z:o,color:"#ffe875",ttl:.45}),n.fx.beam++}}function sb(n,e){var l;if(e.powerCd>0)return;let t=(l=n.level.boss)!=null&&l.big?"wave":Ua(n.level,e);if(t==="gust"){e.powerCd=1.3,e.powerAnim=.4;let a=Math.cos(e.facing),h=Math.sin(e.facing),u=n.players.find(c=>c.role==="stitch"),d=e.tow?{x:u.x,y:e.y-.5,z:u.z,r:2,ttl:.6,vx:u.vx,vz:u.vz}:{x:e.x+a*1.4,y:e.y,z:e.z+h*1.4,r:2.4,ttl:1.2,vx:0,vz:0};n.level.gusts.push(d),n.fx.gust=(n.fx.gust||0)+1;for(let c of n.level.clouds||[])!c.gone&&c.x-e.x>-1.5&&c.x-e.x<9&&Math.abs(c.z-e.z)<3.5&&Math.abs(c.y-e.y)<4.5&&(c.gone=!0,e.stats.combos++,n.sparks.push({x:c.x,y:c.y,z:c.z,color:"#9cf6ff",ttl:.7}));return}if(t==="windup"){e.powerCd=.4,e.powerAnim=.36;let a=(n.level.keys||[]).find(h=>Math.hypot(h.x-e.x,h.z-e.z)<2.2);a&&(n.level.windTimer<=0&&(e.stats.combos++,mt(n,"Wound up!","Gears are turning, go!","tide",null)),n.level.windTimer=n.level.windTime||5,n.fx.wave++,n.sparks.push({x:a.x,y:a.y+.8,z:a.z,color:"#5ce8ff",ttl:.6}));return}e.powerCd=.4,e.powerAnim=.36,e.stats.smashes++,n.fx.wave++,n.waves.push({x:e.x,y:e.y+.25,z:e.z,r:.4,maxR:3.4,ttl:.42}),n.sparks.push({x:e.x,y:e.y+.3,z:e.z,color:"#5ce8ff",ttl:.45});let i=n.level,s=n.players[0],r=i.boss;if(r&&r.big){let a=n.players[r.big.target];if(a===e||Math.hypot(a.x-e.x,a.z-e.z)<3.2){a.bubble=2.8,e.powerCd=2.5,e.stats.combos++,n.sparks.push({x:a.x,y:a.y+.8,z:a.z,color:"#5ce8ff",ttl:.7}),mt(n,"Bubble shield!",a===e?"Bubble up! Can't touch me!":"Bubble's on you, Lumen! I'll catch the next core.","tide",null);return}}for(let a of i.pumps||[])Math.hypot(a.x-e.x,a.z-e.z)<2.2&&(i.liftTimer=i.liftTime||4.5,e.stats.combos++,mt(n,"Crates up!","Crates are up! Go go go!","tide",null));if(u0(n,"gull",e))return;for(let a of i.platforms)a.kind==="bump"&&e.x>a.gap[0]-3.5&&e.x<a.gap[1]+.5&&Math.abs(e.z)<2&&(a.timer<=0&&(e.stats.combos++,mt(n,"Water bump!","Hop on, quick!","tide",null)),a.timer=i.bumpTime||3.2,n.sparks.push({x:a.x,y:.4,z:a.z,color:"#9cf6ff",ttl:.6}));if(i.mirrorRig){let a=null,h=2;for(let u of i.mirrorRig.mirrors){let d=Math.hypot(u.x-e.x,u.z-e.z);d<h&&(h=d,a=u)}a&&(a.o=1-a.o,e.stats.combos++,n.sparks.push({x:a.x,y:1.6,z:a.z,color:"#9cf6ff",ttl:.45}))}for(let a of i.walls||[])!a.open&&a.breakBy==="patch"&&Kd(a,e.x,e.z)<2.2&&(a.open=!0,e.stats.combos++,n.sparks.push({x:a.x,y:1,z:a.z,color:"#9cf6ff",ttl:.6}),mt(n,"Ice smashed!","Ice is gone, Lumen! Now light up my dark door!","tide",null),Xd(n));for(let a of i.bells||[])if(!a.rung&&Math.hypot(a.x-e.x,a.z-e.z)<2.4&&Math.abs(a.y-(e.y+.8))<1.6){a.rung=!0;for(let h of a.lights){let u=i.platforms.find(d=>d.id===h);u&&(u.lit=!0)}e.stats.combos++,n.sparks.push({x:a.x,y:a.y,z:a.z,color:"#ffe875",ttl:.7}),mt(n,"Lantern rest lit!",a.id==="bell1"?"Bell rung! Those steps stay lit now. Come up, Lumen!":"Last bell! The way to the beacon is lit!","tide",null),Xd(n)}for(let a of i.seesaws)a.cooldown<=0&&Math.abs(e.x-(a.x-1.4))<2.4&&Math.abs(e.z-a.z)<2.2&&(a.tilt=1,a.cooldown=.75,Math.abs(s.x-(a.x+1.4))<2.6&&Math.abs(s.z-a.z)<2.4?(s.vy=15.4,s.vx=5.6,s.grounded=!1,e.stats.combos++,s.stats.combos++,mt(n,"Geyser launch!","Up you go, Lumen! Ring that Bell-Tower switch!","tide","ch1_launch")):mt(n,"Geyser rung!","Stand on the far end of the seesaw, Lumen, and I'll launch you!","tide","ch1_seesaw_miss"));for(let a of i.latches)if(a.pinned&&!a.locked&&Math.hypot(a.x-e.x,a.z-e.z)<3.8){a.locked=!0,a.opens?Jd(n,a.opens):i.goal.unlocked=!0,e.stats.combos++,s.stats.combos++;for(let h of n.nails)h.targetId===a.id&&(h.driven=!0);a.opens==="seaGate"?mt(n,"Sea-Gate open!","Gate's open! The tide pool's next \u2014 I'll work the pump!","tide",null):a.opens==="relayGate"?mt(n,"Relay open!","Relay's lit! Mirrors ahead \u2014 you aim, I'll turn them!","tide",null):mt(n,"Star-Shard recovered!","Gate unlocked! Race you into the portal!","tide","ch1_gate_open")}for(let a of i.crates)if(!a.broken&&Math.hypot(a.x-e.x,a.z-e.z)<3&&Math.abs(a.y-e.y)<2.4){if(a.broken=!0,a.opens){let h=i.platforms.find(u=>u.id===a.opens);h&&(h.active=!0),mt(n,"Storm-Ice shattered!","Storm-Ice shattered! The crystal bridge is back \u2014 onward to the relay!","tide","ch2_ice")}else mt(n,"Salt Crystal shattered!","Haha! My Tidal Bell smashed right through it! Hop onto the seesaw tip, Lumen!","tide","ch1_salt");e.stats.combos++,n.sparks.push({x:a.x,y:a.y,z:a.z,color:"#9cf6ff",ttl:.6})}let o=i.boss;o&&o.state==="jammed"&&Math.hypot(o.x-e.x,o.z-e.z)<3.8&&e.y>.65&&(e.vy=8.8,e.vz=5.2,qd(n)),rb(n,e)}function qd(n){let e=n.level,t=e.boss,[i,s]=[n.players.find(r=>r.role==="stitch"),n.players.find(r=>r.role==="patch")];t.hp=Math.max(0,t.hp-1),s.stats.combos++,i.stats.combos++,n.nails=n.nails.filter(r=>r.targetId!=="boss-latch"),n.sparks.push({x:t.x,y:t.coreY,z:t.z,color:"#ff4da6",ttl:.8}),t.hp===1&&(t.coreY=5),t.hp<=0?(t.state="defeated",t.suctionActive=!1,t.hazards=[],e.goal.unlocked=!0,n.phase="victory",n.phaseTime=0,n.scenesOn&&Zd(n,"ending","victory"),mt(n,"Lighthouse Beacon Restored!","Tempest-9 is calmed! The Starlight Beacon shines across the sea again!","lumen","ch3_victory")):(t.state="hurt",t.stateTimer=1.9,mt(n,`Thunder Core struck! (${t.hp} left)`,t.hp===2?"Splashdown! Two more hits to calm the storm!":"Bullseye! One last wave and the lighthouse is ours!","tide",t.hp===2?"ch3_hit1":"ch3_hit2"))}function rb(n,e){let t=n.level,i=n.players[0];for(let s of t.enemies||[])s.state!=="ko"&&s.state!=="hidden"&&Math.hypot(s.x-e.x,s.z-e.z)<3.4&&(s.state==="stunned"||n.variant==="neon"&&s.shield==="tide"?(s.state="ko",s.timer=9,e.stats.combos+=2,i.stats.combos++,n.variant==="neon"&&(e.dashCd=0),n.fx.ko++,n.sparks.push({x:s.x,y:s.y+.7,z:s.z,color:"#5ce8ff",ttl:.7})):s.state==="patrol"&&(s.state="stunned",s.timer=4.5))}function ob(n,e){let t=n.players.find(_=>_!==e),i=n.level,s=t.x+(e.role==="stitch"?-1.4:1.4),r=t.z,o=!1,l=!1,a=null,h=!1;if(n.chapter===1){let _=i.crystals[0],R=i.crates[0];if(_&&!_.charged)e.role==="stitch"?(s=_.x-1.5,r=_.z,Math.hypot(e.x-_.x,e.z-_.z)<6.5&&(l=!0)):(s=-8.5,r=1.4);else if(R&&!R.broken)e.role==="patch"?(s=R.x-1.2,r=R.z,Math.hypot(e.x-R.x,e.z-R.z)<2.6&&(l=!0)):(s=-.5,r=-1.2);else if(i.switches[0].triggered)if(i.latches[0].locked)if(Math.min(e.x,t.x)<43.3)if(i.liftTimer>.6||i.liftTimer>0&&e.x>29.2)r=0,s=Math.abs(e.z)>.7&&(e.x<29.4||e.x>43&&e.x<44.4)?e.x<36?28.9:43.6:(e.x<36,45.4),t.x<29&&e.x>43.3&&(s=45.4);else if(e.role==="stitch")s=e.x>43.3?45.4:28.7,r=0;else{let v=e.x>43.3?i.pumps[1]:i.pumps[0],w=Math.abs(t.x-28.7)<.8&&t.grounded;e.x>43.3&&t.x>43.3?(s=45.4,r=.6):(s=v.x,r=v.z,Math.hypot(e.x-v.x,e.z-v.z)<1.2&&(w||e.x>43.3||t.x>43.3)&&(l=!0)),e.x>43.3&&t.x<43.3&&i.liftTimer<=0&&(s=i.pumps[1].x,r=i.pumps[1].z,Math.hypot(e.x-s,e.z-r)<1.2&&(l=!0))}else if(i.goal.unlocked)i.chase&&!i.chase.done&&Math.min(e.x,t.x)>73?{gx:s,gz:r,wantJump:o,wantPower:l}=cb(i,e,t):(s=i.goal.x,r=i.goal.z);else{let b=e.role==="stitch"?-1:1,M=i.walls.filter(N=>N.breakBy&&Math.sign(N.z)===b&&!N.open),v=i.walls.filter(N=>N.breakBy&&Math.sign(N.z)===-b&&!N.open),w=M.length?Math.min(...M.map(N=>N.x)):64.5,D=v.find(N=>N.x<w);r=b*.6,D?(s=D.x,Math.abs(e.x-D.x)<1&&Math.abs(e.z-r)<.5&&(l=!0)):s=w-.9,e.x<47&&Math.abs(e.z-r)>.4&&(s=46.4)}else{let b=i.latches[0];s=b.x-1.8,r=b.z,e.role==="stitch"&&!b.pinned&&Math.abs(e.x-b.x)<6&&(l=!0),e.role==="patch"&&b.pinned&&Math.abs(e.x-b.x)<3&&(l=!0)}else{let b=i.seesaws[0];e.role==="stitch"?e.y>3?(s=i.switches[0].x,r=i.switches[0].z):(s=b.x+1.4,r=b.z):(s=b.x-1.4,r=b.z,Math.abs(t.x-(b.x+1.4))<2.4&&Math.abs(e.x-s)<1.5&&(l=!0))}}else if(n.chapter===2){let _=i.crates[0],R=n.nails.filter(b=>{var M;return(M=b.targetId)==null?void 0:M.startsWith("peg-")});if(_&&!_.broken){if(e.role==="stitch")s=1.4,r=-1.4,R.length<2&&Math.abs(e.x-s)<2.4&&(l=!0);else if(R.length>=2){let[b,M]=R[0].y<=R[1].y?R:[R[1],R[0]];if(e.y<1.5)s=b.x,r=b.z,o=e.grounded?Math.hypot(e.x-s,e.z-r)<.5:e.vy<0&&e.y<b.y-.1;else if(e.y<3){s=M.x,r=M.z;let v=e.grounded&&Math.abs(e.y-b.y)<.2;v&&e.botClimb!=="up"&&(e.botClimb="onLo"),!e.grounded&&e.botClimb!=="up"||v&&Math.hypot(e.x-b.x,e.z-b.z)>=.3?(s=b.x,r=b.z):v?(o=!0,e.botClimb="up"):!e.grounded&&e.vy<0&&e.y<M.y-.1?o=!0:e.grounded&&(e.botClimb=null)}else e.y<4?(s=_.x-1.6,r=_.z,o=e.grounded||e.vy<0):(s=_.x-.8,r=_.z,Math.hypot(e.x-_.x,e.z-_.z)<2.2&&(l=!0))}}else if(i.latches[0].locked){if(i.mirrorRig&&!i.mirrorRig.lock.lit){let b=i.mirrorRig,M=$d(b).hit==="lock";if(e.role==="stitch")s=b.padX,r=b.padZ,M&&Math.hypot(e.x-s,e.z-r)<.6&&(l=!0);else{let v=M?null:b.mirrors.slice(0,2).find(w=>w.o!==0);v?(s=v.x-1.2,r=v.z,Math.hypot(e.x-s,e.z-r)<.4&&(l=!0)):(s=b.padX+1,r=1.4)}}else if((i.bells||[]).some(b=>!b.rung)){let b=i.platforms.filter(N=>N.dark),M=i.bells.find(N=>!N.rung),v=N=>N.y+N.h/2,w=b.filter(N=>N.lit),D=w.length?w[w.length-1]:{x:44.2,y:.1,h:1,w:4.4};if(e.role==="stitch"){let N=D.x+D.w/2-.25;if(Math.abs(e.y-v(D))>.3){let O=Wd(e,b.filter(J=>J.lit),D);s=O.gx,r=0,o=O.jump}else s=N,r=0,Math.abs(e.x-N)<.35&&e.grounded&&(h=!0)}else{let N=b.find(J=>J.id===M.lights[M.lights.length-1]),O=t.lantern||N.lit;if(Math.abs(e.y-v(N))<.3&&e.grounded)s=M.x,r=N.z,Math.hypot(e.x-M.x,e.z-M.z)<2.2&&(l=!0);else if(!O&&e.y<v(D)+.3)s=D.x+Math.min(.3,D.w/2-.4),r=.8;else{let J=Wd(e,b.filter(ne=>ne.active),N);s=J.gx,r=0,o=J.jump}}}else if(s=i.goal.x,r=i.goal.z,i.keys&&e.y>4.8&&e.x>57)({gx:s,gz:r,wantJump:o,wantPower:l}=ab(i,e,t));else if(e.y<5&&e.x>44){let b=i.platforms.filter(w=>w.dark&&w.active),M=i.platforms.find(w=>w.id==="beaconTop"),v=Wd(e,b,M);s=v.gx>57?i.goal.x:v.gx,r=0,o=v.jump}}else{let b=i.latches[0];e.x<9&&e.y<2?(s=i.springs[0].x,r=i.springs[0].z):(s=b.x-1.6,r=b.z,e.role==="stitch"&&!b.pinned&&Math.abs(e.x-b.x)<6&&(l=!0),e.role==="patch"&&b.pinned&&Math.abs(e.x-b.x)<3&&(l=!0))}}else if(n.chapter===3&&i.glide&&Math.min(e.x,t.x)<-11)({gx:s,gz:r,wantJump:o,wantPower:l,holdPower:h}=lb(i,e,t));else if(n.chapter===3&&i.boss&&i.boss.awake&&!i.boss.big&&i.boss.hp<3&&i.boss.state==="sweep"){let _=i.boss,R=i.windTimer||0;if(_.hp===2)if(e.role==="stitch")s=_.x+.4,r=_.z+3.2,!e.tiny&&e.grounded?l=!0:e.tiny&&R>1&&(s=_.x,r=_.z);else{let b=i.keys[0];s=b.x,r=b.z-.6,Math.hypot(e.x-s,e.z-r)<.8&&t.tiny&&Math.hypot(t.x-_.x,t.z-_.z)<4.2&&R<=.3&&(l=!0)}else{let b=_.x,M=_.z+1.5;e.role==="patch"?(s=b,r=M+1.4,a={x:b,z:_.z},Math.hypot(e.x-s,e.z-r)<.5&&!t.grounded&&t.y>.8&&(l=!0)):(s=b,r=M,Math.hypot(e.x-s,e.z-r)<.6&&e.grounded&&t.powerCd<=0&&Math.hypot(t.x-b,t.z-(M+1.4))<.7&&(o=!0),e.grounded||(h=!0,r=_.z+.4))}}else if(n.chapter===3&&i.boss&&i.boss.big){let _=i.boss,R=n.players[_.big.target];e.role==="stitch"?(R===e||t.bubble<=0)&&(s=e.x,r=e.z,Math.hypot(e.x-_.x,e.z-_.z)<8.5&&e.powerCd<=0?l=!0:(s=_.x-4,r=_.z+4)):R!==e?(s=R.x+1,r=R.z,Math.hypot(e.x-R.x,e.z-R.z)<2.6&&(t.bot?t.powerCd>.5:_.big.ttl<1.3)&&(l=!0)):(s=e.x,r=e.z)}else if(n.chapter===3&&i.boss){let _=i.boss;e.role==="stitch"?(s=-3.8,r=2.4,_.state==="sweep"&&(s=_.latchX-2.6,r=_.latchZ+2.6,a={x:_.latchX,z:_.latchZ},Math.hypot(e.x-s,e.z-r)<.6&&(l=!0))):_.state==="jammed"?(s=_.x,r=_.z+1.4,Math.hypot(e.x-_.x,e.z-_.z)<3.2&&(e.y<1?o=!0:l=!0)):(s=4.2,r=2.5)}let u=s-e.x,d=r-e.z,c=Math.hypot(u,d),f=e.grounded?0:.3,p=u-e.vx*f,y=d-e.vz*f,x=Math.hypot(p,y),g=c>.35||!e.grounded?Gt(p/Math.max(1,x),-1,1):0,E=c>.35||!e.grounded?Gt(y/Math.max(1,x),-1,1):0;if(a&&c<=.35){let _=Math.atan2(a.z-e.z,a.x-e.x);g=Math.cos(_)*.2,E=Math.sin(_)*.2}let T=o||c>1.2&&Math.abs(u)>.5&&Math.abs(e.vx)<.05&&e.grounded;return{x:g,z:E,jump:T&&!e.prev.jump&&(e.grounded||e.coyote>0||e.canDoubleJump&&e.vy<1.5),power:h||l&&!e.prev.power,alt:!1}}function ab(n,e,t){let i={gx:n.goal.x,gz:0,wantJump:!1,wantPower:!1},s=u=>n.pads.find(d=>d.id===u),r=u=>n.walls.find(d=>d.id===u),o=e.role==="stitch",l=(u,d,c=.4)=>Math.hypot(e.x-u,e.z-d)<c,a=n.windTimer||0,h=()=>{let u=n.platforms.find(d=>d.active!==!1&&Math.abs(e.x-d.x)<d.w/2&&Math.abs(e.z-d.z)<d.d/2&&Math.abs(e.y-(d.y+d.h/2))<.2);return!!u&&e.grounded&&e.x>u.x+u.w/2-.45&&u.id!=="mazeFloor"&&u.id!=="beaconTop"};if(!s("pad1").done)return o?e.x<70?(i.gx=69.7,i.gz=0,l(69.7,0,.6)&&!e.tiny&&(i.wantPower=!0),e.tiny&&a>3.2&&(i.gx=84)):(i.gx=84,i.gz=0,e.x<82.5&&a<=.4&&(i.gx=Math.min(e.x,70.2)),i.wantJump=h()):(i.gx=68.5,i.gz=2.4,l(68.5,2.4,.8)&&t.tiny&&t.x>69.2&&t.x<70.4&&a<=.3&&(i.wantPower=!0)),i;if(e.x<88.5)return i.gx=e.x<70.8&&Math.abs(e.z)>.6?70:90,i.gz=0,i;if(!r("tt1").open){if(o){if(!e.tiny)return i.gx=e.x,i.gz=e.z,i.wantPower=!0,i;e.x<93.4?(i.gx=93.2,i.gz=-5,l(93.2,-5,.35)&&(i.gx=96.5)):(i.gx=96.5,i.gz=-4.5)}else i.gx=92,i.gz=0;return i}return r("tt2").open?e.x<102.8?(i.gx=e.x<101.2&&Math.abs(e.z-4)>.6?100.8:103.6,i.gz=4,i):(i.gx=n.goal.x,i.gz=0,i):(o?e.x<101.4?(i.gx=101.2,i.gz=-5,l(101.2,-5,.35)&&a>.8&&(i.gx=104)):(i.gx=104.5,i.gz=4):(i.gx=99.5,i.gz=-4.6,e.x<95&&(i.gz=0),l(99.5,-4.6,.9)&&Math.hypot(t.x-101.2,t.z+5)<1.2&&t.tiny&&a<=.3&&(i.wantPower=!0)),i)}function lb(n,e,t){let i={gx:-6,gz:0,wantJump:!1,wantPower:!1,holdPower:!1},s=n.glide,r=e.role==="stitch"?e:t,o=e.role==="stitch"?t:e;if(e.grounded&&e.x<s.edge+.5)return e.role==="stitch"?(i.gx=s.edge+2,i.gz=0,e.x>s.edge-.7&&Math.abs(o.x-e.x)<2.6&&(i.wantJump=!0),e.x>s.edge-1.5&&Math.abs(o.x-e.x)>2.6&&(i.gx=e.x)):(i.gx=s.edge+2,i.gz=0,!r.grounded&&r.x>s.edge-.5&&e.x>s.edge-.8&&(i.wantJump=!0),r.grounded&&e.x>r.x-1.2&&(i.gx=r.x-1.4)),i;if(e.grounded)return i;let a=(n.clouds||[]).find(h=>!h.gone&&h.x-e.x>-1&&h.x-e.x<9&&Math.abs(h.y-e.y)<h.h/2+1.6);if(e.role==="stitch")i.holdPower=!0,i.gz=a?a.z+(a.z<=0?1:-1)*(a.d/2+1.3):0,i.gx=e.x+6;else{let h=(s.landX-r.x)/7.2*1.3+1.2;o.tow&&r.x<s.landX-2&&(r.y<h||a&&Math.abs(a.z-r.z)<a.d/2+.8)&&(i.wantPower=!0),i.gx=r.x-1.3,i.gz=r.z}return i}function cb(n,e,t){let i=Math.min(e.x,t.x),s=n.walls.find(u=>(u.kind==="rock"||u.kind==="cages")&&!u.open&&u.x>i-1),r=n.platforms.find(u=>u.kind==="bump"&&u.gap[1]>e.x-.3),o={gx:n.goal.x,gz:0,wantJump:!1,wantPower:!1};if(s&&(!r||s.x<r.gap[0]))return o.gx=s.x-(e.role==="stitch"?2.2:1.2),e.role==="stitch"&&Math.abs(e.x-o.gx)<1&&(o.wantPower=!0),o;if(!r)return o;let[l,a]=r.gap,h=r.w/2;return e.x<l?(o.gx=l-(e.role==="stitch"?2.2:3),e.role==="patch"&&r.timer<.6&&e.x>l-3.5&&t.x>l-3&&t.grounded&&(o.wantPower=!0),r.timer>.9&&(o.gx=r.x,e.grounded&&e.x>l-.45&&(o.wantJump=!0))):e.x<r.x+h+.2&&e.y>-.4?(o.gx=a+1.5,e.grounded&&e.x>r.x+h-.7&&(o.wantJump=!0)):(o.gx=a+1.5,!e.grounded&&e.vy<0&&e.y<.2&&(o.wantJump=!0)),o}function Wd(n,e,t){let i=l=>l.y+l.h/2,s=[...e,t].filter(l=>i(l)>n.y+.3).sort((l,a)=>i(l)-i(a))[0]||t,r=Math.abs(n.x-s.x)<s.w/2+1.9,o=n.grounded&&r||!n.grounded&&n.vy<0&&n.y<i(s)-.1&&r;return{gx:s.x,jump:o}}function Ua(n,e){var s,r;let t=e.role==="stitch"?"beam":"wave";for(let o of n.views||[])o.powers&&e.x>o.x0-.5&&(t=o.powers[e.role]||t);let i=n.boss;return i&&i.awake&&i.state!=="defeated"&&e.x>-12&&(t=((r=(s=i.phasePowers)==null?void 0:s[i.hp])==null?void 0:r[e.role])||t),t}function hb(n,e){let t=(n.views||[]).find(i=>i.id==="side");return t&&e.x>t.x0-2.6?t:null}function ub(n){let e=n.level.views||[],t="diorama",i=0;for(let s of e)n.players.every(r=>r.x>s.x0)&&(t=s.id,i=s.dir||0);if(t==="diorama"&&n.view!=="diorama"){let s=e.find(r=>r.id===n.view);s&&n.players.some(r=>r.x>s.x0-1)&&(t=n.view,i=n.viewDir)}t!==n.view&&(n.view=t,n.viewDir=i,n.viewAt=Math.round(n.time*100)/100)}function db(n,e){let t=n.level,i=t.glide;for(let s=(t.gusts||[]).length-1;s>=0;s--){let r=t.gusts[s];r.ttl-=e,r.x+=(r.vx||0)*e,r.z+=(r.vz||0)*e,r.ttl<=0&&t.gusts.splice(s,1)}if(i&&n.players.some(s=>s.x<i.landX-.3&&s.y<-3)){if(n.friend==="turtle"&&!n.friendUsed){let s=n.players.find(r=>r.role==="stitch");d0(n,"catch",s.x,-1,s.z);for(let r of n.players)r.y=Math.max(r.y,-1),r.vy=13,r.stun=0,r.vx=Math.max(r.vx,6);mt(n,"The turtle!","Our turtle caught us! Up we go!","tide",null);return}i.fails++;for(let s of n.players){let r=t.spawn[s.role==="stitch"?0:1];s.x=r.x,s.y=r.y,s.z=r.z,s.vx=s.vy=s.vz=0,s.stun=0,s.stats.falls++}for(let s of t.clouds||[])s.gone=!1;t.gusts.length=0,mt(n,"Into the sea!","Hold on tight, Tide. Again!","lumen",null)}}function u0(n,e,t){let i=n.level,s=(i.walls||[]).find(r=>r.id==="cages");return!s||s.open||n.friend||Kd(s,t.x,t.z)>(t.role==="stitch"?3.2:2.6)?!1:(n.friend=e,n.friendUsed=!1,s.open=!0,t.stats.combos++,n.friendEvent={kind:"freed",who:e,x:s.x,y:1,z:e==="turtle"?-.6:.6,at:Math.round(n.time*100)/100},n.sparks.push({x:s.x,y:1,z:0,color:e==="turtle"?"#7be39a":"#ffd86b",ttl:.9}),mt(n,e==="turtle"?"Turtle freed!":"Gull freed!",e==="turtle"?"Go on, little one!":"Fly, gull! Fly!",t.role==="stitch"?"lumen":"tide",null),!0)}function d0(n,e,t,i,s){n.friendUsed=!0,n.friendEvent={kind:e,who:n.friend,x:t,y:i,z:s,at:Math.round(n.time*100)/100},n.sparks.push({x:t,y:i,z:s,color:n.friend==="turtle"?"#7be39a":"#ffd86b",ttl:.9})}function fb(n){let e=n.level;for(let t of e.pads||[])if(!t.done&&n.players.some(i=>i.grounded&&Math.hypot(i.x-t.x,i.z-t.z)<t.r&&Math.abs(i.y-t.y)<.6)){t.done=!0;for(let i of t.opens){let s=(e.walls||[]).find(o=>o.id===i);s&&(s.open=!0,s.kind==="turn"&&(s.turned=!0));let r=e.platforms.find(o=>o.id===i);r&&(r.active=!0)}n.sparks.push({x:t.x,y:t.y+.4,z:t.z,color:"#ffe875",ttl:.7}),mt(n,"Click!",t.id==="pad1"?"Door open, come on in!":"That turned it! Your way is open!","lumen",null)}if(n.friend==="gull"&&!n.friendUsed){let t=n.players.find(i=>i.role==="stitch");for(let i of e.walls||[])i.jam&&t.tiny&&Math.abs(t.x-i.x)<1.6&&t.z>i.hole[0]-.6&&t.z<i.hole[1]+.6&&(i.jam=!1,d0(n,"peck",i.x,i.y+1,(i.hole[0]+i.hole[1])/2),mt(n,"The gull!","Our gull! It pecked the gears loose!","lumen",null))}for(let t of e.cps||[])t.x>e.checkpoint.x&&n.players.some(i=>i.grounded&&i.x>t.x&&Math.abs(i.y-t.y)<1.2)&&(e.checkpoint={...t});for(let t of n.players)t.tiny&&Ua(e,t)!=="shrink"&&(t.tiny=!1)}function pb(n,e){let t=n.level,i=t.chase;if(!i||i.done)return;if(!i.active){t.goal.unlocked&&n.players.some(l=>l.x>i.trigger)&&(i.active=!0,i.waveX=i.startWave,mt(n,"Storm wave!","Wave! Run, Tide!","lumen",null));return}if(n.players.every(l=>l.x>i.endX)){i.done=!0,i.active=!1;return}if(i.waveX+=i.speed*e,!n.players.some(l=>l.x<i.waveX+.4||l.y<-3))return;let r=Math.min(...n.players.map(l=>l.x)),o=[...i.restarts].reverse().find(l=>r>l.x-.5)||i.restarts[0];i.waveX=o.wave,i.caught++;for(let l of n.players)l.x=o.x+(l.role==="stitch"?.6:-.6),l.y=.6,l.z=l.role==="stitch"?-.8:.8,l.vx=l.vy=l.vz=0,l.dashTimer=0,l.stats.falls++;for(let l of t.platforms)l.kind==="bump"&&(l.timer=0,l.active=!1);t.checkpoint={x:o.x,y:.6,z:0},n.sparks.push({x:o.x,y:1,z:0,color:"#9cf6ff",ttl:.8}),mt(n,"Wave got us!","Again! Stay together!","tide",null)}function mb(n){var t;let e=[];for(let i of n.level.platforms)i.active!==!1&&e.push({x:i.x,y:i.y,z:i.z,w:i.w,h:i.h,d:i.d});for(let i of n.nails)i.pinned&&((t=i.targetId)!=null&&t.startsWith("peg-"))&&e.push({x:i.x,y:i.y-.12,z:i.z,w:1.75,h:.24,d:1.45});return e}function f0(n,e=1/60){var u,d;if(n.paused)return;e=Gt(e,0,1/30),n.time+=e;let t=lh[n.variant]||lh.coastal;for(let c of[n.beams,n.waves,n.trails,n.pings,n.sparks])for(let f=c.length-1;f>=0;f--)c[f].ttl-=e,c[f].maxR&&(c[f].r=c[f].maxR*(1-Math.max(0,c[f].ttl)/.42)),c[f].ttl<=0&&c.splice(f,1);if(n.phase==="cutscene"){eb(n,e);return}if(n.phase==="chapterClear"){n.phaseTime-=e,n.phaseTime<=0&&(n.scenesOn?Zd(n,n.chapter===1?"ch1to2":"ch2to3",{load:n.chapter+1}):c0(n,n.chapter+1));return}if(n.phase==="victory"){n.phaseTime+=e;return}let i=n.level;i.liftTimer>0&&(i.liftTimer=Math.max(0,i.liftTimer-e)),i.windTimer>0&&(i.windTimer=Math.max(0,i.windTimer-e));let s=n.players.find(c=>c.role==="stitch");for(let c of i.platforms)c.kind==="float"&&(c.active=i.liftTimer>0),c.kind==="bump"&&(c.timer=Math.max(0,c.timer-e),c.active=c.timer>0),c.kind==="cog"&&(c.active=(i.windTimer||0)>0),c.dark&&(c.active=!!c.lit||!!(s!=null&&s.lantern)&&Math.hypot(c.x-s.x,c.z-s.z)<(i.lanternRadius||4.2));let r=mb(n);for(let c of i.gears||[])c.angle+=c.speed*e;for(let c of i.latches)!c.pinned&&!c.locked&&(c.phase+=e*2.2);for(let c of i.seesaws)c.cooldown=Math.max(0,c.cooldown-e),c.tilt*=Math.exp(-6*e);let o=n.players[0],l=n.players[1];n.synergy=Math.hypot(o.x-l.x,o.z-l.z)<4.2&&Math.abs(o.y-l.y)<2.5;let a=6.6*t.speedMul*(n.synergy?1.12:1);for(let c of i.enemies||[])c.state==="patrol"?(c.x+=c.vx*e,c.x>=c.maxX&&(c.x=c.maxX,c.vx=-Math.abs(c.vx)),c.x<=c.minX&&(c.x=c.minX,c.vx=Math.abs(c.vx)),c.facing=c.vx>=0?0:Math.PI):c.state==="stunned"?(c.timer-=e,c.timer<=0&&(c.state="patrol")):c.state==="ko"&&(c.timer-=e,c.timer<=0&&(c.state="patrol",c.x=(c.minX+c.maxX)/2));for(let c of n.players){let f=n.players.find(M=>M!==c),p=c.bot?ob(n,c):n.time-c.lastInput>.7?qi():c.input;if(c.stun=Math.max(0,(c.stun||0)-e),c.bubble=Math.max(0,(c.bubble||0)-e),c.stun>0&&(p=qi()),n.view==="chase"&&!c.bot){let M=Math.cos(n.viewDir||0),v=Math.sin(n.viewDir||0);p={...p,x:-p.z*M-p.x*v,z:-p.z*v+p.x*M}}let y=hb(i,c);y&&(p={...p,z:0}),c.role==="stitch"&&((u=i.bells)!=null&&u.length)?(c.lanternHold=p.power&&c.grounded?c.lanternHold+e:p.power&&c.lantern?c.lanternHold:0,c.lantern=c.lanternHold>.3):(c.lantern=!1,c.lanternHold=0),c.powerCd=Math.max(0,c.powerCd-e),c.powerAnim=Math.max(0,c.powerAnim-e),c.dashCd=Math.max(0,(c.dashCd||0)-e),c.dashAnim=Math.max(0,(c.dashAnim||0)-e),c.coyote=c.grounded?.12:Math.max(0,c.coyote-e),c.jumpBuf=Math.max(0,c.jumpBuf-e),c.bot&&p.jump&&!c.prev.jump&&(c.jumpBuf=.14);let x=Math.hypot(p.x,p.z)>.15;if(x&&(c.facing=Math.atan2(p.z,p.x)),!c.lantern&&(p.dash&&!c.prev.dash||p.alt&&!c.prev.alt&&(x||!c.grounded))&&c.dashCd<=0&&(c.dashCd=.52,c.dashTimer=.17,c.dashAnim=.26,c.dashDx=Math.cos(c.facing),c.dashDz=Math.sin(c.facing),c.vy=Math.max(c.vy,1.5),n.fx.dash++,n.variant==="neon"&&n.synergy&&(c.vy=7.5,c.dashTimer=.22)),c.dashTimer>0)c.dashTimer-=e,c.vx=c.dashDx*15.8*t.speedMul,c.vz=c.dashDz*15.8*t.speedMul,n.trails.push({x:c.x,y:c.y+.45,z:c.z,color:c.color,ttl:.24});else{let M=1-Math.exp((c.grounded?-16:-4.5)*e),v=c.lantern?a*.45:c.tiny?a*.85:a;c.vx+=(p.x*v-c.vx)*M,c.vz+=(p.z*v-c.vz)*M}let E=i.boss;if(E&&E.awake&&E.suctionActive&&E.state==="sweep"&&c.dashTimer<=0){let M=E.x-c.x,v=E.z-c.z,w=Math.hypot(M,v);if(w>1.6&&w<11){let D=(1.4+(3-E.hp)*.55)*e;c.vx+=M/w*D*2.2,c.vz+=v/w*D*2.2}}if(c.lantern&&(c.jumpBuf=0),c.jumpBuf>0&&(c.coyote>0||c.canDoubleJump)){let M=c.coyote<=0;M&&(c.canDoubleJump=!1),c.vy=M?Math.max(c.vy,7):10.4,c.grounded=!1,c.coyote=0,c.jumpBuf=0}if(p.power&&!c.prev.power&&(c.role==="stitch"?ib(n,c):sb(n,c)),c.role==="stitch"){let M=p.alt&&!x&&c.grounded,v=c.recallHold;if(c.recallHold=M?c.recallHold+e:0,M&&v<.6&&c.recallHold>=.6&&n.nails.length){let w=D=>n.players.some(N=>N!==c&&N.grounded&&Math.abs(N.x-D.x)<1.2&&Math.abs(N.z-D.z)<1&&Math.abs(N.y-D.y)<.3);n.nails=n.nails.filter(w),mt(n,"Prisms recalled!","Light-Prisms recalled!","lumen","ch2_recall")}}p.alt&&!c.prev.alt&&!x&&c.grounded&&(c.role==="stitch"||(n.pings.push({x:c.x,y:c.y+1.3,z:c.z,color:c.color,ttl:1.8}),mt(n,`${c.name}: Over here!`,null,"tide","tide_ping"))),c.kite=Ua(i,c)==="kite"&&!!p.power&&!c.grounded&&!(c.stun>0),c.kite&&c.x<-11.5&&(c.vx=Math.max(c.vx,7.2));let T=n.players.find(M=>M.role==="stitch");c.tow=c.role==="patch"&&!!(T!=null&&T.kite)&&!c.grounded&&Math.hypot(T.x-c.x,T.y-c.y,T.z-c.z)<5.5,c.tow&&(c.vx=T.vx+(T.x-1.3-c.x)*4,c.vy=T.vy+(T.y-1.2-c.y)*4,c.vz=T.vz+(T.z-c.z)*4);let _=c.y;if(c.x+=c.vx*e,c.z=Gt(c.z+c.vz*e,-5.2,5.2),c.dashTimer<=0&&!c.tow&&(c.vy-=24*t.gravMul*e),c.kite&&c.vy<-1.3&&(c.vy=-1.3),c.kite||c.tow)for(let M of i.gusts||[])Math.hypot(c.x-M.x,c.z-M.z)<M.r&&c.y>M.y-2.5&&c.y<M.y+6.5&&(c.vy=Math.max(c.vy,5));for(let M of i.clouds||[])!M.gone&&Math.abs(c.x-M.x)<M.w/2&&Math.abs(c.z-M.z)<M.d/2&&Math.abs(c.y+.5-M.y)<M.h/2&&!(c.stun>0)&&(c.stun=.5,c.vy=-4,n.sparks.push({x:c.x,y:c.y+.6,z:c.z,color:"#68e8ff",ttl:.5}));c.y+=c.vy*e,c.grounded=!1;for(let M of i.crates)!M.broken&&M.id==="saltTut"&&Math.abs(c.x-M.x)<1.1&&c.y<4.8&&c.x<M.x&&(c.x=M.x-1.1);for(let M of i.walls||[]){if(!nb(M,c,i)||c.y>M.y+M.h||c.y+1.2<M.y)continue;let v=M.w/2+.3-Math.abs(c.x-M.x),w=M.d/2+.3-Math.abs(c.z-M.z);v>0&&w>0&&(v<w?(c.x+=Math.sign(c.x-M.x||-1)*v,c.vx=0):(c.z+=Math.sign(c.z-M.z||1)*w,c.vz=0))}let R=i.boss;if(R&&R.state!=="defeated"&&c.y<R.coreY-.3&&!(c.tiny&&i.windTimer>0)){let M=c.x-R.x,v=c.z-R.z,w=Math.hypot(M,v);if(w<1.3){let D=w>.01?1.3/w:0;c.x=R.x+(w>.01?M*D:1.3),c.z=R.z+v*D}}if(y){let M=c.role==="stitch"?-.8:.8;c.z=c.x>((d=y.lane0)!=null?d:y.x0)?M:c.z+(M-c.z)*Math.min(1,e*9)}if(f&&Math.abs(c.y-f.y)<.9){let M=c.x-f.x,v=c.z-f.z,w=Math.hypot(M,v);if(w<.6){let D=(.6-w)/2,N=w>.01?M/w:c.role==="stitch"?-1:1,O=w>.01?v/w:0;c.x+=N*D,c.z+=O*D}}for(let M of r){let v=M.y+M.h/2;Math.abs(c.x-M.x)<=M.w/2+.28&&Math.abs(c.z-M.z)<=M.d/2+.28&&c.vy<=0&&_>=v-.35&&c.y<=v&&(c.y=v,c.vy=0,c.grounded=!0,c.canDoubleJump=!0)}for(let M of i.gears||[]){let v=M.y+.22;if(Math.hypot(c.x-M.x,c.z-M.z)<=M.r+.25&&c.vy<=0&&_>=v-.38&&c.y<=v){c.y=v,c.vy=0,c.grounded=!0,c.canDoubleJump=!0;let D=c.x-M.x,N=c.z-M.z,O=M.speed*e;c.x=M.x+D*Math.cos(O)-N*Math.sin(O),c.z=Gt(M.z+D*Math.sin(O)+N*Math.cos(O),-5.2,5.2)}}!c.grounded&&c.vy<-1&&f&&Math.hypot(c.x-f.x,c.z-f.z)<.75&&c.y>f.y+.5&&c.y<f.y+1.35&&(c.vy=10.4*1.28*t.springMul,c.canDoubleJump=!0,n.fx.spring++,n.sparks.push({x:c.x,y:c.y,z:c.z,color:"#68ffcf",ttl:.4}));for(let M of i.motes||[]){let v=n.synergy?2.2:1.35;!M.taken&&Math.hypot(c.x-M.x,c.z-M.z)<v&&Math.abs(c.y+.5-M.y)<1.6&&(M.taken=!0,c.stats.combos++,n.variant==="neon"&&(c.dashCd=0),n.fx.mote++,n.sparks.push({x:M.x,y:M.y,z:M.z,color:"#ffe875",ttl:.45}))}for(let M of i.enemies||[]){if(M.state==="ko"||M.state==="hidden")continue;let v=Math.hypot(c.x-M.x,c.z-M.z);if(v<1.05&&Math.abs(c.y-M.y)<1.25){let w=c.vy<-1.2&&_>M.y+.55;if(c.dashTimer>0)M.state==="stunned"||n.variant==="crafted"?(M.state="ko",M.timer=9,c.stats.combos+=2,n.fx.ko++):(M.state="stunned",M.timer=5,c.stats.combos++),n.sparks.push({x:M.x,y:M.y+.6,z:M.z,color:c.color,ttl:.55});else if(w)c.vy=10.4*1.18*t.springMul,c.canDoubleJump=!0,M.state==="stunned"||n.variant==="crafted"?(M.state="ko",M.timer=9,c.stats.combos+=2,n.fx.ko++):(M.state="stunned",M.timer=5,c.stats.combos++),n.fx.spring++,n.sparks.push({x:M.x,y:M.y+.6,z:M.z,color:"#68ffcf",ttl:.5});else if(M.state==="patrol"){let D=v>.05?(c.x-M.x)/v:-1,N=v>.05?(c.z-M.z)/v:0;c.vx=D*5.8,c.vz=N*5.8,c.vy=5.2,c.grounded=!1}}}for(let M of i.springs)Math.hypot(c.x-M.x,c.z-M.z)<M.r&&Math.abs(c.y-M.y)<.85&&c.vy<=1&&(c.vy=(M.power||14.8)*t.springMul,c.grounded=!1,c.canDoubleJump=!1,n.fx.spring++,n.sparks.push({x:M.x,y:M.y+.3,z:M.z,color:"#68f0ff",ttl:.45}));for(let M of i.switches)if(!M.triggered&&Math.hypot(c.x-M.x,c.z-M.z)<M.r&&Math.abs(c.y-M.y)<1.2){M.triggered=!0;let v=i.platforms.find(w=>w.id===M.opens);v&&(v.active=!0),mt(n,"Walkway lowered!","Tower bell rung! The walkway is down \u2014 let's unlock the Solar Sea-Gate together!","lumen","ch1_walkway")}let b=(i.noCheckpoint||[]).some(([M,v])=>c.x>M&&c.x<v)||f&&f.x<c.x-8;c.grounded&&c.y<1.5&&c.x>i.checkpoint.x+6&&!b&&(i.checkpoint={x:c.x,y:c.y+.5,z:Gt(c.z,-1.8,1.8)}),c.y<-5.5&&(c.stats.falls++,c.x=i.checkpoint.x,c.y=i.checkpoint.y+1,c.z=Gt((i.checkpoint.z||0)+(c.role==="stitch"?-.9:.9),-2.4,2.4),c.vx=c.vy=c.vz=0),c.prev={...p}}pb(n,e),ub(n),fb(n),db(n,e);let h=i.boss;if(h&&!h.awake&&n.players.every(c=>c.x>-11&&c.grounded)&&(h.awake=!0,h.strikeTimer=2.5,mt(n,"Tempest-9!","We made it! Now for the storm machine!","lumen",null)),h&&h.awake&&h.state==="sweep"){let c=n.players.find(f=>f.role==="stitch");h.hp===2&&c.tiny&&i.windTimer>0&&Math.hypot(c.x-h.x,c.z-h.z)<1&&c.y<1?(c.tiny=!1,c.vz=6,c.vy=7,qd(n)):h.hp===1&&Math.hypot(c.x-h.x,c.y+.5-h.coreY,c.z-h.z)<1.7&&qd(n)}if(h&&h.awake&&h.state!=="defeated"){if(h.state==="sweep"){if(h.angle=Math.sin(n.time*(1.2+(3-h.hp)*.45))*.9,h.suctionActive=!0,h.strikeTimer-=e,h.strikeTimer<=0&&!h.big){h.strikeTimer=Math.max(1.8,3.4-(3-h.hp)*.65),h.strikeCount=(h.strikeCount||0)+1;let c=Math.floor(n.time)%2,f=n.players[c];h.strikeCount%3===0?(h.big={target:c,x:f.x,z:f.z,r:2.4,ttl:2.4},mt(n,`Big strike on ${f.role==="stitch"?"Lumen":"Tide"}!`,f.role==="stitch"?"Lumen, it's charging at you! Tide \u2014 bubble or beam, quick!":"It's aiming at Tide! Lumen, blind it \u2014 or Tide, bubble up!","boss",null)):h.hazards.push({x:Gt(f.x,-8,8),z:Gt(f.z,-1,4.5),r:1.5,ttl:1.35,struck:!1})}}else h.stateTimer-=e,h.stateTimer<=0&&(h.state="sweep",h.suctionActive=!0,n.nails=n.nails.filter(c=>c.targetId!=="boss-latch"));if(h.big){let c=h.big,f=n.players[c.target];c.ttl-=e,c.ttl>.8&&(c.x=f.x,c.z=f.z),c.ttl<=0&&(h.big=null,f.bubble>0?(n.sparks.push({x:f.x,y:f.y+.8,z:f.z,color:"#5ce8ff",ttl:.6}),mt(n,"Blocked!","The bubble held!","tide",null)):Math.hypot(f.x-c.x,f.z-c.z)<c.r&&f.y<1.6&&(f.stun=1.6,f.vy=7.5,f.vz=5.5,h.hp<h.maxHp&&h.state==="sweep"&&h.hp++,n.sparks.push({x:c.x,y:.4,z:c.z,color:"#ff466e",ttl:.7}),mt(n,"Direct hit!","HA! The storm feeds on your mistakes!","boss",null)))}for(let c=h.hazards.length-1;c>=0;c--){let f=h.hazards[c];if(f.ttl-=e,f.ttl<=.25&&!f.struck){f.struck=!0,n.sparks.push({x:f.x,y:.4,z:f.z,color:"#68e8ff",ttl:.4});for(let p of n.players)Math.hypot(p.x-f.x,p.z-f.z)<f.r&&p.y<1.2&&(p.vy=6.5,p.vz=4.5)}f.ttl<=0&&h.hazards.splice(c,1)}}n.chapter<3&&i.goal.unlocked&&n.players.every(f=>Math.hypot(f.x-i.goal.x,f.z-i.goal.z)<i.goal.r+1.5)&&(n.phase="chapterClear",n.phaseTime=2.6,mt(n,`Chapter ${n.chapter} Complete!`,n.chapter===1?"Star-Shard secured! Higher up the lighthouse we go!":"Two shards down \u2014 only Tempest-9 left at the Storm Crown!","lumen",n.chapter===1?"ch1_clear":"ch2_clear"))}function ch(n){return{kind:"coop",variant:n.variant||"coastal",synergy:!!n.synergy,phase:n.phase,paused:!!n.paused,time:n.time,chapter:n.chapter,chapterTitle:n.chapterTitle,story:n.story,speaker:n.speaker,voiceId:n.voiceId,event:n.event,call:n.call,objective:tb(n),view:n.view||"diorama",viewAt:n.viewAt||0,viewDir:n.viewDir||0,friend:n.friend||null,friendUsed:!!n.friendUsed,friendEvent:n.friendEvent?{...n.friendEvent}:null,scene:n.scene?{id:n.scene.id,t:n.scene.t,dur:n.scene.dur}:null,chase:n.level.chase?{active:n.level.chase.active,done:n.level.chase.done,waveX:n.level.chase.waveX,caught:n.level.chase.caught}:null,players:n.players.map(e=>({id:e.id,name:e.name,role:e.role,color:e.color,bot:e.bot,x:e.x,y:e.y,z:e.z,vx:e.vx,vy:e.vy,vz:e.vz,facing:e.facing,grounded:e.grounded,powerAnim:e.powerAnim,dashAnim:e.dashAnim||0,stats:{...e.stats},stun:e.stun||0,bubble:e.bubble||0,lantern:!!e.lantern,tiny:!!e.tiny,power:Ua(n.level,e),kite:!!e.kite,tow:!!e.tow})),level:{platforms:n.level.platforms.map(e=>({...e})),crystals:(n.level.crystals||[]).map(e=>({...e})),plates:n.level.plates.map(e=>({...e})),seesaws:n.level.seesaws.map(e=>({...e})),switches:n.level.switches.map(e=>({...e})),latches:n.level.latches.map(e=>({...e})),springs:n.level.springs.map(e=>({...e})),crates:n.level.crates.map(e=>({...e})),gears:(n.level.gears||[]).map(e=>({...e})),motes:(n.level.motes||[]).map(e=>({...e})),enemies:(n.level.enemies||[]).map(e=>({...e})),pegSockets:(n.level.pegSockets||[]).map(e=>({...e})),pegWall:n.level.pegWall?{...n.level.pegWall}:null,goal:{...n.level.goal},walls:(n.level.walls||[]).map(e=>({...e})),pumps:(n.level.pumps||[]).map(e=>({...e})),pool:n.level.pool?{...n.level.pool}:null,liftTimer:n.level.liftTimer||0,liftTime:n.level.liftTime||0,mirrorRig:n.level.mirrorRig?{...n.level.mirrorRig,mirrors:n.level.mirrorRig.mirrors.map(e=>({...e})),lock:{...n.level.mirrorRig.lock},storm:{...n.level.mirrorRig.storm}}:null,bells:(n.level.bells||[]).map(e=>({...e,lights:[...e.lights]})),lanternRadius:n.level.lanternRadius||0,keys:(n.level.keys||[]).map(e=>({...e})),pads:(n.level.pads||[]).map(e=>({...e,opens:[...e.opens]})),windTimer:n.level.windTimer||0,windTime:n.level.windTime||0,views:(n.level.views||[]).map(e=>({id:e.id,x0:e.x0,dir:e.dir||0})),clouds:(n.level.clouds||[]).map(e=>({...e})),cages:(n.level.cages||[]).map(e=>({...e})),gusts:(n.level.gusts||[]).map(e=>({...e})),boss:n.level.boss?{...n.level.boss,big:n.level.boss.big?{...n.level.boss.big}:null,hazards:n.level.boss.hazards.map(e=>({...e}))}:null},nails:n.nails.map(e=>({...e})),beams:n.beams.map(e=>({...e})),waves:n.waves.map(e=>({...e})),trails:(n.trails||[]).map(e=>({...e})),pings:n.pings.map(e=>({...e})),sparks:n.sparks.map(e=>({...e})),fx:{...n.fx}}}(function(n){if(n.document&&n.document.head){var e=n.document.createElement("style");e.textContent='[data-game-input],[data-game-input] *{-webkit-user-select:none!important;user-select:none!important;-webkit-touch-callout:none!important;-webkit-user-drag:none}[data-game-input] input,[data-game-input] textarea,[data-game-input] select,[data-game-input] [contenteditable="true"]{-webkit-user-select:text!important;user-select:text!important;-webkit-touch-callout:default!important}',n.document.head.appendChild(e)}function t(l,a){if(!l)return function(){};l.setAttribute("data-game-input","true");var h=l.ownerDocument||n.document,u=!1;function d(y){var x=y&&y.nodeType===3?y.parentElement:y;return!!(x&&x.closest&&x.closest('input,textarea,select,[contenteditable]:not([contenteditable="false"])'))}function c(){if(!u){var y=h.defaultView&&h.defaultView.getSelection?h.defaultView.getSelection():null;if(!(!y||y.isCollapsed||d(y.anchorNode)||d(y.focusNode))&&!(!l.contains(y.anchorNode)&&!l.contains(y.focusNode))){u=!0;try{y.removeAllRanges(),a()}finally{u=!1}}}}function f(y){d(y.target)||y.preventDefault()}for(var p=0;p<3;p++)l.addEventListener(["selectstart","dragstart","contextmenu"][p],f,!0);return l.addEventListener("pointerdown",c,!0),h.addEventListener("selectionchange",c),function(){for(var y=0;y<3;y++)l.removeEventListener(["selectstart","dragstart","contextmenu"][y],f,!0);l.removeEventListener("pointerdown",c,!0),h.removeEventListener("selectionchange",c),l.removeAttribute("data-game-input")}}function i(l){var a=Math.min(1,Math.abs(l));return a<=.06?0:Math.sign(l)*Math.pow((a-.06)/.94,1.2)}function s(l,a,h,u){var d=l-h.x,c=a-h.y,f=Math.hypot(d,c);if(f>u){var p=1-u/f;h.x+=d*p,h.y+=c*p,d*=u/f,c*=u/f,f=u}var y=i(f/u),x=f?y/f:0;return{dx:d,dy:c,x:d*x,y:c*x}}function r(l,a,h){var u=null,d=1/0;return l.forEach(function(c){if(!(c.disabled||c.hidden)){var f=c.getBoundingClientRect();if(!(!f.width||!f.height)){var p=Math.pow((a-f.left-f.width/2)/f.width,2)+Math.pow((h-f.top-f.height/2)/f.height,2);p<d&&(d=p,u=c)}}}),u}function o(l,a){if(!l)return function(){};var h=function(u){if(!(u.button!=null&&u.button!==0)&&!a.some(function(f){return f===u.target||f.contains(u.target)})){var d=r(a,u.clientX,u.clientY);if(d){u.preventDefault(),u.stopPropagation();var c;try{c=new PointerEvent("pointerdown",{bubbles:!0,cancelable:!0,pointerId:u.pointerId,pointerType:u.pointerType,isPrimary:u.isPrimary,clientX:u.clientX,clientY:u.clientY,button:u.button,buttons:u.buttons})}catch(f){c=new Event("pointerdown",{bubbles:!0,cancelable:!0}),["pointerId","pointerType","isPrimary","clientX","clientY","button","buttons"].forEach(function(p){Object.defineProperty(c,p,{value:u[p]})})}d.dispatchEvent(c)}}};return l.addEventListener("pointerdown",h),function(){l.removeEventListener("pointerdown",h)}}n.CPThumb={curve:i,sample:s,closest:r,fillActionGaps:o,protect:t}})(globalThis);function p0(n,{pauseButton:e=!1,onSwap:t=null,onVariant:i=null}={}){let s=re=>document.getElementById(re),r={x:0,z:0},o=new Set,l=new Set,a=[],h=[],u=!0,d="stitch",c=!1,f="coastal",p={" ":"jump",j:"power",k:"alt",shift:"dash"},y=(re,we,ke,ue)=>{re.addEventListener(we,ke,ue),h.push(()=>re.removeEventListener(we,ke,ue))};function x(){let re=Number(l.has("d")||l.has("arrowright"))-Number(l.has("a")||l.has("arrowleft")),we=Number(l.has("s")||l.has("arrowdown"))-Number(l.has("w")||l.has("arrowup"));!re&&!we&&(re=r.x,we=r.z);let ke={t:"coop:input",x:u?re:0,z:u?we:0,jump:!1,power:!1,alt:!1,dash:!1};if(u){for(let ue of["jump","power","alt"])ke[ue]=o.has(ue);for(let[ue,q]of Object.entries(p))l.has(ue)&&(ke[q]=!0)}return ke}let g=(re=!1)=>{c||n(re?{...x(),reset:!0}:x())},E=0;function T(re,we,ke,ue){let q=null,L=!1;function k(){if(q===null)return!1;let xe=q;q=null,L=!1,ue();try{re.releasePointerCapture(xe)}catch(ye){}return!0}y(re,"pointerdown",xe=>{if(!(q!==null||!u||re.disabled)){xe.preventDefault(),q=xe.pointerId;try{re.setPointerCapture(q),L=!0}catch(ye){}we(xe),E=performance.now(),g()}}),y(re,"pointermove",xe=>{if(xe.pointerId===q){if(xe.pointerType==="mouse"&&xe.buttons===0){k()&&g();return}if(ke){xe.preventDefault(),ke(xe);let ye=performance.now();ye-E>=33&&(E=ye,g())}}});let ee=xe=>{xe.pointerId===q&&k()&&g()};for(let xe of["pointerup","pointercancel"])y(window,xe,ee,!0);y(re,"lostpointercapture",ee),a.push({release:k,check(){q!==null&&L&&re.hasPointerCapture&&!re.hasPointerCapture(q)&&k()&&g()}})}let _=s("move"),R=_.querySelector(".stick-base"),b=_.querySelector(".stick-knob"),M={x:0,y:0},v=48;T(_,re=>{let we=_.getBoundingClientRect();M.x=re.clientX,M.y=re.clientY,v=Math.min(64,Math.max(44,we.width*.24)),r.x=r.z=0,R.style.left=M.x-we.left+"px",R.style.top=M.y-we.top+"px"},re=>{let we=globalThis.CPThumb.sample(re.clientX,re.clientY,M,v),ke=_.getBoundingClientRect();r.x=we.x,r.z=we.y,R.style.left=M.x-ke.left+"px",R.style.top=M.y-ke.top+"px",b.style.transform=`translate(${we.dx}px,${we.dy}px)`},()=>{r.x=r.z=0,b.style.transform="",R.style.left="50%",R.style.top="50%"});for(let re of document.querySelectorAll("[data-action]")){let we=re.dataset.action;T(re,()=>{var ke;o.add(we),re.classList.add("held");try{(ke=navigator.vibrate)==null||ke.call(navigator,8)}catch(ue){}},null,()=>{o.delete(we),re.classList.remove("held")})}let D=globalThis.CPThumb.fillActionGaps(s("controls").querySelector(".actions"),[...document.querySelectorAll("[data-action]")]),N=()=>{a.forEach(re=>re.release()),o.clear(),r.x=r.z=0},O=(re=!0)=>{N(),l.clear();for(let we of document.querySelectorAll("[data-action]"))we.classList.remove("held");g(re)},J=globalThis.CPThumb.protect(s("controls"),()=>O(!0));for(let re of["blur","pagehide","resize","orientationchange"])y(window,re,()=>O(!0));for(let re of["touchend","touchcancel"])y(window,re,we=>{var ke;(ke=we.touches)!=null&&ke.length||(N(),g(!1))},!0);y(document,"visibilitychange",()=>{document.hidden&&O(!0)});let ne=["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"," ","j","k","shift","v","tab","r"];function X(re,we){if(we&&re.repeat)return;let ke=re.key.toLowerCase();if(!(!u||!ne.includes(ke))){if(re.preventDefault(),ke==="tab"){we&&t&&t();return}if(ke==="v"){we&&i&&i();return}if(ke==="r"){we&&O(!0);return}we?l.add(ke):l.delete(ke),g()}}y(window,"keydown",re=>X(re,!0)),y(window,"keyup",re=>X(re,!1));let Q=setInterval(()=>{u&&!document.hidden&&(a.forEach(re=>re.check()),g())},100),Y=s("controls").querySelector(".control-head"),ae=document.createElement("button");ae.type="button",ae.textContent="Style: Coastal",ae.hidden=!0;let ge=["coastal","neon","crafted"];ae.onclick=()=>{let re=ge[(ge.indexOf(f)+1)%ge.length];n({t:"coop:variant",variant:re})},Y.appendChild(ae);let be=document.createElement("button");be.textContent="End",be.hidden=!0,be.onclick=()=>{O(!0),n({t:"coop:quit"})},Y.appendChild(be);let _e=e?document.createElement("button"):null;return _e&&(_e.type="button",_e.textContent="Pause",_e.onclick=()=>{O(!0),n({t:"game:pause",paused:!0})},Y.appendChild(_e)),{reset:O,update(re,we){let ke=re.players.find(k=>k.id===(we==null?void 0:we.id)),ue=!!ke&&!ke.bot&&!re.paused;u&&!ue&&O(!0),u=ue,d=(ke==null?void 0:ke.role)||"stitch",f=re.variant||"coastal";let q={coastal:"Coastal",neon:"Neon",crafted:"Crafted"};ae.textContent=`Style: ${q[f]||"Coastal"}`,ae.hidden=!(we!=null&&we.isHost),be.hidden=!(we!=null&&we.isHost),_e&&(_e.disabled=!u),s("controls").classList.toggle("spectator",!u);let L=d==="stitch";s("identity").textContent=ke?L?`${ke.name} \xB7 LUMEN (SUN-BEAM)`:`${ke.name} \xB7 TIDE (TIDAL BELL)`:"SPECTATING \xB7 2 PLAYERS MAX",s("roleHint").textContent=L?"BEAM CRYSTALS/ENEMIES \xB7 MOVE+DASH":"WAVE ICE/ENEMIES \xB7 MOVE+DASH",s("power").textContent=L?"BEAM":"WAVE",s("power").classList.toggle("patch",!L),s("alt").textContent=L?"DASH / RECALL":"DASH / PING"},stop(){c||(O(!0),c=!0,J(),D(),clearInterval(Q),h.forEach(re=>re()),ae.remove(),be.remove(),_e==null||_e.remove())}}}function m0({voiceUrl:n=null}={}){let e=null,t=null,i=null,s=null,r=null,o=null,l=null,a=null,h=null,u=null,d=null,c=null,f=null,p=!1,y=null,x="explore",g=0,E=new Map,T=new Map,_=null,R=0,b=0,M=null,v=null,w=new Map,D=.3,N=3,O=8,J=(P,S)=>/_(intro|clear|victory)$/.test(P||"")?3:S==="boss"?2:1;function ne(P,S,V){var m;if(!e||!S)return;let te=e.currentTime,C=J(P,V);if(!(te-((m=w.get(P))!=null?m:-99)<O)){if(te>=R||C>b){Q(P,S,V,C);return}(!M||C>=M.prio)&&(M={id:P,buf:S,speaker:V,prio:C,at:te}),v&&clearTimeout(v),v=setTimeout(X,Math.max(50,(R+D-te)*1e3))}}function X(){v=null;let P=M;M=null,!(!P||!e||e.currentTime-P.at>N)&&ne(P.id,P.buf,P.speaker)}function Q(P,S,V,te){w.set(P,e.currentTime),b=te,R=e.currentTime+S.duration,M&&M.prio<=te&&(M=null),Re(S,V)}let Y=null,ae=[293.66,369.99,440,587.33,554.37,440,369.99,440,329.63,440,523.25,659.25,587.33,493.88,440,369.99],ge=[[146.83,220,293.66,369.99],[110,164.81,220,277.18],[123.47,185,246.94,293.66],[98,146.83,196,246.94]],be=[220,261.63,293.66,329.63,311.13,293.66,261.63,196],_e=[110,110,130.81,146.83,110,98,110,82.41];function re(P,S=1.65,V=2.6){let te=P.sampleRate,C=Math.floor(te*S),m=P.createBuffer(2,C,te);for(let A=0;A<2;A++){let z=m.getChannelData(A);for(let F=0;F<C;F++){let G=Math.pow(1-F/C,V);z[F]=(Math.random()*2-1)*G}}return m}function we(){if(!e||!u||d)return;let P=e.createBufferSource();P.buffer=u,P.loop=!0;let S=e.createBiquadFilter();S.type="lowpass",S.frequency.value=340,S.Q.value=.8;let V=e.createOscillator();V.type="sine",V.frequency.value=.14;let te=e.createGain();te.gain.value=170,V.connect(te).connect(S.frequency),P.connect(S).connect(l),P.start(),V.start(),d=P,c=S,f=V}function ke(){if(!e){let P=window.AudioContext||window.webkitAudioContext;if(!P)return!1;e=new P,i=e.createDynamicsCompressor(),i.threshold.value=-14,i.knee.value=18,i.ratio.value=4,i.attack.value=.006,i.release.value=.18,t=e.createGain(),t.gain.value=.82,i.connect(t).connect(e.destination),s=e.createGain(),s.gain.value=.52,s.connect(i),r=e.createGain(),r.gain.value=.78,r.connect(i),o=e.createGain(),o.gain.value=1.15,o.connect(i),l=e.createGain(),l.gain.value=.065,l.connect(i),h=e.createGain(),h.gain.value=1,h.connect(i);let S=e.createConvolver();S.buffer=re(e,1.55,2.5),a=e.createGain(),a.gain.value=.24,a.connect(S).connect(i);let V=Math.floor(e.sampleRate*3);u=e.createBuffer(1,V,e.sampleRate);let te=u.getChannelData(0),C=0,m=0,A=0;for(let z=0;z<V;z++){let F=Math.random()*2-1;C=.997*C+F*.029,m=.985*m+F*.032,A=.95*A+F*.048,te[z]=Math.max(-1,Math.min(1,(C+m+A+F*.18)*1.4))}we()}return e.state==="suspended"&&e.resume().catch(()=>{}),!0}function ue(P,S,{type:V="triangle",vol:te=.15,endFreq:C=null,delay:m=0,bus:A=r,reverb:z=0,cutoff:F=0,attack:G=.014}={}){if(!p||!e||e.state!=="running")return;let ce=e.currentTime+m,Z=e.createOscillator(),se=e.createGain();Z.type=V,Z.frequency.setValueAtTime(P,ce),C&&Z.frequency.exponentialRampToValueAtTime(Math.max(30,C),ce+S),se.gain.setValueAtTime(1e-4,ce),se.gain.linearRampToValueAtTime(te,ce+G),se.gain.exponentialRampToValueAtTime(1e-4,ce+S);let Me=Z;if(F>0){let Te=e.createBiquadFilter();Te.type="lowpass",Te.frequency.setValueAtTime(F,ce),Me.connect(Te),Me=Te}if(Me.connect(se),se.connect(A||r),z>0&&a){let Te=e.createGain();Te.gain.value=z,se.connect(Te).connect(a)}Z.start(ce),Z.stop(ce+S+.03)}function q(P=.14,S=.12,V=1200,te=0,C=r,m=1){if(!p||!e||!u||e.state!=="running")return;let A=e.currentTime+te,z=e.createBufferSource();z.buffer=u;let F=e.createBiquadFilter();F.type="bandpass",F.frequency.value=V,F.Q.value=m;let G=e.createGain();G.gain.setValueAtTime(S,A),G.gain.exponentialRampToValueAtTime(1e-4,A+P),z.connect(F).connect(G).connect(C||r),z.start(A,Math.random()*1.5,P+.02)}let L=P=>440*Math.pow(2,(P-69)/12);function k(P,S,V,te,C,m="sine",A=.4){ue(P,V,{type:m,vol:te,endFreq:S,delay:C,bus:h,reverb:A})}function ee(P,S,V,te=.03){for(let C of P)ue(L(C),S,{type:"sawtooth",vol:te,delay:V,bus:h,cutoff:900,reverb:.5,attack:Math.min(.6,S*.3)}),ue(L(C+12),S,{type:"sine",vol:te*.6,delay:V,bus:h,reverb:.5,attack:Math.min(.6,S*.3)})}function xe(P,S,V=.11,te=.07){P.forEach((C,m)=>ue(L(C),.9,{type:"triangle",vol:te,delay:S+m*V,bus:h,reverb:.55,attack:.006}))}function ye(P,S,V=.06){ue(L(P),1.8,{type:"sine",vol:V,delay:S,bus:h,reverb:.7,attack:.004}),ue(L(P)*2.76,.7,{type:"sine",vol:V*.3,delay:S,bus:h,reverb:.7,attack:.004})}function Ge(P,S,V){let te=P==="lumen"?620:P==="tide"?470:200,C=P==="boss"?"square":"triangle",m={hm:[[1,1.25,.16]],oh:[[1.3,.95,.22]],yes:[[1,1.35,.1],[1.35,1.5,.12]],hey:[[1.1,1.5,.12],[1.4,1.2,.14]],giggle:[[1.4,1.6,.07],[1.3,1.5,.07],[1.45,1.7,.09]]}[S],A=V;for(let[z,F,G]of m)ue(te*z,G,{type:C,vol:.075,endFreq:te*F,delay:A,bus:h,reverb:.25,attack:.012,cutoff:P==="boss"?900:0}),A+=G*.9}function ze(P,S=.22){e&&(ue(72,.9,{type:"sawtooth",vol:S,endFreq:30,cutoff:360,delay:P,bus:h,reverb:.6}),q(.9,S*.9,520,P,h,.5),q(.12,S*.6,3200,P,h,.8))}function he(P,S=14,V=.6){for(let te=0;te<S;te++)ue(1800+Math.random()*2600,.25,{type:"sine",vol:.03,delay:P+Math.random()*V,bus:h,reverb:.6,attack:.003})}function me(P){k(260,900,.12,.12,P,"sine",.2),ye(84,P+.05,.04),q(.06,.06,2400,P,h)}let le={intro(){ee([50,54,57],3,0),xe([62,66,69,74,78],.2,.16),ye(86,.6),ye(81,1.8),k(146,140,1.1,.05,1.6,"sine",.5),ee([46,50,53],2.6,2.9,.034),k(60,90,2.2,.05,2.9,"sawtooth",.4),q(2.2,.05,240,2.9,h,.4),Ge("boss","hm",4.4),ze(5.2,.26),q(.5,.09,6500,6,h,.7),he(6,22,.8),[6.3,6.7,7.1].forEach(P=>k(1900,700,1.2,.035,P)),ye(93,9.35,.03),ye(95,9.6,.03),me(10),me(10.3),Ge("lumen","oh",10.1),Ge("tide","oh",10.4),Ge("lumen","hm",11),Ge("tide","hm",11.2),Ge("lumen","yes",11.7),Ge("tide","yes",11.85),ue(120,.18,{type:"sine",vol:.16,endFreq:70,delay:12.45,bus:h}),he(12.45,8,.3),ye(88,12.8,.07),ye(83,12.95,.07),xe([62,66,69,74],13,.1,.06),ee([50,57,62,66],1.6,12.9,.028)},ch1to2(){ee([57,61,64],5.5,0,.026),xe([57,59,61,62,64,66,68,69,71,73],.3,.42,.055),ye(81,1.9,.07),he(1.9,6,.3),Ge("lumen","hey",2);for(let P=0;P<10;P++)ue(L(96-P),.5,{type:"sine",vol:.025,delay:3+P*.12,bus:h,reverb:.7});ue(2400,1.6,{type:"sine",vol:.012,delay:3.1,bus:h,reverb:.8,attack:.4}),ye(76,5.4,.05)},ch2to3(){k(55,50,1.6,.06,0,"sawtooth",.3),k(1400,200,.75,.05,.8),ue(110,.4,{type:"sine",vol:.24,endFreq:40,delay:1.55,bus:h}),ue(180,.15,{type:"square",vol:.05,delay:1.55,bus:h,cutoff:1600}),q(.2,.12,2800,1.55,h),[2.1,2.55,3].forEach(P=>ue(1400,.05,{type:"square",vol:.02,delay:P,bus:h,cutoff:3e3})),[L(45),L(46),L(51),L(52)].forEach(P=>ue(P,1.2,{type:"sawtooth",vol:.05,delay:3.5,bus:h,cutoff:1400,reverb:.5})),Ge("boss","oh",3.55),ze(3.5,.24),ze(4.3,.18),ze(5,.2),[4,4.4,4.8,5.2,5.6].forEach(P=>ue(L(33),.3,{type:"sine",vol:.12,delay:P,bus:h}))},ending(){ee([50,54,57,62],3.5,.6,.03),ye(86,.7,.08),ye(90,.75,.05),he(.7,16,.9),[1.6,2.3,3].forEach((P,S)=>ye(79+S*4,P,.05)),xe([74,73,71,69,71,74,78,76],2.2,.38,.05),ee([55,59,62],2,4.2,.026),q(.6,.05,900,6,h,.6),xe([62,64,66,69,71,74,76,78,81],6.5,.1,.05),Ge("lumen","hey",7),Ge("tide","hey",7.25),Ge("boss","giggle",7.7),Ge("lumen","giggle",8.3),Ge("tide","yes",8.6),ee([50,57,62,66,69],1.8,8.6,.03),ye(86,9.3,.06),xe([62,66,69,74],9.3,.06,.05)}};function j(P){if(!e||!s)return;let S=e.currentTime;s.gain.cancelScheduledValues(S),s.gain.setValueAtTime(s.gain.value,S),s.gain.linearRampToValueAtTime(.22,S+.08),Y&&clearTimeout(Y),Y=setTimeout(()=>{if(!e||!s)return;let V=e.currentTime;s.gain.cancelScheduledValues(V),s.gain.setValueAtTime(s.gain.value,V),s.gain.linearRampToValueAtTime(.52,V+.45)},Math.max(200,Math.round(P*1e3)))}async function de(P){if(!n||!P||!e)return null;if(E.has(P))return E.get(P);if(T.has(P))return T.get(P);let S=fetch(n(P)).then(V=>V.ok?V.arrayBuffer():null).then(V=>V&&e?e.decodeAudioData(V.slice(0)):null).then(V=>(T.delete(P),V&&E.set(P,V),V)).catch(()=>(T.delete(P),null));return T.set(P,S),S}function Ue(P=[]){if(!(!n||!e))for(let S of P)de(S)}function Re(P,S){if(!p||!e||e.state!=="running"||!P)return;let V=e.currentTime;if(_){try{_.gain.gain.cancelScheduledValues(V),_.gain.gain.setValueAtTime(_.gain.gain.value,V),_.gain.gain.linearRampToValueAtTime(1e-4,V+.04),_.src.stop(V+.05)}catch(m){}_=null}let te=e.createBufferSource();te.buffer=P;let C=e.createGain();if(C.gain.setValueAtTime(.001,V),C.gain.linearRampToValueAtTime(1,V+.025),S==="boss"){let m=e.createBiquadFilter();m.type="lowshelf",m.frequency.value=180,m.gain.value=6.5;let A=e.createDelay(.4);A.delayTime.value=.095;let z=e.createGain();if(z.gain.value=.32,te.connect(m).connect(C),C.connect(o),C.connect(A).connect(z).connect(o),a){let F=e.createGain();F.gain.value=.55,C.connect(F).connect(a)}}else{let m=e.createBiquadFilter();if(m.type="peaking",m.frequency.value=2800,m.gain.value=2.5,m.Q.value=1,te.connect(m).connect(C),C.connect(o),a){let A=e.createGain();A.gain.value=.14,C.connect(A).connect(a)}}_={src:te,gain:C},te.onended=()=>{(_==null?void 0:_.src)===te&&(_=null)},j(P.duration),te.start(V)}function Ce(){if(y&&(clearInterval(y),y=null),!p||document.hidden)return;y=setInterval(()=>{if(!(!p||!e||e.state!=="running"||document.hidden||x==="victory"||x==="scene")){if(c&&c.frequency.setTargetAtTime(x==="boss"?620:320,e.currentTime,.5),l&&l.gain.setTargetAtTime(x==="boss"?.11:.065,e.currentTime,.5),x==="boss"){let S=be[g%be.length];if(ue(S,.17,{type:"sawtooth",vol:.065,endFreq:S*.99,bus:s,cutoff:1450,reverb:.3}),g%2===0){let V=_e[(g>>1)%_e.length];ue(V,.34,{type:"sawtooth",vol:.1,bus:s,cutoff:420}),ue(V*.5,.32,{type:"sine",vol:.12,bus:s}),ue(95,.11,{type:"sine",vol:.14,endFreq:38,bus:s})}g%4===2&&q(.08,.07,1900,0,s,1.4)}else{let S=ae[g%ae.length];if(ue(S,.38,{type:"triangle",vol:.085,bus:s,cutoff:2600,reverb:.45,attack:.008}),ue(S*2,.22,{type:"sine",vol:.025,bus:s,reverb:.5,attack:.006}),g%8===0){let V=ge[(g>>3)%ge.length];for(let te of V)ue(te,2.25,{type:"sawtooth",vol:.024,bus:s,cutoff:760,reverb:.4,attack:.28});ue(V[0]*.5,1.1,{type:"sine",vol:.11,bus:s,attack:.04})}g%4===2&&q(.055,.022,3800,0,s,1.8)}g++}},x==="boss"?190:285)}return document.addEventListener("visibilitychange",()=>{document.hidden?(y&&(clearInterval(y),y=null),e&&e.state==="running"&&e.suspend().catch(()=>{})):p&&(e&&e.state==="suspended"&&e.resume().catch(()=>{}),Ce())}),{unlock(){return ke()?(p=!0,t&&t.gain.setTargetAtTime(.82,e.currentTime,.05),Ue(["ch1_intro","ch1_bridge","ch1_salt","ch1_launch"]),Ce(),!0):!1},setEnabled(P){p=!!P,p?ke()&&(t&&t.gain.setTargetAtTime(.82,e.currentTime,.05),Ce()):(y&&(clearInterval(y),y=null),t&&e&&t.gain.setTargetAtTime(1e-4,e.currentTime,.05))},isEnabled(){return p},scene(P){if(x="scene",!e||!p||e.state!=="running")return;let S=h;h=e.createGain(),h.gain.value=1,h.connect(i),S&&(S.gain.setTargetAtTime(1e-4,e.currentTime,.05),setTimeout(()=>S.disconnect(),600)),(le[P]||(()=>{}))()},stopScene(){h&&e&&h.gain.setTargetAtTime(1e-4,e.currentTime,.12),x=""},setMode(P){x!==P&&(x=P,P==="boss"&&Ue(["ch3_intro","ch3_blind","ch3_hit1","ch3_hit2","ch3_victory"]),p&&Ce())},preloadChapter(P){P===1?Ue(["ch1_intro","ch1_bridge","ch1_salt","ch1_launch","ch1_walkway","ch1_lock_charged","ch1_gate_open"]):P===2?Ue(["ch2_intro","ch2_prism","ch2_ice","ch2_clear"]):P===3&&Ue(["ch3_intro","ch3_blind","ch3_hit1","ch3_hit2","ch3_victory"])},speak(P,S="lumen"){if(!(!p||!e)){if(P&&n){let V=E.get(P);if(V){ne(P,V,S);return}de(P).then(te=>{te&&ne(P,te,S)});return}e.currentTime>=R&&this.voice(S)}},voice(P){!p||!e||(P==="lumen"?(ue(680,.07,{type:"sine",vol:.09,endFreq:920,reverb:.25}),ue(880,.09,{type:"triangle",vol:.07,endFreq:1080,delay:.06,reverb:.25})):P==="tide"?(ue(340,.08,{type:"triangle",vol:.1,endFreq:440,reverb:.25}),ue(420,.11,{type:"sine",vol:.09,endFreq:370,delay:.07,reverb:.25})):P==="boss"&&(ue(110,.22,{type:"sawtooth",vol:.13,endFreq:75,cutoff:450,reverb:.45}),q(.18,.08,420,.02)))},play(P){if(!(!p||!e))if(P==="jump")ue(280,.13,{type:"sine",vol:.14,endFreq:590,reverb:.15}),q(.07,.04,1800);else if(P==="land")ue(125,.08,{type:"sine",vol:.11,endFreq:52}),q(.05,.045,520);else if(P==="beam")ue(660,.18,{type:"triangle",vol:.15,endFreq:1320,reverb:.45}),ue(990,.22,{type:"sine",vol:.11,endFreq:1760,delay:.02,reverb:.5}),q(.1,.045,3200);else if(P==="recall")ue(980,.18,{type:"sine",vol:.12,endFreq:420,reverb:.35}),ue(660,.16,{type:"triangle",vol:.08,endFreq:330,delay:.04,reverb:.35});else if(P==="wave")ue(246.94,.48,{type:"sine",vol:.18,endFreq:244,reverb:.55,attack:.005}),ue(592.6,.32,{type:"triangle",vol:.09,reverb:.5,attack:.005}),ue(960,.2,{type:"sine",vol:.05,reverb:.5,attack:.005}),ue(110,.22,{type:"sine",vol:.16,endFreq:52}),q(.22,.09,1100,.02);else if(P==="ping")ue(880,.12,{type:"sine",vol:.12,reverb:.35}),ue(1174.66,.18,{type:"sine",vol:.11,delay:.09,reverb:.4});else if(P==="spring")ue(210,.24,{type:"sine",vol:.17,endFreq:860,reverb:.3}),ue(420,.2,{type:"triangle",vol:.1,endFreq:1120,delay:.04,reverb:.35}),q(.18,.08,1500);else if(P==="switch")ue(440,.14,{type:"triangle",vol:.15,reverb:.35}),ue(659.25,.18,{type:"triangle",vol:.15,delay:.08,reverb:.4}),ue(880,.26,{type:"sine",vol:.14,delay:.16,reverb:.45});else if(P==="shatter")q(.26,.16,3200,0,r,.7),[1568,1318.5,1046.5,880].forEach((S,V)=>ue(S,.16,{type:"triangle",vol:.11,delay:V*.032,reverb:.45}));else if(P==="blind")ue(523.25,.2,{type:"sawtooth",vol:.13,endFreq:1046.5,cutoff:2400,reverb:.4}),ue(783.99,.28,{type:"triangle",vol:.14,delay:.08,reverb:.45});else if(P==="bossHit")ue(150,.36,{type:"sawtooth",vol:.2,endFreq:44,cutoff:650,reverb:.4}),q(.3,.18,850),ue(587.33,.26,{type:"triangle",vol:.13,delay:.1,reverb:.45});else if(P==="dash")ue(340,.14,{type:"triangle",vol:.14,endFreq:920,reverb:.25,attack:.005}),q(.13,.09,2400,0,r,1.2);else if(P==="mote")ue(1046.5,.14,{type:"sine",vol:.12,endFreq:1318.5,reverb:.45,attack:.005}),ue(1567.98,.18,{type:"triangle",vol:.09,delay:.05,reverb:.5,attack:.005});else if(P==="ko")ue(190,.22,{type:"sawtooth",vol:.17,endFreq:65,cutoff:800,reverb:.3}),ue(587.33,.18,{type:"triangle",vol:.13,delay:.05,reverb:.4}),ue(880,.22,{type:"sine",vol:.12,delay:.1,reverb:.45}),q(.16,.12,1600);else if(P==="whoosh"){if(u&&e&&e.state==="running"){let S=e.currentTime,V=e.createBufferSource();V.buffer=u;let te=e.createBiquadFilter();te.type="bandpass",te.Q.value=.9,te.frequency.setValueAtTime(260,S),te.frequency.exponentialRampToValueAtTime(1500,S+.8),te.frequency.exponentialRampToValueAtTime(500,S+1.6);let C=e.createGain();if(C.gain.setValueAtTime(1e-4,S),C.gain.linearRampToValueAtTime(.09,S+.7),C.gain.exponentialRampToValueAtTime(1e-4,S+1.7),V.connect(te).connect(C).connect(r),a){let m=e.createGain();m.gain.value=.4,C.connect(m).connect(a)}V.start(S,Math.random(),1.8)}[1318.5,1760].forEach((S,V)=>ue(S,.9,{type:"sine",vol:.025,delay:.55+V*.12,reverb:.7,attack:.2}))}else P==="impact"?(ue(70,.3,{type:"sine",vol:.22,endFreq:38}),q(.08,.1,2400)):P==="thunder"?(ue(95,.42,{type:"sawtooth",vol:.18,endFreq:34,cutoff:380,reverb:.5}),q(.36,.16,680,.01,r,.6)):P==="victory"&&([587.33,739.99,880,1174.66,1479.98].forEach((S,V)=>ue(S,.55,{type:"triangle",vol:.16,delay:V*.11,reverb:.6})),ue(293.66,1.2,{type:"sawtooth",vol:.09,cutoff:900,delay:.22,reverb:.55}))}}}var ro={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Hn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},gb=new bi(-1,1,1,-1,0,1),jd=class extends bt{constructor(){super(),this.setAttribute("position",new st([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new st([0,2,0,0,2,0],2))}},xb=new jd,Es=class{constructor(e){this._mesh=new B(xb,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,gb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var oo=class extends Hn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Bt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=oi.clone(e.uniforms),this.material=new Bt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Es(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Fa=class extends Hn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,l;this.inverse?(o=0,l=1):(o=1,l=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(l),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},hh=class extends Hn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var uh=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new pe);this._width=i.width,this._height=i.height,t=new an(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:_n}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new oo(ro),this.copyPass.material.blending=Zn,this.timer=new xa}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){let l=this.renderer.getContext(),a=this.renderer.state.buffers.stencil;a.setFunc(l.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),a.setFunc(l.EQUAL,1,4294967295)}this.swapBuffers()}Fa!==void 0&&(o instanceof Fa?i=!0:o instanceof hh&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new pe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var dh=class extends Hn{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ie}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var g0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ie(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var ao=class n extends Hn{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new pe(e.x,e.y):new pe(256,256),this.clearColor=new Ie(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new an(r,o,{type:_n}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new an(r,o,{type:_n});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let c=new an(r,o,{type:_n});c.texture.name="UnrealBloomPass.v"+u,c.texture.generateMipmaps=!1,this.renderTargetsVertical.push(c),r=Math.round(r/2),o=Math.round(o/2)}let l=g0;this.highPassUniforms=oi.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Bt({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.separableBlurMaterials=[];let a=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(a[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new pe(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=oi.clone(ro.uniforms),this.blendMaterial=new Bt({uniforms:this.copyUniforms,vertexShader:ro.vertexShader,fragmentShader:ro.fragmentShader,premultipliedAlpha:!0,blending:fn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ie,this._oldClearAlpha=1,this._basic=new Je,this._fsQuad=new Es(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new pe(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let l=this.renderTargetBright;for(let a=0;a<this.nMips;a++)this._fsQuad.material=this.separableBlurMaterials[a],this.separableBlurMaterials[a].uniforms.colorTexture.value=l.texture,this.separableBlurMaterials[a].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[a]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[a].uniforms.colorTexture.value=this.renderTargetsHorizontal[a].texture,this.separableBlurMaterials[a].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[a]),e.clear(),this._fsQuad.render(e),l=this.renderTargetsVertical[a];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let s=0;s<e;s++)t.push(.39894*Math.exp(-.5*s*s/(i*i))/i);return new Bt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new pe(.5,.5)},direction:{value:new pe(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {

					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;

					for ( int i = 1; i < KERNEL_RADIUS; i ++ ) {

						float x = float( i );
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * w;

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Bt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};ao.BlurDirectionX=new pe(1,0);ao.BlurDirectionY=new pe(0,1);var Ba={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var fh=class extends Hn{constructor(){super(),this.isOutputPass=!0,this.uniforms=oi.clone(Ba.uniforms),this.material=new Yr({name:Ba.name,uniforms:this.uniforms,vertexShader:Ba.vertexShader,fragmentShader:Ba.fragmentShader}),this._fsQuad=new Es(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},gt.getTransfer(this._outputColorSpace)===wt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ya?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===va?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===_a?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===er?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ba?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ea?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ma&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var zt=-.75,Qd={color:"#f2b9a0",near:55,far:230},yb=new U(.55,.16,-.82).normalize();function vb(n){let e=new Uint8Array(n.length*4);n.forEach((i,s)=>e.set([i,i,i,255],s*4));let t=new cs(e,n.length,1);return t.minFilter=t.magFilter=Yt,t.needsUpdate=!0,t}var _b=vb([95,170,235,255]),co=new Map;function it(n){let e="t"+n;return co.has(e)||co.set(e,new ps({color:n,gradientMap:_b})),co.get(e)}function Ve(n,e=.8,t={}){let i="s"+n+e+JSON.stringify(t);return co.has(i)||co.set(i,new ot({color:n,roughness:e,...t})),co.get(i)}function In(n,e=2){return new ot({color:n,emissive:n,emissiveIntensity:e,roughness:.3})}var Mb=new Je({color:"#2a1d36",side:un});function pn(n,e=.05){n.geometry.computeBoundingSphere();let t=new B(n.geometry,Mb);return t.scale.setScalar(1+e/Math.max(.15,n.geometry.boundingSphere.radius)),t.userData.outline=!0,n.add(t),n}function Ot(n,e=!0){return n.traverse(t=>{t.isMesh&&!t.userData.outline&&!t.material.transparent&&(t.castShadow=e,t.receiveShadow=!0)}),n}function ka(n){let e=n%2147483646||7;return()=>(e=e*16807%2147483647)/2147483647}function ef(n){let e=7;for(let t of String(n))e=(e*31+t.charCodeAt(0))%1e5;return e+1}function bb(){let n=new Bt({side:un,depthWrite:!1,fog:!1,uniforms:{top:{value:new Ie("#3a5fae")},mid:{value:new Ie("#f0a6a0")},hor:{value:new Ie("#ffd9a0")},sunDir:{value:yb}},vertexShader:`varying vec3 vP;
void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`uniform vec3 top,mid,hor,sunDir; varying vec3 vP;
void main(){ float h = vP.y; vec3 c = mix(hor, mid, smoothstep(0.0,0.18,h)); c = mix(c, top, smoothstep(0.15,0.65,h));
  float s = max(dot(vP,sunDir),0.); c += vec3(1.,.75,.45)*pow(s,28.)*0.9 + vec3(1.,.9,.7)*pow(s,900.)*6.;
  c = mix(c, vec3(.42,.66,.86), smoothstep(0.0,-0.2,h)); gl_FragColor = vec4(c,1.); }`}),e=new B(new nt(300,32,16),n);return e.renderOrder=-10,e}var Oa=12;function Eb(){let n=Array.from({length:Oa},()=>new At(9999,9999,0,0)),e=new Bt({fog:!0,uniforms:oi.merge([Ne.fog,{t:{value:0},sunDir:{value:new U(.55,.3,-.82).normalize()},isles:{value:n}}]),vertexShader:`varying vec3 vW;
#include <fog_pars_vertex>
void main(){ vec4 w = modelMatrix*vec4(position,1.); vW = w.xyz; vec4 mvPosition = viewMatrix*w; gl_Position = projectionMatrix*mvPosition;
#include <fog_vertex>
}`,fragmentShader:`uniform float t; uniform vec3 sunDir; uniform vec4 isles[${Oa}]; varying vec3 vW;
#include <fog_pars_fragment>
float h(vec2 p){ return sin(p.x*.35+t*1.1)*.5+sin(p.y*.42-t*.9)*.5+sin((p.x+p.y)*.9+t*1.7)*.25; }
void main(){
  float d = 1e3;
  for(int i=0;i<${Oa};i++){ vec2 q = abs(vW.xz-isles[i].xy)-isles[i].zw+1.5; d = min(d, length(max(q,0.))+min(max(q.x,q.y),0.)-1.5); }
  d += sin(vW.x*1.3)*.25+sin(vW.z*1.7+vW.x*.4)*.25;
  vec3 deep = vec3(.008,.11,.22), shallow = vec3(.03,.48,.5);
  vec3 c = mix(shallow, deep, smoothstep(0.,7.,d));
  float dist = length(cameraPosition.xz - vW.xz); float n = h(vW.xz)*smoothstep(70.,15.,dist); c += vec3(.01,.03,.04)*n;
  float foam = smoothstep(.35,.0,abs(d-0.15-0.2*sin(t*1.6+vW.x*.5)))*0.85 + smoothstep(.12,0.,abs(d-1.4-0.5*sin(t*1.2+vW.z*.7+vW.x*.3)))*.18*(.5+.5*sin(vW.x*1.7+vW.z*1.3));
  c = mix(c, vec3(1.,.97,.92), clamp(foam,0.,1.));
  vec3 V = normalize(cameraPosition - vW); vec3 N = normalize(vec3(-.08*n, 1., -.08*n));
  float spec = pow(max(dot(reflect(-sunDir,N),V),0.), 400.)*.5;
  float fres = pow(1.-max(dot(N,V),0.),4.);
  c = mix(c, vec3(1.,.62,.45), fres*.5) + vec3(1.,.85,.6)*spec*1.5;
  gl_FragColor = vec4(c,1.);
#include <fog_fragment>
}`}),t=new fs(600,600,1,1);t.rotateX(-Math.PI/2);let i=new B(t,e);return i.position.y=zt,i.userData.setIsles=s=>{let r=0;for(let o of s){if(r>=Oa)break;o.kind==="light"||o.kind==="float"||o.kind==="bump"||o.kind==="cog"||o.dark||o.y>1.2||n[r++].set(o.x,o.z,o.w/2+.4,o.d/2+.4)}for(;r<Oa;r++)n[r].set(9999,9999,0,0)},i}function tf(n,e,t,i,s,r=2.4,o=-.55,l=1/0){let a=[],h=Math.min(60,Math.round((i+s)*1.3)),u=new Ie;for(let c=0;c<h;c++){let f=n()<.75,p=f?.45+n()*.45:.9+n()*1.1,y=new qs(p,0),x=(n()-.5)*i,g=(n()-.5)*s;f&&(n()<.7?g=Math.sign(g||1)*s/2*(.95+n()*.12):x=Math.sign(x||1)*(i/2-p*.9));let E=.75+n()*.6;y.scale(1,E,1),y.rotateY(n()*6);let T=Math.min((f?o:o-.35)-n()*r*.35,l-p*E);y.translate(e+x,T,t+g),u.setHSL(.055+n()*.04,.24+n()*.08,.3+n()*.08);let _=new Float32Array(y.attributes.position.count*3);for(let R=0;R<y.attributes.position.count;R++){let b=y.attributes.position.getY(R)>o-.35?1.15:.95;_.set([u.r*b,u.g*b,u.b*b],R*3)}y.setAttribute("color",new Wt(_,3)),y.deleteAttribute("uv"),a.push(y.index?y.toNonIndexed():y)}let d=new B(pd(a),Ve("#ffffff",.9,{flatShading:!0,vertexColors:!0}));return d.castShadow=d.receiveShadow=!0,d}var Tb=2.6;function Sb(n,e,t){let i=[],s=e.y-e.h/2-.3,r=2.2;for(let a of t)if(!(a===e||a.kind==="light")&&Math.abs(a.x-e.x)<(a.w+e.w)/2+1&&Math.abs(a.z-e.z)<(a.d+e.d)/2+1){let h=a.y+a.h/2;h<s&&(r=Math.min(r,s-h-Tb))}r=Math.max(0,r);let o=Math.round((e.w+e.d)*1.1);for(let a=0;a<o;a++){let h=n(),u=Math.min(.6+n()*.6,.35+r*.5),d=new qs(u,0),c=1-h*.8;d.scale(1,Math.min(1,(.25+r)/(2*u)),1),d.translate((n()-.5)*e.w*c,-h*r*.7,(n()-.5)*e.d*c),d.deleteAttribute("uv"),i.push(d.index?d.toNonIndexed():d)}let l=new B(pd(i),Ve("#a8968a",.9,{flatShading:!0}));return l.position.set(e.x,e.y-e.h/2-.3,e.z),l.castShadow=l.receiveShadow=!0,l}function x0(n,e=3.4,t=.2){let i=new Se,s=6,r=0,o=0;for(let l=0;l<s;l++){let a=new B(new He(.16-l*.012,.2-l*.012,e/s+.05,8),it(l%2?"#9c6b3f":"#b07d4c"));r+=t*.18*l,o+=e/s,a.position.set(r,o-e/s/2,0),a.rotation.z=-t*.3,i.add(a)}for(let l=0;l<7;l++){let a=new B(new en(.32,2.1,4,1),it(l%2?"#3fae5a":"#5cc96a"));a.scale.z=.25,a.geometry.translate(0,1.05,0),a.position.set(r,o,0),a.rotation.set(0,l/7*Math.PI*2+n(),1.25+l%2*.25),i.add(a)}return Ot(i)}function wb(n){let e=new Se,t=new B(new He(.05,.05,1.6,6),Ve("#3e3346"));t.position.y=.8,e.add(t);let i=new B(new nt(.2,12,8),In("#ffcf6a",3));if(i.position.y=1.7,e.add(i),n){let s=new $s("#ffb050",5,5,2);s.position.y=1.7,e.add(s)}return Ot(e)}function nf(n=ka(7)){let e=new Se;e.add(tf(n,0,0,10,10,4,.2));for(let l=0;l<6;l++){let a=new B(new He(2.2-l*.18,2.4-l*.18,3,20),it(l%2?"#f6f0e6":"#e0504a"));a.position.y=1.5+l*3,e.add(a)}let t=new B(new He(1.9,1.9,.4,20),Ve("#3e3346"));t.position.y=18.2,e.add(t);let i=new B(new nt(1.1,16,12),In("#fff1b0",4));i.position.y=19.5,e.add(i);let s=new B(new en(1.7,2,20),it("#3e3346"));s.position.y=21.3,e.add(s);let r=new Se;r.position.y=19.5,e.add(r);let o=new B(new en(5,40,24,1,!0),new Je({color:"#fff0c0",transparent:!0,opacity:.05,blending:fn,depthWrite:!1,side:Ht}));return o.geometry.translate(0,-20,0),o.rotation.z=Math.PI/2-.08,r.add(o),e.userData={pivot:r,lamp:i,cone:o},e}function Ab(n,e){let t=new Ks({color:"#fff3ea",emissive:"#f7b89c",emissiveIntensity:.25,fog:!1}),i=new Se;for(let s=0;s<6;s++){let r=new B(new nt(1,10,8),t);r.position.set((s-2.5)*1.3,Math.sin(s)*.4,n()*.6),r.scale.setScalar(1+n()*.9),i.add(r)}return i.scale.setScalar(e),i}var Rb=new U(0,1,0);function y0(n){let e=ka(11),t=new Se;t.add(bb());let i=Eb();t.add(i);let s=nf(e);s.position.set(-24,zt+.1,-96),s.scale.setScalar(.62),t.add(s);for(let[R,b,M]of[[-45,-70,1.6],[70,-80,2],[-80,-40,1.2],[8,-95,1.4],[40,-60,1]]){let v=tf(e,0,0,8,8,3,.2);v.position.set(R,zt,b),v.scale.setScalar(M),v.castShadow=!1,t.add(v);let w=x0(e,5,.2);w.position.set(R+2,zt+.6,b),w.scale.setScalar(M),t.add(w)}for(let[R,b,M,v]of[[-60,38,-150,4],[40,48,-170,5],[110,30,-130,3.5],[-120,26,-120,3]]){let w=Ab(e,v);w.position.set(R,b,M),t.add(w)}let r=70,o=34,l=null;if(typeof document!="undefined"){let R=document.createElement("canvas");R.width=R.height=64;let b=R.getContext("2d");for(let M=0;M<14;M++){let v=32+(Math.random()-.5)*30,w=32+(Math.random()-.5)*12,D=5+Math.random()*9,N=b.createRadialGradient(v,w,0,v,w,D);N.addColorStop(0,"rgba(255,255,255,0.8)"),N.addColorStop(1,"rgba(255,255,255,0)"),b.fillStyle=N,b.fillRect(0,0,64,64)}l=new vi(R)}let a=new Vs(new fs(2,2),new Je({color:"#eaf9ff",map:l,transparent:!0,opacity:.38,depthWrite:!1,fog:!0}),r);a.frustumCulled=!1,a.renderOrder=1;let h=Array.from({length:r},()=>({x:e()*o*2,z:e()*o*2,ph:e(),sp:.12+e()*.1,w:.35+e()*.6,a:(e()-.5)*.5}));t.add(a);let u=new ps({color:"#dfe6ee",side:Ht}),d=Array.from({length:5},(R,b)=>{let M=new Se,v=new bt;v.setAttribute("position",new st([0,0,.18,0,0,-.18,1.1,.05,0],3)),v.computeVertexNormals();let w=new B(v,u),D=new B(v,u);D.scale.x=-1;let N=new B(new ds(.1,.35,3,6),u);return N.rotation.x=Math.PI/2,M.add(w,D,N),M.scale.setScalar(.6),M.userData={L:w,R:D,r:12+e()*12,h:11+e()*6,sp:(.08+e()*.06)*(b%2?1:-1),ph:e()*6.28},t.add(M),M}),c={x:0,z:0},f=new at,p=new yn,y=new U,x=new U,g=new yn().setFromAxisAngle(new U(1,0,0),-Math.PI/2);n.add(t),n.background=null,n.fog=new Go(Qd.color,Qd.near,Qd.far);let E=new da("#ffe9cf","#3a7fa0",.9),T=new gs("#ffd7a0",3.2);T.castShadow=!0,T.shadow.mapSize.set(2048,2048),T.shadow.bias=-4e-4,T.shadow.normalBias=.03,Object.assign(T.shadow.camera,{left:-20,right:20,top:16,bottom:-16,near:1,far:90});let _=new gs("#8ec8ff",1.1);return _.position.set(26,10,-18),n.add(E,T,T.target,_),{ocean:i,sun:T,group:t,sky:t.children[0],setIsles:i.userData.setIsles,follow(R,b){T.target.position.set(R,0,b),T.position.set(R-16,26,b+18),c.x=R,c.z=b},update(R){i.material.uniforms.t.value=R,s.userData.pivot.rotation.y=R*.35;let b=o*2;h.forEach((M,v)=>{let w=c.x+((M.x-c.x)%b+b)%b-o,D=c.z+((M.z-c.z)%b+b)%b-o,N=(R*M.sp+M.ph)%1,O=Math.sin(N*Math.PI)*M.w;x.set(w+N*.8,zt+.04,D),y.set(O*1.6,O*.7,1),p.setFromAxisAngle(Rb,M.a).multiply(g),a.setMatrixAt(v,f.compose(x,p,y))}),a.instanceMatrix.needsUpdate=!0,d.forEach(M=>{let v=M.userData,w=v.ph+R*v.sp*6;M.position.set(c.x+Math.cos(w)*v.r,v.h+Math.sin(R*.7+v.ph)*.6,c.z-6+Math.sin(w)*v.r*.6),M.rotation.y=-w+(v.sp>0?0:Math.PI),M.rotation.z=(v.sp>0?-1:1)*.25;let D=Math.sin(R*7+v.ph)*.5;v.L.rotation.z=D,v.R.rotation.z=-D})}}}var Cb=["#c78a4e","#b87a42","#d49a5a"],lo=new Map;function Ib(n,e){let t=Math.round(n)+"x"+Math.round(e);if(lo.has(t))return lo.get(t);if(!lo.has("tex")&&typeof document!="undefined"){let o=document.createElement("canvas");o.width=o.height=256;let l=o.getContext("2d"),a=l.createLinearGradient(0,0,256,256);a.addColorStop(0,"#d9a548"),a.addColorStop(.5,"#c8913a"),a.addColorStop(1,"#d6a04a"),l.fillStyle=a,l.fillRect(0,0,256,256);for(let u=0;u<900;u++){l.strokeStyle=`rgba(${Math.random()<.5?"255,230,170":"120,70,20"},${.04+Math.random()*.05})`;let d=Math.random()*256;l.beginPath(),l.moveTo(0,d),l.lineTo(256,d+(Math.random()-.5)*4),l.stroke()}l.strokeStyle="rgba(110,64,20,0.35)",l.lineWidth=3,l.strokeRect(1.5,1.5,253,253),l.strokeStyle="rgba(110,64,20,0.22)",l.lineWidth=2;for(let u of[34,58,62])l.beginPath(),l.arc(128,128,u,0,Math.PI*2),l.stroke();for(let u=0;u<12;u++){let d=u/12*Math.PI*2;l.beginPath(),l.moveTo(128+Math.cos(d)*62,128+Math.sin(d)*62),l.lineTo(128+Math.cos(d)*74,128+Math.sin(d)*74),l.stroke()}l.fillStyle="rgba(110,64,20,0.3)";for(let[u,d]of[[14,14],[242,14],[14,242],[242,242]])l.beginPath(),l.arc(u,d,5,0,7),l.fill();let h=new vi(o);h.colorSpace=Vt,h.wrapS=h.wrapT=pi,h.anisotropy=4,lo.set("tex",h)}let i=lo.get("tex"),s=null;i&&(s=i.clone(),s.needsUpdate=!0,s.repeat.set(Math.max(1,Math.round(n/3)),Math.max(1,Math.round(e/3))));let r=new ot({color:s?"#ffffff":"#c99438",roughness:.45,metalness:.35,map:s});return lo.set(t,r),r}function v0(n,e=[]){if(n.kind==="float")return Lb(n);if(n.kind==="bump")return Nb(n);if(n.kind==="cog")return zb(n);if(n.dark)return Db(n);let t=ka(ef(n.id)),i=new Se,s=n.y+n.h/2,r=n.y<1.2;if(n.kind==="light"){let l=Math.max(3,Math.floor(n.w/.8)),a=new ot({color:"#ffe7a0",emissive:"#ffb84a",emissiveIntensity:.4,transparent:!0,opacity:.85,roughness:.2});for(let h=0;h<l;h++){let u=new B(new ut(n.w/l-.1,.14,n.d-.6),a);u.position.set(n.x-n.w/2+(h+.5)*n.w/l,s-.07,n.z),u.userData.y0=s-.07,i.add(u)}return i.userData.planks=i.children.slice(),i}r?i.add(tf(t,n.x,n.z,n.w,n.d,2.4,Math.min(s-.75,zt+.15),s-.3)):i.add(Sb(t,n,e));let o=new B(new ut(n.w+.5,.35,n.d+.5),it("#7cc865"));if(o.position.set(n.x,s-.25,n.z),i.add(o),r){let l=new B(new ut(n.w+.2,Math.max(.1,s-.4-zt),n.d+.2),Ve("#9a8476",.9));l.position.set(n.x,(s-.4+zt)/2,n.z),i.add(l)}if(n.kind==="wood"){let l=Math.max(2,Math.floor(n.w/.62));for(let h=0;h<l;h++){let u=new B(new ut(n.w/l-.06,.16,n.d-.3),Ve(Cb[h%3],.7));u.position.set(n.x-n.w/2+(h+.5)*(n.w/l),s-.08+(t()-.5)*.02,n.z),i.add(u)}for(let h of[-1,1]){let u=new B(new ut(n.w,.22,.26),Ve("#8a5a33"));u.position.set(n.x,s-.1,n.z+h*(n.d/2-.1)),i.add(u)}let a=Math.floor(n.w/2.4);for(let h=0;h<=a;h++){let u=n.x-n.w/2+.2+h*(n.w-.4)/Math.max(1,a),d=new B(new He(.13,.16,.8,8),Ve("#7a4c2b",.85));d.position.set(u,s+.1,n.z-n.d/2-.22),i.add(d)}}else if(n.kind==="metal"){let l=new B(new ut(n.w-.5,.2,n.d-.5),Ib(n.w-.5,n.d-.5));l.position.set(n.x,s-.1,n.z),i.add(l);let a=Ve("#6e4a26",.55,{metalness:.45});for(let p of[-1,1]){let y=new B(new ut(n.w,.26,.3),a);y.position.set(n.x,s-.12,n.z+p*(n.d/2-.15)),i.add(y)}for(let p of[-1,1]){let y=new B(new ut(.3,.26,n.d-.6),a);y.position.set(n.x+p*(n.w/2-.15),s-.12,n.z),i.add(y)}let h=Ve("#d9b35a",.35,{metalness:.6}),u=new nt(.08,8,6),d=Math.max(2,Math.round(n.w/1.4));for(let p=0;p<=d;p++)for(let y of[-1,1]){let x=new B(u,h);x.position.set(n.x-n.w/2+.15+p*(n.w-.3)/d,s+.02,n.z+y*(n.d/2-.15)),i.add(x)}let c=[],f=Math.min(3,Math.floor(n.w*n.d/40));for(let p=0;p<f;p++){let y=.7+t()*.5,x=new B(new He(y,y,.06,14),Ve("#b8862f",.4,{metalness:.55}));x.position.set(n.x+(t()-.5)*(n.w-3),s+.005,n.z+(t()-.5)*(n.d-3));for(let E=0;E<10;E++){let T=new B(new ut(.2,.06,.22),x.material),_=E/10*Math.PI*2;T.position.set(Math.cos(_)*(y+.08),0,Math.sin(_)*(y+.08)),T.rotation.y=-_,x.add(T)}let g=new B(new He(y*.3,y*.3,.09,10),a);x.add(g),x.userData.spin=(p%2?-1:1)*.25,i.add(x),c.push(x)}i.userData.spins=c}else{let l=Math.max(1,Math.round(n.w/1.6)),a=Math.max(1,Math.round(n.d/1.6));for(let h=0;h<l;h++)for(let u=0;u<a;u++){let d=new B(new ut(n.w/l-.08,.18,n.d/a-.08),Ve(t()<.5?"#cbbca8":"#bfae98",.85));d.position.set(n.x-n.w/2+(h+.5)*n.w/l,s-.09+t()*.02,n.z-n.d/2+(u+.5)*n.d/a),i.add(d)}}for(let l=0;l<Math.min(40,n.w*2);l++){let a=t()<.5?-1:1,h=t()<.5,u=h?n.x+(t()-.5)*n.w:n.x+a*(n.w/2+.1),d=h?n.z+a*(n.d/2+.12):n.z+(t()-.5)*n.d,c=new B(new en(.12,.45,5),it(t()<.5?"#6cbf55":"#8fd66e"));if(c.position.set(u,s+.05,d),c.rotation.z=(t()-.5)*.6,i.add(c),t()<.3){let f=new B(new nt(.09,6,4),it(["#ff8fb1","#fff27a","#ffffff"][l%3]));f.position.set(u+.1,s+.2,d),i.add(f)}}if(r&&n.w>=6&&n.d>=6){let l=n.z-n.d/2-.85,a=u=>!e.some(d=>d!==n&&Math.abs(d.x-u)<d.w/2+.9&&Math.abs(d.z-l)<d.d/2+.9),h=[[n.x-n.w/2+.8,"palm"],[n.x+n.w/2-.8,"lantern"]];for(let[u,d]of h){if(!a(u))continue;let c=new B(new He(.75,1,s-zt+.1,8),Ve("#8f7464",.9,{flatShading:!0}));c.position.set(u,(s+zt)/2-.1,l),i.add(c);let f=new B(new He(.8,.8,.25,8),it("#7cc865"));f.position.set(u,s-.1,l),i.add(f);let p=d==="palm"?x0(t,2.8+t()*1,(t()-.5)*.6):wb(!0);p.position.set(u,s,l),i.add(p)}}return Ot(i)}function _0(n){let e=new Se;e.position.set(n.x,n.y,n.z);let t=new B(new He(n.r,n.r,.35,24),Ve("#e0aa48",.45,{metalness:.3}));e.add(t);let i=12;for(let o=0;o<i;o++){let l=new B(new ut(.4,.33,.45),Ve("#c99438",.45,{metalness:.3})),a=o/i*Math.PI*2;l.position.set(Math.cos(a)*(n.r+.15),0,Math.sin(a)*(n.r+.15)),l.rotation.y=-a,e.add(l)}let s=new B(new He(.5,.5,.45,12),Ve("#7a4c2b"));e.add(s);let r=new B(new He(.25,.25,Math.max(.2,n.y-zt+.5),8),Ve("#6b5a4a"));return r.position.y=-(n.y-zt)/2,e.add(r),Ot(e)}function ho(n,e,t,i=1){let s=new Se,r=new B(new nt(.11*i,12,10),new Je({color:"#ffffff"}));r.scale.set(.85,1.15,.6),s.add(r);let o=new B(new nt(.075*i,10,8),new Je({color:"#1d1530"}));o.position.set(0,-.01,.045*i),o.scale.set(.8,1.1,.5),s.add(o);let l=new B(new nt(.025*i,6,4),new Je({color:"#ffffff"}));return l.position.set(.025*i,.04*i,.08*i),s.add(l),s.position.set(n,e,t),s}function M0(n,e,t){let i=new B(new nt(.06,12,8),new Je({color:"#5a1f2e"}));return i.scale.set(1.3,.35,.4),i.position.set(n,e,t),i}function b0(n,e,t,i){let s=new Je({color:i});for(let r of[-1,1]){let o=new B(new Yn(.06,12),s);o.position.set(r*.25,e,t),o.rotation.y=r*.5,n.add(o)}}function E0(){let n=new Se,e=new Se;n.add(e);let t=pn(new B(new nt(.42,20,16),it("#ffb83a")));t.scale.set(1,1.05,.95),t.position.y=.55,e.add(t);let i=new B(new nt(.3,16,12),it("#fff0c8"));i.scale.set(1,1,.5),i.position.set(0,.48,.24),e.add(i);let s=pn(new B(new nt(.44,24,18),it("#ffe7b0")));s.position.y=1.22,e.add(s);let r=[ho(-.15,.04,.37),ho(.15,.04,.37)];s.add(...r),b0(s,-.1,.37,"#ff9a7a");let o=M0(0,-.15,.405);s.add(o);let l=new Se;l.position.y=1.62,e.add(l);let a=In("#ffcf3a",1.6);for(let y=0;y<7;y++){let x=new B(new en(.075,.32,6),a),g=(y-3)*.33;x.position.set(Math.sin(g)*.3,Math.cos(g)*.1+.08-.1,-.05),x.rotation.z=-g,l.add(x)}let h=pn(new B(new Ct(.33,.08,8,20),it("#e8442f")));h.rotation.x=Math.PI/2,h.position.y=.86,e.add(h);let u=new B(new ut(.16,.42,.06),it("#e8442f"));u.position.set(.18,.68,-.34),u.rotation.set(.5,0,-.3),e.add(u);let d=[];for(let y of[-1,1]){let x=new Se;x.position.set(y*.36,.74,.05),x.rotation.z=x.userData.z0=y*.6,e.add(x);let g=pn(new B(new ds(.09,.28,4,8),it("#ffb83a")));g.position.y=-.17,x.add(g),d.push(x)}let c=new B(new He(.035,.035,1.1,6),Ve("#6b4a2e"));c.position.set(.58,.75,.18),c.rotation.z=-.25,e.add(c);let f=new B(new Oi(.17,1),In("#fff0a0",2.5));f.position.set(.72,1.32,.18),e.add(f);let p=[];for(let y of[-1,1]){let x=pn(new B(new nt(.15,10,8),it("#8a4a24")));x.scale.set(1,.6,1.3),x.position.set(y*.18,.08,.05),x.userData.base=x.position.clone(),e.add(x),p.push(x)}return n.userData={body:e,orb:f,crown:l,head:s,arms:d,feet:p,eyes:r,mouth:o,staff:c,color:"#ffc94a"},Ot(n)}function T0(){let n=new Se,e=new Se;n.add(e);let t=[];for(let p=0;p<=12;p++){let y=p/12;t.push(new pe(.5*Math.pow(1-y,.55)*(1+.15*Math.sin(y*3))+.02,y*1.2))}let i=pn(new B(new aa(t,24),it("#2fb6d6")),.04);i.position.y=.05,e.add(i);let s=new B(new Ct(.5,.06,8,24),it("#e6fbff"));s.rotation.x=Math.PI/2,s.position.y=.1,e.add(s);let r=pn(new B(new nt(.4,24,18),it("#d8f6ff")));r.position.y=1.18,e.add(r);let o=[ho(-.14,.02,.34),ho(.14,.02,.34)];r.add(...o),b0(r,-.11,.33,"#ff9fb4");let l=M0(0,-.15,.36);r.add(l);let a=pn(new B(new nt(.47,24,16,0,Math.PI*2,0,Math.PI*.62),it("#1f93c0")),.04);a.position.y=1.2,a.rotation.x=-.35,e.add(a);let h=pn(new B(new Ct(.18,.07,8,16,Math.PI*1.5),it("#e6fbff")));h.position.set(0,1.72,-.12),h.rotation.set(0,Math.PI/2,.6),e.add(h);let u=[];for(let p of[-1,1]){let y=new Se;y.position.set(p*.33,.74,.08),y.rotation.z=y.userData.z0=p*.7,e.add(y);let x=pn(new B(new ds(.085,.26,4,8),it("#2fb6d6")));x.position.y=-.16,y.add(x),u.push(y)}let d=[];for(let p of[-1,1]){let y=pn(new B(new nt(.13,10,8),it("#1d6f8f")));y.scale.set(1,.6,1.3),y.position.set(p*.17,.07,.12),y.userData.base=y.position.clone(),e.add(y),d.push(y)}let c=new B(new He(.08,.2,.26,14),new ot({color:"#ffd25a",roughness:.35,metalness:.3,emissive:"#5fe6ff",emissiveIntensity:.4}));c.position.set(-.64,.48,.22),e.add(c);let f=new B(new en(.1,.22,8),it("#ff9fb4"));return f.position.set(.2,1.45,.3),f.rotation.z=-.6,e.add(f),n.userData={body:e,bell:c,head:r,arms:u,feet:d,cloak:i,eyes:o,mouth:l,color:"#5fe6ff"},Ot(n)}function S0(n){let e=new Se,t=new Se;t.rotation.y=Math.PI/2,e.add(t);let i=n.shield==="tide"?"#2fb6d6":"#f0a030",s=pn(new B(new nt(.55,16,10,0,Math.PI*2,0,Math.PI/2),it(i)));s.scale.y=.8,s.position.y=.35,t.add(s);let r=new B(new He(.5,.45,.2,16),it("#e8603a"));r.position.y=.3,t.add(r);let o=new B(new Ct(.16,.04,6,12),Ve("#e2b04a",.4,{metalness:.3}));o.position.set(0,.85,-.1),t.add(o);for(let l of[-1,1]){let a=pn(new B(new nt(.2,10,8),it("#ff7a4a")));a.scale.set(1,.7,1.3),a.position.set(l*.6,.35,.35),t.add(a)}t.add(ho(-.16,.6,.38,1.1),ho(.16,.6,.38,1.1));for(let l=0;l<6;l++){let a=new B(new He(.03,.03,.45,4),Ve("#5a3a3a")),h=l<3?-1:1;a.position.set(h*.45,.15,-.2+l%3*.2),a.rotation.z=h*.9,t.add(a)}return e.scale.setScalar(1.15),e.userData.spinPart=o,Ot(e)}function w0(n){let e=new B(new Bn(.55,.72,32),new Je({color:n,transparent:!0,opacity:.75,depthWrite:!1}));return e.rotation.x=-Math.PI/2,e}var Pb={uniforms:{tDiffuse:{value:null}},vertexShader:`varying vec2 vUv;
void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`uniform sampler2D tDiffuse; varying vec2 vUv;
void main(){ vec4 c = texture2D(tDiffuse,vUv);
  float v = smoothstep(1.05, .35, length(vUv-.5)*1.25); c.rgb *= mix(.74,1.,v);
  c.rgb *= vec3(1.025,1.0,.975); gl_FragColor = c; }`};function A0(n,e,t,{quality:i}={}){n.toneMapping=er,n.toneMappingExposure=1.05,n.shadowMap.enabled=!0,n.shadowMap.type=Qs;let s=new uh(n);s.addPass(new dh(e,t));let r=new ao(new pe(640,360),.4,.45,1);s.addPass(r),s.addPass(new fh),s.addPass(new oo(Pb));let o=i==="low"?0:i==="med"?1:2,l=!!i,a=0,h=0,u=0,d=()=>{n.shadowMap.enabled=o>=1,e.traverse(c=>{c.material&&c.isMesh&&(c.material.needsUpdate=!0)})};return o<2&&d(),{get level(){return o},setSize(c,f){s.setSize(c,f),r.resolution.set(Math.max(1,c/2),Math.max(1,f/2))},render(c,f){!l&&o>0&&(u||(u=f),a++,c>1/45&&h++,f-u>3e3&&(a>30&&h/a>.5&&(o--,d()),a=0,h=0,u=f)),o>=2?s.render(c):n.render(e,t)}}}function mh(){let n=new Se,e="#55638a",t="#e2b04a",i=pn(new B(new He(1.25,1.45,.7,20),it("#3e4868")),.06);i.position.y=.35,n.add(i);let s=pn(new B(new nt(1.15,24,18),it(e)),.06);s.scale.set(1,.95,.9),s.position.y=1.35,n.add(s);let r=new B(new Ct(1.08,.12,8,28),it(t));r.rotation.x=Math.PI/2,r.position.y=1.1,n.add(r);let o=new B(new nt(.62,18,14),it("#2a2f48"));o.scale.set(1.2,.7,.5),o.position.set(0,1.55,.78),n.add(o);let l=In("#ff4da6",3);for(let d of[-1,1]){let c=new B(new nt(.14,12,8),l);c.scale.set(1.3,.7,.6),c.position.set(d*.28,1.6,1.02),n.add(c)}for(let d of[-1,1]){let c=pn(new B(new ds(.28,.8,6,10),it(e)),.05);c.position.set(d*1.35,1.15,.15),c.rotation.z=d*.5,n.add(c);let f=pn(new B(new nt(.36,12,10),it(t)),.05);f.position.set(d*1.7,.6,.35),n.add(f);let p=new B(new He(.05,.05,1.2,6),Ve("#c9c2b0",.5));p.position.set(d*.75,2.5,-.2),p.rotation.z=-d*.35,n.add(p);let y=new B(new nt(.11,8,6),In("#a8f6ff",3));y.position.set(d*.97,3.05,-.2),n.add(y)}let a=new B(new Ct(.85,.16,6,14),it(t));a.position.set(0,1.5,-1.05),n.add(a);let h=new B(new nt(.42,18,14),In("#ff4da6",3.5));h.position.set(0,2.25,0),n.add(h);let u=it("#c8cfe6");for(let d=0;d<6;d++){let c=d/6*Math.PI*2,f=new B(new nt(.38+d%2*.12,10,8),u);f.position.set(Math.cos(c)*.75,2.55+d%2*.12,Math.sin(c)*.6),n.add(f)}return n.userData={gear:a,core:h},Ot(n)}function R0(n,e=0){let t=ka(ef("wall")),i=new Se,s=n.xMax-n.xMin+1.2,r=n.yMax+.6,o=r-(e-.1),l=(n.xMin+n.xMax)/2,a=r-o/2,h=n.z-.35,u=Math.max(2,Math.round(o/.7)),d=1.2;for(let c=0;c<u;c++){let f=c%2?d/2:0;for(let p=-s/2-f;p<s/2;p+=d){let y=Math.max(-s/2,p),x=Math.min(s/2,p+d);if(x-y<.2)continue;let g=new B(new ut(x-y-.06,o/u-.06,.45),Ve(["#b5a593","#a8988a","#c2b3a0"][Math.floor(t()*3)],.9));g.position.set(l+(y+x)/2,a-o/2+(c+.5)*o/u,h),i.add(g)}}for(let c=0;c<5;c++){let f=new B(new nt(.25,6,4),it("#5cb85a"));f.scale.set(1.4,.6,.6),f.position.set(l+(t()-.5)*s,a+o/2-t()*.6,h+.2),i.add(f)}return Ot(i)}var wi=2.6;function C0(n,e){let t=new Se;t.position.set(n.x,e,n.z);let i=n.d>=n.w?"z":"x",s=Math.max(n.w,n.d),r=Math.min(n.w,n.d),o=(u,d,c,f,p=0,y=0,x=0)=>{let g=new B(i==="z"?new ut(u,d,c):new ut(c,d,u),f);return g.position.set(i==="z"?p:x,y,i==="z"?x:p),t.add(g),g},l=(u,d,c=.18)=>{for(let f of[-1,1]){let p=new B(new He(c,c*1.15,u,8),d);p.position.set(i==="z"?0:f*s/2,u/2,i==="z"?f*s/2:0),t.add(p)}};if(t.userData.kind=n.kind,n.kind==="rail"){let u=Ve("#8a5a33"),d=Math.max(2,Math.round(s/1.6));for(let c=0;c<=d;c++){let f=new B(new He(.1,.12,1.1,6),u),p=-s/2+c*s/d;f.position.set(i==="z"?0:p,.55,i==="z"?p:0),t.add(f)}return o(.12,.12,s,u,0,1.05),o(.1,.1,s,u,0,.6),Ot(t)}if(n.kind==="gate"){l(wi-.2,Ve("#b7aa9a",.85),.28);for(let f of[-1,1]){let p=new B(new nt(.3,10,8),Ve("#d9a441",.45,{metalness:.3}));p.position.set(i==="z"?0:f*s/2,wi-.05,i==="z"?f*s/2:0),t.add(p)}let u=new Se;t.add(u);let d=Ve("#d9a441",.45,{metalness:.3}),c=Math.max(3,Math.round(s/.55));for(let f=1;f<c;f++){let p=new B(new He(.07,.07,wi,6),d),y=-s/2+f*s/c;p.position.set(i==="z"?0:y,wi/2,i==="z"?y:0),u.add(p)}for(let f of[.5,wi-.3]){let p=new B(i==="z"?new ut(.16,.16,s):new ut(s,.16,.16),d);p.position.y=f,u.add(p)}return t.userData.slide=u,Ot(t)}if(n.kind==="sunGate"||n.kind==="tideGate"){let u=n.kind==="sunGate"?"#ffc94a":"#5fe6ff";l(wi,it(n.kind==="sunGate"?"#f0a030":"#2fb6d6"),.16);let d=o(.06,wi-.2,s-.3,new ot({color:u,emissive:u,emissiveIntensity:.9,transparent:!0,opacity:.38,depthWrite:!1,side:Ht}),0,wi/2),c=new B(n.kind==="sunGate"?new vn(.32):new Ct(.26,.08,8,16),In(u,2.2));return c.position.set(0,wi+.35,0),t.add(c),t.userData.curtain=d,t.userData.sigil=c,t}if(n.kind==="clock"||n.kind==="maze"){let u=n.kind==="clock",d=u?3.4:1.5,c=u?Ve("#d9c7a3",.85):Ve("#c99438",.5,{metalness:.3}),f=n.hole?[n.hole[0]-n.z,n.hole[1]-n.z]:null,p=(x,g,E,T)=>{g-x<.02||o(r+(u?.2:.1),T-E,g-x,c,0,(E+T)/2,(x+g)/2)};f?(p(-s/2,f[0],0,d),p(f[1],s/2,0,d),p(f[0],f[1],.75,d)):p(-s/2,s/2,0,d);let y=Ve(u?"#8a5a33":"#7a4c2b");if(o(r+.3,.16,s,y,0,d+.08),f){let x=new B(new Ct(Math.max(.3,(f[1]-f[0])/2),.07,6,14,Math.PI),Ve("#7a4c2b"));if(i==="z"?(x.rotation.y=Math.PI/2,x.position.set(r/2+.12,.72-.35,(f[0]+f[1])/2)):x.position.set((f[0]+f[1])/2,.37,r/2+.12),t.add(x),n.jam){let g=new B(new He(.42,.42,.22,10),Ve("#e0aa48",.45,{metalness:.3}));g.rotation.z=Math.PI/2,g.position.set(i==="z"?0:(f[0]+f[1])/2,.4,i==="z"?(f[0]+f[1])/2:0),t.add(g),t.userData.jamGear=g}}if(u){let x=new B(new Yn(1.1,32),Ve("#fff6e0",.6));x.rotation.y=Math.PI/2,x.position.set(-r/2-.12,2.15,1.7),t.add(x);let g=new B(new Ct(1.1,.09,8,32),Ve("#d9a441",.45,{metalness:.3}));g.rotation.y=Math.PI/2,g.position.copy(x.position),t.add(g);let E=new B(new ut(.05,.85,.09),Ve("#2a2440"));E.position.set(x.position.x-.04,2.15,1.7),t.add(E),t.userData.hand=E}return Ot(t)}if(n.kind==="turn"){let u=new B(new He(.3,.35,1.7,10),Ve("#7a4c2b"));u.position.y=.85,t.add(u);let d=new Se;t.add(d);let c=new B(new ut(.35,1.1,s),Ve("#c99438",.5,{metalness:.3}));c.position.y=.75,d.add(c);for(let f of[-1,1]){let p=new B(new nt(.22,10,8),it("#5fe6ff"));p.position.set(0,.75,f*s/2),d.add(p)}return t.userData.bar=d,Ot(t)}if(n.kind==="rock"){let u=ka(ef(n.id||"rock")),d=Ve("#8d8478",.95),c=Ve("#6c645b",.95),f=4;for(let y=0;y<f;y++){let x=.75-y*.12,g=new B(new qs(x,0),y%2?c:d);g.position.set((u()-.5)*.3,.55+y*.75,(u()-.5)*.6),g.scale.set(1.1,.9,1.5-y*.12),g.rotation.set(u()*3,u()*3,u()*3),t.add(g)}let p=new B(new vn(.18,0),In("#ffd452",1.6));return p.position.set(-.6,1.4,.5),t.add(p),Ot(t)}if(n.kind==="ice"){let u=new ot({color:"#c8f6ff",emissive:"#3ac8ff",emissiveIntensity:.3,transparent:!0,opacity:.85,roughness:.1,flatShading:!0}),d=Math.max(2,Math.round(s/1.1));for(let c=0;c<d;c++){let f=new B(new Oi(.75,0),u),p=-s/2+(c+.5)*s/d;f.scale.set(.7,1.7+c%2*.35,.9),f.position.set(i==="z"?0:p,1.1,i==="z"?p:0),f.rotation.y=c,t.add(f)}return t}l(wi,Ve("#4a4060",.8),.2);let a=new ot({color:"#2b2340",emissive:"#4a2c9a",emissiveIntensity:.25,transparent:!0,opacity:.8,roughness:1,depthWrite:!1}),h=[];for(let u=0;u<9;u++){let d=new B(new nt(.42+u%3*.1,10,8),a),c=-s/2+.4+u*.37%1*(s-.8);d.position.set(i==="z"?0:c,.4+u%4*.6,i==="z"?c:0),t.add(d),h.push(d)}for(let u of[-.25,.25]){let d=new B(new nt(.08,8,6),In("#c8a0ff",3));d.position.set(i==="z"?.5:u,1.6,i==="z"?u:.5),t.add(d)}return t.userData.puffs=h,t}function Lb(n){let e=new Se,t=n.y+n.h/2,i=new B(new ut(n.w,.9,n.d),Ve("#c48a4b"));i.position.set(n.x,t-.45,n.z),e.add(i);for(let r of[t-.14,t-.8]){let o=new B(new ut(n.w+.04,.1,n.d+.04),Ve("#7a4c2b"));o.position.set(n.x,r,n.z),e.add(o)}for(let r of[-1,1]){let o=new B(new ut(.12,.85,n.d+.04),Ve("#8a5a33"));o.position.set(n.x+r*(n.w/2-.06),t-.45,n.z),e.add(o)}let s=new B(new Ct(.28,.09,8,16),it("#e0504a"));return s.position.set(n.x,t-.45,n.z+n.d/2+.05),e.add(s),Ot(e)}function Db(n){let e=new Se,t=new ot({color:"#cfc6ff",emissive:"#7a5cff",emissiveIntensity:.25,transparent:!0,opacity:.25,roughness:.6,depthWrite:!1}),i=new B(new ut(n.w,n.h,n.d),t);i.position.set(n.x,n.y,n.z),e.add(i);let s=new B(new Bn(.3,.42,6),new Je({color:"#ffd452",transparent:!0,opacity:.4,depthWrite:!1}));return s.rotation.x=-Math.PI/2,s.position.set(n.x,n.y+n.h/2+.02,n.z),e.add(s),e.userData={mat:t,rune:s,slab:i},e}function I0(n,e){let t=new Se;t.position.set(n.x,e,n.z);let i=new B(new He(.55,.65,.3,12),Ve("#b7aa9a",.85));i.position.y=.15,t.add(i);let s=new B(new He(.35,.35,1.1,12),Ve("#d9a441",.45,{metalness:.3}));s.position.y=.85,t.add(s);let r=new B(new Ct(.36,.06,6,14),Ve("#e0504a",.6));r.position.set(0,1.55,0),r.rotation.x=Math.PI/2,t.add(r);let o=new B(new He(.08,.1,.7,8),Ve("#c99438",.45));o.position.set(.45,1.05,0),o.rotation.z=Math.PI/2,t.add(o);let l=new B(new nt(.16,12,8),In("#5fe6ff",1));return l.position.y=1.55,t.add(l),t.userData={wheel:r,gem:l},Ot(t)}function P0(n,e){let t=new Se;t.position.set(n.x,e,n.z);let i=Ve("#7a4c2b");for(let l of[-1,1]){let a=new B(new He(.08,.1,1.9,6),i);a.position.set(l*.55,.95,0),t.add(a)}let s=new B(new ut(1.3,.12,.14),i);s.position.y=1.9,t.add(s);let r=new Se;r.position.y=1.85,t.add(r);let o=new B(new He(.18,.42,.6,16,1,!0),new ot({color:"#e2b04a",roughness:.35,metalness:.3,emissive:"#ffb000",emissiveIntensity:0,side:Ht}));return o.position.y=-.32,r.add(o),t.userData={pivot:r,bell:o},Ot(t)}var sf=n=>n===0?Math.PI/4:-Math.PI/4;function L0(n,e,t){let i=new Se;i.position.set(n.x,t,n.z);let s=new B(new He(.55,.65,.3,14),Ve("#d9a441",.45,{metalness:.3}));s.position.y=.15,i.add(s);let r=new Se;r.position.y=.3,i.add(r);let o=new B(new ut(1.3,1.7,.14),Ve("#7a4c2b"));o.position.y=e-t-.3,r.add(o);let l=new B(new ut(1.1,1.5,.16),new ot({color:"#e8f8ff",roughness:.05,metalness:.6,emissive:"#9fdcff",emissiveIntensity:.25}));return l.position.copy(o.position),r.add(l),r.rotation.y=sf(n.o),i.userData={turn:r},Ot(i)}function rf(n,e,t,i){let s=new Se;s.position.set(n.x,t,n.z);let r=new B(new He(.4,.55,e-t-.4,10),Ve(i?"#6a6080":"#b7aa9a",.85));r.position.y=(e-t-.4)/2,s.add(r);let o=new B(new vn(.45,0),new ot({color:i?"#c8a0ff":"#fff3b0",emissive:i?"#8a3cff":"#ffb000",emissiveIntensity:.6,roughness:.2}));return o.scale.y=1.4,o.position.y=e-t,s.add(o),s.userData={gem:o},Ot(s)}function D0(n,e){let t=new Se;t.position.set(n.padX,e+.04,n.padZ);let i=new B(new He(.85,.95,.12,24),Ve("#d9a441",.4,{metalness:.3}));t.add(i);let s=new B(new Bn(.35,.6,24),new Je({color:"#ffd452",transparent:!0,opacity:.85}));s.rotation.x=-Math.PI/2,s.position.y=.07,t.add(s);for(let r=0;r<8;r++){let o=new B(new en(.08,.3,4),it("#ffcf3a")),l=r/8*Math.PI*2;o.position.set(Math.cos(l)*.75,.1,Math.sin(l)*.75),o.rotation.set(Math.PI/2,0,-l+Math.PI/2),t.add(o)}return t}function N0(){let n=new Se,e=new B(new Bn(.85,1,40),new Je({color:"#ff4da6",transparent:!0,opacity:.85,depthWrite:!1,side:Ht}));e.rotation.x=-Math.PI/2,n.add(e);let t=new B(new Yn(1,40),new Je({color:"#ff4da6",transparent:!0,opacity:.25,depthWrite:!1}));t.rotation.x=-Math.PI/2,t.position.y=.01,n.add(t);let i=new B(new en(.3,.6,4),In("#ff4da6",2));return i.rotation.x=Math.PI,i.position.y=3.2,n.add(i),n.userData={ring:e,fill:t,arrow:i},n.visible=!1,n}function Nb(n){let e=new Se,t=n.y+n.h/2,i=new nt(1,32,14,0,Math.PI*2,0,Math.PI/2),s=[],r=new Ie("#1f8fb0"),o=new Ie("#c8f6ff"),l=i.attributes.position;for(let y=0;y<l.count;y++){let x=Math.pow(l.getY(y),1.6),g=r.clone().lerp(o,x);s.push(g.r,g.g,g.b)}i.setAttribute("color",new st(s,3));let a=new B(i,new ot({vertexColors:!0,emissive:"#0f5f80",emissiveIntensity:.25,transparent:!0,opacity:.9,roughness:.12,metalness:.05})),h=n.w/2,u=n.d/2+.3;a.scale.set(h,1,u),a.position.set(n.x,t-1,n.z),e.add(a);let d=new B(new Yn(1,28),new Je({color:"#ffffff",transparent:!0,opacity:.45,depthWrite:!1}));d.rotation.x=-Math.PI/2,d.scale.set(h*.55,u*.6,1),d.position.set(n.x,t+.01,n.z),e.add(d);let c=new B(new Ct(1,.09,6,40),new Je({color:"#f2fdff",transparent:!0,opacity:.85}));c.rotation.x=Math.PI/2,c.scale.set(h*.97,u*.97,1),c.position.set(n.x,zt+.05,n.z),e.add(c);let f=[],p=new Je({color:"#ffffff",transparent:!0,opacity:.8});for(let y=0;y<6;y++){let x=new B(new nt(.09,6,4),p),g=y/6*Math.PI*2;x.position.set(n.x+Math.cos(g)*h*.4,t,n.z+Math.sin(g)*u*.4),e.add(x),f.push(x)}return e.userData={body:a,cap:d,foam:c,spray:f,sx:h,sz:u},e}function z0(n=34){let e=new Se,t=new Ys;t.moveTo(-9,-2),t.bezierCurveTo(-5,-1,-4,3.5,-1.6,5.2),t.bezierCurveTo(-.4,6,1.4,5.6,1.8,4.4),t.bezierCurveTo(1.9,3.8,1.2,3.6,.7,3.9),t.bezierCurveTo(.2,3.2,.6,1.2,1.6,-2),t.lineTo(-9,-2);let i=new qr(t,{depth:n,bevelEnabled:!1,curveSegments:18});i.translate(0,0,-n/2);let s=i.attributes.position,r=new Float32Array(s.count*3),o=new Ie("#0f5c86"),l=new Ie("#5fe6e0"),a=new Ie;for(let c=0;c<s.count;c++)a.copy(o).lerp(l,_s.clamp((s.getY(c)+2)/7,0,1)),r.set([a.r,a.g,a.b],c*3);i.setAttribute("color",new Wt(r,3));let h=new B(i,new ot({vertexColors:!0,roughness:.25,emissive:"#0b4a66",emissiveIntensity:.25,transparent:!0,opacity:.93}));h.castShadow=!0,e.add(h);let u=new ot({color:"#ffffff",emissive:"#cdf6ff",emissiveIntensity:.5,roughness:.6}),d=[];for(let c=0;c<28;c++){let f=-n/2+(c+.5)*n/28,p=new B(new Oi(.55+c%3*.12,0),u);p.position.set(1.4,4.6,f),e.add(p),d.push(p);let y=new B(new Oi(.7,0),u);y.position.set(1.8,-.5,f+.4),y.scale.y=.5,e.add(y),d.push(y)}return e.userData={foam:d},e}function zb(n){let e=new Se,t=n.y+n.h/2,i=Math.min(n.w,3)/2,s=new Se;s.position.set(n.x,t-.18,n.z),e.add(s);let r=new B(new He(i,i,.36,24),Ve("#e0aa48",.45,{metalness:.3}));s.add(r);for(let l=0;l<10;l++){let a=new B(new ut(.38,.34,.42),Ve("#c99438",.45,{metalness:.3})),h=l/10*Math.PI*2;a.position.set(Math.cos(h)*(i+.14),0,Math.sin(h)*(i+.14)),a.rotation.y=-h,s.add(a)}let o=new B(new He(.35,.35,.42,10),Ve("#7a4c2b"));return s.add(o),e.userData={spin:s,top:t},Ot(e)}function U0(n){let e=new Se;e.position.set(n.x,n.y,n.z);let t=Ve("#d9a441",.4,{metalness:.3}),i=new B(new He(.5,.6,.3,12),Ve("#7a4c2b"));i.position.y=.15,e.add(i);let s=new Se;s.position.y=1.2,e.add(s);let r=new B(new He(.1,.1,1.2,8),t);r.position.y=-.4,s.add(r);for(let o of[-1,1]){let l=new B(new Ct(.42,.11,8,18),t);l.position.set(o*.5,.35,0),s.add(l)}return e.userData={turn:s},Ot(e)}function F0(n){let e=new Se;e.position.set(n.x,n.y,n.z);let t=new B(new He(n.r+.12,n.r+.2,.12,24),Ve("#7a4c2b"));t.position.y=.04,e.add(t);let i=new B(new He(n.r,n.r,.14,24),Ve("#d9a441",.4,{metalness:.3}));i.position.y=.12,e.add(i);let s=new B(new Bn(n.r*.55,n.r*.75,24),new Je({color:"#ffd452",transparent:!0,opacity:.5}));return s.rotation.x=-Math.PI/2,s.position.y=.2,e.add(s),e.userData={top:i,ring:s},Ot(e)}function B0(n){let e=new Se;e.position.set(n.x,n.y,n.z);let t=new ot({color:"#4a4766",roughness:1,emissive:"#2a2040",emissiveIntensity:.3,flatShading:!0}),i=[[0,0,0,1.3],[-1.1,-.2,.3,.95],[1.1,-.1,-.2,1],[.3,.7,.2,.9],[-.4,-.5,-.8,.8],[.5,-.4,.9,.85]];for(let[r,o,l,a]of i){let h=new B(new Oi(a,1),t);h.position.set(r,o,l),e.add(h)}let s=new B(new He(.06,.02,2.2,5),new Je({color:new Ie("#fff6a0").multiplyScalar(2.5),toneMapped:!1}));s.position.set(.3,-1.9,.2),s.rotation.z=.25,s.visible=!1,e.add(s);for(let r of[-.35,.35]){let o=new B(new nt(.11,8,6),In("#ff4da6",2.5));o.position.set(r,.05,1.25),e.add(o)}return e.userData={bolt:s},e}function O0(){let n=new Se,e=new Se;e.position.y=2.55,e.rotation.x=-1.1,n.add(e);let t=1.25,i=1,s=1.6,r=.22,o=(T,_,R,b)=>{let M=new bt;M.setAttribute("position",new st([...T,..._,...R],3)),M.computeVertexNormals();let v=new B(M,new ps({color:b,side:Ht}));return e.add(v),v},l=[0,i,0],a=[0,-s,0],h=[-t,0,0],u=[t,0,0],d=[0,0,-r];o(l,h,d,"#ffcf4a"),o(l,d,u,"#e8442f"),o(h,a,d,"#e8442f"),o(d,a,u,"#ffcf4a");let c=new Xs(new bt().setFromPoints([l,h,h,a,a,u,u,l].map(T=>new U(...T))),new us({color:"#5a3418"}));e.add(c);let f=Ve("#7a4c2b"),p=new B(new He(.03,.03,i+s,5),f);p.position.set(0,(i-s)/2,-r*.5),e.add(p);let y=new B(new He(.03,.03,t*2,5),f);y.rotation.z=Math.PI/2,y.position.z=-r*.5,e.add(y);for(let T of[-.5,.5]){let _=new B(new He(.012,.012,1.5,4),Ve("#e8d3a0"));_.position.set(T*.6,1.75,.15),_.rotation.z=-T*.55,n.add(_)}let x=new Se;x.position.set(0,-s,0),e.add(x);let g=[],E=x;for(let T=0;T<6;T++){let _=new Se;_.position.y=T?-.32:0,E.add(_);let R=new B(new He(.01,.01,.32,3),Ve("#e8d3a0"));R.position.y=-.16,_.add(R);let b=new B(new en(.09,.22,3),it(T%2?"#ffcf4a":"#e8442f"));b.rotation.z=Math.PI/2,b.position.y=-.3,_.add(b);let M=b.clone();M.rotation.z=-Math.PI/2,_.add(M),g.push(_),E=_}return n.userData={sail:e,tail:g},n.visible=!1,n}function k0(){let n=new Se,e=new B(new He(1,1,1,20,1,!0),new Je({color:"#9cf6ff",transparent:!0,opacity:.18,blending:fn,depthWrite:!1,side:Ht}));e.position.y=.5,n.add(e);let t=[];for(let i=0;i<4;i++){let s=new B(new Ct(1,.05,6,24),new Je({color:"#e8fdff",transparent:!0,opacity:.7,blending:fn,depthWrite:!1}));s.rotation.x=Math.PI/2,n.add(s),t.push(s)}return n.userData={tube:e,rings:t},n.visible=!1,n}function of(){let n=new Se,e=new B(new nt(.5,16,10,0,Math.PI*2,0,Math.PI/2),it("#4fae5c"));e.scale.set(1,.7,1.15),n.add(e);let t=new B(new Ct(.5,.06,6,20),it("#d9c27a"));t.rotation.x=Math.PI/2,t.scale.set(1,1.15,1),n.add(t);for(let r=0;r<5;r++){let o=new B(new Yn(.12,6),it("#3a8a48")),l=r/5*Math.PI*2;o.position.set(Math.cos(l)*.25,.3,Math.sin(l)*.28),o.lookAt(o.position.clone().multiplyScalar(3)),n.add(o)}let i=new B(new nt(.2,12,10),it("#8fd18a"));i.position.set(.62,.12,0),n.add(i);for(let r of[-.08,.08]){let o=new B(new nt(.035,6,4),new Je({color:"#1d1530"}));o.position.set(.78,.18,r),n.add(o)}let s=[];for(let[r,o]of[[.3,.5],[.3,-.5],[-.35,.45],[-.35,-.45]]){let l=new B(new nt(.16,8,6),it("#8fd18a"));l.scale.set(1.4,.35,.7),l.position.set(r,.02,o),n.add(l),s.push(l)}return n.userData={flips:s},Ot(n)}function af(){let n=new Se,e=new B(new nt(.3,14,10),it("#ffffff"));e.scale.set(1.5,.9,.9),n.add(e);let t=new B(new nt(.2,12,10),it("#ffffff"));t.position.set(.45,.22,0),n.add(t);let i=new B(new en(.07,.28,6),it("#ffb52e"));i.rotation.z=-Math.PI/2,i.position.set(.72,.2,0),n.add(i);for(let o of[-.09,.09]){let l=new B(new nt(.035,6,4),new Je({color:"#1d1530"}));l.position.set(.58,.3,o),n.add(l)}let s=new B(new en(.14,.3,4),it("#9aa3b5"));s.rotation.z=Math.PI/2,s.position.set(-.55,.05,0),n.add(s);let r=[];for(let o of[-1,1]){let l=new Se;l.position.set(0,.12,o*.2);let a=new B(new ut(.4,.04,.75),it("#c8ced8"));a.position.z=o*.38,l.add(a);let h=new B(new ut(.25,.045,.2),it("#3a3f4a"));h.position.z=o*.72,l.add(h),n.add(l),r.push([l,o])}return n.userData={wings:r},Ot(n)}function H0(n){let e=new Se;e.position.y=n;let t=Ve("#8a5a33"),i=Ve("#d9a441",.45,{metalness:.3}),s=new B(new He(.62,.68,.14,16),t);s.position.y=.07,e.add(s);let r=new Se;e.add(r);for(let h=0;h<10;h++){if(h===0||h===1)continue;let u=h/10*Math.PI*2,d=new B(new He(.03,.03,1.1,5),i);d.position.set(Math.cos(u)*.58,.68,Math.sin(u)*.58),r.add(d)}let o=new B(new nt(.6,16,8,0,Math.PI*2,0,Math.PI/2),i);o.position.y=1.22,o.scale.y=.5,e.add(o);let l=new B(new Ct(.1,.03,6,12),i);l.position.y=1.6,e.add(l);let a=new Se;a.position.set(Math.cos(0)*.58,0,Math.sin(0)*.58),e.add(a);for(let h of[0,.63]){let u=new B(new He(.03,.03,1.1,5),i);u.position.set(Math.cos(h)*.58-.58,.68,Math.sin(h)*.58),a.add(u)}return e.userData={door:a,bars:r},Ot(e)}function G0(){let n=new Se,e=new Ys;e.moveTo(-1.2,.5),e.lineTo(1.4,.5),e.quadraticCurveTo(1.2,-.1,.8,-.3),e.lineTo(-.9,-.3),e.quadraticCurveTo(-1.2,-.1,-1.2,.5);let t=new B(new qr(e,{depth:.9,bevelEnabled:!1}),it("#8a4a24"));t.geometry.translate(0,0,-.45),n.add(t);let i=new B(new ut(2.5,.12,.94),it("#f6f0e6"));i.position.y=.38,n.add(i);let s=new B(new He(.05,.05,2.2,6),Ve("#5a3418"));s.position.y=1.5,n.add(s);let r=new bt;r.setAttribute("position",new st([.05,2.5,0,.05,.7,0,1.2,.8,0],3)),r.computeVertexNormals();let o=new B(r,new ps({color:"#fff3dc",side:Ht}));n.add(o);let l=new B(new nt(.16,10,8),new ot({color:"#fff1b0",emissive:"#ffb84a",emissiveIntensity:.2}));l.position.set(-.9,1,0),n.add(l);let a=new B(new He(.03,.03,.5,4),Ve("#5a3418"));return a.position.set(-.9,.75,0),n.add(a),n.userData={lamp:l,setLit(h){l.material.emissiveIntensity=.2+h*4}},Ot(n)}function V0(n="#fff1a0"){let e=new Se,t=new B(new vn(.32,0),In(n,4));t.scale.set(.7,1.3,.7),e.add(t);let i=new Fi(new yi({map:lf(),color:n,transparent:!0,opacity:.7,blending:fn,depthWrite:!1}));return i.scale.setScalar(1.6),e.add(i),e.userData={core:t,halo:i},e}var ph=null;function lf(){if(ph||typeof document=="undefined")return ph;let n=document.createElement("canvas");n.width=n.height=64;let e=n.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.4,"rgba(255,255,255,0.35)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),ph=new vi(n),ph}var Ub=n=>Math.max(0,Math.min(1,n)),Tt=(n,e,t)=>Ub((n-e)/(t-e)),Sn=n=>n*n*(3-2*n),W0=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2,uo=n=>1+(1.9+1)*Math.pow(n-1,3)+1.9*Math.pow(n-1,2),Fb=n=>n<1/2.75?7.5625*n*n:n<2/2.75?7.5625*(n-=1.5/2.75)*n+.75:n<2.5/2.75?7.5625*(n-=2.25/2.75)*n+.9375:7.5625*(n-=2.625/2.75)*n+.984375,et=(n,e,t)=>new U(n,e,t);function gh(n,e,t,i,s){var h;let r=0;for(;r<n.length-2&&e>n[r+1][0];)r++;let o=n[r],l=n[Math.min(r+1,n.length-1)],a=l[0]>o[0]?W0(Tt(e,o[0],l[0])):1;return i.lerpVectors(o[1],l[1],a),s.lerpVectors(o[2],l[2],a),i.x+=Math.sin(t*7e-4)*.08,i.y+=Math.sin(t*9e-4+1)*.06,o[3]+(((h=l[3])!=null?h:o[3])-o[3])*a}var ct=et(15,zt,-24),ai=19.5+zt;function X0({scene:n,camera:e,levelGroup:t,playerGroups:i,playerVisuals:s,heroes:r,backdrop:o,audio:l,makeGlyph:a,flash:h,shake:u}){var Re,Ce;let d=new Se;d.visible=!1,d.scale.x=-1,n.add(d);let c=nf();c.position.copy(ct),d.add(c);let f=c.userData;f.cone.material=f.cone.material.clone(),f.cone.material.fog=!1,f.cone.material.opacity=.1;let p=()=>new ot({color:"#3e3346",emissive:"#ffcf6a",emissiveIntensity:0}),y=[6.2,12.2].map(P=>{let S=new B(new ut(.9,1.3,.3),p());return S.position.set(ct.x,ct.y+P,ct.z+2.15-(P>8?.35:.1)),d.add(S),S}),x=new Se;d.add(x);let g=new ot({color:"#c8f6ff",emissive:"#5fd6e8",emissiveIntensity:.35,roughness:.1,transparent:!0,opacity:.9});for(let P=0;P<16;P++){let S=-.9+P%8*.26,V=10+(P/8|0)*2.6+P%3*.5,te=new B(new en(.28,1.4+P%4*.35,5),g);te.position.set(ct.x+Math.sin(S)*2,ct.y+V,ct.z+Math.cos(S)*2),te.rotation.set(Math.cos(S)*.6,0,-Math.sin(S)*.6),te.userData.d=P*.06,x.add(te)}let E=new Se;d.add(E);for(let P=0;P<12;P++){let S=new B(new ut(.66,.16,3.2),Ve(["#c78a4e","#b87a42","#d49a5a"][P%3],.7));S.position.set(-3.6+P*.68,-.08,0),E.add(S)}for(let P of[-3.8,0,3.8])for(let S of[-1.5,1.5]){let V=new B(new He(.14,.17,2.2,8),Ve("#7a4c2b"));V.position.set(P,-.9,S),E.add(V)}let T=new B(new nt(.18,10,8),new ot({color:"#fff1b0",emissive:"#ffb84a",emissiveIntensity:2}));T.position.set(-3.8,1.3,-1.5),E.add(T);let _=new B(new He(.05,.05,1.2,6),Ve("#3e3346"));_.position.set(-3.8,.6,-1.5),E.add(_);let R=[et(-16,zt,-14),et(-9,zt,-20),et(-22,zt,-26)].map((P,S)=>{let V=G0();return V.position.copy(P),V.rotation.y=.4+S*.2,V.userData.p0=P.clone(),V.scale.setScalar(1.1),d.add(V),V}),b=mh();b.scale.setScalar(1.6),d.add(b);let M=[];b.traverse(P=>{P.material&&P.material.emissive&&P.material.emissive.getHexString()==="ff4da6"&&M.push(P)});let v=new Ks({color:"#4a4560",emissive:"#2a2440",emissiveIntensity:.4,transparent:!0,opacity:.95}),w=Array.from({length:14},(P,S)=>{let V=new B(new nt(1,10,8),v);return V.userData={a:S/14*Math.PI*2,r:3+S%3*1.4,y:S%4*.7-1,s:1.4+S%5*.35},d.add(V),V}),D=new Je({color:"#fffbe0",transparent:!0,opacity:1,toneMapped:!1}),N=null;function O(P,S){N&&d.remove(N);let V=[],te=9;for(let C=0;C<=te;C++){let m=P.clone().lerp(S,C/te);C&&C<te&&m.add(et((Math.random()-.5)*1.4,(Math.random()-.5)*.6,(Math.random()-.5)*1.4)),V.push(m)}N=new B(new la(new Wr(V,!1,"catmullrom",.1),40,.22,6),D),N.userData.t=0,d.add(N)}let ne=[et(-1.2,.05,.2),et(1.2,.05,-.1),et(-30,zt+3,-40),et(-12,zt+2,-50),et(30,zt+4,-45),et(40,zt+2,-10),et(-35,zt+3,5),et(8,zt+2,-60)].map((P,S)=>{let V=V0(S===1?"#bff6ff":"#fff1a0");return V.userData.tg=P,V.userData.d=S<2?.35+S*.25:.1*S,d.add(V),V}),X=new yi({map:lf(),color:"#fff3c0",transparent:!0,blending:fn,depthWrite:!1}),Q=[0,1].map(()=>{let P=new Fi(X.clone());return P.visible=!1,d.add(P),P}),Y=new Se;d.add(Y),["#ff8a8a","#ffd452","#68ffcf","#7ab8ff"].forEach((P,S)=>{let V=new B(new Ct(5.4-S*.42,.2,8,48,Math.PI),new Je({color:P,transparent:!0,opacity:.85,depthWrite:!1}));Y.add(V)}),Y.position.set(.5,.2,-5);let ae=new Je({color:"#cfefff",transparent:!0,opacity:.6}),ge=Array.from({length:18},(P,S)=>{let V=new B(new He(.02,.02,.4,3),ae);return V.userData.o=Math.random(),V.userData.x=(Math.random()-.5)*1.6,V.userData.z=(Math.random()-.5)*.8,d.add(V),V}),be=[a("sun",1),a("wave",1)];be.forEach(P=>{P.visible=!1,d.add(P)});let _e=(Ce=(Re=o.sky)==null?void 0:Re.material)==null?void 0:Ce.uniforms,re=_e?{top:_e.top.value.clone(),mid:_e.mid.value.clone(),hor:_e.hor.value.clone()}:null,we={top:new Ie("#1c1d3a"),mid:new Ie("#4a4560"),hor:new Ie("#7a6f86")},ke=o.sun.intensity;function ue(P){if(_e)for(let S of["top","mid","hor"])_e[S].value.copy(re[S]).lerp(we[S],P);o.sun.intensity=ke*(1-P*.7)}let q=new U,L=new U,k=null,ee=0,xe=0,ye={},Ge=!1,ze=[];function he(P){var S;k=P,ye={},d.visible=!0,ze.length=0;for(let V of n.children)V!==d&&V!==o.group&&!V.isLight&&!i.includes(V)&&(ze.push([V,V.visible]),V.visible=!1);i.forEach((V,te)=>V.children.forEach(C=>{C!==s[te]&&(ze.push([C,C.visible]),C.visible=!1)})),s.forEach(V=>{V.scale.setScalar(1),V.rotation.set(0,0,0)}),document.body.classList.add("scene"),(S=l.scene)==null||S.call(l,P)}function me(){var S;d.visible=!1;for(let[V,te]of ze)V.visible=te;document.body.classList.remove("scene"),ue(0),f.lamp.material.emissiveIntensity=4,f.cone.visible=!0,i.forEach(V=>{V.visible=!0,V.scale.setScalar(1)}),(S=l.stopScene)==null||S.call(l);let P=document.getElementById("dip");P&&(P.classList.remove("on"),P.classList.add("hold")),k=null}let le=(P,S,V,te)=>{S>=V&&!ye[P]&&(ye[P]=!0,te())};function j(P,{x:S=0,y:V=0,z:te=0,yaw:C=0,s:m=1,armL:A=0,armR:z=0,armUp:F=0,head:G=0,nod:ce=0,mouth:Z=0,hop:se=0}){let Me=i[P],Te=r[P].userData;Me.visible=m>.01,Me.position.set(-S,V+se,te),Me.rotation.set(0,-C,0),Me.scale.setScalar(Math.max(.001,m)),Te.arms&&(Te.arms[0].rotation.x=A,Te.arms[1].rotation.x=z,Te.arms.forEach(Ee=>{Ee.rotation.z=Ee.userData.z0*(1+F)})),Te.head.rotation.y=G,Te.head.rotation.x=ce,Te.mouth&&(Te.mouth.scale.y=.35+Z*.9),Te.feet&&Te.feet.forEach(Ee=>Ee.position.copy(Ee.userData.base))}let de=()=>i.forEach(P=>{P.visible=!1}),Ue={intro(P,S){let V=gh([[0,et(-20,7,24),et(12,11,-24),42],[3,et(-10,5,14),et(14,14,-24),40],[5.6,et(-6,4,12),et(14,17,-24),44],[6.6,et(-4,5,13),et(12,16,-22),46],[9.2,et(0,2.6,8),et(0,1,0),40],[14,et(0,1.9,6.2),et(0,1.1,0),36]],P,S,q,L);ue(Sn(Tt(P,3,4.6))*(1-Sn(Tt(P,10.5,13.5))*.85)),x.visible=!1,y.forEach(m=>{m.material.emissiveIntensity=0});let te=P<5.2?1:0;f.lamp.material.emissiveIntensity=te?4:.15,f.cone.visible=!!te,f.pivot.rotation.y=P*.6,R.forEach((m,A)=>{m.userData.setLit(te),m.position.copy(m.userData.p0).add(et(P*.35,Math.sin(S*.002+A)*.08,P*.1)),m.rotation.z=Math.sin(S*.0016+A)*.05}),b.visible=P>2.6&&P<9.5;let C=uo(Tt(P,2.8,4.4));return b.position.set(ct.x-3,ct.y+34-C*9,ct.z+1),b.scale.setScalar(1.6*(1-Sn(Tt(P,8.2,9.4))*.6)),b.rotation.y=Math.sin(S*.001)*.2+.4,M.forEach(m=>{m.material.emissiveIntensity=P>4.4?6:1}),w.forEach(m=>{let A=m.userData,z=A.a+S*3e-4;m.visible=b.visible,m.position.set(b.position.x+Math.cos(z)*A.r*1.2,b.position.y+A.y+.8,b.position.z-3.5+Math.sin(z)*A.r*.4),m.scale.setScalar(A.s*.75*C)}),le("bolt",P,5.2,()=>{O(b.position.clone().add(et(0,-1,0)),et(ct.x,ai,ct.z)),h(),u(.6)}),ne.forEach(m=>{let A=m.userData,z=6+A.d*.5,F=A.tg.y>-.5&&Math.abs(A.tg.x)<3?3:1.8,G=Tt(P,z,z+F);m.visible=P>z&&(G<1||Math.abs(A.tg.x)<3)&&P<(Math.abs(A.tg.x)<3?10+(A.tg.x>0?.3:0):99);let ce=et(ct.x,ai,ct.z),Z=Math.sin(G*Math.PI)*(A.tg.distanceTo(ce)*.35);m.position.lerpVectors(ce,A.tg,W0(G)).add(et(0,Z,0)),G>=1&&Math.abs(A.tg.x)<3&&(m.position.y=A.tg.y+.3+Math.abs(Math.sin((P-z-F)*9))*.3*Math.max(0,1-(P-z-F)*1.5)),m.rotation.y=S*.004,A.halo.material.opacity=.5+Math.sin(S*.02)*.2}),[0,1].forEach(m=>{let A=10+m*.3,z=Q[m],F=Tt(P,A,A+.5);z.visible=P>A&&F<1,z.position.set(m?1.2:-1.2,.8,0),z.scale.setScalar(.5+F*3.5),z.material.opacity=1-F;let G=P<A?0:uo(Tt(P,A,A+.45)),ce=Sn(Tt(P,10.9,11.4))*(1-Sn(Tt(P,13,13.4))),Z=Math.sin(Tt(P,11.6,12.2)*Math.PI*2)*.25,se=Math.sin(Tt(P,12.2,12.8)*Math.PI);j(m,{x:(m?1.2:-1.2)-(m?1:-1)*se*.35,z:0,s:G,yaw:(m?-1:1)*ce*1.2+(m?-.15:.15)*(1-ce),hop:P>A?Math.abs(Math.sin(Tt(P,A,A+.6)*Math.PI))*.5:0,head:(m?-1:1)*ce*.3,nod:Z,[m?"armL":"armR"]:-se*1.4,armUp:(P>12.8?Sn(Tt(P,12.8,13.2)):0)*.6,mouth:P>A&&P<A+.5?1:se});let Me=be[m],Te=Tt(P,12.8+m*.15,13.2+m*.15);Me.visible=Te>0,Me.position.set(m?1.2:-1.2,2.6+Math.sin(S*.004+m)*.06,0),Me.scale.setScalar(uo(Te)*.9)}),le("pop0",P,10,()=>u(.15)),V},ch1to2(P,S){let V=gh([[0,et(-3,2.2,7),et(ct.x,ct.y+3,ct.z),44],[2,et(-2,5,4),et(ct.x,ct.y+7,ct.z),40],[6,et(2,12,-6),et(ct.x,ct.y+12.5,ct.z),36]],P,S,q,L);return ue(.25),f.lamp.material.emissiveIntensity=.15,f.cone.visible=!1,R.forEach(te=>te.userData.setLit(0)),b.visible=!1,w.forEach(te=>{te.visible=!1}),y[0].material.emissiveIntensity=Sn(Tt(P,1.6,2.2))*3,y[1].material.emissiveIntensity=0,x.visible=!0,x.children.forEach(te=>te.scale.setScalar(uo(Tt(P,3+te.userData.d,3.6+te.userData.d)))),[0,1].forEach(te=>j(te,{x:te?.8:-.8,z:1.2,yaw:Math.PI+(te?.15:-.15),head:0,nod:-.35*Sn(Tt(P,.5,2)),hop:te===0?Math.abs(Math.sin(Tt(P,2,2.5)*Math.PI))*.4:0,armUp:Tt(P,2,2.3)*(1-Tt(P,2.8,3.2))})),le("win",P,1.9,()=>u(.05)),V},ch2to3(P,S){let V=gh([[0,et(ct.x-11,ai+1.5,ct.z+12),et(ct.x,ai+1.5,ct.z),44],[3.4,et(ct.x-9,ai+2.2,ct.z+11),et(ct.x,ai+3.2,ct.z),40],[4.2,et(ct.x-8,ai+3.2,ct.z+10),et(ct.x,ai+3.6,ct.z),38],[6,et(ct.x-7.4,ai+3.4,ct.z+9.2),et(ct.x,ai+3.8,ct.z),37]],P,S,q,L);ue(.6+Sn(Tt(P,3.5,4.2))*.4),f.lamp.material.emissiveIntensity=.15,f.cone.visible=!1,y.forEach(C=>{C.material.emissiveIntensity=3}),x.visible=!0,x.children.forEach(C=>C.scale.setScalar(1)),de(),b.visible=!0,b.scale.setScalar(1.3);let te=Fb(Tt(P,.8,2.4));return b.position.set(ct.x,ai+16-te*13.4,ct.z+.4),b.rotation.y=-.6+Sn(Tt(P,3.2,3.6))*.6,M.forEach(C=>{C.material.emissiveIntensity=P<3.5?.2:8+Math.sin(S*.03)*2,C.scale.y=P<3.5?.15:.7*uo(Tt(P,3.5,3.8))}),w.forEach(C=>{let m=C.userData,A=m.a+S*5e-4;C.visible=P>3.6,C.position.set(b.position.x+Math.cos(A)*m.r*1.3,b.position.y+m.y+1.5,b.position.z-4+Math.sin(A)*m.r*.5),C.scale.setScalar(m.s*.5*uo(Tt(P,3.6,4.4)))}),le("land",P,1.55,()=>u(.3)),le("eyes",P,3.5,()=>{h(),u(.7)}),le("b1",P,4.3,()=>O(b.position.clone().add(et(-1,1,0)),et(ct.x-9,zt,ct.z+2))),le("b2",P,5,()=>O(b.position.clone().add(et(1,1,0)),et(ct.x+8,zt,ct.z-3))),V},ending(P,S){let V=gh([[0,et(-14,5,18),et(14,14,-24),42],[5.6,et(-10,6,15),et(10,12,-22),40],[6.4,et(0,2.4,8.5),et(0,1.6,-1),42],[10,et(0,2.1,7.2),et(0,1.7,-1),38]],P,S,q,L);ue(1-Sn(Tt(P,0,1.2)));let te=Sn(Tt(P,.6,1));f.lamp.material.emissiveIntensity=.15+te*6-Tt(P,1,2)*2,f.cone.visible=te>.5,f.pivot.rotation.y=P*.8,le("relit",P,.7,()=>h()),y.forEach(A=>{A.material.emissiveIntensity=3}),x.visible=!1,R.forEach((A,z)=>{let F=1.6+z*.7;A.userData.setLit(Sn(Tt(P,F,F+.3)));let G=Sn(Tt(P,F+.3,F+1.6));A.rotation.y=.4+z*.2-G*1.6,A.position.copy(A.userData.p0).add(et(-G*P*.6,Math.sin(S*.002+z)*.08,-G*P*.4)),A.rotation.z=Math.sin(S*.0016+z)*.05});let C=P>6;b.visible=C,w.forEach(A=>{A.visible=!1}),b.scale.setScalar(.42),b.position.set(.3+Math.sin(S*.001)*.3,3+Math.sin(S*.002)*.15,-2.6),M.forEach(A=>{A.material.emissiveIntensity=1.5,A.scale.y=.3}),Y.visible=C,Y.children.forEach((A,z)=>{A.material.opacity=.85*Sn(Tt(P,6.6+z*.12,7.4+z*.12))}),ge.forEach(A=>{let z=A.userData,F=(S*.0015+z.o)%1;A.visible=C,A.position.set(b.position.x+z.x,b.position.y-.6-F*3.2,b.position.z+z.z)});let m=Math.min(P,9.3);return[0,1].forEach(A=>j(A,{x:A?1.1:-1.1,z:.4,s:C?1:.001,yaw:A?-.2:.2,hop:Math.abs(Math.sin(m*5+A))*.25*Tt(m,6.8,7.2),armUp:.2,[A?"armL":"armR"]:-2.6+Math.sin(m*14+A)*.4,mouth:.8,head:Math.sin(m*2+A)*.1})),V}};return{get active(){return!!k},update(P,S,V){if(!P)return k&&me(),!1;P.id!==k&&(k&&me(),he(P.id),ee=V-P.t*1e3);let te=(V-ee)/1e3;Math.abs(te-P.t)>.6&&(ee=V-P.t*1e3,te=P.t),te=Math.min(te,P.dur||99),xe=te;for(let m of ne)m.visible=!1;be.forEach(m=>{m.visible=!1}),Q.forEach(m=>{m.visible=!1}),Y.visible=!1,ge.forEach(m=>{m.visible=!1});let C=(Ue[P.id]||Ue.intro)(te,V);return N&&(N.userData.t+=S,D.opacity=Math.max(0,1-N.userData.t*3)*(Math.sin(N.userData.t*60)>-.3?1:.2),N.userData.t>.4&&(d.remove(N),N=null)),q.x=-q.x,L.x=-L.x,e.position.copy(q),e.lookAt(L),Math.abs(e.fov-C)>.01&&(e.fov=C,e.updateProjectionMatrix()),o.follow(L.x,L.z),!0},get t(){return xe}}}var _t=n=>document.getElementById(n),Dh=new URLSearchParams(location.search),_o=Dh.get("mode")==="tv";document.body.className=_o?"tv":"solo";var cg="coastal",q0=Number(Dh.get("ch")),Sh=[1,2,3].includes(q0)?q0:1,Y0=(window.__COOP_REF__||"").trim(),hg=/^[0-9a-f]{7,40}$/.test(Y0)?`?ref=${Y0}`:"",Bb=n=>`/game-assets/public/coop-assets/${n}${hg}`,Ob=n=>`/game-assets/public/coop-audio/${n}.mp3${hg}`,St=m0({voiceUrl:Ob}),Ya=-1;function Pf(){if(St.unlock()){let n=_t("sound");n&&(n.textContent="\u{1F50A}",n.setAttribute("aria-pressed","true")),St.preloadChapter((oe==null?void 0:oe.chapter)||1),oe!=null&&oe.voiceId&&Ya!==oe.event&&(Ya=oe.event,St.speak(oe.voiceId,oe.speaker))}}window.CPCoopSound=Pf;_t("sound")&&(_t("sound").onclick=()=>{St.isEnabled()?(St.setEnabled(!1),_t("sound").textContent="\u{1F507}",_t("sound").setAttribute("aria-pressed","false")):Pf()});var Xt=new Vo,Gn=new sn(40,16/9,.3,400),go=new nh({antialias:!0,powerPreference:"high-performance"});_t("world").appendChild(go.domElement);var Ih=y0(Xt),wh=A0(go,Xt,Gn,{quality:Dh.get("quality")||""}),It={stone:new ot({color:"#b7aa9a",roughness:.85}),ruler:new ot({color:"#f2c144",roughness:.38}),metal:new ot({color:"#8a9ab0",roughness:.5,metalness:.3}),brass:new ot({color:"#e6b842",roughness:.4,metalness:.3}),brassOn:new ot({color:"#6effb0",emissive:"#22aa66",emissiveIntensity:.9}),spring:new ot({color:"#5ce8ff",emissive:"#1e90b8",emissiveIntensity:.65,roughness:.25}),glass:new ot({color:"#c8f6ff",emissive:"#3ac8ff",emissiveIntensity:.35,transparent:!0,opacity:.82,roughness:.1,flatShading:!0}),fuse:new ot({color:"#ffd94a",emissive:"#ff9d00",emissiveIntensity:1.2}),crystalOff:new ot({color:"#ffd452",emissive:"#e69500",emissiveIntensity:.9,roughness:.2}),crystalOn:new ot({color:"#fff3b0",emissive:"#ffc23a",emissiveIntensity:3.2,roughness:.2}),mote:new ot({color:"#fff08a",emissive:"#ffbb22",emissiveIntensity:2.2,roughness:.15}),peg:new ot({color:"#46586e",roughness:.75}),socket:new Je({color:"#ffd452",transparent:!0,opacity:.88}),goalLock:new ot({color:"#b39a7a",roughness:.6}),goalOpen:new ot({color:"#b8fff0",emissive:"#2fe0b0",emissiveIntensity:3}),latch:new ot({color:"#e08e36",emissive:"#7a4200",emissiveIntensity:.32,roughness:.4}),latchPin:new ot({color:"#68e8ff",emissive:"#1a9ab8",emissiveIntensity:.95}),latchDone:new ot({color:"#52e088",emissive:"#18964c",emissiveIntensity:.9}),suction:new Je({color:"#5ce8ff",transparent:!0,opacity:.24,side:Ht,depthWrite:!1}),shadow:new Je({color:"#060c14",transparent:!0,opacity:.36,depthWrite:!1})},kb=new Yn(.48,16);function Ef(n=1){let e=new B(kb,It.shadow);return e.rotation.x=-Math.PI/2,e.scale.setScalar(n),Xt.add(e),e}var Hb=[Ef(1),Ef(1)],Tf=Ef(3.1);Tf.visible=!1;var Gb=new rh,Ri=[new Se,new Se],Mo=[new Se,new Se],$i=[E0(),T0()];$i.forEach((n,e)=>{n.scale.setScalar(1.3),Mo[e].add(n)});var cf=$i.map(n=>{let e=w0(n.userData.color);return Xt.add(e),e});Ri[0].add(Mo[0]);Ri[1].add(Mo[1]);Xt.add(Ri[0],Ri[1]);var xh=[0,1].map(n=>{let e=new B(new nt(1.15,32,20),new Bt({transparent:!0,depthWrite:!1,blending:fn,uniforms:{uA:{value:1}},vertexShader:"varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }",fragmentShader:"uniform float uA; varying vec3 vN; varying vec3 vV; void main(){ float f = pow(1.0 - abs(dot(vN, vV)), 2.2); vec3 c = mix(vec3(0.35,0.9,1.0), vec3(1.0,0.85,1.0), smoothstep(0.6,1.0,f)); gl_FragColor = vec4(c * (0.08 + f * 1.4) * uA, 1.0); }"}));return e.position.y=.95,e.visible=!1,Ri[n].add(e),e}),yh=[0,1].map(n=>{let e=new Se;e.position.y=2.55;for(let t=0;t<3;t++){let i=new B(new vn(.24,0),new Je({color:new Ie("#ffe875").multiplyScalar(2.2),toneMapped:!1}));i.scale.set(1,1,.45);let s=t/3*Math.PI*2;i.position.set(Math.cos(s)*.62,0,Math.sin(s)*.62),e.add(i)}return e.visible=!1,Ri[n].add(e),e}),Vb=(()=>{let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,214,120,0.75)"),t.addColorStop(.6,"rgba(255,170,60,0.35)"),t.addColorStop(.93,"rgba(255,150,40,0.18)"),t.addColorStop(1,"rgba(255,150,40,0)"),e.fillStyle=t,e.fillRect(0,0,128,128);let i=new vi(n);return i.colorSpace=Vt,i})(),cr=new B(new Yn(1,48),new Je({map:Vb,transparent:!0,opacity:.8,blending:fn,depthWrite:!1}));cr.rotation.x=-Math.PI/2;cr.visible=!1;Xt.add(cr);var Lf=new B(new Bn(.975,1,64),new Je({color:"#ffc860",transparent:!0,opacity:.35,blending:fn,depthWrite:!1}));Lf.rotation.x=-Math.PI/2;cr.add(Lf);Lf.position.z=.001;var Ah=N0();Xt.add(Ah);var lr=z0();lr.visible=!1;Xt.add(lr);var Z0=0,vh=0,K0=!1,hf=[1,1],rn=[0,1].map(()=>({phase:0,walk:0,sq:1,sqV:0,leanX:0,leanZ:0,lastYaw:0,lastVy:0,wasUp:!1,mouth:0,squint:1,flip:0,tumble:0,airJumps:0,hadJump:!1,blinkAt:1500+Math.random()*2500,look:0,lookT:0}));function Wb(n,e){for(let t=0;t<2;t++){let i=rn[t],s=$i[t].userData;n>i.blinkAt+140&&(i.blinkAt=n+1800+Math.random()*3200+(Math.random()<.2?-1500:0));let r=n>i.blinkAt?Math.sin((n-i.blinkAt)/140*Math.PI):0;s.eyes&&s.eyes.forEach(o=>{o.scale.y=Math.max(.08,(1-r)*i.squint)})}}var Xa=O0();Ri[0].add(Xa);var xo=new B(new He(.035,.035,1,5),new ot({color:"#e8d3a0"}));xo.visible=!1;Xt.add(xo);var J0=Array.from({length:6},()=>{let n=k0();return Xt.add(n),n}),$0=0,hr={turtle:of(),gull:af()};Xt.add(hr.turtle,hr.gull);hr.turtle.visible=hr.gull.visible=!1;var Rh=null,qa=null,Ts="diorama",Xb="diorama",uf=-1e9,Ha=0,Yw=new U,or=new U,Zw=new U,ar=new U,qb={diorama:40,orbit:40,side:34,top:36,tiny:50,chase:48},Yb=1.7,Jn={look:new U,off:new js,fov:40},_h=new U,Ga=new U,Zb=new U,Kb=new U,df=new U,ff=new U,Mh=new U,bh=new js,Eh=new js,fo=40,Th=!1,po=0;function j0(n,e,t,i,s){let r=Math.exp(-i*s);pf.subVectors(n,t),mf.copy(e).addScaledVector(pf,i).multiplyScalar(s),e.addScaledVector(mf,-i).multiplyScalar(r),n.copy(t).add(pf.add(mf).multiplyScalar(r))}var pf=new U,mf=new U;function Jb(){let n=document.getElementById("cine");n&&(n.classList.remove("on"),n.offsetWidth,n.classList.add("on"))}var ur=new Se,ug=new Se,Ph=mh();Ph.scale.setScalar(.95);ug.add(Ph);ur.add(ug);var Za=new B(new en(2.2,7.2,16,1,!0),It.suction);Za.rotation.x=-Math.PI/2;Za.position.set(0,.9,5.2);ur.add(Za);ur.visible=!1;Xt.add(ur);var Sf=[0,1].map(()=>{let n=new Se;return n.add(new B(new vn(.34),It.crystalOff)),n.visible=!1,Xt.add(n),n}),$b=new He(.09,.14,1,8),jb=new He(.3,.36,1,12,1,!0),Q0=Array.from({length:8},()=>{let n=new B($b,new Je({color:new Ie("#fff6c8").multiplyScalar(3),transparent:!0,opacity:.95,toneMapped:!1})),e=new B(jb,new Je({color:"#ffb02e",transparent:!0,opacity:.4,blending:fn,depthWrite:!1}));return n.add(e),n.visible=!1,Xt.add(n),n}),ws=new B(new He(.045,.045,1,6),new Je({color:"#68ffcf",transparent:!0,opacity:.55}));ws.visible=!1;Xt.add(ws);var Qb=new Ct(1,.09,8,24),eg=Array.from({length:4},()=>{let n=new B(Qb,new Je({color:new Ie("#9ff4ff").multiplyScalar(2),transparent:!0,opacity:.85,toneMapped:!1}));return n.rotation.x=Math.PI/2,n.visible=!1,Xt.add(n),n}),eE=new nt(.24,8,6),tg=Array.from({length:12},()=>{let n=new B(eE,new Je({color:"#ffe875",transparent:!0,opacity:.65}));return n.visible=!1,Xt.add(n),n}),tE=new Bn(.78,1,20),nE=new He(.18,.28,11,8),ng=Array.from({length:4},()=>{let n=new Se,e=new B(tE,new Je({color:"#ff4da6",transparent:!0,opacity:.78,side:Ht}));e.rotation.x=-Math.PI/2,e.position.y=.08;let t=new B(nE,new Je({color:"#a8f6ff",transparent:!0,opacity:.92}));return t.position.y=5.5,t.visible=!1,n.add(e,t),n.userData={ring:e,bolt:t,wasStruck:!1},n.visible=!1,Xt.add(n),n}),iE=new vn(.09,0),Lh=7,sE=Array.from({length:Lh},(n,e)=>{let t=e/Lh*Math.PI*2;return new U(Math.cos(t),.6+e%3*.35,Math.sin(t)).normalize()}),ig=Array.from({length:12},()=>{let n=new Se,e=new Je({color:"#ffd36b",toneMapped:!1});for(let t=0;t<Lh;t++)n.add(new B(iE,e));return n.userData.mat=e,n.visible=!1,Xt.add(n),n}),rE=new Ie,oE=new nt(.16,8,6),aE=new Je({color:"#f6e6d0",transparent:!0,opacity:.7,depthWrite:!1}),wf=Array.from({length:12},()=>{let n=new B(oE,aE.clone());return n.visible=!1,n.userData={life:0,vx:0,vz:0},Xt.add(n),n}),gf=0;function lE(n,e,t){for(let i=0;i<6;i++){let s=wf[gf];gf=(gf+1)%wf.length;let r=i/6*Math.PI*2;s.position.set(n,e+.1,t),s.userData.life=1,s.userData.vx=Math.cos(r)*1.6,s.userData.vz=Math.sin(r)*1.6,s.visible=!0}}var Zt=0,cE=new Ct(.45,.06,8,16),sg=Array.from({length:4},()=>{let n=new B(cE,new Je({color:"#2cc4d6"}));return n.rotation.x=Math.PI/2,n.visible=!1,Xt.add(n),n}),hE={sun:"#ffd452",wave:"#5ce8ff",go:"#8affd8",shrink:"#ffd452",key:"#5ce8ff",kite:"#ffd452",gust:"#5ce8ff"},dg={};for(let n of["sun","wave","go","shrink","key","kite","gust"]){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d"),i=hE[n];if(t.translate(64,64),t.fillStyle="rgba(26,22,48,0.72)",t.beginPath(),t.arc(0,0,58,0,Math.PI*2),t.fill(),t.lineWidth=6,t.strokeStyle=i,t.stroke(),t.fillStyle=i,t.strokeStyle=i,t.lineCap="round",n==="sun"){t.beginPath(),t.arc(0,0,17,0,Math.PI*2),t.fill(),t.lineWidth=7;for(let r=0;r<8;r++){let o=r*Math.PI/4;t.beginPath(),t.moveTo(Math.cos(o)*27,Math.sin(o)*27),t.lineTo(Math.cos(o)*40,Math.sin(o)*40),t.stroke()}}else if(n==="wave"){t.beginPath(),t.moveTo(-13,8),t.quadraticCurveTo(-13,-16,0,-16),t.quadraticCurveTo(13,-16,13,8),t.lineTo(17,12),t.lineTo(-17,12),t.closePath(),t.fill(),t.beginPath(),t.arc(0,15,4,0,Math.PI*2),t.fill(),t.lineWidth=5;for(let r of[26,37])for(let o of[-1,1])t.beginPath(),t.arc(0,0,r,o<0?Math.PI*.75:-Math.PI*.25,o<0?Math.PI*1.25:Math.PI*.25),t.stroke()}else if(n==="shrink")t.beginPath(),t.arc(-16,6,15,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(22,14,7,0,Math.PI*2),t.fill(),t.lineWidth=5,t.beginPath(),t.moveTo(-2,-18),t.quadraticCurveTo(14,-24,20,-6),t.stroke(),t.beginPath(),t.moveTo(20,-6),t.lineTo(12,-10),t.moveTo(20,-6),t.lineTo(23,-15),t.stroke();else if(n==="kite")t.beginPath(),t.moveTo(0,-30),t.lineTo(20,-4),t.lineTo(0,14),t.lineTo(-20,-4),t.closePath(),t.fill(),t.lineWidth=4,t.beginPath(),t.moveTo(0,14),t.quadraticCurveTo(-10,24,4,32),t.stroke();else if(n==="gust"){t.lineWidth=7,t.lineJoin="round";for(let r of[-16,0,16])t.beginPath(),t.moveTo(r-8,8-Math.abs(r)*.3),t.lineTo(r,-6-Math.abs(r)*.3),t.lineTo(r+8,8-Math.abs(r)*.3),t.stroke(),t.beginPath(),t.moveTo(r,-4),t.lineTo(r,26),t.stroke()}else if(n==="key"){t.lineWidth=7;for(let r of[-14,14])t.beginPath(),t.arc(r,-14,11,0,Math.PI*2),t.stroke();t.fillRect(-4,-8,8,38),t.fillRect(4,18,10,6),t.fillRect(4,8,7,5)}else{t.lineWidth=9,t.lineJoin="round";for(let r of[-16,6])t.beginPath(),t.moveTo(-18,r),t.lineTo(0,r+16),t.lineTo(18,r),t.stroke()}let s=new vi(e);s.colorSpace=Vt,dg[n]=s}function Ai(n,e=.8){let t=new Fi(new yi({map:dg[n],transparent:!0,depthWrite:!1,toneMapped:!1}));return t.scale.setScalar(e),t.renderOrder=5,t}var uE={CHOOSE:["sun","wave"],BEAM:["sun"],TOUCH:["sun"],WAVE:["wave"],GO:["go"],HOLD:["sun","wave"],SAVE:["sun","wave"]},Ss={sun:Ai("sun",1.1),wave:Ai("wave",1.1),go:Ai("go",1.1),shrink:Ai("shrink",1.1),key:Ai("key",1.1),kite:Ai("kite",1.1),gust:Ai("gust",1.1)},yo=new Se,fg=new Je({color:"#ffd452",transparent:!0,opacity:.92}),Ka=new B(new en(.32,.65,6),fg);Ka.rotation.x=Math.PI;Ka.position.y=1.6;var pg=new Je({color:"#ffd452",transparent:!0,opacity:.58,side:Ht}),Nh=new B(new Bn(.55,.78,20),pg);Nh.rotation.x=-Math.PI/2;Nh.position.y=-.35;yo.add(Ka,Nh,Ss.sun,Ss.wave,Ss.go,Ss.shrink,Ss.key,Ss.kite,Ss.gust);yo.visible=!1;Xt.add(yo);function dE(n,e){Gb.load(Bb(n),t=>e(t.scene),void 0,()=>{})}dE("prism-prop.glb",n=>{for(let e of Sf)e.clear(),e.add(n.clone())});var Mt=new Se;Xt.add(Mt);function fE(){let n=document.getElementById("flash");n&&(n.classList.remove("on"),n.offsetWidth,n.classList.add("on"))}var pE=X0({scene:Xt,camera:Gn,levelGroup:Mt,playerGroups:Ri,playerVisuals:Mo,heroes:$i,backdrop:Ih,audio:St,makeGlyph:Ai,flash:fE,shake:n=>{Zt=Math.max(Zt,n)}}),xf=!1,rg=!1,Va=0,Af=-1,mg="",Le={platforms:new Map,crystals:new Map,plates:new Map,seesaws:new Map,switches:new Map,latches:new Map,crates:new Map,gears:[],motes:[],enemies:[],sockets:[],goal:null,walls:[],pumps:[],bells:[],mirrors:[],lock:null,storm:null,glyphs:[],keys:[],pads:[],clouds:[],cages:[]};function mE(n,e,t){var o,l;Af=e,mg=t,Ih.setIsles(n.platforms),Mt.traverse(a=>{a.isMesh&&a.geometry&&a.geometry.dispose()}),Mt.clear();for(let a of[Le.platforms,Le.crystals,Le.plates,Le.seesaws,Le.switches,Le.latches,Le.crates])a.clear();Le.gears.length=0,Le.motes.length=0,Le.enemies.length=0,Le.sockets.length=0,Le.walls.length=0,Le.pumps.length=0,Le.bells.length=0,Le.mirrors.length=0,Le.lock=Le.storm=null,Le.glyphs.length=0,Le.keys.length=0,Le.pads.length=0,Le.clouds.length=0,Le.cages.length=0,Rh=(l=(o=oe==null?void 0:oe.friendEvent)==null?void 0:o.at)!=null?l:null,qa=null;for(let a of n.platforms){let h=v0(a,n.platforms);Mt.add(h),Le.platforms.set(a.id,h)}for(let a of n.gears||[]){let h=_0(a);Mt.add(h),Le.gears.push(h)}for(let a of n.motes||[]){let h=new B(new vn(.28,0),It.mote);h.position.set(a.x,a.y,a.z),Mt.add(h),Le.motes.push(h)}for(let a of n.enemies||[]){let h=S0(a);h.position.set(a.x,a.y,a.z);let u=new B(new Ct(.38,.045,6,14),new Je({color:"#ffe875"}));u.rotation.x=Math.PI/2,u.position.y=1.25,u.visible=!1,h.add(u),h.userData.stunRing=u,Mt.add(h),Le.enemies.push(h)}for(let a of n.crystals||[]){let h=new Se;h.position.set(a.x,a.y,a.z);let u=As(n,a.x,a.y,a.z)-.03,d=Math.max(.3,a.y-.5-u),c=new B(new He(.45,.6,d,10),It.stone);c.position.y=u+d/2-a.y;let f=new B(new Ct(.5,.06,6,20),It.brass);f.rotation.x=Math.PI/2,f.position.y=u+d-a.y,h.add(f);let p=new B(new vn(.54),It.crystalOff);h.add(c,p),h.userData.gem=p,Mt.add(h),Le.crystals.set(a.id,h)}for(let a of n.seesaws||[]){let h=new Se;h.position.set(a.x,a.y,a.z);let u=new B(new en(.45,.5,4),It.metal);u.position.y=-.1,h.add(u);let d=new B(new ut(a.w,.18,1.45),It.ruler);h.add(d),Mt.add(h),Le.seesaws.set(a.id,d)}for(let a of n.switches||[]){let h=new B(new He(.55,.65,.35,14),It.brass);h.position.set(a.x,a.y,a.z),Mt.add(h),Le.switches.set(a.id,h)}for(let a of n.latches||[]){let h=new B(new ut(.68,1.5,1.3),It.latch);h.position.set(a.x,a.y,a.z),Mt.add(h),Le.latches.set(a.id,h);let u=As(n,a.x,a.y,a.z)-.03,d=a.y+1.3-u;for(let c of[-1,1]){let f=new B(new ut(.5,d,.5),It.stone);f.position.set(a.x,u+d/2,a.z+c*1),Mt.add(f);let p=new B(new nt(.3,10,8),It.brass);p.position.set(a.x,u+d+.15,a.z+c*1),Mt.add(p)}}for(let a of n.springs||[]){let h=new B(new He(a.r*.85,a.r*.95,.3,14),It.spring);h.position.set(a.x,a.y,a.z),Mt.add(h)}for(let a of n.crates||[]){let h=new Se;if(h.position.set(a.x,a.y,a.z),a.id==="saltTut")for(let u of[-2.4,-.8,.8,2.4]){let d=new B(new He(.58,.72,2.1,7),It.glass);d.position.set(0,.25,u);let c=new B(new vn(.32),It.fuse);c.position.set(0,.25,u),h.add(d,c)}else{let u=new B(new He(.75,.85,1.35,8),It.glass),d=new B(new vn(.36),It.fuse);h.add(u,d)}Mt.add(h),Le.crates.set(a.id,h)}if(n.pegWall){let a=n.pegWall,h=a.xMax-a.xMin+1.2,u=a.yMax-a.yMin+1.2;Mt.add(R0(a,As(n,(a.xMin+a.xMax)/2,a.yMin,a.z+.5)-.03))}for(let a of n.pegSockets||[]){let h=new B(new Ct(.46,.07,8,18),It.socket);h.position.set(a.x,a.y,a.z+.12),Mt.add(h),Le.sockets.push(h)}let i=(a,h,u)=>As(n,a,h,u)-.03;for(let a of n.walls||[]){if(a.kind==="cages"){let u=new Se;Mt.add(u),Le.walls.push(u);continue}let h=C0(a,i(a.x,a.y+.3,a.z));Mt.add(h),Le.walls.push(h)}if(n.pool){let a=n.pool,h=new ot({color:"#7a4c2b",roughness:.9}),u=Math.round(a.w/1.75);for(let d of[-1,1])for(let c=0;c<=u;c++){let f=new B(new He(.16,.2,1.6,7),h);f.position.set(a.x-a.w/2+c*a.w/u,-.5,a.z+d*(a.d/2+.15)),f.castShadow=!0,Mt.add(f)}for(let d of[-1,1]){let c=new B(new He(.04,.04,a.w,5),new ot({color:"#e8d3a0"}));c.rotation.z=Math.PI/2,c.position.set(a.x,.15,a.z+d*(a.d/2+.15)),Mt.add(c)}}for(let a of n.pumps||[]){let h=I0(a,i(a.x,a.y+.3,a.z));Mt.add(h),Le.pumps.push(h)}for(let a of n.bells||[]){let h=-2.5;for(let d of n.platforms){let c=d.y+d.h/2;c<=a.y+.35&&Math.abs(a.x-d.x)<=d.w/2&&Math.abs(a.z-d.z)<=d.d/2&&c>h&&(h=c)}let u=P0(a,h);u.userData.pivot.position.y=Math.max(1.85,a.y-h+.3),Mt.add(u),Le.bells.push(u)}let s=n.mirrorRig;if(s){let a=i(s.padX,s.y,s.padZ);Mt.add(D0(s,a));for(let h of s.mirrors){let u=L0(h,s.y,i(h.x,s.y,h.z));Mt.add(u),Le.mirrors.push(u)}Le.lock=rf(s.lock,s.y,i(s.lock.x,s.y,s.lock.z),!1),Mt.add(Le.lock),Le.storm=rf(s.storm,s.y,i(s.storm.x,s.y,s.storm.z),!0),Mt.add(Le.storm)}for(let a of n.cages||[]){let h=i(a.x,.6,a.z),u=H0(h);u.position.x=a.x,u.position.z=a.z,u.rotation.y=-Math.PI/2+(a.z<0?.5:-.5);let d=a.id==="turtle"?of():af();d.scale.setScalar(.75),d.position.y=.2+(a.id==="gull"?.25:0),d.rotation.y=Math.PI/2,u.add(d),Mt.add(u),Le.cages.push({g:u,pet:d,id:a.id,x:a.x,z:a.z,y0:u.position.y,sweep:0});let c=Ai(a.by==="stitch"?"sun":"wave",.62);c.position.set(a.x,h+2.3,a.z),c.userData.y0=h+2.3,c.userData.done=()=>!!oe.friend,Mt.add(c),Le.glyphs.push(c)}for(let a of n.clouds||[]){let h=B0(a);Mt.add(h),Le.clouds.push(h)}for(let a of n.keys||[]){let h=U0(a);Mt.add(h),Le.keys.push(h)}for(let a of n.pads||[]){let h=F0(a);Mt.add(h),Le.pads.push(h)}let r=(a,h,u,d,c)=>{let f=Ai(a,.62);f.position.set(h,u,d),f.userData.y0=u,f.userData.done=c,Mt.add(f),Le.glyphs.push(f)};if((n.walls||[]).forEach((a,h)=>{a.breakBy&&r(a.breakBy==="patch"?"wave":"sun",a.x,i(a.x,a.y+.3,a.z)+3,a.z,u=>u.walls[h].open)}),(n.pumps||[]).forEach(a=>r("wave",a.x,i(a.x,a.y+.3,a.z)+2.4,a.z,null)),(n.bells||[]).forEach((a,h)=>r("wave",a.x,a.y+1,a.z,u=>u.bells[h].rung)),s&&(s.mirrors.forEach(a=>r("wave",a.x,s.y+1.3,a.z,h=>h.mirrorRig.lock.lit)),r("sun",s.padX,i(s.padX,s.y,s.padZ)+1.6,s.padZ,a=>a.mirrorRig.lock.lit)),(n.keys||[]).forEach(a=>r("key",a.x,a.y+2.6,a.z,null)),(n.crystals||[]).forEach((a,h)=>r("sun",a.x,a.y+1.3,a.z,u=>u.crystals[h].charged)),(n.crates||[]).forEach((a,h)=>r("wave",a.x,a.y+1.6,a.z,u=>u.crates[h].broken)),n.goal){let a=new B(new Ct(1.25,.16,10,22),It.goalLock);a.position.set(n.goal.x,n.goal.y+1.25,n.goal.z),Mt.add(a),Le.goal=a}}function gE(n,e){var x;if(!e)return n;if(e.compact){if(!(n!=null&&n.level)||n.chapter!==e.chapter)return n}else return e;if(n.variant=e.variant||n.variant||"coastal",n.synergy=!!e.synergy,n.phase=e.phase,n.scene=(x=e.scene)!=null?x:null,n.paused=e.paused,n.event=e.event,n.call=e.call,n.story=e.story,n.speaker=e.speaker,n.voiceId=e.voiceId,n.objective=e.objective,n.nails=e.nails,n.beams=e.beams,n.waves=e.waves,n.trails=e.trails,n.pings=e.pings,n.sparks=e.sparks,e.fx&&(n.fx=e.fx),e.players&&n.players)for(let g=0;g<e.players.length;g++)n.players[g]&&Object.assign(n.players[g],e.players[g]);let t=new Set(e.activePlats||[]);for(let g of n.level.platforms)g.active=t.has(g.id);let i=n.level.crystals||[];if(e.crystals)for(let g=0;g<i.length;g++)i[g].charged=!!e.crystals[g];let s=n.level.seesaws||[];if(e.seesaws)for(let g=0;g<s.length;g++)s[g].tilt=e.seesaws[g];let r=n.level.switches||[];if(e.switches)for(let g=0;g<r.length;g++)r[g].triggered=!!e.switches[g];let o=n.level.latches||[];if(e.latches)for(let g=0;g<o.length;g++){let E=e.latches[g];E&&(o[g].pinned=!!E[0],o[g].locked=!!E[1],o[g].phase=E[2])}let l=n.level.crates||[];if(e.crates)for(let g=0;g<l.length;g++)l[g].broken=!!e.crates[g];let a=n.level.gears||[];if(e.gears)for(let g=0;g<a.length;g++)a[g].angle=e.gears[g];let h=n.level.motes||[];if(e.motes)for(let g=0;g<h.length;g++)h[g].taken=!!e.motes[g];let u=n.level.enemies||[];if(e.enemies)for(let g=0;g<u.length;g++){let E=e.enemies[g];E&&(u[g].x=E[0],u[g].y=E[1],u[g].z=E[2],u[g].facing=E[3],u[g].state=E[4])}let d=n.level.walls||[];if(e.walls)for(let g=0;g<d.length;g++)d[g].open=!!e.walls[g];e.liftTimer!=null&&(n.level.liftTimer=e.liftTimer);let c=n.level.mirrorRig;if(c&&e.mirrors)for(let g=0;g<c.mirrors.length;g++)c.mirrors[g].o=e.mirrors[g];c&&e.mirrorLock&&(c.lock.lit=!!e.mirrorLock[0],c.storm.tripped=!!e.mirrorLock[1]);let f=n.level.bells||[];if(e.bells)for(let g=0;g<f.length;g++)f[g].rung=!!e.bells[g];e.wind!=null&&(n.level.windTimer=e.wind);let p=n.level.clouds||[];if(e.clouds)for(let g=0;g<p.length;g++)p[g].gone=!!e.clouds[g];e.gusts&&(n.level.gusts=e.gusts),e.glideFails!=null&&n.level.glide&&(n.level.glide.fails=e.glideFails);let y=n.level.pads||[];if(e.pads)for(let g=0;g<y.length;g++)y[g].done=!!e.pads[g];return n.friend=e.friend,n.friendUsed=e.friendUsed,n.friendEvent=e.friendEvent,n.view=e.view,n.viewAt=e.viewAt,n.viewDir=e.viewDir,n.chase=e.chase,n.level.goal&&(n.level.goal.unlocked=!!e.goalOpen),e.boss&&n.level.boss&&Object.assign(n.level.boss,e.boss),n}var vo=0,gg=_o,Ln=Yd([{id:"solo-lumen",name:"Lumen"}],Sh,cg),oe=ch(Ln),Rf=-1;function xE(){l0(Ln,"coastal"),oe.variant="coastal"}var yE=()=>{};function xg(){vo=1-vo;for(let n=0;n<2;n++)Ln.players[n].bot=n!==vo,Ln.players[n].input=qi(),Ln.players[n].lastInput=-100;Ch==null||Ch.reset(!0)}var Ch=_o?null:p0(n=>{if(n.t==="coop:quit"){location.href="/";return}if(n.t==="coop:variant")return;let e=Ln.players[vo];e&&h0(Ln,e.id,n)},{onSwap:xg,onVariant:yE}),Cf=!1;if(_o)window.addEventListener("message",n=>{var e;n.source!==parent||n.origin!==location.origin||((e=n.data)==null?void 0:e.t)==="coop:state"&&n.data.g&&(oe=gE(oe,n.data.g))}),parent.postMessage({t:"coop:ready"},location.origin);else{for(let e of document.querySelectorAll("[data-ch]"))e.classList.toggle("on",Number(e.dataset.ch)===Sh),e.onclick=()=>{Sh=Number(e.dataset.ch);for(let t of document.querySelectorAll("[data-ch]"))t.classList.toggle("on",t===e)};xE();let n=()=>{Ln=Yd([{id:"solo-lumen",name:"Lumen"}],Sh,cg),vo=0,Ln.players[0].bot=!1,Ln.players[1].bot=!0,oe=ch(Ln),Ya=-1,Rf=-1,Pf(),gg=!0,Cf=!1,_t("help").style.display="none"};_t("begin").textContent="Start Adventure",_t("begin").onclick=n,(window.__COOP_AUTOSTART__||Dh.get("autostart")==="1")&&(window.__COOP_AUTOSTART__=!1,n()),_t("swap").onclick=xg,_t("exit").onclick=()=>{location.href="/"}}function yg(){let n=_t("world").clientWidth,e=_t("world").clientHeight;!n||!e||(go.setPixelRatio(Math.min(window.devicePixelRatio||1,1.25)),go.setSize(n,e,!1),wh.setSize(n*go.getPixelRatio(),e*go.getPixelRatio()),Gn.aspect=n/e,Gn.updateProjectionMatrix())}new ResizeObserver(yg).observe(_t("world"));yg();var og=performance.now(),yf=0,ag=[!1,!1],vf=[!0,!0],_f=[0,0],ht=[new U(-11.5,.6,-1.3),new U(-11.5,.6,1.3)],mo=[0,0],Mf=0,Wa=new U(-8,6,12),Yi=new U(-9,1.5,0),Kw=new U,Jw=new U,Zi=new U,Ki=new U,Ji=new U,bf=new U(0,1,0);function lg(n,e,t){let i=(e-n+Math.PI)%(Math.PI*2)-Math.PI;return i<-Math.PI&&(i+=Math.PI*2),n+i*t}var vE={lumen:"LUMEN",tide:"TIDE",boss:"TEMPEST-9"},_E={lumen:"#ffd452",tide:"#5ce8ff",both:"#68ffcf"},bn={chapter:"",call:"",story:"",speaker:"",objLabel:"",objWho:"",variant:""},Pn={beam:0,wave:0,spring:0,dash:0,mote:0,ko:0};function As(n,e,t,i){let s=-2.5;if(!(n!=null&&n.platforms))return s;for(let r of n.platforms){if(r.active===!1)continue;let o=r.y+r.h/2;o<=t+.35&&Math.abs(e-r.x)<=r.w/2+.35&&Math.abs(i-r.z)<=r.d/2+.35&&o>s&&(s=o)}for(let r of n.gears||[]){let o=r.y+.22;o<=t+.35&&Math.hypot(e-r.x,i-r.z)<=r.r+.25&&o>s&&(s=o)}return s+.03}function If(n){var R,b,M,v,w,D,N,O,J,ne,X,Q,Y,ae,ge,be,_e,re,we,ke,ue,q;let e=Math.min(.1,(n-og)/1e3);if(po>0&&(po-=e,e*=.06),og=n,!_o&&gg){yf+=e;let L=0;for(;yf>=1/60&&L++<6;)f0(Ln,1/60),yf-=1/60;oe=ch(Ln);let k=Ln.players[vo];if(Ch.update(oe,{id:k.id,isHost:!1}),oe.phase==="victory"&&!Cf){Cf=!0;let ee=_t("help");if(ee){ee.querySelector("strong").textContent="Starlight Beacon Restored!";let xe=oe.players.reduce((ye,Ge)=>{var ze;return ye+(((ze=Ge.stats)==null?void 0:ze.combos)||0)},0);ee.querySelector("span").innerHTML=`You calmed <b>Tempest-9</b> in <b>${Math.round(oe.time||0)}s</b> with <b>${xe}</b> co-op combos! Play again or pick a chapter:`,_t("begin").textContent="Play Again",ee.style.display="flex"}}}let t="coastal";if(oe.level&&(Af!==oe.chapter||mg!==t)&&(mE(oe.level,oe.chapter,t),St.preloadChapter(oe.chapter)),Ih.update(n/1e3),Wb(n,e),!rg&&Af>0){rg=!0;let L=document.getElementById("loader");L&&setTimeout(()=>L.classList.add("done"),Math.max(0,1200-performance.now()))}if(pE.update(oe.phase==="cutscene"?oe.scene:null,e,n)){if(xf=!0,Zt>0){Zt=Math.max(0,Zt-e);let L=Zt*Zt*1.6;Gn.position.x+=Math.sin(n*.09)*L,Gn.position.y+=Math.sin(n*.11+1)*L}wh.render(e,n),requestAnimationFrame(If);return}if(xf){xf=!1,Th=!1,Va=2;for(let L=0;L<2;L++)Ri[L].scale.setScalar(1),ht[L].set(((R=oe.players[L])==null?void 0:R.x)||0,((b=oe.players[L])==null?void 0:b.y)||0,((M=oe.players[L])==null?void 0:M.z)||0)}let s=oe.chapterTitle||"Lumen & Tide";bn.chapter!==s&&(bn.chapter=s,_t("chapterLabel").textContent=s,bn.chapterAt=n),_t("hud").classList.toggle("quiet",n-(bn.chapterAt||0)>3500);let r=oe.call||"";bn.call!==r&&(bn.call=r,_t("call").textContent=r);let o=oe.story||"";_t("storyText")&&bn.story!==o&&(bn.story=o,_t("storyText").textContent=o);let l=oe.speaker||"lumen";_t("speakerTag")&&bn.speaker!==l&&(bn.speaker=l,_t("speakerTag").textContent=vE[l]||"LUMEN",_t("speakerTag").className=l);let a=oe.objective;if(_t("objPill")){let L=(a==null?void 0:a.label)||"",k=(a==null?void 0:a.who)||"both";(bn.objLabel!==L||bn.objWho!==k)&&(bn.objLabel=L,bn.objWho=k,L?(_t("objPill").textContent=L,_t("objPill").className=k,_t("objPill").style.display=""):_t("objPill").style.display="none")}let h=((v=oe.level)==null?void 0:v.motes)||[],u=`${h.filter(L=>L.taken).length} / ${h.length}`;if(_t("moteCount")&&bn.motes!==u&&(bn.motes=u,_t("moteCount").querySelector("b").textContent=u),a&&oe.phase!=="victory"){yo.visible=!0,yo.position.set(a.x,a.y,a.z),Ka.position.y=1.55+Math.sin(n*.006)*.24,Ka.rotation.y=n*.0028,Nh.scale.setScalar(.85+Math.sin(n*.007)*.2);let L=_E[a.who]||"#68ffcf";fg.color.set(L),pg.color.set(L);let k=ye=>{var Ge;return(Ge=oe.players[ye])==null?void 0:Ge.power},ee=(uE[a.action]||[]).map(ye=>ye==="sun"?{shrink:"shrink",kite:"kite"}[k(0)]||ye:ye==="wave"&&{windup:"key",gust:"gust"}[k(1)]||ye),xe=1.1*(1+Math.max(0,Math.sin(n*.008))*.12);["sun","wave","go","shrink","key","kite","gust"].forEach(ye=>{let Ge=Ss[ye],ze=ee.indexOf(ye);Ge.visible=ze>=0,ze>=0&&(Ge.position.set(ee.length>1?ze?.65:-.65:0,2.25+Math.sin(n*.006)*.2,0),Ge.scale.setScalar(xe))})}else yo.visible=!1;if(St.setMode(oe.phase==="victory"?"victory":oe.chapter===3?"boss":"explore"),oe.fx&&(oe.fx.beam>Pn.beam&&St.play("beam"),oe.fx.wave>Pn.wave&&St.play("wave"),oe.fx.spring>Pn.spring&&St.play("spring"),(oe.fx.dash||0)>Pn.dash&&St.play("dash"),(oe.fx.mote||0)>Pn.mote&&St.play("mote"),(oe.fx.gust||0)>(Pn.gust||0)&&St.play("dash"),Pn.gust=oe.fx.gust||0,(oe.fx.ko||0)>Pn.ko&&(St.play("ko"),Zt=Math.max(Zt,.18),po=.07),Pn.beam=oe.fx.beam,Pn.wave=oe.fx.wave,Pn.spring=oe.fx.spring,Pn.dash=oe.fx.dash||0,Pn.mote=oe.fx.mote||0,Pn.ko=oe.fx.ko||0),oe.event!==Rf){Rf=oe.event,St.isEnabled()&&Ya!==oe.event&&(Ya=oe.event,St.speak(oe.voiceId,oe.speaker));let L=oe.call||"";/restored|victory/i.test(L)?St.play("victory"):/core struck/i.test(L)?(St.play("bossHit"),St.play("impact"),Zt=.45,po=.11):/blinded/i.test(L)?St.play("blind"):/shattered/i.test(L)?St.play("shatter"):/recalled/i.test(L)?St.play("recall"):/geyser/i.test(L)?St.play("spring"):/raised|lowered|recovered|complete|sun-bridge/i.test(L)?St.play("switch"):/over here/i.test(L)&&St.play("ping")}if(oe.level){for(let m of oe.level.platforms){let A=Le.platforms.get(m.id);if(!A)continue;if(A.userData.spins)for(let G of A.userData.spins)G.rotation.y+=e*G.userData.spin;let z=m.active!==!1;if(m.kind==="cog"){let G=A.userData;G.k=((w=G.k)!=null?w:0)+((z?1:0)-((D=G.k)!=null?D:0))*(1-Math.exp(-8*e)),G.spin.position.y=G.top-.18-(1-G.k)*.9,G.spin.rotation.y+=e*2.2*G.k;continue}if(m.kind==="bump"){let G=A.userData;G.k=((N=G.k)!=null?N:0)+((z?1:0)-((O=G.k)!=null?O:0))*(1-Math.exp(-9*e)),G.body.position.y=m.y+m.h/2-1-(1-G.k)*1.2+Math.sin(n*.006)*.04,G.cap.visible=G.k>.6,G.cap.position.y=m.y+m.h/2+.01+Math.sin(n*.006)*.04,G.body.scale.x=G.sx*(1+Math.sin(n*.004+m.x)*.03),G.body.scale.z=G.sz*(1+Math.cos(n*.0047+m.x)*.03),G.foam&&(G.foam.rotation.z=n*6e-4,G.foam.scale.setScalar(1+Math.sin(n*.005)*.04),G.foam.visible=G.k>.5),G.spray&&G.spray.forEach((ce,Z)=>{let se=(n*.0012+Z*.37)%1;ce.position.y=G.cap.position.y+.05+Math.sin(se*Math.PI)*.35,ce.scale.setScalar((1-se)*.9+.1),ce.visible=G.k>.6});continue}if(m.kind==="float"){let G=A.userData.rise=((J=A.userData.rise)!=null?J:0)+((z?1:0)-((ne=A.userData.rise)!=null?ne:0))*(1-Math.exp(-6*e));A.position.y=(1-G)*-.85+Math.sin(n*.003+m.x)*.05,A.rotation.z=Math.sin(n*.002+m.x)*.03*(1-G*.5);continue}if(m.dark){let G=A.userData;G.k=((X=G.k)!=null?X:0)+((z?1:0)-((Q=G.k)!=null?Q:0))*(1-Math.exp(-8*e)),G.mat.opacity=.22+G.k*.73,G.mat.emissiveIntensity=.25+G.k*.6+(m.lit?.3:0),G.mat.depthWrite=G.k>.6,G.rune.material.opacity=m.lit?.95:.3+G.k*.5;continue}z&&!A.visible&&(A.userData.onAt=n),A.visible=z;let F=A.userData.planks;if(F&&z){let G=(n-(A.userData.onAt||0))/1e3;for(let ce=0;ce<F.length;ce++){let Z=Gt((G-ce*.06)/.35,0,1),se=1-Math.pow(1-Z,3);F[ce].scale.set(1,1,Math.max(.001,se)),F[ce].position.y=F[ce].userData.y0-(1-se)*.6+Math.sin(n*.002+ce*.6)*.02}}}let L=oe.level.gears||[];for(let m=0;m<Le.gears.length;m++)L[m]&&(Le.gears[m].rotation.y=-L[m].angle);let k=oe.level.motes||[];for(let m=0;m<Le.motes.length;m++){let A=Le.motes[m],z=k[m];A&&z&&(A.visible=!z.taken,A.rotation.y=n*.003+m,A.position.y=z.y+Math.sin(n*.004+m)*.16)}let ee=oe.level.enemies||[];for(let m=0;m<Le.enemies.length;m++){let A=Le.enemies[m],z=ee[m];if(!(!A||!z)&&(A.visible=z.state!=="ko"&&z.state!=="hidden",A.visible)){let F=z.state==="patrol"?Math.abs(Math.sin(n*.014+m))*.09:0;A.position.set(z.x,z.y+F,z.z),A.rotation.y=-z.facing,A.rotation.z=z.state==="stunned"?Math.PI:Math.sin(n*.014+m)*.08,A.userData.spinPart&&(A.userData.spinPart.rotation.y=n*(z.state==="stunned"?.002:.012)),A.userData.stunRing&&(A.userData.stunRing.visible=z.state==="stunned",A.userData.stunRing.rotation.z=n*.01)}}for(let m of oe.level.crystals||[]){let A=Le.crystals.get(m.id);A&&A.userData.gem&&(A.userData.gem.material=m.charged?It.crystalOn:It.crystalOff,A.userData.gem.rotation.y=n*.0022,A.userData.gem.position.y=Math.sin(n*.004)*.1)}for(let m of oe.level.seesaws||[]){let A=Le.seesaws.get(m.id);A&&(A.rotation.z=m.tilt*.34)}for(let m of oe.level.switches||[]){let A=Le.switches.get(m.id);A&&(A.material=m.triggered?It.brassOn:It.brass)}for(let m of oe.level.latches||[]){let A=Le.latches.get(m.id);A&&(A.position.y=m.y+(m.pinned||m.locked?0:Math.sin(m.phase)*.45),A.material=m.locked?It.latchDone:m.pinned?It.latchPin:It.latch)}for(let m of oe.level.crates||[]){let A=Le.crates.get(m.id);A&&(A.visible=!m.broken)}for(let m of Le.glyphs){let A=m.userData.done?!!m.userData.done(oe.level):!1,z=a&&oe.phase!=="victory"&&Math.hypot(m.position.x-a.x,m.position.z-a.z)<1.6;m.visible=!A&&!z,A||(m.position.y=m.userData.y0+Math.sin(n*.003+m.userData.y0*3)*.08)}let xe=oe.chase;if(vh+=((xe&&xe.active?1:0)-vh)*(1-Math.exp(-3*e)),lr.visible=vh>.02,lr.visible&&(lr.position.set(xe?xe.waveX:lr.position.x,-.75-(1-vh)*6,0),lr.userData.foam.forEach((m,A)=>{m.rotation.set(n*.002+A,n*.003,0),m.position.y+=Math.sin(n*.01+A)*.01})),xe&&xe.caught>Z0){Zt=Math.max(Zt,.6),po=.09,rn[0].tumble=rn[1].tumble=1,St.play("wave");let m=_t("flash");m&&(m.classList.remove("on"),m.offsetWidth,m.classList.add("on"))}Z0=xe?xe.caught:0,xe&&xe.active&&!K0&&(St.play("thunder"),Zt=Math.max(Zt,.35)),K0=!!(xe&&xe.active);let ye=oe.level.walls||[];for(let m=0;m<Le.walls.length;m++){let A=Le.walls[m],z=ye[m],F=A.userData;if(z){if(F.slide?(F.slide.position.y+=((z.open?-2.7:0)-F.slide.position.y)*(1-Math.exp(-5*e)),F.slide.visible=F.slide.position.y>-2.6):(z.kind==="ice"||z.kind==="dark"||z.kind==="rock")&&(F.gone=((Y=F.gone)!=null?Y:0)+((z.open?1:0)-((ae=F.gone)!=null?ae:0))*(1-Math.exp(-7*e)),A.visible=F.gone<.97,A.scale.set(1,Math.max(.01,1-F.gone),1),F.puffs&&F.puffs.forEach((G,ce)=>{G.position.y+=Math.sin(n*.002+ce)*.002,G.scale.setScalar(1+Math.sin(n*.003+ce*1.3)*.08+F.gone)})),F.bar&&(F.bar.rotation.y+=((z.open?Math.PI/2:0)-F.bar.rotation.y)*(1-Math.exp(-6*e))),z.kind==="clock"&&(F.gone=((ge=F.gone)!=null?ge:0)+((z.open?1:0)-((be=F.gone)!=null?be:0))*(1-Math.exp(-4*e)),A.position.y=((_e=F.y0)!=null?_e:F.y0=A.position.y)-F.gone*3.6,A.visible=F.gone<.98),F.hand&&(F.hand.rotation.x=n*8e-4),F.jamGear&&(F.jamGear.visible=!(oe.friend==="gull"&&oe.friendUsed)),F.jamGear){let G=(oe.level.windTimer||0)>0;F.jamGear.position.y+=((G?1.3:.4)-F.jamGear.position.y)*(1-Math.exp(-8*e)),F.jamGear.rotation.x+=G?e*6:0}F.curtain&&(F.curtain.material.opacity=.3+Math.sin(n*.004+m)*.1,F.sigil.rotation.y=n*.002)}}let Ge=oe.level.windTimer||0;(oe.level.clouds||[]).forEach((m,A)=>{var G,ce;let z=Le.clouds[A];if(!z)return;let F=z.userData;F.k=((G=F.k)!=null?G:1)+((m.gone?0:1)-((ce=F.k)!=null?ce:1))*(1-Math.exp(-5*e)),z.visible=F.k>.03,z.scale.setScalar(F.k),z.position.y=m.y+Math.sin(n*.0012+A)*.25,F.bolt.visible=!m.gone&&Math.sin(n*.004+A*2.1)>.93});let ze=oe.level.gusts||[];for(let m=0;m<J0.length;m++){let A=J0[m],z=oe.phase==="victory"?null:ze[m];if(A.visible=!!z,!z)continue;let F=As(oe.level,z.x,z.y+1,z.z),G=Math.max(F,z.y-3),ce=7;A.position.set(z.x,G,z.z),A.userData.tube.scale.set(z.r,ce,z.r),A.userData.tube.position.y=ce/2,A.userData.tube.material.opacity=.18*Math.min(1,z.ttl/.3),A.userData.rings.forEach((Z,se)=>{let Me=(n*.0012+se/4)%1;Z.position.y=Me*ce,Z.scale.setScalar(z.r*(.7+Me*.4)),Z.material.opacity=.7*(1-Me)*Math.min(1,z.ttl/.3)})}let he=((re=oe.level.glide)==null?void 0:re.fails)||0;if(he>$0){Zt=Math.max(Zt,.6),po=.09,rn[0].tumble=rn[1].tumble=1,St.play("wave");let m=_t("flash");m&&(m.classList.remove("on"),m.offsetWidth,m.classList.add("on"))}$0=he;let me=oe.chase;for(let m of Le.cages){let A=oe.friend===m.id,z=oe.friend&&!A;m.g.userData.door.rotation.y+=((A?-1.7:0)-m.g.userData.door.rotation.y)*(1-Math.exp(-6*e)),A&&(m.pet.visible=!1),oe.friend||(m.pet.rotation.z=Math.sin(n*.006+m.x)*.08,m.id==="gull"&&m.pet.userData.wings.forEach(([F,G])=>{F.rotation.x=G*Math.sin(n*.02)*.4})),z&&me&&me.waveX>m.x-1.5&&(m.sweep=Math.min(1,m.sweep+e*.9)),m.sweep>0&&(m.g.position.set(m.x+m.sweep*6,m.y0+Math.sin(m.sweep*Math.PI)*1.2-m.sweep*m.sweep*3,m.z+m.sweep*2.5),m.g.rotation.z=-m.sweep*4,m.g.visible=m.sweep<.98)}let le=oe.friendEvent;le&&le.at!==Rh&&(Rh!==void 0&&(qa={...le,t0:n}),Rh=le.at);for(let m of["turtle","gull"])hr[m].visible=!1;let j=qa,de=j?hr[j.who]:null;if(j&&de){let m=(n-j.t0)/1e3,A=j.kind==="freed"?2:3;if(m>A)qa=null;else{de.visible=!0,de.scale.setScalar(1);let z=()=>{var F;return(F=de.userData.wings)==null?void 0:F.forEach(([G,ce])=>{G.rotation.x=ce*Math.sin(n*.03)*.7})};if(j.kind==="freed")if(j.who==="gull")de.position.set(j.x+m*3,j.y+.3+m*m*2.5,j.z+m*1.5),de.rotation.set(0,-.4,.3),z();else{let F=Math.min(1,m/1.2);de.position.set(j.x+F*.6,j.y-.6+Math.sin(F*Math.PI)*1-(m>1.2?(m-1.2)*2.5:0),j.z+F*3),de.rotation.set(0,-Math.PI/2,0)}else if(j.kind==="peck"){let F=Math.min(1,m/.9),G=Math.max(0,m-2.1);de.position.set(j.x-5*(1-F)-.6+G*4,j.y+4*(1-F)*(1-F)+G*G*5,j.z+2*(1-F)),de.rotation.set(0,0,m>.9&&m<2.1?-.4+Math.abs(Math.sin((m-.9)*8))*.5:.2),(m<.9||m>2.1)&&z()}else if(j.kind==="catch"){let F=Math.min(1,m/.5),G=Math.max(0,m-2.2);de.scale.setScalar(2.8),de.position.set(j.x+2.5+Math.min(m,1.2)*5,-1.7+F*1.05-G*1.5,j.z),de.rotation.set(0,-Math.PI/2,Math.sin(m*3)*.05)}}}if(oe.phase==="victory"&&oe.friend&&!qa){let m=hr[oe.friend],A=oe.players[0];if(m.visible=!0,m.scale.setScalar(1),oe.friend==="gull"){let z=n*.0015;m.position.set(A.x+Math.cos(z)*2.2,A.y+3.2+Math.sin(n*.003)*.3,A.z+Math.sin(z)*2.2),m.rotation.set(0,-z-Math.PI/2+Math.PI,.35),m.userData.wings.forEach(([F,G])=>{F.rotation.x=G*Math.sin(n*.02)*.5})}else m.position.set(A.x+1.6,As(oe.level,A.x+1.6,A.y+1,A.z+.8)+.05+Math.abs(Math.sin(n*.006))*.25,A.z+.8),m.rotation.set(0,-.6,0)}for(let m of Le.keys)m.userData.turn.rotation.y+=e*(Ge>0?5:.3);(oe.level.pads||[]).forEach((m,A)=>{var F;let z=(F=Le.pads[A])==null?void 0:F.userData;z&&(z.top.position.y+=((m.done?.04:.12)-z.top.position.y)*(1-Math.exp(-10*e)),z.ring.material.opacity=m.done?.95:.35+Math.sin(n*.005+A)*.15,z.ring.material.color.set(m.done?"#8affd8":"#ffd452"))});let Ue=oe.level.liftTimer||0;for(let m of Le.pumps)m.userData.wheel.rotation.z+=e*(Ue>0?9:.4),m.userData.gem.material.emissiveIntensity=Ue>0?3+Math.sin(n*.02):1;let Re=oe.level.bells||[];for(let m=0;m<Le.bells.length;m++){let A=Le.bells[m].userData,z=Re[m];if(!z)continue;z.rung&&!A.rungAt&&(A.rungAt=n),z.rung||(A.rungAt=0);let F=A.rungAt?(n-A.rungAt)/1e3:99;A.pivot.rotation.z=Math.sin(F*14)*.5*Math.exp(-F*1.4)+Math.sin(n*.0015+m)*.04,A.bell.material.emissiveIntensity=z.rung?.9+Math.sin(n*.004)*.2:0}let Ce=oe.level.mirrorRig;if(Ce){for(let z=0;z<Le.mirrors.length;z++){let F=Le.mirrors[z].userData.turn,G=sf(Ce.mirrors[z].o);F.rotation.y+=(G-F.rotation.y)*(1-Math.exp(-10*e))}let m=Le.lock.userData.gem,A=Le.storm.userData.gem;m.rotation.y=n*.0015,A.rotation.y=-n*.0015,m.material.emissiveIntensity=Ce.lock.lit?3:.6,A.material.emissiveIntensity=Ce.storm.tripped?2+Math.sin(n*.015)*1:.6,A.material.emissive.set(Ce.storm.tripped?"#ff2e6e":"#8a3cff")}let P=.9+Math.sin(n*.006)*.16;for(let m of Le.sockets)m.scale.setScalar(P);Le.goal&&oe.level.goal&&(Le.goal.material=oe.level.goal.unlocked?It.goalOpen:It.goalLock,Le.goal.rotation.y=n*.0014);let S=oe.level.boss,V=!!S&&S.state!=="defeated";if(ur.visible=V,Tf.visible=V,_t("bossBar").hidden=!S||S.hp<=0||oe.phase==="victory",S){_t("bossFill").style.width=`${Math.round(S.hp/S.maxHp*100)}%`,Mf=lg(Mf,S.angle,1-Math.exp(-14*e)),ur.position.set(S.x,S.y+(S.state==="hurt"?Math.sin(n*.04)*.18:0),S.z),ur.rotation.y=Mf,Ph.userData.gear.rotation.z=n*.002;let m=Ph.userData.core;(ke=(we=m.userData).y0)!=null||(we.y0=m.position.y),m.position.y+=(m.userData.y0+(((ue=S.coreY)!=null?ue:2.35)-2.35)/.95-m.position.y)*(1-Math.exp(-4*e)),m.scale.setScalar((S.awake===!1?.6:1)*(1+Math.sin(n*.012)*.12)),Tf.position.set(S.x,.06,S.z),Za.visible=!!S.suctionActive&&S.state==="sweep",Za.rotation.z=n*.008}let te=(S==null?void 0:S.hazards)||[];for(let m=0;m<ng.length;m++){let A=ng[m],z=te[m];if(A.visible=!!z,z){A.position.set(z.x,.05,z.z);let F=1-Math.max(0,z.ttl/1.35);A.userData.ring.scale.setScalar(z.r*(.55+F*.45)),A.userData.ring.material.color.set(z.struck?"#a8f6ff":"#ff4da6"),z.struck&&!A.userData.wasStruck&&(St.play("thunder"),Zt=Math.max(Zt,.25)),A.userData.wasStruck=!!z.struck,A.userData.bolt.visible=!!z.struck}else A.userData.wasStruck=!1}let C=S==null?void 0:S.big;if(Ah.visible=!!C,C){let m=C.ttl<.8,A=Ah.userData;Ah.position.set(C.x,As(oe.level,C.x,3,C.z)+.04,C.z);let z=1+Math.sin(n*(m?.06:.012))*.06;A.ring.scale.setScalar(C.r*z),A.fill.scale.setScalar(C.r*(m?1:.6));let F=m?"#ffffff":"#ff4da6";A.ring.material.color.set(F),A.fill.material.opacity=m?.45:.22,A.arrow.position.y=3.2+Math.sin(n*.01)*.25}}let d=_o?1-Math.exp(-18*e):1;for(let L=0;L<2;L++){let k=oe.players[L],ee=Ri[L],xe=Mo[L],ye=Hb[L];if(!k)continue;k.vy>7.5&&!ag[L]&&St.play("jump"),ag[L]=k.vy>7.5,k.grounded&&!vf[L]&&(St.play("land"),_f[L]=.18,lE(k.x,k.y,k.z),rn[L].sqV-=Gt(2.5+Math.abs(rn[L].lastVy)*.45,2.5,7.5)),k.vy>7.5&&!rn[L].wasUp&&(rn[L].sqV+=5.5,rn[L].mouth=1,!vf[L]&&!k.grounded&&rn[L].airJumps++>=0&&rn[L].hadJump&&(rn[L].flip=1),rn[L].hadJump=!0),k.grounded&&(rn[L].airJumps=0,rn[L].hadJump=!1),rn[L].wasUp=k.vy>7.5,rn[L].lastVy=k.vy||0,vf[L]=!!k.grounded,_f[L]=Math.max(0,_f[L]-e);let Ge=k.x-ht[L].x,ze=k.y-ht[L].y,he=k.z-ht[L].z;Ge*Ge+ze*ze+he*he>16?ht[L].set(k.x,k.y,k.z):(ht[L].x+=Ge*d,ht[L].y+=ze*d,ht[L].z+=he*d);let me=-k.facing+Math.PI/2;mo[L]=lg(mo[L],me,d);let le=Math.hypot(k.vx,k.vz),j=rn[L],de=$i[L].userData;j.walk+=((k.grounded?Gt(le/5,0,1):0)-j.walk)*(1-Math.exp(-10*e)),j.phase+=le*e*2.4;let Ue=Math.sin(j.phase),Re=j.walk,Ce=Math.abs(Math.cos(j.phase))*.08*Re;ee.position.set(ht[L].x,ht[L].y+Ce,ht[L].z),ee.rotation.y=mo[L],de.feet&&de.feet.forEach((Te,Ee)=>{let Ae=j.phase+Ee*Math.PI,Xe=Te.userData.base;Te.position.set(Xe.x,Xe.y+Math.max(0,Math.sin(Ae))*.12*Re+(k.grounded?0:.06),Xe.z+Math.cos(Ae)*.17*Re)});let P=Gt((k.powerAnim||0)/.35,0,1),S=oe.phase==="chapterClear"||oe.phase==="victory",V=!k.grounded&&(k.vy||0)<-3.5,te=(k.stun||0)>0;de.arms&&de.arms.forEach((Te,Ee)=>{let Ae=k.grounded?0:Gt((k.vy||0)*.08,-.5,.9),Xe=(Ee?-1:1)*Ue*.7*Re-Ae*.4,$e=Math.max(0,Ae)*1.4;V&&(Xe=Math.sin(n*.03+Ee*Math.PI)*.9,$e=1.6),te&&(Xe=.3,$e=-.5),P>0&&(L===0&&Ee===1&&(Xe=-1.5*Math.sin(P*Math.PI*.5+.6),$e=.3),L===1&&Ee===0&&(Xe=-2.8*Math.sin((1-P)*Math.PI),$e=.8),(L===0&&Ee===0||L===1&&Ee===1)&&(Xe=.5,$e=.4)),S&&(Xe=-2.4+Math.sin(n*.02+Ee*1.3+L)*.4,$e=.6),Te.rotation.x+=(Xe-Te.rotation.x)*(1-Math.exp(-(P>0||V?30:16)*e)),Te.rotation.z=Te.userData.z0*(1+$e)}),L===0&&de.staff&&(de.staff.rotation.x=-P*1.1),j.mouth=Math.max(j.mouth-e*4,P>.5?1:0,V?.7:0,S?.6+Math.sin(n*.02)*.3:0,te?.5:0),de.mouth&&(de.mouth.scale.y=.35+j.mouth*.9),j.squint=te?.35:1,S&&k.grounded&&(ee.position.y+=Math.abs(Math.sin(n*.012+L*1.4))*.35),j.flip>0&&(j.flip=Math.max(0,j.flip-e/.42)),j.tumble>0&&(j.tumble=Math.max(0,j.tumble-e/.7));let C=j.flip>0?-(1-j.flip)*Math.PI*2:0,m=1.1;$i[L].rotation.x=C,$i[L].position.set(0,m*(1-Math.cos(C)),-m*Math.sin(C)),$i[L].rotation.z=j.tumble>0?Math.sin(j.tumble*Math.PI)*Math.PI*2*(L?1:-1):0,de.cloak&&(de.cloak.rotation.x=-.1*Re+Math.sin(j.phase*2)*.03*Re);let A=1;(k.dashAnim||0)>.02?A=.86:k.grounded||(A=1+Gt((k.vy||0)*.022,-.08,.2)),j.sqV+=((A-j.sq)*220-j.sqV*13)*e,j.sq=Gt(j.sq+j.sqV*e,.62,1.4);let z=1/Math.sqrt(j.sq);xe.scale.set(z,j.sq,(k.dashAnim||0)>.02?1.3:z);let F=e>0?Math.atan2(Math.sin(mo[L]-j.lastYaw),Math.cos(mo[L]-j.lastYaw))/e:0;j.lastYaw=mo[L];let G=(k.dashAnim||0)>.02?.3:k.powerAnim>0?Math.sin(k.powerAnim*18)*.35:Gt(le*.03,0,.22);j.leanX+=(G-j.leanX)*(1-Math.exp(-12*e)),j.leanZ+=(Gt(-F*le*.012,-.22,.22)-j.leanZ)*(1-Math.exp(-8*e)),ee.rotation.x=j.leanX;let ce=k.tiny?.35:1;if(hf[L]+=(ce-hf[L])*(1-Math.exp(-12*e)),Mo[L].scale.multiplyScalar(hf[L]),L===0&&(Xa.visible=!!k.kite&&oe.phase!=="victory",Xa.visible)){Xa.rotation.z=Math.sin(n*.003)*.12;let Te=Xa.userData;Te.sail.rotation.x=-1.1+Math.sin(n*.0045)*.06,Te.tail.forEach((Ee,Ae)=>{Ee.rotation.x=Math.sin(n*.009-Ae*.8)*.35+.15,Ee.rotation.z=Math.sin(n*.006-Ae*.6)*.25})}let Z=$i[L].userData,se=k.grounded&&le<.4?Math.sin(n*.004+L*1.7):0;Z.body.scale.set(1+se*.025,1-se*.03,1+se*.025),Z.head.rotation.z=Math.sin(n*.0013+L)*.08,Z.orb&&(Z.orb.material.emissiveIntensity=k.powerAnim>0?6:2.5+Math.sin(n*.006)*.5),Z.crown&&(Z.crown.rotation.z=Math.sin(n*.002)*.06),Z.bell&&(Z.bell.rotation.z=k.powerAnim>0?Math.sin(n*.05)*.6:Math.sin(n*.003)*.1);let Me=As(oe.level,ht[L].x,ht[L].y,ht[L].z);if(ye.visible=Me>-2&&wh.level===0,cf[L].position.set(ht[L].x,Me+.02,ht[L].z),cf[L].visible=Me>-2,cf[L].material.opacity=.5+Math.sin(n*.004+L)*.2,ye.position.set(ht[L].x,Me,ht[L].z),ye.scale.setScalar(Math.max(.42,1-Math.max(0,ht[L].y-Me)*.1)),xh[L].visible=(k.bubble||0)>0,xh[L].visible&&(xh[L].scale.setScalar(1+Math.sin(n*.008)*.04),xh[L].material.uniforms.uA.value=k.bubble<.6?Math.sin(n*.04)>0?1:.3:1),yh[L].visible=(k.stun||0)>0,yh[L].visible?(yh[L].rotation.y=n*.008,yh[L].position.y=2.55+Math.sin(n*.01)*.08,ee.rotation.z=Math.sin(n*.012)*.12):ee.rotation.z=rn[L].leanZ,L===0&&(cr.visible=!!k.lantern,k.lantern)){let Te=oe.level.lanternRadius||4.8;cr.position.set(ht[0].x,Me+.05,ht[0].z),cr.scale.setScalar(Te*(1+Math.sin(n*.005)*.02))}}let c=((q=oe.players[1])==null?void 0:q.tow)&&oe.players[0];if(xo.visible=!!c,c){Zi.set(ht[0].x,ht[0].y+1.5,ht[0].z),Ki.set(ht[1].x,ht[1].y+1.3,ht[1].z),Ji.subVectors(Ki,Zi);let L=Math.max(.1,Ji.length());xo.position.addVectors(Zi,Ki).multiplyScalar(.5),xo.scale.set(1,L,1),xo.quaternion.setFromUnitVectors(bf,Ji.normalize())}if(oe.synergy&&oe.players[0]&&oe.players[1]){ws.visible=!0,Zi.set(ht[0].x,ht[0].y+.55,ht[0].z),Ki.set(ht[1].x,ht[1].y+.55,ht[1].z),Ji.subVectors(Ki,Zi);let L=Math.max(.1,Ji.length());ws.position.addVectors(Zi,Ki).multiplyScalar(.5),ws.scale.set(1,L,1),ws.quaternion.setFromUnitVectors(bf,Ji.normalize()),ws.material.opacity=.38+Math.sin(n*.01)*.16}else ws.visible=!1;let f=oe.nails||[];for(let L=0;L<Sf.length;L++){let k=Sf[L],ee=f[L];k.visible=!!ee,ee&&(k.position.set(ee.x,ee.y,ee.z),k.rotation.y=n*.0025)}let p=oe.beams||[];for(let L=0;L<Q0.length;L++){let k=Q0[L],ee=p[L];if(k.visible=!!ee,ee){Zi.set(ee.x0,ee.y0,ee.z0),Ki.set(ee.x1,ee.y1,ee.z1),Ji.subVectors(Ki,Zi);let xe=Math.max(.1,Ji.length());k.position.addVectors(Zi,Ki).multiplyScalar(.5),k.scale.set(1,xe,1),k.quaternion.setFromUnitVectors(bf,Ji.normalize()),k.material.opacity=Math.min(.95,ee.ttl/.42*.95)}}let y=oe.waves||[];for(let L=0;L<eg.length;L++){let k=eg[L],ee=y[L];k.visible=!!ee,ee&&(k.position.set(ee.x,ee.y,ee.z),k.scale.setScalar(Math.max(.3,ee.r)),k.material.opacity=Math.min(.85,ee.ttl/.42*.85))}let x=oe.trails||[];for(let L=0;L<tg.length;L++){let k=tg[L],ee=x[L];k.visible=!!ee,ee&&(k.position.set(ee.x,ee.y,ee.z),k.scale.setScalar(Math.max(.15,ee.ttl/.24*.95)),k.material.color.set(ee.color||"#ffe875"))}let g=oe.sparks||[];for(let L=0;L<ig.length;L++){let k=ig[L],ee=g[L];if(k.visible=!!ee,ee){let xe=Gt(1-ee.ttl/.6,0,1);k.position.set(ee.x,ee.y,ee.z);for(let ye=0;ye<Lh;ye++){let Ge=k.children[ye],ze=sE[ye];Ge.position.set(ze.x*xe*1.5,ze.y*xe*1.3-xe*xe*.7,ze.z*xe*1.5),Ge.scale.setScalar(1.6*(1-xe)+.2),Ge.rotation.set(xe*6+ye,xe*4,0)}k.userData.mat.color.copy(rE.set(ee.color)).multiplyScalar(2.5)}}for(let L of wf)if(L.visible){if(L.userData.life-=e*2.4,L.userData.life<=0){L.visible=!1;continue}L.position.x+=L.userData.vx*e,L.position.z+=L.userData.vz*e,L.position.y+=e*.5,L.scale.setScalar(1+(1-L.userData.life)*1.6),L.material.opacity=.7*L.userData.life}let E=oe.pings||[];for(let L=0;L<sg.length;L++){let k=sg[L],ee=E[L];k.visible=!!ee,ee&&(k.position.set(ee.x,ee.y+Math.sin(n*.01)*.2,ee.z),k.material.color.set(ee.color))}let T=oe.players[0],_=oe.players[1];if(T&&_){let L=(ht[0].x+ht[1].x)/2,k=Math.max(.8,(ht[0].y+ht[1].y)/2+1),ee=(ht[0].z+ht[1].z)/2,xe=Math.hypot(ht[0].x-ht[1].x,ht[0].z-ht[1].z),ye=Math.max(14,Math.min(25,12+xe*.85))+(oe.chapter===3?4:0),Ge=oe.view||"diorama";if(Ge!==Ts&&(Xb=Ts,Ts=Ge,uf=n,Ha=oe.viewDir||0,Jn.look.copy(Yi),Jn.off.setFromVector3(Mh.subVectors(Wa,Yi)),Jn.fov=fo,Th?(Jb(),St.play("whoosh")):uf=-1e9),((de,Ue,Re)=>{if(de==="chase"){let Ce=Math.cos(Ha),P=Math.sin(Ha),S=Math.min(0,...[0,1].map(te=>(ht[te].x-L)*Ce+(ht[te].z-ee)*P)),V=Math.max(12,Math.min(16,11+xe*.5))-S;Ue.set(L-Ce*V-P*2.4,k+7.2,ee-P*V+Ce*2.4+1.5),Re.set(L+Ce*7,k-1.2,ee+P*7);return}if(de==="orbit"){let Ce=Math.sin(n*22e-5)*.44;Re.set(L+.6,k+.3,ee-.8);let P=ye*.12,S=ye*.92+.8;Ue.set(Re.x+P*Math.cos(Ce)+S*Math.sin(Ce),k+ye*.45,Re.z-P*Math.sin(Ce)+S*Math.cos(Ce));return}if(de==="top"){let Ce=Math.max(20,Math.min(30,18+xe*.5));Ue.set(L,k+Ce,ee+Ce*.22),Re.set(L,k,ee-.4);return}if(de==="tiny"){let Ce=Math.max(8,Math.min(15,6.5+xe*.7));Ue.set(L+.8,k+Ce*.38,ee+Ce),Re.set(L+.4,k+.4,ee-.4);return}if(de==="side"){let Ce=Math.cos(Ha),P=Math.sin(Ha),S=-P,V=Ce,te=Math.max(10,Math.min(16,9+xe*.6)),C=3;Ue.set(L+Ce*C+S*te,k+5,ee+P*C+V*te),Re.set(L+Ce*C,k+.4,ee+P*C)}else Ue.set(L+ye*.12,k+ye*.45,ee+ye*.92),Re.set(L+.6,k+.3,ee-.8)})(Ts,or,ar),Ts!=="side"&&Ts!=="chase"){let de=((T.vx||0)+(_.vx||0))/2,Ue=((T.vz||0)+(_.vz||0))/2,Re=Ts==="top"?.25:.32;ff.set(Gt(de*Re,-2.2,2.2),0,Gt(Ue*Re,-1.6,1.6))}else ff.set(0,0,0);df.lerp(ff,1-Math.exp(-2.2*e)),or.add(df),ar.add(df);let he=qb[Ts]||40,me=Math.tan(_s.degToRad(20))/Math.tan(_s.degToRad(he/2));Mh.subVectors(or,ar).multiplyScalar(me),or.copy(ar).add(Mh),Th||(_h.copy(or),Ga.copy(ar),Wa.copy(or),Yi.copy(ar),fo=he,Th=!0),j0(_h,Zb,or,3.8,e),j0(Ga,Kb,ar,3.8,e);let le=Gt((n-uf)/(Yb*1e3),0,1),j=le<.5?4*le*le*le:1-Math.pow(-2*le+2,3)/2;if(j<1){Eh.setFromVector3(Mh.subVectors(_h,Ga)),Yi.lerpVectors(Jn.look,Ga,j);let de=Eh.theta-Jn.off.theta;de=Math.atan2(Math.sin(de),Math.cos(de)),bh.theta=Jn.off.theta+de*j,bh.phi=Jn.off.phi+(Eh.phi-Jn.off.phi)*j,bh.radius=(Jn.off.radius+(Eh.radius-Jn.off.radius)*j)*(1+.16*Math.sin(Math.PI*j)),Wa.setFromSpherical(bh).add(Yi),fo=Jn.fov+(he-Jn.fov)*j+3*Math.sin(Math.PI*j)}else Wa.copy(_h),Yi.copy(Ga),fo=he;if(Math.abs(Gn.fov-fo)>.01&&(Gn.fov=fo,Gn.updateProjectionMatrix()),Gn.position.copy(Wa),Zt>0){Zt=Math.max(0,Zt-e);let de=Zt*Zt*1.6;Gn.position.x+=Math.sin(n*.09)*de,Gn.position.y+=Math.sin(n*.11+1)*de}Gn.lookAt(Yi),Ih.follow(Yi.x,Yi.z)}if(Va===2)Va=1;else if(wh.render(e,n),Va===1){Va=0;let L=_t("dip");L&&(L.classList.remove("hold"),L.offsetWidth,L.classList.add("on"))}requestAnimationFrame(If)}requestAnimationFrame(If);})();
