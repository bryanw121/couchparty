(()=>{var Gf=0,Zh=1,Vf=2;var Ss=1,Wf=2,Mr=3,Yn=0,nn=1,qt=2,Fn=0,hs=1,On=2,Kh=3,Jh=4,Xf=5;var Hi=100,qf=101,Yf=102,Zf=103,Kf=104,Jf=200,$f=201,jf=202,Qf=203,tl=204,nl=205,ep=206,tp=207,np=208,ip=209,sp=210,rp=211,op=212,ap=213,lp=214,il=0,sl=1,rl=2,us=3,ol=4,al=5,ll=6,cl=7,Ul=0,cp=1,hp=2,Zn=0,Yo=1,Zo=2,Ko=3,Ts=4,Jo=5,$o=6,jo=7,Ph="attached",up="detached",$h=300,Ki=301,ws=302,zl=303,Fl=304,Qo=306,Gi=1e3,Un=1001,ir=1002,Ft=1003,Ol=1004;var As=1005;var Xt=1006,br=1007;var Kn=1008;var vn=1009,jh=1010,Qh=1011,Er=1012,Bl=1013,Jn=1014,In=1015,hn=1016,kl=1017,Hl=1018,Sr=1020,eu=35902,tu=35899,nu=1021,iu=1022,Pn=1023,ri=1026,Ji=1027,Gl=1028,Vl=1029,$i=1030,Wl=1031;var Xl=1033,ea=33776,ta=33777,na=33778,ia=33779,ql=35840,Yl=35841,Zl=35842,Kl=35843,Jl=36196,$l=37492,jl=37496,Ql=37488,ec=37489,sa=37490,tc=37491,nc=37808,ic=37809,sc=37810,rc=37811,oc=37812,ac=37813,lc=37814,cc=37815,hc=37816,uc=37817,dc=37818,fc=37819,pc=37820,mc=37821,gc=36492,xc=36494,yc=36495,_c=36283,vc=36284,ra=36285,Mc=36286;var ds=2300,fs=2301,el=2302,Lh=2303,Dh=2400,Nh=2401,Uh=2402,dp=2500;var su=0,oa=1,Tr=2,fp=3200;var wr=0,pp=1,Ii="",Ht="srgb",mn="srgb-linear",lo="linear",vt="srgb";var as=7680;var zh=519,mp=512,gp=513,xp=514,bc=515,yp=516,_p=517,Ec=518,vp=519,hl=35044;var ru="300 es",qn=2e3,sr=2001;function L0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function D0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function rr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Mp(){let i=rr("canvas");return i.style.display="block",i}var $d={},or=null;function co(...i){let e="THREE."+i.shift();or?or("log",e,...i):console.log(e,...i)}function bp(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function He(...i){i=bp(i);let e="THREE."+i.shift();if(or)or("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function $e(...i){i=bp(i);let e="THREE."+i.shift();if(or)or("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function cs(...i){let e=i.join(" ");e in $d||($d[e]=!0,He(...i))}function Ep(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Sp={[il]:sl,[rl]:ll,[ol]:cl,[us]:al,[sl]:il,[ll]:rl,[cl]:ol,[al]:us},oi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],jd=1234567,so=Math.PI/180,ps=180/Math.PI;function zn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]+"-"+an[e&255]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[t&63|128]+an[t>>8&255]+"-"+an[t>>16&255]+an[t>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function lt(i,e,t){return Math.max(e,Math.min(t,i))}function ou(i,e){return(i%e+e)%e}function N0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function U0(i,e,t){return i!==e?(t-i)/(e-i):0}function ro(i,e,t){return(1-t)*i+t*e}function z0(i,e,t,n){return ro(i,e,1-Math.exp(-t*n))}function F0(i,e=1){return e-Math.abs(ou(i,e*2)-e)}function O0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function B0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function k0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function H0(i,e){return i+Math.random()*(e-i)}function G0(i){return i*(.5-Math.random())}function V0(i){i!==void 0&&(jd=i);let e=jd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function W0(i){return i*so}function X0(i){return i*ps}function q0(i){return(i&i-1)===0&&i!==0}function Y0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Z0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function K0(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),h=r((e+n)/2),u=o((e+n)/2),d=r((e-n)/2),c=o((e-n)/2),f=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*d,l*c,a*h);break;case"YZY":i.set(l*c,a*u,l*d,a*h);break;case"ZXZ":i.set(l*d,l*c,a*u,a*h);break;case"XZX":i.set(a*u,l*p,l*f,a*h);break;case"YXY":i.set(l*f,a*u,l*p,a*h);break;case"ZYZ":i.set(l*p,l*f,a*u,a*h);break;default:He("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Xn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Et(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var aa={DEG2RAD:so,RAD2DEG:ps,generateUUID:zn,clamp:lt,euclideanModulo:ou,mapLinear:N0,inverseLerp:U0,lerp:ro,damp:z0,pingpong:F0,smoothstep:O0,smootherstep:B0,randInt:k0,randFloat:H0,randFloatSpread:G0,seededRandom:V0,degToRad:W0,radToDeg:X0,isPowerOfTwo:q0,ceilPowerOfTwo:Y0,floorPowerOfTwo:Z0,setQuaternionFromProperEuler:K0,normalize:Et,denormalize:Xn},du=class du{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};du.prototype.isVector2=!0;var de=du,wn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],h=n[s+1],u=n[s+2],d=n[s+3],c=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(d!==x||l!==c||h!==f||u!==p){let m=l*c+h*f+u*p+d*x;m<0&&(c=-c,f=-f,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let E=Math.acos(m),S=Math.sin(E);g=Math.sin(g*E)/S,a=Math.sin(a*E)/S,l=l*g+c*a,h=h*g+f*a,u=u*g+p*a,d=d*g+x*a}else{l=l*g+c*a,h=h*g+f*a,u=u*g+p*a,d=d*g+x*a;let E=1/Math.sqrt(l*l+h*h+u*u+d*d);l*=E,h*=E,u*=E,d*=E}}e[t]=l,e[t+1]=h,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o],c=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+u*d+l*f-h*c,e[t+1]=l*p+u*c+h*d-a*f,e[t+2]=h*p+u*f+a*c-l*d,e[t+3]=u*p-a*d-l*c-h*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,h=a(n/2),u=a(s/2),d=a(r/2),c=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=c*u*d+h*f*p,this._y=h*f*d-c*u*p,this._z=h*u*p+c*f*d,this._w=h*u*d-c*f*p;break;case"YXZ":this._x=c*u*d+h*f*p,this._y=h*f*d-c*u*p,this._z=h*u*p-c*f*d,this._w=h*u*d+c*f*p;break;case"ZXY":this._x=c*u*d-h*f*p,this._y=h*f*d+c*u*p,this._z=h*u*p+c*f*d,this._w=h*u*d-c*f*p;break;case"ZYX":this._x=c*u*d-h*f*p,this._y=h*f*d+c*u*p,this._z=h*u*p-c*f*d,this._w=h*u*d+c*f*p;break;case"YZX":this._x=c*u*d+h*f*p,this._y=h*f*d+c*u*p,this._z=h*u*p-c*f*d,this._w=h*u*d-c*f*p;break;case"XZY":this._x=c*u*d-h*f*p,this._y=h*f*d-c*u*p,this._z=h*u*p+c*f*d,this._w=h*u*d+c*f*p;break;default:He("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],h=t[2],u=t[6],d=t[10],c=n+a+d;if(c>0){let f=.5/Math.sqrt(c+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-h)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+h)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-h)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+h)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,h=t._z,u=t._w;return this._x=n*u+o*a+s*h-r*l,this._y=s*u+o*l+r*a-n*h,this._z=r*u+o*h+n*l-s*a,this._w=o*u-n*a-s*l-r*h,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let h=Math.acos(a),u=Math.sin(h);l=Math.sin(l*h)/u,t=Math.sin(t*h)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},fu=class fu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Qd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Qd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,h=2*(o*s-a*n),u=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+l*h+o*d-a*u,this.y=n+l*u+a*h-r*d,this.z=s+l*d+r*u-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return th.copy(this).projectOnVector(e),this.sub(th)}reflect(e){return this.sub(th.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};fu.prototype.isVector3=!0;var D=fu,th=new D,Qd=new wn,pu=class pu{constructor(e,t,n,s,r,o,a,l,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,h)}set(e,t,n,s,r,o,a,l,h){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],h=n[1],u=n[4],d=n[7],c=n[2],f=n[5],p=n[8],x=s[0],m=s[3],g=s[6],E=s[1],S=s[4],_=s[7],A=s[2],b=s[5],M=s[8];return r[0]=o*x+a*E+l*A,r[3]=o*m+a*S+l*b,r[6]=o*g+a*_+l*M,r[1]=h*x+u*E+d*A,r[4]=h*m+u*S+d*b,r[7]=h*g+u*_+d*M,r[2]=c*x+f*E+p*A,r[5]=c*m+f*S+p*b,r[8]=c*g+f*_+p*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],h=e[7],u=e[8];return t*o*u-t*a*h-n*r*u+n*a*l+s*r*h-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],h=e[7],u=e[8],d=u*o-a*h,c=a*l-u*r,f=h*r-o*l,p=t*d+n*c+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=d*x,e[1]=(s*h-u*n)*x,e[2]=(a*n-s*o)*x,e[3]=c*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(n*l-h*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*o+h*a)+o+e,-s*h,s*l,-s*(-h*o+l*a)+a+t,0,0,1),this}scale(e,t){return cs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(nh.makeScale(e,t)),this}rotate(e){return cs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(nh.makeRotation(-e)),this}translate(e,t){return cs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(nh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};pu.prototype.isMatrix3=!0;var tt=pu,nh=new tt,ef=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tf=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function J0(){let i={enabled:!0,workingColorSpace:mn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===vt&&(s.r=Ei(s.r),s.g=Ei(s.g),s.b=Ei(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===vt&&(s.r=nr(s.r),s.g=nr(s.g),s.b=nr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ii?lo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return cs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return cs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[mn]:{primaries:e,whitePoint:n,transfer:lo,toXYZ:ef,fromXYZ:tf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ht},outputColorSpaceConfig:{drawingBufferColorSpace:Ht}},[Ht]:{primaries:e,whitePoint:n,transfer:vt,toXYZ:ef,fromXYZ:tf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ht}}}),i}var at=J0();function Ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function nr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Os,ul=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Os===void 0&&(Os=rr("canvas")),Os.width=e.width,Os.height=e.height;let s=Os.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Os}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=rr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ei(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ei(t[n]/255)*255):t[n]=Ei(t[n]);return{data:t,width:e.width,height:e.height}}else return He("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},$0=0,ar=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=zn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ih(s[o].image)):r.push(ih(s[o]))}else r=ih(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ih(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?ul.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(He("Texture: Unable to serialize Texture."),{})}var j0=0,sh=new D,$t=class i extends oi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Un,s=Un,r=Xt,o=Kn,a=Pn,l=vn,h=i.DEFAULT_ANISOTROPY,u=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:j0++}),this.uuid=zn(),this.name="",this.source=new ar(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(sh).x}get height(){return this.source.getSize(sh).y}get depth(){return this.source.getSize(sh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){He(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){He(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$h)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Gi:e.x=e.x-Math.floor(e.x);break;case Un:e.x=e.x<0?0:1;break;case ir:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Gi:e.y=e.y-Math.floor(e.y);break;case Un:e.y=e.y<0?0:1;break;case ir:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};$t.DEFAULT_IMAGE=null;$t.DEFAULT_MAPPING=$h;$t.DEFAULT_ANISOTROPY=1;var mu=class mu{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,h=l[0],u=l[4],d=l[8],c=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(u-c)<.01&&Math.abs(d-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+c)<.1&&Math.abs(d+x)<.1&&Math.abs(p+m)<.1&&Math.abs(h+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(h+1)/2,_=(f+1)/2,A=(g+1)/2,b=(u+c)/4,M=(d+x)/4,y=(p+m)/4;return S>_&&S>A?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=b/n,r=M/n):_>A?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=b/s,r=y/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=M/r,s=y/r),this.set(n,s,r,t),this}let E=Math.sqrt((m-p)*(m-p)+(d-x)*(d-x)+(c-u)*(c-u));return Math.abs(E)<.001&&(E=1),this.x=(m-p)/E,this.y=(d-x)/E,this.z=(c-u)/E,this.w=Math.acos((h+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};mu.prototype.isVector4=!0;var Mt=mu,dl=class extends oi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:n.depth},r=new $t(s),o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Xt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ar(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},jt=class extends dl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ho=class extends $t{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var fl=class extends $t{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Nl=class Nl{constructor(e,t,n,s,r,o,a,l,h,u,d,c,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,h,u,d,c,f,p,x,m)}set(e,t,n,s,r,o,a,l,h,u,d,c,f,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=h,g[6]=u,g[10]=d,g[14]=c,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Nl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Bs.setFromMatrixColumn(e,0).length(),r=1/Bs.setFromMatrixColumn(e,1).length(),o=1/Bs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),h=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let c=o*u,f=o*d,p=a*u,x=a*d;t[0]=l*u,t[4]=-l*d,t[8]=h,t[1]=f+p*h,t[5]=c-x*h,t[9]=-a*l,t[2]=x-c*h,t[6]=p+f*h,t[10]=o*l}else if(e.order==="YXZ"){let c=l*u,f=l*d,p=h*u,x=h*d;t[0]=c+x*a,t[4]=p*a-f,t[8]=o*h,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=f*a-p,t[6]=x+c*a,t[10]=o*l}else if(e.order==="ZXY"){let c=l*u,f=l*d,p=h*u,x=h*d;t[0]=c-x*a,t[4]=-o*d,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*u,t[9]=x-c*a,t[2]=-o*h,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let c=o*u,f=o*d,p=a*u,x=a*d;t[0]=l*u,t[4]=p*h-f,t[8]=c*h+x,t[1]=l*d,t[5]=x*h+c,t[9]=f*h-p,t[2]=-h,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let c=o*l,f=o*h,p=a*l,x=a*h;t[0]=l*u,t[4]=x-c*d,t[8]=p*d+f,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-h*u,t[6]=f*d+p,t[10]=c-x*d}else if(e.order==="XZY"){let c=o*l,f=o*h,p=a*l,x=a*h;t[0]=l*u,t[4]=-d,t[8]=h*u,t[1]=c*d+x,t[5]=o*u,t[9]=f*d-p,t[2]=p*d-f,t[6]=a*u,t[10]=x*d+c}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Q0,e,eg)}lookAt(e,t,n){let s=this.elements;return Sn.subVectors(e,t),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Ui.crossVectors(n,Sn),Ui.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Ui.crossVectors(n,Sn)),Ui.normalize(),Ea.crossVectors(Sn,Ui),s[0]=Ui.x,s[4]=Ea.x,s[8]=Sn.x,s[1]=Ui.y,s[5]=Ea.y,s[9]=Sn.y,s[2]=Ui.z,s[6]=Ea.z,s[10]=Sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],h=n[12],u=n[1],d=n[5],c=n[9],f=n[13],p=n[2],x=n[6],m=n[10],g=n[14],E=n[3],S=n[7],_=n[11],A=n[15],b=s[0],M=s[4],y=s[8],T=s[12],R=s[1],P=s[5],N=s[9],Y=s[13],te=s[2],V=s[6],j=s[10],C=s[14],z=s[3],G=s[7],re=s[11],ae=s[15];return r[0]=o*b+a*R+l*te+h*z,r[4]=o*M+a*P+l*V+h*G,r[8]=o*y+a*N+l*j+h*re,r[12]=o*T+a*Y+l*C+h*ae,r[1]=u*b+d*R+c*te+f*z,r[5]=u*M+d*P+c*V+f*G,r[9]=u*y+d*N+c*j+f*re,r[13]=u*T+d*Y+c*C+f*ae,r[2]=p*b+x*R+m*te+g*z,r[6]=p*M+x*P+m*V+g*G,r[10]=p*y+x*N+m*j+g*re,r[14]=p*T+x*Y+m*C+g*ae,r[3]=E*b+S*R+_*te+A*z,r[7]=E*M+S*P+_*V+A*G,r[11]=E*y+S*N+_*j+A*re,r[15]=E*T+S*Y+_*C+A*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],h=e[13],u=e[2],d=e[6],c=e[10],f=e[14],p=e[3],x=e[7],m=e[11],g=e[15],E=l*f-h*c,S=a*f-h*d,_=a*c-l*d,A=o*f-h*u,b=o*c-l*u,M=o*d-a*u;return t*(x*E-m*S+g*_)-n*(p*E-m*A+g*b)+s*(p*S-x*A+g*M)-r*(p*_-x*b+m*M)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],h=e[6],u=e[10];return t*(o*u-a*h)-n*(r*u-a*l)+s*(r*h-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],h=e[7],u=e[8],d=e[9],c=e[10],f=e[11],p=e[12],x=e[13],m=e[14],g=e[15],E=t*a-n*o,S=t*l-s*o,_=t*h-r*o,A=n*l-s*a,b=n*h-r*a,M=s*h-r*l,y=u*x-d*p,T=u*m-c*p,R=u*g-f*p,P=d*m-c*x,N=d*g-f*x,Y=c*g-f*m,te=E*Y-S*N+_*P+A*R-b*T+M*y;if(te===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/te;return e[0]=(a*Y-l*N+h*P)*V,e[1]=(s*N-n*Y-r*P)*V,e[2]=(x*M-m*b+g*A)*V,e[3]=(c*b-d*M-f*A)*V,e[4]=(l*R-o*Y-h*T)*V,e[5]=(t*Y-s*R+r*T)*V,e[6]=(m*_-p*M-g*S)*V,e[7]=(u*M-c*_+f*S)*V,e[8]=(o*N-a*R+h*y)*V,e[9]=(n*R-t*N-r*y)*V,e[10]=(p*b-x*_+g*E)*V,e[11]=(d*_-u*b-f*E)*V,e[12]=(a*T-o*P-l*y)*V,e[13]=(t*P-n*T+s*y)*V,e[14]=(x*S-p*A-m*E)*V,e[15]=(u*A-d*S+c*E)*V,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,h=r*o,u=r*a;return this.set(h*o+n,h*a-s*l,h*l+s*a,0,h*a+s*l,u*a+n,u*l-s*o,0,h*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,h=r+r,u=o+o,d=a+a,c=r*h,f=r*u,p=r*d,x=o*u,m=o*d,g=a*d,E=l*h,S=l*u,_=l*d,A=n.x,b=n.y,M=n.z;return s[0]=(1-(x+g))*A,s[1]=(f+_)*A,s[2]=(p-S)*A,s[3]=0,s[4]=(f-_)*b,s[5]=(1-(c+g))*b,s[6]=(m+E)*b,s[7]=0,s[8]=(p+S)*M,s[9]=(m-E)*M,s[10]=(1-(c+x))*M,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Bs.set(s[0],s[1],s[2]).length(),a=Bs.set(s[4],s[5],s[6]).length(),l=Bs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Gn.copy(this);let h=1/o,u=1/a,d=1/l;return Gn.elements[0]*=h,Gn.elements[1]*=h,Gn.elements[2]*=h,Gn.elements[4]*=u,Gn.elements[5]*=u,Gn.elements[6]*=u,Gn.elements[8]*=d,Gn.elements[9]*=d,Gn.elements[10]*=d,t.setFromRotationMatrix(Gn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=qn,l=!1){let h=this.elements,u=2*r/(t-e),d=2*r/(n-s),c=(t+e)/(t-e),f=(n+s)/(n-s),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===qn)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===sr)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return h[0]=u,h[4]=0,h[8]=c,h[12]=0,h[1]=0,h[5]=d,h[9]=f,h[13]=0,h[2]=0,h[6]=0,h[10]=p,h[14]=x,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=qn,l=!1){let h=this.elements,u=2/(t-e),d=2/(n-s),c=-(t+e)/(t-e),f=-(n+s)/(n-s),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===qn)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===sr)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return h[0]=u,h[4]=0,h[8]=0,h[12]=c,h[1]=0,h[5]=d,h[9]=0,h[13]=f,h[2]=0,h[6]=0,h[10]=p,h[14]=x,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Nl.prototype.isMatrix4=!0;var nt=Nl,Bs=new D,Gn=new nt,Q0=new D(0,0,0),eg=new D(1,1,1),Ui=new D,Ea=new D,Sn=new D,nf=new nt,sf=new wn,ai=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],h=s[5],u=s[9],d=s[2],c=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(c,h),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(lt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-lt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(c,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(c,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:He("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return nf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(nf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return sf.setFromEuler(this),this.setFromQuaternion(sf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ai.DEFAULT_ORDER="XYZ";var uo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},tg=0,rf=new D,ks=new wn,gi=new nt,Sa=new D,qr=new D,ng=new D,ig=new wn,of=new D(1,0,0),af=new D(0,1,0),lf=new D(0,0,1),cf={type:"added"},sg={type:"removed"},Hs={type:"childadded",child:null},rh={type:"childremoved",child:null},Nt=class i extends oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tg++}),this.uuid=zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new ai,n=new wn,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new nt},normalMatrix:{value:new tt}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new uo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ks.setFromAxisAngle(e,t),this.quaternion.multiply(ks),this}rotateOnWorldAxis(e,t){return ks.setFromAxisAngle(e,t),this.quaternion.premultiply(ks),this}rotateX(e){return this.rotateOnAxis(of,e)}rotateY(e){return this.rotateOnAxis(af,e)}rotateZ(e){return this.rotateOnAxis(lf,e)}translateOnAxis(e,t){return rf.copy(e).applyQuaternion(this.quaternion),this.position.add(rf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(of,e)}translateY(e){return this.translateOnAxis(af,e)}translateZ(e){return this.translateOnAxis(lf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Sa.copy(e):Sa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(qr,Sa,this.up):gi.lookAt(Sa,qr,this.up),this.quaternion.setFromRotationMatrix(gi),s&&(gi.extractRotation(s.matrixWorld),ks.setFromRotationMatrix(gi),this.quaternion.premultiply(ks.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?($e("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(cf),Hs.child=e,this.dispatchEvent(Hs),Hs.child=null):$e("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sg),rh.child=e,this.dispatchEvent(rh),rh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(cf),Hs.child=e,this.dispatchEvent(Hs),Hs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,e,ng),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,ig,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,u=l.length;h<u;h++){let d=l[h];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),h=o(e.textures),u=o(e.images),d=o(e.shapes),c=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),c.length>0&&(n.skeletons=c),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let h in a){let u=a[h];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Nt.DEFAULT_UP=new D(0,1,0);Nt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fe=class extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}},rg={type:"move"},lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),g=this._getHandJoint(h,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],c=u.position.distanceTo(d.position),f=.02,p=.005;h.inputState.pinching&&c>f+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&c<=f-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(rg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Fe;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Tp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},Ta={h:0,s:0,l:0};function oh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ae=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=at.workingColorSpace){if(e=ou(e,1),t=lt(t,0,1),n=lt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=oh(o,r,e+1/3),this.g=oh(o,r,e),this.b=oh(o,r,e-1/3)}return at.colorSpaceToWorking(this,s),this}setStyle(e,t=Ht){function n(r){r!==void 0&&parseFloat(r)<1&&He("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:He("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);He("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ht){let n=Tp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):He("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ei(e.r),this.g=Ei(e.g),this.b=Ei(e.b),this}copyLinearToSRGB(e){return this.r=nr(e.r),this.g=nr(e.g),this.b=nr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ht){return at.workingToColorSpace(ln.copy(this),e),Math.round(lt(ln.r*255,0,255))*65536+Math.round(lt(ln.g*255,0,255))*256+Math.round(lt(ln.b*255,0,255))}getHexString(e=Ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(ln.copy(this),t);let n=ln.r,s=ln.g,r=ln.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,h,u=(a+o)/2;if(a===o)l=0,h=0;else{let d=o-a;switch(h=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=h,e.l=u,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=Ht){at.workingToColorSpace(ln.copy(this),e);let t=ln.r,n=ln.g,s=ln.b;return e!==Ht?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(zi),this.setHSL(zi.h+e,zi.s+t,zi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(zi),e.getHSL(Ta);let n=ro(zi.h,Ta.h,t),s=ro(zi.s,Ta.s,t),r=ro(zi.l,Ta.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new Ae;Ae.NAMES=Tp;var fo=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ae(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},po=class extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ai,this.environmentIntensity=1,this.environmentRotation=new ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Vn=new D,xi=new D,ah=new D,yi=new D,Gs=new D,Vs=new D,hf=new D,lh=new D,ch=new D,hh=new D,uh=new Mt,dh=new Mt,fh=new Mt,bi=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Vn.subVectors(e,t),s.cross(Vn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Vn.subVectors(s,t),xi.subVectors(n,t),ah.subVectors(e,t);let o=Vn.dot(Vn),a=Vn.dot(xi),l=Vn.dot(ah),h=xi.dot(xi),u=xi.dot(ah),d=o*h-a*a;if(d===0)return r.set(0,0,0),null;let c=1/d,f=(h*l-a*u)*c,p=(o*u-a*l)*c;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,yi.x),l.addScaledVector(o,yi.y),l.addScaledVector(a,yi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return uh.setScalar(0),dh.setScalar(0),fh.setScalar(0),uh.fromBufferAttribute(e,t),dh.fromBufferAttribute(e,n),fh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(uh,r.x),o.addScaledVector(dh,r.y),o.addScaledVector(fh,r.z),o}static isFrontFacing(e,t,n,s){return Vn.subVectors(n,t),xi.subVectors(e,t),Vn.cross(xi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),Vn.cross(xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Gs.subVectors(s,n),Vs.subVectors(r,n),lh.subVectors(e,n);let l=Gs.dot(lh),h=Vs.dot(lh);if(l<=0&&h<=0)return t.copy(n);ch.subVectors(e,s);let u=Gs.dot(ch),d=Vs.dot(ch);if(u>=0&&d<=u)return t.copy(s);let c=l*d-u*h;if(c<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(Gs,o);hh.subVectors(e,r);let f=Gs.dot(hh),p=Vs.dot(hh);if(p>=0&&f<=p)return t.copy(r);let x=f*h-l*p;if(x<=0&&h>=0&&p<=0)return a=h/(h-p),t.copy(n).addScaledVector(Vs,a);let m=u*p-f*d;if(m<=0&&d-u>=0&&f-p>=0)return hf.subVectors(r,s),a=(d-u)/(d-u+(f-p)),t.copy(s).addScaledVector(hf,a);let g=1/(m+x+c);return o=x*g,a=c*g,t.copy(n).addScaledVector(Gs,o).addScaledVector(Vs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},An=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Wn):Wn.fromBufferAttribute(r,o),Wn.applyMatrix4(e.matrixWorld),this.expandByPoint(Wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wa.copy(n.boundingBox)),wa.applyMatrix4(e.matrixWorld),this.union(wa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Wn),Wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Yr),Aa.subVectors(this.max,Yr),Ws.subVectors(e.a,Yr),Xs.subVectors(e.b,Yr),qs.subVectors(e.c,Yr),Fi.subVectors(Xs,Ws),Oi.subVectors(qs,Xs),is.subVectors(Ws,qs);let t=[0,-Fi.z,Fi.y,0,-Oi.z,Oi.y,0,-is.z,is.y,Fi.z,0,-Fi.x,Oi.z,0,-Oi.x,is.z,0,-is.x,-Fi.y,Fi.x,0,-Oi.y,Oi.x,0,-is.y,is.x,0];return!ph(t,Ws,Xs,qs,Aa)||(t=[1,0,0,0,1,0,0,0,1],!ph(t,Ws,Xs,qs,Aa))?!1:(Ra.crossVectors(Fi,Oi),t=[Ra.x,Ra.y,Ra.z],ph(t,Ws,Xs,qs,Aa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},_i=[new D,new D,new D,new D,new D,new D,new D,new D],Wn=new D,wa=new An,Ws=new D,Xs=new D,qs=new D,Fi=new D,Oi=new D,is=new D,Yr=new D,Aa=new D,Ra=new D,ss=new D;function ph(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ss.fromArray(i,r);let a=s.x*Math.abs(ss.x)+s.y*Math.abs(ss.y)+s.z*Math.abs(ss.z),l=e.dot(ss),h=t.dot(ss),u=n.dot(ss);if(Math.max(-Math.max(l,h,u),Math.min(l,h,u))>a)return!1}return!0}var Zt=new D,Ca=new de,og=0,Ut=class extends oi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:og++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=hl,this.updateRanges=[],this.gpuType=In,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ca.fromBufferAttribute(this,t),Ca.applyMatrix3(e),this.setXY(t,Ca.x,Ca.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Xn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Et(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Xn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Xn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Xn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Xn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),s=Et(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),s=Et(s,this.array),r=Et(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==hl&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}};var mo=class extends Ut{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var go=class extends Ut{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var it=class extends Ut{constructor(e,t,n){super(new Float32Array(e),t,n)}},ag=new An,Zr=new D,mh=new D,xn=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ag.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Zr.subVectors(e,this.center);let t=Zr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Zr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(mh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Zr.copy(e.center).add(mh)),this.expandByPoint(Zr.copy(e.center).sub(mh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},lg=0,Nn=new nt,gh=new Nt,Ys=new D,Tn=new An,Kr=new An,tn=new D,wt=class i extends oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(L0(e)?go:mo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Nn.makeRotationFromQuaternion(e),this.applyMatrix4(Nn),this}rotateX(e){return Nn.makeRotationX(e),this.applyMatrix4(Nn),this}rotateY(e){return Nn.makeRotationY(e),this.applyMatrix4(Nn),this}rotateZ(e){return Nn.makeRotationZ(e),this.applyMatrix4(Nn),this}translate(e,t,n){return Nn.makeTranslation(e,t,n),this.applyMatrix4(Nn),this}scale(e,t,n){return Nn.makeScale(e,t,n),this.applyMatrix4(Nn),this}lookAt(e){return gh.lookAt(e),gh.updateMatrix(),this.applyMatrix4(gh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new it(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&He("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new An);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Kr.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(Tn.min,Kr.min),Tn.expandByPoint(tn),tn.addVectors(Tn.max,Kr.max),Tn.expandByPoint(tn)):(Tn.expandByPoint(Kr.min),Tn.expandByPoint(Kr.max))}Tn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)tn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(tn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let h=0,u=a.count;h<u;h++)tn.fromBufferAttribute(a,h),l&&(Ys.fromBufferAttribute(e,h),tn.add(Ys)),s=Math.max(s,n.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){$e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ut(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[];for(let y=0;y<n.count;y++)a[y]=new D,l[y]=new D;let h=new D,u=new D,d=new D,c=new de,f=new de,p=new de,x=new D,m=new D;function g(y,T,R){h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,T),d.fromBufferAttribute(n,R),c.fromBufferAttribute(r,y),f.fromBufferAttribute(r,T),p.fromBufferAttribute(r,R),u.sub(h),d.sub(h),f.sub(c),p.sub(c);let P=1/(f.x*p.y-p.x*f.y);isFinite(P)&&(x.copy(u).multiplyScalar(p.y).addScaledVector(d,-f.y).multiplyScalar(P),m.copy(d).multiplyScalar(f.x).addScaledVector(u,-p.x).multiplyScalar(P),a[y].add(x),a[T].add(x),a[R].add(x),l[y].add(m),l[T].add(m),l[R].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let y=0,T=E.length;y<T;++y){let R=E[y],P=R.start,N=R.count;for(let Y=P,te=P+N;Y<te;Y+=3)g(e.getX(Y+0),e.getX(Y+1),e.getX(Y+2))}let S=new D,_=new D,A=new D,b=new D;function M(y){A.fromBufferAttribute(s,y),b.copy(A);let T=a[y];S.copy(T),S.sub(A.multiplyScalar(A.dot(T))).normalize(),_.crossVectors(b,T);let P=_.dot(l[y])<0?-1:1;o.setXYZW(y,S.x,S.y,S.z,P)}for(let y=0,T=E.length;y<T;++y){let R=E[y],P=R.start,N=R.count;for(let Y=P,te=P+N;Y<te;Y+=3)M(e.getX(Y+0)),M(e.getX(Y+1)),M(e.getX(Y+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ut(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let c=0,f=n.count;c<f;c++)n.setXYZ(c,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,h=new D,u=new D,d=new D;if(e)for(let c=0,f=e.count;c<f;c+=3){let p=e.getX(c+0),x=e.getX(c+1),m=e.getX(c+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),h.fromBufferAttribute(n,m),a.add(u),l.add(u),h.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,h.x,h.y,h.z)}else for(let c=0,f=t.count;c<f;c+=3)s.fromBufferAttribute(t,c+0),r.fromBufferAttribute(t,c+1),o.fromBufferAttribute(t,c+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),n.setXYZ(c+0,u.x,u.y,u.z),n.setXYZ(c+1,u.x,u.y,u.z),n.setXYZ(c+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)tn.fromBufferAttribute(e,t),tn.normalize(),e.setXYZ(t,tn.x,tn.y,tn.z)}toNonIndexed(){function e(a,l){let h=a.array,u=a.itemSize,d=a.normalized,c=new h.constructor(l.length*u),f=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*u;for(let g=0;g<u;g++)c[p++]=h[f++]}return new Ut(c,u,d)}if(this.index===null)return He("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],h=e(l,n);t.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let l=[],h=r[a];for(let u=0,d=h.length;u<d;u++){let c=h[u],f=e(c,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let h=o[a];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let h=n[l];e.data.attributes[l]=h.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],u=[];for(let d=0,c=h.length;d<c;d++){let f=h[d];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(t))}let r=e.morphAttributes;for(let h in r){let u=[],d=r[h];for(let c=0,f=d.length;c<f;c++)u.push(d[c].clone(t));this.morphAttributes[h]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let h=0,u=o.length;h<u;h++){let d=o[h];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ms=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=hl,this.updateRanges=[],this.version=0,this.uuid=zn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},pn=new D,Vi=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Xn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Et(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Xn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Xn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Xn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Xn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),s=Et(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),s=Et(s,this.array),r=Et(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){co("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ut(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){co("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},cg=0,sn=class extends oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=zn(),this.name="",this.type="Material",this.blending=hs,this.side=Yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tl,this.blendDst=nl,this.blendEquation=Hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ae(0,0,0),this.blendAlpha=0,this.depthFunc=us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=as,this.stencilZFail=as,this.stencilZPass=as,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){He(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){He(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==hs&&(n.blending=this.blending),this.side!==Yn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==tl&&(n.blendSrc=this.blendSrc),this.blendDst!==nl&&(n.blendDst=this.blendDst),this.blendEquation!==Hi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==us&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==as&&(n.stencilFail=this.stencilFail),this.stencilZFail!==as&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==as&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ae().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new de().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new de().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},cr=class extends sn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Zs,Jr=new D,Ks=new D,Js=new D,$s=new de,$r=new de,wp=new nt,Ia=new D,jr=new D,Pa=new D,uf=new de,xh=new de,df=new de,xo=class extends Nt{constructor(e=new cr){if(super(),this.isSprite=!0,this.type="Sprite",Zs===void 0){Zs=new wt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ms(t,5);Zs.setIndex([0,1,2,0,2,3]),Zs.setAttribute("position",new Vi(n,3,0,!1)),Zs.setAttribute("uv",new Vi(n,2,3,!1))}this.geometry=Zs,this.material=e,this.center=new de(.5,.5),this.count=1}raycast(e,t){e.camera===null&&$e('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ks.setFromMatrixScale(this.matrixWorld),wp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Js.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ks.multiplyScalar(-Js.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;La(Ia.set(-.5,-.5,0),Js,o,Ks,s,r),La(jr.set(.5,-.5,0),Js,o,Ks,s,r),La(Pa.set(.5,.5,0),Js,o,Ks,s,r),uf.set(0,0),xh.set(1,0),df.set(1,1);let a=e.ray.intersectTriangle(Ia,jr,Pa,!1,Jr);if(a===null&&(La(jr.set(-.5,.5,0),Js,o,Ks,s,r),xh.set(0,1),a=e.ray.intersectTriangle(Ia,Pa,jr,!1,Jr),a===null))return;let l=e.ray.origin.distanceTo(Jr);l<e.near||l>e.far||t.push({distance:l,point:Jr.clone(),uv:bi.getInterpolation(Jr,Ia,jr,Pa,uf,xh,df,new de),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function La(i,e,t,n,s,r){$s.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?($r.x=r*$s.x-s*$s.y,$r.y=s*$s.x+r*$s.y):$r.copy($s),i.copy(e),i.x+=$r.x,i.y+=$r.y,i.applyMatrix4(wp)}var vi=new D,yh=new D,Da=new D,Bi=new D,_h=new D,Na=new D,vh=new D,gs=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vi.copy(this.origin).addScaledVector(this.direction,t),vi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){yh.copy(e).add(t).multiplyScalar(.5),Da.copy(t).sub(e).normalize(),Bi.copy(this.origin).sub(yh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Da),a=Bi.dot(this.direction),l=-Bi.dot(Da),h=Bi.lengthSq(),u=Math.abs(1-o*o),d,c,f,p;if(u>0)if(d=o*l-a,c=o*a-l,p=r*u,d>=0)if(c>=-p)if(c<=p){let x=1/u;d*=x,c*=x,f=d*(d+o*c+2*a)+c*(o*d+c+2*l)+h}else c=r,d=Math.max(0,-(o*c+a)),f=-d*d+c*(c+2*l)+h;else c=-r,d=Math.max(0,-(o*c+a)),f=-d*d+c*(c+2*l)+h;else c<=-p?(d=Math.max(0,-(-o*r+a)),c=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+c*(c+2*l)+h):c<=p?(d=0,c=Math.min(Math.max(-r,-l),r),f=c*(c+2*l)+h):(d=Math.max(0,-(o*r+a)),c=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+c*(c+2*l)+h);else c=o>0?-r:r,d=Math.max(0,-(o*c+a)),f=-d*d+c*(c+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(yh).addScaledVector(Da,c),f}intersectSphere(e,t){vi.subVectors(e.center,this.origin);let n=vi.dot(this.direction),s=vi.dot(vi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,h=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,c=this.origin;return h>=0?(n=(e.min.x-c.x)*h,s=(e.max.x-c.x)*h):(n=(e.max.x-c.x)*h,s=(e.min.x-c.x)*h),u>=0?(r=(e.min.y-c.y)*u,o=(e.max.y-c.y)*u):(r=(e.max.y-c.y)*u,o=(e.min.y-c.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-c.z)*d,l=(e.max.z-c.z)*d):(a=(e.max.z-c.z)*d,l=(e.min.z-c.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,vi)!==null}intersectTriangle(e,t,n,s,r){_h.subVectors(t,e),Na.subVectors(n,e),vh.crossVectors(_h,Na);let o=this.direction.dot(vh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Bi.subVectors(this.origin,e);let l=a*this.direction.dot(Na.crossVectors(Bi,Na));if(l<0)return null;let h=a*this.direction.dot(_h.cross(Bi));if(h<0||l+h>o)return null;let u=-a*Bi.dot(vh);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qe=class extends sn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=Ul,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ff=new nt,rs=new gs,Ua=new xn,pf=new D,za=new D,Fa=new D,Oa=new D,Mh=new D,Ba=new D,mf=new D,ka=new D,O=class extends Nt{constructor(e=new wt,t=new Qe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ba.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let u=a[l],d=r[l];u!==0&&(Mh.fromBufferAttribute(d,e),o?Ba.addScaledVector(Mh,u):Ba.addScaledVector(Mh.sub(t),u))}t.add(Ba)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ua.copy(n.boundingSphere),Ua.applyMatrix4(r),rs.copy(e.ray).recast(e.near),!(Ua.containsPoint(rs.origin)===!1&&(rs.intersectSphere(Ua,pf)===null||rs.origin.distanceToSquared(pf)>(e.far-e.near)**2))&&(ff.copy(r).invert(),rs.copy(e.ray).applyMatrix4(ff),!(n.boundingBox!==null&&rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,rs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,c=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=c.length;p<x;p++){let m=c[p],g=o[m.materialIndex],E=Math.max(m.start,f.start),S=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=E,A=S;_<A;_+=3){let b=a.getX(_),M=a.getX(_+1),y=a.getX(_+2);s=Ha(this,g,e,n,h,u,d,b,M,y),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let E=a.getX(m),S=a.getX(m+1),_=a.getX(m+2);s=Ha(this,o,e,n,h,u,d,E,S,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=c.length;p<x;p++){let m=c[p],g=o[m.materialIndex],E=Math.max(m.start,f.start),S=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=E,A=S;_<A;_+=3){let b=_,M=_+1,y=_+2;s=Ha(this,g,e,n,h,u,d,b,M,y),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let E=m,S=m+1,_=m+2;s=Ha(this,o,e,n,h,u,d,E,S,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function hg(i,e,t,n,s,r,o,a){let l;if(e.side===nn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Yn,a),l===null)return null;ka.copy(a),ka.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(ka);return h<t.near||h>t.far?null:{distance:h,point:ka.clone(),object:i}}function Ha(i,e,t,n,s,r,o,a,l,h){i.getVertexPosition(a,za),i.getVertexPosition(l,Fa),i.getVertexPosition(h,Oa);let u=hg(i,e,t,n,za,Fa,Oa,mf);if(u){let d=new D;bi.getBarycoord(mf,za,Fa,Oa,d),s&&(u.uv=bi.getInterpolatedAttribute(s,a,l,h,d,new de)),r&&(u.uv1=bi.getInterpolatedAttribute(r,a,l,h,d,new de)),o&&(u.normal=bi.getInterpolatedAttribute(o,a,l,h,d,new D),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let c={a,b:l,c:h,normal:new D,materialIndex:0};bi.getNormal(za,Fa,Oa,c.normal),u.face=c,u.barycoord=d}return u}var Qr=new Mt,gf=new Mt,xf=new Mt,ug=new Mt,yf=new nt,Ga=new D,bh=new xn,_f=new nt,Eh=new gs,yo=class extends O{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ph,this.bindMatrix=new nt,this.bindMatrixInverse=new nt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new An),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ga),this.boundingBox.expandByPoint(Ga)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new xn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ga),this.boundingSphere.expandByPoint(Ga)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bh.copy(this.boundingSphere),bh.applyMatrix4(s),e.ray.intersectsSphere(bh)!==!1&&(_f.copy(s).invert(),Eh.copy(e.ray).applyMatrix4(_f),!(this.boundingBox!==null&&Eh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Eh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Mt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ph?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===up?this.bindMatrixInverse.copy(this.bindMatrix).invert():He("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;gf.fromBufferAttribute(s.attributes.skinIndex,e),xf.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Qr.copy(t),t.set(0,0,0,0)):(Qr.set(...t,1),t.set(0,0,0)),Qr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=xf.getComponent(r);if(o!==0){let a=gf.getComponent(r);yf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(ug.copy(Qr).applyMatrix4(yf),o)}}return t.isVector4&&(t.w=Qr.w),t.applyMatrix4(this.bindMatrixInverse)}},hr=class extends Nt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Wi=class extends $t{constructor(e=null,t=1,n=1,s,r,o,a,l,h=Ft,u=Ft,d,c){super(null,o,a,l,h,u,s,r,d,c),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},vf=new nt,dg=new nt,_o=class i{constructor(e=[],t=[]){this.uuid=zn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){He("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new nt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new nt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:dg;vf.multiplyMatrices(a,t[r]),vf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Wi(t,e,e,Pn,In);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(He("Skeleton: No bone found with UUID:",r),o=new hr),this.bones.push(o),this.boneInverses.push(new nt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Xi=class extends Ut{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},js=new nt,Mf=new nt,Va=[],bf=new An,fg=new nt,eo=new O,to=new xn,vo=class extends O{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Xi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,fg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new An),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,js),bf.copy(e.boundingBox).applyMatrix4(js),this.boundingBox.union(bf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new xn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,js),to.copy(e.boundingSphere).applyMatrix4(js),this.boundingSphere.union(to)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(eo.geometry=this.geometry,eo.material=this.material,eo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),to.copy(this.boundingSphere),to.applyMatrix4(n),e.ray.intersectsSphere(to)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,js),Mf.multiplyMatrices(n,js),eo.matrixWorld=Mf,eo.raycast(e,Va);for(let o=0,a=Va.length;o<a;o++){let l=Va[o];l.instanceId=r,l.object=this,t.push(l)}Va.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Xi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Wi(new Float32Array(s*this.count),s,this.count,Gl,In));let r=this.morphTexture.source.data.data,o=0;for(let h=0;h<n.length;h++)o+=n[h];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Sh=new D,pg=new D,mg=new tt,ii=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Sh.subVectors(n,t).cross(pg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Sh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||mg.getNormalMatrix(e),s=this.coplanarPoint(Sh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},os=new xn,gg=new de(.5,.5),Wa=new D,ur=class{constructor(e=new ii,t=new ii,n=new ii,s=new ii,r=new ii,o=new ii){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=qn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],h=r[3],u=r[4],d=r[5],c=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],E=r[12],S=r[13],_=r[14],A=r[15];if(s[0].setComponents(h-o,f-u,g-p,A-E).normalize(),s[1].setComponents(h+o,f+u,g+p,A+E).normalize(),s[2].setComponents(h+a,f+d,g+x,A+S).normalize(),s[3].setComponents(h-a,f-d,g-x,A-S).normalize(),n)s[4].setComponents(l,c,m,_).normalize(),s[5].setComponents(h-l,f-c,g-m,A-_).normalize();else if(s[4].setComponents(h-l,f-c,g-m,A-_).normalize(),t===qn)s[5].setComponents(h+l,f+c,g+m,A+_).normalize();else if(t===sr)s[5].setComponents(l,c,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),os.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(e){os.center.set(0,0,0);let t=gg.distanceTo(e.center);return os.radius=.7071067811865476+t,os.applyMatrix4(e.matrixWorld),this.intersectsSphere(os)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Wa.x=s.normal.x>0?e.max.x:e.min.x,Wa.y=s.normal.y>0?e.max.y:e.min.y,Wa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Wa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var dr=class extends sn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},pl=new D,ml=new D,Ef=new nt,no=new gs,Xa=new xn,Th=new D,Sf=new D,xs=class extends Nt{constructor(e=new wt,t=new dr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)pl.fromBufferAttribute(t,s-1),ml.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=pl.distanceTo(ml);e.setAttribute("lineDistance",new it(n,1))}else He("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xa.copy(n.boundingSphere),Xa.applyMatrix4(s),Xa.radius+=r,e.ray.intersectsSphere(Xa)===!1)return;Ef.copy(s).invert(),no.copy(e.ray).applyMatrix4(Ef);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,h=this.isLineSegments?2:1,u=n.index,c=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=f,m=p-1;x<m;x+=h){let g=u.getX(x),E=u.getX(x+1),S=qa(this,e,no,l,g,E,x);S&&t.push(S)}if(this.isLineLoop){let x=u.getX(p-1),m=u.getX(f),g=qa(this,e,no,l,x,m,p-1);g&&t.push(g)}}else{let f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let x=f,m=p-1;x<m;x+=h){let g=qa(this,e,no,l,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=qa(this,e,no,l,p-1,f,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function qa(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(pl.fromBufferAttribute(a,s),ml.fromBufferAttribute(a,r),t.distanceSqToSegment(pl,ml,Th,Sf)>n)return;Th.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(Th);if(!(h<e.near||h>e.far))return{distance:h,point:Sf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Tf=new D,wf=new D,Mo=class extends xs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Tf.fromBufferAttribute(t,s),wf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Tf.distanceTo(wf);e.setAttribute("lineDistance",new it(n,1))}else He("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},bo=class extends xs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},fr=class extends sn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Af=new nt,Fh=new gs,Ya=new xn,Za=new D,Eo=class extends Nt{constructor(e=new wt,t=new fr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ya.copy(n.boundingSphere),Ya.applyMatrix4(s),Ya.radius+=r,e.ray.intersectsSphere(Ya)===!1)return;Af.copy(s).invert(),Fh.copy(e.ray).applyMatrix4(Af);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,h=n.index,d=n.attributes.position;if(h!==null){let c=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let p=c,x=f;p<x;p++){let m=h.getX(p);Za.fromBufferAttribute(d,m),Rf(Za,m,l,s,e,t,this)}}else{let c=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let p=c,x=f;p<x;p++)Za.fromBufferAttribute(d,p),Rf(Za,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Rf(i,e,t,n,s,r,o){let a=Fh.distanceSqToPoint(i);if(a<t){let l=new D;Fh.closestPointToPoint(i,l),l.applyMatrix4(n);let h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var So=class extends $t{constructor(e=[],t=Ki,n,s,r,o,a,l,h,u){super(e,t,n,s,r,o,a,l,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},pr=class extends $t{constructor(e,t,n,s,r,o,a,l,h){super(e,t,n,s,r,o,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Si=class extends $t{constructor(e,t,n=Jn,s,r,o,a=Ft,l=Ft,h,u=ri,d=1){if(u!==ri&&u!==Ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let c={width:e,height:t,depth:d};super(c,s,r,o,a,l,u,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ar(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},gl=class extends Si{constructor(e,t=Jn,n=Ki,s,r,o=Ft,a=Ft,l,h=ri){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,l,h),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},To=class extends $t{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},gt=class i extends wt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],h=[],u=[],d=[],c=0,f=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new it(h,3)),this.setAttribute("normal",new it(u,3)),this.setAttribute("uv",new it(d,2));function p(x,m,g,E,S,_,A,b,M,y,T){let R=_/M,P=A/y,N=_/2,Y=A/2,te=b/2,V=M+1,j=y+1,C=0,z=0,G=new D;for(let re=0;re<j;re++){let ae=re*P-Y;for(let $=0;$<V;$++){let pe=$*R-N;G[x]=pe*E,G[m]=ae*S,G[g]=te,h.push(G.x,G.y,G.z),G[x]=0,G[m]=0,G[g]=b>0?1:-1,u.push(G.x,G.y,G.z),d.push($/M),d.push(1-re/y),C+=1}}for(let re=0;re<y;re++)for(let ae=0;ae<M;ae++){let $=c+ae+V*re,pe=c+ae+V*(re+1),ce=c+(ae+1)+V*(re+1),Ce=c+(ae+1)+V*re;l.push($,pe,Ce),l.push(pe,ce,Ce),z+=6}a.addGroup(f,z,T),f+=z,c+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},ys=class i extends wt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],h=[],u=t/2,d=Math.PI/2*e,c=t,f=2*d+c,p=n*2+r,x=s+1,m=new D,g=new D;for(let E=0;E<=p;E++){let S=0,_=0,A=0,b=0;if(E<=n){let T=E/n,R=T*Math.PI/2;_=-u-e*Math.cos(R),A=e*Math.sin(R),b=-e*Math.cos(R),S=T*d}else if(E<=n+r){let T=(E-n)/r;_=-u+T*t,A=e,b=0,S=d+T*c}else{let T=(E-n-r)/n,R=T*Math.PI/2;_=u+e*Math.sin(R),A=e*Math.cos(R),b=e*Math.sin(R),S=d+c+T*d}let M=Math.max(0,Math.min(1,S/f)),y=0;E===0?y=.5/s:E===p&&(y=-.5/s);for(let T=0;T<=s;T++){let R=T/s,P=R*Math.PI*2,N=Math.sin(P),Y=Math.cos(P);g.x=-A*Y,g.y=_,g.z=A*N,a.push(g.x,g.y,g.z),m.set(-A*Y,b,A*N),m.normalize(),l.push(m.x,m.y,m.z),h.push(R+y,M)}if(E>0){let T=(E-1)*x;for(let R=0;R<s;R++){let P=T+R,N=T+R+1,Y=E*x+R,te=E*x+R+1;o.push(P,N,Y),o.push(N,te,Y)}}}this.setIndex(o),this.setAttribute("position",new it(a,3)),this.setAttribute("normal",new it(l,3)),this.setAttribute("uv",new it(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},li=class i extends wt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],h=new D,u=new de;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,c=3;d<=t;d++,c+=3){let f=n+d/t*s;h.x=e*Math.cos(f),h.y=e*Math.sin(f),o.push(h.x,h.y,h.z),a.push(0,0,1),u.x=(o[c]/e+1)/2,u.y=(o[c+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new it(o,3)),this.setAttribute("normal",new it(a,3)),this.setAttribute("uv",new it(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ke=class i extends wt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],c=[],f=[],p=0,x=[],m=n/2,g=0;E(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new it(d,3)),this.setAttribute("normal",new it(c,3)),this.setAttribute("uv",new it(f,2));function E(){let _=new D,A=new D,b=0,M=(t-e)/n;for(let y=0;y<=r;y++){let T=[],R=y/r,P=R*(t-e)+e;for(let N=0;N<=s;N++){let Y=N/s,te=Y*l+a,V=Math.sin(te),j=Math.cos(te);A.x=P*V,A.y=-R*n+m,A.z=P*j,d.push(A.x,A.y,A.z),_.set(V,M,j).normalize(),c.push(_.x,_.y,_.z),f.push(Y,1-R),T.push(p++)}x.push(T)}for(let y=0;y<s;y++)for(let T=0;T<r;T++){let R=x[T][y],P=x[T+1][y],N=x[T+1][y+1],Y=x[T][y+1];(e>0||T!==0)&&(u.push(R,P,Y),b+=3),(t>0||T!==r-1)&&(u.push(P,N,Y),b+=3)}h.addGroup(g,b,0),g+=b}function S(_){let A=p,b=new de,M=new D,y=0,T=_===!0?e:t,R=_===!0?1:-1;for(let N=1;N<=s;N++)d.push(0,m*R,0),c.push(0,R,0),f.push(.5,.5),p++;let P=p;for(let N=0;N<=s;N++){let te=N/s*l+a,V=Math.cos(te),j=Math.sin(te);M.x=T*j,M.y=m*R,M.z=T*V,d.push(M.x,M.y,M.z),c.push(0,R,0),b.x=V*.5+.5,b.y=j*.5*R+.5,f.push(b.x,b.y),p++}for(let N=0;N<s;N++){let Y=A+N,te=P+N;_===!0?u.push(te,te+1,Y):u.push(te+1,te,Y),y+=3}h.addGroup(g,y,_===!0?1:2),g+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},cn=class i extends Ke{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},mr=class i extends wt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),h(n),u(),this.setAttribute("position",new it(r,3)),this.setAttribute("normal",new it(r.slice(),3)),this.setAttribute("uv",new it(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(E){let S=new D,_=new D,A=new D;for(let b=0;b<t.length;b+=3)f(t[b+0],S),f(t[b+1],_),f(t[b+2],A),l(S,_,A,E)}function l(E,S,_,A){let b=A+1,M=[];for(let y=0;y<=b;y++){M[y]=[];let T=E.clone().lerp(_,y/b),R=S.clone().lerp(_,y/b),P=b-y;for(let N=0;N<=P;N++)N===0&&y===b?M[y][N]=T:M[y][N]=T.clone().lerp(R,N/P)}for(let y=0;y<b;y++)for(let T=0;T<2*(b-y)-1;T++){let R=Math.floor(T/2);T%2===0?(c(M[y][R+1]),c(M[y+1][R]),c(M[y][R])):(c(M[y][R+1]),c(M[y+1][R+1]),c(M[y+1][R]))}}function h(E){let S=new D;for(let _=0;_<r.length;_+=3)S.x=r[_+0],S.y=r[_+1],S.z=r[_+2],S.normalize().multiplyScalar(E),r[_+0]=S.x,r[_+1]=S.y,r[_+2]=S.z}function u(){let E=new D;for(let S=0;S<r.length;S+=3){E.x=r[S+0],E.y=r[S+1],E.z=r[S+2];let _=m(E)/2/Math.PI+.5,A=g(E)/Math.PI+.5;o.push(_,1-A)}p(),d()}function d(){for(let E=0;E<o.length;E+=6){let S=o[E+0],_=o[E+2],A=o[E+4],b=Math.max(S,_,A),M=Math.min(S,_,A);b>.9&&M<.1&&(S<.2&&(o[E+0]+=1),_<.2&&(o[E+2]+=1),A<.2&&(o[E+4]+=1))}}function c(E){r.push(E.x,E.y,E.z)}function f(E,S){let _=E*3;S.x=e[_+0],S.y=e[_+1],S.z=e[_+2]}function p(){let E=new D,S=new D,_=new D,A=new D,b=new de,M=new de,y=new de;for(let T=0,R=0;T<r.length;T+=9,R+=6){E.set(r[T+0],r[T+1],r[T+2]),S.set(r[T+3],r[T+4],r[T+5]),_.set(r[T+6],r[T+7],r[T+8]),b.set(o[R+0],o[R+1]),M.set(o[R+2],o[R+3]),y.set(o[R+4],o[R+5]),A.copy(E).add(S).add(_).divideScalar(3);let P=m(A);x(b,R+0,E,P),x(M,R+2,S,P),x(y,R+4,_,P)}}function x(E,S,_,A){A<0&&E.x===1&&(o[S]=E.x-1),_.x===0&&_.z===0&&(o[S]=A/2/Math.PI+.5)}function m(E){return Math.atan2(E.z,-E.x)}function g(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},_s=class i extends mr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){He("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,h;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),h=n[s]-o,h<0)a=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],c=n[s+1]-u,f=(o-u)/c;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new de:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,s=[],r=[],o=[],a=new D,l=new nt;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new D)}r[0]=new D,o[0]=new D;let h=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),c=Math.abs(s[0].z);u<=h&&(h=u,n.set(1,0,0)),d<=h&&(h=d,n.set(0,1,0)),c<=h&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(lt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(lt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},gr=class extends Rn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new de){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),c=l-this.aX,f=h-this.aY;l=c*u-f*d+this.aX,h=c*d+f*u+this.aY}return n.set(l,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},xl=class extends gr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function au(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,h){s(o,a,h*(a-r),h*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,h,u,d){let c=(o-r)/h-(a-r)/(h+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+d)+(l-a)/d;c*=u,f*=u,s(o,a,c,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Cf=new D,If=new D,wh=new au,Ah=new au,Rh=new au,yl=class extends Rn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let h,u;this.closed||a>0?h=s[(a-1)%r]:(If.subVectors(s[0],s[1]).add(s[0]),h=If);let d=s[a%r],c=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Cf.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Cf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(h.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(c),f),m=Math.pow(c.distanceToSquared(u),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),wh.initNonuniformCatmullRom(h.x,d.x,c.x,u.x,p,x,m),Ah.initNonuniformCatmullRom(h.y,d.y,c.y,u.y,p,x,m),Rh.initNonuniformCatmullRom(h.z,d.z,c.z,u.z,p,x,m)}else this.curveType==="catmullrom"&&(wh.initCatmullRom(h.x,d.x,c.x,u.x,this.tension),Ah.initCatmullRom(h.y,d.y,c.y,u.y,this.tension),Rh.initCatmullRom(h.z,d.z,c.z,u.z,this.tension));return n.set(wh.calc(l),Ah.calc(l),Rh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Pf(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function xg(i,e){let t=1-i;return t*t*e}function yg(i,e){return 2*(1-i)*i*e}function _g(i,e){return i*i*e}function oo(i,e,t,n){return xg(i,e)+yg(i,t)+_g(i,n)}function vg(i,e){let t=1-i;return t*t*t*e}function Mg(i,e){let t=1-i;return 3*t*t*i*e}function bg(i,e){return 3*(1-i)*i*i*e}function Eg(i,e){return i*i*i*e}function ao(i,e,t,n,s){return vg(i,e)+Mg(i,t)+bg(i,n)+Eg(i,s)}var wo=class extends Rn{constructor(e=new de,t=new de,n=new de,s=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new de){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ao(e,s.x,r.x,o.x,a.x),ao(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_l=class extends Rn{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ao(e,s.x,r.x,o.x,a.x),ao(e,s.y,r.y,o.y,a.y),ao(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ao=class extends Rn{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vl=class extends Rn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ro=class extends Rn{constructor(e=new de,t=new de,n=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new de){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(oo(e,s.x,r.x,o.x),oo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ml=class extends Rn{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(oo(e,s.x,r.x,o.x),oo(e,s.y,r.y,o.y),oo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Co=class extends Rn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],h=s[o],u=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Pf(a,l.x,h.x,u.x,d.x),Pf(a,l.y,h.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new de().fromArray(s))}return this}},Oh=Object.freeze({__proto__:null,ArcCurve:xl,CatmullRomCurve3:yl,CubicBezierCurve:wo,CubicBezierCurve3:_l,EllipseCurve:gr,LineCurve:Ao,LineCurve3:vl,QuadraticBezierCurve:Ro,QuadraticBezierCurve3:Ml,SplineCurve:Co}),bl=class extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Oh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),h=l===0?0:1-o/l;return a.getPointAt(h,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let h=0;h<l.length;h++){let u=l[h];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Oh[s.type]().fromJSON(s))}return this}},Io=class extends bl{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ao(this.currentPoint.clone(),new de(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ro(this.currentPoint.clone(),new de(e,t),new de(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new wo(this.currentPoint.clone(),new de(e,t),new de(n,s),new de(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Co(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let h=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+h,t+u,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let h=new gr(e,t,n,s,r,o,a,l);if(this.curves.length>0){let d=h.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(h);let u=h.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},xr=class extends Io{constructor(e){super(e),this.uuid=zn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Io().fromJSON(s))}return this}};function Sg(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Ap(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,h;if(n&&(r=Cg(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let u=a,d=l;for(let c=t;c<s;c+=t){let f=i[c],p=i[c+1];f<a&&(a=f),p<l&&(l=p),f>u&&(u=f),p>d&&(d=p)}h=Math.max(u-a,d-l),h=h!==0?32767/h:0}return Po(r,o,t,a,l,h,0),o}function Ap(i,e,t,n,s){let r;if(s===kg(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Lf(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Lf(o/n|0,i[o],i[o+1],r);return r&&yr(r,r.next)&&(Do(r),r=r.next),r}function vs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(yr(t,t.next)||zt(t.prev,t,t.next)===0)){if(Do(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Po(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Ng(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,h=i.next;if(r?wg(i,n,s,r):Tg(i)){e.push(l.i,i.i,h.i),Do(i),i=h.next,a=h.next;continue}if(i=h,i===a){o?o===1?(i=Ag(vs(i),e),Po(i,e,t,n,s,r,2)):o===2&&Rg(i,e,t,n,s,r):Po(vs(i),e,t,n,s,r,1);break}}}function Tg(i){let e=i.prev,t=i,n=i.next;if(zt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,h=n.y,u=Math.min(s,r,o),d=Math.min(a,l,h),c=Math.max(s,r,o),f=Math.max(a,l,h),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=c&&p.y>=d&&p.y<=f&&io(s,a,r,l,o,h,p.x,p.y)&&zt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function wg(i,e,t,n){let s=i.prev,r=i,o=i.next;if(zt(s,r,o)>=0)return!1;let a=s.x,l=r.x,h=o.x,u=s.y,d=r.y,c=o.y,f=Math.min(a,l,h),p=Math.min(u,d,c),x=Math.max(a,l,h),m=Math.max(u,d,c),g=Bh(f,p,e,t,n),E=Bh(x,m,e,t,n),S=i.prevZ,_=i.nextZ;for(;S&&S.z>=g&&_&&_.z<=E;){if(S.x>=f&&S.x<=x&&S.y>=p&&S.y<=m&&S!==s&&S!==o&&io(a,u,l,d,h,c,S.x,S.y)&&zt(S.prev,S,S.next)>=0||(S=S.prevZ,_.x>=f&&_.x<=x&&_.y>=p&&_.y<=m&&_!==s&&_!==o&&io(a,u,l,d,h,c,_.x,_.y)&&zt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;S&&S.z>=g;){if(S.x>=f&&S.x<=x&&S.y>=p&&S.y<=m&&S!==s&&S!==o&&io(a,u,l,d,h,c,S.x,S.y)&&zt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;_&&_.z<=E;){if(_.x>=f&&_.x<=x&&_.y>=p&&_.y<=m&&_!==s&&_!==o&&io(a,u,l,d,h,c,_.x,_.y)&&zt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Ag(i,e){let t=i;do{let n=t.prev,s=t.next.next;!yr(n,s)&&Cp(n,t,t.next,s)&&Lo(n,s)&&Lo(s,n)&&(e.push(n.i,t.i,s.i),Do(t),Do(t.next),t=i=s),t=t.next}while(t!==i);return vs(t)}function Rg(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Fg(o,a)){let l=Ip(o,a);o=vs(o,o.next),l=vs(l,l.next),Po(o,e,t,n,s,r,0),Po(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Cg(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,h=Ap(i,a,l,n,!1);h===h.next&&(h.steiner=!0),s.push(zg(h))}s.sort(Ig);for(let r=0;r<s.length;r++)t=Pg(s[r],t);return t}function Ig(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Pg(i,e){let t=Lg(i,e);if(!t)return e;let n=Ip(t,i);return vs(n,n.next),vs(t,t.next)}function Lg(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(yr(i,t))return t;do{if(yr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,o=t.x<t.next.x?t:t.next,d===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,h=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Rp(s<h?n:r,s,l,h,s<h?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);Lo(t,i)&&(d<u||d===u&&(t.x>o.x||t.x===o.x&&Dg(o,t)))&&(o=t,u=d)}t=t.next}while(t!==a);return o}function Dg(i,e){return zt(i.prev,i,e.prev)<0&&zt(e.next,i,i.next)<0}function Ng(i,e,t,n){let s=i;do s.z===0&&(s.z=Bh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ug(s)}function Ug(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let h=0;h<t&&(a++,o=o.nextZ,!!o);h++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Bh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function zg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Rp(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function io(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Rp(i,e,t,n,s,r,o,a)}function Fg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Og(i,e)&&(Lo(i,e)&&Lo(e,i)&&Bg(i,e)&&(zt(i.prev,i,e.prev)||zt(i,e.prev,e))||yr(i,e)&&zt(i.prev,i,i.next)>0&&zt(e.prev,e,e.next)>0)}function zt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function yr(i,e){return i.x===e.x&&i.y===e.y}function Cp(i,e,t,n){let s=Ja(zt(i,e,t)),r=Ja(zt(i,e,n)),o=Ja(zt(t,n,i)),a=Ja(zt(t,n,e));return!!(s!==r&&o!==a||s===0&&Ka(i,t,e)||r===0&&Ka(i,n,e)||o===0&&Ka(t,i,n)||a===0&&Ka(t,e,n))}function Ka(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ja(i){return i>0?1:i<0?-1:0}function Og(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Cp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Lo(i,e){return zt(i.prev,i,i.next)<0?zt(i,e,i.next)>=0&&zt(i,i.prev,e)>=0:zt(i,e,i.prev)<0||zt(i,i.next,e)<0}function Bg(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Ip(i,e){let t=kh(i.i,i.x,i.y),n=kh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Lf(i,e,t,n){let s=kh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Do(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function kh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function kg(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Hh=class{static triangulate(e,t,n=2){return Sg(e,t,n)}},ls=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Df(e),Nf(n,e);let o=e.length;t.forEach(Df);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Nf(n,t[l]);let a=Hh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Df(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Nf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var No=class i extends wt{constructor(e=new xr([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let h=e[a];o(h)}this.setAttribute("position",new it(s,3)),this.setAttribute("uv",new it(r,2)),this.computeVertexNormals();function o(a){let l=[],h=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,c=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:Hg,S,_=!1,A,b,M,y;if(g){S=g.getSpacedPoints(u),_=!0,c=!1;let F=g.isCatmullRomCurve3?g.closed:!1;A=g.computeFrenetFrames(u,F),b=new D,M=new D,y=new D}c||(m=0,f=0,p=0,x=0);let T=a.extractPoints(h),R=T.shape,P=T.holes;if(!ls.isClockWise(R)){R=R.reverse();for(let F=0,W=P.length;F<W;F++){let ne=P[F];ls.isClockWise(ne)&&(P[F]=ne.reverse())}}function Y(F){let ne=10000000000000001e-36,me=F[0];for(let xe=1;xe<=F.length;xe++){let Le=xe%F.length,Oe=F[Le],qe=Oe.x-me.x,Je=Oe.y-me.y,U=qe*qe+Je*Je,_t=Math.max(Math.abs(Oe.x),Math.abs(Oe.y),Math.abs(me.x),Math.abs(me.y)),et=ne*_t*_t;if(U<=et){F.splice(Le,1),xe--;continue}me=Oe}}Y(R),P.forEach(Y);let te=P.length,V=R;for(let F=0;F<te;F++){let W=P[F];R=R.concat(W)}function j(F,W,ne){return W||$e("ExtrudeGeometry: vec does not exist"),F.clone().addScaledVector(W,ne)}let C=R.length;function z(F,W,ne){let me,xe,Le,Oe=F.x-W.x,qe=F.y-W.y,Je=ne.x-F.x,U=ne.y-F.y,_t=Oe*Oe+qe*qe,et=Oe*U-qe*Je;if(Math.abs(et)>Number.EPSILON){let I=Math.sqrt(_t),v=Math.sqrt(Je*Je+U*U),X=W.x-qe/I,J=W.y+Oe/I,ie=ne.x-U/v,_e=ne.y+Je/v,ve=((ie-X)*U-(_e-J)*Je)/(Oe*U-qe*Je);me=X+Oe*ve-F.x,xe=J+qe*ve-F.y;let se=me*me+xe*xe;if(se<=2)return new de(me,xe);Le=Math.sqrt(se/2)}else{let I=!1;Oe>Number.EPSILON?Je>Number.EPSILON&&(I=!0):Oe<-Number.EPSILON?Je<-Number.EPSILON&&(I=!0):Math.sign(qe)===Math.sign(U)&&(I=!0),I?(me=-qe,xe=Oe,Le=Math.sqrt(_t)):(me=Oe,xe=qe,Le=Math.sqrt(_t/2))}return new de(me/Le,xe/Le)}let G=[];for(let F=0,W=V.length,ne=W-1,me=F+1;F<W;F++,ne++,me++)ne===W&&(ne=0),me===W&&(me=0),G[F]=z(V[F],V[ne],V[me]);let re=[],ae,$=G.concat();for(let F=0,W=te;F<W;F++){let ne=P[F];ae=[];for(let me=0,xe=ne.length,Le=xe-1,Oe=me+1;me<xe;me++,Le++,Oe++)Le===xe&&(Le=0),Oe===xe&&(Oe=0),ae[me]=z(ne[me],ne[Le],ne[Oe]);re.push(ae),$=$.concat(ae)}let pe;if(m===0)pe=ls.triangulateShape(V,P);else{let F=[],W=[];for(let ne=0;ne<m;ne++){let me=ne/m,xe=f*Math.cos(me*Math.PI/2),Le=p*Math.sin(me*Math.PI/2)+x;for(let Oe=0,qe=V.length;Oe<qe;Oe++){let Je=j(V[Oe],G[Oe],Le);be(Je.x,Je.y,-xe),me===0&&F.push(Je)}for(let Oe=0,qe=te;Oe<qe;Oe++){let Je=P[Oe];ae=re[Oe];let U=[];for(let _t=0,et=Je.length;_t<et;_t++){let I=j(Je[_t],ae[_t],Le);be(I.x,I.y,-xe),me===0&&U.push(I)}me===0&&W.push(U)}}pe=ls.triangulateShape(F,W)}let ce=pe.length,Ce=p+x;for(let F=0;F<C;F++){let W=c?j(R[F],$[F],Ce):R[F];_?(M.copy(A.normals[0]).multiplyScalar(W.x),b.copy(A.binormals[0]).multiplyScalar(W.y),y.copy(S[0]).add(M).add(b),be(y.x,y.y,y.z)):be(W.x,W.y,0)}for(let F=1;F<=u;F++)for(let W=0;W<C;W++){let ne=c?j(R[W],$[W],Ce):R[W];_?(M.copy(A.normals[F]).multiplyScalar(ne.x),b.copy(A.binormals[F]).multiplyScalar(ne.y),y.copy(S[F]).add(M).add(b),be(y.x,y.y,y.z)):be(ne.x,ne.y,d/u*F)}for(let F=m-1;F>=0;F--){let W=F/m,ne=f*Math.cos(W*Math.PI/2),me=p*Math.sin(W*Math.PI/2)+x;for(let xe=0,Le=V.length;xe<Le;xe++){let Oe=j(V[xe],G[xe],me);be(Oe.x,Oe.y,d+ne)}for(let xe=0,Le=P.length;xe<Le;xe++){let Oe=P[xe];ae=re[xe];for(let qe=0,Je=Oe.length;qe<Je;qe++){let U=j(Oe[qe],ae[qe],me);_?be(U.x,U.y+S[u-1].y,S[u-1].x+ne):be(U.x,U.y,d+ne)}}}ee(),oe();function ee(){let F=s.length/3;if(c){let W=0,ne=C*W;for(let me=0;me<ce;me++){let xe=pe[me];ye(xe[2]+ne,xe[1]+ne,xe[0]+ne)}W=u+m*2,ne=C*W;for(let me=0;me<ce;me++){let xe=pe[me];ye(xe[0]+ne,xe[1]+ne,xe[2]+ne)}}else{for(let W=0;W<ce;W++){let ne=pe[W];ye(ne[2],ne[1],ne[0])}for(let W=0;W<ce;W++){let ne=pe[W];ye(ne[0]+C*u,ne[1]+C*u,ne[2]+C*u)}}n.addGroup(F,s.length/3-F,0)}function oe(){let F=s.length/3,W=0;ue(V,W),W+=V.length;for(let ne=0,me=P.length;ne<me;ne++){let xe=P[ne];ue(xe,W),W+=xe.length}n.addGroup(F,s.length/3-F,1)}function ue(F,W){let ne=F.length;for(;--ne>=0;){let me=ne,xe=ne-1;xe<0&&(xe=F.length-1);for(let Le=0,Oe=u+m*2;Le<Oe;Le++){let qe=C*Le,Je=C*(Le+1),U=W+me+qe,_t=W+xe+qe,et=W+xe+Je,I=W+me+Je;L(U,_t,et,I)}}}function be(F,W,ne){l.push(F),l.push(W),l.push(ne)}function ye(F,W,ne){k(F),k(W),k(ne);let me=s.length/3,xe=E.generateTopUV(n,s,me-3,me-2,me-1);q(xe[0]),q(xe[1]),q(xe[2])}function L(F,W,ne,me){k(F),k(W),k(me),k(W),k(ne),k(me);let xe=s.length/3,Le=E.generateSideWallUV(n,s,xe-6,xe-3,xe-2,xe-1);q(Le[0]),q(Le[1]),q(Le[3]),q(Le[1]),q(Le[2]),q(Le[3])}function k(F){s.push(l[F*3+0]),s.push(l[F*3+1]),s.push(l[F*3+2])}function q(F){r.push(F.x),r.push(F.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Gg(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Oh[s.type]().fromJSON(s)),new i(n,e.options)}},Hg={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],h=e[s*3],u=e[s*3+1];return[new de(r,o),new de(a,l),new de(h,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],h=e[n*3],u=e[n*3+1],d=e[n*3+2],c=e[s*3],f=e[s*3+1],p=e[s*3+2],x=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(a-u)<Math.abs(o-h)?[new de(o,1-l),new de(h,1-d),new de(c,1-p),new de(x,1-g)]:[new de(a,1-l),new de(u,1-d),new de(f,1-p),new de(m,1-g)]}};function Gg(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var qi=class i extends mr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Uo=class i extends wt{constructor(e=[new de(0,-.5),new de(.5,0),new de(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=lt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],h=[],u=1/t,d=new D,c=new de,f=new D,p=new D,x=new D,m=0,g=0;for(let E=0;E<=e.length-1;E++)switch(E){case 0:m=e[E+1].x-e[E].x,g=e[E+1].y-e[E].y,f.x=g*1,f.y=-m,f.z=g*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:m=e[E+1].x-e[E].x,g=e[E+1].y-e[E].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let E=0;E<=t;E++){let S=n+E*u*s,_=Math.sin(S),A=Math.cos(S);for(let b=0;b<=e.length-1;b++){d.x=e[b].x*_,d.y=e[b].y,d.z=e[b].x*A,o.push(d.x,d.y,d.z),c.x=E/t,c.y=b/(e.length-1),a.push(c.x,c.y);let M=l[3*b+0]*_,y=l[3*b+1],T=l[3*b+0]*A;h.push(M,y,T)}}for(let E=0;E<t;E++)for(let S=0;S<e.length-1;S++){let _=S+E*e.length,A=_,b=_+e.length,M=_+e.length+1,y=_+1;r.push(A,b,y),r.push(M,y,b)}this.setIndex(r),this.setAttribute("position",new it(o,3)),this.setAttribute("uv",new it(a,2)),this.setAttribute("normal",new it(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},gn=class i extends mr{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ms=class i extends wt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),h=a+1,u=l+1,d=e/a,c=t/l,f=[],p=[],x=[],m=[];for(let g=0;g<u;g++){let E=g*c-o;for(let S=0;S<h;S++){let _=S*d-r;p.push(_,-E,0),x.push(0,0,1),m.push(S/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let E=0;E<a;E++){let S=E+h*g,_=E+h*(g+1),A=E+1+h*(g+1),b=E+1+h*g;f.push(S,_,b),f.push(_,A,b)}this.setIndex(f),this.setAttribute("position",new it(p,3)),this.setAttribute("normal",new it(x,3)),this.setAttribute("uv",new it(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Cn=class i extends wt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],h=[],u=[],d=e,c=(t-e)/s,f=new D,p=new de;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let g=r+m/n*o;f.x=d*Math.cos(g),f.y=d*Math.sin(g),l.push(f.x,f.y,f.z),h.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,u.push(p.x,p.y)}d+=c}for(let x=0;x<s;x++){let m=x*(n+1);for(let g=0;g<n;g++){let E=g+m,S=E,_=E+n+1,A=E+n+2,b=E+1;a.push(S,_,b),a.push(_,A,b)}}this.setIndex(a),this.setAttribute("position",new it(l,3)),this.setAttribute("normal",new it(h,3)),this.setAttribute("uv",new it(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var ct=class i extends wt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),h=0,u=[],d=new D,c=new D,f=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let E=[],S=g/n,_=o+S*a,A=e*Math.cos(_),b=Math.sqrt(e*e-A*A),M=0;g===0&&o===0?M=.5/t:g===n&&l===Math.PI&&(M=-.5/t);for(let y=0;y<=t;y++){let T=y/t,R=s+T*r;d.x=-b*Math.cos(R),d.y=A,d.z=b*Math.sin(R),p.push(d.x,d.y,d.z),c.copy(d).normalize(),x.push(c.x,c.y,c.z),m.push(T+M,1-S),E.push(h++)}u.push(E)}for(let g=0;g<n;g++)for(let E=0;E<t;E++){let S=u[g][E+1],_=u[g][E],A=u[g+1][E],b=u[g+1][E+1];(g!==0||o>0)&&f.push(S,_,b),(g!==n-1||l<Math.PI)&&f.push(_,A,b)}this.setIndex(f),this.setAttribute("position",new it(p,3)),this.setAttribute("normal",new it(x,3)),this.setAttribute("uv",new it(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ot=class i extends wt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],h=[],u=[],d=[],c=new D,f=new D,p=new D;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let g=0;g<=s;g++){let E=g/s*r;f.x=(e+t*Math.cos(m))*Math.cos(E),f.y=(e+t*Math.cos(m))*Math.sin(E),f.z=t*Math.sin(m),h.push(f.x,f.y,f.z),c.x=e*Math.cos(E),c.y=e*Math.sin(E),p.subVectors(f,c).normalize(),u.push(p.x,p.y,p.z),d.push(g/s),d.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,E=(s+1)*(x-1)+m-1,S=(s+1)*(x-1)+m,_=(s+1)*x+m;l.push(g,E,_),l.push(E,S,_)}this.setIndex(l),this.setAttribute("position",new it(h,3)),this.setAttribute("normal",new it(u,3)),this.setAttribute("uv",new it(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};function Rs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Uf(s))s.isRenderTargetTexture?(He("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Uf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function un(i){let e={};for(let t=0;t<i.length;t++){let n=Rs(i[t]);for(let s in n)e[s]=n[s]}return e}function Uf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Vg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function lu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}var $n={clone:Rs,merge:un},Wg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dt=class extends sn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wg,this.fragmentShader=Xg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Rs(e.uniforms),this.uniformsGroups=Vg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ae().setHex(s.value);break;case"v2":this.uniforms[n].value=new de().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Mt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new tt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new nt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},_r=class extends Dt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},st=class extends sn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wr,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},yn=class extends st{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new de(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return lt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ae(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ae(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ae(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var zo=class extends sn{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ae(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wr,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Fo=class extends sn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wr,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=Ul,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},El=class extends sn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Sl=class extends sn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function $a(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function qg(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function zf(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function Yg(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var ci=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Tl=class extends ci{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dh,endingEnd:Dh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Nh:r=e,a=2*t-n;break;case Uh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Nh:o=e,l=2*n-t;break;case Uh:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let h=(n-t)*.5,u=this.valueSize;this._weightPrev=h/(t-a),this._weightNext=h/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,h=l-a,u=this._offsetPrev,d=this._offsetNext,c=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),x=p*p,m=x*p,g=-c*m+2*c*x-c*p,E=(1+c)*m+(-1.5-2*c)*x+(-.5+c)*p+1,S=(-1-f)*m+(1.5+f)*x+.5*p,_=f*m-f*x;for(let A=0;A!==a;++A)r[A]=g*o[u+A]+E*o[h+A]+S*o[l+A]+_*o[d+A];return r}},wl=class extends ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,h=l-a,u=(n-t)/(s-t),d=1-u;for(let c=0;c!==a;++c)r[c]=o[h+c]*d+o[l+c]*u;return r}},Al=class extends ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Rl=class extends ci{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,h=l-a,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(n-t)/(s-t),x=1-p;for(let m=0;m!==a;++m)r[m]=o[h+m]*x+o[l+m]*p;return r}let c=a*2,f=e-1;for(let p=0;p!==a;++p){let x=o[h+p],m=o[l+p],g=f*c+p*2,E=d[g],S=d[g+1],_=e*c+p*2,A=u[_],b=u[_+1],M=(n-t)/(s-t),y,T,R,P,N;for(let Y=0;Y<8;Y++){y=M*M,T=y*M,R=1-M,P=R*R,N=P*R;let V=N*t+3*P*M*E+3*R*y*A+T*s-n;if(Math.abs(V)<1e-10)break;let j=3*P*(E-t)+6*R*M*(A-E)+3*y*(s-A);if(Math.abs(j)<1e-10)break;M=M-V/j,M=Math.max(0,Math.min(1,M))}r[p]=N*x+3*P*M*S+3*R*y*b+T*m}return r}},_n=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=$a(t,this.TimeBufferType),this.values=$a(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:$a(e.times,Array),values:$a(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Rl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ds:t=this.InterpolantFactoryMethodDiscrete;break;case fs:t=this.InterpolantFactoryMethodLinear;break;case el:t=this.InterpolantFactoryMethodSmooth;break;case Lh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return He("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ds;case this.InterpolantFactoryMethodLinear:return fs;case this.InterpolantFactoryMethodSmooth:return el;case this.InterpolantFactoryMethodBezier:return Lh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&($e("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&($e("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){$e("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){$e("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&D0(s))for(let a=0,l=s.length;a!==l;++a){let h=s[a];if(isNaN(h)){$e("KeyframeTrack: Value is not a valid number.",this,a,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===el,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,h=e[a],u=e[a+1];if(h!==u&&(a!==1||h!==e[0]))if(s)l=!0;else{let d=a*n,c=d-n,f=d+n;for(let p=0;p!==n;++p){let x=t[d+p];if(x!==t[c+p]||x!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,c=o*n;for(let f=0;f!==n;++f)t[c+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,h=0;h!==n;++h)t[l+h]=t[a+h];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};_n.prototype.ValueTypeName="";_n.prototype.TimeBufferType=Float32Array;_n.prototype.ValueBufferType=Float32Array;_n.prototype.DefaultInterpolation=fs;var Ti=class extends _n{constructor(e,t,n){super(e,t,n)}};Ti.prototype.ValueTypeName="bool";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=ds;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var Oo=class extends _n{constructor(e,t,n,s){super(e,t,n,s)}};Oo.prototype.ValueTypeName="color";var wi=class extends _n{constructor(e,t,n,s){super(e,t,n,s)}};wi.prototype.ValueTypeName="number";var Cl=class extends ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),h=e*a;for(let u=h+a;h!==u;h+=4)wn.slerpFlat(r,0,o,h-a,o,h,l);return r}},Ai=class extends _n{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Cl(this.times,this.values,this.getValueSize(),e)}};Ai.prototype.ValueTypeName="quaternion";Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var Ri=class extends _n{constructor(e,t,n){super(e,t,n)}};Ri.prototype.ValueTypeName="string";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=ds;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends _n{constructor(e,t,n,s){super(e,t,n,s)}};Yi.prototype.ValueTypeName="vector";var Bo=class{constructor(e="",t=-1,n=[],s=dp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=zn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Kg(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(_n.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],h=[];l.push((a+r-1)%r,a,(a+1)%r),h.push(0,1,0);let u=qg(l);l=zf(l,1,u),h=zf(h,1,u),!s&&l[0]===0&&(l.push(r),h.push(h[0])),o.push(new wi(".morphTargetInfluences["+t[a].name+"]",l,h).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let h=e[a],u=h.name.match(r);if(u&&u.length>1){let d=u[1],c=s[d];c||(s[d]=c=[]),c.push(h)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Zg(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return wi;case"vector":case"vector2":case"vector3":case"vector4":return Yi;case"color":return Oo;case"quaternion":return Ai;case"bool":case"boolean":return Ti;case"string":return Ri}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Kg(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Zg(i.type);if(i.times===void 0){let t=[],n=[];Yg(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var si={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Ff(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Ff(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Ff(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch(e){return!1}}var Il=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return h.push(u,d),this},this.removeHandler=function(u){let d=h.indexOf(u);return d!==-1&&h.splice(d,2),this},this.getHandler=function(u){for(let d=0,c=h.length;d<c;d+=2){let f=h[d],p=h[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Pp=new Il,hi=class{constructor(e){this.manager=e!==void 0?e:Pp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};hi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Mi={},Gh=class extends Error{constructor(e,t){super(e),this.response=t}},vr=class extends hi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=si.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Mi[e]!==void 0){Mi[e].push({onLoad:t,onProgress:n,onError:s});return}Mi[e]=[],Mi[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(h=>{if(h.status===200||h.status===0){if(h.status===0&&He("FileLoader: HTTP Status 0 received."),typeof ReadableStream=="undefined"||h.body===void 0||h.body.getReader===void 0)return h;let u=Mi[e],d=h.body.getReader(),c=h.headers.get("X-File-Size")||h.headers.get("Content-Length"),f=c?parseInt(c):0,p=f!==0,x=0,m=new ReadableStream({start(g){E();function E(){d.read().then(({done:S,value:_})=>{if(S)g.close();else{x+=_.byteLength;let A=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let b=0,M=u.length;b<M;b++){let y=u[b];y.onProgress&&y.onProgress(A)}g.enqueue(_),E()}},S=>{g.error(S)})}}});return new Response(m)}else throw new Gh(`fetch for "${h.url}" responded with ${h.status}: ${h.statusText}`,h)}).then(h=>{switch(l){case"arraybuffer":return h.arrayBuffer();case"blob":return h.blob();case"document":return h.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return h.json();default:if(a==="")return h.text();{let d=/charset="?([^;"\s]*)"?/i.exec(a),c=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(c);return h.arrayBuffer().then(p=>f.decode(p))}}}).then(h=>{si.add(`file:${e}`,h);let u=Mi[e];delete Mi[e];for(let d=0,c=u.length;d<c;d++){let f=u[d];f.onLoad&&f.onLoad(h)}}).catch(h=>{let u=Mi[e];if(u===void 0)throw this.manager.itemError(e),h;delete Mi[e];for(let d=0,c=u.length;d<c;d++){let f=u[d];f.onError&&f.onError(h)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Qs=new WeakMap,Pl=class extends hi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=si.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let d=Qs.get(o);d===void 0&&(d=[],Qs.set(o,d)),d.push({onLoad:t,onError:s})}return o}let a=rr("img");function l(){u(),t&&t(this);let d=Qs.get(this)||[];for(let c=0;c<d.length;c++){let f=d[c];f.onLoad&&f.onLoad(this)}Qs.delete(this),r.manager.itemEnd(e)}function h(d){u(),s&&s(d),si.remove(`image:${e}`);let c=Qs.get(this)||[];for(let f=0;f<c.length;f++){let p=c[f];p.onError&&p.onError(d)}Qs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",h,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),si.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var ko=class extends hi{constructor(e){super(e)}load(e,t,n,s){let r=new $t,o=new Pl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},bs=class extends Nt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ae(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ho=class extends bs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ae(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ch=new nt,Of=new D,Bf=new D,Go=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=vn,this.map=null,this.mapPass=null,this.matrix=new nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ur,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Of.setFromMatrixPosition(e.matrixWorld),t.position.copy(Of),Bf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Bf),t.updateMatrixWorld(),Ch.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ch,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===sr||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ch)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ja=new D,Qa=new wn,ni=new D,Vo=class extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nt,this.projectionMatrix=new nt,this.projectionMatrixInverse=new nt,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ja,Qa,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ja,Qa,ni.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ja,Qa,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ja,Qa,ni.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ki=new D,kf=new de,Hf=new de,Kt=class extends Vo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ps*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(so*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ps*2*Math.atan(Math.tan(so*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ki.x,ki.y).multiplyScalar(-e/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ki.x,ki.y).multiplyScalar(-e/ki.z)}getViewSize(e,t){return this.getViewBounds(e,kf,Hf),t.subVectors(Hf,kf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(so*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/h,s*=o.width/l,n*=o.height/h}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Vh=class extends Go{constructor(){super(new Kt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ps*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Wo=class extends bs{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Vh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Wh=class extends Go{constructor(){super(new Kt(90,1,.5,500)),this.isPointLightShadow=!0}},Es=class extends bs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Wh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ui=class extends Vo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Xh=class extends Go{constructor(){super(new ui(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zi=class extends bs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.shadow=new Xh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ci=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Ih=new WeakMap,Xo=class extends hi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap=="undefined"&&He("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch=="undefined"&&He("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=si.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(h=>{Ih.has(o)===!0?(s&&s(Ih.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(h),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(h){return h.blob()}).then(function(h){return createImageBitmap(h,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(h){si.add(`image-bitmap:${e}`,h),t&&t(h),r.manager.itemEnd(e)}).catch(function(h){s&&s(h),Ih.set(l,h),si.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});si.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var er=-90,tr=1,Ll=class extends Nt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Kt(er,tr,e,t);s.layers=this.layers,this.add(s);let r=new Kt(er,tr,e,t);r.layers=this.layers,this.add(r);let o=new Kt(er,tr,e,t);o.layers=this.layers,this.add(o);let a=new Kt(er,tr,e,t);a.layers=this.layers,this.add(a);let l=new Kt(er,tr,e,t);l.layers=this.layers,this.add(l);let h=new Kt(er,tr,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let h of t)this.remove(h);if(e===qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===sr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,h,u]=this.children,d=e.getRenderTarget(),c=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,c,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Dl=class extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},qo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Jg.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Jg(){this._document.hidden===!1&&this.reset()}var cu="\\[\\]\\.:\\/",$g=new RegExp("["+cu+"]","g"),hu="[^"+cu+"]",jg="[^"+cu.replace("\\.","")+"]",Qg=/((?:WC+[\/:])*)/.source.replace("WC",hu),ex=/(WCOD+)?/.source.replace("WCOD",jg),tx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hu),nx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hu),ix=new RegExp("^"+Qg+ex+tx+nx+"$"),sx=["material","materials","bones","map"],qh=class{constructor(e,t,n){let s=n||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},It=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($g,"")}static parseTrackName(e){let t=ix.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);sx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){He("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){$e("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){$e("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===h){h=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){$e("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){$e("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){$e("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let o=e[s];if(o===void 0){let h=t.nodeName;$e("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=qh;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fE=new Float32Array(1);var gu=class gu{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};gu.prototype.isMatrix2=!0;var Yh=gu;function uu(i,e,t,n){let s=rx(n);switch(t){case nu:return i*e;case Gl:return i*e/s.components*s.byteLength;case Vl:return i*e/s.components*s.byteLength;case $i:return i*e*2/s.components*s.byteLength;case Wl:return i*e*2/s.components*s.byteLength;case iu:return i*e*3/s.components*s.byteLength;case Pn:return i*e*4/s.components*s.byteLength;case Xl:return i*e*4/s.components*s.byteLength;case ea:case ta:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case na:case ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yl:case Kl:return Math.max(i,16)*Math.max(e,8)/4;case ql:case Zl:return Math.max(i,8)*Math.max(e,8)/2;case Jl:case $l:case Ql:case ec:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case jl:case sa:case tc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ic:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case sc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case rc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case oc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ac:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case lc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case cc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case hc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case uc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case dc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case fc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case pc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case mc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case gc:case xc:case yc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case _c:case vc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ra:case Mc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function rx(i){switch(i){case vn:case jh:return{byteLength:1,components:1};case Er:case Qh:case hn:return{byteLength:2,components:1};case kl:case Hl:return{byteLength:2,components:4};case Jn:case Bl:case In:return{byteLength:4,components:1};case eu:case tu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"185"}}));typeof window!="undefined"&&(window.__THREE__?He("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="185");function em(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function ax(i){let e=new WeakMap;function t(a,l){let h=a.array,u=a.usage,d=h.byteLength,c=i.createBuffer();i.bindBuffer(l,c),i.bufferData(l,h,u),a.onUploadCallback();let f;if(h instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array!="undefined"&&h instanceof Float16Array)f=i.HALF_FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=i.SHORT;else if(h instanceof Uint32Array)f=i.UNSIGNED_INT;else if(h instanceof Int32Array)f=i.INT;else if(h instanceof Int8Array)f=i.BYTE;else if(h instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:c,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,h){let u=l.array,d=l.updateRanges;if(i.bindBuffer(h,a),d.length===0)i.bufferSubData(h,0,u);else{d.sort((f,p)=>f.start-p.start);let c=0;for(let f=1;f<d.length;f++){let p=d[c],x=d[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++c,d[c]=x)}d.length=c+1;for(let f=0,p=d.length;f<p;f++){let x=d[f];i.bufferSubData(h,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=e.get(a);if(h===void 0)e.set(a,t(a,l));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,l),h.version=a.version}}return{get:s,remove:r,update:o}}var lx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cx=`#ifdef USE_ALPHAHASH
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
#endif`,hx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ux=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,px=`#ifdef USE_AOMAP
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
#endif`,mx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gx=`#ifdef USE_BATCHING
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
#endif`,xx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_x=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mx=`#ifdef USE_IRIDESCENCE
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
#endif`,bx=`#ifdef USE_BUMPMAP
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
#endif`,Ex=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ax=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Rx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Cx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ix=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Px=`#define PI 3.141592653589793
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
} // validated`,Lx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Dx=`vec3 transformedNormal = objectNormal;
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
#endif`,Nx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ux=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ox="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kx=`#ifdef USE_ENVMAP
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
#endif`,Hx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Gx=`#ifdef USE_ENVMAP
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
#endif`,Vx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wx=`#ifdef USE_ENVMAP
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
#endif`,Xx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kx=`#ifdef USE_GRADIENTMAP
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
}`,Jx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$x=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ey=`#ifdef USE_ENVMAP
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
#endif`,ty=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ny=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,iy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ry=`PhysicalMaterial material;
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
#endif`,oy=`uniform sampler2D dfgLUT;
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
}`,ay=`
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
#endif`,ly=`#if defined( RE_IndirectDiffuse )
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
#endif`,cy=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hy=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,uy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,py=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,my=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yy=`#if defined( USE_POINTS_UV )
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
#endif`,_y=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,My=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,by=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ey=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sy=`#ifdef USE_MORPHTARGETS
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
#endif`,Ty=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ay=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ry=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Iy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Py=`#ifdef USE_NORMALMAP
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
#endif`,Ly=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ny=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Uy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Oy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,By=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ky=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Yy=`float getShadowMask() {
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
}`,Zy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ky=`#ifdef USE_SKINNING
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
#endif`,Jy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$y=`#ifdef USE_SKINNING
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
#endif`,jy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,e_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,t_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,n_=`#ifdef USE_TRANSMISSION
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
#endif`,i_=`#ifdef USE_TRANSMISSION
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
#endif`,s_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,l_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,c_=`uniform sampler2D t2D;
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
}`,h_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,d_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p_=`#include <common>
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
}`,m_=`#if DEPTH_PACKING == 3200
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
}`,g_=`#define DISTANCE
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
}`,x_=`#define DISTANCE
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
}`,y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,__=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v_=`uniform float scale;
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
}`,M_=`uniform vec3 diffuse;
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
}`,b_=`#include <common>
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
}`,E_=`uniform vec3 diffuse;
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
}`,S_=`#define LAMBERT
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
}`,T_=`#define LAMBERT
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
}`,w_=`#define MATCAP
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
}`,A_=`#define MATCAP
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
}`,R_=`#define NORMAL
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
}`,C_=`#define NORMAL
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
}`,I_=`#define PHONG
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
}`,P_=`#define PHONG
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
}`,L_=`#define STANDARD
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
}`,D_=`#define STANDARD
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
}`,N_=`#define TOON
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
}`,U_=`#define TOON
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
}`,z_=`uniform float size;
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
}`,F_=`uniform vec3 diffuse;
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
}`,O_=`#include <common>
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
}`,B_=`uniform vec3 color;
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
}`,k_=`uniform float rotation;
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
}`,H_=`uniform vec3 diffuse;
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
}`,ht={alphahash_fragment:lx,alphahash_pars_fragment:cx,alphamap_fragment:hx,alphamap_pars_fragment:ux,alphatest_fragment:dx,alphatest_pars_fragment:fx,aomap_fragment:px,aomap_pars_fragment:mx,batching_pars_vertex:gx,batching_vertex:xx,begin_vertex:yx,beginnormal_vertex:_x,bsdfs:vx,iridescence_fragment:Mx,bumpmap_pars_fragment:bx,clipping_planes_fragment:Ex,clipping_planes_pars_fragment:Sx,clipping_planes_pars_vertex:Tx,clipping_planes_vertex:wx,color_fragment:Ax,color_pars_fragment:Rx,color_pars_vertex:Cx,color_vertex:Ix,common:Px,cube_uv_reflection_fragment:Lx,defaultnormal_vertex:Dx,displacementmap_pars_vertex:Nx,displacementmap_vertex:Ux,emissivemap_fragment:zx,emissivemap_pars_fragment:Fx,colorspace_fragment:Ox,colorspace_pars_fragment:Bx,envmap_fragment:kx,envmap_common_pars_fragment:Hx,envmap_pars_fragment:Gx,envmap_pars_vertex:Vx,envmap_physical_pars_fragment:ey,envmap_vertex:Wx,fog_vertex:Xx,fog_pars_vertex:qx,fog_fragment:Yx,fog_pars_fragment:Zx,gradientmap_pars_fragment:Kx,lightmap_pars_fragment:Jx,lights_lambert_fragment:$x,lights_lambert_pars_fragment:jx,lights_pars_begin:Qx,lights_toon_fragment:ty,lights_toon_pars_fragment:ny,lights_phong_fragment:iy,lights_phong_pars_fragment:sy,lights_physical_fragment:ry,lights_physical_pars_fragment:oy,lights_fragment_begin:ay,lights_fragment_maps:ly,lights_fragment_end:cy,lightprobes_pars_fragment:hy,logdepthbuf_fragment:uy,logdepthbuf_pars_fragment:dy,logdepthbuf_pars_vertex:fy,logdepthbuf_vertex:py,map_fragment:my,map_pars_fragment:gy,map_particle_fragment:xy,map_particle_pars_fragment:yy,metalnessmap_fragment:_y,metalnessmap_pars_fragment:vy,morphinstance_vertex:My,morphcolor_vertex:by,morphnormal_vertex:Ey,morphtarget_pars_vertex:Sy,morphtarget_vertex:Ty,normal_fragment_begin:wy,normal_fragment_maps:Ay,normal_pars_fragment:Ry,normal_pars_vertex:Cy,normal_vertex:Iy,normalmap_pars_fragment:Py,clearcoat_normal_fragment_begin:Ly,clearcoat_normal_fragment_maps:Dy,clearcoat_pars_fragment:Ny,iridescence_pars_fragment:Uy,opaque_fragment:zy,packing:Fy,premultiplied_alpha_fragment:Oy,project_vertex:By,dithering_fragment:ky,dithering_pars_fragment:Hy,roughnessmap_fragment:Gy,roughnessmap_pars_fragment:Vy,shadowmap_pars_fragment:Wy,shadowmap_pars_vertex:Xy,shadowmap_vertex:qy,shadowmask_pars_fragment:Yy,skinbase_vertex:Zy,skinning_pars_vertex:Ky,skinning_vertex:Jy,skinnormal_vertex:$y,specularmap_fragment:jy,specularmap_pars_fragment:Qy,tonemapping_fragment:e_,tonemapping_pars_fragment:t_,transmission_fragment:n_,transmission_pars_fragment:i_,uv_pars_fragment:s_,uv_pars_vertex:r_,uv_vertex:o_,worldpos_vertex:a_,background_vert:l_,background_frag:c_,backgroundCube_vert:h_,backgroundCube_frag:u_,cube_vert:d_,cube_frag:f_,depth_vert:p_,depth_frag:m_,distance_vert:g_,distance_frag:x_,equirect_vert:y_,equirect_frag:__,linedashed_vert:v_,linedashed_frag:M_,meshbasic_vert:b_,meshbasic_frag:E_,meshlambert_vert:S_,meshlambert_frag:T_,meshmatcap_vert:w_,meshmatcap_frag:A_,meshnormal_vert:R_,meshnormal_frag:C_,meshphong_vert:I_,meshphong_frag:P_,meshphysical_vert:L_,meshphysical_frag:D_,meshtoon_vert:N_,meshtoon_frag:U_,points_vert:z_,points_frag:F_,shadow_vert:O_,shadow_frag:B_,sprite_vert:k_,sprite_frag:H_},we={common:{diffuse:{value:new Ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new D},probesMax:{value:new D},probesResolution:{value:new D}},points:{diffuse:{value:new Ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new Ae(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},fi={basic:{uniforms:un([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:un([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ae(0)},envMapIntensity:{value:1}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:un([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ae(0)},specular:{value:new Ae(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:un([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:un([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Ae(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:un([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:un([we.points,we.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:un([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:un([we.common,we.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:un([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:un([we.sprite,we.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distance:{uniforms:un([we.common,we.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distance_vert,fragmentShader:ht.distance_frag},shadow:{uniforms:un([we.lights,we.fog,{color:{value:new Ae(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};fi.physical={uniforms:un([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new Ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new Ae(0)},specularColor:{value:new Ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};var Sc={r:0,b:0,g:0},G_=new nt,tm=new tt;tm.set(-1,0,0,0,1,0,0,0,1);function V_(i,e,t,n,s,r){let o=new Ae(0),a=s===!0?0:1,l,h,u=null,d=0,c=null;function f(E){let S=E.isScene===!0?E.background:null;if(S&&S.isTexture){let _=E.backgroundBlurriness>0;S=e.get(S,_)}return S}function p(E){let S=!1,_=f(E);_===null?m(o,a):_&&_.isColor&&(m(_,1),S=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(E,S){let _=f(S);_&&(_.isCubeTexture||_.mapping===Qo)?(h===void 0&&(h=new O(new gt(1,1,1),new Dt({name:"BackgroundCubeMaterial",uniforms:Rs(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,b,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(G_.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(tm),h.material.toneMapped=at.getTransfer(_.colorSpace)!==vt,(u!==_||d!==_.version||c!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,c=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new O(new Ms(2,2),new Dt({name:"BackgroundMaterial",uniforms:Rs(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=at.getTransfer(_.colorSpace)!==vt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||c!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,d=_.version,c=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function m(E,S){E.getRGB(Sc,lu(i)),t.buffers.color.setClear(Sc.r,Sc.g,Sc.b,S,r)}function g(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(E,S=1){o.set(E),a=S,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,m(o,a)},render:p,addToRenderList:x,dispose:g}}function W_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=c(null),r=s,o=!1;function a(P,N,Y,te,V){let j=!1,C=d(P,te,Y,N);r!==C&&(r=C,h(r.object)),j=f(P,te,Y,V),j&&p(P,te,Y,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,_(P,N,Y,te),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return i.createVertexArray()}function h(P){return i.bindVertexArray(P)}function u(P){return i.deleteVertexArray(P)}function d(P,N,Y,te){let V=te.wireframe===!0,j=n[N.id];j===void 0&&(j={},n[N.id]=j);let C=P.isInstancedMesh===!0?P.id:0,z=j[C];z===void 0&&(z={},j[C]=z);let G=z[Y.id];G===void 0&&(G={},z[Y.id]=G);let re=G[V];return re===void 0&&(re=c(l()),G[V]=re),re}function c(P){let N=[],Y=[],te=[];for(let V=0;V<t;V++)N[V]=0,Y[V]=0,te[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:Y,attributeDivisors:te,object:P,attributes:{},index:null}}function f(P,N,Y,te){let V=r.attributes,j=N.attributes,C=0,z=Y.getAttributes();for(let G in z)if(z[G].location>=0){let ae=V[G],$=j[G];if($===void 0&&(G==="instanceMatrix"&&P.instanceMatrix&&($=P.instanceMatrix),G==="instanceColor"&&P.instanceColor&&($=P.instanceColor)),ae===void 0||ae.attribute!==$||$&&ae.data!==$.data)return!0;C++}return r.attributesNum!==C||r.index!==te}function p(P,N,Y,te){let V={},j=N.attributes,C=0,z=Y.getAttributes();for(let G in z)if(z[G].location>=0){let ae=j[G];ae===void 0&&(G==="instanceMatrix"&&P.instanceMatrix&&(ae=P.instanceMatrix),G==="instanceColor"&&P.instanceColor&&(ae=P.instanceColor));let $={};$.attribute=ae,ae&&ae.data&&($.data=ae.data),V[G]=$,C++}r.attributes=V,r.attributesNum=C,r.index=te}function x(){let P=r.newAttributes;for(let N=0,Y=P.length;N<Y;N++)P[N]=0}function m(P){g(P,0)}function g(P,N){let Y=r.newAttributes,te=r.enabledAttributes,V=r.attributeDivisors;Y[P]=1,te[P]===0&&(i.enableVertexAttribArray(P),te[P]=1),V[P]!==N&&(i.vertexAttribDivisor(P,N),V[P]=N)}function E(){let P=r.newAttributes,N=r.enabledAttributes;for(let Y=0,te=N.length;Y<te;Y++)N[Y]!==P[Y]&&(i.disableVertexAttribArray(Y),N[Y]=0)}function S(P,N,Y,te,V,j,C){C===!0?i.vertexAttribIPointer(P,N,Y,V,j):i.vertexAttribPointer(P,N,Y,te,V,j)}function _(P,N,Y,te){x();let V=te.attributes,j=Y.getAttributes(),C=N.defaultAttributeValues;for(let z in j){let G=j[z];if(G.location>=0){let re=V[z];if(re===void 0&&(z==="instanceMatrix"&&P.instanceMatrix&&(re=P.instanceMatrix),z==="instanceColor"&&P.instanceColor&&(re=P.instanceColor)),re!==void 0){let ae=re.normalized,$=re.itemSize,pe=e.get(re);if(pe===void 0)continue;let ce=pe.buffer,Ce=pe.type,ee=pe.bytesPerElement,oe=Ce===i.INT||Ce===i.UNSIGNED_INT||re.gpuType===Bl;if(re.isInterleavedBufferAttribute){let ue=re.data,be=ue.stride,ye=re.offset;if(ue.isInstancedInterleavedBuffer){for(let L=0;L<G.locationSize;L++)g(G.location+L,ue.meshPerAttribute);P.isInstancedMesh!==!0&&te._maxInstanceCount===void 0&&(te._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let L=0;L<G.locationSize;L++)m(G.location+L);i.bindBuffer(i.ARRAY_BUFFER,ce);for(let L=0;L<G.locationSize;L++)S(G.location+L,$/G.locationSize,Ce,ae,be*ee,(ye+$/G.locationSize*L)*ee,oe)}else{if(re.isInstancedBufferAttribute){for(let ue=0;ue<G.locationSize;ue++)g(G.location+ue,re.meshPerAttribute);P.isInstancedMesh!==!0&&te._maxInstanceCount===void 0&&(te._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let ue=0;ue<G.locationSize;ue++)m(G.location+ue);i.bindBuffer(i.ARRAY_BUFFER,ce);for(let ue=0;ue<G.locationSize;ue++)S(G.location+ue,$/G.locationSize,Ce,ae,$*ee,$/G.locationSize*ue*ee,oe)}}else if(C!==void 0){let ae=C[z];if(ae!==void 0)switch(ae.length){case 2:i.vertexAttrib2fv(G.location,ae);break;case 3:i.vertexAttrib3fv(G.location,ae);break;case 4:i.vertexAttrib4fv(G.location,ae);break;default:i.vertexAttrib1fv(G.location,ae)}}}}E()}function A(){T();for(let P in n){let N=n[P];for(let Y in N){let te=N[Y];for(let V in te){let j=te[V];for(let C in j)u(j[C].object),delete j[C];delete te[V]}}delete n[P]}}function b(P){if(n[P.id]===void 0)return;let N=n[P.id];for(let Y in N){let te=N[Y];for(let V in te){let j=te[V];for(let C in j)u(j[C].object),delete j[C];delete te[V]}}delete n[P.id]}function M(P){for(let N in n){let Y=n[N];for(let te in Y){let V=Y[te];if(V[P.id]===void 0)continue;let j=V[P.id];for(let C in j)u(j[C].object),delete j[C];delete V[P.id]}}}function y(P){for(let N in n){let Y=n[N],te=P.isInstancedMesh===!0?P.id:0,V=Y[te];if(V!==void 0){for(let j in V){let C=V[j];for(let z in C)u(C[z].object),delete C[z];delete V[j]}delete Y[te],Object.keys(Y).length===0&&delete n[N]}}}function T(){R(),o=!0,r!==s&&(r=s,h(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfObject:y,releaseStatesOfProgram:M,initAttributes:x,enableAttribute:m,disableUnusedAttributes:E}}function X_(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let c=0;for(let f=0;f<u;f++)c+=h[f];t.update(c,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function q_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let M=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(M){return!(M!==Pn&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(M){let y=M===hn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==vn&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&M!==In&&!y)}function l(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",u=l(h);u!==h&&(He("WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let d=t.logarithmicDepthBuffer===!0,c=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&c===!1&&He("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:d,reversedDepthBuffer:c,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:E,maxVaryings:S,maxFragmentUniforms:_,maxSamples:A,samples:b}}function Y_(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ii,a=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,c){let f=d.length!==0||c||n!==0||s;return s=c,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,c){t=u(d,c,0)},this.setState=function(d,c,f){let p=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,g=i.get(d);if(!s||p===null||p.length===0||r&&!m)r?u(null):h();else{let E=r?0:n,S=E*4,_=g.clippingState||null;l.value=_,_=u(p,c,S,f);for(let A=0;A!==S;++A)_[A]=t[A];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=E}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,c,f,p){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,E=c.matrixWorldInverse;a.getNormalMatrix(E),(m===null||m.length<g)&&(m=new Float32Array(g));for(let S=0,_=f;S!==x;++S,_+=4)o.copy(d[S]).applyMatrix4(E,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var ji=4,Lp=[.125,.215,.35,.446,.526,.582],Cs=20,Z_=256,la=new ui,Dp=new Ae,xu=null,yu=0,_u=0,vu=!1,K_=new D,wc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=K_}=r;xu=this._renderer.getRenderTarget(),yu=this._renderer.getActiveCubeFace(),_u=this._renderer.getActiveMipmapLevel(),vu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Up(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(xu,yu,_u),this._renderer.xr.enabled=vu,e.scissorTest=!1,Ar(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ki||e.mapping===ws?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),xu=this._renderer.getRenderTarget(),yu=this._renderer.getActiveCubeFace(),_u=this._renderer.getActiveMipmapLevel(),vu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Xt,minFilter:Xt,generateMipmaps:!1,type:hn,format:Pn,colorSpace:mn,depthBuffer:!1},s=Np(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Np(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=J_(r)),this._blurMaterial=j_(r,e,t),this._ggxMaterial=$_(r,e,t)}return s}_compileMaterial(e){let t=new O(new wt,e);this._renderer.compile(t,la)}_sceneToCubeUV(e,t,n,s,r){let l=new Kt(90,1,t,n),h=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,c=d.autoClear,f=d.toneMapping;d.getClearColor(Dp),d.toneMapping=Zn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new O(new gt,new Qe({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,m=x.material,g=!1,E=e.background;E?E.isColor&&(m.color.copy(E),e.background=null,g=!0):(m.color.copy(Dp),g=!0);for(let S=0;S<6;S++){let _=S%3;_===0?(l.up.set(0,h[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[S],r.y,r.z)):_===1?(l.up.set(0,0,h[S]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[S],r.z)):(l.up.set(0,h[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[S]));let A=this._cubeSize;Ar(s,_*A,S>2?A:0,A,A),d.setRenderTarget(s),g&&d.render(x,l),d.render(e,l)}d.toneMapping=f,d.autoClear=c,e.background=E}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ki||e.mapping===ws;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=zp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Up());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Ar(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,la)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;let l=o.uniforms,h=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),d=Math.sqrt(h*h-u*u),c=0+h*1.25,f=d*c,{_lodMax:p}=this,x=this._sizeLods[n],m=3*x*(n>p-ji?n-p+ji:0),g=4*(this._cubeSize-x);l.envMap.value=e.texture,l.roughness.value=f,l.mipInt.value=p-t,Ar(r,m,g,3*x,2*x),s.setRenderTarget(r),s.render(a,la),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=p-n,Ar(e,m,g,3*x,2*x),s.setRenderTarget(e),s.render(a,la)}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&$e("blur direction must be either latitudinal or longitudinal!");let u=3,d=this._lodMeshes[s];d.material=h;let c=h.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Cs-1),x=r/p,m=isFinite(r)?1+Math.floor(u*x):Cs;m>Cs&&He(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Cs}`);let g=[],E=0;for(let M=0;M<Cs;++M){let y=M/x,T=Math.exp(-y*y/2);g.push(T),M===0?E+=T:M<m&&(E+=2*T)}for(let M=0;M<g.length;M++)g[M]=g[M]/E;c.envMap.value=e.texture,c.samples.value=m,c.weights.value=g,c.latitudinal.value=o==="latitudinal",a&&(c.poleAxis.value=a);let{_lodMax:S}=this;c.dTheta.value=p,c.mipInt.value=S-n;let _=this._sizeLods[s],A=3*_*(s>S-ji?s-S+ji:0),b=4*(this._cubeSize-_);Ar(t,A,b,3*_,2*_),l.setRenderTarget(t),l.render(d,la)}};function J_(i){let e=[],t=[],n=[],s=i,r=i-ji+1+Lp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-ji?l=Lp[o-i+ji-1]:o===0&&(l=0),t.push(l);let h=1/(a-2),u=-h,d=1+h,c=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,p=6,x=3,m=2,g=1,E=new Float32Array(x*p*f),S=new Float32Array(m*p*f),_=new Float32Array(g*p*f);for(let b=0;b<f;b++){let M=b%3*2/3-1,y=b>2?0:-1,T=[M,y,0,M+2/3,y,0,M+2/3,y+1,0,M,y,0,M+2/3,y+1,0,M,y+1,0];E.set(T,x*p*b),S.set(c,m*p*b);let R=[b,b,b,b,b,b];_.set(R,g*p*b)}let A=new wt;A.setAttribute("position",new Ut(E,x)),A.setAttribute("uv",new Ut(S,m)),A.setAttribute("faceIndex",new Ut(_,g)),n.push(new O(A,null)),s>ji&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Np(i,e,t){let n=new jt(i,e,t);return n.texture.mapping=Qo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ar(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function $_(i,e,t){return new Dt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Z_,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Cc(),fragmentShader:`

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
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function j_(i,e,t){let n=new Float32Array(Cs),s=new D(0,1,0);return new Dt({name:"SphericalGaussianBlur",defines:{n:Cs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Cc(),fragmentShader:`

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
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function Up(){return new Dt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Cc(),fragmentShader:`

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
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function zp(){return new Dt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Cc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function Cc(){return`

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
	`}var Ac=class extends jt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new So(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new gt(5,5,5),r=new Dt({name:"CubemapFromEquirect",uniforms:Rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:Fn});r.uniforms.tEquirect.value=t;let o=new O(s,r),a=t.minFilter;return t.minFilter===Kn&&(t.minFilter=Xt),new Ll(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}};function Q_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(c,f=!1){return c==null?null:f?o(c):r(c)}function r(c){if(c&&c.isTexture){let f=c.mapping;if(f===zl||f===Fl)if(e.has(c)){let p=e.get(c).texture;return a(p,c.mapping)}else{let p=c.image;if(p&&p.height>0){let x=new Ac(p.height);return x.fromEquirectangularTexture(i,c),e.set(c,x),c.addEventListener("dispose",h),a(x.texture,c.mapping)}else return null}}return c}function o(c){if(c&&c.isTexture){let f=c.mapping,p=f===zl||f===Fl,x=f===Ki||f===ws;if(p||x){let m=t.get(c),g=m!==void 0?m.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==g)return n===null&&(n=new wc(i)),m=p?n.fromEquirectangular(c,m):n.fromCubemap(c,m),m.texture.pmremVersion=c.pmremVersion,t.set(c,m),m.texture;if(m!==void 0)return m.texture;{let E=c.image;return p&&E&&E.height>0||x&&E&&l(E)?(n===null&&(n=new wc(i)),m=p?n.fromEquirectangular(c):n.fromCubemap(c),m.texture.pmremVersion=c.pmremVersion,t.set(c,m),c.addEventListener("dispose",u),m.texture):null}}}return c}function a(c,f){return f===zl?c.mapping=Ki:f===Fl&&(c.mapping=ws),c}function l(c){let f=0,p=6;for(let x=0;x<p;x++)c[x]!==void 0&&f++;return f===p}function h(c){let f=c.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(c){let f=c.target;f.removeEventListener("dispose",u);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function ev(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&cs("WebGLRenderer: "+n+" extension not supported."),s}}}function tv(i,e,t,n){let s={},r=new WeakMap;function o(d){let c=d.target;c.index!==null&&e.remove(c.index);for(let p in c.attributes)e.remove(c.attributes[p]);c.removeEventListener("dispose",o),delete s[c.id];let f=r.get(c);f&&(e.remove(f),r.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function a(d,c){return s[c.id]===!0||(c.addEventListener("dispose",o),s[c.id]=!0,t.memory.geometries++),c}function l(d){let c=d.attributes;for(let f in c)e.update(c[f],i.ARRAY_BUFFER)}function h(d){let c=[],f=d.index,p=d.attributes.position,x=0;if(p===void 0)return;if(f!==null){let E=f.array;x=f.version;for(let S=0,_=E.length;S<_;S+=3){let A=E[S+0],b=E[S+1],M=E[S+2];c.push(A,b,b,M,M,A)}}else{let E=p.array;x=p.version;for(let S=0,_=E.length/3-1;S<_;S+=3){let A=S+0,b=S+1,M=S+2;c.push(A,b,b,M,M,A)}}let m=new(p.count>=65535?go:mo)(c,1);m.version=x;let g=r.get(d);g&&e.remove(g),r.set(d,m)}function u(d){let c=r.get(d);if(c){let f=d.index;f!==null&&c.version<f.version&&h(d)}else h(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:u}}function nv(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,c){i.drawElements(n,c,r,d*o),t.update(c,n,1)}function h(d,c,f){f!==0&&(i.drawElementsInstanced(n,c,r,d*o,f),t.update(c,n,f))}function u(d,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,c,0,r,d,0,f);let x=0;for(let m=0;m<f;m++)x+=c[m];t.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=u}function iv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:$e("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function sv(i,e,t){let n=new WeakMap,s=new Mt;function r(o,a,l){let h=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,c=n.get(a);if(c===void 0||c.count!==d){let T=function(){M.dispose(),n.delete(a),a.removeEventListener("dispose",T)};c!==void 0&&c.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],S=0;f===!0&&(S=1),p===!0&&(S=2),x===!0&&(S=3);let _=a.attributes.position.count*S,A=1;_>e.maxTextureSize&&(A=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let b=new Float32Array(_*A*4*d),M=new ho(b,_,A,d);M.type=In,M.needsUpdate=!0;let y=S*4;for(let R=0;R<d;R++){let P=m[R],N=g[R],Y=E[R],te=_*A*4*R;for(let V=0;V<P.count;V++){let j=V*y;f===!0&&(s.fromBufferAttribute(P,V),b[te+j+0]=s.x,b[te+j+1]=s.y,b[te+j+2]=s.z,b[te+j+3]=0),p===!0&&(s.fromBufferAttribute(N,V),b[te+j+4]=s.x,b[te+j+5]=s.y,b[te+j+6]=s.z,b[te+j+7]=0),x===!0&&(s.fromBufferAttribute(Y,V),b[te+j+8]=s.x,b[te+j+9]=s.y,b[te+j+10]=s.z,b[te+j+11]=Y.itemSize===4?s.w:1)}}c={count:d,texture:M,size:new de(_,A)},n.set(a,c),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<h.length;x++)f+=h[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",c.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",c.size)}return{update:r}}function rv(i,e,t,n,s){let r=new WeakMap;function o(h){let u=s.render.frame,d=h.geometry,c=e.get(h,d);if(r.get(c)!==u&&(e.update(c),r.set(c,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==u&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,u))),h.isSkinnedMesh){let f=h.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return c}function a(){r=new WeakMap}function l(h){let u=h.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var ov={[Yo]:"LINEAR_TONE_MAPPING",[Zo]:"REINHARD_TONE_MAPPING",[Ko]:"CINEON_TONE_MAPPING",[Ts]:"ACES_FILMIC_TONE_MAPPING",[$o]:"AGX_TONE_MAPPING",[jo]:"NEUTRAL_TONE_MAPPING",[Jo]:"CUSTOM_TONE_MAPPING"};function av(i,e,t,n,s,r){let o=new jt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,depthTexture:s?new Si(e,t):void 0}),a=new jt(e,t,{type:hn,depthBuffer:!1,stencilBuffer:!1}),l=new wt;l.setAttribute("position",new it([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new it([0,2,0,0,2,0],2));let h=new _r({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new O(l,h),d=new ui(-1,1,1,-1,0,1),c=null,f=null,p=!1,x,m=null,g=[],E=!1;this.setSize=function(S,_){o.setSize(S,_),a.setSize(S,_);for(let A=0;A<g.length;A++){let b=g[A];b.setSize&&b.setSize(S,_)}},this.setEffects=function(S){g=S,E=g.length>0&&g[0].isRenderPass===!0;let _=o.width,A=o.height;for(let b=0;b<g.length;b++){let M=g[b];M.setSize&&M.setSize(_,A)}},this.begin=function(S,_){if(p||S.toneMapping===Zn&&g.length===0)return!1;if(m=_,_!==null){let A=_.width,b=_.height;(o.width!==A||o.height!==b)&&this.setSize(A,b)}return E===!1&&S.setRenderTarget(o),x=S.toneMapping,S.toneMapping=Zn,!0},this.hasRenderPass=function(){return E},this.end=function(S,_){S.toneMapping=x,p=!0;let A=o,b=a;for(let M=0;M<g.length;M++){let y=g[M];if(y.enabled!==!1&&(y.render(S,b,A,_),y.needsSwap!==!1)){let T=A;A=b,b=T}}if(c!==S.outputColorSpace||f!==S.toneMapping){c=S.outputColorSpace,f=S.toneMapping,h.defines={},at.getTransfer(c)===vt&&(h.defines.SRGB_TRANSFER="");let M=ov[f];M&&(h.defines[M]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=A.texture,S.setRenderTarget(m),S.render(u,d),m=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.depthTexture&&o.depthTexture.dispose(),o.dispose(),a.dispose(),l.dispose(),h.dispose()}}var nm=new $t,Eu=new Si(1,1),im=new ho,sm=new fl,rm=new So,Fp=[],Op=[],Bp=new Float32Array(16),kp=new Float32Array(9),Hp=new Float32Array(4);function Cr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Fp[s];if(r===void 0&&(r=new Float32Array(s),Fp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Qt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function en(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ic(i,e){let t=Op[e];t===void 0&&(t=new Int32Array(e),Op[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function lv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function cv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2fv(this.addr,e),en(t,e)}}function hv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;i.uniform3fv(this.addr,e),en(t,e)}}function uv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4fv(this.addr,e),en(t,e)}}function dv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;Hp.set(n),i.uniformMatrix2fv(this.addr,!1,Hp),en(t,n)}}function fv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;kp.set(n),i.uniformMatrix3fv(this.addr,!1,kp),en(t,n)}}function pv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;Bp.set(n),i.uniformMatrix4fv(this.addr,!1,Bp),en(t,n)}}function mv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function gv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2iv(this.addr,e),en(t,e)}}function xv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3iv(this.addr,e),en(t,e)}}function yv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4iv(this.addr,e),en(t,e)}}function _v(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function vv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2uiv(this.addr,e),en(t,e)}}function Mv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3uiv(this.addr,e),en(t,e)}}function bv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4uiv(this.addr,e),en(t,e)}}function Ev(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Eu.compareFunction=t.isReversedDepthBuffer()?Ec:bc,r=Eu):r=nm,t.setTexture2D(e||r,s)}function Sv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||sm,s)}function Tv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||rm,s)}function wv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||im,s)}function Av(i){switch(i){case 5126:return lv;case 35664:return cv;case 35665:return hv;case 35666:return uv;case 35674:return dv;case 35675:return fv;case 35676:return pv;case 5124:case 35670:return mv;case 35667:case 35671:return gv;case 35668:case 35672:return xv;case 35669:case 35673:return yv;case 5125:return _v;case 36294:return vv;case 36295:return Mv;case 36296:return bv;case 35678:case 36198:case 36298:case 36306:case 35682:return Ev;case 35679:case 36299:case 36307:return Sv;case 35680:case 36300:case 36308:case 36293:return Tv;case 36289:case 36303:case 36311:case 36292:return wv}}function Rv(i,e){i.uniform1fv(this.addr,e)}function Cv(i,e){let t=Cr(e,this.size,2);i.uniform2fv(this.addr,t)}function Iv(i,e){let t=Cr(e,this.size,3);i.uniform3fv(this.addr,t)}function Pv(i,e){let t=Cr(e,this.size,4);i.uniform4fv(this.addr,t)}function Lv(i,e){let t=Cr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Dv(i,e){let t=Cr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Nv(i,e){let t=Cr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Uv(i,e){i.uniform1iv(this.addr,e)}function zv(i,e){i.uniform2iv(this.addr,e)}function Fv(i,e){i.uniform3iv(this.addr,e)}function Ov(i,e){i.uniform4iv(this.addr,e)}function Bv(i,e){i.uniform1uiv(this.addr,e)}function kv(i,e){i.uniform2uiv(this.addr,e)}function Hv(i,e){i.uniform3uiv(this.addr,e)}function Gv(i,e){i.uniform4uiv(this.addr,e)}function Vv(i,e,t){let n=this.cache,s=e.length,r=Ic(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Eu:o=nm;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Wv(i,e,t){let n=this.cache,s=e.length,r=Ic(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||sm,r[o])}function Xv(i,e,t){let n=this.cache,s=e.length,r=Ic(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||rm,r[o])}function qv(i,e,t){let n=this.cache,s=e.length,r=Ic(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||im,r[o])}function Yv(i){switch(i){case 5126:return Rv;case 35664:return Cv;case 35665:return Iv;case 35666:return Pv;case 35674:return Lv;case 35675:return Dv;case 35676:return Nv;case 5124:case 35670:return Uv;case 35667:case 35671:return zv;case 35668:case 35672:return Fv;case 35669:case 35673:return Ov;case 5125:return Bv;case 36294:return kv;case 36295:return Hv;case 36296:return Gv;case 35678:case 36198:case 36298:case 36306:case 35682:return Vv;case 35679:case 36299:case 36307:return Wv;case 35680:case 36300:case 36308:case 36293:return Xv;case 36289:case 36303:case 36311:case 36292:return qv}}var Su=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Av(t.type)}},Tu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Yv(t.type)}},wu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Mu=/(\w+)(\])?(\[|\.)?/g;function Gp(i,e){i.seq.push(e),i.map[e.id]=e}function Zv(i,e,t){let n=i.name,s=n.length;for(Mu.lastIndex=0;;){let r=Mu.exec(n),o=Mu.lastIndex,a=r[1],l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===s){Gp(t,h===void 0?new Su(a,i,e):new Tu(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new wu(a),Gp(t,d)),t=d}}}var Rr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Zv(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Vp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Kv=37297,Jv=0;function $v(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Wp=new tt;function jv(i){at._getMatrix(Wp,at.workingColorSpace,i);let e=`mat3( ${Wp.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(i)){case lo:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return He("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Xp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+$v(i.getShaderSource(e),a)}else return r}function Qv(i,e){let t=jv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var eM={[Yo]:"Linear",[Zo]:"Reinhard",[Ko]:"Cineon",[Ts]:"ACESFilmic",[$o]:"AgX",[jo]:"Neutral",[Jo]:"Custom"};function tM(i,e){let t=eM[e];return t===void 0?(He("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Tc=new D;function nM(){at.getLuminanceCoefficients(Tc);let i=Tc.x.toFixed(4),e=Tc.y.toFixed(4),t=Tc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function iM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ha).join(`
`)}function sM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function rM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ha(i){return i!==""}function qp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Yp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var oM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Au(i){return i.replace(oM,lM)}var aM=new Map;function lM(i,e){let t=ht[e];if(t===void 0){let n=aM.get(e);if(n!==void 0)t=ht[n],He('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Au(t)}var cM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zp(i){return i.replace(cM,hM)}function hM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Kp(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var uM={[Ss]:"SHADOWMAP_TYPE_PCF",[Mr]:"SHADOWMAP_TYPE_VSM"};function dM(i){return uM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var fM={[Ki]:"ENVMAP_TYPE_CUBE",[ws]:"ENVMAP_TYPE_CUBE",[Qo]:"ENVMAP_TYPE_CUBE_UV"};function pM(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":fM[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var mM={[ws]:"ENVMAP_MODE_REFRACTION"};function gM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":mM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var xM={[Ul]:"ENVMAP_BLENDING_MULTIPLY",[cp]:"ENVMAP_BLENDING_MIX",[hp]:"ENVMAP_BLENDING_ADD"};function yM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":xM[i.combine]||"ENVMAP_BLENDING_NONE"}function _M(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function vM(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=dM(t),h=pM(t),u=gM(t),d=yM(t),c=_M(t),f=iM(t),p=sM(r),x=s.createProgram(),m,g,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ha).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ha).join(`
`),g.length>0&&(g+=`
`)):(m=[Kp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ha).join(`
`),g=[Kp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",c?"#define CUBEUV_TEXEL_WIDTH "+c.texelWidth:"",c?"#define CUBEUV_TEXEL_HEIGHT "+c.texelHeight:"",c?"#define CUBEUV_MAX_MIP "+c.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zn?"#define TONE_MAPPING":"",t.toneMapping!==Zn?ht.tonemapping_pars_fragment:"",t.toneMapping!==Zn?tM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,Qv("linearToOutputTexel",t.outputColorSpace),nM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ha).join(`
`)),o=Au(o),o=qp(o,t),o=Yp(o,t),a=Au(a),a=qp(a,t),a=Yp(a,t),o=Zp(o),a=Zp(a),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===ru?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ru?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let S=E+m+o,_=E+g+a,A=Vp(s,s.VERTEX_SHADER,S),b=Vp(s,s.FRAGMENT_SHADER,_);s.attachShader(x,A),s.attachShader(x,b),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function M(P){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(x)||"",Y=s.getShaderInfoLog(A)||"",te=s.getShaderInfoLog(b)||"",V=N.trim(),j=Y.trim(),C=te.trim(),z=!0,G=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,A,b);else{let re=Xp(s,A,"vertex"),ae=Xp(s,b,"fragment");$e("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+V+`
`+re+`
`+ae)}else V!==""?He("WebGLProgram: Program Info Log:",V):(j===""||C==="")&&(G=!1);G&&(P.diagnostics={runnable:z,programLog:V,vertexShader:{log:j,prefix:m},fragmentShader:{log:C,prefix:g}})}s.deleteShader(A),s.deleteShader(b),y=new Rr(s,x),T=rM(s,x)}let y;this.getUniforms=function(){return y===void 0&&M(this),y};let T;this.getAttributes=function(){return T===void 0&&M(this),T};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(x,Kv)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Jv++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=b,this}var MM=0,Ru=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Cu(e),t.set(e,n)),n}},Cu=class{constructor(e){this.id=MM++,this.code=e,this.usedTimes=0}};function bM(i){return i===$i||i===sa||i===ra}function EM(i,e,t,n,s,r){let o=new uo,a=new Ru,l=new Set,h=[],u=new Map,d=n.logarithmicDepthBuffer,c=n.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return l.add(y),y===0?"uv":`uv${y}`}function x(y,T,R,P,N,Y){let te=P.fog,V=N.geometry,j=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?P.environment:null,C=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,z=e.get(y.envMap||j,C),G=z&&z.mapping===Qo?z.image.height:null,re=f[y.type];y.precision!==null&&(c=n.getMaxPrecision(y.precision),c!==y.precision&&He("WebGLProgram.getParameters:",y.precision,"not supported, using",c,"instead."));let ae=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,$=ae!==void 0?ae.length:0,pe=0;V.morphAttributes.position!==void 0&&(pe=1),V.morphAttributes.normal!==void 0&&(pe=2),V.morphAttributes.color!==void 0&&(pe=3);let ce,Ce,ee,oe;if(re){let Be=fi[re];ce=Be.vertexShader,Ce=Be.fragmentShader}else{ce=y.vertexShader,Ce=y.fragmentShader;let Be=a.getVertexShaderStage(y),Bt=a.getFragmentShaderStage(y);a.update(y,Be,Bt),ee=Be.id,oe=Bt.id}let ue=i.getRenderTarget(),be=i.state.buffers.depth.getReversed(),ye=N.isInstancedMesh===!0,L=N.isBatchedMesh===!0,k=!!y.map,q=!!y.matcap,F=!!z,W=!!y.aoMap,ne=!!y.lightMap,me=!!y.bumpMap&&y.wireframe===!1,xe=!!y.normalMap,Le=!!y.displacementMap,Oe=!!y.emissiveMap,qe=!!y.metalnessMap,Je=!!y.roughnessMap,U=y.anisotropy>0,_t=y.clearcoat>0,et=y.dispersion>0,I=y.iridescence>0,v=y.sheen>0,X=y.transmission>0,J=U&&!!y.anisotropyMap,ie=_t&&!!y.clearcoatMap,_e=_t&&!!y.clearcoatNormalMap,ve=_t&&!!y.clearcoatRoughnessMap,se=I&&!!y.iridescenceMap,he=I&&!!y.iridescenceThicknessMap,Ee=v&&!!y.sheenColorMap,Ve=v&&!!y.sheenRoughnessMap,Re=!!y.specularMap,Se=!!y.specularColorMap,Ze=!!y.specularIntensityMap,je=X&&!!y.transmissionMap,rt=X&&!!y.thicknessMap,B=!!y.gradientMap,Me=!!y.alphaMap,le=y.alphaTest>0,Te=!!y.alphaHash,De=!!y.extensions,fe=Zn;y.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(fe=i.toneMapping);let Ge={shaderID:re,shaderType:y.type,shaderName:y.name,vertexShader:ce,fragmentShader:Ce,defines:y.defines,customVertexShaderID:ee,customFragmentShaderID:oe,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:c,batching:L,batchingColor:L&&N._colorsTexture!==null,instancing:ye,instancingColor:ye&&N.instanceColor!==null,instancingMorph:ye&&N.morphTexture!==null,outputColorSpace:ue===null?i.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:at.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:k,matcap:q,envMap:F,envMapMode:F&&z.mapping,envMapCubeUVHeight:G,aoMap:W,lightMap:ne,bumpMap:me,normalMap:xe,displacementMap:Le,emissiveMap:Oe,normalMapObjectSpace:xe&&y.normalMapType===pp,normalMapTangentSpace:xe&&y.normalMapType===wr,packedNormalMap:xe&&y.normalMapType===wr&&bM(y.normalMap.format),metalnessMap:qe,roughnessMap:Je,anisotropy:U,anisotropyMap:J,clearcoat:_t,clearcoatMap:ie,clearcoatNormalMap:_e,clearcoatRoughnessMap:ve,dispersion:et,iridescence:I,iridescenceMap:se,iridescenceThicknessMap:he,sheen:v,sheenColorMap:Ee,sheenRoughnessMap:Ve,specularMap:Re,specularColorMap:Se,specularIntensityMap:Ze,transmission:X,transmissionMap:je,thicknessMap:rt,gradientMap:B,opaque:y.transparent===!1&&y.blending===hs&&y.alphaToCoverage===!1,alphaMap:Me,alphaTest:le,alphaHash:Te,combine:y.combine,mapUv:k&&p(y.map.channel),aoMapUv:W&&p(y.aoMap.channel),lightMapUv:ne&&p(y.lightMap.channel),bumpMapUv:me&&p(y.bumpMap.channel),normalMapUv:xe&&p(y.normalMap.channel),displacementMapUv:Le&&p(y.displacementMap.channel),emissiveMapUv:Oe&&p(y.emissiveMap.channel),metalnessMapUv:qe&&p(y.metalnessMap.channel),roughnessMapUv:Je&&p(y.roughnessMap.channel),anisotropyMapUv:J&&p(y.anisotropyMap.channel),clearcoatMapUv:ie&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:_e&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&p(y.clearcoatRoughnessMap.channel),iridescenceMapUv:se&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:he&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:Ve&&p(y.sheenRoughnessMap.channel),specularMapUv:Re&&p(y.specularMap.channel),specularColorMapUv:Se&&p(y.specularColorMap.channel),specularIntensityMapUv:Ze&&p(y.specularIntensityMap.channel),transmissionMapUv:je&&p(y.transmissionMap.channel),thicknessMapUv:rt&&p(y.thicknessMap.channel),alphaMapUv:Me&&p(y.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(xe||U),vertexNormals:!!V.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!V.attributes.uv&&(k||Me),fog:!!te,useFog:y.fog===!0,fogExp2:!!te&&te.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||V.attributes.normal===void 0&&xe===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:be,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:pe,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:Y.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:fe,decodeVideoTexture:k&&y.map.isVideoTexture===!0&&at.getTransfer(y.map.colorSpace)===vt,decodeVideoTextureEmissive:Oe&&y.emissiveMap.isVideoTexture===!0&&at.getTransfer(y.emissiveMap.colorSpace)===vt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===qt,flipSided:y.side===nn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:De&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&y.extensions.multiDraw===!0||L)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ge.vertexUv1s=l.has(1),Ge.vertexUv2s=l.has(2),Ge.vertexUv3s=l.has(3),l.clear(),Ge}function m(y){let T=[];if(y.shaderID?T.push(y.shaderID):(T.push(y.customVertexShaderID),T.push(y.customFragmentShaderID)),y.defines!==void 0)for(let R in y.defines)T.push(R),T.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(g(T,y),E(T,y),T.push(i.outputColorSpace)),T.push(y.customProgramCacheKey),T.join()}function g(y,T){y.push(T.precision),y.push(T.outputColorSpace),y.push(T.envMapMode),y.push(T.envMapCubeUVHeight),y.push(T.mapUv),y.push(T.alphaMapUv),y.push(T.lightMapUv),y.push(T.aoMapUv),y.push(T.bumpMapUv),y.push(T.normalMapUv),y.push(T.displacementMapUv),y.push(T.emissiveMapUv),y.push(T.metalnessMapUv),y.push(T.roughnessMapUv),y.push(T.anisotropyMapUv),y.push(T.clearcoatMapUv),y.push(T.clearcoatNormalMapUv),y.push(T.clearcoatRoughnessMapUv),y.push(T.iridescenceMapUv),y.push(T.iridescenceThicknessMapUv),y.push(T.sheenColorMapUv),y.push(T.sheenRoughnessMapUv),y.push(T.specularMapUv),y.push(T.specularColorMapUv),y.push(T.specularIntensityMapUv),y.push(T.transmissionMapUv),y.push(T.thicknessMapUv),y.push(T.combine),y.push(T.fogExp2),y.push(T.sizeAttenuation),y.push(T.morphTargetsCount),y.push(T.morphAttributeCount),y.push(T.numDirLights),y.push(T.numPointLights),y.push(T.numSpotLights),y.push(T.numSpotLightMaps),y.push(T.numHemiLights),y.push(T.numRectAreaLights),y.push(T.numDirLightShadows),y.push(T.numPointLightShadows),y.push(T.numSpotLightShadows),y.push(T.numSpotLightShadowsWithMaps),y.push(T.numLightProbes),y.push(T.shadowMapType),y.push(T.toneMapping),y.push(T.numClippingPlanes),y.push(T.numClipIntersection),y.push(T.depthPacking)}function E(y,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function S(y){let T=f[y.type],R;if(T){let P=fi[T];R=$n.clone(P.uniforms)}else R=y.uniforms;return R}function _(y,T){let R=u.get(T);return R!==void 0?++R.usedTimes:(R=new vM(i,T,y,s),h.push(R),u.set(T,R)),R}function A(y){if(--y.usedTimes===0){let T=h.indexOf(y);h[T]=h[h.length-1],h.pop(),u.delete(y.cacheKey),y.destroy()}}function b(y){a.remove(y)}function M(){a.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:S,acquireProgram:_,releaseProgram:A,releaseShaderCache:b,programs:h,dispose:M}}function SM(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function TM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Jp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function $p(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(c){let f=0;return c.isInstancedMesh&&(f+=2),c.isSkinnedMesh&&(f+=1),f}function a(c,f,p,x,m,g){let E=i[e];return E===void 0?(E={id:c.id,object:c,geometry:f,material:p,materialVariant:o(c),groupOrder:x,renderOrder:c.renderOrder,z:m,group:g},i[e]=E):(E.id=c.id,E.object=c,E.geometry=f,E.material=p,E.materialVariant=o(c),E.groupOrder=x,E.renderOrder=c.renderOrder,E.z=m,E.group=g),e++,E}function l(c,f,p,x,m,g){let E=a(c,f,p,x,m,g);p.transmission>0?n.push(E):p.transparent===!0?s.push(E):t.push(E)}function h(c,f,p,x,m,g){let E=a(c,f,p,x,m,g);p.transmission>0?n.unshift(E):p.transparent===!0?s.unshift(E):t.unshift(E)}function u(c,f,p){t.length>1&&t.sort(c||TM),n.length>1&&n.sort(f||Jp),s.length>1&&s.sort(f||Jp),p&&(t.reverse(),n.reverse(),s.reverse())}function d(){for(let c=e,f=i.length;c<f;c++){let p=i[c];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:h,finish:d,sort:u}}function wM(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new $p,i.set(n,[o])):s>=r.length?(o=new $p,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function AM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Ae};break;case"SpotLight":t={position:new D,direction:new D,color:new Ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Ae,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Ae,groundColor:new Ae};break;case"RectAreaLight":t={color:new Ae,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function RM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var CM=0;function IM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function PM(i){let e=new AM,t=RM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new D);let s=new D,r=new nt,o=new nt;function a(h){let u=0,d=0,c=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let f=0,p=0,x=0,m=0,g=0,E=0,S=0,_=0,A=0,b=0,M=0;h.sort(IM);for(let T=0,R=h.length;T<R;T++){let P=h[T],N=P.color,Y=P.intensity,te=P.distance,V=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===$i?V=P.shadow.map.texture:V=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=N.r*Y,d+=N.g*Y,c+=N.b*Y;else if(P.isLightProbe){for(let j=0;j<9;j++)n.probe[j].addScaledVector(P.sh.coefficients[j],Y);M++}else if(P.isDirectionalLight){let j=e.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let C=P.shadow,z=t.get(P);z.shadowIntensity=C.intensity,z.shadowBias=C.bias,z.shadowNormalBias=C.normalBias,z.shadowRadius=C.radius,z.shadowMapSize=C.mapSize,n.directionalShadow[f]=z,n.directionalShadowMap[f]=V,n.directionalShadowMatrix[f]=P.shadow.matrix,E++}n.directional[f]=j,f++}else if(P.isSpotLight){let j=e.get(P);j.position.setFromMatrixPosition(P.matrixWorld),j.color.copy(N).multiplyScalar(Y),j.distance=te,j.coneCos=Math.cos(P.angle),j.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),j.decay=P.decay,n.spot[x]=j;let C=P.shadow;if(P.map&&(n.spotLightMap[A]=P.map,A++,C.updateMatrices(P),P.castShadow&&b++),n.spotLightMatrix[x]=C.matrix,P.castShadow){let z=t.get(P);z.shadowIntensity=C.intensity,z.shadowBias=C.bias,z.shadowNormalBias=C.normalBias,z.shadowRadius=C.radius,z.shadowMapSize=C.mapSize,n.spotShadow[x]=z,n.spotShadowMap[x]=V,_++}x++}else if(P.isRectAreaLight){let j=e.get(P);j.color.copy(N).multiplyScalar(Y),j.halfWidth.set(P.width*.5,0,0),j.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=j,m++}else if(P.isPointLight){let j=e.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),j.distance=P.distance,j.decay=P.decay,P.castShadow){let C=P.shadow,z=t.get(P);z.shadowIntensity=C.intensity,z.shadowBias=C.bias,z.shadowNormalBias=C.normalBias,z.shadowRadius=C.radius,z.shadowMapSize=C.mapSize,z.shadowCameraNear=C.camera.near,z.shadowCameraFar=C.camera.far,n.pointShadow[p]=z,n.pointShadowMap[p]=V,n.pointShadowMatrix[p]=P.shadow.matrix,S++}n.point[p]=j,p++}else if(P.isHemisphereLight){let j=e.get(P);j.skyColor.copy(P.color).multiplyScalar(Y),j.groundColor.copy(P.groundColor).multiplyScalar(Y),n.hemi[g]=j,g++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=c;let y=n.hash;(y.directionalLength!==f||y.pointLength!==p||y.spotLength!==x||y.rectAreaLength!==m||y.hemiLength!==g||y.numDirectionalShadows!==E||y.numPointShadows!==S||y.numSpotShadows!==_||y.numSpotMaps!==A||y.numLightProbes!==M)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=p,n.hemi.length=g,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=_+A-b,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=M,y.directionalLength=f,y.pointLength=p,y.spotLength=x,y.rectAreaLength=m,y.hemiLength=g,y.numDirectionalShadows=E,y.numPointShadows=S,y.numSpotShadows=_,y.numSpotMaps=A,y.numLightProbes=M,n.version=CM++)}function l(h,u){let d=0,c=0,f=0,p=0,x=0,m=u.matrixWorldInverse;for(let g=0,E=h.length;g<E;g++){let S=h[g];if(S.isDirectionalLight){let _=n.directional[d];_.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(S.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(S.isRectAreaLight){let _=n.rectArea[p];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(S.width*.5,0,0),_.halfHeight.set(0,S.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),p++}else if(S.isPointLight){let _=n.point[c];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),c++}else if(S.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(S.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function jp(i){let e=new PM(i),t=[],n=[],s=[];function r(c){d.camera=c,t.length=0,n.length=0,s.length=0}function o(c){t.push(c)}function a(c){n.push(c)}function l(c){s.push(c)}function h(){e.setup(t)}function u(c){e.setupView(t,c)}let d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:h,setupLightsView:u,pushLight:o,pushShadow:a,pushLightProbeGrid:l}}function LM(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new jp(i),e.set(s,[a])):r>=o.length?(a=new jp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var DM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,NM=`uniform sampler2D shadow_pass;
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
}`,UM=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],zM=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Qp=new nt,ca=new D,bu=new D;function FM(i,e,t){let n=new ur,s=new de,r=new de,o=new Mt,a=new El,l=new Sl,h={},u=t.maxTextureSize,d={[Yn]:nn,[nn]:Yn,[qt]:qt},c=new Dt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:DM,fragmentShader:NM}),f=c.clone();f.defines.HORIZONTAL_PASS=1;let p=new wt;p.setAttribute("position",new Ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new O(p,c),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ss;let g=this.type;this.render=function(b,M,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Wf&&(He("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Ss);let T=i.getRenderTarget(),R=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Fn),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let Y=g!==this.type;Y&&M.traverse(function(te){te.material&&(Array.isArray(te.material)?te.material.forEach(V=>V.needsUpdate=!0):te.material.needsUpdate=!0)});for(let te=0,V=b.length;te<V;te++){let j=b[te],C=j.shadow;if(C===void 0){He("WebGLShadowMap:",j,"has no shadow.");continue}if(C.autoUpdate===!1&&C.needsUpdate===!1)continue;s.copy(C.mapSize);let z=C.getFrameExtents();s.multiply(z),r.copy(C.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/z.x),s.x=r.x*z.x,C.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/z.y),s.y=r.y*z.y,C.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(C.camera._reversedDepth=G,C.map===null||Y===!0){if(C.map!==null&&(C.map.depthTexture!==null&&(C.map.depthTexture.dispose(),C.map.depthTexture=null),C.map.dispose()),this.type===Mr){if(j.isPointLight){He("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}C.map=new jt(s.x,s.y,{format:$i,type:hn,minFilter:Xt,magFilter:Xt,generateMipmaps:!1}),C.map.texture.name=j.name+".shadowMap",C.map.depthTexture=new Si(s.x,s.y,In),C.map.depthTexture.name=j.name+".shadowMapDepth",C.map.depthTexture.format=ri,C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=Ft,C.map.depthTexture.magFilter=Ft}else j.isPointLight?(C.map=new Ac(s.x),C.map.depthTexture=new gl(s.x,Jn)):(C.map=new jt(s.x,s.y),C.map.depthTexture=new Si(s.x,s.y,Jn)),C.map.depthTexture.name=j.name+".shadowMap",C.map.depthTexture.format=ri,this.type===Ss?(C.map.depthTexture.compareFunction=G?Ec:bc,C.map.depthTexture.minFilter=Xt,C.map.depthTexture.magFilter=Xt):(C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=Ft,C.map.depthTexture.magFilter=Ft);C.camera.updateProjectionMatrix()}let re=C.map.isWebGLCubeRenderTarget?6:1;for(let ae=0;ae<re;ae++){if(C.map.isWebGLCubeRenderTarget)i.setRenderTarget(C.map,ae),i.clear();else{ae===0&&(i.setRenderTarget(C.map),i.clear());let $=C.getViewport(ae);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),N.viewport(o)}if(j.isPointLight){let $=C.camera,pe=C.matrix,ce=j.distance||$.far;ce!==$.far&&($.far=ce,$.updateProjectionMatrix()),ca.setFromMatrixPosition(j.matrixWorld),$.position.copy(ca),bu.copy($.position),bu.add(UM[ae]),$.up.copy(zM[ae]),$.lookAt(bu),$.updateMatrixWorld(),pe.makeTranslation(-ca.x,-ca.y,-ca.z),Qp.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),C._frustum.setFromProjectionMatrix(Qp,$.coordinateSystem,$.reversedDepth)}else C.updateMatrices(j);n=C.getFrustum(),_(M,y,C.camera,j,this.type)}C.isPointLightShadow!==!0&&this.type===Mr&&E(C,y),C.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(T,R,P)};function E(b,M){let y=e.update(x);c.defines.VSM_SAMPLES!==b.blurSamples&&(c.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,c.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new jt(s.x,s.y,{format:$i,type:hn})),c.uniforms.shadow_pass.value=b.map.depthTexture,c.uniforms.resolution.value=b.mapSize,c.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(M,null,y,c,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(M,null,y,f,x,null)}function S(b,M,y,T){let R=null,P=y.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)R=P;else if(R=y.isPointLight===!0?l:a,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let N=R.uuid,Y=M.uuid,te=h[N];te===void 0&&(te={},h[N]=te);let V=te[Y];V===void 0&&(V=R.clone(),te[Y]=V,M.addEventListener("dispose",A)),R=V}if(R.visible=M.visible,R.wireframe=M.wireframe,T===Mr?R.side=M.shadowSide!==null?M.shadowSide:M.side:R.side=M.shadowSide!==null?M.shadowSide:d[M.side],R.alphaMap=M.alphaMap,R.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,R.map=M.map,R.clipShadows=M.clipShadows,R.clippingPlanes=M.clippingPlanes,R.clipIntersection=M.clipIntersection,R.displacementMap=M.displacementMap,R.displacementScale=M.displacementScale,R.displacementBias=M.displacementBias,R.wireframeLinewidth=M.wireframeLinewidth,R.linewidth=M.linewidth,y.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let N=i.properties.get(R);N.light=y}return R}function _(b,M,y,T,R){if(b.visible===!1)return;if(b.layers.test(M.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&R===Mr)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,b.matrixWorld);let Y=e.update(b),te=b.material;if(Array.isArray(te)){let V=Y.groups;for(let j=0,C=V.length;j<C;j++){let z=V[j],G=te[z.materialIndex];if(G&&G.visible){let re=S(b,G,T,R);b.onBeforeShadow(i,b,M,y,Y,re,z),i.renderBufferDirect(y,null,Y,re,b,z),b.onAfterShadow(i,b,M,y,Y,re,z)}}}else if(te.visible){let V=S(b,te,T,R);b.onBeforeShadow(i,b,M,y,Y,V,null),i.renderBufferDirect(y,null,Y,V,b,null),b.onAfterShadow(i,b,M,y,Y,V,null)}}let N=b.children;for(let Y=0,te=N.length;Y<te;Y++)_(N[Y],M,y,T,R)}function A(b){b.target.removeEventListener("dispose",A);for(let y in h){let T=h[y],R=b.target.uuid;R in T&&(T[R].dispose(),delete T[R])}}}function OM(i,e){function t(){let B=!1,Me=new Mt,le=null,Te=new Mt(0,0,0,0);return{setMask:function(De){le!==De&&!B&&(i.colorMask(De,De,De,De),le=De)},setLocked:function(De){B=De},setClear:function(De,fe,Ge,Be,Bt){Bt===!0&&(De*=Be,fe*=Be,Ge*=Be),Me.set(De,fe,Ge,Be),Te.equals(Me)===!1&&(i.clearColor(De,fe,Ge,Be),Te.copy(Me))},reset:function(){B=!1,le=null,Te.set(-1,0,0,0)}}}function n(){let B=!1,Me=!1,le=null,Te=null,De=null;return{setReversed:function(fe){if(Me!==fe){let Ge=e.get("EXT_clip_control");fe?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),Me=fe;let Be=De;De=null,this.setClear(Be)}},getReversed:function(){return Me},setTest:function(fe){fe?ue(i.DEPTH_TEST):be(i.DEPTH_TEST)},setMask:function(fe){le!==fe&&!B&&(i.depthMask(fe),le=fe)},setFunc:function(fe){if(Me&&(fe=Sp[fe]),Te!==fe){switch(fe){case il:i.depthFunc(i.NEVER);break;case sl:i.depthFunc(i.ALWAYS);break;case rl:i.depthFunc(i.LESS);break;case us:i.depthFunc(i.LEQUAL);break;case ol:i.depthFunc(i.EQUAL);break;case al:i.depthFunc(i.GEQUAL);break;case ll:i.depthFunc(i.GREATER);break;case cl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Te=fe}},setLocked:function(fe){B=fe},setClear:function(fe){De!==fe&&(De=fe,Me&&(fe=1-fe),i.clearDepth(fe))},reset:function(){B=!1,le=null,Te=null,De=null,Me=!1}}}function s(){let B=!1,Me=null,le=null,Te=null,De=null,fe=null,Ge=null,Be=null,Bt=null;return{setTest:function(Pt){B||(Pt?ue(i.STENCIL_TEST):be(i.STENCIL_TEST))},setMask:function(Pt){Me!==Pt&&!B&&(i.stencilMask(Pt),Me=Pt)},setFunc:function(Pt,Qn,ei){(le!==Pt||Te!==Qn||De!==ei)&&(i.stencilFunc(Pt,Qn,ei),le=Pt,Te=Qn,De=ei)},setOp:function(Pt,Qn,ei){(fe!==Pt||Ge!==Qn||Be!==ei)&&(i.stencilOp(Pt,Qn,ei),fe=Pt,Ge=Qn,Be=ei)},setLocked:function(Pt){B=Pt},setClear:function(Pt){Bt!==Pt&&(i.clearStencil(Pt),Bt=Pt)},reset:function(){B=!1,Me=null,le=null,Te=null,De=null,fe=null,Ge=null,Be=null,Bt=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,h=new WeakMap,u={},d={},c={},f=new WeakMap,p=[],x=null,m=!1,g=null,E=null,S=null,_=null,A=null,b=null,M=null,y=new Ae(0,0,0),T=0,R=!1,P=null,N=null,Y=null,te=null,V=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),C=!1,z=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(G)[1]),C=z>=1):G.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),C=z>=2);let re=null,ae={},$=i.getParameter(i.SCISSOR_BOX),pe=i.getParameter(i.VIEWPORT),ce=new Mt().fromArray($),Ce=new Mt().fromArray(pe);function ee(B,Me,le,Te){let De=new Uint8Array(4),fe=i.createTexture();i.bindTexture(B,fe),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ge=0;Ge<le;Ge++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(Me,0,i.RGBA,1,1,Te,0,i.RGBA,i.UNSIGNED_BYTE,De):i.texImage2D(Me+Ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,De);return fe}let oe={};oe[i.TEXTURE_2D]=ee(i.TEXTURE_2D,i.TEXTURE_2D,1),oe[i.TEXTURE_CUBE_MAP]=ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[i.TEXTURE_2D_ARRAY]=ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),oe[i.TEXTURE_3D]=ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ue(i.DEPTH_TEST),o.setFunc(us),me(!1),xe(Zh),ue(i.CULL_FACE),W(Fn);function ue(B){u[B]!==!0&&(i.enable(B),u[B]=!0)}function be(B){u[B]!==!1&&(i.disable(B),u[B]=!1)}function ye(B,Me){return c[B]!==Me?(i.bindFramebuffer(B,Me),c[B]=Me,B===i.DRAW_FRAMEBUFFER&&(c[i.FRAMEBUFFER]=Me),B===i.FRAMEBUFFER&&(c[i.DRAW_FRAMEBUFFER]=Me),!0):!1}function L(B,Me){let le=p,Te=!1;if(B){le=f.get(Me),le===void 0&&(le=[],f.set(Me,le));let De=B.textures;if(le.length!==De.length||le[0]!==i.COLOR_ATTACHMENT0){for(let fe=0,Ge=De.length;fe<Ge;fe++)le[fe]=i.COLOR_ATTACHMENT0+fe;le.length=De.length,Te=!0}}else le[0]!==i.BACK&&(le[0]=i.BACK,Te=!0);Te&&i.drawBuffers(le)}function k(B){return x!==B?(i.useProgram(B),x=B,!0):!1}let q={[Hi]:i.FUNC_ADD,[qf]:i.FUNC_SUBTRACT,[Yf]:i.FUNC_REVERSE_SUBTRACT};q[Zf]=i.MIN,q[Kf]=i.MAX;let F={[Jf]:i.ZERO,[$f]:i.ONE,[jf]:i.SRC_COLOR,[tl]:i.SRC_ALPHA,[sp]:i.SRC_ALPHA_SATURATE,[np]:i.DST_COLOR,[ep]:i.DST_ALPHA,[Qf]:i.ONE_MINUS_SRC_COLOR,[nl]:i.ONE_MINUS_SRC_ALPHA,[ip]:i.ONE_MINUS_DST_COLOR,[tp]:i.ONE_MINUS_DST_ALPHA,[rp]:i.CONSTANT_COLOR,[op]:i.ONE_MINUS_CONSTANT_COLOR,[ap]:i.CONSTANT_ALPHA,[lp]:i.ONE_MINUS_CONSTANT_ALPHA};function W(B,Me,le,Te,De,fe,Ge,Be,Bt,Pt){if(B===Fn){m===!0&&(be(i.BLEND),m=!1);return}if(m===!1&&(ue(i.BLEND),m=!0),B!==Xf){if(B!==g||Pt!==R){if((E!==Hi||A!==Hi)&&(i.blendEquation(i.FUNC_ADD),E=Hi,A=Hi),Pt)switch(B){case hs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case On:i.blendFunc(i.ONE,i.ONE);break;case Kh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$e("WebGLState: Invalid blending: ",B);break}else switch(B){case hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case On:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Kh:$e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jh:$e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$e("WebGLState: Invalid blending: ",B);break}S=null,_=null,b=null,M=null,y.set(0,0,0),T=0,g=B,R=Pt}return}De=De||Me,fe=fe||le,Ge=Ge||Te,(Me!==E||De!==A)&&(i.blendEquationSeparate(q[Me],q[De]),E=Me,A=De),(le!==S||Te!==_||fe!==b||Ge!==M)&&(i.blendFuncSeparate(F[le],F[Te],F[fe],F[Ge]),S=le,_=Te,b=fe,M=Ge),(Be.equals(y)===!1||Bt!==T)&&(i.blendColor(Be.r,Be.g,Be.b,Bt),y.copy(Be),T=Bt),g=B,R=!1}function ne(B,Me){B.side===qt?be(i.CULL_FACE):ue(i.CULL_FACE);let le=B.side===nn;Me&&(le=!le),me(le),B.blending===hs&&B.transparent===!1?W(Fn):W(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let Te=B.stencilWrite;a.setTest(Te),Te&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Oe(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ue(i.SAMPLE_ALPHA_TO_COVERAGE):be(i.SAMPLE_ALPHA_TO_COVERAGE)}function me(B){P!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),P=B)}function xe(B){B!==Gf?(ue(i.CULL_FACE),B!==N&&(B===Zh?i.cullFace(i.BACK):B===Vf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):be(i.CULL_FACE),N=B}function Le(B){B!==Y&&(C&&i.lineWidth(B),Y=B)}function Oe(B,Me,le){B?(ue(i.POLYGON_OFFSET_FILL),(te!==Me||V!==le)&&(te=Me,V=le,o.getReversed()&&(Me=-Me),i.polygonOffset(Me,le))):be(i.POLYGON_OFFSET_FILL)}function qe(B){B?ue(i.SCISSOR_TEST):be(i.SCISSOR_TEST)}function Je(B){B===void 0&&(B=i.TEXTURE0+j-1),re!==B&&(i.activeTexture(B),re=B)}function U(B,Me,le){le===void 0&&(re===null?le=i.TEXTURE0+j-1:le=re);let Te=ae[le];Te===void 0&&(Te={type:void 0,texture:void 0},ae[le]=Te),(Te.type!==B||Te.texture!==Me)&&(re!==le&&(i.activeTexture(le),re=le),i.bindTexture(B,Me||oe[B]),Te.type=B,Te.texture=Me)}function _t(){let B=ae[re];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function et(){try{i.compressedTexImage2D(...arguments)}catch(B){$e("WebGLState:",B)}}function I(){try{i.compressedTexImage3D(...arguments)}catch(B){$e("WebGLState:",B)}}function v(){try{i.texSubImage2D(...arguments)}catch(B){$e("WebGLState:",B)}}function X(){try{i.texSubImage3D(...arguments)}catch(B){$e("WebGLState:",B)}}function J(){try{i.compressedTexSubImage2D(...arguments)}catch(B){$e("WebGLState:",B)}}function ie(){try{i.compressedTexSubImage3D(...arguments)}catch(B){$e("WebGLState:",B)}}function _e(){try{i.texStorage2D(...arguments)}catch(B){$e("WebGLState:",B)}}function ve(){try{i.texStorage3D(...arguments)}catch(B){$e("WebGLState:",B)}}function se(){try{i.texImage2D(...arguments)}catch(B){$e("WebGLState:",B)}}function he(){try{i.texImage3D(...arguments)}catch(B){$e("WebGLState:",B)}}function Ee(B){return d[B]!==void 0?d[B]:i.getParameter(B)}function Ve(B,Me){d[B]!==Me&&(i.pixelStorei(B,Me),d[B]=Me)}function Re(B){ce.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),ce.copy(B))}function Se(B){Ce.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),Ce.copy(B))}function Ze(B,Me){let le=h.get(Me);le===void 0&&(le=new WeakMap,h.set(Me,le));let Te=le.get(B);Te===void 0&&(Te=i.getUniformBlockIndex(Me,B.name),le.set(B,Te))}function je(B,Me){let Te=h.get(Me).get(B);l.get(Me)!==Te&&(i.uniformBlockBinding(Me,Te,B.__bindingPointIndex),l.set(Me,Te))}function rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},re=null,ae={},c={},f=new WeakMap,p=[],x=null,m=!1,g=null,E=null,S=null,_=null,A=null,b=null,M=null,y=new Ae(0,0,0),T=0,R=!1,P=null,N=null,Y=null,te=null,V=null,ce.set(0,0,i.canvas.width,i.canvas.height),Ce.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ue,disable:be,bindFramebuffer:ye,drawBuffers:L,useProgram:k,setBlending:W,setMaterial:ne,setFlipSided:me,setCullFace:xe,setLineWidth:Le,setPolygonOffset:Oe,setScissorTest:qe,activeTexture:Je,bindTexture:U,unbindTexture:_t,compressedTexImage2D:et,compressedTexImage3D:I,texImage2D:se,texImage3D:he,pixelStorei:Ve,getParameter:Ee,updateUBOMapping:Ze,uniformBlockBinding:je,texStorage2D:_e,texStorage3D:ve,texSubImage2D:v,texSubImage3D:X,compressedTexSubImage2D:J,compressedTexSubImage3D:ie,scissor:Re,viewport:Se,reset:rt}}function BM(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new de,u=new WeakMap,d=new Set,c,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(I){}function x(I,v){return p?new OffscreenCanvas(I,v):rr("canvas")}function m(I,v,X){let J=1,ie=et(I);if((ie.width>X||ie.height>X)&&(J=X/Math.max(ie.width,ie.height)),J<1)if(typeof HTMLImageElement!="undefined"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&I instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&I instanceof ImageBitmap||typeof VideoFrame!="undefined"&&I instanceof VideoFrame){let _e=Math.floor(J*ie.width),ve=Math.floor(J*ie.height);c===void 0&&(c=x(_e,ve));let se=v?x(_e,ve):c;return se.width=_e,se.height=ve,se.getContext("2d").drawImage(I,0,0,_e,ve),He("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+_e+"x"+ve+")."),se}else return"data"in I&&He("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),I;return I}function g(I){return I.generateMipmaps}function E(I){i.generateMipmap(I)}function S(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(I,v,X,J,ie,_e=!1){if(I!==null){if(i[I]!==void 0)return i[I];He("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ve;J&&(ve=e.get("EXT_texture_norm16"),ve||He("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=v;if(v===i.RED&&(X===i.FLOAT&&(se=i.R32F),X===i.HALF_FLOAT&&(se=i.R16F),X===i.UNSIGNED_BYTE&&(se=i.R8),X===i.UNSIGNED_SHORT&&ve&&(se=ve.R16_EXT),X===i.SHORT&&ve&&(se=ve.R16_SNORM_EXT)),v===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(se=i.R8UI),X===i.UNSIGNED_SHORT&&(se=i.R16UI),X===i.UNSIGNED_INT&&(se=i.R32UI),X===i.BYTE&&(se=i.R8I),X===i.SHORT&&(se=i.R16I),X===i.INT&&(se=i.R32I)),v===i.RG&&(X===i.FLOAT&&(se=i.RG32F),X===i.HALF_FLOAT&&(se=i.RG16F),X===i.UNSIGNED_BYTE&&(se=i.RG8),X===i.UNSIGNED_SHORT&&ve&&(se=ve.RG16_EXT),X===i.SHORT&&ve&&(se=ve.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(se=i.RG8UI),X===i.UNSIGNED_SHORT&&(se=i.RG16UI),X===i.UNSIGNED_INT&&(se=i.RG32UI),X===i.BYTE&&(se=i.RG8I),X===i.SHORT&&(se=i.RG16I),X===i.INT&&(se=i.RG32I)),v===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(se=i.RGB8UI),X===i.UNSIGNED_SHORT&&(se=i.RGB16UI),X===i.UNSIGNED_INT&&(se=i.RGB32UI),X===i.BYTE&&(se=i.RGB8I),X===i.SHORT&&(se=i.RGB16I),X===i.INT&&(se=i.RGB32I)),v===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(se=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(se=i.RGBA16UI),X===i.UNSIGNED_INT&&(se=i.RGBA32UI),X===i.BYTE&&(se=i.RGBA8I),X===i.SHORT&&(se=i.RGBA16I),X===i.INT&&(se=i.RGBA32I)),v===i.RGB&&(X===i.UNSIGNED_SHORT&&ve&&(se=ve.RGB16_EXT),X===i.SHORT&&ve&&(se=ve.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(se=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(se=i.R11F_G11F_B10F)),v===i.RGBA){let he=_e?lo:at.getTransfer(ie);X===i.FLOAT&&(se=i.RGBA32F),X===i.HALF_FLOAT&&(se=i.RGBA16F),X===i.UNSIGNED_BYTE&&(se=he===vt?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&ve&&(se=ve.RGBA16_EXT),X===i.SHORT&&ve&&(se=ve.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(se=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(se=i.RGB5_A1)}return(se===i.R16F||se===i.R32F||se===i.RG16F||se===i.RG32F||se===i.RGBA16F||se===i.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function A(I,v){let X;return I?v===null||v===Jn||v===Sr?X=i.DEPTH24_STENCIL8:v===In?X=i.DEPTH32F_STENCIL8:v===Er&&(X=i.DEPTH24_STENCIL8,He("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Jn||v===Sr?X=i.DEPTH_COMPONENT24:v===In?X=i.DEPTH_COMPONENT32F:v===Er&&(X=i.DEPTH_COMPONENT16),X}function b(I,v){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ft&&I.minFilter!==Xt?Math.log2(Math.max(v.width,v.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?v.mipmaps.length:1}function M(I){let v=I.target;v.removeEventListener("dispose",M),T(v),v.isVideoTexture&&u.delete(v),v.isHTMLTexture&&d.delete(v)}function y(I){let v=I.target;v.removeEventListener("dispose",y),P(v)}function T(I){let v=n.get(I);if(v.__webglInit===void 0)return;let X=I.source,J=f.get(X);if(J){let ie=J[v.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&R(I),Object.keys(J).length===0&&f.delete(X)}n.remove(I)}function R(I){let v=n.get(I);i.deleteTexture(v.__webglTexture);let X=I.source,J=f.get(X);delete J[v.__cacheKey],o.memory.textures--}function P(I){let v=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(v.__webglFramebuffer[J]))for(let ie=0;ie<v.__webglFramebuffer[J].length;ie++)i.deleteFramebuffer(v.__webglFramebuffer[J][ie]);else i.deleteFramebuffer(v.__webglFramebuffer[J]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[J])}else{if(Array.isArray(v.__webglFramebuffer))for(let J=0;J<v.__webglFramebuffer.length;J++)i.deleteFramebuffer(v.__webglFramebuffer[J]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let J=0;J<v.__webglColorRenderbuffer.length;J++)v.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[J]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let X=I.textures;for(let J=0,ie=X.length;J<ie;J++){let _e=n.get(X[J]);_e.__webglTexture&&(i.deleteTexture(_e.__webglTexture),o.memory.textures--),n.remove(X[J])}n.remove(I)}let N=0;function Y(){N=0}function te(){return N}function V(I){N=I}function j(){let I=N;return I>=s.maxTextures&&He("WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),N+=1,I}function C(I){let v=[];return v.push(I.wrapS),v.push(I.wrapT),v.push(I.wrapR||0),v.push(I.magFilter),v.push(I.minFilter),v.push(I.anisotropy),v.push(I.internalFormat),v.push(I.format),v.push(I.type),v.push(I.generateMipmaps),v.push(I.premultiplyAlpha),v.push(I.flipY),v.push(I.unpackAlignment),v.push(I.colorSpace),v.join()}function z(I,v){let X=n.get(I);if(I.isVideoTexture&&U(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&X.__version!==I.version){let J=I.image;if(J===null)He("WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)He("WebGLRenderer: Texture marked for update but image is incomplete");else{be(X,I,v);return}}else I.isExternalTexture&&(X.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+v)}function G(I,v){let X=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){be(X,I,v);return}else I.isExternalTexture&&(X.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+v)}function re(I,v){let X=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){be(X,I,v);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+v)}function ae(I,v){let X=n.get(I);if(I.isCubeDepthTexture!==!0&&I.version>0&&X.__version!==I.version){ye(X,I,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+v)}let $={[Gi]:i.REPEAT,[Un]:i.CLAMP_TO_EDGE,[ir]:i.MIRRORED_REPEAT},pe={[Ft]:i.NEAREST,[Ol]:i.NEAREST_MIPMAP_NEAREST,[As]:i.NEAREST_MIPMAP_LINEAR,[Xt]:i.LINEAR,[br]:i.LINEAR_MIPMAP_NEAREST,[Kn]:i.LINEAR_MIPMAP_LINEAR},ce={[mp]:i.NEVER,[vp]:i.ALWAYS,[gp]:i.LESS,[bc]:i.LEQUAL,[xp]:i.EQUAL,[Ec]:i.GEQUAL,[yp]:i.GREATER,[_p]:i.NOTEQUAL};function Ce(I,v){if(v.type===In&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Xt||v.magFilter===br||v.magFilter===As||v.magFilter===Kn||v.minFilter===Xt||v.minFilter===br||v.minFilter===As||v.minFilter===Kn)&&He("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,$[v.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,$[v.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,$[v.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,pe[v.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,pe[v.minFilter]),v.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,ce[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Ft||v.minFilter!==As&&v.minFilter!==Kn||v.type===In&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function ee(I,v){let X=!1;I.__webglInit===void 0&&(I.__webglInit=!0,v.addEventListener("dispose",M));let J=v.source,ie=f.get(J);ie===void 0&&(ie={},f.set(J,ie));let _e=C(v);if(_e!==I.__cacheKey){ie[_e]===void 0&&(ie[_e]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),ie[_e].usedTimes++;let ve=ie[I.__cacheKey];ve!==void 0&&(ie[I.__cacheKey].usedTimes--,ve.usedTimes===0&&R(v)),I.__cacheKey=_e,I.__webglTexture=ie[_e].texture}return X}function oe(I,v,X){return Math.floor(Math.floor(I/X)/v)}function ue(I,v,X,J){let _e=I.updateRanges;if(_e.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,X,J,v.data);else{_e.sort((Ve,Re)=>Ve.start-Re.start);let ve=0;for(let Ve=1;Ve<_e.length;Ve++){let Re=_e[ve],Se=_e[Ve],Ze=Re.start+Re.count,je=oe(Se.start,v.width,4),rt=oe(Re.start,v.width,4);Se.start<=Ze+1&&je===rt&&oe(Se.start+Se.count-1,v.width,4)===je?Re.count=Math.max(Re.count,Se.start+Se.count-Re.start):(++ve,_e[ve]=Se)}_e.length=ve+1;let se=t.getParameter(i.UNPACK_ROW_LENGTH),he=t.getParameter(i.UNPACK_SKIP_PIXELS),Ee=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let Ve=0,Re=_e.length;Ve<Re;Ve++){let Se=_e[Ve],Ze=Math.floor(Se.start/4),je=Math.ceil(Se.count/4),rt=Ze%v.width,B=Math.floor(Ze/v.width),Me=je,le=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,rt),t.pixelStorei(i.UNPACK_SKIP_ROWS,B),t.texSubImage2D(i.TEXTURE_2D,0,rt,B,Me,le,X,J,v.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,se),t.pixelStorei(i.UNPACK_SKIP_PIXELS,he),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ee)}}function be(I,v,X){let J=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(J=i.TEXTURE_3D);let ie=ee(I,v),_e=v.source;t.bindTexture(J,I.__webglTexture,i.TEXTURE0+X);let ve=n.get(_e);if(_e.version!==ve.__version||ie===!0){if(t.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap!="undefined"&&v.image instanceof ImageBitmap)===!1){let le=at.getPrimaries(at.workingColorSpace),Te=v.colorSpace===Ii?null:at.getPrimaries(v.colorSpace),De=v.colorSpace===Ii||le===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let he=m(v.image,!1,s.maxTextureSize);he=_t(v,he);let Ee=r.convert(v.format,v.colorSpace),Ve=r.convert(v.type),Re=_(v.internalFormat,Ee,Ve,v.normalized,v.colorSpace,v.isVideoTexture);Ce(J,v);let Se,Ze=v.mipmaps,je=v.isVideoTexture!==!0,rt=ve.__version===void 0||ie===!0,B=_e.dataReady,Me=b(v,he);if(v.isDepthTexture)Re=A(v.format===Ji,v.type),rt&&(je?t.texStorage2D(i.TEXTURE_2D,1,Re,he.width,he.height):t.texImage2D(i.TEXTURE_2D,0,Re,he.width,he.height,0,Ee,Ve,null));else if(v.isDataTexture)if(Ze.length>0){je&&rt&&t.texStorage2D(i.TEXTURE_2D,Me,Re,Ze[0].width,Ze[0].height);for(let le=0,Te=Ze.length;le<Te;le++)Se=Ze[le],je?B&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Se.width,Se.height,Ee,Ve,Se.data):t.texImage2D(i.TEXTURE_2D,le,Re,Se.width,Se.height,0,Ee,Ve,Se.data);v.generateMipmaps=!1}else je?(rt&&t.texStorage2D(i.TEXTURE_2D,Me,Re,he.width,he.height),B&&ue(v,he,Ee,Ve)):t.texImage2D(i.TEXTURE_2D,0,Re,he.width,he.height,0,Ee,Ve,he.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){je&&rt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Me,Re,Ze[0].width,Ze[0].height,he.depth);for(let le=0,Te=Ze.length;le<Te;le++)if(Se=Ze[le],v.format!==Pn)if(Ee!==null)if(je){if(B)if(v.layerUpdates.size>0){let De=uu(Se.width,Se.height,v.format,v.type);for(let fe of v.layerUpdates){let Ge=Se.data.subarray(fe*De/Se.data.BYTES_PER_ELEMENT,(fe+1)*De/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,fe,Se.width,Se.height,1,Ee,Ge)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,Se.width,Se.height,he.depth,Ee,Se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,Re,Se.width,Se.height,he.depth,0,Se.data,0,0);else He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else je?B&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,Se.width,Se.height,he.depth,Ee,Ve,Se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,Re,Se.width,Se.height,he.depth,0,Ee,Ve,Se.data)}else{je&&rt&&t.texStorage2D(i.TEXTURE_2D,Me,Re,Ze[0].width,Ze[0].height);for(let le=0,Te=Ze.length;le<Te;le++)Se=Ze[le],v.format!==Pn?Ee!==null?je?B&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,Se.width,Se.height,Ee,Se.data):t.compressedTexImage2D(i.TEXTURE_2D,le,Re,Se.width,Se.height,0,Se.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):je?B&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Se.width,Se.height,Ee,Ve,Se.data):t.texImage2D(i.TEXTURE_2D,le,Re,Se.width,Se.height,0,Ee,Ve,Se.data)}else if(v.isDataArrayTexture)if(je){if(rt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Me,Re,he.width,he.height,he.depth),B)if(v.layerUpdates.size>0){let le=uu(he.width,he.height,v.format,v.type);for(let Te of v.layerUpdates){let De=he.data.subarray(Te*le/he.data.BYTES_PER_ELEMENT,(Te+1)*le/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Te,he.width,he.height,1,Ee,Ve,De)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Ee,Ve,he.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Re,he.width,he.height,he.depth,0,Ee,Ve,he.data);else if(v.isData3DTexture)je?(rt&&t.texStorage3D(i.TEXTURE_3D,Me,Re,he.width,he.height,he.depth),B&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Ee,Ve,he.data)):t.texImage3D(i.TEXTURE_3D,0,Re,he.width,he.height,he.depth,0,Ee,Ve,he.data);else if(v.isFramebufferTexture){if(rt)if(je)t.texStorage2D(i.TEXTURE_2D,Me,Re,he.width,he.height);else{let le=he.width,Te=he.height;for(let De=0;De<Me;De++)t.texImage2D(i.TEXTURE_2D,De,Re,le,Te,0,Ee,Ve,null),le>>=1,Te>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in i){let le=i.canvas;if(le.hasAttribute("layoutsubtree")||le.setAttribute("layoutsubtree","true"),he.parentNode!==le){le.appendChild(he),d.add(v),le.onpaint=Te=>{let De=Te.changedElements;for(let fe of d)De.includes(fe.image)&&(fe.needsUpdate=!0)},le.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,he);else{let De=i.RGBA,fe=i.RGBA,Ge=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,De,fe,Ge,he)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ze.length>0){if(je&&rt){let le=et(Ze[0]);t.texStorage2D(i.TEXTURE_2D,Me,Re,le.width,le.height)}for(let le=0,Te=Ze.length;le<Te;le++)Se=Ze[le],je?B&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Ee,Ve,Se):t.texImage2D(i.TEXTURE_2D,le,Re,Ee,Ve,Se);v.generateMipmaps=!1}else if(je){if(rt){let le=et(he);t.texStorage2D(i.TEXTURE_2D,Me,Re,le.width,le.height)}B&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ee,Ve,he)}else t.texImage2D(i.TEXTURE_2D,0,Re,Ee,Ve,he);g(v)&&E(J),ve.__version=_e.version,v.onUpdate&&v.onUpdate(v)}I.__version=v.version}function ye(I,v,X){if(v.image.length!==6)return;let J=ee(I,v),ie=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+X);let _e=n.get(ie);if(ie.version!==_e.__version||J===!0){t.activeTexture(i.TEXTURE0+X);let ve=at.getPrimaries(at.workingColorSpace),se=v.colorSpace===Ii?null:at.getPrimaries(v.colorSpace),he=v.colorSpace===Ii||ve===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let Ee=v.isCompressedTexture||v.image[0].isCompressedTexture,Ve=v.image[0]&&v.image[0].isDataTexture,Re=[];for(let fe=0;fe<6;fe++)!Ee&&!Ve?Re[fe]=m(v.image[fe],!0,s.maxCubemapSize):Re[fe]=Ve?v.image[fe].image:v.image[fe],Re[fe]=_t(v,Re[fe]);let Se=Re[0],Ze=r.convert(v.format,v.colorSpace),je=r.convert(v.type),rt=_(v.internalFormat,Ze,je,v.normalized,v.colorSpace),B=v.isVideoTexture!==!0,Me=_e.__version===void 0||J===!0,le=ie.dataReady,Te=b(v,Se);Ce(i.TEXTURE_CUBE_MAP,v);let De;if(Ee){B&&Me&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Te,rt,Se.width,Se.height);for(let fe=0;fe<6;fe++){De=Re[fe].mipmaps;for(let Ge=0;Ge<De.length;Ge++){let Be=De[Ge];v.format!==Pn?Ze!==null?B?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ge,0,0,Be.width,Be.height,Ze,Be.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ge,rt,Be.width,Be.height,0,Be.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ge,0,0,Be.width,Be.height,Ze,je,Be.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ge,rt,Be.width,Be.height,0,Ze,je,Be.data)}}}else{if(De=v.mipmaps,B&&Me){De.length>0&&Te++;let fe=et(Re[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Te,rt,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(Ve){B?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Re[fe].width,Re[fe].height,Ze,je,Re[fe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,rt,Re[fe].width,Re[fe].height,0,Ze,je,Re[fe].data);for(let Ge=0;Ge<De.length;Ge++){let Bt=De[Ge].image[fe].image;B?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ge+1,0,0,Bt.width,Bt.height,Ze,je,Bt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ge+1,rt,Bt.width,Bt.height,0,Ze,je,Bt.data)}}else{B?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Ze,je,Re[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,rt,Ze,je,Re[fe]);for(let Ge=0;Ge<De.length;Ge++){let Be=De[Ge];B?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ge+1,0,0,Ze,je,Be.image[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ge+1,rt,Ze,je,Be.image[fe])}}}g(v)&&E(i.TEXTURE_CUBE_MAP),_e.__version=ie.version,v.onUpdate&&v.onUpdate(v)}I.__version=v.version}function L(I,v,X,J,ie,_e){let ve=r.convert(X.format,X.colorSpace),se=r.convert(X.type),he=_(X.internalFormat,ve,se,X.normalized,X.colorSpace),Ee=n.get(v),Ve=n.get(X);if(Ve.__renderTarget=v,!Ee.__hasExternalTextures){let Re=Math.max(1,v.width>>_e),Se=Math.max(1,v.height>>_e);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?t.texImage3D(ie,_e,he,Re,Se,v.depth,0,ve,se,null):t.texImage2D(ie,_e,he,Re,Se,0,ve,se,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),Je(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,ie,Ve.__webglTexture,0,qe(v)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,ie,Ve.__webglTexture,_e),t.bindFramebuffer(i.FRAMEBUFFER,null)}function k(I,v,X){if(i.bindRenderbuffer(i.RENDERBUFFER,I),v.depthBuffer){let J=v.depthTexture,ie=J&&J.isDepthTexture?J.type:null,_e=A(v.stencilBuffer,ie),ve=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Je(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qe(v),_e,v.width,v.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,qe(v),_e,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,_e,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,I)}else{let J=v.textures;for(let ie=0;ie<J.length;ie++){let _e=J[ie],ve=r.convert(_e.format,_e.colorSpace),se=r.convert(_e.type),he=_(_e.internalFormat,ve,se,_e.normalized,_e.colorSpace);Je(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qe(v),he,v.width,v.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,qe(v),he,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,he,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function q(I,v,X){let J=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=n.get(v.depthTexture);if(ie.__renderTarget=v,(!ie.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),J){if(ie.__webglInit===void 0&&(ie.__webglInit=!0,v.depthTexture.addEventListener("dispose",M)),ie.__webglTexture===void 0){ie.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture),Ce(i.TEXTURE_CUBE_MAP,v.depthTexture);let Ee=r.convert(v.depthTexture.format),Ve=r.convert(v.depthTexture.type),Re;v.depthTexture.format===ri?Re=i.DEPTH_COMPONENT24:v.depthTexture.format===Ji&&(Re=i.DEPTH24_STENCIL8);for(let Se=0;Se<6;Se++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,Re,v.width,v.height,0,Ee,Ve,null)}}else z(v.depthTexture,0);let _e=ie.__webglTexture,ve=qe(v),se=J?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,he=v.depthTexture.format===Ji?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===ri)Je(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,se,_e,0,ve):i.framebufferTexture2D(i.FRAMEBUFFER,he,se,_e,0);else if(v.depthTexture.format===Ji)Je(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,se,_e,0,ve):i.framebufferTexture2D(i.FRAMEBUFFER,he,se,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function F(I){let v=n.get(I),X=I.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==I.depthTexture){let J=I.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),J){let ie=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,J.removeEventListener("dispose",ie)};J.addEventListener("dispose",ie),v.__depthDisposeCallback=ie}v.__boundDepthTexture=J}if(I.depthTexture&&!v.__autoAllocateDepthBuffer)if(X)for(let J=0;J<6;J++)q(v.__webglFramebuffer[J],I,J);else{let J=I.texture.mipmaps;J&&J.length>0?q(v.__webglFramebuffer[0],I,0):q(v.__webglFramebuffer,I,0)}else if(X){v.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[J]),v.__webglDepthbuffer[J]===void 0)v.__webglDepthbuffer[J]=i.createRenderbuffer(),k(v.__webglDepthbuffer[J],I,!1);else{let ie=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=v.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,_e)}}else{let J=I.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),k(v.__webglDepthbuffer,I,!1);else{let ie=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,_e)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function W(I,v,X){let J=n.get(I);v!==void 0&&L(J.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&F(I)}function ne(I){let v=I.texture,X=n.get(I),J=n.get(v);I.addEventListener("dispose",y);let ie=I.textures,_e=I.isWebGLCubeRenderTarget===!0,ve=ie.length>1;if(ve||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=v.version,o.memory.textures++),_e){X.__webglFramebuffer=[];for(let se=0;se<6;se++)if(v.mipmaps&&v.mipmaps.length>0){X.__webglFramebuffer[se]=[];for(let he=0;he<v.mipmaps.length;he++)X.__webglFramebuffer[se][he]=i.createFramebuffer()}else X.__webglFramebuffer[se]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){X.__webglFramebuffer=[];for(let se=0;se<v.mipmaps.length;se++)X.__webglFramebuffer[se]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(ve)for(let se=0,he=ie.length;se<he;se++){let Ee=n.get(ie[se]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&Je(I)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let se=0;se<ie.length;se++){let he=ie[se];X.__webglColorRenderbuffer[se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[se]);let Ee=r.convert(he.format,he.colorSpace),Ve=r.convert(he.type),Re=_(he.internalFormat,Ee,Ve,he.normalized,he.colorSpace,I.isXRRenderTarget===!0),Se=qe(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Se,Re,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,X.__webglColorRenderbuffer[se])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),k(X.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_e){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),Ce(i.TEXTURE_CUBE_MAP,v);for(let se=0;se<6;se++)if(v.mipmaps&&v.mipmaps.length>0)for(let he=0;he<v.mipmaps.length;he++)L(X.__webglFramebuffer[se][he],I,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,he);else L(X.__webglFramebuffer[se],I,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);g(v)&&E(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ve){for(let se=0,he=ie.length;se<he;se++){let Ee=ie[se],Ve=n.get(Ee),Re=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Re=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Re,Ve.__webglTexture),Ce(Re,Ee),L(X.__webglFramebuffer,I,Ee,i.COLOR_ATTACHMENT0+se,Re,0),g(Ee)&&E(Re)}t.unbindTexture()}else{let se=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(se=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,J.__webglTexture),Ce(se,v),v.mipmaps&&v.mipmaps.length>0)for(let he=0;he<v.mipmaps.length;he++)L(X.__webglFramebuffer[he],I,v,i.COLOR_ATTACHMENT0,se,he);else L(X.__webglFramebuffer,I,v,i.COLOR_ATTACHMENT0,se,0);g(v)&&E(se),t.unbindTexture()}I.depthBuffer&&F(I)}function me(I){let v=I.textures;for(let X=0,J=v.length;X<J;X++){let ie=v[X];if(g(ie)){let _e=S(I),ve=n.get(ie).__webglTexture;t.bindTexture(_e,ve),E(_e),t.unbindTexture()}}}let xe=[],Le=[];function Oe(I){if(I.samples>0){if(Je(I)===!1){let v=I.textures,X=I.width,J=I.height,ie=i.COLOR_BUFFER_BIT,_e=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(I),se=v.length>1;if(se)for(let Ee=0;Ee<v.length;Ee++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer);let he=I.texture.mipmaps;he&&he.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Ee=0;Ee<v.length;Ee++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[Ee]);let Ve=n.get(v[Ee]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ve,0)}i.blitFramebuffer(0,0,X,J,0,0,X,J,ie,i.NEAREST),l===!0&&(xe.length=0,Le.length=0,xe.push(i.COLOR_ATTACHMENT0+Ee),I.depthBuffer&&I.resolveDepthBuffer===!1&&(xe.push(_e),Le.push(_e),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Le)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),se)for(let Ee=0;Ee<v.length;Ee++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,ve.__webglColorRenderbuffer[Ee]);let Ve=n.get(v[Ee]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,Ve,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let v=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function qe(I){return Math.min(s.maxSamples,I.samples)}function Je(I){let v=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function U(I){let v=o.render.frame;u.get(I)!==v&&(u.set(I,v),I.update())}function _t(I,v){let X=I.colorSpace,J=I.format,ie=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||X!==mn&&X!==Ii&&(at.getTransfer(X)===vt?(J!==Pn||ie!==vn)&&He("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$e("WebGLTextures: Unsupported texture color space:",X)),v}function et(I){return typeof HTMLImageElement!="undefined"&&I instanceof HTMLImageElement?(h.width=I.naturalWidth||I.width,h.height=I.naturalHeight||I.height):typeof VideoFrame!="undefined"&&I instanceof VideoFrame?(h.width=I.displayWidth,h.height=I.displayHeight):(h.width=I.width,h.height=I.height),h}this.allocateTextureUnit=j,this.resetTextureUnits=Y,this.getTextureUnits=te,this.setTextureUnits=V,this.setTexture2D=z,this.setTexture2DArray=G,this.setTexture3D=re,this.setTextureCube=ae,this.rebindTextures=W,this.setupRenderTarget=ne,this.updateRenderTargetMipmap=me,this.updateMultisampleRenderTarget=Oe,this.setupDepthRenderbuffer=F,this.setupFrameBufferTexture=L,this.useMultisampledRTT=Je,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function kM(i,e){function t(n,s=Ii){let r,o=at.getTransfer(s);if(n===vn)return i.UNSIGNED_BYTE;if(n===kl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Hl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===eu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===tu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===jh)return i.BYTE;if(n===Qh)return i.SHORT;if(n===Er)return i.UNSIGNED_SHORT;if(n===Bl)return i.INT;if(n===Jn)return i.UNSIGNED_INT;if(n===In)return i.FLOAT;if(n===hn)return i.HALF_FLOAT;if(n===nu)return i.ALPHA;if(n===iu)return i.RGB;if(n===Pn)return i.RGBA;if(n===ri)return i.DEPTH_COMPONENT;if(n===Ji)return i.DEPTH_STENCIL;if(n===Gl)return i.RED;if(n===Vl)return i.RED_INTEGER;if(n===$i)return i.RG;if(n===Wl)return i.RG_INTEGER;if(n===Xl)return i.RGBA_INTEGER;if(n===ea||n===ta||n===na||n===ia)if(o===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ql||n===Yl||n===Zl||n===Kl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ql)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Zl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Kl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Jl||n===$l||n===jl||n===Ql||n===ec||n===sa||n===tc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Jl||n===$l)return o===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===jl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ql)return r.COMPRESSED_R11_EAC;if(n===ec)return r.COMPRESSED_SIGNED_R11_EAC;if(n===sa)return r.COMPRESSED_RG11_EAC;if(n===tc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===lc||n===cc||n===hc||n===uc||n===dc||n===fc||n===pc||n===mc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===nc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ic)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===sc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===rc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===oc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ac)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===lc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===cc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===hc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===uc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===dc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===pc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===mc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===gc||n===xc||n===yc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===gc)return o===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_c||n===vc||n===ra||n===Mc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===_c)return r.COMPRESSED_RED_RGTC1_EXT;if(n===vc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ra)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Mc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Sr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var HM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,GM=`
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

}`,Iu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new To(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Dt({vertexShader:HM,fragmentShader:GM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new O(new Ms(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pu=class extends oi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,h=null,u=null,d=null,c=null,f=null,p=null,x=typeof XRWebGLBinding!="undefined",m=new Iu,g={},E=t.getContextAttributes(),S=null,_=null,A=[],b=[],M=new de,y=null,T=new Kt;T.viewport=new Mt;let R=new Kt;R.viewport=new Mt;let P=[T,R],N=new Dl,Y=null,te=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let oe=A[ee];return oe===void 0&&(oe=new lr,A[ee]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(ee){let oe=A[ee];return oe===void 0&&(oe=new lr,A[ee]=oe),oe.getGripSpace()},this.getHand=function(ee){let oe=A[ee];return oe===void 0&&(oe=new lr,A[ee]=oe),oe.getHandSpace()};function V(ee){let oe=b.indexOf(ee.inputSource);if(oe===-1)return;let ue=A[oe];ue!==void 0&&(ue.update(ee.inputSource,ee.frame,h||o),ue.dispatchEvent({type:ee.type,data:ee.inputSource}))}function j(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",C);for(let ee=0;ee<A.length;ee++){let oe=b[ee];oe!==null&&(b[ee]=null,A[ee].disconnect(oe))}Y=null,te=null,m.reset();for(let ee in g)delete g[ee];e.setRenderTarget(S),f=null,c=null,d=null,s=null,_=null,Ce.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){r=ee,n.isPresenting===!0&&He("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){a=ee,n.isPresenting===!0&&He("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(ee){h=ee},this.getBaseLayer=function(){return c!==null?c:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(ee){if(s=ee,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",j),s.addEventListener("inputsourceschange",C),E.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(M),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,be=null,ye=null;E.depth&&(ye=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=E.stencil?Ji:ri,be=E.stencil?Sr:Jn);let L={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};d=this.getBinding(),c=d.createProjectionLayer(L),s.updateRenderState({layers:[c]}),e.setPixelRatio(1),e.setSize(c.textureWidth,c.textureHeight,!1),_=new jt(c.textureWidth,c.textureHeight,{format:Pn,type:vn,depthTexture:new Si(c.textureWidth,c.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1})}else{let ue={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ue),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new jt(f.framebufferWidth,f.framebufferHeight,{format:Pn,type:vn,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await s.requestReferenceSpace(a),Ce.setContext(s),Ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function C(ee){for(let oe=0;oe<ee.removed.length;oe++){let ue=ee.removed[oe],be=b.indexOf(ue);be>=0&&(b[be]=null,A[be].disconnect(ue))}for(let oe=0;oe<ee.added.length;oe++){let ue=ee.added[oe],be=b.indexOf(ue);if(be===-1){for(let L=0;L<A.length;L++)if(L>=b.length){b.push(ue),be=L;break}else if(b[L]===null){b[L]=ue,be=L;break}if(be===-1)break}let ye=A[be];ye&&ye.connect(ue)}}let z=new D,G=new D;function re(ee,oe,ue){z.setFromMatrixPosition(oe.matrixWorld),G.setFromMatrixPosition(ue.matrixWorld);let be=z.distanceTo(G),ye=oe.projectionMatrix.elements,L=ue.projectionMatrix.elements,k=ye[14]/(ye[10]-1),q=ye[14]/(ye[10]+1),F=(ye[9]+1)/ye[5],W=(ye[9]-1)/ye[5],ne=(ye[8]-1)/ye[0],me=(L[8]+1)/L[0],xe=k*ne,Le=k*me,Oe=be/(-ne+me),qe=Oe*-ne;if(oe.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX(qe),ee.translateZ(Oe),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert(),ye[10]===-1)ee.projectionMatrix.copy(oe.projectionMatrix),ee.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{let Je=k+Oe,U=q+Oe,_t=xe-qe,et=Le+(be-qe),I=F*q/U*Je,v=W*q/U*Je;ee.projectionMatrix.makePerspective(_t,et,I,v,Je,U),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}}function ae(ee,oe){oe===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(oe.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(s===null)return;let oe=ee.near,ue=ee.far;m.texture!==null&&(m.depthNear>0&&(oe=m.depthNear),m.depthFar>0&&(ue=m.depthFar)),N.near=R.near=T.near=oe,N.far=R.far=T.far=ue,(Y!==N.near||te!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),Y=N.near,te=N.far),N.layers.mask=ee.layers.mask|6,T.layers.mask=N.layers.mask&-5,R.layers.mask=N.layers.mask&-3;let be=ee.parent,ye=N.cameras;ae(N,be);for(let L=0;L<ye.length;L++)ae(ye[L],be);ye.length===2?re(N,T,R):N.projectionMatrix.copy(T.projectionMatrix),$(ee,N,be)};function $(ee,oe,ue){ue===null?ee.matrix.copy(oe.matrixWorld):(ee.matrix.copy(ue.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(oe.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(oe.projectionMatrix),ee.projectionMatrixInverse.copy(oe.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=ps*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(c===null&&f===null))return l},this.setFoveation=function(ee){l=ee,c!==null&&(c.fixedFoveation=ee),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ee)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(ee){return g[ee]};let pe=null;function ce(ee,oe){if(u=oe.getViewerPose(h||o),p=oe,u!==null){let ue=u.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let be=!1;ue.length!==N.cameras.length&&(N.cameras.length=0,be=!0);for(let q=0;q<ue.length;q++){let F=ue[q],W=null;if(f!==null)W=f.getViewport(F);else{let me=d.getViewSubImage(c,F);W=me.viewport,q===0&&(e.setRenderTargetTextures(_,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(_))}let ne=P[q];ne===void 0&&(ne=new Kt,ne.layers.enable(q),ne.viewport=new Mt,P[q]=ne),ne.matrix.fromArray(F.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(F.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(W.x,W.y,W.width,W.height),q===0&&(N.matrix.copy(ne.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),be===!0&&N.cameras.push(ne)}let ye=s.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let q=d.getDepthInformation(ue[0]);q&&q.isValid&&q.texture&&m.init(q,s.renderState)}if(ye&&ye.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let q=0;q<ue.length;q++){let F=ue[q].camera;if(F){let W=g[F];W||(W=new To,g[F]=W);let ne=d.getCameraImage(F);W.sourceTexture=ne}}}}for(let ue=0;ue<A.length;ue++){let be=b[ue],ye=A[ue];be!==null&&ye!==void 0&&ye.update(be,oe,h||o)}pe&&pe(ee,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),p=null}let Ce=new em;Ce.setAnimationLoop(ce),this.setAnimationLoop=function(ee){pe=ee},this.dispose=function(){}}},VM=new nt,om=new tt;om.set(-1,0,0,0,1,0,0,0,1);function WM(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,lu(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,E,S,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),c(m,g),g.isMeshPhysicalMaterial&&f(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,E,S):g.isSpriteMaterial?h(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===nn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===nn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let E=e.get(g),S=E.envMap,_=E.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(VM.makeRotationFromEuler(_)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(om),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,E,S){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*E,m.scale.value=S*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function c(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,E){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===nn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let E=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function XM(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,A){let b=A.program;n.uniformBlockBinding(_,b)}function h(_,A){let b=s[_.id];b===void 0&&(m(_),b=u(_),s[_.id]=b,_.addEventListener("dispose",E));let M=A.program;n.updateUBOMapping(_,M);let y=e.render.frame;r[_.id]!==y&&(c(_),r[_.id]=y)}function u(_){let A=d();_.__bindingPointIndex=A;let b=i.createBuffer(),M=_.__size,y=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,M,y),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,A,b),b}function d(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return $e("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function c(_){let A=s[_.id],b=_.uniforms,M=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let y=0,T=b.length;y<T;y++){let R=b[y];if(Array.isArray(R))for(let P=0,N=R.length;P<N;P++)f(R[P],y,P,M);else f(R,y,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,A,b,M){if(x(_,A,b,M)===!0){let y=_.__offset,T=_.value;if(Array.isArray(T)){let R=0;for(let P=0;P<T.length;P++){let N=T[P],Y=g(N);p(N,_.__data,R),typeof N!="number"&&typeof N!="boolean"&&!N.isMatrix3&&!ArrayBuffer.isView(N)&&(R+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}}else p(T,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,_.__data)}}function p(_,A,b){typeof _=="number"||typeof _=="boolean"?A[0]=_:_.isMatrix3?(A[0]=_.elements[0],A[1]=_.elements[1],A[2]=_.elements[2],A[3]=0,A[4]=_.elements[3],A[5]=_.elements[4],A[6]=_.elements[5],A[7]=0,A[8]=_.elements[6],A[9]=_.elements[7],A[10]=_.elements[8],A[11]=0):ArrayBuffer.isView(_)?A.set(new _.constructor(_.buffer,_.byteOffset,A.length)):_.toArray(A,b)}function x(_,A,b,M){let y=_.value,T=A+"_"+b;if(M[T]===void 0)return typeof y=="number"||typeof y=="boolean"?M[T]=y:ArrayBuffer.isView(y)?M[T]=y.slice():M[T]=y.clone(),!0;{let R=M[T];if(typeof y=="number"||typeof y=="boolean"){if(R!==y)return M[T]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(R.equals(y)===!1)return R.copy(y),!0}}return!1}function m(_){let A=_.uniforms,b=0,M=16;for(let T=0,R=A.length;T<R;T++){let P=Array.isArray(A[T])?A[T]:[A[T]];for(let N=0,Y=P.length;N<Y;N++){let te=P[N],V=Array.isArray(te.value)?te.value:[te.value];for(let j=0,C=V.length;j<C;j++){let z=V[j],G=g(z),re=b%M,ae=re%G.boundary,$=re+ae;b+=ae,$!==0&&M-$<G.storage&&(b+=M-$),te.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),te.__offset=b,b+=G.storage}}}let y=b%M;return y>0&&(b+=M-y),_.__size=b,_.__cache={},this}function g(_){let A={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(A.boundary=4,A.storage=4):_.isVector2?(A.boundary=8,A.storage=8):_.isVector3||_.isColor?(A.boundary=16,A.storage=12):_.isVector4?(A.boundary=16,A.storage=16):_.isMatrix3?(A.boundary=48,A.storage=48):_.isMatrix4?(A.boundary=64,A.storage=64):_.isTexture?He("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(A.boundary=16,A.storage=_.byteLength):He("WebGLRenderer: Unsupported uniform value type.",_),A}function E(_){let A=_.target;A.removeEventListener("dispose",E);let b=o.indexOf(A.__bindingPointIndex);o.splice(b,1),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function S(){for(let _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:h,dispose:S}}var qM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),di=null;function YM(){return di===null&&(di=new Wi(qM,16,16,$i,hn),di.name="DFG_LUT",di.minFilter=Xt,di.magFilter=Xt,di.wrapS=Un,di.wrapT=Un,di.generateMipmaps=!1,di.needsUpdate=!0),di}var Rc=class{constructor(e={}){let{canvas:t=Mp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:c=!1,outputBufferType:f=vn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=f,m=new Set([Xl,Wl,Vl]),g=new Set([vn,Jn,Er,Sr,kl,Hl]),E=new Uint32Array(4),S=new Int32Array(4),_=new D,A=null,b=null,M=[],y=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,P=!1,N=null,Y=null,te=null,V=null;this._outputColorSpace=Ht;let j=0,C=0,z=null,G=-1,re=null,ae=new Mt,$=new Mt,pe=null,ce=new Ae(0),Ce=0,ee=t.width,oe=t.height,ue=1,be=null,ye=null,L=new Mt(0,0,ee,oe),k=new Mt(0,0,ee,oe),q=!1,F=new ur,W=!1,ne=!1,me=new nt,xe=new D,Le=new Mt,Oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qe=!1;function Je(){return z===null?ue:1}let U=n;function _t(w,H){return t.getContext(w,H)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"185"}`),t.addEventListener("webglcontextlost",Bt,!1),t.addEventListener("webglcontextrestored",Pt,!1),t.addEventListener("webglcontextcreationerror",Qn,!1),U===null){let H="webgl2";if(U=_t(H,w),U===null)throw _t(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(w){throw $e("WebGLRenderer: "+w.message),w}let et,I,v,X,J,ie,_e,ve,se,he,Ee,Ve,Re,Se,Ze,je,rt,B,Me,le,Te,De,fe;function Ge(){et=new ev(U),et.init(),Te=new kM(U,et),I=new q_(U,et,e,Te),v=new OM(U,et),I.reversedDepthBuffer&&c&&v.buffers.depth.setReversed(!0),Y=U.createFramebuffer(),te=U.createFramebuffer(),V=U.createFramebuffer(),X=new iv(U),J=new SM,ie=new BM(U,et,v,J,I,Te,X),_e=new Q_(R),ve=new ax(U),De=new W_(U,ve),se=new tv(U,ve,X,De),he=new rv(U,se,ve,De,X),B=new sv(U,I,ie),Ze=new Y_(J),Ee=new EM(R,_e,et,I,De,Ze),Ve=new WM(R,J),Re=new wM,Se=new LM(et),rt=new V_(R,_e,v,he,p,l),je=new FM(R,he,I),fe=new XM(U,X,I,v),Me=new X_(U,et,X),le=new nv(U,et,X),X.programs=Ee.programs,R.capabilities=I,R.extensions=et,R.properties=J,R.renderLists=Re,R.shadowMap=je,R.state=v,R.info=X}Ge(),x!==vn&&(T=new av(x,t.width,t.height,a,s,r));let Be=new Pu(R,U);this.xr=Be,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let w=et.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=et.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(w){w!==void 0&&(ue=w,this.setSize(ee,oe,!1))},this.getSize=function(w){return w.set(ee,oe)},this.setSize=function(w,H,Q=!0){if(Be.isPresenting){He("WebGLRenderer: Can't change size while VR device is presenting.");return}ee=w,oe=H,t.width=Math.floor(w*ue),t.height=Math.floor(H*ue),Q===!0&&(t.style.width=w+"px",t.style.height=H+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,w,H)},this.getDrawingBufferSize=function(w){return w.set(ee*ue,oe*ue).floor()},this.setDrawingBufferSize=function(w,H,Q){ee=w,oe=H,ue=Q,t.width=Math.floor(w*Q),t.height=Math.floor(H*Q),this.setViewport(0,0,w,H)},this.setEffects=function(w){if(x===vn){$e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let H=0;H<w.length;H++)if(w[H].isOutputPass===!0){He("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ae)},this.getViewport=function(w){return w.copy(L)},this.setViewport=function(w,H,Q,Z){w.isVector4?L.set(w.x,w.y,w.z,w.w):L.set(w,H,Q,Z),v.viewport(ae.copy(L).multiplyScalar(ue).round())},this.getScissor=function(w){return w.copy(k)},this.setScissor=function(w,H,Q,Z){w.isVector4?k.set(w.x,w.y,w.z,w.w):k.set(w,H,Q,Z),v.scissor($.copy(k).multiplyScalar(ue).round())},this.getScissorTest=function(){return q},this.setScissorTest=function(w){v.setScissorTest(q=w)},this.setOpaqueSort=function(w){be=w},this.setTransparentSort=function(w){ye=w},this.getClearColor=function(w){return w.copy(rt.getClearColor())},this.setClearColor=function(){rt.setClearColor(...arguments)},this.getClearAlpha=function(){return rt.getClearAlpha()},this.setClearAlpha=function(){rt.setClearAlpha(...arguments)},this.clear=function(w=!0,H=!0,Q=!0){let Z=0;if(w){let K=!1;if(z!==null){let Pe=z.texture.format;K=m.has(Pe)}if(K){let Pe=z.texture.type,ze=g.has(Pe),Ie=rt.getClearColor(),ke=rt.getClearAlpha(),We=Ie.r,ot=Ie.g,ut=Ie.b;ze?(E[0]=We,E[1]=ot,E[2]=ut,E[3]=ke,U.clearBufferuiv(U.COLOR,0,E)):(S[0]=We,S[1]=ot,S[2]=ut,S[3]=ke,U.clearBufferiv(U.COLOR,0,S))}else Z|=U.COLOR_BUFFER_BIT}H&&(Z|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(Z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&U.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),N=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Bt,!1),t.removeEventListener("webglcontextrestored",Pt,!1),t.removeEventListener("webglcontextcreationerror",Qn,!1),rt.dispose(),Re.dispose(),Se.dispose(),J.dispose(),_e.dispose(),he.dispose(),De.dispose(),fe.dispose(),Ee.dispose(),Be.dispose(),Be.removeEventListener("sessionstart",Vd),Be.removeEventListener("sessionend",Wd),ns.stop()};function Bt(w){w.preventDefault(),co("WebGLRenderer: Context Lost."),P=!0}function Pt(){co("WebGLRenderer: Context Restored."),P=!1;let w=X.autoReset,H=je.enabled,Q=je.autoUpdate,Z=je.needsUpdate,K=je.type;Ge(),X.autoReset=w,je.enabled=H,je.autoUpdate=Q,je.needsUpdate=Z,je.type=K}function Qn(w){$e("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ei(w){let H=w.target;H.removeEventListener("dispose",ei),T0(H)}function T0(w){w0(w),J.remove(w)}function w0(w){let H=J.get(w).programs;H!==void 0&&(H.forEach(function(Q){Ee.releaseProgram(Q)}),w.isShaderMaterial&&Ee.releaseShaderCache(w))}this.renderBufferDirect=function(w,H,Q,Z,K,Pe){H===null&&(H=Oe);let ze=K.isMesh&&K.matrixWorld.determinantAffine()<0,Ie=C0(w,H,Q,Z,K);v.setMaterial(Z,ze);let ke=Q.index,We=1;if(Z.wireframe===!0){if(ke=se.getWireframeAttribute(Q),ke===void 0)return;We=2}let ot=Q.drawRange,ut=Q.attributes.position,Ye=ot.start*We,Tt=(ot.start+ot.count)*We;Pe!==null&&(Ye=Math.max(Ye,Pe.start*We),Tt=Math.min(Tt,(Pe.start+Pe.count)*We)),ke!==null?(Ye=Math.max(Ye,0),Tt=Math.min(Tt,ke.count)):ut!=null&&(Ye=Math.max(Ye,0),Tt=Math.min(Tt,ut.count));let Vt=Tt-Ye;if(Vt<0||Vt===1/0)return;De.setup(K,Z,Ie,Q,ke);let kt,Rt=Me;if(ke!==null&&(kt=ve.get(ke),Rt=le,Rt.setIndex(kt)),K.isMesh)Z.wireframe===!0?(v.setLineWidth(Z.wireframeLinewidth*Je()),Rt.setMode(U.LINES)):Rt.setMode(U.TRIANGLES);else if(K.isLine){let on=Z.linewidth;on===void 0&&(on=1),v.setLineWidth(on*Je()),K.isLineSegments?Rt.setMode(U.LINES):K.isLineLoop?Rt.setMode(U.LINE_LOOP):Rt.setMode(U.LINE_STRIP)}else K.isPoints?Rt.setMode(U.POINTS):K.isSprite&&Rt.setMode(U.TRIANGLES);if(K.isBatchedMesh)if(et.get("WEBGL_multi_draw"))Rt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let on=K._multiDrawStarts,Ue=K._multiDrawCounts,En=K._multiDrawCount,yt=ke?ve.get(ke).bytesPerElement:1,Dn=J.get(Z).currentProgram.getUniforms();for(let ti=0;ti<En;ti++)Dn.setValue(U,"_gl_DrawID",ti),Rt.render(on[ti]/yt,Ue[ti])}else if(K.isInstancedMesh)Rt.renderInstances(Ye,Vt,K.count);else if(Q.isInstancedBufferGeometry){let on=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ue=Math.min(Q.instanceCount,on);Rt.renderInstances(Ye,Vt,Ue)}else Rt.render(Ye,Vt)};function Gd(w,H,Q){w.transparent===!0&&w.side===qt&&w.forceSinglePass===!1?(w.side=nn,w.needsUpdate=!0,ba(w,H,Q),w.side=Yn,w.needsUpdate=!0,ba(w,H,Q),w.side=qt):ba(w,H,Q)}this.compile=function(w,H,Q=null){Q===null&&(Q=w),b=Se.get(Q),b.init(H),y.push(b),Q.traverseVisible(function(K){K.isLight&&K.layers.test(H.layers)&&(b.pushLight(K),K.castShadow&&b.pushShadow(K))}),w!==Q&&w.traverseVisible(function(K){K.isLight&&K.layers.test(H.layers)&&(b.pushLight(K),K.castShadow&&b.pushShadow(K))}),b.setupLights();let Z=new Set;return w.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Pe=K.material;if(Pe)if(Array.isArray(Pe))for(let ze=0;ze<Pe.length;ze++){let Ie=Pe[ze];Gd(Ie,Q,K),Z.add(Ie)}else Gd(Pe,Q,K),Z.add(Pe)}),b=y.pop(),Z},this.compileAsync=function(w,H,Q=null){let Z=this.compile(w,H,Q);return new Promise(K=>{function Pe(){if(Z.forEach(function(ze){J.get(ze).currentProgram.isReady()&&Z.delete(ze)}),Z.size===0){K(w);return}setTimeout(Pe,10)}et.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let Qc=null;function A0(w){Qc&&Qc(w)}function Vd(){ns.stop()}function Wd(){ns.start()}let ns=new em;ns.setAnimationLoop(A0),typeof self!="undefined"&&ns.setContext(self),this.setAnimationLoop=function(w){Qc=w,Be.setAnimationLoop(w),w===null?ns.stop():ns.start()},Be.addEventListener("sessionstart",Vd),Be.addEventListener("sessionend",Wd),this.render=function(w,H){if(H!==void 0&&H.isCamera!==!0){$e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;N!==null&&N.renderStart(w,H);let Q=Be.enabled===!0&&Be.isPresenting===!0,Z=T!==null&&(z===null||Q)&&T.begin(R,z);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Be.enabled===!0&&Be.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(Be.cameraAutoUpdate===!0&&Be.updateCamera(H),H=Be.getCamera()),w.isScene===!0&&w.onBeforeRender(R,w,H,z),b=Se.get(w,y.length),b.init(H),b.state.textureUnits=ie.getTextureUnits(),y.push(b),me.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),F.setFromProjectionMatrix(me,qn,H.reversedDepth),ne=this.localClippingEnabled,W=Ze.init(this.clippingPlanes,ne),A=Re.get(w,M.length),A.init(),M.push(A),Be.enabled===!0&&Be.isPresenting===!0){let ze=R.xr.getDepthSensingMesh();ze!==null&&eh(ze,H,-1/0,R.sortObjects)}eh(w,H,0,R.sortObjects),A.finish(),R.sortObjects===!0&&A.sort(be,ye,H.reversedDepth),qe=Be.enabled===!1||Be.isPresenting===!1||Be.hasDepthSensing()===!1,qe&&rt.addToRenderList(A,w),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),W===!0&&Ze.beginShadows();let K=b.state.shadowsArray;if(je.render(K,w,H),W===!0&&Ze.endShadows(),(Z&&T.hasRenderPass())===!1){let ze=A.opaque,Ie=A.transmissive;if(b.setupLights(),H.isArrayCamera){let ke=H.cameras;if(Ie.length>0)for(let We=0,ot=ke.length;We<ot;We++){let ut=ke[We];qd(ze,Ie,w,ut)}qe&&rt.render(w);for(let We=0,ot=ke.length;We<ot;We++){let ut=ke[We];Xd(A,w,ut,ut.viewport)}}else Ie.length>0&&qd(ze,Ie,w,H),qe&&rt.render(w),Xd(A,w,H)}z!==null&&C===0&&(ie.updateMultisampleRenderTarget(z),ie.updateRenderTargetMipmap(z)),Z&&T.end(R),w.isScene===!0&&w.onAfterRender(R,w,H),De.resetDefaultState(),G=-1,re=null,y.pop(),y.length>0?(b=y[y.length-1],ie.setTextureUnits(b.state.textureUnits),W===!0&&Ze.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,M.pop(),M.length>0?A=M[M.length-1]:A=null,N!==null&&N.renderEnd()};function eh(w,H,Q,Z){if(w.visible===!1)return;if(w.layers.test(H.layers)){if(w.isGroup)Q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(H);else if(w.isLightProbeGrid)b.pushLightProbeGrid(w);else if(w.isLight)b.pushLight(w),w.castShadow&&b.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||F.intersectsSprite(w)){Z&&Le.setFromMatrixPosition(w.matrixWorld).applyMatrix4(me);let ze=he.update(w),Ie=w.material;Ie.visible&&A.push(w,ze,Ie,Q,Le.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||F.intersectsObject(w))){let ze=he.update(w),Ie=w.material;if(Z&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Le.copy(w.boundingSphere.center)):(ze.boundingSphere===null&&ze.computeBoundingSphere(),Le.copy(ze.boundingSphere.center)),Le.applyMatrix4(w.matrixWorld).applyMatrix4(me)),Array.isArray(Ie)){let ke=ze.groups;for(let We=0,ot=ke.length;We<ot;We++){let ut=ke[We],Ye=Ie[ut.materialIndex];Ye&&Ye.visible&&A.push(w,ze,Ye,Q,Le.z,ut)}}else Ie.visible&&A.push(w,ze,Ie,Q,Le.z,null)}}let Pe=w.children;for(let ze=0,Ie=Pe.length;ze<Ie;ze++)eh(Pe[ze],H,Q,Z)}function Xd(w,H,Q,Z){let{opaque:K,transmissive:Pe,transparent:ze}=w;b.setupLightsView(Q),W===!0&&Ze.setGlobalState(R.clippingPlanes,Q),Z&&v.viewport(ae.copy(Z)),K.length>0&&Ma(K,H,Q),Pe.length>0&&Ma(Pe,H,Q),ze.length>0&&Ma(ze,H,Q),v.buffers.depth.setTest(!0),v.buffers.depth.setMask(!0),v.buffers.color.setMask(!0),v.setPolygonOffset(!1)}function qd(w,H,Q,Z){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[Z.id]===void 0){let Ye=et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[Z.id]=new jt(1,1,{generateMipmaps:!0,type:Ye?hn:vn,minFilter:Kn,samples:Math.max(4,I.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace})}let Pe=b.state.transmissionRenderTarget[Z.id],ze=Z.viewport||ae;Pe.setSize(ze.z*R.transmissionResolutionScale,ze.w*R.transmissionResolutionScale);let Ie=R.getRenderTarget(),ke=R.getActiveCubeFace(),We=R.getActiveMipmapLevel();R.setRenderTarget(Pe),R.getClearColor(ce),Ce=R.getClearAlpha(),Ce<1&&R.setClearColor(16777215,.5),R.clear(),qe&&rt.render(Q);let ot=R.toneMapping;R.toneMapping=Zn;let ut=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),b.setupLightsView(Z),W===!0&&Ze.setGlobalState(R.clippingPlanes,Z),Ma(w,Q,Z),ie.updateMultisampleRenderTarget(Pe),ie.updateRenderTargetMipmap(Pe),et.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let Tt=0,Vt=H.length;Tt<Vt;Tt++){let kt=H[Tt],{object:Rt,geometry:on,material:Ue,group:En}=kt;if(Ue.side===qt&&Rt.layers.test(Z.layers)){let yt=Ue.side;Ue.side=nn,Ue.needsUpdate=!0,Yd(Rt,Q,Z,on,Ue,En),Ue.side=yt,Ue.needsUpdate=!0,Ye=!0}}Ye===!0&&(ie.updateMultisampleRenderTarget(Pe),ie.updateRenderTargetMipmap(Pe))}R.setRenderTarget(Ie,ke,We),R.setClearColor(ce,Ce),ut!==void 0&&(Z.viewport=ut),R.toneMapping=ot}function Ma(w,H,Q){let Z=H.isScene===!0?H.overrideMaterial:null;for(let K=0,Pe=w.length;K<Pe;K++){let ze=w[K],{object:Ie,geometry:ke,group:We}=ze,ot=ze.material;ot.allowOverride===!0&&Z!==null&&(ot=Z),Ie.layers.test(Q.layers)&&Yd(Ie,H,Q,ke,ot,We)}}function Yd(w,H,Q,Z,K,Pe){w.onBeforeRender(R,H,Q,Z,K,Pe),w.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),K.onBeforeRender(R,H,Q,Z,w,Pe),K.transparent===!0&&K.side===qt&&K.forceSinglePass===!1?(K.side=nn,K.needsUpdate=!0,R.renderBufferDirect(Q,H,Z,K,w,Pe),K.side=Yn,K.needsUpdate=!0,R.renderBufferDirect(Q,H,Z,K,w,Pe),K.side=qt):R.renderBufferDirect(Q,H,Z,K,w,Pe),w.onAfterRender(R,H,Q,Z,K,Pe)}function ba(w,H,Q){H.isScene!==!0&&(H=Oe);let Z=J.get(w),K=b.state.lights,Pe=b.state.shadowsArray,ze=K.state.version,Ie=Ee.getParameters(w,K.state,Pe,H,Q,b.state.lightProbeGridArray),ke=Ee.getProgramCacheKey(Ie),We=Z.programs;Z.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?H.environment:null,Z.fog=H.fog;let ot=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;Z.envMap=_e.get(w.envMap||Z.environment,ot),Z.envMapRotation=Z.environment!==null&&w.envMap===null?H.environmentRotation:w.envMapRotation,We===void 0&&(w.addEventListener("dispose",ei),We=new Map,Z.programs=We);let ut=We.get(ke);if(ut!==void 0){if(Z.currentProgram===ut&&Z.lightsStateVersion===ze)return Kd(w,Ie),ut}else Ie.uniforms=Ee.getUniforms(w),N!==null&&w.isNodeMaterial&&N.build(w,Q,Ie),w.onBeforeCompile(Ie,R),ut=Ee.acquireProgram(Ie,ke),We.set(ke,ut),Z.uniforms=Ie.uniforms;let Ye=Z.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ye.clippingPlanes=Ze.uniform),Kd(w,Ie),Z.needsLights=P0(w),Z.lightsStateVersion=ze,Z.needsLights&&(Ye.ambientLightColor.value=K.state.ambient,Ye.lightProbe.value=K.state.probe,Ye.directionalLights.value=K.state.directional,Ye.directionalLightShadows.value=K.state.directionalShadow,Ye.spotLights.value=K.state.spot,Ye.spotLightShadows.value=K.state.spotShadow,Ye.rectAreaLights.value=K.state.rectArea,Ye.ltc_1.value=K.state.rectAreaLTC1,Ye.ltc_2.value=K.state.rectAreaLTC2,Ye.pointLights.value=K.state.point,Ye.pointLightShadows.value=K.state.pointShadow,Ye.hemisphereLights.value=K.state.hemi,Ye.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ye.spotLightMatrix.value=K.state.spotLightMatrix,Ye.spotLightMap.value=K.state.spotLightMap,Ye.pointShadowMatrix.value=K.state.pointShadowMatrix),Z.lightProbeGrid=b.state.lightProbeGridArray.length>0,Z.currentProgram=ut,Z.uniformsList=null,ut}function Zd(w){if(w.uniformsList===null){let H=w.currentProgram.getUniforms();w.uniformsList=Rr.seqWithValue(H.seq,w.uniforms)}return w.uniformsList}function Kd(w,H){let Q=J.get(w);Q.outputColorSpace=H.outputColorSpace,Q.batching=H.batching,Q.batchingColor=H.batchingColor,Q.instancing=H.instancing,Q.instancingColor=H.instancingColor,Q.instancingMorph=H.instancingMorph,Q.skinning=H.skinning,Q.morphTargets=H.morphTargets,Q.morphNormals=H.morphNormals,Q.morphColors=H.morphColors,Q.morphTargetsCount=H.morphTargetsCount,Q.numClippingPlanes=H.numClippingPlanes,Q.numIntersection=H.numClipIntersection,Q.vertexAlphas=H.vertexAlphas,Q.vertexTangents=H.vertexTangents,Q.toneMapping=H.toneMapping}function R0(w,H){if(w.length===0)return null;if(w.length===1)return w[0].texture!==null?w[0]:null;_.setFromMatrixPosition(H.matrixWorld);for(let Q=0,Z=w.length;Q<Z;Q++){let K=w[Q];if(K.texture!==null&&K.boundingBox.containsPoint(_))return K}return null}function C0(w,H,Q,Z,K){H.isScene!==!0&&(H=Oe),ie.resetTextureUnits();let Pe=H.fog,ze=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?H.environment:null,Ie=z===null?R.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:at.workingColorSpace,ke=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,We=_e.get(Z.envMap||ze,ke),ot=Z.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,ut=!!Q.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ye=!!Q.morphAttributes.position,Tt=!!Q.morphAttributes.normal,Vt=!!Q.morphAttributes.color,kt=Zn;Z.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(kt=R.toneMapping);let Rt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,on=Rt!==void 0?Rt.length:0,Ue=J.get(Z),En=b.state.lights;if(W===!0&&(ne===!0||w!==re)){let Lt=w===re&&Z.id===G;Ze.setState(Z,w,Lt)}let yt=!1;Z.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==En.state.version||Ue.outputColorSpace!==Ie||K.isBatchedMesh&&Ue.batching===!1||!K.isBatchedMesh&&Ue.batching===!0||K.isBatchedMesh&&Ue.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&Ue.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&Ue.instancing===!1||!K.isInstancedMesh&&Ue.instancing===!0||K.isSkinnedMesh&&Ue.skinning===!1||!K.isSkinnedMesh&&Ue.skinning===!0||K.isInstancedMesh&&Ue.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ue.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ue.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ue.instancingMorph===!1&&K.morphTexture!==null||Ue.envMap!==We||Z.fog===!0&&Ue.fog!==Pe||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==Ze.numPlanes||Ue.numIntersection!==Ze.numIntersection)||Ue.vertexAlphas!==ot||Ue.vertexTangents!==ut||Ue.morphTargets!==Ye||Ue.morphNormals!==Tt||Ue.morphColors!==Vt||Ue.toneMapping!==kt||Ue.morphTargetsCount!==on||!!Ue.lightProbeGrid!=b.state.lightProbeGridArray.length>0)&&(yt=!0):(yt=!0,Ue.__version=Z.version);let Dn=Ue.currentProgram;yt===!0&&(Dn=ba(Z,H,K),N&&Z.isNodeMaterial&&N.onUpdateProgram(Z,Dn,Ue));let ti=!1,Li=!1,zs=!1,Ct=Dn.getUniforms(),Wt=Ue.uniforms;if(v.useProgram(Dn.program)&&(ti=!0,Li=!0,zs=!0),Z.id!==G&&(G=Z.id,Li=!0),Ue.needsLights){let Lt=R0(b.state.lightProbeGridArray,K);Ue.lightProbeGrid!==Lt&&(Ue.lightProbeGrid=Lt,Li=!0)}if(ti||re!==w){v.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Ct.setValue(U,"projectionMatrix",w.projectionMatrix),Ct.setValue(U,"viewMatrix",w.matrixWorldInverse);let Ni=Ct.map.cameraPosition;Ni!==void 0&&Ni.setValue(U,xe.setFromMatrixPosition(w.matrixWorld)),I.logarithmicDepthBuffer&&Ct.setValue(U,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Ct.setValue(U,"isOrthographic",w.isOrthographicCamera===!0),re!==w&&(re=w,Li=!0,zs=!0)}if(Ue.needsLights&&(En.state.directionalShadowMap.length>0&&Ct.setValue(U,"directionalShadowMap",En.state.directionalShadowMap,ie),En.state.spotShadowMap.length>0&&Ct.setValue(U,"spotShadowMap",En.state.spotShadowMap,ie),En.state.pointShadowMap.length>0&&Ct.setValue(U,"pointShadowMap",En.state.pointShadowMap,ie)),K.isSkinnedMesh){Ct.setOptional(U,K,"bindMatrix"),Ct.setOptional(U,K,"bindMatrixInverse");let Lt=K.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),Ct.setValue(U,"boneTexture",Lt.boneTexture,ie))}K.isBatchedMesh&&(Ct.setOptional(U,K,"batchingTexture"),Ct.setValue(U,"batchingTexture",K._matricesTexture,ie),Ct.setOptional(U,K,"batchingIdTexture"),Ct.setValue(U,"batchingIdTexture",K._indirectTexture,ie),Ct.setOptional(U,K,"batchingColorTexture"),K._colorsTexture!==null&&Ct.setValue(U,"batchingColorTexture",K._colorsTexture,ie));let Di=Q.morphAttributes;if((Di.position!==void 0||Di.normal!==void 0||Di.color!==void 0)&&B.update(K,Q,Dn),(Li||Ue.receiveShadow!==K.receiveShadow)&&(Ue.receiveShadow=K.receiveShadow,Ct.setValue(U,"receiveShadow",K.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&H.environment!==null&&(Wt.envMapIntensity.value=H.environmentIntensity),Wt.dfgLUT!==void 0&&(Wt.dfgLUT.value=YM()),Li){if(Ct.setValue(U,"toneMappingExposure",R.toneMappingExposure),Ue.needsLights&&I0(Wt,zs),Pe&&Z.fog===!0&&Ve.refreshFogUniforms(Wt,Pe),Ve.refreshMaterialUniforms(Wt,Z,ue,oe,b.state.transmissionRenderTarget[w.id]),Ue.needsLights&&Ue.lightProbeGrid){let Lt=Ue.lightProbeGrid;Wt.probesSH.value=Lt.texture,Wt.probesMin.value.copy(Lt.boundingBox.min),Wt.probesMax.value.copy(Lt.boundingBox.max),Wt.probesResolution.value.copy(Lt.resolution)}Rr.upload(U,Zd(Ue),Wt,ie)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Rr.upload(U,Zd(Ue),Wt,ie),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Ct.setValue(U,"center",K.center),Ct.setValue(U,"modelViewMatrix",K.modelViewMatrix),Ct.setValue(U,"normalMatrix",K.normalMatrix),Ct.setValue(U,"modelMatrix",K.matrixWorld),Z.uniformsGroups!==void 0){let Lt=Z.uniformsGroups;for(let Ni=0,Fs=Lt.length;Ni<Fs;Ni++){let Jd=Lt[Ni];fe.update(Jd,Dn),fe.bind(Jd,Dn)}}return Dn}function I0(w,H){w.ambientLightColor.needsUpdate=H,w.lightProbe.needsUpdate=H,w.directionalLights.needsUpdate=H,w.directionalLightShadows.needsUpdate=H,w.pointLights.needsUpdate=H,w.pointLightShadows.needsUpdate=H,w.spotLights.needsUpdate=H,w.spotLightShadows.needsUpdate=H,w.rectAreaLights.needsUpdate=H,w.hemisphereLights.needsUpdate=H}function P0(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(w,H,Q){let Z=J.get(w);Z.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),J.get(w.texture).__webglTexture=H,J.get(w.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:Q,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,H){let Q=J.get(w);Q.__webglFramebuffer=H,Q.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(w,H=0,Q=0){z=w,j=H,C=Q;let Z=null,K=!1,Pe=!1;if(w){let Ie=J.get(w);if(Ie.__useDefaultFramebuffer!==void 0){v.bindFramebuffer(U.FRAMEBUFFER,Ie.__webglFramebuffer),ae.copy(w.viewport),$.copy(w.scissor),pe=w.scissorTest,v.viewport(ae),v.scissor($),v.setScissorTest(pe),G=-1;return}else if(Ie.__webglFramebuffer===void 0)ie.setupRenderTarget(w);else if(Ie.__hasExternalTextures)ie.rebindTextures(w,J.get(w.texture).__webglTexture,J.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let ot=w.depthTexture;if(Ie.__boundDepthTexture!==ot){if(ot!==null&&J.has(ot)&&(w.width!==ot.image.width||w.height!==ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ie.setupDepthRenderbuffer(w)}}let ke=w.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(Pe=!0);let We=J.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(We[H])?Z=We[H][Q]:Z=We[H],K=!0):w.samples>0&&ie.useMultisampledRTT(w)===!1?Z=J.get(w).__webglMultisampledFramebuffer:Array.isArray(We)?Z=We[Q]:Z=We,ae.copy(w.viewport),$.copy(w.scissor),pe=w.scissorTest}else ae.copy(L).multiplyScalar(ue).floor(),$.copy(k).multiplyScalar(ue).floor(),pe=q;if(Q!==0&&(Z=Y),v.bindFramebuffer(U.FRAMEBUFFER,Z)&&v.drawBuffers(w,Z),v.viewport(ae),v.scissor($),v.setScissorTest(pe),K){let Ie=J.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ie.__webglTexture,Q)}else if(Pe){let Ie=H;for(let ke=0;ke<w.textures.length;ke++){let We=J.get(w.textures[ke]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+ke,We.__webglTexture,Q,Ie)}}else if(w!==null&&Q!==0){let Ie=J.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ie.__webglTexture,Q)}G=-1},this.readRenderTargetPixels=function(w,H,Q,Z,K,Pe,ze,Ie=0){if(!(w&&w.isWebGLRenderTarget)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=J.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ze!==void 0&&(ke=ke[ze]),ke){v.bindFramebuffer(U.FRAMEBUFFER,ke);try{let We=w.textures[Ie],ot=We.format,ut=We.type;if(w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ie),!I.textureFormatReadable(ot)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!I.textureTypeReadable(ut)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=w.width-Z&&Q>=0&&Q<=w.height-K&&U.readPixels(H,Q,Z,K,Te.convert(ot),Te.convert(ut),Pe)}finally{let We=z!==null?J.get(z).__webglFramebuffer:null;v.bindFramebuffer(U.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(w,H,Q,Z,K,Pe,ze,Ie=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=J.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ze!==void 0&&(ke=ke[ze]),ke)if(H>=0&&H<=w.width-Z&&Q>=0&&Q<=w.height-K){v.bindFramebuffer(U.FRAMEBUFFER,ke);let We=w.textures[Ie],ot=We.format,ut=We.type;if(w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ie),!I.textureFormatReadable(ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!I.textureTypeReadable(ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ye=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ye),U.bufferData(U.PIXEL_PACK_BUFFER,Pe.byteLength,U.STREAM_READ),U.readPixels(H,Q,Z,K,Te.convert(ot),Te.convert(ut),0);let Tt=z!==null?J.get(z).__webglFramebuffer:null;v.bindFramebuffer(U.FRAMEBUFFER,Tt);let Vt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Ep(U,Vt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ye),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Pe),U.deleteBuffer(Ye),U.deleteSync(Vt),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,H=null,Q=0){let Z=Math.pow(2,-Q),K=Math.floor(w.image.width*Z),Pe=Math.floor(w.image.height*Z),ze=H!==null?H.x:0,Ie=H!==null?H.y:0;ie.setTexture2D(w,0),U.copyTexSubImage2D(U.TEXTURE_2D,Q,0,0,ze,Ie,K,Pe),v.unbindTexture()},this.copyTextureToTexture=function(w,H,Q=null,Z=null,K=0,Pe=0){let ze,Ie,ke,We,ot,ut,Ye,Tt,Vt,kt=w.isCompressedTexture?w.mipmaps[Pe]:w.image;if(Q!==null)ze=Q.max.x-Q.min.x,Ie=Q.max.y-Q.min.y,ke=Q.isBox3?Q.max.z-Q.min.z:1,We=Q.min.x,ot=Q.min.y,ut=Q.isBox3?Q.min.z:0;else{let Wt=Math.pow(2,-K);ze=Math.floor(kt.width*Wt),Ie=Math.floor(kt.height*Wt),w.isDataArrayTexture?ke=kt.depth:w.isData3DTexture?ke=Math.floor(kt.depth*Wt):ke=1,We=0,ot=0,ut=0}Z!==null?(Ye=Z.x,Tt=Z.y,Vt=Z.z):(Ye=0,Tt=0,Vt=0);let Rt=Te.convert(H.format),on=Te.convert(H.type),Ue;H.isData3DTexture?(ie.setTexture3D(H,0),Ue=U.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(ie.setTexture2DArray(H,0),Ue=U.TEXTURE_2D_ARRAY):(ie.setTexture2D(H,0),Ue=U.TEXTURE_2D),v.activeTexture(U.TEXTURE0),v.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,H.flipY),v.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),v.pixelStorei(U.UNPACK_ALIGNMENT,H.unpackAlignment);let En=v.getParameter(U.UNPACK_ROW_LENGTH),yt=v.getParameter(U.UNPACK_IMAGE_HEIGHT),Dn=v.getParameter(U.UNPACK_SKIP_PIXELS),ti=v.getParameter(U.UNPACK_SKIP_ROWS),Li=v.getParameter(U.UNPACK_SKIP_IMAGES);v.pixelStorei(U.UNPACK_ROW_LENGTH,kt.width),v.pixelStorei(U.UNPACK_IMAGE_HEIGHT,kt.height),v.pixelStorei(U.UNPACK_SKIP_PIXELS,We),v.pixelStorei(U.UNPACK_SKIP_ROWS,ot),v.pixelStorei(U.UNPACK_SKIP_IMAGES,ut);let zs=w.isDataArrayTexture||w.isData3DTexture,Ct=H.isDataArrayTexture||H.isData3DTexture;if(w.isDepthTexture){let Wt=J.get(w),Di=J.get(H),Lt=J.get(Wt.__renderTarget),Ni=J.get(Di.__renderTarget);v.bindFramebuffer(U.READ_FRAMEBUFFER,Lt.__webglFramebuffer),v.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ni.__webglFramebuffer);for(let Fs=0;Fs<ke;Fs++)zs&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,J.get(w).__webglTexture,K,ut+Fs),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,J.get(H).__webglTexture,Pe,Vt+Fs)),U.blitFramebuffer(We,ot,ze,Ie,Ye,Tt,ze,Ie,U.DEPTH_BUFFER_BIT,U.NEAREST);v.bindFramebuffer(U.READ_FRAMEBUFFER,null),v.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(K!==0||w.isRenderTargetTexture||J.has(w)){let Wt=J.get(w),Di=J.get(H);v.bindFramebuffer(U.READ_FRAMEBUFFER,te),v.bindFramebuffer(U.DRAW_FRAMEBUFFER,V);for(let Lt=0;Lt<ke;Lt++)zs?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Wt.__webglTexture,K,ut+Lt):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Wt.__webglTexture,K),Ct?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Di.__webglTexture,Pe,Vt+Lt):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Di.__webglTexture,Pe),K!==0?U.blitFramebuffer(We,ot,ze,Ie,Ye,Tt,ze,Ie,U.COLOR_BUFFER_BIT,U.NEAREST):Ct?U.copyTexSubImage3D(Ue,Pe,Ye,Tt,Vt+Lt,We,ot,ze,Ie):U.copyTexSubImage2D(Ue,Pe,Ye,Tt,We,ot,ze,Ie);v.bindFramebuffer(U.READ_FRAMEBUFFER,null),v.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ct?w.isDataTexture||w.isData3DTexture?U.texSubImage3D(Ue,Pe,Ye,Tt,Vt,ze,Ie,ke,Rt,on,kt.data):H.isCompressedArrayTexture?U.compressedTexSubImage3D(Ue,Pe,Ye,Tt,Vt,ze,Ie,ke,Rt,kt.data):U.texSubImage3D(Ue,Pe,Ye,Tt,Vt,ze,Ie,ke,Rt,on,kt):w.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Pe,Ye,Tt,ze,Ie,Rt,on,kt.data):w.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Pe,Ye,Tt,kt.width,kt.height,Rt,kt.data):U.texSubImage2D(U.TEXTURE_2D,Pe,Ye,Tt,ze,Ie,Rt,on,kt);v.pixelStorei(U.UNPACK_ROW_LENGTH,En),v.pixelStorei(U.UNPACK_IMAGE_HEIGHT,yt),v.pixelStorei(U.UNPACK_SKIP_PIXELS,Dn),v.pixelStorei(U.UNPACK_SKIP_ROWS,ti),v.pixelStorei(U.UNPACK_SKIP_IMAGES,Li),Pe===0&&H.generateMipmaps&&U.generateMipmap(Ue),v.unbindTexture()},this.initRenderTarget=function(w){J.get(w).__webglFramebuffer===void 0&&ie.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?ie.setTextureCube(w,0):w.isData3DTexture?ie.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?ie.setTexture2DArray(w,0):ie.setTexture2D(w,0),v.unbindTexture()},this.resetState=function(){j=0,C=0,z=null,v.reset(),De.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}};function Lu(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new wt,h=0;for(let u=0;u<i.length;++u){let d=i[u],c=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),c++}if(c!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(e){let f;if(t)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,f,u),h+=f}}if(t){let u=0,d=[];for(let c=0;c<i.length;++c){let f=i[c].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+u);u+=i[c].attributes.position.count}l.setIndex(d)}for(let u in r){let d=lm(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(let u in o){let d=o[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let c=0;c<d;++c){let f=[];for(let x=0;x<o[u].length;++x)f.push(o[u][x][c]);let p=lm(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function lm(i){let e,t,n,s=-1,r=0;for(let h=0;h<i.length;++h){let u=i[h];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new Ut(o,t,n),l=0;for(let h=0;h<i.length;++h){let u=i[h];if(u.isInterleavedBufferAttribute){let d=l/t;for(let c=0,f=u.count;c<f;c++)for(let p=0;p<t;p++){let x=u.getComponent(c,p);a.setComponent(c+d,p,x)}}else o.set(u.array,l);l+=u.count*t}return s!==void 0&&(a.gpuType=s),a}function Du(i,e){if(e===su)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Tr||e===oa){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Tr)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function cm(i){let e=new Map,t=new Map,n=i.clone();return hm(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function hm(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)hm(i.children[n],e.children[n],t)}var Pc=class extends hi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ku(t)}),this.register(function(t){return new Hu(t)}),this.register(function(t){return new Ju(t)}),this.register(function(t){return new $u(t)}),this.register(function(t){return new ju(t)}),this.register(function(t){return new Vu(t)}),this.register(function(t){return new Wu(t)}),this.register(function(t){return new Xu(t)}),this.register(function(t){return new qu(t)}),this.register(function(t){return new Bu(t)}),this.register(function(t){return new Yu(t)}),this.register(function(t){return new Gu(t)}),this.register(function(t){return new Ku(t)}),this.register(function(t){return new Zu(t)}),this.register(function(t){return new Fu(t)}),this.register(function(t){return new Lc(t,ft.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Lc(t,ft.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Qu(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let h=Ci.extractUrlBase(e);o=Ci.resolveURL(h,this.path)}else o=Ci.extractUrlBase(e);this.manager.itemStart(e);let a=function(h){s?s(h):console.error(h),r.manager.itemError(e),r.manager.itemEnd(e)},l=new vr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(h){try{r.parse(h,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===mm){try{o[ft.KHR_BINARY_GLTF]=new ed(e)}catch(d){s&&s(d);return}r=JSON.parse(o[ft.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let h=new ad(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});h.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let d=this.pluginCallbacks[u](h);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[d.name]=d,o[d.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let d=r.extensionsUsed[u],c=r.extensionsRequired||[];switch(d){case ft.KHR_MATERIALS_UNLIT:o[d]=new Ou;break;case ft.KHR_DRACO_MESH_COMPRESSION:o[d]=new td(r,this.dracoLoader);break;case ft.KHR_TEXTURE_TRANSFORM:o[d]=new nd;break;case ft.KHR_MESH_QUANTIZATION:o[d]=new id;break;default:c.indexOf(d)>=0&&a[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}h.setExtensions(o),h.setPlugins(a),h.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function ZM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Yt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var ft={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Fu=class{constructor(e){this.parser=e,this.name=ft.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],h,u=new Ae(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],mn);let d=l.range!==void 0?l.range:0;switch(l.type){case"directional":h=new Zi(u),h.target.position.set(0,0,-1),h.add(h.target);break;case"point":h=new Es(u),h.distance=d;break;case"spot":h=new Wo(u),h.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,h.angle=l.spot.outerConeAngle,h.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,h.target.position.set(0,0,-1),h.add(h.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return h.position.set(0,0,0),pi(h,l),l.intensity!==void 0&&(h.intensity=l.intensity),h.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(h),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Ou=class{constructor(){this.name=ft.KHR_MATERIALS_UNLIT}getMaterialType(){return Qe}extendParams(e,t,n){let s=[];e.color=new Ae(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],mn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ht))}return Promise.all(s)}},Bu=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},ku=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?yn:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new de(r,r)}return Promise.all(s)}},Hu=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?yn:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Gu=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?yn:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Vu=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_SHEEN}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?yn:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ae(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],mn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Ht)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Wu=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?yn:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Xu=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_VOLUME}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?yn:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ae().setRGB(r[0],r[1],r[2],mn),Promise.all(s)}},qu=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_IOR}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?yn:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Yu=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?yn:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ae().setRGB(r[0],r[1],r[2],mn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Ht)),Promise.all(s)}},Zu=class{constructor(e){this.parser=e,this.name=ft.EXT_MATERIALS_BUMP}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?yn:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Ku=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?yn:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Ju=class{constructor(e){this.parser=e,this.name=ft.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},$u=class{constructor(e){this.parser=e,this.name=ft.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let h=n.options.manager.getHandler(a.uri);h!==null&&(l=h)}return n.loadTextureImage(e,o.source,l)}},ju=class{constructor(e){this.parser=e,this.name=ft.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let h=n.options.manager.getHandler(a.uri);h!==null&&(l=h)}return n.loadTextureImage(e,o.source,l)}},Lc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,h=s.byteLength||0,u=s.count,d=s.byteStride,c=new Uint8Array(a,l,h);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,d,c,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*d);return o.decodeGltfBuffer(new Uint8Array(f),u,d,c,s.mode,s.filter),f})})}else return null}},Qu=class{constructor(e){this.name=ft.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let h of s.primitives)if(h.mode!==Bn.TRIANGLES&&h.mode!==Bn.TRIANGLE_STRIP&&h.mode!==Bn.TRIANGLE_FAN&&h.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let h in o)a.push(this.parser.getDependency("accessor",o[h]).then(u=>(l[h]=u,l[h])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(h=>{let u=h.pop(),d=u.isGroup?u.children:[u],c=h[0].count,f=[];for(let p of d){let x=new nt,m=new D,g=new wn,E=new D(1,1,1),S=new vo(p.geometry,p.material,c);for(let _=0;_<c;_++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,_),l.SCALE&&E.fromBufferAttribute(l.SCALE,_),S.setMatrixAt(_,x.compose(m,g,E));for(let _ in l)if(_==="_COLOR_0"){let A=l[_];S.instanceColor=new Xi(A.array,A.itemSize,A.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&p.geometry.setAttribute(_,l[_]);Nt.prototype.copy.call(S,p),this.parser.assignFinalMaterial(S),f.push(S)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},mm="glTF",ua=12,um={JSON:1313821514,BIN:5130562},ed=class{constructor(e){this.name=ft.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ua),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==mm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ua,r=new DataView(e,ua),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===um.JSON){let h=new Uint8Array(e,ua+o,a);this.content=n.decode(h)}else if(l===um.BIN){let h=ua+o;this.body=e.slice(h,h+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},td=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ft.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},h={};for(let u in o){let d=rd[u]||u.toLowerCase();a[d]=o[u]}for(let u in e.attributes){let d=rd[u]||u.toLowerCase();if(o[u]!==void 0){let c=n.accessors[e.attributes[u]],f=Ir[c.componentType];h[d]=f.name,l[d]=c.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(d,c){s.decodeDracoFile(u,function(f){for(let p in f.attributes){let x=f.attributes[p],m=l[p];m!==void 0&&(x.normalized=m)}d(f)},a,h,mn,c)})})}},nd=class{constructor(){this.name=ft.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},id=class{constructor(){this.name=ft.KHR_MESH_QUANTIZATION}},Dc=class extends ci{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,h=a*3,u=s-t,d=(n-t)/u,c=d*d,f=c*d,p=e*h,x=p-h,m=-2*f+3*c,g=f-c,E=1-m,S=g-c+d;for(let _=0;_!==a;_++){let A=o[x+_+a],b=o[x+_+l]*u,M=o[p+_+a],y=o[p+_]*u;r[_]=E*A+S*b+m*M+g*y}return r}},KM=new wn,sd=class extends Dc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return KM.fromArray(r).normalize().toArray(r),r}},Bn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ir={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},dm={9728:Ft,9729:Xt,9984:Ol,9985:br,9986:As,9987:Kn},fm={33071:Un,33648:ir,10497:Gi},Nu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},rd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Qi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},JM={CUBICSPLINE:void 0,LINEAR:fs,STEP:ds},Uu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function $M(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new st({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Yn})),i.DefaultMaterial}function Is(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function pi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function jM(i,e,t){let n=!1,s=!1,r=!1;for(let h=0,u=e.length;h<u;h++){let d=e[h];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(s=!0),d.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let h=0,u=e.length;h<u;h++){let d=e[h];if(n){let c=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):i.attributes.position;o.push(c)}if(s){let c=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):i.attributes.normal;a.push(c)}if(r){let c=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):i.attributes.color;l.push(c)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(h){let u=h[0],d=h[1],c=h[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=d),r&&(i.morphAttributes.color=c),i.morphTargetsRelative=!0,i})}function QM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function eb(i){let e,t=i.extensions&&i.extensions[ft.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+zu(t.attributes):e=i.indices+":"+zu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+zu(i.targets[n]);return e}function zu(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function od(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function tb(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var nb=new nt,ad=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new ZM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator!="undefined"&&typeof navigator.userAgent!="undefined"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap=="undefined"||n&&s<17||r&&o<98?this.textureLoader=new ko(this.options.manager):this.textureLoader=new Xo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new vr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Is(r,a,s),pi(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[h,u]of o.children.entries())r(u,a.children[h])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ft.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Ci.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Nu[s.type],a=Ir[s.componentType],l=s.normalized===!0,h=new a(s.count*o);return Promise.resolve(new Ut(h,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Nu[s.type],h=Ir[s.componentType],u=h.BYTES_PER_ELEMENT,d=u*l,c=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,x,m;if(f&&f!==d){let g=Math.floor(c/f),E="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,S=t.cache.get(E);S||(x=new h(a,g*f,s.count*f/u),S=new ms(x,f/u),t.cache.add(E,S)),m=new Vi(S,l,c%f/u,p)}else a===null?x=new h(s.count*l):x=new h(a,c,s.count*l),m=new Ut(x,l,p);if(s.sparse!==void 0){let g=Nu.SCALAR,E=Ir[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,A=new E(o[1],S,s.sparse.count*g),b=new h(o[2],_,s.sparse.count*l);a!==null&&(m=new Ut(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let M=0,y=A.length;M<y;M++){let T=A[M];if(m.setX(T,b[M*l]),l>=2&&m.setY(T,b[M*l+1]),l>=3&&m.setZ(T,b[M*l+2]),l>=4&&m.setW(T,b[M*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let h=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let c=(r.samplers||{})[o.sampler]||{};return u.magFilter=dm[c.magFilter]||Xt,u.minFilter=dm[c.minFilter]||Kn,u.wrapS=fm[c.wrapS]||Gi,u.wrapT=fm[c.wrapT]||Gi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Ft&&u.minFilter!==Xt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=h,h}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",h=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(d){h=!0;let c=new Blob([d],{type:o.mimeType});return l=a.createObjectURL(c),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(d){return new Promise(function(c,f){let p=c;t.isImageBitmapLoader===!0&&(p=function(x){let m=new $t(x);m.needsUpdate=!0,c(m)}),t.load(Ci.resolveURL(d,r.path),p,void 0,f)})}).then(function(d){return h===!0&&a.revokeObjectURL(l),pi(d,o),d.userData.mimeType=o.mimeType||tb(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ft.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[ft.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[ft.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new fr,sn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new dr,sn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return st}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},h=[];if(l[ft.KHR_MATERIALS_UNLIT]){let d=s[ft.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),h.push(d.extendParams(a,r,t))}else{let d=r.pbrMetallicRoughness||{};if(a.color=new Ae(1,1,1),a.opacity=1,Array.isArray(d.baseColorFactor)){let c=d.baseColorFactor;a.color.setRGB(c[0],c[1],c[2],mn),a.opacity=c[3]}d.baseColorTexture!==void 0&&h.push(t.assignTexture(a,"map",d.baseColorTexture,Ht)),a.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,a.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(h.push(t.assignTexture(a,"metalnessMap",d.metallicRoughnessTexture)),h.push(t.assignTexture(a,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(c){return c.getMaterialType&&c.getMaterialType(e)}),h.push(Promise.all(this._invokeAll(function(c){return c.extendMaterialParams&&c.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=qt);let u=r.alphaMode||Uu.OPAQUE;if(u===Uu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Uu.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Qe&&(h.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new de(1,1),r.normalTexture.scale!==void 0)){let d=r.normalTexture.scale;a.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&o!==Qe&&(h.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Qe){let d=r.emissiveFactor;a.emissive=new Ae().setRGB(d[0],d[1],d[2],mn)}return r.emissiveTexture!==void 0&&o!==Qe&&h.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Ht)),Promise.all(h).then(function(){let d=new o(a);return r.name&&(d.name=r.name),pi(d,r),t.associations.set(d,{materials:e}),r.extensions&&Is(s,d,r),d})}createUniqueName(e){let t=It.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[ft.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return pm(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let h=e[a],u=eb(h),d=s[u];if(d)o.push(d.promise);else{let c;h.extensions&&h.extensions[ft.KHR_DRACO_MESH_COMPRESSION]?c=r(h):c=pm(new wt,h,t),s[u]={primitive:h,promise:c},o.push(c)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,h=o.length;l<h;l++){let u=o[l].material===void 0?$M(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let h=l.slice(0,l.length-1),u=l[l.length-1],d=[];for(let f=0,p=u.length;f<p;f++){let x=u[f],m=o[f],g,E=h[f];if(m.mode===Bn.TRIANGLES||m.mode===Bn.TRIANGLE_STRIP||m.mode===Bn.TRIANGLE_FAN||m.mode===void 0)g=r.isSkinnedMesh===!0?new yo(x,E):new O(x,E),g.isSkinnedMesh===!0&&g.normalizeSkinWeights(),m.mode===Bn.TRIANGLE_STRIP?g.geometry=Du(g.geometry,oa):m.mode===Bn.TRIANGLE_FAN&&(g.geometry=Du(g.geometry,Tr));else if(m.mode===Bn.LINES)g=new Mo(x,E);else if(m.mode===Bn.LINE_STRIP)g=new xs(x,E);else if(m.mode===Bn.LINE_LOOP)g=new bo(x,E);else if(m.mode===Bn.POINTS)g=new Eo(x,E);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&QM(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),pi(g,r),m.extensions&&Is(s,g,m),t.assignFinalMaterial(g),d.push(g)}for(let f=0,p=d.length;f<p;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return r.extensions&&Is(s,d[0],r),d[0];let c=new Fe;r.extensions&&Is(s,c,r),t.associations.set(c,{meshes:e});for(let f=0,p=d.length;f<p;f++)c.add(d[f]);return c})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Kt(aa.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new ui(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),pi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let h=0,u=o.length;h<u;h++){let d=o[h];if(d){a.push(d);let c=new nt;r!==null&&c.fromArray(r.array,h*16),l.push(c)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[h])}return new _o(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],h=[],u=[];for(let d=0,c=s.channels.length;d<c;d++){let f=s.channels[d],p=s.samplers[f.sampler],x=f.target,m=x.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,E=s.parameters!==void 0?s.parameters[p.output]:p.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",E)),h.push(p),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(h),Promise.all(u)]).then(function(d){let c=d[0],f=d[1],p=d[2],x=d[3],m=d[4],g=[];for(let S=0,_=c.length;S<_;S++){let A=c[S],b=f[S],M=p[S],y=x[S],T=m[S];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let R=n._createAnimationTracks(A,b,M,y,T);if(R)for(let P=0;P<R.length;P++)g.push(R[P])}let E=new Bo(r,void 0,g);return pi(E,s),E})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,h=s.weights.length;l<h;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let h=0,u=a.length;h<u;h++)o.push(n.getDependency("node",a[h]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(h){let u=h[0],d=h[1],c=h[2];c!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(c,nb)});for(let f=0,p=d.length;f<p;f++)u.add(d[f]);if(u.userData.pivot!==void 0&&d.length>0){let f=u.userData.pivot,p=d[0];u.pivot=new D().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(h){return h.createNodeMesh&&h.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(h){return s._getNodeRef(s.cameraCache,r.camera,h)})),s._invokeAll(function(h){return h.createNodeAttachment&&h.createNodeAttachment(e)}).forEach(function(h){a.push(h)}),this.nodeCache[e]=Promise.all(a).then(function(h){let u;if(r.isBone===!0?u=new hr:h.length>1?u=new Fe:h.length===1?u=h[0]:u=new Nt,u!==h[0])for(let d=0,c=h.length;d<c;d++)u.add(h[d]);if(r.name&&(u.userData.name=r.name,u.name=o),pi(u,r),r.extensions&&Is(n,u,r),r.matrix!==void 0){let d=new nt;d.fromArray(r.matrix),u.applyMatrix4(d)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let d=s.associations.get(u);s.associations.set(u,{...d})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Fe;n.name&&(r.name=s.createUniqueName(n.name)),pi(r,n),n.extensions&&Is(t,r,n);let o=n.nodes||[],a=[];for(let l=0,h=o.length;l<h;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,d=l.length;u<d;u++){let c=l[u];c.parent!==null?r.add(cm(c)):r.add(c)}let h=u=>{let d=new Map;for(let[c,f]of s.associations)(c instanceof sn||c instanceof $t)&&d.set(c,f);return u.traverse(c=>{let f=s.associations.get(c);f!=null&&d.set(c,f)}),d};return s.associations=h(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];function h(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}Qi[r.path]===Qi.weights?(h(e),e.isGroup&&e.children.forEach(h)):l.push(a);let u;switch(Qi[r.path]){case Qi.weights:u=wi;break;case Qi.rotation:u=Ai;break;case Qi.translation:case Qi.scale:u=Yi;break;default:n.itemSize===1?u=wi:u=Yi;break}let d=s.interpolation!==void 0?JM[s.interpolation]:fs,c=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){let x=new u(l[f]+"."+Qi[r.path],t.array,c,d);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=od(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Ai?sd:Dc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function ib(i,e,t){let n=e.attributes,s=new An;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,h=a.max;if(l!==void 0&&h!==void 0){if(s.set(new D(l[0],l[1],l[2]),new D(h[0],h[1],h[2])),a.normalized){let u=od(Ir[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new D,l=new D;for(let h=0,u=r.length;h<u;h++){let d=r[h];if(d.POSITION!==void 0){let c=t.json.accessors[d.POSITION],f=c.min,p=c.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),c.normalized){let x=od(Ir[c.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new xn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function pm(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=rd[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return at.workingColorSpace!==mn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${at.workingColorSpace}" not supported.`),pi(i,e),ib(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?jM(i,e.targets,t):i})}var rn=(i,e,t)=>Math.max(e,Math.min(t,i)),gm=i=>typeof i=="number"&&Number.isFinite(i)?rn(i,-1,1):0,Nc={coastal:{id:"coastal",name:"Coastal Diorama",speedMul:1,gravMul:1,springMul:1},neon:{id:"neon",name:"Split-Synth Neon",speedMul:1.15,gravMul:.9,springMul:1.05},crafted:{id:"crafted",name:"Crafted Storybook",speedMul:1.04,gravMul:.96,springMul:1.14}};function Pi(i={}){let e=gm(i.x),t=gm(i.z),n=Math.hypot(e,t);return n>1&&(e/=n,t/=n),{x:e,z:t,jump:i.jump===!0,power:i.power===!0,alt:i.alt===!0,dash:i.dash===!0}}var xm={1:{title:"Ch. 1 \xB7 Awakening at the Pier",intro:"The Starlight Beacon shattered! Let's test our powers \u2014 I'll aim my Sun-Beam at that golden crystal!",speaker:"lumen",voiceId:"ch1_intro"},2:{title:"Ch. 2 \xB7 The Crystal Spiral",intro:"Tempest-9 froze the spiral stairs! Plant Light-Prisms in those glowing wall sockets, Lumen!",speaker:"tide",voiceId:"ch2_intro"},3:{title:"Ch. 3 \xB7 The Storm Crown (Tempest-9)",intro:"THE SKY BELONGS TO THE STORM! You tiny sparks will never relight this tower!",speaker:"boss",voiceId:"ch3_intro"}};function ym(i){return i===1?{spawn:[{x:-11.5,y:.6,z:-1.3},{x:-11.5,y:.6,z:1.3}],checkpoint:{x:-11.5,y:.6,z:0},platforms:[{id:"start",x:-10,y:-.5,z:0,w:6.4,h:1,d:7.4,kind:"wood"},{id:"bridge0",x:-3.8,y:-.21,z:0,w:6.2,h:.42,d:4.4,kind:"light",active:!1},{id:"mid",x:5.2,y:-.5,z:0,w:12.2,h:1,d:7.6,kind:"wood"},{id:"towerShelf",x:10.8,y:3.6,z:-1.4,w:5.8,h:.7,d:4.4,kind:"stone"},{id:"ramp1",x:14,y:-.21,z:0,w:5.8,h:.42,d:4.4,kind:"light",active:!1},{id:"gateDeck",x:23,y:-.5,z:0,w:12.5,h:1,d:7.6,kind:"wood"},{id:"float1",x:30.8,y:-.21,z:0,w:1.8,h:.42,d:3,kind:"float",active:!1},{id:"float2",x:33.4,y:-.21,z:0,w:1.8,h:.42,d:3,kind:"float",active:!1},{id:"float3",x:36,y:-.21,z:0,w:1.8,h:.42,d:3,kind:"float",active:!1},{id:"float4",x:38.6,y:-.21,z:0,w:1.8,h:.42,d:3,kind:"float",active:!1},{id:"float5",x:41.2,y:-.21,z:0,w:1.8,h:.42,d:3,kind:"float",active:!1},{id:"farPier",x:45.25,y:-.5,z:0,w:4,h:1,d:7.6,kind:"wood"},{id:"laneDeck",x:56,y:-.5,z:0,w:17.5,h:1,d:7.6,kind:"wood"},{id:"exitDeck",x:69.4,y:-.5,z:0,w:9.3,h:1,d:7.6,kind:"wood"},{id:"run1",x:80.025,y:-.5,z:0,w:11.95,h:1,d:2.6,kind:"stone"},{id:"bump1",x:94,y:-.21,z:0,w:6,h:.42,d:2.6,kind:"bump",active:!1,timer:0,gap:[86,102]},{id:"run2",x:108.5,y:-.5,z:0,w:13,h:1,d:2.6,kind:"stone"},{id:"bump2",x:123,y:-.21,z:0,w:6,h:.42,d:2.6,kind:"bump",active:!1,timer:0,gap:[115,131]},{id:"run3",x:137.5,y:-.5,z:0,w:13,h:1,d:2.6,kind:"stone"}],pool:{x:36.25,z:0,w:14,d:7.6,y:-.6},liftTimer:0,liftTime:4.5,pumps:[{id:"pumpA",x:28.3,y:0,z:2.8},{id:"pumpB",x:44.2,y:0,z:2.8}],walls:[{id:"seaGate",x:27.7,y:0,z:0,w:.6,h:8,d:7.6,kind:"gate",open:!1},{id:"divider",x:56,y:0,z:0,w:17.5,h:8,d:.4,kind:"rail"},{id:"sunEntry",x:47.6,y:0,z:-2,w:.4,h:8,d:3.6,kind:"sunGate",only:"stitch"},{id:"tideEntry",x:47.6,y:0,z:2,w:.4,h:8,d:3.6,kind:"tideGate",only:"patch"},{id:"ice1",x:50,y:0,z:-2,w:.6,h:8,d:3.6,kind:"ice",breakBy:"patch",open:!1},{id:"dark1",x:54,y:0,z:2,w:.6,h:8,d:3.6,kind:"dark",breakBy:"stitch",open:!1},{id:"ice2",x:58,y:0,z:-2,w:.6,h:8,d:3.6,kind:"ice",breakBy:"patch",open:!1},{id:"dark2",x:62,y:0,z:2,w:.6,h:8,d:3.6,kind:"dark",breakBy:"stitch",open:!1},{id:"chaseGate",x:74.3,y:0,z:0,w:.5,h:8,d:7.6,kind:"gate",open:!1},{id:"rock1",x:83,y:0,z:0,w:1.1,h:6,d:2.6,kind:"rock",breakBy:"stitch",open:!1},{id:"rock2",x:107,y:0,z:0,w:1.1,h:6,d:2.6,kind:"rock",breakBy:"stitch",open:!1},{id:"rock3",x:112,y:0,z:0,w:1.1,h:6,d:2.6,kind:"rock",breakBy:"stitch",open:!1},{id:"rock4",x:135,y:0,z:0,w:1.1,h:6,d:2.6,kind:"rock",breakBy:"stitch",open:!1}],goalNeeds:["ice1","dark1","ice2","dark2"],goalOpens:"chaseGate",noCheckpoint:[[29,44],[47,65],[73,150]],views:[{id:"side",x0:74.6,lane0:74.05,dir:0}],chase:{trigger:75.6,startWave:68,speed:4.6,waveX:68,active:!1,done:!1,caught:0,restarts:[{x:76.5,wave:66},{x:104,wave:93.5},{x:133,wave:122.5}],endX:139},crystals:[{id:"sunTut",x:-7.2,y:1.35,z:-1.4,r:1.2,charged:!1,opens:"bridge0",label:"LUMEN: TAP BEAM"}],plates:[],seesaws:[{id:"s1",x:6.2,y:.25,z:-1.4,w:4.8,tilt:0,cooldown:0}],switches:[{id:"bell1",x:12.2,y:4.2,z:-1.4,r:1.2,triggered:!1,opens:"ramp1",label:"RING TOWER BELL"}],latches:[{id:"gate1",x:20.4,y:1.65,z:0,r:1.3,pinned:!1,locked:!1,phase:0,opens:"seaGate"}],springs:[{id:"sp1",x:10.2,y:.1,z:2.2,r:1,power:13.4}],crates:[{id:"saltTut",x:1.4,y:.85,z:0,r:1.35,broken:!1,opens:null,label:"TIDE: TAP WAVE"}],gears:[{id:"g1a",x:-3.8,y:-.35,z:-3.4,r:1.85,speed:.85,angle:0},{id:"g1b",x:14,y:-.35,z:-3.4,r:1.95,speed:-.95,angle:.8}],motes:[{id:"m1",x:-5.2,y:1.1,z:0,taken:!1},{id:"m2",x:-2.4,y:1.1,z:0,taken:!1},{id:"m3",x:8.8,y:3.8,z:-1.4,taken:!1},{id:"m4",x:14,y:1.3,z:0,taken:!1}],enemies:[{id:"crab1",x:3.6,y:0,z:2.2,minX:2.3,maxX:5,vx:1.65,facing:0,state:"patrol",timer:0,shield:"lumen"},{id:"crab1b",x:23.2,y:0,z:2.2,minX:21.8,maxX:24.8,vx:-1.8,facing:Math.PI,state:"patrol",timer:0,shield:"tide"}],pegSockets:[],pegWall:null,goal:{x:141,y:.2,z:0,r:1.8,unlocked:!1},boss:null}:i===2?{spawn:[{x:-8,y:.6,z:-1.2},{x:-8,y:.6,z:1.2}],checkpoint:{x:-8,y:.6,z:0},platforms:[{id:"start",x:-6.5,y:-.5,z:0,w:6.8,h:1,d:7.2,kind:"wood"},{id:"pegBase",x:1.2,y:-.5,z:0,w:8.8,h:1,d:7.2,kind:"wood"},{id:"jarShelf",x:6.4,y:4.1,z:-1.8,w:6.4,h:.7,d:3.8,kind:"stone"},{id:"springIsle",x:12.2,y:.2,z:0,w:6,h:.8,d:6.4,kind:"metal"},{id:"bridge2",x:18.2,y:.39,z:0,w:6.2,h:.42,d:4.2,kind:"light",active:!1},{id:"liftDeck",x:25,y:.1,z:0,w:8,h:1,d:7.2,kind:"wood"},{id:"mirrorDeck",x:35.5,y:.1,z:0,w:13,h:1,d:8.4,kind:"stone"},{id:"darkBase",x:44.2,y:.1,z:0,w:4.4,h:1,d:6,kind:"stone"},{id:"s1",x:48,y:1.4,z:0,w:1.8,h:.4,d:2.4,kind:"dark",dark:!0,lit:!1,active:!1},{id:"s2",x:50.5,y:2.4,z:0,w:1.8,h:.4,d:2.4,kind:"dark",dark:!0,lit:!1,active:!1},{id:"s3",x:53,y:3.4,z:0,w:1.8,h:.4,d:2.4,kind:"dark",dark:!0,lit:!1,active:!1},{id:"s4",x:55.5,y:4.4,z:0,w:1.8,h:.4,d:2.4,kind:"dark",dark:!0,lit:!1,active:!1},{id:"beaconTop",x:61.5,y:5.1,z:0,w:9,h:1,d:6,kind:"stone"},{id:"hallOut",x:68.25,y:5.1,z:0,w:4.5,h:1,d:8,kind:"metal"},{id:"cog1",x:72.42,y:5.3,z:0,w:3.84,h:.6,d:2.4,kind:"cog",active:!1},{id:"cog2",x:76.25,y:5.3,z:0,w:3.84,h:.6,d:2.4,kind:"cog",active:!1},{id:"cog3",x:80.08,y:5.3,z:0,w:3.84,h:.6,d:2.4,kind:"cog",active:!1},{id:"clockBridge",x:76.25,y:5.39,z:0,w:11.5,h:.42,d:3.6,kind:"light",active:!1},{id:"hallIn",x:84,y:5.1,z:0,w:4,h:1,d:8,kind:"metal"},{id:"mazeFloor",x:98,y:5.1,z:0,w:24,h:1,d:14,kind:"metal"}],views:[{id:"tiny",x0:66.5,dir:0,powers:{stitch:"shrink",patch:"windup"}},{id:"top",x0:88,dir:0}],cps:[{x:67.5,y:6.1,z:0},{x:84.5,y:6.1,z:0},{x:89,y:6.1,z:0},{x:96,y:6.1,z:0},{x:104,y:6.1,z:0}],keys:[{id:"key1",x:68.5,y:5.6,z:3},{id:"key2",x:99.5,y:5.6,z:-5.5}],windTimer:0,windTime:5,pads:[{id:"pad1",x:84,y:5.6,z:0,r:1,done:!1,opens:["clockWall","clockBridge"]},{id:"pad2",x:96.5,y:5.6,z:-4.5,r:1,done:!1,opens:["tt1"]},{id:"pad3",x:104.5,y:5.6,z:4,r:1,done:!1,opens:["tt2"]}],walls:[{id:"relayGate",x:29.4,y:.6,z:0,w:.6,h:8,d:8.4,kind:"gate",open:!1},{id:"mirrorExit",x:41.7,y:.6,z:0,w:.6,h:8,d:8.4,kind:"gate",open:!1},{id:"clockWall",x:70.5,y:5.6,z:0,w:.5,h:8,d:8,kind:"clock",open:!1,hole:[-.8,.8]},{id:"wA1",x:94,y:5.6,z:-4.25,w:.5,h:8,d:5.5,kind:"maze",hole:[-5.5,-4.5]},{id:"wA2",x:94,y:5.6,z:4.25,w:.5,h:8,d:5.5,kind:"maze"},{id:"tt1",x:94,y:5.6,z:0,w:.5,h:8,d:3,kind:"turn",open:!1},{id:"wB1",x:102,y:5.6,z:-2.25,w:.5,h:8,d:9.5,kind:"maze",hole:[-5.5,-4.5],jam:!0},{id:"wB2",x:102,y:5.6,z:6.25,w:.5,h:8,d:1.5,kind:"maze"},{id:"tt2",x:102,y:5.6,z:4,w:.5,h:8,d:3,kind:"turn",open:!1}],mirrorRig:{padX:30.6,padZ:0,y:1.6,mirrors:[{id:"mA",x:33,z:0,o:1},{id:"mB",x:33,z:-3,o:1},{id:"mC",x:33,z:3,o:1}],lock:{x:39.5,z:-3,lit:!1,opens:"mirrorExit"},storm:{x:39.5,z:3,tripped:!1,spawns:"stormCrab"}},lanternRadius:4.8,bells:[{id:"bell1",x:50.5,y:3.4,z:-1,rung:!1,lights:["s1","s2"]},{id:"bell2",x:55.5,y:5.4,z:-1,rung:!1,lights:["s3","s4"]}],goalNeeds:["bell2"],crystals:[],plates:[],seesaws:[],switches:[],latches:[{id:"relay2",x:23,y:1.85,z:-1.2,r:1.3,pinned:!1,locked:!1,phase:0,opens:"relayGate"}],springs:[{id:"sp2a",x:4.8,y:.1,z:1.5,r:1.1,power:13.4}],crates:[{id:"fuseJar",x:7.4,y:4.95,z:-1.8,r:1.2,broken:!1,opens:"bridge2",label:"TIDE: SHATTER ICE"}],gears:[{id:"g2a",x:7.5,y:.25,z:1.5,r:1.9,speed:.95,angle:0},{id:"g2b",x:18.2,y:.25,z:-3.2,r:1.85,speed:-1.05,angle:1.1}],motes:[{id:"m2a",x:.6,y:2.6,z:-2.5,taken:!1},{id:"m2b",x:2.7,y:4,z:-2.5,taken:!1},{id:"m2c",x:7.5,y:2.8,z:1.5,taken:!1},{id:"m2d",x:18.2,y:1.6,z:0,taken:!1}],enemies:[{id:"crab2a",x:2.2,y:0,z:1.8,minX:-.8,maxX:3.6,vx:1.75,facing:0,state:"patrol",timer:0,shield:"lumen"},{id:"crab2b",x:12.2,y:.6,z:-1.6,minX:10.4,maxX:14,vx:-1.85,facing:Math.PI,state:"patrol",timer:0,shield:"tide"},{id:"stormCrab",x:37,y:.6,z:1.6,minX:34.6,maxX:40.4,vx:2.1,facing:0,state:"hidden",timer:0,shield:"lumen"}],pegSockets:[{x:.6,y:1.85,z:-2.65},{x:2.7,y:3.25,z:-2.65}],pegWall:{xMin:-2,xMax:5.2,yMin:.8,yMax:4.4,z:-3.2},goal:{x:107.5,y:5.8,z:0,r:1.8,unlocked:!1},boss:null}:{spawn:[{x:-81,y:8.65,z:-1},{x:-82.6,y:8.65,z:1}],checkpoint:{x:-81.8,y:8.65,z:0},platforms:[{id:"cliff",x:-83,y:8.1,z:0,w:10,h:1,d:6,kind:"stone"},{id:"arena",x:0,y:-.5,z:.5,w:22.4,h:1,d:12.8,kind:"stone"}],views:[{id:"chase",x0:-1e3,dir:0,powers:{stitch:"kite",patch:"gust"}},{id:"orbit",x0:-11,dir:0,powers:{stitch:"beam",patch:"wave"}}],clouds:[{id:"cl1",x:-62,y:6,z:0,w:3,h:3,d:3.4,gone:!1},{id:"cl2",x:-45,y:4.5,z:-1.4,w:3,h:3,d:3.4,gone:!1},{id:"cl3",x:-30,y:3.5,z:1.4,w:3,h:3,d:3.4,gone:!1}],gusts:[],glide:{edge:-78,landX:-11.2,fails:0},keys:[{id:"bossKey",x:0,y:0,z:4.6}],windTimer:0,windTime:5,crystals:[],plates:[],seesaws:[],switches:[],latches:[],springs:[{id:"spBossL",x:-4.4,y:.1,z:.6,r:1.1,power:14},{id:"spBossR",x:4.4,y:.1,z:.6,r:1.1,power:14}],crates:[],gears:[{id:"g3L",x:-8.6,y:-.1,z:-2,r:2.1,speed:1.35,angle:0},{id:"g3R",x:8.6,y:-.1,z:-2,r:2.1,speed:-1.35,angle:.5}],motes:[{id:"m3a",x:-4.4,y:3.2,z:.6,taken:!1},{id:"m3b",x:4.4,y:3.2,z:.6,taken:!1}],enemies:[{id:"crab3L",x:-6.2,y:0,z:3.2,minX:-8.2,maxX:-3.2,vx:1.9,facing:0,state:"patrol",timer:0,shield:"lumen"},{id:"crab3R",x:6.2,y:0,z:3.2,minX:3.2,maxX:8.2,vx:-1.9,facing:Math.PI,state:"patrol",timer:0,shield:"tide"}],pegSockets:[],pegWall:null,goal:{x:0,y:.2,z:-3.8,r:2,unlocked:!1},boss:{x:0,y:0,z:-2.6,hp:3,maxHp:3,awake:!1,phasePowers:{3:{stitch:"beam",patch:"wave"},2:{stitch:"shrink",patch:"windup"},1:{stitch:"kite",patch:"gust"}},angle:0,state:"sweep",stateTimer:0,suctionActive:!0,latchX:0,latchY:1.25,latchZ:-.7,coreY:2.35,strikeTimer:3.6,strikeCount:0,big:null,hazards:[]}}}function ud(i=[],e=1,t="coastal"){let n=[1,2,3].includes(Number(e))?Number(e):1,s=Nc[t]?t:"coastal",r=ym(n),o=[0,1].map(l=>{var h,u;return{id:((h=i[l])==null?void 0:h.id)||(l===0?"bot-lumen":"bot-tide"),name:((u=i[l])==null?void 0:u.name)||(l===0?"Lumen":"Tide"),role:l===0?"stitch":"patch",color:l===0?"#F5B841":"#2CC4D6",bot:!i[l],x:r.spawn[l].x,y:r.spawn[l].y,z:r.spawn[l].z,vx:0,vy:0,vz:0,facing:0,grounded:!1,coyote:0,jumpBuf:0,canDoubleJump:!0,powerCd:0,powerAnim:0,dashCd:0,dashTimer:0,dashAnim:0,dashDx:1,dashDz:0,recallHold:0,stun:0,bubble:0,lantern:!1,lanternHold:0,input:Pi(),prev:Pi(),lastInput:-100,stats:{nails:0,smashes:0,combos:0,falls:0}}}),a=xm[n];return{kind:"coop",variant:s,phase:"playing",view:"diorama",viewAt:0,viewDir:0,paused:!1,time:0,phaseTime:0,chapter:n,chapterTitle:a.title,story:a.intro,speaker:a.speaker,voiceId:a.voiceId,event:1,call:a.title,synergy:!1,level:r,players:o,nails:[],nextNailId:1,beams:[],waves:[],trails:[],pings:[],sparks:[],fx:{beam:0,wave:0,spring:0,dash:0,mote:0,ko:0}}}function _m(i,e){Nc[e]&&(i.variant=e,i.event++)}function dt(i,e,t,n="lumen",s=null){i.event++,i.call=e,t&&(i.story=t),i.speaker=n,i.voiceId=s}function sb(i,e){let t=ym(e);i.chapter=e,i.level=t,i.nails=[],i.beams=[],i.waves=[],i.trails=[],i.pings=[],i.sparks=[],i.phase="playing",i.phaseTime=0,i.view="diorama",i.viewAt=Math.round((i.time||0)*100)/100,i.viewDir=0;let n=xm[e];i.chapterTitle=n.title,dt(i,n.title,n.intro,n.speaker,n.voiceId);for(let s=0;s<2;s++){let r=i.players[s];r.x=t.spawn[s].x,r.y=t.spawn[s].y,r.z=t.spawn[s].z,r.vx=r.vy=r.vz=0,r.grounded=!1,r.powerAnim=0,r.dashTimer=0,r.dashAnim=0,r.stun=0,r.bubble=0,r.lantern=!1,r.lanternHold=0,r.botClimb=null,r.tiny=!1,r.kite=!1,r.tow=!1}}function vm(i,e,t){if(i.paused)return;let n=i.players.find(r=>r.id===e);if(!n||n.bot)return;if((t==null?void 0:t.reset)===!0){n.input=Pi(),n.prev=Pi(),n.vx=n.vz=0,n.jumpBuf=0,n.lastInput=i.time;return}let s=Pi(t);s.jump&&!n.input.jump&&(n.jumpBuf=.14),n.input=s,n.lastInput=i.time}function rb(i){var n,s,r;let e=i.level;if(i.phase==="victory")return null;if(i.chapter===1){let o=e.crystals[0];if(o&&!o.charged)return{x:o.x,y:o.y+1,z:o.z,who:"lumen",action:"BEAM",label:"1. LUMEN: TAP BEAM"};let a=e.crates[0];if(a&&!a.broken)return{x:a.x,y:a.y+1.2,z:a.z,who:"tide",action:"WAVE",label:"2. TIDE: TAP WAVE"};if(!e.switches[0].triggered){if(i.players[0].y>3)return{x:e.switches[0].x,y:e.switches[0].y+1.1,z:e.switches[0].z,who:"lumen",action:"TOUCH",label:"LUMEN: RING TOWER BELL"};let x=e.seesaws[0];return Math.abs(i.players[0].x-(x.x+1.4))<2.2?{x:x.x-1.4,y:x.y+1,z:x.z,who:"tide",action:"WAVE",label:"TIDE: TAP WAVE TO LAUNCH!"}:{x:x.x+1.4,y:x.y+1,z:x.z,who:"lumen",action:"STAND",label:"LUMEN: STAND ON SEESAW"}}let l=e.latches[0];if(!l.pinned)return{x:l.x,y:l.y+1.2,z:l.z,who:"lumen",action:"BEAM",label:"LUMEN: BEAM THE LOCK"};if(!l.locked)return{x:l.x,y:l.y+1.2,z:l.z,who:"tide",action:"WAVE",label:"TIDE: WAVE THE LOCK!"};let h=i.players[0],u=i.players[1];if(Math.min(h.x,u.x)<43.3){if(e.liftTimer>0)return{x:45.25,y:1.4,z:0,who:"both",action:"GO",label:"CRATES UP \u2014 CROSS NOW!"};let p=u.x>43.3?e.pumps[1]:e.pumps[0];return{x:p.x,y:1.6,z:p.z,who:"tide",action:"WAVE",label:"TIDE: WAVE THE PUMP WHEN LUMEN IS READY"}}let d=e.walls.find(p=>p.breakBy&&!p.open);if(d)return{x:d.x,y:2.2,z:d.z,who:d.breakBy==="patch"?"tide":"lumen",action:d.breakBy==="patch"?"WAVE":"BEAM",label:d.breakBy==="patch"?"TIDE: SMASH LUMEN'S ICE":"LUMEN: BURN TIDE'S DARK DOOR"};let c=e.walls.find(p=>p.kind==="rock"&&!p.open&&p.x>Math.min(h.x,u.x)-1),f=e.platforms.find(p=>p.kind==="bump"&&p.gap[1]>Math.min(h.x,u.x));return(n=e.chase)!=null&&n.active&&f&&(!c||f.gap[0]<c.x)&&!f.active?{x:f.x,y:1.2,z:0,who:"tide",action:"WAVE",label:"TIDE: WAVE A WATER BUMP"}:(s=e.chase)!=null&&s.active&&c?{x:c.x,y:2.4,z:0,who:"lumen",action:"BEAM",label:"LUMEN: BEAM THE ROCK"}:{x:e.goal.x,y:e.goal.y+2.2,z:e.goal.z,who:"both",action:"GO",label:(r=e.chase)!=null&&r.active?"RUN!":"BOTH: ENTER PORTAL"}}if(i.chapter===2){let o=e.crates[0];if(o&&!o.broken){let f=i.nails.filter(p=>{var x;return(x=p.targetId)==null?void 0:x.startsWith("peg-")}).length;if(f<2){let p=e.pegSockets[f]||e.pegSockets[0];return{x:p.x,y:p.y+.9,z:p.z,who:"lumen",action:"BEAM",label:`LUMEN: BEAM SOCKET (${f+1}/2)`}}return{x:o.x,y:o.y+1.2,z:o.z,who:"tide",action:"WAVE",label:"TIDE: CLIMB PRISMS & WAVE ICE!"}}let a=e.latches[0];if(!a.pinned)return{x:a.x,y:a.y+1.2,z:a.z,who:"lumen",action:"BEAM",label:"LUMEN: BEAM THE RELAY"};if(!a.locked)return{x:a.x,y:a.y+1.2,z:a.z,who:"tide",action:"WAVE",label:"TIDE: WAVE THE RELAY!"};let l=e.mirrorRig;if(l&&!l.lock.lit)return fd(l).hit==="lock"?{x:l.padX,y:1.8,z:l.padZ,who:"lumen",action:"BEAM",label:"LUMEN: BEAM FROM THE SUN-PAD"}:{x:33,y:2.6,z:0,who:"tide",action:"WAVE",label:"TIDE: TURN MIRRORS TO AIM THE BEAM"};let h=(e.bells||[]).find(f=>!f.rung);if(h)return{x:h.x,y:h.y+.8,z:h.z,who:"both",action:"HOLD",label:"LUMEN: HOLD BEAM FOR LIGHT \xB7 TIDE: CLIMB & RING"};let u=e.pads||[],d=i.players.find(f=>f.role==="stitch"),c=(e.windTimer||0)>0;if(u.length&&Math.max(...i.players.map(f=>f.x))>62){let f=u.find(p=>!p.done);if(f){let p=f.id==="pad2"?null:f.id==="pad1"?e.keys[0]:e.keys[1];if(f.id!=="pad1"||d.x>66)return d.tiny?p&&!c?{x:p.x,y:p.y+1.4,z:p.z,who:"tide",action:"WAVE",label:"TIDE: WIND THE KEY"}:{x:f.x,y:f.y+1.2,z:f.z,who:"lumen",action:"GO",label:"LUMEN: STAND ON THE PAD"}:{x:d.x,y:d.y+2,z:d.z,who:"lumen",action:"BEAM",label:"LUMEN: SHRINK"}}}return{x:e.goal.x,y:e.goal.y+2.2,z:e.goal.z,who:"both",action:"GO",label:u.length?"BOTH: REACH THE CLOCK HEART":"BOTH: REACH THE BEACON"}}let t=e.boss;if(t&&t.state!=="defeated"){if(t.big){let o=i.players[t.big.target];return{x:o.x,y:o.y+2,z:o.z,who:"both",action:"SAVE",label:o.role==="stitch"?"SAVE LUMEN: TIDE BUBBLE OR LUMEN BEAM!":"SAVE TIDE: LUMEN BEAM OR TIDE BUBBLE!"}}return t.state==="jammed"?{x:t.x,y:t.coreY+1.2,z:t.z,who:"tide",action:"WAVE",label:"TIDE: JUMP & WAVE THE CORE!"}:t.state==="hurt"?{x:t.x,y:t.coreY+1.2,z:t.z,who:"both",action:"WAIT",label:"TEMPEST-9 STUNNED \u2014 GET READY!"}:{x:t.latchX,y:t.latchY+1.1,z:t.latchZ,who:"lumen",action:"BEAM",label:"LUMEN: BEAM STORM-SHIELD!"}}return null}var ob=(i,e,t)=>!i.open&&i.only!==e.role&&!(i.hole&&e.tiny&&e.z>i.hole[0]&&e.z<i.hole[1]&&(!i.jam||((t==null?void 0:t.windTimer)||0)>0));function Mm(i,e,t){let n=Math.max(0,Math.abs(e-i.x)-i.w/2),s=Math.max(0,Math.abs(t-i.z)-i.d/2);return Math.hypot(n,s)}function dd(i,e){let t=(i.level.walls||[]).find(n=>n.id===e);return t&&(t.open=!0),t}function cd(i){let e=i.level;if(!e.goalNeeds||e.goal.unlocked)return;let t=n=>{var s,r;return((s=(e.walls||[]).find(o=>o.id===n))==null?void 0:s.open)||((r=(e.bells||[]).find(o=>o.id===n))==null?void 0:r.rung)};e.goalNeeds.every(t)&&(e.goal.unlocked=!0,e.goalOpens&&dd(i,e.goalOpens))}function fd(i){let e=i.padX,t=i.padZ,n=1,s=0,r=[];for(let o=0;o<8;o++){let a=null,l=40;for(let d of i.mirrors){let c=n?(d.x-e)/n:(d.z-t)/s,f=Math.abs(n?d.z-t:d.x-e);c>.05&&f<.4&&c<l&&(a={kind:"mirror",m:d},l=c)}for(let[d,c]of[["lock",i.lock],["storm",i.storm]]){let f=n?(c.x-e)/n:(c.z-t)/s,p=Math.abs(n?c.z-t:c.x-e);f>.05&&p<.6&&f<l&&(a={kind:d},l=f)}let h=e+n*l,u=t+s*l;if(r.push({x0:e,z0:t,x1:h,z1:u}),!a||a.kind!=="mirror")return{segs:r,hit:a?a.kind:null};e=h,t=u,[n,s]=a.m.o===0?[-s,-n]:[s,n]}return{segs:r,hit:null}}function ab(i,e){var u;if(e.powerCd>0)return;let t=(u=i.level.boss)!=null&&u.big?"beam":da(i.level,e);if(t==="kite")return;if(t==="shrink"){e.powerCd=.4,e.powerAnim=.3,e.tiny=!e.tiny,i.sparks.push({x:e.x,y:e.y+.5,z:e.z,color:"#ffe875",ttl:.5}),e.tiny&&dt(i,"Tiny!","I can fit through there now!","lumen",null);return}e.powerCd=.34,e.powerAnim=.34,e.stats.nails++;let n=i.level,s=e.x+Math.cos(e.facing)*5,r=e.y+.7,o=e.z+Math.sin(e.facing)*5,a=null,l=n.boss;if(l&&l.big&&Math.hypot(l.x-e.x,l.z-e.z)<9){let d=i.players[l.big.target];i.beams.push({x0:e.x,y0:e.y+.72,z0:e.z,x1:l.x,y1:l.coreY,z1:l.z,ttl:.42}),i.sparks.push({x:l.big.x,y:.4,z:l.big.z,color:"#ffe875",ttl:.6}),l.big=null,e.powerCd=2.5,e.stats.combos++,i.fx.beam++,dt(i,"Strike blinded!",d===e?"Not today, Tempest!":"I've got you, Tide! My beam needs a moment now.","lumen",null);return}let h=n.mirrorRig;if(h&&Math.hypot(h.padX-e.x,h.padZ-e.z)<1.8){let{segs:d,hit:c}=fd(h);for(let p of d)i.beams.push({x0:p.x0,y0:h.y,z0:p.z0,x1:p.x1,y1:h.y,z1:p.z1,ttl:.7});let f=d[d.length-1];if(i.sparks.push({x:f.x1,y:h.y,z:f.z1,color:c==="storm"?"#ff466e":"#ffe875",ttl:.6}),i.fx.beam++,c==="lock"&&!h.lock.lit)h.lock.lit=!0,dd(i,h.lock.opens),e.stats.combos++,dt(i,"Mirror lock lit!","The mirrors sent my light right into the lock! Door's open!","lumen",null);else if(c==="storm"&&!h.storm.tripped){h.storm.tripped=!0;let p=(n.enemies||[]).find(x=>x.id===h.storm.spawns);p&&(p.state="patrol"),dt(i,"Storm crystal hit!","Oops, that was the storm crystal! Turn a different mirror, Tide!","lumen",null)}else c||dt(i,"Beam went nowhere","Tide, turn the mirrors so my beam reaches the lock!","lumen",null);return}for(let d of n.walls||[])if(!d.open&&d.breakBy==="stitch"&&Mm(d,e.x,e.z)<3.2){d.open=!0,e.stats.combos++,i.beams.push({x0:e.x,y0:e.y+.72,z0:e.z,x1:d.x,y1:1.2,z1:rn(e.z,d.z-d.d/2,d.z+d.d/2),ttl:.42}),i.sparks.push({x:d.x,y:1.2,z:d.z,color:"#ffe875",ttl:.6}),i.fx.beam++,d.kind==="rock"?dt(i,"Rock blasted!","Rock gone! Keep running!","lumen",null):dt(i,"Dark door burned!","Your path's clear, Tide! Now get that ice for me!","lumen",null),cd(i);return}for(let d of n.crystals||[])if(!d.charged&&Math.hypot(d.x-e.x,d.z-e.z)<8){d.charged=!0,s=d.x,r=d.y,o=d.z,a=d.id;let c=n.platforms.find(f=>f.id===d.opens);c&&(c.active=!0),e.stats.combos++,dt(i,"Sun-Bridge lit!","Whoa, my Sun-Beam lit the bridge! Tide, smash that salt wall ahead with your Tidal Bell!","lumen","ch1_bridge");break}if(!a){for(let d of n.latches)if(!d.locked&&Math.hypot(d.x-e.x,d.z-e.z)<8){s=d.x,r=d.y,o=d.z,a=d.id,d.pinned=!0,dt(i,"Solar lock charged!","Solar Lock charged! Tide, ring your Tidal Bell right next to it!","lumen","ch1_lock_charged");break}}if(!a&&n.boss&&n.boss.awake&&n.boss.state==="sweep"){let d=n.boss,c=d.latchX-e.x,f=d.latchZ-e.z,p=Math.abs(Math.atan2(Math.sin(Math.atan2(f,c)-e.facing),Math.cos(Math.atan2(f,c)-e.facing)));Math.hypot(c,f)<5.5&&p<.9&&(s=d.latchX,r=d.latchY,o=d.latchZ,a="boss-latch",d.state="jammed",d.stateTimer=5.5,d.suctionActive=!1,e.stats.combos++,dt(i,"Storm-shield blinded!","Storm-shield blinded! Tide, bounce off a geyser and Wave that glowing pink core!","lumen","ch3_blind"))}if(!a&&n.pegWall){let d=n.pegWall;if(e.x>=d.xMin-2.5&&e.x<=d.xMax+2.5&&Math.abs(e.z-d.z)<7){let c=i.nails.filter(p=>{var x;return(x=p.targetId)==null?void 0:x.startsWith("peg-")}).length%2,f=n.pegSockets[c]||{x:.6+c*2.1,y:1.85+c*1.4,z:-2.65};s=f.x,r=f.y,o=f.z,a="peg-"+c,i.nails=i.nails.filter(p=>p.targetId!==a),dt(i,"Light-Prism ledge placed!","Light-Prism locked in! Hop right across my ledges, Tide!","lumen","ch2_prism")}}if(!a){for(let d of n.enemies||[])if(d.state==="patrol"&&Math.hypot(d.x-e.x,d.z-e.z)<7.2){if(i.variant==="neon"&&d.shield==="tide")continue;s=d.x,r=d.y+.55,o=d.z,a=d.id,d.state="stunned",d.timer=5.5,i.variant==="neon"&&(e.dashCd=0),e.stats.combos++,i.sparks.push({x:d.x,y:d.y+.6,z:d.z,color:"#ffe875",ttl:.55});break}}if(!(a!=null&&a.startsWith("peg-"))){let d=i.nails.filter(c=>{var f;return!((f=c.targetId)!=null&&f.startsWith("peg-"))});d.length>=2&&(i.nails=i.nails.filter(c=>c!==d[0]))}i.nails.push({id:i.nextNailId++,x:s,y:r,z:o,pinned:!0,driven:!1,targetId:a,age:0}),i.beams.push({x0:e.x,y0:e.y+.72,z0:e.z,x1:s,y1:r,z1:o,ttl:.42}),i.sparks.push({x:s,y:r,z:o,color:"#ffe875",ttl:.45}),i.fx.beam++}function lb(i,e){var a;if(e.powerCd>0)return;let t=(a=i.level.boss)!=null&&a.big?"wave":da(i.level,e);if(t==="gust"){e.powerCd=1.3,e.powerAnim=.4;let l=Math.cos(e.facing),h=Math.sin(e.facing),u=i.players.find(c=>c.role==="stitch"),d=e.tow?{x:u.x,y:e.y-.5,z:u.z,r:2,ttl:.6,vx:u.vx,vz:u.vz}:{x:e.x+l*1.4,y:e.y,z:e.z+h*1.4,r:2.4,ttl:1.2,vx:0,vz:0};i.level.gusts.push(d),i.fx.gust=(i.fx.gust||0)+1;for(let c of i.level.clouds||[])!c.gone&&c.x-e.x>-1.5&&c.x-e.x<9&&Math.abs(c.z-e.z)<3.5&&Math.abs(c.y-e.y)<4.5&&(c.gone=!0,e.stats.combos++,i.sparks.push({x:c.x,y:c.y,z:c.z,color:"#9cf6ff",ttl:.7}));return}if(t==="windup"){e.powerCd=.4,e.powerAnim=.36;let l=(i.level.keys||[]).find(h=>Math.hypot(h.x-e.x,h.z-e.z)<2.2);l&&(i.level.windTimer<=0&&(e.stats.combos++,dt(i,"Wound up!","Gears are turning, go!","tide",null)),i.level.windTimer=i.level.windTime||5,i.fx.wave++,i.sparks.push({x:l.x,y:l.y+.8,z:l.z,color:"#5ce8ff",ttl:.6}));return}e.powerCd=.4,e.powerAnim=.36,e.stats.smashes++,i.fx.wave++,i.waves.push({x:e.x,y:e.y+.25,z:e.z,r:.4,maxR:3.4,ttl:.42}),i.sparks.push({x:e.x,y:e.y+.3,z:e.z,color:"#5ce8ff",ttl:.45});let n=i.level,s=i.players[0],r=n.boss;if(r&&r.big){let l=i.players[r.big.target];if(l===e||Math.hypot(l.x-e.x,l.z-e.z)<3.2){l.bubble=2.8,e.powerCd=2.5,e.stats.combos++,i.sparks.push({x:l.x,y:l.y+.8,z:l.z,color:"#5ce8ff",ttl:.7}),dt(i,"Bubble shield!",l===e?"Bubble up! Can't touch me!":"Bubble's on you, Lumen! I'll catch the next core.","tide",null);return}}for(let l of n.pumps||[])Math.hypot(l.x-e.x,l.z-e.z)<2.2&&(n.liftTimer=n.liftTime||4.5,e.stats.combos++,dt(i,"Crates up!","Crates are up! Go go go!","tide",null));for(let l of n.platforms)l.kind==="bump"&&e.x>l.gap[0]-3.5&&e.x<l.gap[1]+.5&&Math.abs(e.z)<2&&(l.timer<=0&&(e.stats.combos++,dt(i,"Water bump!","Hop on, quick!","tide",null)),l.timer=n.bumpTime||3.2,i.sparks.push({x:l.x,y:.4,z:l.z,color:"#9cf6ff",ttl:.6}));if(n.mirrorRig){let l=null,h=2;for(let u of n.mirrorRig.mirrors){let d=Math.hypot(u.x-e.x,u.z-e.z);d<h&&(h=d,l=u)}l&&(l.o=1-l.o,e.stats.combos++,i.sparks.push({x:l.x,y:1.6,z:l.z,color:"#9cf6ff",ttl:.45}))}for(let l of n.walls||[])!l.open&&l.breakBy==="patch"&&Mm(l,e.x,e.z)<2.2&&(l.open=!0,e.stats.combos++,i.sparks.push({x:l.x,y:1,z:l.z,color:"#9cf6ff",ttl:.6}),dt(i,"Ice smashed!","Ice is gone, Lumen! Now light up my dark door!","tide",null),cd(i));for(let l of n.bells||[])if(!l.rung&&Math.hypot(l.x-e.x,l.z-e.z)<2.4&&Math.abs(l.y-(e.y+.8))<1.6){l.rung=!0;for(let h of l.lights){let u=n.platforms.find(d=>d.id===h);u&&(u.lit=!0)}e.stats.combos++,i.sparks.push({x:l.x,y:l.y,z:l.z,color:"#ffe875",ttl:.7}),dt(i,"Lantern rest lit!",l.id==="bell1"?"Bell rung! Those steps stay lit now. Come up, Lumen!":"Last bell! The way to the beacon is lit!","tide",null),cd(i)}for(let l of n.seesaws)l.cooldown<=0&&Math.abs(e.x-(l.x-1.4))<2.4&&Math.abs(e.z-l.z)<2.2&&(l.tilt=1,l.cooldown=.75,Math.abs(s.x-(l.x+1.4))<2.6&&Math.abs(s.z-l.z)<2.4?(s.vy=15.4,s.vx=5.6,s.grounded=!1,e.stats.combos++,s.stats.combos++,dt(i,"Geyser launch!","Up you go, Lumen! Ring that Bell-Tower switch!","tide","ch1_launch")):dt(i,"Geyser rung!","Stand on the far end of the seesaw, Lumen, and I'll launch you!","tide","ch1_seesaw_miss"));for(let l of n.latches)if(l.pinned&&!l.locked&&Math.hypot(l.x-e.x,l.z-e.z)<3.8){l.locked=!0,l.opens?dd(i,l.opens):n.goal.unlocked=!0,e.stats.combos++,s.stats.combos++;for(let h of i.nails)h.targetId===l.id&&(h.driven=!0);l.opens==="seaGate"?dt(i,"Sea-Gate open!","Gate's open! The tide pool's next \u2014 I'll work the pump!","tide",null):l.opens==="relayGate"?dt(i,"Relay open!","Relay's lit! Mirrors ahead \u2014 you aim, I'll turn them!","tide",null):dt(i,"Star-Shard recovered!","Gate unlocked! Race you into the portal!","tide","ch1_gate_open")}for(let l of n.crates)if(!l.broken&&Math.hypot(l.x-e.x,l.z-e.z)<3&&Math.abs(l.y-e.y)<2.4){if(l.broken=!0,l.opens){let h=n.platforms.find(u=>u.id===l.opens);h&&(h.active=!0),dt(i,"Storm-Ice shattered!","Storm-Ice shattered! The crystal bridge is back \u2014 onward to the relay!","tide","ch2_ice")}else dt(i,"Salt Crystal shattered!","Haha! My Tidal Bell smashed right through it! Hop onto the seesaw tip, Lumen!","tide","ch1_salt");e.stats.combos++,i.sparks.push({x:l.x,y:l.y,z:l.z,color:"#9cf6ff",ttl:.6})}let o=n.boss;o&&o.state==="jammed"&&Math.hypot(o.x-e.x,o.z-e.z)<3.8&&e.y>.65&&(e.vy=8.8,e.vz=5.2,hd(i)),cb(i,e)}function hd(i){let e=i.level,t=e.boss,[n,s]=[i.players.find(r=>r.role==="stitch"),i.players.find(r=>r.role==="patch")];t.hp=Math.max(0,t.hp-1),s.stats.combos++,n.stats.combos++,i.nails=i.nails.filter(r=>r.targetId!=="boss-latch"),i.sparks.push({x:t.x,y:t.coreY,z:t.z,color:"#ff4da6",ttl:.8}),t.hp===1&&(t.coreY=5),t.hp<=0?(t.state="defeated",t.suctionActive=!1,t.hazards=[],e.goal.unlocked=!0,i.phase="victory",i.phaseTime=0,dt(i,"Lighthouse Beacon Restored!","Tempest-9 is calmed! The Starlight Beacon shines across the sea again!","lumen","ch3_victory")):(t.state="hurt",t.stateTimer=1.9,dt(i,`Thunder Core struck! (${t.hp} left)`,t.hp===2?"Splashdown! Two more hits to calm the storm!":"Bullseye! One last wave and the lighthouse is ours!","tide",t.hp===2?"ch3_hit1":"ch3_hit2"))}function cb(i,e){let t=i.level,n=i.players[0];for(let s of t.enemies||[])s.state!=="ko"&&s.state!=="hidden"&&Math.hypot(s.x-e.x,s.z-e.z)<3.4&&(s.state==="stunned"||i.variant==="neon"&&s.shield==="tide"?(s.state="ko",s.timer=9,e.stats.combos+=2,n.stats.combos++,i.variant==="neon"&&(e.dashCd=0),i.fx.ko++,i.sparks.push({x:s.x,y:s.y+.7,z:s.z,color:"#5ce8ff",ttl:.7})):s.state==="patrol"&&(s.state="stunned",s.timer=4.5))}function hb(i,e){let t=i.players.find(_=>_!==e),n=i.level,s=t.x+(e.role==="stitch"?-1.4:1.4),r=t.z,o=!1,a=!1,l=null,h=!1;if(i.chapter===1){let _=n.crystals[0],A=n.crates[0];if(_&&!_.charged)e.role==="stitch"?(s=_.x-1.5,r=_.z,Math.hypot(e.x-_.x,e.z-_.z)<6.5&&(a=!0)):(s=-8.5,r=1.4);else if(A&&!A.broken)e.role==="patch"?(s=A.x-1.2,r=A.z,Math.hypot(e.x-A.x,e.z-A.z)<2.6&&(a=!0)):(s=-.5,r=-1.2);else if(n.switches[0].triggered)if(n.latches[0].locked)if(Math.min(e.x,t.x)<43.3)if(n.liftTimer>.6||n.liftTimer>0&&e.x>29.2)r=0,s=Math.abs(e.z)>.7&&(e.x<29.4||e.x>43&&e.x<44.4)?e.x<36?28.9:43.6:(e.x<36,45.4),t.x<29&&e.x>43.3&&(s=45.4);else if(e.role==="stitch")s=e.x>43.3?45.4:28.7,r=0;else{let y=e.x>43.3?n.pumps[1]:n.pumps[0],T=Math.abs(t.x-28.7)<.8&&t.grounded;e.x>43.3&&t.x>43.3?(s=45.4,r=.6):(s=y.x,r=y.z,Math.hypot(e.x-y.x,e.z-y.z)<1.2&&(T||e.x>43.3||t.x>43.3)&&(a=!0)),e.x>43.3&&t.x<43.3&&n.liftTimer<=0&&(s=n.pumps[1].x,r=n.pumps[1].z,Math.hypot(e.x-s,e.z-r)<1.2&&(a=!0))}else if(n.goal.unlocked)n.chase&&!n.chase.done&&Math.min(e.x,t.x)>73?{gx:s,gz:r,wantJump:o,wantPower:a}=fb(n,e,t):(s=n.goal.x,r=n.goal.z);else{let b=e.role==="stitch"?-1:1,M=n.walls.filter(P=>P.breakBy&&Math.sign(P.z)===b&&!P.open),y=n.walls.filter(P=>P.breakBy&&Math.sign(P.z)===-b&&!P.open),T=M.length?Math.min(...M.map(P=>P.x)):64.5,R=y.find(P=>P.x<T);r=b*.6,R?(s=R.x,Math.abs(e.x-R.x)<1&&Math.abs(e.z-r)<.5&&(a=!0)):s=T-.9,e.x<47&&Math.abs(e.z-r)>.4&&(s=46.4)}else{let b=n.latches[0];s=b.x-1.8,r=b.z,e.role==="stitch"&&!b.pinned&&Math.abs(e.x-b.x)<6&&(a=!0),e.role==="patch"&&b.pinned&&Math.abs(e.x-b.x)<3&&(a=!0)}else{let b=n.seesaws[0];e.role==="stitch"?e.y>3?(s=n.switches[0].x,r=n.switches[0].z):(s=b.x+1.4,r=b.z):(s=b.x-1.4,r=b.z,Math.abs(t.x-(b.x+1.4))<2.4&&Math.abs(e.x-s)<1.5&&(a=!0))}}else if(i.chapter===2){let _=n.crates[0],A=i.nails.filter(b=>{var M;return(M=b.targetId)==null?void 0:M.startsWith("peg-")});if(_&&!_.broken){if(e.role==="stitch")s=1.4,r=-1.4,A.length<2&&Math.abs(e.x-s)<2.4&&(a=!0);else if(A.length>=2){let[b,M]=A[0].y<=A[1].y?A:[A[1],A[0]];if(e.y<1.5)s=b.x,r=b.z,o=e.grounded?Math.hypot(e.x-s,e.z-r)<.5:e.vy<0&&e.y<b.y-.1;else if(e.y<3){s=M.x,r=M.z;let y=e.grounded&&Math.abs(e.y-b.y)<.2;y&&e.botClimb!=="up"&&(e.botClimb="onLo"),!e.grounded&&e.botClimb!=="up"||y&&Math.hypot(e.x-b.x,e.z-b.z)>=.3?(s=b.x,r=b.z):y?(o=!0,e.botClimb="up"):!e.grounded&&e.vy<0&&e.y<M.y-.1?o=!0:e.grounded&&(e.botClimb=null)}else e.y<4?(s=_.x-1.6,r=_.z,o=e.grounded||e.vy<0):(s=_.x-.8,r=_.z,Math.hypot(e.x-_.x,e.z-_.z)<2.2&&(a=!0))}}else if(n.latches[0].locked){if(n.mirrorRig&&!n.mirrorRig.lock.lit){let b=n.mirrorRig,M=fd(b).hit==="lock";if(e.role==="stitch")s=b.padX,r=b.padZ,M&&Math.hypot(e.x-s,e.z-r)<.6&&(a=!0);else{let y=M?null:b.mirrors.slice(0,2).find(T=>T.o!==0);y?(s=y.x-1.2,r=y.z,Math.hypot(e.x-s,e.z-r)<.4&&(a=!0)):(s=b.padX+1,r=1.4)}}else if((n.bells||[]).some(b=>!b.rung)){let b=n.platforms.filter(P=>P.dark),M=n.bells.find(P=>!P.rung),y=P=>P.y+P.h/2,T=b.filter(P=>P.lit),R=T.length?T[T.length-1]:{x:44.2,y:.1,h:1,w:4.4};if(e.role==="stitch"){let P=R.x+R.w/2-.25;if(Math.abs(e.y-y(R))>.3){let N=ld(e,b.filter(Y=>Y.lit),R);s=N.gx,r=0,o=N.jump}else s=P,r=0,Math.abs(e.x-P)<.35&&e.grounded&&(h=!0)}else{let P=b.find(Y=>Y.id===M.lights[M.lights.length-1]),N=t.lantern||P.lit;if(Math.abs(e.y-y(P))<.3&&e.grounded)s=M.x,r=P.z,Math.hypot(e.x-M.x,e.z-M.z)<2.2&&(a=!0);else if(!N&&e.y<y(R)+.3)s=R.x+Math.min(.3,R.w/2-.4),r=.8;else{let Y=ld(e,b.filter(te=>te.active),P);s=Y.gx,r=0,o=Y.jump}}}else if(s=n.goal.x,r=n.goal.z,n.keys&&e.y>4.8&&e.x>57)({gx:s,gz:r,wantJump:o,wantPower:a}=ub(n,e,t));else if(e.y<5&&e.x>44){let b=n.platforms.filter(T=>T.dark&&T.active),M=n.platforms.find(T=>T.id==="beaconTop"),y=ld(e,b,M);s=y.gx>57?n.goal.x:y.gx,r=0,o=y.jump}}else{let b=n.latches[0];e.x<9&&e.y<2?(s=n.springs[0].x,r=n.springs[0].z):(s=b.x-1.6,r=b.z,e.role==="stitch"&&!b.pinned&&Math.abs(e.x-b.x)<6&&(a=!0),e.role==="patch"&&b.pinned&&Math.abs(e.x-b.x)<3&&(a=!0))}}else if(i.chapter===3&&n.glide&&Math.min(e.x,t.x)<-11)({gx:s,gz:r,wantJump:o,wantPower:a,holdPower:h}=db(n,e,t));else if(i.chapter===3&&n.boss&&n.boss.awake&&!n.boss.big&&n.boss.hp<3&&n.boss.state==="sweep"){let _=n.boss,A=n.windTimer||0;if(_.hp===2)if(e.role==="stitch")s=_.x+.4,r=_.z+3.2,!e.tiny&&e.grounded?a=!0:e.tiny&&A>1&&(s=_.x,r=_.z);else{let b=n.keys[0];s=b.x,r=b.z-.6,Math.hypot(e.x-s,e.z-r)<.8&&t.tiny&&Math.hypot(t.x-_.x,t.z-_.z)<4.2&&A<=.3&&(a=!0)}else{let b=_.x,M=_.z+1.5;e.role==="patch"?(s=b,r=M+1.4,l={x:b,z:_.z},Math.hypot(e.x-s,e.z-r)<.5&&!t.grounded&&t.y>.8&&(a=!0)):(s=b,r=M,Math.hypot(e.x-s,e.z-r)<.6&&e.grounded&&t.powerCd<=0&&Math.hypot(t.x-b,t.z-(M+1.4))<.7&&(o=!0),e.grounded||(h=!0,r=_.z+.4))}}else if(i.chapter===3&&n.boss&&n.boss.big){let _=n.boss,A=i.players[_.big.target];e.role==="stitch"?(A===e||t.bubble<=0)&&(s=e.x,r=e.z,Math.hypot(e.x-_.x,e.z-_.z)<8.5&&e.powerCd<=0?a=!0:(s=_.x-4,r=_.z+4)):A!==e?(s=A.x+1,r=A.z,Math.hypot(e.x-A.x,e.z-A.z)<2.6&&(t.bot?t.powerCd>.5:_.big.ttl<1.3)&&(a=!0)):(s=e.x,r=e.z)}else if(i.chapter===3&&n.boss){let _=n.boss;e.role==="stitch"?(s=-3.8,r=2.4,_.state==="sweep"&&(s=_.latchX-2.6,r=_.latchZ+2.6,l={x:_.latchX,z:_.latchZ},Math.hypot(e.x-s,e.z-r)<.6&&(a=!0))):_.state==="jammed"?(s=_.x,r=_.z+1.4,Math.hypot(e.x-_.x,e.z-_.z)<3.2&&(e.y<1?o=!0:a=!0)):(s=4.2,r=2.5)}let u=s-e.x,d=r-e.z,c=Math.hypot(u,d),f=e.grounded?0:.3,p=u-e.vx*f,x=d-e.vz*f,m=Math.hypot(p,x),g=c>.35||!e.grounded?rn(p/Math.max(1,m),-1,1):0,E=c>.35||!e.grounded?rn(x/Math.max(1,m),-1,1):0;if(l&&c<=.35){let _=Math.atan2(l.z-e.z,l.x-e.x);g=Math.cos(_)*.2,E=Math.sin(_)*.2}let S=o||c>1.2&&Math.abs(u)>.5&&Math.abs(e.vx)<.05&&e.grounded;return{x:g,z:E,jump:S&&!e.prev.jump&&(e.grounded||e.coyote>0||e.canDoubleJump&&e.vy<1.5),power:h||a&&!e.prev.power,alt:!1}}function ub(i,e,t){let n={gx:i.goal.x,gz:0,wantJump:!1,wantPower:!1},s=u=>i.pads.find(d=>d.id===u),r=u=>i.walls.find(d=>d.id===u),o=e.role==="stitch",a=(u,d,c=.4)=>Math.hypot(e.x-u,e.z-d)<c,l=i.windTimer||0,h=()=>{let u=i.platforms.find(d=>d.active!==!1&&Math.abs(e.x-d.x)<d.w/2&&Math.abs(e.z-d.z)<d.d/2&&Math.abs(e.y-(d.y+d.h/2))<.2);return!!u&&e.grounded&&e.x>u.x+u.w/2-.45&&u.id!=="mazeFloor"&&u.id!=="beaconTop"};if(!s("pad1").done)return o?e.x<70?(n.gx=69.7,n.gz=0,a(69.7,0,.6)&&!e.tiny&&(n.wantPower=!0),e.tiny&&l>3.2&&(n.gx=84)):(n.gx=84,n.gz=0,e.x<82.5&&l<=.4&&(n.gx=Math.min(e.x,70.2)),n.wantJump=h()):(n.gx=68.5,n.gz=2.4,a(68.5,2.4,.8)&&t.tiny&&t.x>69.2&&t.x<70.4&&l<=.3&&(n.wantPower=!0)),n;if(e.x<88.5)return n.gx=e.x<70.8&&Math.abs(e.z)>.6?70:90,n.gz=0,n;if(!r("tt1").open){if(o){if(!e.tiny)return n.gx=e.x,n.gz=e.z,n.wantPower=!0,n;e.x<93.4?(n.gx=93.2,n.gz=-5,a(93.2,-5,.35)&&(n.gx=96.5)):(n.gx=96.5,n.gz=-4.5)}else n.gx=92,n.gz=0;return n}return r("tt2").open?e.x<102.8?(n.gx=e.x<101.2&&Math.abs(e.z-4)>.6?100.8:103.6,n.gz=4,n):(n.gx=i.goal.x,n.gz=0,n):(o?e.x<101.4?(n.gx=101.2,n.gz=-5,a(101.2,-5,.35)&&l>.8&&(n.gx=104)):(n.gx=104.5,n.gz=4):(n.gx=99.5,n.gz=-4.6,e.x<95&&(n.gz=0),a(99.5,-4.6,.9)&&Math.hypot(t.x-101.2,t.z+5)<1.2&&t.tiny&&l<=.3&&(n.wantPower=!0)),n)}function db(i,e,t){let n={gx:-6,gz:0,wantJump:!1,wantPower:!1,holdPower:!1},s=i.glide,r=e.role==="stitch"?e:t,o=e.role==="stitch"?t:e;if(e.grounded&&e.x<s.edge+.5)return e.role==="stitch"?(n.gx=s.edge+2,n.gz=0,e.x>s.edge-.7&&Math.abs(o.x-e.x)<2.6&&(n.wantJump=!0),e.x>s.edge-1.5&&Math.abs(o.x-e.x)>2.6&&(n.gx=e.x)):(n.gx=s.edge+2,n.gz=0,!r.grounded&&r.x>s.edge-.5&&e.x>s.edge-.8&&(n.wantJump=!0),r.grounded&&e.x>r.x-1.2&&(n.gx=r.x-1.4)),n;if(e.grounded)return n;let l=(i.clouds||[]).find(h=>!h.gone&&h.x-e.x>-1&&h.x-e.x<9&&Math.abs(h.y-e.y)<h.h/2+1.6);if(e.role==="stitch")n.holdPower=!0,n.gz=l?l.z+(l.z<=0?1:-1)*(l.d/2+1.3):0,n.gx=e.x+6;else{let h=(s.landX-r.x)/7.2*1.3+1.2;o.tow&&r.x<s.landX-2&&(r.y<h||l&&Math.abs(l.z-r.z)<l.d/2+.8)&&(n.wantPower=!0),n.gx=r.x-1.3,n.gz=r.z}return n}function fb(i,e,t){let n=Math.min(e.x,t.x),s=i.walls.find(u=>u.kind==="rock"&&!u.open&&u.x>n-1),r=i.platforms.find(u=>u.kind==="bump"&&u.gap[1]>e.x-.3),o={gx:i.goal.x,gz:0,wantJump:!1,wantPower:!1};if(s&&(!r||s.x<r.gap[0]))return o.gx=s.x-(e.role==="stitch"?2.2:1.2),e.role==="stitch"&&Math.abs(e.x-o.gx)<1&&(o.wantPower=!0),o;if(!r)return o;let[a,l]=r.gap,h=r.w/2;return e.x<a?(o.gx=a-(e.role==="stitch"?2.2:3),e.role==="patch"&&r.timer<.6&&e.x>a-3.5&&t.x>a-3&&t.grounded&&(o.wantPower=!0),r.timer>.9&&(o.gx=r.x,e.grounded&&e.x>a-.45&&(o.wantJump=!0))):e.x<r.x+h+.2&&e.y>-.4?(o.gx=l+1.5,e.grounded&&e.x>r.x+h-.7&&(o.wantJump=!0)):(o.gx=l+1.5,!e.grounded&&e.vy<0&&e.y<.2&&(o.wantJump=!0)),o}function ld(i,e,t){let n=a=>a.y+a.h/2,s=[...e,t].filter(a=>n(a)>i.y+.3).sort((a,l)=>n(a)-n(l))[0]||t,r=Math.abs(i.x-s.x)<s.w/2+1.9,o=i.grounded&&r||!i.grounded&&i.vy<0&&i.y<n(s)-.1&&r;return{gx:s.x,jump:o}}function da(i,e){var s,r;let t=e.role==="stitch"?"beam":"wave";for(let o of i.views||[])o.powers&&e.x>o.x0-.5&&(t=o.powers[e.role]||t);let n=i.boss;return n&&n.awake&&n.state!=="defeated"&&e.x>-12&&(t=((r=(s=n.phasePowers)==null?void 0:s[n.hp])==null?void 0:r[e.role])||t),t}function pb(i,e){let t=(i.views||[]).find(n=>n.id==="side");return t&&e.x>t.x0-2.6?t:null}function mb(i){let e=i.level.views||[],t="diorama",n=0;for(let s of e)i.players.every(r=>r.x>s.x0)&&(t=s.id,n=s.dir||0);if(t==="diorama"&&i.view!=="diorama"){let s=e.find(r=>r.id===i.view);s&&i.players.some(r=>r.x>s.x0-1)&&(t=i.view,n=i.viewDir)}t!==i.view&&(i.view=t,i.viewDir=n,i.viewAt=Math.round(i.time*100)/100)}function gb(i,e){let t=i.level,n=t.glide;for(let s=(t.gusts||[]).length-1;s>=0;s--){let r=t.gusts[s];r.ttl-=e,r.x+=(r.vx||0)*e,r.z+=(r.vz||0)*e,r.ttl<=0&&t.gusts.splice(s,1)}if(n&&i.players.some(s=>s.x<n.landX-.3&&s.y<-3)){n.fails++;for(let s of i.players){let r=t.spawn[s.role==="stitch"?0:1];s.x=r.x,s.y=r.y,s.z=r.z,s.vx=s.vy=s.vz=0,s.stun=0,s.stats.falls++}for(let s of t.clouds||[])s.gone=!1;t.gusts.length=0,dt(i,"Into the sea!","Hold on tight, Tide. Again!","lumen",null)}}function xb(i){let e=i.level;for(let t of e.pads||[])if(!t.done&&i.players.some(n=>n.grounded&&Math.hypot(n.x-t.x,n.z-t.z)<t.r&&Math.abs(n.y-t.y)<.6)){t.done=!0;for(let n of t.opens){let s=(e.walls||[]).find(o=>o.id===n);s&&(s.open=!0,s.kind==="turn"&&(s.turned=!0));let r=e.platforms.find(o=>o.id===n);r&&(r.active=!0)}i.sparks.push({x:t.x,y:t.y+.4,z:t.z,color:"#ffe875",ttl:.7}),dt(i,"Click!",t.id==="pad1"?"Door open, come on in!":"That turned it! Your way is open!","lumen",null)}for(let t of e.cps||[])t.x>e.checkpoint.x&&i.players.some(n=>n.grounded&&n.x>t.x&&Math.abs(n.y-t.y)<1.2)&&(e.checkpoint={...t});for(let t of i.players)t.tiny&&da(e,t)!=="shrink"&&(t.tiny=!1)}function yb(i,e){let t=i.level,n=t.chase;if(!n||n.done)return;if(!n.active){t.goal.unlocked&&i.players.some(a=>a.x>n.trigger)&&(n.active=!0,n.waveX=n.startWave,dt(i,"Storm wave!","Wave! Run, Tide!","lumen",null));return}if(i.players.every(a=>a.x>n.endX)){n.done=!0,n.active=!1;return}if(n.waveX+=n.speed*e,!i.players.some(a=>a.x<n.waveX+.4||a.y<-3))return;let r=Math.min(...i.players.map(a=>a.x)),o=[...n.restarts].reverse().find(a=>r>a.x-.5)||n.restarts[0];n.waveX=o.wave,n.caught++;for(let a of i.players)a.x=o.x+(a.role==="stitch"?.6:-.6),a.y=.6,a.z=a.role==="stitch"?-.5:.5,a.vx=a.vy=a.vz=0,a.dashTimer=0,a.stats.falls++;for(let a of t.platforms)a.kind==="bump"&&(a.timer=0,a.active=!1);t.checkpoint={x:o.x,y:.6,z:0},i.sparks.push({x:o.x,y:1,z:0,color:"#9cf6ff",ttl:.8}),dt(i,"Wave got us!","Again! Stay together!","tide",null)}function _b(i){var t;let e=[];for(let n of i.level.platforms)n.active!==!1&&e.push({x:n.x,y:n.y,z:n.z,w:n.w,h:n.h,d:n.d});for(let n of i.nails)n.pinned&&((t=n.targetId)!=null&&t.startsWith("peg-"))&&e.push({x:n.x,y:n.y-.12,z:n.z,w:1.75,h:.24,d:1.45});return e}function bm(i,e=1/60){var u,d;if(i.paused)return;e=rn(e,0,1/30),i.time+=e;let t=Nc[i.variant]||Nc.coastal;for(let c of[i.beams,i.waves,i.trails,i.pings,i.sparks])for(let f=c.length-1;f>=0;f--)c[f].ttl-=e,c[f].maxR&&(c[f].r=c[f].maxR*(1-Math.max(0,c[f].ttl)/.42)),c[f].ttl<=0&&c.splice(f,1);if(i.phase==="chapterClear"){i.phaseTime-=e,i.phaseTime<=0&&sb(i,i.chapter+1);return}if(i.phase==="victory"){i.phaseTime+=e;return}let n=i.level;n.liftTimer>0&&(n.liftTimer=Math.max(0,n.liftTimer-e)),n.windTimer>0&&(n.windTimer=Math.max(0,n.windTimer-e));let s=i.players.find(c=>c.role==="stitch");for(let c of n.platforms)c.kind==="float"&&(c.active=n.liftTimer>0),c.kind==="bump"&&(c.timer=Math.max(0,c.timer-e),c.active=c.timer>0),c.kind==="cog"&&(c.active=(n.windTimer||0)>0),c.dark&&(c.active=!!c.lit||!!(s!=null&&s.lantern)&&Math.hypot(c.x-s.x,c.z-s.z)<(n.lanternRadius||4.2));let r=_b(i);for(let c of n.gears||[])c.angle+=c.speed*e;for(let c of n.latches)!c.pinned&&!c.locked&&(c.phase+=e*2.2);for(let c of n.seesaws)c.cooldown=Math.max(0,c.cooldown-e),c.tilt*=Math.exp(-6*e);let o=i.players[0],a=i.players[1];i.synergy=Math.hypot(o.x-a.x,o.z-a.z)<4.2&&Math.abs(o.y-a.y)<2.5;let l=6.6*t.speedMul*(i.synergy?1.12:1);for(let c of n.enemies||[])c.state==="patrol"?(c.x+=c.vx*e,c.x>=c.maxX&&(c.x=c.maxX,c.vx=-Math.abs(c.vx)),c.x<=c.minX&&(c.x=c.minX,c.vx=Math.abs(c.vx)),c.facing=c.vx>=0?0:Math.PI):c.state==="stunned"?(c.timer-=e,c.timer<=0&&(c.state="patrol")):c.state==="ko"&&(c.timer-=e,c.timer<=0&&(c.state="patrol",c.x=(c.minX+c.maxX)/2));for(let c of i.players){let f=i.players.find(M=>M!==c),p=c.bot?hb(i,c):i.time-c.lastInput>.7?Pi():c.input;if(c.stun=Math.max(0,(c.stun||0)-e),c.bubble=Math.max(0,(c.bubble||0)-e),c.stun>0&&(p=Pi()),i.view==="chase"&&!c.bot){let M=Math.cos(i.viewDir||0),y=Math.sin(i.viewDir||0);p={...p,x:-p.z*M-p.x*y,z:-p.z*y+p.x*M}}let x=pb(n,c);x&&(p={...p,z:0}),c.role==="stitch"&&((u=n.bells)!=null&&u.length)?(c.lanternHold=p.power&&c.grounded?c.lanternHold+e:p.power&&c.lantern?c.lanternHold:0,c.lantern=c.lanternHold>.3):(c.lantern=!1,c.lanternHold=0),c.powerCd=Math.max(0,c.powerCd-e),c.powerAnim=Math.max(0,c.powerAnim-e),c.dashCd=Math.max(0,(c.dashCd||0)-e),c.dashAnim=Math.max(0,(c.dashAnim||0)-e),c.coyote=c.grounded?.12:Math.max(0,c.coyote-e),c.jumpBuf=Math.max(0,c.jumpBuf-e),c.bot&&p.jump&&!c.prev.jump&&(c.jumpBuf=.14);let m=Math.hypot(p.x,p.z)>.15;if(m&&(c.facing=Math.atan2(p.z,p.x)),!c.lantern&&(p.dash&&!c.prev.dash||p.alt&&!c.prev.alt&&(m||!c.grounded))&&c.dashCd<=0&&(c.dashCd=.52,c.dashTimer=.17,c.dashAnim=.26,c.dashDx=Math.cos(c.facing),c.dashDz=Math.sin(c.facing),c.vy=Math.max(c.vy,1.5),i.fx.dash++,i.variant==="neon"&&i.synergy&&(c.vy=7.5,c.dashTimer=.22)),c.dashTimer>0)c.dashTimer-=e,c.vx=c.dashDx*15.8*t.speedMul,c.vz=c.dashDz*15.8*t.speedMul,i.trails.push({x:c.x,y:c.y+.45,z:c.z,color:c.color,ttl:.24});else{let M=1-Math.exp((c.grounded?-16:-4.5)*e),y=c.lantern?l*.45:c.tiny?l*.85:l;c.vx+=(p.x*y-c.vx)*M,c.vz+=(p.z*y-c.vz)*M}let E=n.boss;if(E&&E.awake&&E.suctionActive&&E.state==="sweep"&&c.dashTimer<=0){let M=E.x-c.x,y=E.z-c.z,T=Math.hypot(M,y);if(T>1.6&&T<11){let R=(1.4+(3-E.hp)*.55)*e;c.vx+=M/T*R*2.2,c.vz+=y/T*R*2.2}}if(c.lantern&&(c.jumpBuf=0),c.jumpBuf>0&&(c.coyote>0||c.canDoubleJump)){let M=c.coyote<=0;M&&(c.canDoubleJump=!1),c.vy=M?Math.max(c.vy,7):10.4,c.grounded=!1,c.coyote=0,c.jumpBuf=0}if(p.power&&!c.prev.power&&(c.role==="stitch"?ab(i,c):lb(i,c)),c.role==="stitch"){let M=p.alt&&!m&&c.grounded,y=c.recallHold;if(c.recallHold=M?c.recallHold+e:0,M&&y<.6&&c.recallHold>=.6&&i.nails.length){let T=R=>i.players.some(P=>P!==c&&P.grounded&&Math.abs(P.x-R.x)<1.2&&Math.abs(P.z-R.z)<1&&Math.abs(P.y-R.y)<.3);i.nails=i.nails.filter(T),dt(i,"Prisms recalled!","Light-Prisms recalled!","lumen","ch2_recall")}}p.alt&&!c.prev.alt&&!m&&c.grounded&&(c.role==="stitch"||(i.pings.push({x:c.x,y:c.y+1.3,z:c.z,color:c.color,ttl:1.8}),dt(i,`${c.name}: Over here!`,null,"tide","tide_ping"))),c.kite=da(n,c)==="kite"&&!!p.power&&!c.grounded&&!(c.stun>0),c.kite&&c.x<-11.5&&(c.vx=Math.max(c.vx,7.2));let S=i.players.find(M=>M.role==="stitch");c.tow=c.role==="patch"&&!!(S!=null&&S.kite)&&!c.grounded&&Math.hypot(S.x-c.x,S.y-c.y,S.z-c.z)<5.5,c.tow&&(c.vx=S.vx+(S.x-1.3-c.x)*4,c.vy=S.vy+(S.y-1.2-c.y)*4,c.vz=S.vz+(S.z-c.z)*4);let _=c.y;if(c.x+=c.vx*e,c.z=rn(c.z+c.vz*e,-5.2,5.2),c.dashTimer<=0&&!c.tow&&(c.vy-=24*t.gravMul*e),c.kite&&c.vy<-1.3&&(c.vy=-1.3),c.kite||c.tow)for(let M of n.gusts||[])Math.hypot(c.x-M.x,c.z-M.z)<M.r&&c.y>M.y-2.5&&c.y<M.y+6.5&&(c.vy=Math.max(c.vy,5));for(let M of n.clouds||[])!M.gone&&Math.abs(c.x-M.x)<M.w/2&&Math.abs(c.z-M.z)<M.d/2&&Math.abs(c.y+.5-M.y)<M.h/2&&!(c.stun>0)&&(c.stun=.5,c.vy=-4,i.sparks.push({x:c.x,y:c.y+.6,z:c.z,color:"#68e8ff",ttl:.5}));c.y+=c.vy*e,c.grounded=!1;for(let M of n.crates)!M.broken&&M.id==="saltTut"&&Math.abs(c.x-M.x)<1.1&&c.y<4.8&&c.x<M.x&&(c.x=M.x-1.1);for(let M of n.walls||[]){if(!ob(M,c,n)||c.y>M.y+M.h||c.y+1.2<M.y)continue;let y=M.w/2+.3-Math.abs(c.x-M.x),T=M.d/2+.3-Math.abs(c.z-M.z);y>0&&T>0&&(y<T?(c.x+=Math.sign(c.x-M.x||-1)*y,c.vx=0):(c.z+=Math.sign(c.z-M.z||1)*T,c.vz=0))}let A=n.boss;if(A&&A.state!=="defeated"&&c.y<A.coreY-.3&&!(c.tiny&&n.windTimer>0)){let M=c.x-A.x,y=c.z-A.z,T=Math.hypot(M,y);if(T<1.3){let R=T>.01?1.3/T:0;c.x=A.x+(T>.01?M*R:1.3),c.z=A.z+y*R}}if(x){let M=c.role==="stitch"?-.5:.5;c.z=c.x>((d=x.lane0)!=null?d:x.x0)?M:c.z+(M-c.z)*Math.min(1,e*9)}if(f&&Math.abs(c.y-f.y)<.9){let M=c.x-f.x,y=c.z-f.z,T=Math.hypot(M,y);if(T<.6){let R=(.6-T)/2,P=T>.01?M/T:c.role==="stitch"?-1:1,N=T>.01?y/T:0;c.x+=P*R,c.z+=N*R}}for(let M of r){let y=M.y+M.h/2;Math.abs(c.x-M.x)<=M.w/2+.28&&Math.abs(c.z-M.z)<=M.d/2+.28&&c.vy<=0&&_>=y-.35&&c.y<=y&&(c.y=y,c.vy=0,c.grounded=!0,c.canDoubleJump=!0)}for(let M of n.gears||[]){let y=M.y+.22;if(Math.hypot(c.x-M.x,c.z-M.z)<=M.r+.25&&c.vy<=0&&_>=y-.38&&c.y<=y){c.y=y,c.vy=0,c.grounded=!0,c.canDoubleJump=!0;let R=c.x-M.x,P=c.z-M.z,N=M.speed*e;c.x=M.x+R*Math.cos(N)-P*Math.sin(N),c.z=rn(M.z+R*Math.sin(N)+P*Math.cos(N),-5.2,5.2)}}!c.grounded&&c.vy<-1&&f&&Math.hypot(c.x-f.x,c.z-f.z)<.75&&c.y>f.y+.5&&c.y<f.y+1.35&&(c.vy=10.4*1.28*t.springMul,c.canDoubleJump=!0,i.fx.spring++,i.sparks.push({x:c.x,y:c.y,z:c.z,color:"#68ffcf",ttl:.4}));for(let M of n.motes||[]){let y=i.synergy?2.2:1.35;!M.taken&&Math.hypot(c.x-M.x,c.z-M.z)<y&&Math.abs(c.y+.5-M.y)<1.6&&(M.taken=!0,c.stats.combos++,i.variant==="neon"&&(c.dashCd=0),i.fx.mote++,i.sparks.push({x:M.x,y:M.y,z:M.z,color:"#ffe875",ttl:.45}))}for(let M of n.enemies||[]){if(M.state==="ko"||M.state==="hidden")continue;let y=Math.hypot(c.x-M.x,c.z-M.z);if(y<1.05&&Math.abs(c.y-M.y)<1.25){let T=c.vy<-1.2&&_>M.y+.55;if(c.dashTimer>0)M.state==="stunned"||i.variant==="crafted"?(M.state="ko",M.timer=9,c.stats.combos+=2,i.fx.ko++):(M.state="stunned",M.timer=5,c.stats.combos++),i.sparks.push({x:M.x,y:M.y+.6,z:M.z,color:c.color,ttl:.55});else if(T)c.vy=10.4*1.18*t.springMul,c.canDoubleJump=!0,M.state==="stunned"||i.variant==="crafted"?(M.state="ko",M.timer=9,c.stats.combos+=2,i.fx.ko++):(M.state="stunned",M.timer=5,c.stats.combos++),i.fx.spring++,i.sparks.push({x:M.x,y:M.y+.6,z:M.z,color:"#68ffcf",ttl:.5});else if(M.state==="patrol"){let R=y>.05?(c.x-M.x)/y:-1,P=y>.05?(c.z-M.z)/y:0;c.vx=R*5.8,c.vz=P*5.8,c.vy=5.2,c.grounded=!1}}}for(let M of n.springs)Math.hypot(c.x-M.x,c.z-M.z)<M.r&&Math.abs(c.y-M.y)<.85&&c.vy<=1&&(c.vy=(M.power||14.8)*t.springMul,c.grounded=!1,c.canDoubleJump=!1,i.fx.spring++,i.sparks.push({x:M.x,y:M.y+.3,z:M.z,color:"#68f0ff",ttl:.45}));for(let M of n.switches)if(!M.triggered&&Math.hypot(c.x-M.x,c.z-M.z)<M.r&&Math.abs(c.y-M.y)<1.2){M.triggered=!0;let y=n.platforms.find(T=>T.id===M.opens);y&&(y.active=!0),dt(i,"Walkway lowered!","Tower bell rung! The walkway is down \u2014 let's unlock the Solar Sea-Gate together!","lumen","ch1_walkway")}let b=(n.noCheckpoint||[]).some(([M,y])=>c.x>M&&c.x<y)||f&&f.x<c.x-8;c.grounded&&c.y<1.5&&c.x>n.checkpoint.x+6&&!b&&(n.checkpoint={x:c.x,y:c.y+.5,z:rn(c.z,-1.8,1.8)}),c.y<-5.5&&(c.stats.falls++,c.x=n.checkpoint.x,c.y=n.checkpoint.y+1,c.z=rn((n.checkpoint.z||0)+(c.role==="stitch"?-.9:.9),-2.4,2.4),c.vx=c.vy=c.vz=0),c.prev={...p}}yb(i,e),mb(i),xb(i),gb(i,e);let h=n.boss;if(h&&!h.awake&&i.players.every(c=>c.x>-11&&c.grounded)&&(h.awake=!0,h.strikeTimer=2.5,dt(i,"Tempest-9!","We made it! Now for the storm machine!","lumen",null)),h&&h.awake&&h.state==="sweep"){let c=i.players.find(f=>f.role==="stitch");h.hp===2&&c.tiny&&n.windTimer>0&&Math.hypot(c.x-h.x,c.z-h.z)<1&&c.y<1?(c.tiny=!1,c.vz=6,c.vy=7,hd(i)):h.hp===1&&Math.hypot(c.x-h.x,c.y+.5-h.coreY,c.z-h.z)<1.7&&hd(i)}if(h&&h.awake&&h.state!=="defeated"){if(h.state==="sweep"){if(h.angle=Math.sin(i.time*(1.2+(3-h.hp)*.45))*.9,h.suctionActive=!0,h.strikeTimer-=e,h.strikeTimer<=0&&!h.big){h.strikeTimer=Math.max(1.8,3.4-(3-h.hp)*.65),h.strikeCount=(h.strikeCount||0)+1;let c=Math.floor(i.time)%2,f=i.players[c];h.strikeCount%3===0?(h.big={target:c,x:f.x,z:f.z,r:2.4,ttl:2.4},dt(i,`Big strike on ${f.role==="stitch"?"Lumen":"Tide"}!`,f.role==="stitch"?"Lumen, it's charging at you! Tide \u2014 bubble or beam, quick!":"It's aiming at Tide! Lumen, blind it \u2014 or Tide, bubble up!","boss",null)):h.hazards.push({x:rn(f.x,-8,8),z:rn(f.z,-1,4.5),r:1.5,ttl:1.35,struck:!1})}}else h.stateTimer-=e,h.stateTimer<=0&&(h.state="sweep",h.suctionActive=!0,i.nails=i.nails.filter(c=>c.targetId!=="boss-latch"));if(h.big){let c=h.big,f=i.players[c.target];c.ttl-=e,c.ttl>.8&&(c.x=f.x,c.z=f.z),c.ttl<=0&&(h.big=null,f.bubble>0?(i.sparks.push({x:f.x,y:f.y+.8,z:f.z,color:"#5ce8ff",ttl:.6}),dt(i,"Blocked!","The bubble held!","tide",null)):Math.hypot(f.x-c.x,f.z-c.z)<c.r&&f.y<1.6&&(f.stun=1.6,f.vy=7.5,f.vz=5.5,h.hp<h.maxHp&&h.state==="sweep"&&h.hp++,i.sparks.push({x:c.x,y:.4,z:c.z,color:"#ff466e",ttl:.7}),dt(i,"Direct hit!","HA! The storm feeds on your mistakes!","boss",null)))}for(let c=h.hazards.length-1;c>=0;c--){let f=h.hazards[c];if(f.ttl-=e,f.ttl<=.25&&!f.struck){f.struck=!0,i.sparks.push({x:f.x,y:.4,z:f.z,color:"#68e8ff",ttl:.4});for(let p of i.players)Math.hypot(p.x-f.x,p.z-f.z)<f.r&&p.y<1.2&&(p.vy=6.5,p.vz=4.5)}f.ttl<=0&&h.hazards.splice(c,1)}}i.chapter<3&&n.goal.unlocked&&i.players.every(f=>Math.hypot(f.x-n.goal.x,f.z-n.goal.z)<n.goal.r+1.5)&&(i.phase="chapterClear",i.phaseTime=2.6,dt(i,`Chapter ${i.chapter} Complete!`,i.chapter===1?"Star-Shard secured! Higher up the lighthouse we go!":"Two shards down \u2014 only Tempest-9 left at the Storm Crown!","lumen",i.chapter===1?"ch1_clear":"ch2_clear"))}function Uc(i){return{kind:"coop",variant:i.variant||"coastal",synergy:!!i.synergy,phase:i.phase,paused:!!i.paused,time:i.time,chapter:i.chapter,chapterTitle:i.chapterTitle,story:i.story,speaker:i.speaker,voiceId:i.voiceId,event:i.event,call:i.call,objective:rb(i),view:i.view||"diorama",viewAt:i.viewAt||0,viewDir:i.viewDir||0,chase:i.level.chase?{active:i.level.chase.active,done:i.level.chase.done,waveX:i.level.chase.waveX,caught:i.level.chase.caught}:null,players:i.players.map(e=>({id:e.id,name:e.name,role:e.role,color:e.color,bot:e.bot,x:e.x,y:e.y,z:e.z,vx:e.vx,vy:e.vy,vz:e.vz,facing:e.facing,grounded:e.grounded,powerAnim:e.powerAnim,dashAnim:e.dashAnim||0,stats:{...e.stats},stun:e.stun||0,bubble:e.bubble||0,lantern:!!e.lantern,tiny:!!e.tiny,power:da(i.level,e),kite:!!e.kite,tow:!!e.tow})),level:{platforms:i.level.platforms.map(e=>({...e})),crystals:(i.level.crystals||[]).map(e=>({...e})),plates:i.level.plates.map(e=>({...e})),seesaws:i.level.seesaws.map(e=>({...e})),switches:i.level.switches.map(e=>({...e})),latches:i.level.latches.map(e=>({...e})),springs:i.level.springs.map(e=>({...e})),crates:i.level.crates.map(e=>({...e})),gears:(i.level.gears||[]).map(e=>({...e})),motes:(i.level.motes||[]).map(e=>({...e})),enemies:(i.level.enemies||[]).map(e=>({...e})),pegSockets:(i.level.pegSockets||[]).map(e=>({...e})),pegWall:i.level.pegWall?{...i.level.pegWall}:null,goal:{...i.level.goal},walls:(i.level.walls||[]).map(e=>({...e})),pumps:(i.level.pumps||[]).map(e=>({...e})),pool:i.level.pool?{...i.level.pool}:null,liftTimer:i.level.liftTimer||0,liftTime:i.level.liftTime||0,mirrorRig:i.level.mirrorRig?{...i.level.mirrorRig,mirrors:i.level.mirrorRig.mirrors.map(e=>({...e})),lock:{...i.level.mirrorRig.lock},storm:{...i.level.mirrorRig.storm}}:null,bells:(i.level.bells||[]).map(e=>({...e,lights:[...e.lights]})),lanternRadius:i.level.lanternRadius||0,keys:(i.level.keys||[]).map(e=>({...e})),pads:(i.level.pads||[]).map(e=>({...e,opens:[...e.opens]})),windTimer:i.level.windTimer||0,windTime:i.level.windTime||0,views:(i.level.views||[]).map(e=>({id:e.id,x0:e.x0,dir:e.dir||0})),clouds:(i.level.clouds||[]).map(e=>({...e})),gusts:(i.level.gusts||[]).map(e=>({...e})),boss:i.level.boss?{...i.level.boss,big:i.level.boss.big?{...i.level.boss.big}:null,hazards:i.level.boss.hazards.map(e=>({...e}))}:null},nails:i.nails.map(e=>({...e})),beams:i.beams.map(e=>({...e})),waves:i.waves.map(e=>({...e})),trails:(i.trails||[]).map(e=>({...e})),pings:i.pings.map(e=>({...e})),sparks:i.sparks.map(e=>({...e})),fx:{...i.fx}}}(function(i){if(i.document&&i.document.head){var e=i.document.createElement("style");e.textContent='[data-game-input],[data-game-input] *{-webkit-user-select:none!important;user-select:none!important;-webkit-touch-callout:none!important;-webkit-user-drag:none}[data-game-input] input,[data-game-input] textarea,[data-game-input] select,[data-game-input] [contenteditable="true"]{-webkit-user-select:text!important;user-select:text!important;-webkit-touch-callout:default!important}',i.document.head.appendChild(e)}function t(a,l){if(!a)return function(){};a.setAttribute("data-game-input","true");var h=a.ownerDocument||i.document,u=!1;function d(x){var m=x&&x.nodeType===3?x.parentElement:x;return!!(m&&m.closest&&m.closest('input,textarea,select,[contenteditable]:not([contenteditable="false"])'))}function c(){if(!u){var x=h.defaultView&&h.defaultView.getSelection?h.defaultView.getSelection():null;if(!(!x||x.isCollapsed||d(x.anchorNode)||d(x.focusNode))&&!(!a.contains(x.anchorNode)&&!a.contains(x.focusNode))){u=!0;try{x.removeAllRanges(),l()}finally{u=!1}}}}function f(x){d(x.target)||x.preventDefault()}for(var p=0;p<3;p++)a.addEventListener(["selectstart","dragstart","contextmenu"][p],f,!0);return a.addEventListener("pointerdown",c,!0),h.addEventListener("selectionchange",c),function(){for(var x=0;x<3;x++)a.removeEventListener(["selectstart","dragstart","contextmenu"][x],f,!0);a.removeEventListener("pointerdown",c,!0),h.removeEventListener("selectionchange",c),a.removeAttribute("data-game-input")}}function n(a){var l=Math.min(1,Math.abs(a));return l<=.06?0:Math.sign(a)*Math.pow((l-.06)/.94,1.2)}function s(a,l,h,u){var d=a-h.x,c=l-h.y,f=Math.hypot(d,c);if(f>u){var p=1-u/f;h.x+=d*p,h.y+=c*p,d*=u/f,c*=u/f,f=u}var x=n(f/u),m=f?x/f:0;return{dx:d,dy:c,x:d*m,y:c*m}}function r(a,l,h){var u=null,d=1/0;return a.forEach(function(c){if(!(c.disabled||c.hidden)){var f=c.getBoundingClientRect();if(!(!f.width||!f.height)){var p=Math.pow((l-f.left-f.width/2)/f.width,2)+Math.pow((h-f.top-f.height/2)/f.height,2);p<d&&(d=p,u=c)}}}),u}function o(a,l){if(!a)return function(){};var h=function(u){if(!(u.button!=null&&u.button!==0)&&!l.some(function(f){return f===u.target||f.contains(u.target)})){var d=r(l,u.clientX,u.clientY);if(d){u.preventDefault(),u.stopPropagation();var c;try{c=new PointerEvent("pointerdown",{bubbles:!0,cancelable:!0,pointerId:u.pointerId,pointerType:u.pointerType,isPrimary:u.isPrimary,clientX:u.clientX,clientY:u.clientY,button:u.button,buttons:u.buttons})}catch(f){c=new Event("pointerdown",{bubbles:!0,cancelable:!0}),["pointerId","pointerType","isPrimary","clientX","clientY","button","buttons"].forEach(function(p){Object.defineProperty(c,p,{value:u[p]})})}d.dispatchEvent(c)}}};return a.addEventListener("pointerdown",h),function(){a.removeEventListener("pointerdown",h)}}i.CPThumb={curve:n,sample:s,closest:r,fillActionGaps:o,protect:t}})(globalThis);function Em(i,{pauseButton:e=!1,onSwap:t=null,onVariant:n=null}={}){let s=$=>document.getElementById($),r={x:0,z:0},o=new Set,a=new Set,l=[],h=[],u=!0,d="stitch",c=!1,f="coastal",p={" ":"jump",j:"power",k:"alt",shift:"dash"},x=($,pe,ce,Ce)=>{$.addEventListener(pe,ce,Ce),h.push(()=>$.removeEventListener(pe,ce,Ce))};function m(){let $=Number(a.has("d")||a.has("arrowright"))-Number(a.has("a")||a.has("arrowleft")),pe=Number(a.has("s")||a.has("arrowdown"))-Number(a.has("w")||a.has("arrowup"));!$&&!pe&&($=r.x,pe=r.z);let ce={t:"coop:input",x:u?$:0,z:u?pe:0,jump:!1,power:!1,alt:!1,dash:!1};if(u){for(let Ce of["jump","power","alt"])ce[Ce]=o.has(Ce);for(let[Ce,ee]of Object.entries(p))a.has(Ce)&&(ce[ee]=!0)}return ce}let g=($=!1)=>{c||i($?{...m(),reset:!0}:m())},E=0;function S($,pe,ce,Ce){let ee=null,oe=!1;function ue(){if(ee===null)return!1;let ye=ee;ee=null,oe=!1,Ce();try{$.releasePointerCapture(ye)}catch(L){}return!0}x($,"pointerdown",ye=>{if(!(ee!==null||!u||$.disabled)){ye.preventDefault(),ee=ye.pointerId;try{$.setPointerCapture(ee),oe=!0}catch(L){}pe(ye),E=performance.now(),g()}}),x($,"pointermove",ye=>{if(ye.pointerId===ee){if(ye.pointerType==="mouse"&&ye.buttons===0){ue()&&g();return}if(ce){ye.preventDefault(),ce(ye);let L=performance.now();L-E>=33&&(E=L,g())}}});let be=ye=>{ye.pointerId===ee&&ue()&&g()};for(let ye of["pointerup","pointercancel"])x(window,ye,be,!0);x($,"lostpointercapture",be),l.push({release:ue,check(){ee!==null&&oe&&$.hasPointerCapture&&!$.hasPointerCapture(ee)&&ue()&&g()}})}let _=s("move"),A=_.querySelector(".stick-base"),b=_.querySelector(".stick-knob"),M={x:0,y:0},y=48;S(_,$=>{let pe=_.getBoundingClientRect();M.x=$.clientX,M.y=$.clientY,y=Math.min(64,Math.max(44,pe.width*.24)),r.x=r.z=0,A.style.left=M.x-pe.left+"px",A.style.top=M.y-pe.top+"px"},$=>{let pe=globalThis.CPThumb.sample($.clientX,$.clientY,M,y),ce=_.getBoundingClientRect();r.x=pe.x,r.z=pe.y,A.style.left=M.x-ce.left+"px",A.style.top=M.y-ce.top+"px",b.style.transform=`translate(${pe.dx}px,${pe.dy}px)`},()=>{r.x=r.z=0,b.style.transform="",A.style.left="50%",A.style.top="50%"});for(let $ of document.querySelectorAll("[data-action]")){let pe=$.dataset.action;S($,()=>{var ce;o.add(pe),$.classList.add("held");try{(ce=navigator.vibrate)==null||ce.call(navigator,8)}catch(Ce){}},null,()=>{o.delete(pe),$.classList.remove("held")})}let R=globalThis.CPThumb.fillActionGaps(s("controls").querySelector(".actions"),[...document.querySelectorAll("[data-action]")]),P=()=>{l.forEach($=>$.release()),o.clear(),r.x=r.z=0},N=($=!0)=>{P(),a.clear();for(let pe of document.querySelectorAll("[data-action]"))pe.classList.remove("held");g($)},Y=globalThis.CPThumb.protect(s("controls"),()=>N(!0));for(let $ of["blur","pagehide","resize","orientationchange"])x(window,$,()=>N(!0));for(let $ of["touchend","touchcancel"])x(window,$,pe=>{var ce;(ce=pe.touches)!=null&&ce.length||(P(),g(!1))},!0);x(document,"visibilitychange",()=>{document.hidden&&N(!0)});let te=["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"," ","j","k","shift","v","tab","r"];function V($,pe){if(pe&&$.repeat)return;let ce=$.key.toLowerCase();if(!(!u||!te.includes(ce))){if($.preventDefault(),ce==="tab"){pe&&t&&t();return}if(ce==="v"){pe&&n&&n();return}if(ce==="r"){pe&&N(!0);return}pe?a.add(ce):a.delete(ce),g()}}x(window,"keydown",$=>V($,!0)),x(window,"keyup",$=>V($,!1));let j=setInterval(()=>{u&&!document.hidden&&(l.forEach($=>$.check()),g())},100),C=s("controls").querySelector(".control-head"),z=document.createElement("button");z.type="button",z.textContent="Style: Coastal",z.hidden=!0;let G=["coastal","neon","crafted"];z.onclick=()=>{let $=G[(G.indexOf(f)+1)%G.length];i({t:"coop:variant",variant:$})},C.appendChild(z);let re=document.createElement("button");re.textContent="End",re.hidden=!0,re.onclick=()=>{N(!0),i({t:"coop:quit"})},C.appendChild(re);let ae=e?document.createElement("button"):null;return ae&&(ae.type="button",ae.textContent="Pause",ae.onclick=()=>{N(!0),i({t:"game:pause",paused:!0})},C.appendChild(ae)),{reset:N,update($,pe){let ce=$.players.find(ue=>ue.id===(pe==null?void 0:pe.id)),Ce=!!ce&&!ce.bot&&!$.paused;u&&!Ce&&N(!0),u=Ce,d=(ce==null?void 0:ce.role)||"stitch",f=$.variant||"coastal";let ee={coastal:"Coastal",neon:"Neon",crafted:"Crafted"};z.textContent=`Style: ${ee[f]||"Coastal"}`,z.hidden=!(pe!=null&&pe.isHost),re.hidden=!(pe!=null&&pe.isHost),ae&&(ae.disabled=!u),s("controls").classList.toggle("spectator",!u);let oe=d==="stitch";s("identity").textContent=ce?oe?`${ce.name} \xB7 LUMEN (SUN-BEAM)`:`${ce.name} \xB7 TIDE (TIDAL BELL)`:"SPECTATING \xB7 2 PLAYERS MAX",s("roleHint").textContent=oe?"BEAM CRYSTALS/ENEMIES \xB7 MOVE+DASH":"WAVE ICE/ENEMIES \xB7 MOVE+DASH",s("power").textContent=oe?"BEAM":"WAVE",s("power").classList.toggle("patch",!oe),s("alt").textContent=oe?"DASH / RECALL":"DASH / PING"},stop(){c||(N(!0),c=!0,Y(),R(),clearInterval(j),h.forEach($=>$()),z.remove(),re.remove(),ae==null||ae.remove())}}}function Sm({voiceUrl:i=null}={}){let e=null,t=null,n=null,s=null,r=null,o=null,a=null,l=null,h=null,u=null,d=null,c=null,f=!1,p=null,x="explore",m=0,g=new Map,E=new Map,S=null,_=0,A=0,b=null,M=null,y=new Map,T=.3,R=3,P=8,N=(L,k)=>/_(intro|clear|victory)$/.test(L||"")?3:k==="boss"?2:1;function Y(L,k,q){var ne;if(!e||!k)return;let F=e.currentTime,W=N(L,q);if(!(F-((ne=y.get(L))!=null?ne:-99)<P)){if(F>=_||W>A){V(L,k,q,W);return}(!b||W>=b.prio)&&(b={id:L,buf:k,speaker:q,prio:W,at:F}),M&&clearTimeout(M),M=setTimeout(te,Math.max(50,(_+T-F)*1e3))}}function te(){M=null;let L=b;b=null,!(!L||!e||e.currentTime-L.at>R)&&Y(L.id,L.buf,L.speaker)}function V(L,k,q,F){y.set(L,e.currentTime),A=F,_=e.currentTime+k.duration,b&&b.prio<=F&&(b=null),be(k,q)}let j=null,C=[293.66,369.99,440,587.33,554.37,440,369.99,440,329.63,440,523.25,659.25,587.33,493.88,440,369.99],z=[[146.83,220,293.66,369.99],[110,164.81,220,277.18],[123.47,185,246.94,293.66],[98,146.83,196,246.94]],G=[220,261.63,293.66,329.63,311.13,293.66,261.63,196],re=[110,110,130.81,146.83,110,98,110,82.41];function ae(L,k=1.65,q=2.6){let F=L.sampleRate,W=Math.floor(F*k),ne=L.createBuffer(2,W,F);for(let me=0;me<2;me++){let xe=ne.getChannelData(me);for(let Le=0;Le<W;Le++){let Oe=Math.pow(1-Le/W,q);xe[Le]=(Math.random()*2-1)*Oe}}return ne}function $(){if(!e||!h||u)return;let L=e.createBufferSource();L.buffer=h,L.loop=!0;let k=e.createBiquadFilter();k.type="lowpass",k.frequency.value=340,k.Q.value=.8;let q=e.createOscillator();q.type="sine",q.frequency.value=.14;let F=e.createGain();F.gain.value=170,q.connect(F).connect(k.frequency),L.connect(k).connect(a),L.start(),q.start(),u=L,d=k,c=q}function pe(){if(!e){let L=window.AudioContext||window.webkitAudioContext;if(!L)return!1;e=new L,n=e.createDynamicsCompressor(),n.threshold.value=-14,n.knee.value=18,n.ratio.value=4,n.attack.value=.006,n.release.value=.18,t=e.createGain(),t.gain.value=.82,n.connect(t).connect(e.destination),s=e.createGain(),s.gain.value=.52,s.connect(n),r=e.createGain(),r.gain.value=.78,r.connect(n),o=e.createGain(),o.gain.value=1.15,o.connect(n),a=e.createGain(),a.gain.value=.065,a.connect(n);let k=e.createConvolver();k.buffer=ae(e,1.55,2.5),l=e.createGain(),l.gain.value=.24,l.connect(k).connect(n);let q=Math.floor(e.sampleRate*3);h=e.createBuffer(1,q,e.sampleRate);let F=h.getChannelData(0),W=0,ne=0,me=0;for(let xe=0;xe<q;xe++){let Le=Math.random()*2-1;W=.997*W+Le*.029,ne=.985*ne+Le*.032,me=.95*me+Le*.048,F[xe]=Math.max(-1,Math.min(1,(W+ne+me+Le*.18)*1.4))}$()}return e.state==="suspended"&&e.resume().catch(()=>{}),!0}function ce(L,k,{type:q="triangle",vol:F=.15,endFreq:W=null,delay:ne=0,bus:me=r,reverb:xe=0,cutoff:Le=0,attack:Oe=.014}={}){if(!f||!e||e.state!=="running")return;let qe=e.currentTime+ne,Je=e.createOscillator(),U=e.createGain();Je.type=q,Je.frequency.setValueAtTime(L,qe),W&&Je.frequency.exponentialRampToValueAtTime(Math.max(30,W),qe+k),U.gain.setValueAtTime(1e-4,qe),U.gain.linearRampToValueAtTime(F,qe+Oe),U.gain.exponentialRampToValueAtTime(1e-4,qe+k);let _t=Je;if(Le>0){let et=e.createBiquadFilter();et.type="lowpass",et.frequency.setValueAtTime(Le,qe),_t.connect(et),_t=et}if(_t.connect(U),U.connect(me||r),xe>0&&l){let et=e.createGain();et.gain.value=xe,U.connect(et).connect(l)}Je.start(qe),Je.stop(qe+k+.03)}function Ce(L=.14,k=.12,q=1200,F=0,W=r,ne=1){if(!f||!e||!h||e.state!=="running")return;let me=e.currentTime+F,xe=e.createBufferSource();xe.buffer=h;let Le=e.createBiquadFilter();Le.type="bandpass",Le.frequency.value=q,Le.Q.value=ne;let Oe=e.createGain();Oe.gain.setValueAtTime(k,me),Oe.gain.exponentialRampToValueAtTime(1e-4,me+L),xe.connect(Le).connect(Oe).connect(W||r),xe.start(me,Math.random()*1.5,L+.02)}function ee(L){if(!e||!s)return;let k=e.currentTime;s.gain.cancelScheduledValues(k),s.gain.setValueAtTime(s.gain.value,k),s.gain.linearRampToValueAtTime(.22,k+.08),j&&clearTimeout(j),j=setTimeout(()=>{if(!e||!s)return;let q=e.currentTime;s.gain.cancelScheduledValues(q),s.gain.setValueAtTime(s.gain.value,q),s.gain.linearRampToValueAtTime(.52,q+.45)},Math.max(200,Math.round(L*1e3)))}async function oe(L){if(!i||!L||!e)return null;if(g.has(L))return g.get(L);if(E.has(L))return E.get(L);let k=fetch(i(L)).then(q=>q.ok?q.arrayBuffer():null).then(q=>q&&e?e.decodeAudioData(q.slice(0)):null).then(q=>(E.delete(L),q&&g.set(L,q),q)).catch(()=>(E.delete(L),null));return E.set(L,k),k}function ue(L=[]){if(!(!i||!e))for(let k of L)oe(k)}function be(L,k){if(!f||!e||e.state!=="running"||!L)return;let q=e.currentTime;if(S){try{S.gain.gain.cancelScheduledValues(q),S.gain.gain.setValueAtTime(S.gain.gain.value,q),S.gain.gain.linearRampToValueAtTime(1e-4,q+.04),S.src.stop(q+.05)}catch(ne){}S=null}let F=e.createBufferSource();F.buffer=L;let W=e.createGain();if(W.gain.setValueAtTime(.001,q),W.gain.linearRampToValueAtTime(1,q+.025),k==="boss"){let ne=e.createBiquadFilter();ne.type="lowshelf",ne.frequency.value=180,ne.gain.value=6.5;let me=e.createDelay(.4);me.delayTime.value=.095;let xe=e.createGain();if(xe.gain.value=.32,F.connect(ne).connect(W),W.connect(o),W.connect(me).connect(xe).connect(o),l){let Le=e.createGain();Le.gain.value=.55,W.connect(Le).connect(l)}}else{let ne=e.createBiquadFilter();if(ne.type="peaking",ne.frequency.value=2800,ne.gain.value=2.5,ne.Q.value=1,F.connect(ne).connect(W),W.connect(o),l){let me=e.createGain();me.gain.value=.14,W.connect(me).connect(l)}}S={src:F,gain:W},F.onended=()=>{(S==null?void 0:S.src)===F&&(S=null)},ee(L.duration),F.start(q)}function ye(){if(p&&(clearInterval(p),p=null),!f||document.hidden)return;p=setInterval(()=>{if(!(!f||!e||e.state!=="running"||document.hidden||x==="victory")){if(d&&d.frequency.setTargetAtTime(x==="boss"?620:320,e.currentTime,.5),a&&a.gain.setTargetAtTime(x==="boss"?.11:.065,e.currentTime,.5),x==="boss"){let k=G[m%G.length];if(ce(k,.17,{type:"sawtooth",vol:.065,endFreq:k*.99,bus:s,cutoff:1450,reverb:.3}),m%2===0){let q=re[(m>>1)%re.length];ce(q,.34,{type:"sawtooth",vol:.1,bus:s,cutoff:420}),ce(q*.5,.32,{type:"sine",vol:.12,bus:s}),ce(95,.11,{type:"sine",vol:.14,endFreq:38,bus:s})}m%4===2&&Ce(.08,.07,1900,0,s,1.4)}else{let k=C[m%C.length];if(ce(k,.38,{type:"triangle",vol:.085,bus:s,cutoff:2600,reverb:.45,attack:.008}),ce(k*2,.22,{type:"sine",vol:.025,bus:s,reverb:.5,attack:.006}),m%8===0){let q=z[(m>>3)%z.length];for(let F of q)ce(F,2.25,{type:"sawtooth",vol:.024,bus:s,cutoff:760,reverb:.4,attack:.28});ce(q[0]*.5,1.1,{type:"sine",vol:.11,bus:s,attack:.04})}m%4===2&&Ce(.055,.022,3800,0,s,1.8)}m++}},x==="boss"?190:285)}return document.addEventListener("visibilitychange",()=>{document.hidden?(p&&(clearInterval(p),p=null),e&&e.state==="running"&&e.suspend().catch(()=>{})):f&&(e&&e.state==="suspended"&&e.resume().catch(()=>{}),ye())}),{unlock(){return pe()?(f=!0,t&&t.gain.setTargetAtTime(.82,e.currentTime,.05),ue(["ch1_intro","ch1_bridge","ch1_salt","ch1_launch"]),ye(),!0):!1},setEnabled(L){f=!!L,f?pe()&&(t&&t.gain.setTargetAtTime(.82,e.currentTime,.05),ye()):(p&&(clearInterval(p),p=null),t&&e&&t.gain.setTargetAtTime(1e-4,e.currentTime,.05))},isEnabled(){return f},setMode(L){x!==L&&(x=L,L==="boss"&&ue(["ch3_intro","ch3_blind","ch3_hit1","ch3_hit2","ch3_victory"]),f&&ye())},preloadChapter(L){L===1?ue(["ch1_intro","ch1_bridge","ch1_salt","ch1_launch","ch1_walkway","ch1_lock_charged","ch1_gate_open"]):L===2?ue(["ch2_intro","ch2_prism","ch2_ice","ch2_clear"]):L===3&&ue(["ch3_intro","ch3_blind","ch3_hit1","ch3_hit2","ch3_victory"])},speak(L,k="lumen"){if(!(!f||!e)){if(L&&i){let q=g.get(L);if(q){Y(L,q,k);return}oe(L).then(F=>{F&&Y(L,F,k)});return}e.currentTime>=_&&this.voice(k)}},voice(L){!f||!e||(L==="lumen"?(ce(680,.07,{type:"sine",vol:.09,endFreq:920,reverb:.25}),ce(880,.09,{type:"triangle",vol:.07,endFreq:1080,delay:.06,reverb:.25})):L==="tide"?(ce(340,.08,{type:"triangle",vol:.1,endFreq:440,reverb:.25}),ce(420,.11,{type:"sine",vol:.09,endFreq:370,delay:.07,reverb:.25})):L==="boss"&&(ce(110,.22,{type:"sawtooth",vol:.13,endFreq:75,cutoff:450,reverb:.45}),Ce(.18,.08,420,.02)))},play(L){!f||!e||(L==="jump"?(ce(280,.13,{type:"sine",vol:.14,endFreq:590,reverb:.15}),Ce(.07,.04,1800)):L==="land"?(ce(125,.08,{type:"sine",vol:.11,endFreq:52}),Ce(.05,.045,520)):L==="beam"?(ce(660,.18,{type:"triangle",vol:.15,endFreq:1320,reverb:.45}),ce(990,.22,{type:"sine",vol:.11,endFreq:1760,delay:.02,reverb:.5}),Ce(.1,.045,3200)):L==="recall"?(ce(980,.18,{type:"sine",vol:.12,endFreq:420,reverb:.35}),ce(660,.16,{type:"triangle",vol:.08,endFreq:330,delay:.04,reverb:.35})):L==="wave"?(ce(246.94,.48,{type:"sine",vol:.18,endFreq:244,reverb:.55,attack:.005}),ce(592.6,.32,{type:"triangle",vol:.09,reverb:.5,attack:.005}),ce(960,.2,{type:"sine",vol:.05,reverb:.5,attack:.005}),ce(110,.22,{type:"sine",vol:.16,endFreq:52}),Ce(.22,.09,1100,.02)):L==="ping"?(ce(880,.12,{type:"sine",vol:.12,reverb:.35}),ce(1174.66,.18,{type:"sine",vol:.11,delay:.09,reverb:.4})):L==="spring"?(ce(210,.24,{type:"sine",vol:.17,endFreq:860,reverb:.3}),ce(420,.2,{type:"triangle",vol:.1,endFreq:1120,delay:.04,reverb:.35}),Ce(.18,.08,1500)):L==="switch"?(ce(440,.14,{type:"triangle",vol:.15,reverb:.35}),ce(659.25,.18,{type:"triangle",vol:.15,delay:.08,reverb:.4}),ce(880,.26,{type:"sine",vol:.14,delay:.16,reverb:.45})):L==="shatter"?(Ce(.26,.16,3200,0,r,.7),[1568,1318.5,1046.5,880].forEach((k,q)=>ce(k,.16,{type:"triangle",vol:.11,delay:q*.032,reverb:.45}))):L==="blind"?(ce(523.25,.2,{type:"sawtooth",vol:.13,endFreq:1046.5,cutoff:2400,reverb:.4}),ce(783.99,.28,{type:"triangle",vol:.14,delay:.08,reverb:.45})):L==="bossHit"?(ce(150,.36,{type:"sawtooth",vol:.2,endFreq:44,cutoff:650,reverb:.4}),Ce(.3,.18,850),ce(587.33,.26,{type:"triangle",vol:.13,delay:.1,reverb:.45})):L==="dash"?(ce(340,.14,{type:"triangle",vol:.14,endFreq:920,reverb:.25,attack:.005}),Ce(.13,.09,2400,0,r,1.2)):L==="mote"?(ce(1046.5,.14,{type:"sine",vol:.12,endFreq:1318.5,reverb:.45,attack:.005}),ce(1567.98,.18,{type:"triangle",vol:.09,delay:.05,reverb:.5,attack:.005})):L==="ko"?(ce(190,.22,{type:"sawtooth",vol:.17,endFreq:65,cutoff:800,reverb:.3}),ce(587.33,.18,{type:"triangle",vol:.13,delay:.05,reverb:.4}),ce(880,.22,{type:"sine",vol:.12,delay:.1,reverb:.45}),Ce(.16,.12,1600)):L==="thunder"?(ce(95,.42,{type:"sawtooth",vol:.18,endFreq:34,cutoff:380,reverb:.5}),Ce(.36,.16,680,.01,r,.6)):L==="victory"&&([587.33,739.99,880,1174.66,1479.98].forEach((k,q)=>ce(k,.55,{type:"triangle",vol:.16,delay:q*.11,reverb:.6})),ce(293.66,1.2,{type:"sawtooth",vol:.09,cutoff:900,delay:.22,reverb:.55})))}}}var Pr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Ln=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},vb=new ui(-1,1,1,-1,0,1),pd=class extends wt{constructor(){super(),this.setAttribute("position",new it([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new it([0,2,0,0,2,0],2))}},Mb=new pd,es=class{constructor(e){this._mesh=new O(Mb,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,vb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Lr=class extends Ln{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Dt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=$n.clone(e.uniforms),this.material=new Dt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new es(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var fa=class extends Ln{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},zc=class extends Ln{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Fc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new de);this._width=n.width,this._height=n.height,t=new jt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:hn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Lr(Pr),this.copyPass.material.blending=Fn,this.timer=new qo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}fa!==void 0&&(o instanceof fa?n=!0:o instanceof zc&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new de);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Oc=class extends Ln{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ae}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var Tm={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ae(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Dr=class i extends Ln{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new de(e.x,e.y):new de(256,256),this.clearColor=new Ae(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new jt(r,o,{type:hn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new jt(r,o,{type:hn});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let c=new jt(r,o,{type:hn});c.texture.name="UnrealBloomPass.v"+u,c.texture.generateMipmaps=!1,this.renderTargetsVertical.push(c),r=Math.round(r/2),o=Math.round(o/2)}let a=Tm;this.highPassUniforms=$n.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Dt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new de(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=$n.clone(Pr.uniforms),this.blendMaterial=new Dt({uniforms:this.copyUniforms,vertexShader:Pr.vertexShader,fragmentShader:Pr.fragmentShader,premultipliedAlpha:!0,blending:On,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ae,this._oldClearAlpha=1,this._basic=new Qe,this._fsQuad=new es(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new de(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let s=0;s<e;s++)t.push(.39894*Math.exp(-.5*s*s/(n*n))/n);return new Dt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new de(.5,.5)},direction:{value:new de(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Dt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Dr.BlurDirectionX=new de(1,0);Dr.BlurDirectionY=new de(0,1);var pa={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Bc=class extends Ln{constructor(){super(),this.isOutputPass=!0,this.uniforms=$n.clone(pa.uniforms),this.material=new _r({name:pa.name,uniforms:this.uniforms,vertexShader:pa.vertexShader,fragmentShader:pa.fragmentShader}),this._fsQuad=new es(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},at.getTransfer(this._outputColorSpace)===vt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Yo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Zo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ko?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ts?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===$o?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===jo?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Jo&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var jn=-.75,md={color:"#f2b9a0",near:55,far:230},bb=new D(.55,.16,-.82).normalize();function Eb(i){let e=new Uint8Array(i.length*4);i.forEach((n,s)=>e.set([n,n,n,255],s*4));let t=new Wi(e,i.length,1);return t.minFilter=t.magFilter=Ft,t.needsUpdate=!0,t}var Sb=Eb([95,170,235,255]),Nr=new Map;function pt(i){let e="t"+i;return Nr.has(e)||Nr.set(e,new zo({color:i,gradientMap:Sb})),Nr.get(e)}function Xe(i,e=.8,t={}){let n="s"+i+e+JSON.stringify(t);return Nr.has(n)||Nr.set(n,new st({color:i,roughness:e,...t})),Nr.get(n)}function kn(i,e=2){return new st({color:i,emissive:i,emissiveIntensity:e,roughness:.3})}var Tb=new Qe({color:"#2a1d36",side:nn});function dn(i,e=.05){i.geometry.computeBoundingSphere();let t=new O(i.geometry,Tb);return t.scale.setScalar(1+e/Math.max(.15,i.geometry.boundingSphere.radius)),t.userData.outline=!0,i.add(t),i}function Gt(i,e=!0){return i.traverse(t=>{t.isMesh&&!t.userData.outline&&!t.material.transparent&&(t.castShadow=e,t.receiveShadow=!0)}),i}function kc(i){let e=i%2147483646||7;return()=>(e=e*16807%2147483647)/2147483647}function gd(i){let e=7;for(let t of String(i))e=(e*31+t.charCodeAt(0))%1e5;return e+1}function wb(){let i=new Dt({side:nn,depthWrite:!1,fog:!1,uniforms:{top:{value:new Ae("#3a5fae")},mid:{value:new Ae("#f0a6a0")},hor:{value:new Ae("#ffd9a0")},sunDir:{value:bb}},vertexShader:`varying vec3 vP;
void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`uniform vec3 top,mid,hor,sunDir; varying vec3 vP;
void main(){ float h = vP.y; vec3 c = mix(hor, mid, smoothstep(0.0,0.18,h)); c = mix(c, top, smoothstep(0.15,0.65,h));
  float s = max(dot(vP,sunDir),0.); c += vec3(1.,.75,.45)*pow(s,28.)*0.9 + vec3(1.,.9,.7)*pow(s,900.)*6.;
  c = mix(c, vec3(.42,.66,.86), smoothstep(0.0,-0.2,h)); gl_FragColor = vec4(c,1.); }`}),e=new O(new ct(300,32,16),i);return e.renderOrder=-10,e}var ma=12;function Ab(){let i=Array.from({length:ma},()=>new Mt(9999,9999,0,0)),e=new Dt({fog:!0,uniforms:$n.merge([we.fog,{t:{value:0},sunDir:{value:new D(.55,.3,-.82).normalize()},isles:{value:i}}]),vertexShader:`varying vec3 vW;
#include <fog_pars_vertex>
void main(){ vec4 w = modelMatrix*vec4(position,1.); vW = w.xyz; vec4 mvPosition = viewMatrix*w; gl_Position = projectionMatrix*mvPosition;
#include <fog_vertex>
}`,fragmentShader:`uniform float t; uniform vec3 sunDir; uniform vec4 isles[${ma}]; varying vec3 vW;
#include <fog_pars_fragment>
float h(vec2 p){ return sin(p.x*.35+t*1.1)*.5+sin(p.y*.42-t*.9)*.5+sin((p.x+p.y)*.9+t*1.7)*.25; }
void main(){
  float d = 1e3;
  for(int i=0;i<${ma};i++){ vec2 q = abs(vW.xz-isles[i].xy)-isles[i].zw+1.5; d = min(d, length(max(q,0.))+min(max(q.x,q.y),0.)-1.5); }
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
}`}),t=new Ms(600,600,1,1);t.rotateX(-Math.PI/2);let n=new O(t,e);return n.position.y=jn,n.userData.setIsles=s=>{let r=0;for(let o of s){if(r>=ma)break;o.kind==="light"||o.kind==="float"||o.kind==="bump"||o.kind==="cog"||o.dark||o.y>1.2||i[r++].set(o.x,o.z,o.w/2+.4,o.d/2+.4)}for(;r<ma;r++)i[r].set(9999,9999,0,0)},n}function xd(i,e,t,n,s,r=2.4,o=-.55,a=1/0){let l=[],h=Math.min(60,Math.round((n+s)*1.3)),u=new Ae;for(let c=0;c<h;c++){let f=i()<.75,p=f?.45+i()*.45:.9+i()*1.1,x=new _s(p,0),m=(i()-.5)*n,g=(i()-.5)*s;f&&(i()<.7?g=Math.sign(g||1)*s/2*(.95+i()*.12):m=Math.sign(m||1)*(n/2-p*.9));let E=.75+i()*.6;x.scale(1,E,1),x.rotateY(i()*6);let S=Math.min((f?o:o-.35)-i()*r*.35,a-p*E);x.translate(e+m,S,t+g),u.setHSL(.055+i()*.04,.24+i()*.08,.3+i()*.08);let _=new Float32Array(x.attributes.position.count*3);for(let A=0;A<x.attributes.position.count;A++){let b=x.attributes.position.getY(A)>o-.35?1.15:.95;_.set([u.r*b,u.g*b,u.b*b],A*3)}x.setAttribute("color",new Ut(_,3)),x.deleteAttribute("uv"),l.push(x.index?x.toNonIndexed():x)}let d=new O(Lu(l),Xe("#ffffff",.9,{flatShading:!0,vertexColors:!0}));return d.castShadow=d.receiveShadow=!0,d}var Rb=2.6;function Cb(i,e,t){let n=[],s=e.y-e.h/2-.3,r=2.2;for(let l of t)if(!(l===e||l.kind==="light")&&Math.abs(l.x-e.x)<(l.w+e.w)/2+1&&Math.abs(l.z-e.z)<(l.d+e.d)/2+1){let h=l.y+l.h/2;h<s&&(r=Math.min(r,s-h-Rb))}r=Math.max(0,r);let o=Math.round((e.w+e.d)*1.1);for(let l=0;l<o;l++){let h=i(),u=Math.min(.6+i()*.6,.35+r*.5),d=new _s(u,0),c=1-h*.8;d.scale(1,Math.min(1,(.25+r)/(2*u)),1),d.translate((i()-.5)*e.w*c,-h*r*.7,(i()-.5)*e.d*c),d.deleteAttribute("uv"),n.push(d.index?d.toNonIndexed():d)}let a=new O(Lu(n),Xe("#a8968a",.9,{flatShading:!0}));return a.position.set(e.x,e.y-e.h/2-.3,e.z),a.castShadow=a.receiveShadow=!0,a}function wm(i,e=3.4,t=.2){let n=new Fe,s=6,r=0,o=0;for(let a=0;a<s;a++){let l=new O(new Ke(.16-a*.012,.2-a*.012,e/s+.05,8),pt(a%2?"#9c6b3f":"#b07d4c"));r+=t*.18*a,o+=e/s,l.position.set(r,o-e/s/2,0),l.rotation.z=-t*.3,n.add(l)}for(let a=0;a<7;a++){let l=new O(new cn(.32,2.1,4,1),pt(a%2?"#3fae5a":"#5cc96a"));l.scale.z=.25,l.geometry.translate(0,1.05,0),l.position.set(r,o,0),l.rotation.set(0,a/7*Math.PI*2+i(),1.25+a%2*.25),n.add(l)}return Gt(n)}function Ib(i){let e=new Fe,t=new O(new Ke(.05,.05,1.6,6),Xe("#3e3346"));t.position.y=.8,e.add(t);let n=new O(new ct(.2,12,8),kn("#ffcf6a",3));if(n.position.y=1.7,e.add(n),i){let s=new Es("#ffb050",5,5,2);s.position.y=1.7,e.add(s)}return Gt(e)}function Pb(i){let e=new Fe;e.add(xd(i,0,0,10,10,4,.2));for(let a=0;a<6;a++){let l=new O(new Ke(2.2-a*.18,2.4-a*.18,3,20),pt(a%2?"#f6f0e6":"#e0504a"));l.position.y=1.5+a*3,e.add(l)}let t=new O(new Ke(1.9,1.9,.4,20),Xe("#3e3346"));t.position.y=18.2,e.add(t);let n=new O(new ct(1.1,16,12),kn("#fff1b0",4));n.position.y=19.5,e.add(n);let s=new O(new cn(1.7,2,20),pt("#3e3346"));s.position.y=21.3,e.add(s);let r=new Fe;r.position.y=19.5,e.add(r);let o=new O(new cn(5,40,24,1,!0),new Qe({color:"#fff0c0",transparent:!0,opacity:.05,blending:On,depthWrite:!1,side:qt}));return o.geometry.translate(0,-20,0),o.rotation.z=Math.PI/2-.08,r.add(o),e.userData.pivot=r,e}function Lb(i,e){let t=new Fo({color:"#fff3ea",emissive:"#f7b89c",emissiveIntensity:.25,fog:!1}),n=new Fe;for(let s=0;s<6;s++){let r=new O(new ct(1,10,8),t);r.position.set((s-2.5)*1.3,Math.sin(s)*.4,i()*.6),r.scale.setScalar(1+i()*.9),n.add(r)}return n.scale.setScalar(e),n}function Am(i){let e=kc(11),t=new Fe;t.add(wb());let n=Ab();t.add(n);let s=Pb(e);s.position.set(-24,jn+.1,-96),s.scale.setScalar(.62),t.add(s);for(let[l,h,u]of[[-45,-70,1.6],[70,-80,2],[-80,-40,1.2],[8,-95,1.4],[40,-60,1]]){let d=xd(e,0,0,8,8,3,.2);d.position.set(l,jn,h),d.scale.setScalar(u),d.castShadow=!1,t.add(d);let c=wm(e,5,.2);c.position.set(l+2,jn+.6,h),c.scale.setScalar(u),t.add(c)}for(let[l,h,u,d]of[[-60,38,-150,4],[40,48,-170,5],[110,30,-130,3.5],[-120,26,-120,3]]){let c=Lb(e,d);c.position.set(l,h,u),t.add(c)}i.add(t),i.background=null,i.fog=new fo(md.color,md.near,md.far);let r=new Ho("#ffe9cf","#3a7fa0",.9),o=new Zi("#ffd7a0",3.2);o.castShadow=!0,o.shadow.mapSize.set(2048,2048),o.shadow.bias=-4e-4,o.shadow.normalBias=.03,Object.assign(o.shadow.camera,{left:-20,right:20,top:16,bottom:-16,near:1,far:90});let a=new Zi("#8ec8ff",1.1);return a.position.set(26,10,-18),i.add(r,o,o.target,a),{ocean:n,sun:o,setIsles:n.userData.setIsles,follow(l,h){o.target.position.set(l,0,h),o.position.set(l-16,26,h+18)},update(l){n.material.uniforms.t.value=l,s.userData.pivot.rotation.y=l*.35}}}var Db=["#c78a4e","#b87a42","#d49a5a"];function Rm(i,e=[]){if(i.kind==="float")return Ub(i);if(i.kind==="bump")return Fb(i);if(i.kind==="cog")return Ob(i);if(i.dark)return zb(i);let t=kc(gd(i.id)),n=new Fe,s=i.y+i.h/2,r=i.y<1.2;if(i.kind==="light"){let a=Math.max(3,Math.floor(i.w/.8)),l=new st({color:"#ffe7a0",emissive:"#ffb84a",emissiveIntensity:.4,transparent:!0,opacity:.85,roughness:.2});for(let h=0;h<a;h++){let u=new O(new gt(i.w/a-.1,.14,i.d-.6),l);u.position.set(i.x-i.w/2+(h+.5)*i.w/a,s-.07,i.z),u.userData.y0=s-.07,n.add(u)}return n.userData.planks=n.children.slice(),n}r?n.add(xd(t,i.x,i.z,i.w,i.d,2.4,Math.min(s-.75,jn+.15),s-.3)):n.add(Cb(t,i,e));let o=new O(new gt(i.w+.5,.35,i.d+.5),pt("#7cc865"));if(o.position.set(i.x,s-.25,i.z),n.add(o),r){let a=new O(new gt(i.w+.2,Math.max(.1,s-.4-jn),i.d+.2),Xe("#9a8476",.9));a.position.set(i.x,(s-.4+jn)/2,i.z),n.add(a)}if(i.kind==="wood"){let a=Math.max(2,Math.floor(i.w/.62));for(let h=0;h<a;h++){let u=new O(new gt(i.w/a-.06,.16,i.d-.3),Xe(Db[h%3],.7));u.position.set(i.x-i.w/2+(h+.5)*(i.w/a),s-.08+(t()-.5)*.02,i.z),n.add(u)}for(let h of[-1,1]){let u=new O(new gt(i.w,.22,.26),Xe("#8a5a33"));u.position.set(i.x,s-.1,i.z+h*(i.d/2-.1)),n.add(u)}let l=Math.floor(i.w/2.4);for(let h=0;h<=l;h++){let u=i.x-i.w/2+.2+h*(i.w-.4)/Math.max(1,l),d=new O(new Ke(.13,.16,.8,8),Xe("#7a4c2b",.85));d.position.set(u,s+.1,i.z-i.d/2-.22),n.add(d)}}else if(i.kind==="metal"){let a=new O(new gt(i.w-.1,.2,i.d-.1),Xe("#c99438",.45,{metalness:.3}));a.position.set(i.x,s-.1,i.z),n.add(a);for(let[l,h]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let u=new O(new ct(.14,8,6),Xe("#7a5a2a",.5,{metalness:.3}));u.position.set(i.x+l*(i.w/2-.35),s,i.z+h*(i.d/2-.35)),n.add(u)}}else{let a=Math.max(1,Math.round(i.w/1.6)),l=Math.max(1,Math.round(i.d/1.6));for(let h=0;h<a;h++)for(let u=0;u<l;u++){let d=new O(new gt(i.w/a-.08,.18,i.d/l-.08),Xe(t()<.5?"#cbbca8":"#bfae98",.85));d.position.set(i.x-i.w/2+(h+.5)*i.w/a,s-.09+t()*.02,i.z-i.d/2+(u+.5)*i.d/l),n.add(d)}}for(let a=0;a<Math.min(40,i.w*2);a++){let l=t()<.5?-1:1,h=t()<.5,u=h?i.x+(t()-.5)*i.w:i.x+l*(i.w/2+.1),d=h?i.z+l*(i.d/2+.12):i.z+(t()-.5)*i.d,c=new O(new cn(.12,.45,5),pt(t()<.5?"#6cbf55":"#8fd66e"));if(c.position.set(u,s+.05,d),c.rotation.z=(t()-.5)*.6,n.add(c),t()<.3){let f=new O(new ct(.09,6,4),pt(["#ff8fb1","#fff27a","#ffffff"][a%3]));f.position.set(u+.1,s+.2,d),n.add(f)}}if(r&&i.w>=6&&i.d>=6){let a=i.z-i.d/2-.85,l=u=>!e.some(d=>d!==i&&Math.abs(d.x-u)<d.w/2+.9&&Math.abs(d.z-a)<d.d/2+.9),h=[[i.x-i.w/2+.8,"palm"],[i.x+i.w/2-.8,"lantern"]];for(let[u,d]of h){if(!l(u))continue;let c=new O(new Ke(.75,1,s-jn+.1,8),Xe("#8f7464",.9,{flatShading:!0}));c.position.set(u,(s+jn)/2-.1,a),n.add(c);let f=new O(new Ke(.8,.8,.25,8),pt("#7cc865"));f.position.set(u,s-.1,a),n.add(f);let p=d==="palm"?wm(t,2.8+t()*1,(t()-.5)*.6):Ib(!0);p.position.set(u,s,a),n.add(p)}}return Gt(n)}function Cm(i){let e=new Fe;e.position.set(i.x,i.y,i.z);let t=new O(new Ke(i.r,i.r,.35,24),Xe("#e0aa48",.45,{metalness:.3}));e.add(t);let n=12;for(let o=0;o<n;o++){let a=new O(new gt(.4,.33,.45),Xe("#c99438",.45,{metalness:.3})),l=o/n*Math.PI*2;a.position.set(Math.cos(l)*(i.r+.15),0,Math.sin(l)*(i.r+.15)),a.rotation.y=-l,e.add(a)}let s=new O(new Ke(.5,.5,.45,12),Xe("#7a4c2b"));e.add(s);let r=new O(new Ke(.25,.25,Math.max(.2,i.y-jn+.5),8),Xe("#6b5a4a"));return r.position.y=-(i.y-jn)/2,e.add(r),Gt(e)}function Ur(i,e,t,n=1){let s=new Fe,r=new O(new ct(.11*n,12,10),new Qe({color:"#ffffff"}));r.scale.set(.85,1.15,.6),s.add(r);let o=new O(new ct(.075*n,10,8),new Qe({color:"#1d1530"}));o.position.set(0,-.01,.045*n),o.scale.set(.8,1.1,.5),s.add(o);let a=new O(new ct(.025*n,6,4),new Qe({color:"#ffffff"}));return a.position.set(.025*n,.04*n,.08*n),s.add(a),s.position.set(i,e,t),s}function Im(i,e,t,n){let s=new Qe({color:n});for(let r of[-1,1]){let o=new O(new li(.06,12),s);o.position.set(r*.25,e,t),o.rotation.y=r*.5,i.add(o)}}function Pm(){let i=new Fe,e=new Fe;i.add(e);let t=dn(new O(new ct(.42,20,16),pt("#ffb83a")));t.scale.set(1,1.05,.95),t.position.y=.55,e.add(t);let n=new O(new ct(.3,16,12),pt("#fff0c8"));n.scale.set(1,1,.5),n.position.set(0,.48,.24),e.add(n);let s=dn(new O(new ct(.44,24,18),pt("#ffe7b0")));s.position.y=1.22,e.add(s),s.add(Ur(-.15,.04,.37),Ur(.15,.04,.37)),Im(s,-.1,.37,"#ff9a7a");let r=new Fe;r.position.y=1.62,e.add(r);let o=kn("#ffcf3a",1.6);for(let d=0;d<7;d++){let c=new O(new cn(.075,.32,6),o),f=(d-3)*.33;c.position.set(Math.sin(f)*.3,Math.cos(f)*.1+.08-.1,-.05),c.rotation.z=-f,r.add(c)}let a=dn(new O(new Ot(.33,.08,8,20),pt("#e8442f")));a.rotation.x=Math.PI/2,a.position.y=.86,e.add(a);let l=new O(new gt(.16,.42,.06),pt("#e8442f"));l.position.set(.18,.68,-.34),l.rotation.set(.5,0,-.3),e.add(l);for(let d of[-1,1]){let c=dn(new O(new ys(.09,.28,4,8),pt("#ffb83a")));c.position.set(d*.44,.6,.05),c.rotation.z=d*.6,e.add(c)}let h=new O(new Ke(.035,.035,1.1,6),Xe("#6b4a2e"));h.position.set(.58,.75,.18),h.rotation.z=-.25,e.add(h);let u=new O(new qi(.17,1),kn("#fff0a0",2.5));u.position.set(.72,1.32,.18),e.add(u);for(let d of[-1,1]){let c=dn(new O(new ct(.15,10,8),pt("#8a4a24")));c.scale.set(1,.6,1.3),c.position.set(d*.18,.08,.05),e.add(c)}return i.userData={body:e,orb:u,crown:r,head:s,color:"#ffc94a"},Gt(i)}function Lm(){let i=new Fe,e=new Fe;i.add(e);let t=[];for(let u=0;u<=12;u++){let d=u/12;t.push(new de(.5*Math.pow(1-d,.55)*(1+.15*Math.sin(d*3))+.02,d*1.2))}let n=dn(new O(new Uo(t,24),pt("#2fb6d6")),.04);n.position.y=.05,e.add(n);let s=new O(new Ot(.5,.06,8,24),pt("#e6fbff"));s.rotation.x=Math.PI/2,s.position.y=.1,e.add(s);let r=dn(new O(new ct(.4,24,18),pt("#d8f6ff")));r.position.y=1.18,e.add(r),r.add(Ur(-.14,.02,.34),Ur(.14,.02,.34)),Im(r,-.11,.33,"#ff9fb4");let o=dn(new O(new ct(.47,24,16,0,Math.PI*2,0,Math.PI*.62),pt("#1f93c0")),.04);o.position.y=1.2,o.rotation.x=-.35,e.add(o);let a=dn(new O(new Ot(.18,.07,8,16,Math.PI*1.5),pt("#e6fbff")));a.position.set(0,1.72,-.12),a.rotation.set(0,Math.PI/2,.6),e.add(a);for(let u of[-1,1]){let d=dn(new O(new ys(.085,.26,4,8),pt("#2fb6d6")));d.position.set(u*.42,.62,.08),d.rotation.z=u*.7,e.add(d)}let l=new O(new Ke(.08,.2,.26,14),new st({color:"#ffd25a",roughness:.35,metalness:.3,emissive:"#5fe6ff",emissiveIntensity:.4}));l.position.set(-.64,.48,.22),e.add(l);let h=new O(new cn(.1,.22,8),pt("#ff9fb4"));return h.position.set(.2,1.45,.3),h.rotation.z=-.6,e.add(h),i.userData={body:e,bell:l,head:r,color:"#5fe6ff"},Gt(i)}function Dm(i){let e=new Fe,t=new Fe;t.rotation.y=Math.PI/2,e.add(t);let n=i.shield==="tide"?"#2fb6d6":"#f0a030",s=dn(new O(new ct(.55,16,10,0,Math.PI*2,0,Math.PI/2),pt(n)));s.scale.y=.8,s.position.y=.35,t.add(s);let r=new O(new Ke(.5,.45,.2,16),pt("#e8603a"));r.position.y=.3,t.add(r);let o=new O(new Ot(.16,.04,6,12),Xe("#e2b04a",.4,{metalness:.3}));o.position.set(0,.85,-.1),t.add(o);for(let a of[-1,1]){let l=dn(new O(new ct(.2,10,8),pt("#ff7a4a")));l.scale.set(1,.7,1.3),l.position.set(a*.6,.35,.35),t.add(l)}t.add(Ur(-.16,.6,.38,1.1),Ur(.16,.6,.38,1.1));for(let a=0;a<6;a++){let l=new O(new Ke(.03,.03,.45,4),Xe("#5a3a3a")),h=a<3?-1:1;l.position.set(h*.45,.15,-.2+a%3*.2),l.rotation.z=h*.9,t.add(l)}return e.scale.setScalar(1.15),e.userData.spinPart=o,Gt(e)}function Nm(i){let e=new O(new Cn(.55,.72,32),new Qe({color:i,transparent:!0,opacity:.75,depthWrite:!1}));return e.rotation.x=-Math.PI/2,e}var Nb={uniforms:{tDiffuse:{value:null}},vertexShader:`varying vec2 vUv;
void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`uniform sampler2D tDiffuse; varying vec2 vUv;
void main(){ vec4 c = texture2D(tDiffuse,vUv);
  float v = smoothstep(1.05, .35, length(vUv-.5)*1.25); c.rgb *= mix(.74,1.,v);
  c.rgb *= vec3(1.025,1.0,.975); gl_FragColor = c; }`};function Um(i,e,t,{quality:n}={}){i.toneMapping=Ts,i.toneMappingExposure=1.05,i.shadowMap.enabled=!0,i.shadowMap.type=Ss;let s=new Fc(i);s.addPass(new Oc(e,t));let r=new Dr(new de(640,360),.4,.45,1);s.addPass(r),s.addPass(new Bc),s.addPass(new Lr(Nb));let o=n==="low"?0:n==="med"?1:2,a=!!n,l=0,h=0,u=0,d=()=>{i.shadowMap.enabled=o>=1,e.traverse(c=>{c.material&&c.isMesh&&(c.material.needsUpdate=!0)})};return o<2&&d(),{get level(){return o},setSize(c,f){s.setSize(c,f),r.resolution.set(Math.max(1,c/2),Math.max(1,f/2))},render(c,f){!a&&o>0&&(u||(u=f),l++,c>1/45&&h++,f-u>3e3&&(l>30&&h/l>.5&&(o--,d()),l=0,h=0,u=f)),o>=2?s.render(c):i.render(e,t)}}}function zm(){let i=new Fe,e="#55638a",t="#e2b04a",n=dn(new O(new Ke(1.25,1.45,.7,20),pt("#3e4868")),.06);n.position.y=.35,i.add(n);let s=dn(new O(new ct(1.15,24,18),pt(e)),.06);s.scale.set(1,.95,.9),s.position.y=1.35,i.add(s);let r=new O(new Ot(1.08,.12,8,28),pt(t));r.rotation.x=Math.PI/2,r.position.y=1.1,i.add(r);let o=new O(new ct(.62,18,14),pt("#2a2f48"));o.scale.set(1.2,.7,.5),o.position.set(0,1.55,.78),i.add(o);let a=kn("#ff4da6",3);for(let d of[-1,1]){let c=new O(new ct(.14,12,8),a);c.scale.set(1.3,.7,.6),c.position.set(d*.28,1.6,1.02),i.add(c)}for(let d of[-1,1]){let c=dn(new O(new ys(.28,.8,6,10),pt(e)),.05);c.position.set(d*1.35,1.15,.15),c.rotation.z=d*.5,i.add(c);let f=dn(new O(new ct(.36,12,10),pt(t)),.05);f.position.set(d*1.7,.6,.35),i.add(f);let p=new O(new Ke(.05,.05,1.2,6),Xe("#c9c2b0",.5));p.position.set(d*.75,2.5,-.2),p.rotation.z=-d*.35,i.add(p);let x=new O(new ct(.11,8,6),kn("#a8f6ff",3));x.position.set(d*.97,3.05,-.2),i.add(x)}let l=new O(new Ot(.85,.16,6,14),pt(t));l.position.set(0,1.5,-1.05),i.add(l);let h=new O(new ct(.42,18,14),kn("#ff4da6",3.5));h.position.set(0,2.25,0),i.add(h);let u=pt("#c8cfe6");for(let d=0;d<6;d++){let c=d/6*Math.PI*2,f=new O(new ct(.38+d%2*.12,10,8),u);f.position.set(Math.cos(c)*.75,2.55+d%2*.12,Math.sin(c)*.6),i.add(f)}return i.userData={gear:l,core:h},Gt(i)}function Fm(i,e=0){let t=kc(gd("wall")),n=new Fe,s=i.xMax-i.xMin+1.2,r=i.yMax+.6,o=r-(e-.1),a=(i.xMin+i.xMax)/2,l=r-o/2,h=i.z-.35,u=Math.max(2,Math.round(o/.7)),d=1.2;for(let c=0;c<u;c++){let f=c%2?d/2:0;for(let p=-s/2-f;p<s/2;p+=d){let x=Math.max(-s/2,p),m=Math.min(s/2,p+d);if(m-x<.2)continue;let g=new O(new gt(m-x-.06,o/u-.06,.45),Xe(["#b5a593","#a8988a","#c2b3a0"][Math.floor(t()*3)],.9));g.position.set(a+(x+m)/2,l-o/2+(c+.5)*o/u,h),n.add(g)}}for(let c=0;c<5;c++){let f=new O(new ct(.25,6,4),pt("#5cb85a"));f.scale.set(1.4,.6,.6),f.position.set(a+(t()-.5)*s,l+o/2-t()*.6,h+.2),n.add(f)}return Gt(n)}var mi=2.6;function Om(i,e){let t=new Fe;t.position.set(i.x,e,i.z);let n=i.d>=i.w?"z":"x",s=Math.max(i.w,i.d),r=Math.min(i.w,i.d),o=(u,d,c,f,p=0,x=0,m=0)=>{let g=new O(n==="z"?new gt(u,d,c):new gt(c,d,u),f);return g.position.set(n==="z"?p:m,x,n==="z"?m:p),t.add(g),g},a=(u,d,c=.18)=>{for(let f of[-1,1]){let p=new O(new Ke(c,c*1.15,u,8),d);p.position.set(n==="z"?0:f*s/2,u/2,n==="z"?f*s/2:0),t.add(p)}};if(t.userData.kind=i.kind,i.kind==="rail"){let u=Xe("#8a5a33"),d=Math.max(2,Math.round(s/1.6));for(let c=0;c<=d;c++){let f=new O(new Ke(.1,.12,1.1,6),u),p=-s/2+c*s/d;f.position.set(n==="z"?0:p,.55,n==="z"?p:0),t.add(f)}return o(.12,.12,s,u,0,1.05),o(.1,.1,s,u,0,.6),Gt(t)}if(i.kind==="gate"){a(mi-.2,Xe("#b7aa9a",.85),.28);for(let f of[-1,1]){let p=new O(new ct(.3,10,8),Xe("#d9a441",.45,{metalness:.3}));p.position.set(n==="z"?0:f*s/2,mi-.05,n==="z"?f*s/2:0),t.add(p)}let u=new Fe;t.add(u);let d=Xe("#d9a441",.45,{metalness:.3}),c=Math.max(3,Math.round(s/.55));for(let f=1;f<c;f++){let p=new O(new Ke(.07,.07,mi,6),d),x=-s/2+f*s/c;p.position.set(n==="z"?0:x,mi/2,n==="z"?x:0),u.add(p)}for(let f of[.5,mi-.3]){let p=new O(n==="z"?new gt(.16,.16,s):new gt(s,.16,.16),d);p.position.y=f,u.add(p)}return t.userData.slide=u,Gt(t)}if(i.kind==="sunGate"||i.kind==="tideGate"){let u=i.kind==="sunGate"?"#ffc94a":"#5fe6ff";a(mi,pt(i.kind==="sunGate"?"#f0a030":"#2fb6d6"),.16);let d=o(.06,mi-.2,s-.3,new st({color:u,emissive:u,emissiveIntensity:.9,transparent:!0,opacity:.38,depthWrite:!1,side:qt}),0,mi/2),c=new O(i.kind==="sunGate"?new gn(.32):new Ot(.26,.08,8,16),kn(u,2.2));return c.position.set(0,mi+.35,0),t.add(c),t.userData.curtain=d,t.userData.sigil=c,t}if(i.kind==="clock"||i.kind==="maze"){let u=i.kind==="clock",d=u?3.4:1.5,c=u?Xe("#d9c7a3",.85):Xe("#c99438",.5,{metalness:.3}),f=i.hole?[i.hole[0]-i.z,i.hole[1]-i.z]:null,p=(m,g,E,S)=>{g-m<.02||o(r+(u?.2:.1),S-E,g-m,c,0,(E+S)/2,(m+g)/2)};f?(p(-s/2,f[0],0,d),p(f[1],s/2,0,d),p(f[0],f[1],.75,d)):p(-s/2,s/2,0,d);let x=Xe(u?"#8a5a33":"#7a4c2b");if(o(r+.3,.16,s,x,0,d+.08),f){let m=new O(new Ot(Math.max(.3,(f[1]-f[0])/2),.07,6,14,Math.PI),Xe("#7a4c2b"));if(n==="z"?(m.rotation.y=Math.PI/2,m.position.set(r/2+.12,.72-.35,(f[0]+f[1])/2)):m.position.set((f[0]+f[1])/2,.37,r/2+.12),t.add(m),i.jam){let g=new O(new Ke(.42,.42,.22,10),Xe("#e0aa48",.45,{metalness:.3}));g.rotation.z=Math.PI/2,g.position.set(n==="z"?0:(f[0]+f[1])/2,.4,n==="z"?(f[0]+f[1])/2:0),t.add(g),t.userData.jamGear=g}}if(u){let m=new O(new li(1.1,32),Xe("#fff6e0",.6));m.rotation.y=Math.PI/2,m.position.set(-r/2-.12,2.15,1.7),t.add(m);let g=new O(new Ot(1.1,.09,8,32),Xe("#d9a441",.45,{metalness:.3}));g.rotation.y=Math.PI/2,g.position.copy(m.position),t.add(g);let E=new O(new gt(.05,.85,.09),Xe("#2a2440"));E.position.set(m.position.x-.04,2.15,1.7),t.add(E),t.userData.hand=E}return Gt(t)}if(i.kind==="turn"){let u=new O(new Ke(.3,.35,1.7,10),Xe("#7a4c2b"));u.position.y=.85,t.add(u);let d=new Fe;t.add(d);let c=new O(new gt(.35,1.1,s),Xe("#c99438",.5,{metalness:.3}));c.position.y=.75,d.add(c);for(let f of[-1,1]){let p=new O(new ct(.22,10,8),pt("#5fe6ff"));p.position.set(0,.75,f*s/2),d.add(p)}return t.userData.bar=d,Gt(t)}if(i.kind==="rock"){let u=kc(gd(i.id||"rock")),d=Xe("#8d8478",.95),c=Xe("#6c645b",.95),f=4;for(let x=0;x<f;x++){let m=.75-x*.12,g=new O(new _s(m,0),x%2?c:d);g.position.set((u()-.5)*.3,.55+x*.75,(u()-.5)*.6),g.scale.set(1.1,.9,1.5-x*.12),g.rotation.set(u()*3,u()*3,u()*3),t.add(g)}let p=new O(new gn(.18,0),kn("#ffd452",1.6));return p.position.set(-.6,1.4,.5),t.add(p),Gt(t)}if(i.kind==="ice"){let u=new st({color:"#c8f6ff",emissive:"#3ac8ff",emissiveIntensity:.3,transparent:!0,opacity:.85,roughness:.1,flatShading:!0}),d=Math.max(2,Math.round(s/1.1));for(let c=0;c<d;c++){let f=new O(new qi(.75,0),u),p=-s/2+(c+.5)*s/d;f.scale.set(.7,1.7+c%2*.35,.9),f.position.set(n==="z"?0:p,1.1,n==="z"?p:0),f.rotation.y=c,t.add(f)}return t}a(mi,Xe("#4a4060",.8),.2);let l=new st({color:"#2b2340",emissive:"#4a2c9a",emissiveIntensity:.25,transparent:!0,opacity:.8,roughness:1,depthWrite:!1}),h=[];for(let u=0;u<9;u++){let d=new O(new ct(.42+u%3*.1,10,8),l),c=-s/2+.4+u*.37%1*(s-.8);d.position.set(n==="z"?0:c,.4+u%4*.6,n==="z"?c:0),t.add(d),h.push(d)}for(let u of[-.25,.25]){let d=new O(new ct(.08,8,6),kn("#c8a0ff",3));d.position.set(n==="z"?.5:u,1.6,n==="z"?u:.5),t.add(d)}return t.userData.puffs=h,t}function Ub(i){let e=new Fe,t=i.y+i.h/2,n=new O(new gt(i.w,.9,i.d),Xe("#c48a4b"));n.position.set(i.x,t-.45,i.z),e.add(n);for(let r of[t-.14,t-.8]){let o=new O(new gt(i.w+.04,.1,i.d+.04),Xe("#7a4c2b"));o.position.set(i.x,r,i.z),e.add(o)}for(let r of[-1,1]){let o=new O(new gt(.12,.85,i.d+.04),Xe("#8a5a33"));o.position.set(i.x+r*(i.w/2-.06),t-.45,i.z),e.add(o)}let s=new O(new Ot(.28,.09,8,16),pt("#e0504a"));return s.position.set(i.x,t-.45,i.z+i.d/2+.05),e.add(s),Gt(e)}function zb(i){let e=new Fe,t=new st({color:"#cfc6ff",emissive:"#7a5cff",emissiveIntensity:.25,transparent:!0,opacity:.25,roughness:.6,depthWrite:!1}),n=new O(new gt(i.w,i.h,i.d),t);n.position.set(i.x,i.y,i.z),e.add(n);let s=new O(new Cn(.3,.42,6),new Qe({color:"#ffd452",transparent:!0,opacity:.4,depthWrite:!1}));return s.rotation.x=-Math.PI/2,s.position.set(i.x,i.y+i.h/2+.02,i.z),e.add(s),e.userData={mat:t,rune:s,slab:n},e}function Bm(i,e){let t=new Fe;t.position.set(i.x,e,i.z);let n=new O(new Ke(.55,.65,.3,12),Xe("#b7aa9a",.85));n.position.y=.15,t.add(n);let s=new O(new Ke(.35,.35,1.1,12),Xe("#d9a441",.45,{metalness:.3}));s.position.y=.85,t.add(s);let r=new O(new Ot(.36,.06,6,14),Xe("#e0504a",.6));r.position.set(0,1.55,0),r.rotation.x=Math.PI/2,t.add(r);let o=new O(new Ke(.08,.1,.7,8),Xe("#c99438",.45));o.position.set(.45,1.05,0),o.rotation.z=Math.PI/2,t.add(o);let a=new O(new ct(.16,12,8),kn("#5fe6ff",1));return a.position.y=1.55,t.add(a),t.userData={wheel:r,gem:a},Gt(t)}function km(i,e){let t=new Fe;t.position.set(i.x,e,i.z);let n=Xe("#7a4c2b");for(let a of[-1,1]){let l=new O(new Ke(.08,.1,1.9,6),n);l.position.set(a*.55,.95,0),t.add(l)}let s=new O(new gt(1.3,.12,.14),n);s.position.y=1.9,t.add(s);let r=new Fe;r.position.y=1.85,t.add(r);let o=new O(new Ke(.18,.42,.6,16,1,!0),new st({color:"#e2b04a",roughness:.35,metalness:.3,emissive:"#ffb000",emissiveIntensity:0,side:qt}));return o.position.y=-.32,r.add(o),t.userData={pivot:r,bell:o},Gt(t)}var yd=i=>i===0?Math.PI/4:-Math.PI/4;function Hm(i,e,t){let n=new Fe;n.position.set(i.x,t,i.z);let s=new O(new Ke(.55,.65,.3,14),Xe("#d9a441",.45,{metalness:.3}));s.position.y=.15,n.add(s);let r=new Fe;r.position.y=.3,n.add(r);let o=new O(new gt(1.3,1.7,.14),Xe("#7a4c2b"));o.position.y=e-t-.3,r.add(o);let a=new O(new gt(1.1,1.5,.16),new st({color:"#e8f8ff",roughness:.05,metalness:.6,emissive:"#9fdcff",emissiveIntensity:.25}));return a.position.copy(o.position),r.add(a),r.rotation.y=yd(i.o),n.userData={turn:r},Gt(n)}function _d(i,e,t,n){let s=new Fe;s.position.set(i.x,t,i.z);let r=new O(new Ke(.4,.55,e-t-.4,10),Xe(n?"#6a6080":"#b7aa9a",.85));r.position.y=(e-t-.4)/2,s.add(r);let o=new O(new gn(.45,0),new st({color:n?"#c8a0ff":"#fff3b0",emissive:n?"#8a3cff":"#ffb000",emissiveIntensity:.6,roughness:.2}));return o.scale.y=1.4,o.position.y=e-t,s.add(o),s.userData={gem:o},Gt(s)}function Gm(i,e){let t=new Fe;t.position.set(i.padX,e+.04,i.padZ);let n=new O(new Ke(.85,.95,.12,24),Xe("#d9a441",.4,{metalness:.3}));t.add(n);let s=new O(new Cn(.35,.6,24),new Qe({color:"#ffd452",transparent:!0,opacity:.85}));s.rotation.x=-Math.PI/2,s.position.y=.07,t.add(s);for(let r=0;r<8;r++){let o=new O(new cn(.08,.3,4),pt("#ffcf3a")),a=r/8*Math.PI*2;o.position.set(Math.cos(a)*.75,.1,Math.sin(a)*.75),o.rotation.set(Math.PI/2,0,-a+Math.PI/2),t.add(o)}return t}function Vm(){let i=new Fe,e=new O(new Cn(.85,1,40),new Qe({color:"#ff4da6",transparent:!0,opacity:.85,depthWrite:!1,side:qt}));e.rotation.x=-Math.PI/2,i.add(e);let t=new O(new li(1,40),new Qe({color:"#ff4da6",transparent:!0,opacity:.25,depthWrite:!1}));t.rotation.x=-Math.PI/2,t.position.y=.01,i.add(t);let n=new O(new cn(.3,.6,4),kn("#ff4da6",2));return n.rotation.x=Math.PI,n.position.y=3.2,i.add(n),i.userData={ring:e,fill:t,arrow:n},i.visible=!1,i}function Fb(i){let e=new Fe,t=i.y+i.h/2,n=new ct(1,24,12,0,Math.PI*2,0,Math.PI/2),s=new O(n,new st({color:"#5fd6e8",emissive:"#1f8fb0",emissiveIntensity:.35,transparent:!0,opacity:.82,roughness:.15}));s.scale.set(i.w/2,1,i.d/2+.3),s.position.set(i.x,t-1,i.z),e.add(s);let r=new O(new Ke(1,1,.06,28),new st({color:"#bdf3fb",emissive:"#5fd6e8",emissiveIntensity:.15,transparent:!0,opacity:.75}));return r.scale.set(i.w/2*.72,1,i.d/2*.8),r.position.set(i.x,t+.01,i.z),e.add(r),e.userData={body:s,cap:r},e}function Wm(i=34){let e=new Fe,t=new xr;t.moveTo(-9,-2),t.bezierCurveTo(-5,-1,-4,3.5,-1.6,5.2),t.bezierCurveTo(-.4,6,1.4,5.6,1.8,4.4),t.bezierCurveTo(1.9,3.8,1.2,3.6,.7,3.9),t.bezierCurveTo(.2,3.2,.6,1.2,1.6,-2),t.lineTo(-9,-2);let n=new No(t,{depth:i,bevelEnabled:!1,curveSegments:18});n.translate(0,0,-i/2);let s=n.attributes.position,r=new Float32Array(s.count*3),o=new Ae("#0f5c86"),a=new Ae("#5fe6e0"),l=new Ae;for(let c=0;c<s.count;c++)l.copy(o).lerp(a,aa.clamp((s.getY(c)+2)/7,0,1)),r.set([l.r,l.g,l.b],c*3);n.setAttribute("color",new Ut(r,3));let h=new O(n,new st({vertexColors:!0,roughness:.25,emissive:"#0b4a66",emissiveIntensity:.25,transparent:!0,opacity:.93}));h.castShadow=!0,e.add(h);let u=new st({color:"#ffffff",emissive:"#cdf6ff",emissiveIntensity:.5,roughness:.6}),d=[];for(let c=0;c<28;c++){let f=-i/2+(c+.5)*i/28,p=new O(new qi(.55+c%3*.12,0),u);p.position.set(1.4,4.6,f),e.add(p),d.push(p);let x=new O(new qi(.7,0),u);x.position.set(1.8,-.5,f+.4),x.scale.y=.5,e.add(x),d.push(x)}return e.userData={foam:d},e}function Ob(i){let e=new Fe,t=i.y+i.h/2,n=Math.min(i.w,3)/2,s=new Fe;s.position.set(i.x,t-.18,i.z),e.add(s);let r=new O(new Ke(n,n,.36,24),Xe("#e0aa48",.45,{metalness:.3}));s.add(r);for(let a=0;a<10;a++){let l=new O(new gt(.38,.34,.42),Xe("#c99438",.45,{metalness:.3})),h=a/10*Math.PI*2;l.position.set(Math.cos(h)*(n+.14),0,Math.sin(h)*(n+.14)),l.rotation.y=-h,s.add(l)}let o=new O(new Ke(.35,.35,.42,10),Xe("#7a4c2b"));return s.add(o),e.userData={spin:s,top:t},Gt(e)}function Xm(i){let e=new Fe;e.position.set(i.x,i.y,i.z);let t=Xe("#d9a441",.4,{metalness:.3}),n=new O(new Ke(.5,.6,.3,12),Xe("#7a4c2b"));n.position.y=.15,e.add(n);let s=new Fe;s.position.y=1.2,e.add(s);let r=new O(new Ke(.1,.1,1.2,8),t);r.position.y=-.4,s.add(r);for(let o of[-1,1]){let a=new O(new Ot(.42,.11,8,18),t);a.position.set(o*.5,.35,0),s.add(a)}return e.userData={turn:s},Gt(e)}function qm(i){let e=new Fe;e.position.set(i.x,i.y,i.z);let t=new O(new Ke(i.r+.12,i.r+.2,.12,24),Xe("#7a4c2b"));t.position.y=.04,e.add(t);let n=new O(new Ke(i.r,i.r,.14,24),Xe("#d9a441",.4,{metalness:.3}));n.position.y=.12,e.add(n);let s=new O(new Cn(i.r*.55,i.r*.75,24),new Qe({color:"#ffd452",transparent:!0,opacity:.5}));return s.rotation.x=-Math.PI/2,s.position.y=.2,e.add(s),e.userData={top:n,ring:s},Gt(e)}var xt=i=>document.getElementById(i),$c=new URLSearchParams(location.search),Xr=$c.get("mode")==="tv";document.body.className=Xr?"tv":"solo";var f0="coastal",Ym=Number($c.get("ch")),qc=[1,2,3].includes(Ym)?Ym:1,Zm=(window.__COOP_REF__||"").trim(),p0=/^[0-9a-f]{7,40}$/.test(Zm)?`?ref=${Zm}`:"",Bb=i=>`/game-assets/public/coop-assets/${i}${p0}`,kb=i=>`/game-assets/public/coop-audio/${i}.mp3${p0}`,At=Sm({voiceUrl:kb}),xa=-1;function Bd(){if(At.unlock()){let i=xt("sound");i&&(i.textContent="\u{1F50A}",i.setAttribute("aria-pressed","true")),At.preloadChapter((ge==null?void 0:ge.chapter)||1),ge!=null&&ge.voiceId&&xa!==ge.event&&(xa=ge.event,At.speak(ge.voiceId,ge.speaker))}}window.CPCoopSound=Bd;xt("sound")&&(xt("sound").onclick=()=>{At.isEnabled()?(At.setEnabled(!1),xt("sound").textContent="\u{1F507}",xt("sound").setAttribute("aria-pressed","false")):Bd()});var Jt=new po,Ls=new Kt(40,16/9,.3,400),Hr=new Rc({antialias:!0,powerPreference:"high-performance"});xt("world").appendChild(Hr.domElement);var Pd=Am(Jt),Ld=Um(Hr,Jt,Ls,{quality:$c.get("quality")||""}),St={stone:new st({color:"#b7aa9a",roughness:.85}),ruler:new st({color:"#f2c144",roughness:.38}),metal:new st({color:"#8a9ab0",roughness:.5,metalness:.3}),brass:new st({color:"#e6b842",roughness:.4,metalness:.3}),brassOn:new st({color:"#6effb0",emissive:"#22aa66",emissiveIntensity:.9}),spring:new st({color:"#5ce8ff",emissive:"#1e90b8",emissiveIntensity:.65,roughness:.25}),glass:new st({color:"#c8f6ff",emissive:"#3ac8ff",emissiveIntensity:.35,transparent:!0,opacity:.82,roughness:.1,flatShading:!0}),fuse:new st({color:"#ffd94a",emissive:"#ff9d00",emissiveIntensity:1.2}),crystalOff:new st({color:"#ffd452",emissive:"#e69500",emissiveIntensity:.9,roughness:.2}),crystalOn:new st({color:"#fff3b0",emissive:"#ffc23a",emissiveIntensity:3.2,roughness:.2}),mote:new st({color:"#fff08a",emissive:"#ffbb22",emissiveIntensity:2.2,roughness:.15}),peg:new st({color:"#46586e",roughness:.75}),socket:new Qe({color:"#ffd452",transparent:!0,opacity:.88}),goalLock:new st({color:"#b39a7a",roughness:.6}),goalOpen:new st({color:"#b8fff0",emissive:"#2fe0b0",emissiveIntensity:3}),latch:new st({color:"#e08e36",emissive:"#7a4200",emissiveIntensity:.32,roughness:.4}),latchPin:new st({color:"#68e8ff",emissive:"#1a9ab8",emissiveIntensity:.95}),latchDone:new st({color:"#52e088",emissive:"#18964c",emissiveIntensity:.9}),suction:new Qe({color:"#5ce8ff",transparent:!0,opacity:.24,side:qt,depthWrite:!1}),shadow:new Qe({color:"#060c14",transparent:!0,opacity:.36,depthWrite:!1})},Hb=new li(.48,16);function Dd(i=1){let e=new O(Hb,St.shadow);return e.rotation.x=-Math.PI/2,e.scale.setScalar(i),Jt.add(e),e}var Gb=[Dd(1),Dd(1)],Nd=Dd(3.1);Nd.visible=!1;var Vb=new Pc,Us=[new Fe,new Fe],ya=[new Fe,new Fe],kd=[Pm(),Lm()];kd.forEach((i,e)=>{i.scale.setScalar(1.3),ya[e].add(i)});var vd=kd.map(i=>{let e=Nm(i.userData.color);return Jt.add(e),e});Us[0].add(ya[0]);Us[1].add(ya[1]);Jt.add(Us[0],Us[1]);var Hc=[0,1].map(i=>{let e=new O(new ct(1.15,32,20),new Dt({transparent:!0,depthWrite:!1,blending:On,uniforms:{uA:{value:1}},vertexShader:"varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }",fragmentShader:"uniform float uA; varying vec3 vN; varying vec3 vV; void main(){ float f = pow(1.0 - abs(dot(vN, vV)), 2.2); vec3 c = mix(vec3(0.35,0.9,1.0), vec3(1.0,0.85,1.0), smoothstep(0.6,1.0,f)); gl_FragColor = vec4(c * (0.08 + f * 1.4) * uA, 1.0); }"}));return e.position.y=.95,e.visible=!1,Us[i].add(e),e}),Gc=[0,1].map(i=>{let e=new Fe;e.position.y=2.55;for(let t=0;t<3;t++){let n=new O(new gn(.24,0),new Qe({color:new Ae("#ffe875").multiplyScalar(2.2),toneMapped:!1}));n.scale.set(1,1,.45);let s=t/3*Math.PI*2;n.position.set(Math.cos(s)*.62,0,Math.sin(s)*.62),e.add(n)}return e.visible=!1,Us[i].add(e),e}),Wb=(()=>{let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,214,120,0.75)"),t.addColorStop(.6,"rgba(255,170,60,0.35)"),t.addColorStop(.93,"rgba(255,150,40,0.18)"),t.addColorStop(1,"rgba(255,150,40,0)"),e.fillStyle=t,e.fillRect(0,0,128,128);let n=new pr(i);return n.colorSpace=Ht,n})(),Ds=new O(new li(1,48),new Qe({map:Wb,transparent:!0,opacity:.8,blending:On,depthWrite:!1}));Ds.rotation.x=-Math.PI/2;Ds.visible=!1;Jt.add(Ds);var Hd=new O(new Cn(.975,1,64),new Qe({color:"#ffc860",transparent:!0,opacity:.35,blending:On,depthWrite:!1}));Hd.rotation.x=-Math.PI/2;Ds.add(Hd);Hd.position.z=.001;var Yc=Vm();Jt.add(Yc);var Ps=Wm();Ps.visible=!1;Jt.add(Ps);var Km=0,Vc=0,Jm=!1,Md=[1,1],Wc="diorama",$m="diorama",jm=-1e9,bd=0,Qm=new D,Ed=new D,e0=new D,Sd=new D,Ns=new Fe,m0=new Fe,Kc=zm();Kc.scale.setScalar(.95);m0.add(Kc);Ns.add(m0);var _a=new O(new cn(2.2,7.2,16,1,!0),St.suction);_a.rotation.x=-Math.PI/2;_a.position.set(0,.9,5.2);Ns.add(_a);Ns.visible=!1;Jt.add(Ns);var Ud=[0,1].map(()=>{let i=new Fe;return i.add(new O(new gn(.34),St.crystalOff)),i.visible=!1,Jt.add(i),i}),Xb=new Ke(.09,.14,1,8),qb=new Ke(.3,.36,1,12,1,!0),t0=Array.from({length:8},()=>{let i=new O(Xb,new Qe({color:new Ae("#fff6c8").multiplyScalar(3),transparent:!0,opacity:.95,toneMapped:!1})),e=new O(qb,new Qe({color:"#ffb02e",transparent:!0,opacity:.4,blending:On,depthWrite:!1}));return i.add(e),i.visible=!1,Jt.add(i),i}),ts=new O(new Ke(.045,.045,1,6),new Qe({color:"#68ffcf",transparent:!0,opacity:.55}));ts.visible=!1;Jt.add(ts);var Yb=new Ot(1,.09,8,24),n0=Array.from({length:4},()=>{let i=new O(Yb,new Qe({color:new Ae("#9ff4ff").multiplyScalar(2),transparent:!0,opacity:.85,toneMapped:!1}));return i.rotation.x=Math.PI/2,i.visible=!1,Jt.add(i),i}),Zb=new ct(.24,8,6),i0=Array.from({length:12},()=>{let i=new O(Zb,new Qe({color:"#ffe875",transparent:!0,opacity:.65}));return i.visible=!1,Jt.add(i),i}),Kb=new Cn(.78,1,20),Jb=new Ke(.18,.28,11,8),s0=Array.from({length:4},()=>{let i=new Fe,e=new O(Kb,new Qe({color:"#ff4da6",transparent:!0,opacity:.78,side:qt}));e.rotation.x=-Math.PI/2,e.position.y=.08;let t=new O(Jb,new Qe({color:"#a8f6ff",transparent:!0,opacity:.92}));return t.position.y=5.5,t.visible=!1,i.add(e,t),i.userData={ring:e,bolt:t,wasStruck:!1},i.visible=!1,Jt.add(i),i}),$b=new gn(.09,0),Jc=7,jb=Array.from({length:Jc},(i,e)=>{let t=e/Jc*Math.PI*2;return new D(Math.cos(t),.6+e%3*.35,Math.sin(t)).normalize()}),r0=Array.from({length:12},()=>{let i=new Fe,e=new Qe({color:"#ffd36b",toneMapped:!1});for(let t=0;t<Jc;t++)i.add(new O($b,e));return i.userData.mat=e,i.visible=!1,Jt.add(i),i}),Qb=new Ae,eE=new ct(.16,8,6),tE=new Qe({color:"#f6e6d0",transparent:!0,opacity:.7,depthWrite:!1}),zd=Array.from({length:12},()=>{let i=new O(eE,tE.clone());return i.visible=!1,i.userData={life:0,vx:0,vz:0},Jt.add(i),i}),Td=0;function nE(i,e,t){for(let n=0;n<6;n++){let s=zd[Td];Td=(Td+1)%zd.length;let r=n/6*Math.PI*2;s.position.set(i,e+.1,t),s.userData.life=1,s.userData.vx=Math.cos(r)*1.6,s.userData.vz=Math.sin(r)*1.6,s.visible=!0}}var Mn=0,iE=new Ot(.45,.06,8,16),o0=Array.from({length:4},()=>{let i=new O(iE,new Qe({color:"#2cc4d6"}));return i.rotation.x=Math.PI/2,i.visible=!1,Jt.add(i),i}),sE={sun:"#ffd452",wave:"#5ce8ff",go:"#8affd8",shrink:"#ffd452",key:"#5ce8ff"},g0={};for(let i of["sun","wave","go","shrink","key"]){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d"),n=sE[i];if(t.translate(64,64),t.fillStyle="rgba(26,22,48,0.72)",t.beginPath(),t.arc(0,0,58,0,Math.PI*2),t.fill(),t.lineWidth=6,t.strokeStyle=n,t.stroke(),t.fillStyle=n,t.strokeStyle=n,t.lineCap="round",i==="sun"){t.beginPath(),t.arc(0,0,17,0,Math.PI*2),t.fill(),t.lineWidth=7;for(let r=0;r<8;r++){let o=r*Math.PI/4;t.beginPath(),t.moveTo(Math.cos(o)*27,Math.sin(o)*27),t.lineTo(Math.cos(o)*40,Math.sin(o)*40),t.stroke()}}else if(i==="wave"){t.beginPath(),t.moveTo(-13,8),t.quadraticCurveTo(-13,-16,0,-16),t.quadraticCurveTo(13,-16,13,8),t.lineTo(17,12),t.lineTo(-17,12),t.closePath(),t.fill(),t.beginPath(),t.arc(0,15,4,0,Math.PI*2),t.fill(),t.lineWidth=5;for(let r of[26,37])for(let o of[-1,1])t.beginPath(),t.arc(0,0,r,o<0?Math.PI*.75:-Math.PI*.25,o<0?Math.PI*1.25:Math.PI*.25),t.stroke()}else if(i==="shrink")t.beginPath(),t.arc(-16,6,15,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(22,14,7,0,Math.PI*2),t.fill(),t.lineWidth=5,t.beginPath(),t.moveTo(-2,-18),t.quadraticCurveTo(14,-24,20,-6),t.stroke(),t.beginPath(),t.moveTo(20,-6),t.lineTo(12,-10),t.moveTo(20,-6),t.lineTo(23,-15),t.stroke();else if(i==="key"){t.lineWidth=7;for(let r of[-14,14])t.beginPath(),t.arc(r,-14,11,0,Math.PI*2),t.stroke();t.fillRect(-4,-8,8,38),t.fillRect(4,18,10,6),t.fillRect(4,8,7,5)}else{t.lineWidth=9,t.lineJoin="round";for(let r of[-16,6])t.beginPath(),t.moveTo(-18,r),t.lineTo(0,r+16),t.lineTo(18,r),t.stroke()}let s=new pr(e);s.colorSpace=Ht,g0[i]=s}function Br(i,e=.8){let t=new xo(new cr({map:g0[i],transparent:!0,depthWrite:!1,toneMapped:!1}));return t.scale.setScalar(e),t.renderOrder=5,t}var rE={BEAM:["sun"],TOUCH:["sun"],WAVE:["wave"],GO:["go"],HOLD:["sun","wave"],SAVE:["sun","wave"]},kr={sun:Br("sun",1.1),wave:Br("wave",1.1),go:Br("go",1.1),shrink:Br("shrink",1.1),key:Br("key",1.1)},Vr=new Fe,x0=new Qe({color:"#ffd452",transparent:!0,opacity:.92}),va=new O(new cn(.32,.65,6),x0);va.rotation.x=Math.PI;va.position.y=1.6;var y0=new Qe({color:"#ffd452",transparent:!0,opacity:.58,side:qt}),jc=new O(new Cn(.55,.78,20),y0);jc.rotation.x=-Math.PI/2;jc.position.y=-.35;Vr.add(va,jc,kr.sun,kr.wave,kr.go,kr.shrink,kr.key);Vr.visible=!1;Jt.add(Vr);function oE(i,e){Vb.load(Bb(i),t=>e(t.scene),void 0,()=>{})}oE("prism-prop.glb",i=>{for(let e of Ud)e.clear(),e.add(i.clone())});var bt=new Fe;Jt.add(bt);var _0=-1,v0="",Ne={platforms:new Map,crystals:new Map,plates:new Map,seesaws:new Map,switches:new Map,latches:new Map,crates:new Map,gears:[],motes:[],enemies:[],sockets:[],goal:null,walls:[],pumps:[],bells:[],mirrors:[],lock:null,storm:null,glyphs:[],keys:[],pads:[]};function aE(i,e,t){_0=e,v0=t,Pd.setIsles(i.platforms),bt.traverse(o=>{o.isMesh&&o.geometry&&o.geometry.dispose()}),bt.clear();for(let o of[Ne.platforms,Ne.crystals,Ne.plates,Ne.seesaws,Ne.switches,Ne.latches,Ne.crates])o.clear();Ne.gears.length=0,Ne.motes.length=0,Ne.enemies.length=0,Ne.sockets.length=0,Ne.walls.length=0,Ne.pumps.length=0,Ne.bells.length=0,Ne.mirrors.length=0,Ne.lock=Ne.storm=null,Ne.glyphs.length=0,Ne.keys.length=0,Ne.pads.length=0;for(let o of i.platforms){let a=Rm(o,i.platforms);bt.add(a),Ne.platforms.set(o.id,a)}for(let o of i.gears||[]){let a=Cm(o);bt.add(a),Ne.gears.push(a)}for(let o of i.motes||[]){let a=new O(new gn(.28,0),St.mote);a.position.set(o.x,o.y,o.z),bt.add(a),Ne.motes.push(a)}for(let o of i.enemies||[]){let a=Dm(o);a.position.set(o.x,o.y,o.z);let l=new O(new Ot(.38,.045,6,14),new Qe({color:"#ffe875"}));l.rotation.x=Math.PI/2,l.position.y=1.25,l.visible=!1,a.add(l),a.userData.stunRing=l,bt.add(a),Ne.enemies.push(a)}for(let o of i.crystals||[]){let a=new Fe;a.position.set(o.x,o.y,o.z);let l=Gr(i,o.x,o.y,o.z)-.03,h=Math.max(.3,o.y-.5-l),u=new O(new Ke(.45,.6,h,10),St.stone);u.position.y=l+h/2-o.y;let d=new O(new Ot(.5,.06,6,20),St.brass);d.rotation.x=Math.PI/2,d.position.y=l+h-o.y,a.add(d);let c=new O(new gn(.54),St.crystalOff);a.add(u,c),a.userData.gem=c,bt.add(a),Ne.crystals.set(o.id,a)}for(let o of i.seesaws||[]){let a=new Fe;a.position.set(o.x,o.y,o.z);let l=new O(new cn(.45,.5,4),St.metal);l.position.y=-.1,a.add(l);let h=new O(new gt(o.w,.18,1.45),St.ruler);a.add(h),bt.add(a),Ne.seesaws.set(o.id,h)}for(let o of i.switches||[]){let a=new O(new Ke(.55,.65,.35,14),St.brass);a.position.set(o.x,o.y,o.z),bt.add(a),Ne.switches.set(o.id,a)}for(let o of i.latches||[]){let a=new O(new gt(.68,1.5,1.3),St.latch);a.position.set(o.x,o.y,o.z),bt.add(a),Ne.latches.set(o.id,a);let l=Gr(i,o.x,o.y,o.z)-.03,h=o.y+1.3-l;for(let u of[-1,1]){let d=new O(new gt(.5,h,.5),St.stone);d.position.set(o.x,l+h/2,o.z+u*1),bt.add(d);let c=new O(new ct(.3,10,8),St.brass);c.position.set(o.x,l+h+.15,o.z+u*1),bt.add(c)}}for(let o of i.springs||[]){let a=new O(new Ke(o.r*.85,o.r*.95,.3,14),St.spring);a.position.set(o.x,o.y,o.z),bt.add(a)}for(let o of i.crates||[]){let a=new Fe;if(a.position.set(o.x,o.y,o.z),o.id==="saltTut")for(let l of[-2.4,-.8,.8,2.4]){let h=new O(new Ke(.58,.72,2.1,7),St.glass);h.position.set(0,.25,l);let u=new O(new gn(.32),St.fuse);u.position.set(0,.25,l),a.add(h,u)}else{let l=new O(new Ke(.75,.85,1.35,8),St.glass),h=new O(new gn(.36),St.fuse);a.add(l,h)}bt.add(a),Ne.crates.set(o.id,a)}if(i.pegWall){let o=i.pegWall,a=o.xMax-o.xMin+1.2,l=o.yMax-o.yMin+1.2;bt.add(Fm(o,Gr(i,(o.xMin+o.xMax)/2,o.yMin,o.z+.5)-.03))}for(let o of i.pegSockets||[]){let a=new O(new Ot(.46,.07,8,18),St.socket);a.position.set(o.x,o.y,o.z+.12),bt.add(a),Ne.sockets.push(a)}let n=(o,a,l)=>Gr(i,o,a,l)-.03;for(let o of i.walls||[]){let a=Om(o,n(o.x,o.y+.3,o.z));bt.add(a),Ne.walls.push(a)}if(i.pool){let o=i.pool,a=new st({color:"#7a4c2b",roughness:.9}),l=Math.round(o.w/1.75);for(let h of[-1,1])for(let u=0;u<=l;u++){let d=new O(new Ke(.16,.2,1.6,7),a);d.position.set(o.x-o.w/2+u*o.w/l,-.5,o.z+h*(o.d/2+.15)),d.castShadow=!0,bt.add(d)}for(let h of[-1,1]){let u=new O(new Ke(.04,.04,o.w,5),new st({color:"#e8d3a0"}));u.rotation.z=Math.PI/2,u.position.set(o.x,.15,o.z+h*(o.d/2+.15)),bt.add(u)}}for(let o of i.pumps||[]){let a=Bm(o,n(o.x,o.y+.3,o.z));bt.add(a),Ne.pumps.push(a)}for(let o of i.bells||[]){let a=-2.5;for(let h of i.platforms){let u=h.y+h.h/2;u<=o.y+.35&&Math.abs(o.x-h.x)<=h.w/2&&Math.abs(o.z-h.z)<=h.d/2&&u>a&&(a=u)}let l=km(o,a);l.userData.pivot.position.y=Math.max(1.85,o.y-a+.3),bt.add(l),Ne.bells.push(l)}let s=i.mirrorRig;if(s){let o=n(s.padX,s.y,s.padZ);bt.add(Gm(s,o));for(let a of s.mirrors){let l=Hm(a,s.y,n(a.x,s.y,a.z));bt.add(l),Ne.mirrors.push(l)}Ne.lock=_d(s.lock,s.y,n(s.lock.x,s.y,s.lock.z),!1),bt.add(Ne.lock),Ne.storm=_d(s.storm,s.y,n(s.storm.x,s.y,s.storm.z),!0),bt.add(Ne.storm)}for(let o of i.keys||[]){let a=Xm(o);bt.add(a),Ne.keys.push(a)}for(let o of i.pads||[]){let a=qm(o);bt.add(a),Ne.pads.push(a)}let r=(o,a,l,h,u)=>{let d=Br(o,.62);d.position.set(a,l,h),d.userData.y0=l,d.userData.done=u,bt.add(d),Ne.glyphs.push(d)};if((i.walls||[]).forEach((o,a)=>{o.breakBy&&r(o.breakBy==="patch"?"wave":"sun",o.x,n(o.x,o.y+.3,o.z)+3,o.z,l=>l.walls[a].open)}),(i.pumps||[]).forEach(o=>r("wave",o.x,n(o.x,o.y+.3,o.z)+2.4,o.z,null)),(i.bells||[]).forEach((o,a)=>r("wave",o.x,o.y+1,o.z,l=>l.bells[a].rung)),s&&(s.mirrors.forEach(o=>r("wave",o.x,s.y+1.3,o.z,a=>a.mirrorRig.lock.lit)),r("sun",s.padX,n(s.padX,s.y,s.padZ)+1.6,s.padZ,o=>o.mirrorRig.lock.lit)),(i.keys||[]).forEach(o=>r("key",o.x,o.y+2.6,o.z,null)),(i.crystals||[]).forEach((o,a)=>r("sun",o.x,o.y+1.3,o.z,l=>l.crystals[a].charged)),(i.crates||[]).forEach((o,a)=>r("wave",o.x,o.y+1.6,o.z,l=>l.crates[a].broken)),i.goal){let o=new O(new Ot(1.25,.16,10,22),St.goalLock);o.position.set(i.goal.x,i.goal.y+1.25,i.goal.z),bt.add(o),Ne.goal=o}}function lE(i,e){if(!e)return i;if(e.compact){if(!(i!=null&&i.level)||i.chapter!==e.chapter)return i}else return e;if(i.variant=e.variant||i.variant||"coastal",i.synergy=!!e.synergy,i.phase=e.phase,i.paused=e.paused,i.event=e.event,i.call=e.call,i.story=e.story,i.speaker=e.speaker,i.voiceId=e.voiceId,i.objective=e.objective,i.nails=e.nails,i.beams=e.beams,i.waves=e.waves,i.trails=e.trails,i.pings=e.pings,i.sparks=e.sparks,e.fx&&(i.fx=e.fx),e.players&&i.players)for(let x=0;x<e.players.length;x++)i.players[x]&&Object.assign(i.players[x],e.players[x]);let t=new Set(e.activePlats||[]);for(let x of i.level.platforms)x.active=t.has(x.id);let n=i.level.crystals||[];if(e.crystals)for(let x=0;x<n.length;x++)n[x].charged=!!e.crystals[x];let s=i.level.seesaws||[];if(e.seesaws)for(let x=0;x<s.length;x++)s[x].tilt=e.seesaws[x];let r=i.level.switches||[];if(e.switches)for(let x=0;x<r.length;x++)r[x].triggered=!!e.switches[x];let o=i.level.latches||[];if(e.latches)for(let x=0;x<o.length;x++){let m=e.latches[x];m&&(o[x].pinned=!!m[0],o[x].locked=!!m[1],o[x].phase=m[2])}let a=i.level.crates||[];if(e.crates)for(let x=0;x<a.length;x++)a[x].broken=!!e.crates[x];let l=i.level.gears||[];if(e.gears)for(let x=0;x<l.length;x++)l[x].angle=e.gears[x];let h=i.level.motes||[];if(e.motes)for(let x=0;x<h.length;x++)h[x].taken=!!e.motes[x];let u=i.level.enemies||[];if(e.enemies)for(let x=0;x<u.length;x++){let m=e.enemies[x];m&&(u[x].x=m[0],u[x].y=m[1],u[x].z=m[2],u[x].facing=m[3],u[x].state=m[4])}let d=i.level.walls||[];if(e.walls)for(let x=0;x<d.length;x++)d[x].open=!!e.walls[x];e.liftTimer!=null&&(i.level.liftTimer=e.liftTimer);let c=i.level.mirrorRig;if(c&&e.mirrors)for(let x=0;x<c.mirrors.length;x++)c.mirrors[x].o=e.mirrors[x];c&&e.mirrorLock&&(c.lock.lit=!!e.mirrorLock[0],c.storm.tripped=!!e.mirrorLock[1]);let f=i.level.bells||[];if(e.bells)for(let x=0;x<f.length;x++)f[x].rung=!!e.bells[x];e.wind!=null&&(i.level.windTimer=e.wind);let p=i.level.pads||[];if(e.pads)for(let x=0;x<p.length;x++)p[x].done=!!e.pads[x];return i.view=e.view,i.viewAt=e.viewAt,i.viewDir=e.viewDir,i.chase=e.chase,i.level.goal&&(i.level.goal.unlocked=!!e.goalOpen),e.boss&&i.level.boss&&Object.assign(i.level.boss,e.boss),i}var Wr=0,M0=Xr,bn=ud([{id:"solo-lumen",name:"Lumen"}],qc,f0),ge=Uc(bn),Fd=-1;function cE(){_m(bn,"coastal"),ge.variant="coastal"}var hE=()=>{};function b0(){Wr=1-Wr;for(let i=0;i<2;i++)bn.players[i].bot=i!==Wr,bn.players[i].input=Pi(),bn.players[i].lastInput=-100;Zc==null||Zc.reset(!0)}var Zc=Xr?null:Em(i=>{if(i.t==="coop:quit"){location.href="/";return}if(i.t==="coop:variant")return;let e=bn.players[Wr];e&&vm(bn,e.id,i)},{onSwap:b0,onVariant:hE}),Od=!1;if(Xr)window.addEventListener("message",i=>{var e;i.source!==parent||i.origin!==location.origin||((e=i.data)==null?void 0:e.t)==="coop:state"&&i.data.g&&(ge=lE(ge,i.data.g))}),parent.postMessage({t:"coop:ready"},location.origin);else{for(let e of document.querySelectorAll("[data-ch]"))e.classList.toggle("on",Number(e.dataset.ch)===qc),e.onclick=()=>{qc=Number(e.dataset.ch);for(let t of document.querySelectorAll("[data-ch]"))t.classList.toggle("on",t===e)};cE();let i=()=>{bn=ud([{id:"solo-lumen",name:"Lumen"}],qc,f0),Wr=0,bn.players[0].bot=!1,bn.players[1].bot=!0,ge=Uc(bn),xa=-1,Fd=-1,Bd(),M0=!0,Od=!1,xt("help").style.display="none"};xt("begin").textContent="Start Adventure",xt("begin").onclick=i,(window.__COOP_AUTOSTART__||$c.get("autostart")==="1")&&(window.__COOP_AUTOSTART__=!1,i()),xt("swap").onclick=b0,xt("exit").onclick=()=>{location.href="/"}}function E0(){let i=xt("world").clientWidth,e=xt("world").clientHeight;!i||!e||(Hr.setPixelRatio(Math.min(window.devicePixelRatio||1,1.25)),Hr.setSize(i,e,!1),Ld.setSize(i*Hr.getPixelRatio(),e*Hr.getPixelRatio()),Ls.aspect=i/e,Ls.updateProjectionMatrix())}new ResizeObserver(E0).observe(xt("world"));E0();var a0=performance.now(),wd=0,l0=[!1,!1],c0=[!0,!0],ga=[0,0],mt=[new D(-11.5,.6,-1.3),new D(-11.5,.6,1.3)],Ad=[0,0],Rd=0,h0=new D(-8,6,12),Xc=new D(-9,1.5,0),Cd=new D,Id=new D,zr=new D,Fr=new D,Or=new D,u0=new D(0,1,0);function d0(i,e,t){let n=(e-i+Math.PI)%(Math.PI*2)-Math.PI;return n<-Math.PI&&(n+=Math.PI*2),i+n*t}var uE={lumen:"LUMEN",tide:"TIDE",boss:"TEMPEST-9"},dE={lumen:"#ffd452",tide:"#5ce8ff",both:"#68ffcf"},fn={chapter:"",call:"",story:"",speaker:"",objLabel:"",objWho:"",variant:""},Hn={beam:0,wave:0,spring:0,dash:0,mote:0,ko:0};function Gr(i,e,t,n){let s=-2.5;if(!(i!=null&&i.platforms))return s;for(let r of i.platforms){if(r.active===!1)continue;let o=r.y+r.h/2;o<=t+.35&&Math.abs(e-r.x)<=r.w/2+.35&&Math.abs(n-r.z)<=r.d/2+.35&&o>s&&(s=o)}for(let r of i.gears||[]){let o=r.y+.22;o<=t+.35&&Math.hypot(e-r.x,n-r.z)<=r.r+.25&&o>s&&(s=o)}return s+.03}function S0(i){var S,_,A,b,M,y,T,R,P,N,Y,te,V,j;let e=Math.min(.1,(i-a0)/1e3);if(a0=i,!Xr&&M0){wd+=e;let C=0;for(;wd>=1/60&&C++<6;)bm(bn,1/60),wd-=1/60;ge=Uc(bn);let z=bn.players[Wr];if(Zc.update(ge,{id:z.id,isHost:!1}),ge.phase==="victory"&&!Od){Od=!0;let G=xt("help");if(G){G.querySelector("strong").textContent="Starlight Beacon Restored!";let re=ge.players.reduce((ae,$)=>{var pe;return ae+(((pe=$.stats)==null?void 0:pe.combos)||0)},0);G.querySelector("span").innerHTML=`You calmed <b>Tempest-9</b> in <b>${Math.round(ge.time||0)}s</b> with <b>${re}</b> co-op combos! Play again or pick a chapter:`,xt("begin").textContent="Play Again",G.style.display="flex"}}}let t="coastal";ge.level&&(_0!==ge.chapter||v0!==t)&&(aE(ge.level,ge.chapter,t),At.preloadChapter(ge.chapter)),Pd.update(i/1e3);let n=ge.chapterTitle||"Lumen & Tide";fn.chapter!==n&&(fn.chapter=n,xt("chapterLabel").textContent=n,fn.chapterAt=i),xt("hud").classList.toggle("quiet",i-(fn.chapterAt||0)>3500);let s=ge.call||"";fn.call!==s&&(fn.call=s,xt("call").textContent=s);let r=ge.story||"";xt("storyText")&&fn.story!==r&&(fn.story=r,xt("storyText").textContent=r);let o=ge.speaker||"lumen";xt("speakerTag")&&fn.speaker!==o&&(fn.speaker=o,xt("speakerTag").textContent=uE[o]||"LUMEN",xt("speakerTag").className=o);let a=ge.objective;if(xt("objPill")){let C=(a==null?void 0:a.label)||"",z=(a==null?void 0:a.who)||"both";(fn.objLabel!==C||fn.objWho!==z)&&(fn.objLabel=C,fn.objWho=z,C?(xt("objPill").textContent=C,xt("objPill").className=z,xt("objPill").style.display=""):xt("objPill").style.display="none")}let l=((S=ge.level)==null?void 0:S.motes)||[],h=`${l.filter(C=>C.taken).length} / ${l.length}`;if(xt("moteCount")&&fn.motes!==h&&(fn.motes=h,xt("moteCount").querySelector("b").textContent=h),a&&ge.phase!=="victory"){Vr.visible=!0,Vr.position.set(a.x,a.y,a.z),va.position.y=1.55+Math.sin(i*.006)*.24,va.rotation.y=i*.0028,jc.scale.setScalar(.85+Math.sin(i*.007)*.2);let C=dE[a.who]||"#68ffcf";x0.color.set(C),y0.color.set(C);let z=ae=>{var $;return($=ge.players[ae])==null?void 0:$.power},G=(rE[a.action]||[]).map(ae=>ae==="sun"&&z(0)==="shrink"?"shrink":ae==="wave"&&z(1)==="windup"?"key":ae),re=1.1*(1+Math.max(0,Math.sin(i*.008))*.12);["sun","wave","go","shrink","key"].forEach(ae=>{let $=kr[ae],pe=G.indexOf(ae);$.visible=pe>=0,pe>=0&&($.position.set(G.length>1?pe?.65:-.65:0,2.25+Math.sin(i*.006)*.2,0),$.scale.setScalar(re))})}else Vr.visible=!1;if(At.setMode(ge.phase==="victory"?"victory":ge.chapter===3?"boss":"explore"),ge.fx&&(ge.fx.beam>Hn.beam&&At.play("beam"),ge.fx.wave>Hn.wave&&At.play("wave"),ge.fx.spring>Hn.spring&&At.play("spring"),(ge.fx.dash||0)>Hn.dash&&At.play("dash"),(ge.fx.mote||0)>Hn.mote&&At.play("mote"),(ge.fx.ko||0)>Hn.ko&&(At.play("ko"),Mn=Math.max(Mn,.18)),Hn.beam=ge.fx.beam,Hn.wave=ge.fx.wave,Hn.spring=ge.fx.spring,Hn.dash=ge.fx.dash||0,Hn.mote=ge.fx.mote||0,Hn.ko=ge.fx.ko||0),ge.event!==Fd){Fd=ge.event,At.isEnabled()&&xa!==ge.event&&(xa=ge.event,At.speak(ge.voiceId,ge.speaker));let C=ge.call||"";/restored|victory/i.test(C)?At.play("victory"):/core struck/i.test(C)?(At.play("bossHit"),Mn=.45):/blinded/i.test(C)?At.play("blind"):/shattered/i.test(C)?At.play("shatter"):/recalled/i.test(C)?At.play("recall"):/geyser/i.test(C)?At.play("spring"):/raised|lowered|recovered|complete|sun-bridge/i.test(C)?At.play("switch"):/over here/i.test(C)&&At.play("ping")}if(ge.level){for(let L of ge.level.platforms){let k=Ne.platforms.get(L.id);if(!k)continue;let q=L.active!==!1;if(L.kind==="cog"){let W=k.userData;W.k=((_=W.k)!=null?_:0)+((q?1:0)-((A=W.k)!=null?A:0))*(1-Math.exp(-8*e)),W.spin.position.y=W.top-.18-(1-W.k)*.9,W.spin.rotation.y+=e*2.2*W.k;continue}if(L.kind==="bump"){let W=k.userData;W.k=((b=W.k)!=null?b:0)+((q?1:0)-((M=W.k)!=null?M:0))*(1-Math.exp(-9*e)),W.body.position.y=L.y+L.h/2-1-(1-W.k)*1.2+Math.sin(i*.006)*.04,W.cap.visible=W.k>.6,W.cap.position.y=L.y+L.h/2+.01+Math.sin(i*.006)*.04;continue}if(L.kind==="float"){let W=k.userData.rise=((y=k.userData.rise)!=null?y:0)+((q?1:0)-((T=k.userData.rise)!=null?T:0))*(1-Math.exp(-6*e));k.position.y=(1-W)*-.85+Math.sin(i*.003+L.x)*.05,k.rotation.z=Math.sin(i*.002+L.x)*.03*(1-W*.5);continue}if(L.dark){let W=k.userData;W.k=((R=W.k)!=null?R:0)+((q?1:0)-((P=W.k)!=null?P:0))*(1-Math.exp(-8*e)),W.mat.opacity=.22+W.k*.73,W.mat.emissiveIntensity=.25+W.k*.6+(L.lit?.3:0),W.mat.depthWrite=W.k>.6,W.rune.material.opacity=L.lit?.95:.3+W.k*.5;continue}q&&!k.visible&&(k.userData.onAt=i),k.visible=q;let F=k.userData.planks;if(F&&q){let W=(i-(k.userData.onAt||0))/1e3;for(let ne=0;ne<F.length;ne++){let me=rn((W-ne*.06)/.35,0,1),xe=1-Math.pow(1-me,3);F[ne].scale.set(1,1,Math.max(.001,xe)),F[ne].position.y=F[ne].userData.y0-(1-xe)*.6+Math.sin(i*.002+ne*.6)*.02}}}let C=ge.level.gears||[];for(let L=0;L<Ne.gears.length;L++)C[L]&&(Ne.gears[L].rotation.y=-C[L].angle);let z=ge.level.motes||[];for(let L=0;L<Ne.motes.length;L++){let k=Ne.motes[L],q=z[L];k&&q&&(k.visible=!q.taken,k.rotation.y=i*.003+L,k.position.y=q.y+Math.sin(i*.004+L)*.16)}let G=ge.level.enemies||[];for(let L=0;L<Ne.enemies.length;L++){let k=Ne.enemies[L],q=G[L];if(!(!k||!q)&&(k.visible=q.state!=="ko"&&q.state!=="hidden",k.visible)){let F=q.state==="patrol"?Math.abs(Math.sin(i*.014+L))*.09:0;k.position.set(q.x,q.y+F,q.z),k.rotation.y=-q.facing,k.rotation.z=q.state==="stunned"?Math.PI:Math.sin(i*.014+L)*.08,k.userData.spinPart&&(k.userData.spinPart.rotation.y=i*(q.state==="stunned"?.002:.012)),k.userData.stunRing&&(k.userData.stunRing.visible=q.state==="stunned",k.userData.stunRing.rotation.z=i*.01)}}for(let L of ge.level.crystals||[]){let k=Ne.crystals.get(L.id);k&&k.userData.gem&&(k.userData.gem.material=L.charged?St.crystalOn:St.crystalOff,k.userData.gem.rotation.y=i*.0022,k.userData.gem.position.y=Math.sin(i*.004)*.1)}for(let L of ge.level.seesaws||[]){let k=Ne.seesaws.get(L.id);k&&(k.rotation.z=L.tilt*.34)}for(let L of ge.level.switches||[]){let k=Ne.switches.get(L.id);k&&(k.material=L.triggered?St.brassOn:St.brass)}for(let L of ge.level.latches||[]){let k=Ne.latches.get(L.id);k&&(k.position.y=L.y+(L.pinned||L.locked?0:Math.sin(L.phase)*.45),k.material=L.locked?St.latchDone:L.pinned?St.latchPin:St.latch)}for(let L of ge.level.crates||[]){let k=Ne.crates.get(L.id);k&&(k.visible=!L.broken)}for(let L of Ne.glyphs){let k=L.userData.done?!!L.userData.done(ge.level):!1,q=a&&ge.phase!=="victory"&&Math.hypot(L.position.x-a.x,L.position.z-a.z)<1.6;L.visible=!k&&!q,k||(L.position.y=L.userData.y0+Math.sin(i*.003+L.userData.y0*3)*.08)}let re=ge.chase;if(Vc+=((re&&re.active?1:0)-Vc)*(1-Math.exp(-3*e)),Ps.visible=Vc>.02,Ps.visible&&(Ps.position.set(re?re.waveX:Ps.position.x,-.75-(1-Vc)*6,0),Ps.userData.foam.forEach((L,k)=>{L.rotation.set(i*.002+k,i*.003,0),L.position.y+=Math.sin(i*.01+k)*.01})),re&&re.caught>Km){Mn=Math.max(Mn,.6),At.play("wave");let L=xt("flash");L&&(L.classList.remove("on"),L.offsetWidth,L.classList.add("on"))}Km=re?re.caught:0,re&&re.active&&!Jm&&(At.play("thunder"),Mn=Math.max(Mn,.35)),Jm=!!(re&&re.active);let ae=ge.level.walls||[];for(let L=0;L<Ne.walls.length;L++){let k=Ne.walls[L],q=ae[L],F=k.userData;if(q){if(F.slide?(F.slide.position.y+=((q.open?-2.7:0)-F.slide.position.y)*(1-Math.exp(-5*e)),F.slide.visible=F.slide.position.y>-2.6):(q.kind==="ice"||q.kind==="dark"||q.kind==="rock")&&(F.gone=((N=F.gone)!=null?N:0)+((q.open?1:0)-((Y=F.gone)!=null?Y:0))*(1-Math.exp(-7*e)),k.visible=F.gone<.97,k.scale.set(1,Math.max(.01,1-F.gone),1),F.puffs&&F.puffs.forEach((W,ne)=>{W.position.y+=Math.sin(i*.002+ne)*.002,W.scale.setScalar(1+Math.sin(i*.003+ne*1.3)*.08+F.gone)})),F.bar&&(F.bar.rotation.y+=((q.open?Math.PI/2:0)-F.bar.rotation.y)*(1-Math.exp(-6*e))),q.kind==="clock"&&(F.gone=((te=F.gone)!=null?te:0)+((q.open?1:0)-((V=F.gone)!=null?V:0))*(1-Math.exp(-4*e)),k.position.y=((j=F.y0)!=null?j:F.y0=k.position.y)-F.gone*3.6,k.visible=F.gone<.98),F.hand&&(F.hand.rotation.x=i*8e-4),F.jamGear){let W=(ge.level.windTimer||0)>0;F.jamGear.position.y+=((W?1.3:.4)-F.jamGear.position.y)*(1-Math.exp(-8*e)),F.jamGear.rotation.x+=W?e*6:0}F.curtain&&(F.curtain.material.opacity=.3+Math.sin(i*.004+L)*.1,F.sigil.rotation.y=i*.002)}}let $=ge.level.windTimer||0;for(let L of Ne.keys)L.userData.turn.rotation.y+=e*($>0?5:.3);(ge.level.pads||[]).forEach((L,k)=>{var F;let q=(F=Ne.pads[k])==null?void 0:F.userData;q&&(q.top.position.y+=((L.done?.04:.12)-q.top.position.y)*(1-Math.exp(-10*e)),q.ring.material.opacity=L.done?.95:.35+Math.sin(i*.005+k)*.15,q.ring.material.color.set(L.done?"#8affd8":"#ffd452"))});let pe=ge.level.liftTimer||0;for(let L of Ne.pumps)L.userData.wheel.rotation.z+=e*(pe>0?9:.4),L.userData.gem.material.emissiveIntensity=pe>0?3+Math.sin(i*.02):1;let ce=ge.level.bells||[];for(let L=0;L<Ne.bells.length;L++){let k=Ne.bells[L].userData,q=ce[L];if(!q)continue;q.rung&&!k.rungAt&&(k.rungAt=i),q.rung||(k.rungAt=0);let F=k.rungAt?(i-k.rungAt)/1e3:99;k.pivot.rotation.z=Math.sin(F*14)*.5*Math.exp(-F*1.4)+Math.sin(i*.0015+L)*.04,k.bell.material.emissiveIntensity=q.rung?.9+Math.sin(i*.004)*.2:0}let Ce=ge.level.mirrorRig;if(Ce){for(let q=0;q<Ne.mirrors.length;q++){let F=Ne.mirrors[q].userData.turn,W=yd(Ce.mirrors[q].o);F.rotation.y+=(W-F.rotation.y)*(1-Math.exp(-10*e))}let L=Ne.lock.userData.gem,k=Ne.storm.userData.gem;L.rotation.y=i*.0015,k.rotation.y=-i*.0015,L.material.emissiveIntensity=Ce.lock.lit?3:.6,k.material.emissiveIntensity=Ce.storm.tripped?2+Math.sin(i*.015)*1:.6,k.material.emissive.set(Ce.storm.tripped?"#ff2e6e":"#8a3cff")}let ee=.9+Math.sin(i*.006)*.16;for(let L of Ne.sockets)L.scale.setScalar(ee);Ne.goal&&ge.level.goal&&(Ne.goal.material=ge.level.goal.unlocked?St.goalOpen:St.goalLock,Ne.goal.rotation.y=i*.0014);let oe=ge.level.boss,ue=!!oe&&oe.state!=="defeated";Ns.visible=ue,Nd.visible=ue,xt("bossBar").hidden=!oe,oe&&(xt("bossFill").style.width=`${Math.round(oe.hp/oe.maxHp*100)}%`,Rd=d0(Rd,oe.angle,1-Math.exp(-14*e)),Ns.position.set(oe.x,oe.y+(oe.state==="hurt"?Math.sin(i*.04)*.18:0),oe.z),Ns.rotation.y=Rd,Kc.userData.gear.rotation.z=i*.002,Kc.userData.core.scale.setScalar(1+Math.sin(i*.012)*.12),Nd.position.set(oe.x,.06,oe.z),_a.visible=!!oe.suctionActive&&oe.state==="sweep",_a.rotation.z=i*.008);let be=(oe==null?void 0:oe.hazards)||[];for(let L=0;L<s0.length;L++){let k=s0[L],q=be[L];if(k.visible=!!q,q){k.position.set(q.x,.05,q.z);let F=1-Math.max(0,q.ttl/1.35);k.userData.ring.scale.setScalar(q.r*(.55+F*.45)),k.userData.ring.material.color.set(q.struck?"#a8f6ff":"#ff4da6"),q.struck&&!k.userData.wasStruck&&(At.play("thunder"),Mn=Math.max(Mn,.25)),k.userData.wasStruck=!!q.struck,k.userData.bolt.visible=!!q.struck}else k.userData.wasStruck=!1}let ye=oe==null?void 0:oe.big;if(Yc.visible=!!ye,ye){let L=ye.ttl<.8,k=Yc.userData;Yc.position.set(ye.x,Gr(ge.level,ye.x,3,ye.z)+.04,ye.z);let q=1+Math.sin(i*(L?.06:.012))*.06;k.ring.scale.setScalar(ye.r*q),k.fill.scale.setScalar(ye.r*(L?1:.6));let F=L?"#ffffff":"#ff4da6";k.ring.material.color.set(F),k.fill.material.opacity=L?.45:.22,k.arrow.position.y=3.2+Math.sin(i*.01)*.25}}let u=Xr?1-Math.exp(-18*e):1;for(let C=0;C<2;C++){let z=ge.players[C],G=Us[C],re=ya[C],ae=Gb[C];if(!z)continue;z.vy>7.5&&!l0[C]&&At.play("jump"),l0[C]=z.vy>7.5,z.grounded&&!c0[C]&&(At.play("land"),ga[C]=.18,nE(z.x,z.y,z.z)),c0[C]=!!z.grounded,ga[C]=Math.max(0,ga[C]-e);let $=z.x-mt[C].x,pe=z.y-mt[C].y,ce=z.z-mt[C].z;$*$+pe*pe+ce*ce>16?mt[C].set(z.x,z.y,z.z):(mt[C].x+=$*u,mt[C].y+=pe*u,mt[C].z+=ce*u);let Ce=-z.facing+Math.PI/2;Ad[C]=d0(Ad[C],Ce,u);let ee=Math.hypot(z.vx,z.vz),oe=z.grounded&&ee>.4?Math.abs(Math.sin(i*.017))*.09:0;if(G.position.set(mt[C].x,mt[C].y+oe,mt[C].z),G.rotation.y=Ad[C],(z.dashAnim||0)>.02)re.scale.set(.84,.84,1.32),G.rotation.x=.28;else if(ga[C]>0){let k=ga[C]/.18;re.scale.set(1+.2*k,1-.22*k,1+.2*k),G.rotation.x=0}else if(!z.grounded&&Math.abs(z.vy)>2){let k=Math.min(.22,Math.abs(z.vy)*.016);re.scale.set(1-k*.5,1+k,1-k*.5),G.rotation.x=rn(ee*.03,0,.22)}else re.scale.set(1,1,1),G.rotation.x=z.powerAnim>0?Math.sin(z.powerAnim*18)*.35:rn(ee*.028,0,.2);let ue=z.tiny?.35:1;Md[C]+=(ue-Md[C])*(1-Math.exp(-12*e)),ya[C].scale.multiplyScalar(Md[C]);let be=kd[C].userData,ye=z.grounded&&ee<.4?Math.sin(i*.004+C*1.7):0;be.body.scale.set(1+ye*.025,1-ye*.03,1+ye*.025),be.head.rotation.z=Math.sin(i*.0013+C)*.08,be.orb&&(be.orb.material.emissiveIntensity=z.powerAnim>0?6:2.5+Math.sin(i*.006)*.5),be.crown&&(be.crown.rotation.z=Math.sin(i*.002)*.06),be.bell&&(be.bell.rotation.z=z.powerAnim>0?Math.sin(i*.05)*.6:Math.sin(i*.003)*.1);let L=Gr(ge.level,mt[C].x,mt[C].y,mt[C].z);if(ae.visible=L>-2&&Ld.level===0,vd[C].position.set(mt[C].x,L+.02,mt[C].z),vd[C].visible=L>-2,vd[C].material.opacity=.5+Math.sin(i*.004+C)*.2,ae.position.set(mt[C].x,L,mt[C].z),ae.scale.setScalar(Math.max(.42,1-Math.max(0,mt[C].y-L)*.1)),Hc[C].visible=(z.bubble||0)>0,Hc[C].visible&&(Hc[C].scale.setScalar(1+Math.sin(i*.008)*.04),Hc[C].material.uniforms.uA.value=z.bubble<.6?Math.sin(i*.04)>0?1:.3:1),Gc[C].visible=(z.stun||0)>0,Gc[C].visible?(Gc[C].rotation.y=i*.008,Gc[C].position.y=2.55+Math.sin(i*.01)*.08,G.rotation.z=Math.sin(i*.012)*.12):G.rotation.z=0,C===0&&(Ds.visible=!!z.lantern,z.lantern)){let k=ge.level.lanternRadius||4.8;Ds.position.set(mt[0].x,L+.05,mt[0].z),Ds.scale.setScalar(k*(1+Math.sin(i*.005)*.02))}}if(ge.synergy&&ge.players[0]&&ge.players[1]){ts.visible=!0,zr.set(mt[0].x,mt[0].y+.55,mt[0].z),Fr.set(mt[1].x,mt[1].y+.55,mt[1].z),Or.subVectors(Fr,zr);let C=Math.max(.1,Or.length());ts.position.addVectors(zr,Fr).multiplyScalar(.5),ts.scale.set(1,C,1),ts.quaternion.setFromUnitVectors(u0,Or.normalize()),ts.material.opacity=.38+Math.sin(i*.01)*.16}else ts.visible=!1;let d=ge.nails||[];for(let C=0;C<Ud.length;C++){let z=Ud[C],G=d[C];z.visible=!!G,G&&(z.position.set(G.x,G.y,G.z),z.rotation.y=i*.0025)}let c=ge.beams||[];for(let C=0;C<t0.length;C++){let z=t0[C],G=c[C];if(z.visible=!!G,G){zr.set(G.x0,G.y0,G.z0),Fr.set(G.x1,G.y1,G.z1),Or.subVectors(Fr,zr);let re=Math.max(.1,Or.length());z.position.addVectors(zr,Fr).multiplyScalar(.5),z.scale.set(1,re,1),z.quaternion.setFromUnitVectors(u0,Or.normalize()),z.material.opacity=Math.min(.95,G.ttl/.42*.95)}}let f=ge.waves||[];for(let C=0;C<n0.length;C++){let z=n0[C],G=f[C];z.visible=!!G,G&&(z.position.set(G.x,G.y,G.z),z.scale.setScalar(Math.max(.3,G.r)),z.material.opacity=Math.min(.85,G.ttl/.42*.85))}let p=ge.trails||[];for(let C=0;C<i0.length;C++){let z=i0[C],G=p[C];z.visible=!!G,G&&(z.position.set(G.x,G.y,G.z),z.scale.setScalar(Math.max(.15,G.ttl/.24*.95)),z.material.color.set(G.color||"#ffe875"))}let x=ge.sparks||[];for(let C=0;C<r0.length;C++){let z=r0[C],G=x[C];if(z.visible=!!G,G){let re=rn(1-G.ttl/.6,0,1);z.position.set(G.x,G.y,G.z);for(let ae=0;ae<Jc;ae++){let $=z.children[ae],pe=jb[ae];$.position.set(pe.x*re*1.5,pe.y*re*1.3-re*re*.7,pe.z*re*1.5),$.scale.setScalar(1.6*(1-re)+.2),$.rotation.set(re*6+ae,re*4,0)}z.userData.mat.color.copy(Qb.set(G.color)).multiplyScalar(2.5)}}for(let C of zd)if(C.visible){if(C.userData.life-=e*2.4,C.userData.life<=0){C.visible=!1;continue}C.position.x+=C.userData.vx*e,C.position.z+=C.userData.vz*e,C.position.y+=e*.5,C.scale.setScalar(1+(1-C.userData.life)*1.6),C.material.opacity=.7*C.userData.life}let m=ge.pings||[];for(let C=0;C<o0.length;C++){let z=o0[C],G=m[C];z.visible=!!G,G&&(z.position.set(G.x,G.y+Math.sin(i*.01)*.2,G.z),z.material.color.set(G.color))}let g=ge.players[0],E=ge.players[1];if(g&&E){let C=(mt[0].x+mt[1].x)/2,z=Math.max(.8,(mt[0].y+mt[1].y)/2+1),G=(mt[0].z+mt[1].z)/2,re=Math.hypot(mt[0].x-mt[1].x,mt[0].z-mt[1].z),ae=Math.max(14,Math.min(25,12+re*.85))+(ge.chapter===3?4:0),$=ge.view||"diorama";$!==Wc&&($m=Wc,Wc=$,jm=i,bd=ge.viewDir||0);let pe=(oe,ue,be)=>{if(oe==="top"){let ye=Math.max(20,Math.min(30,18+re*.5));ue.set(C,z+ye,G+.6),be.set(C,z,G);return}if(oe==="tiny"){let ye=Math.max(8,Math.min(15,6.5+re*.7));ue.set(C+.8,z+ye*.38,G+ye),be.set(C+.4,z+.4,G-.4);return}if(oe==="side"){let ye=Math.cos(bd),L=Math.sin(bd),k=-L,q=ye,F=Math.max(16,Math.min(24,14+re*.6)),W=3.2;ue.set(C+ye*W+k*F,z+6,G+L*W+q*F),be.set(C+ye*W,z+.4,G+L*W)}else ue.set(C+ae*.12,z+ae*.45,G+ae*.92),be.set(C+.6,z+.3,G-.8)},ce=rn((i-jm)/1e3,0,1),Ce=ce*ce*(3-2*ce);pe(Wc,Ed,Sd),Ce<1?(pe($m,Qm,e0),Cd.lerpVectors(Qm,Ed,Ce),Id.lerpVectors(e0,Sd,Ce)):(Cd.copy(Ed),Id.copy(Sd));let ee=1-Math.exp(-4.5*e);if(h0.lerp(Cd,ee),Xc.lerp(Id,ee),Ls.position.copy(h0),Mn>0){Mn=Math.max(0,Mn-e);let oe=Mn*Mn*1.6;Ls.position.x+=Math.sin(i*.09)*oe,Ls.position.y+=Math.sin(i*.11+1)*oe}Ls.lookAt(Xc),Pd.follow(Xc.x,Xc.z)}Ld.render(e,i),requestAnimationFrame(S0)}requestAnimationFrame(S0);})();
