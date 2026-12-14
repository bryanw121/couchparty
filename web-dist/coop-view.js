"use strict";(()=>{var Od=0,Kh=1,Bd=2;var Fs=1,zd=2,Ir=3,jn=0,$t=1,Ft=2,kn=0,vs=1,Pn=2,Jh=3,$h=4,kd=5;var Ki=100,Hd=101,Gd=102,Vd=103,Wd=104,Xd=200,qd=201,Yd=202,Zd=203,tl=204,nl=205,Kd=206,Jd=207,$d=208,jd=209,Qd=210,ep=211,tp=212,np=213,ip=214,il=0,sl=1,rl=2,Ms=3,al=4,ol=5,ll=6,cl=7,Ol=0,sp=1,rp=2,ei=0,Xa=1,qa=2,Ya=3,Os=4,Za=5,Ka=6,Ja=7,zh="attached",ap="detached",jh=300,ss=301,Bs=302,Bl=303,zl=304,$a=306,fi=1e3,On=1001,dr=1002,Ut=1003,kl=1004;var zs=1005;var Gt=1006,Pr=1007;var ti=1008;var En=1009,Qh=1010,eu=1011,Lr=1012,Hl=1013,ni=1014,Ln=1015,fn=1016,Gl=1017,Vl=1018,Dr=1020,tu=35902,nu=35899,iu=1021,su=1022,Dn=1023,di=1026,rs=1027,Wl=1028,Xl=1029,as=1030,ql=1031;var Yl=1033,ja=33776,Qa=33777,eo=33778,to=33779,Zl=35840,Kl=35841,Jl=35842,$l=35843,jl=36196,Ql=37492,ec=37496,tc=37488,nc=37489,no=37490,ic=37491,sc=37808,rc=37809,ac=37810,oc=37811,lc=37812,cc=37813,hc=37814,uc=37815,fc=37816,dc=37817,pc=37818,mc=37819,gc=37820,xc=37821,yc=36492,_c=36494,vc=36495,Mc=36283,bc=36284,io=36285,Sc=36286,op=2200,lp=2201,cp=2202,bs=2300,Ss=2301,el=2302,kh=2303,xs=2400,ys=2401,ga=2402,Ec=2500,hp=2501,ru=0,so=1,Nr=2,up=3200;var Ur=0,fp=1,Oi="",Pt="srgb",yn="srgb-linear",xa="linear",mt="srgb";var gs=7680;var Hh=519,dp=512,pp=513,mp=514,Tc=515,gp=516,xp=517,wc=518,yp=519,hl=35044;var au="300 es",Jn=2e3,pr=2001;function w0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function A0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function mr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function _p(){let i=mr("canvas");return i.style.display="block",i}var Jf={},gr=null;function ya(...i){let e="THREE."+i.shift();gr?gr("log",e,...i):console.log(e,...i)}function vp(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ge(...i){i=vp(i);let e="THREE."+i.shift();if(gr)gr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ze(...i){i=vp(i);let e="THREE."+i.shift();if(gr)gr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function _s(...i){let e=i.join(" ");e in Jf||(Jf[e]=!0,Ge(...i))}function Mp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var bp={[il]:sl,[rl]:ll,[al]:cl,[Ms]:ol,[sl]:il,[ll]:rl,[cl]:al,[ol]:Ms},Qn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$f=1234567,fa=Math.PI/180,Es=180/Math.PI;function $n(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]+"-"+cn[e&255]+cn[e>>8&255]+"-"+cn[e>>16&15|64]+cn[e>>24&255]+"-"+cn[t&63|128]+cn[t>>8&255]+"-"+cn[t>>16&255]+cn[t>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function st(i,e,t){return Math.max(e,Math.min(t,i))}function ou(i,e){return(i%e+e)%e}function R0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function C0(i,e,t){return i!==e?(t-i)/(e-i):0}function da(i,e,t){return(1-t)*i+t*e}function I0(i,e,t,n){return da(i,e,1-Math.exp(-t*n))}function P0(i,e=1){return e-Math.abs(ou(i,e*2)-e)}function L0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function D0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function N0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function U0(i,e){return i+Math.random()*(e-i)}function F0(i){return i*(.5-Math.random())}function O0(i){i!==void 0&&($f=i);let e=$f+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function B0(i){return i*fa}function z0(i){return i*Es}function k0(i){return(i&i-1)===0&&i!==0}function H0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function G0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function V0(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),h=r((e+n)/2),u=a((e+n)/2),c=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*u,l*c,l*f,o*h);break;case"YZY":i.set(l*f,o*u,l*c,o*h);break;case"ZXZ":i.set(l*c,l*f,o*u,o*h);break;case"XZX":i.set(o*u,l*p,l*d,o*h);break;case"YXY":i.set(l*d,o*u,l*p,o*h);break;case"ZYZ":i.set(l*p,l*d,o*u,o*h);break;default:Ge("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Kn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function _t(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var ro={DEG2RAD:fa,RAD2DEG:Es,generateUUID:$n,clamp:st,euclideanModulo:ou,mapLinear:R0,inverseLerp:C0,lerp:da,damp:I0,pingpong:P0,smoothstep:L0,smootherstep:D0,randInt:N0,randFloat:U0,randFloatSpread:F0,seededRandom:O0,degToRad:B0,radToDeg:z0,isPowerOfTwo:k0,ceilPowerOfTwo:H0,floorPowerOfTwo:G0,setQuaternionFromProperEuler:V0,normalize:_t,denormalize:Kn},du=class du{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};du.prototype.isVector2=!0;var xe=du,un=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],h=n[s+1],u=n[s+2],c=n[s+3],f=r[a+0],d=r[a+1],p=r[a+2],y=r[a+3];if(c!==y||l!==f||h!==d||u!==p){let m=l*f+h*d+u*p+c*y;m<0&&(f=-f,d=-d,p=-p,y=-y,m=-m);let g=1-o;if(m<.9995){let b=Math.acos(m),T=Math.sin(b);g=Math.sin(g*b)/T,o=Math.sin(o*b)/T,l=l*g+f*o,h=h*g+d*o,u=u*g+p*o,c=c*g+y*o}else{l=l*g+f*o,h=h*g+d*o,u=u*g+p*o,c=c*g+y*o;let b=1/Math.sqrt(l*l+h*h+u*u+c*c);l*=b,h*=b,u*=b,c*=b}}e[t]=l,e[t+1]=h,e[t+2]=u,e[t+3]=c}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],h=n[s+2],u=n[s+3],c=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+u*c+l*d-h*f,e[t+1]=l*p+u*f+h*c-o*d,e[t+2]=h*p+u*d+o*f-l*c,e[t+3]=u*p-o*c-l*f-h*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,h=o(n/2),u=o(s/2),c=o(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=f*u*c+h*d*p,this._y=h*d*c-f*u*p,this._z=h*u*p+f*d*c,this._w=h*u*c-f*d*p;break;case"YXZ":this._x=f*u*c+h*d*p,this._y=h*d*c-f*u*p,this._z=h*u*p-f*d*c,this._w=h*u*c+f*d*p;break;case"ZXY":this._x=f*u*c-h*d*p,this._y=h*d*c+f*u*p,this._z=h*u*p+f*d*c,this._w=h*u*c-f*d*p;break;case"ZYX":this._x=f*u*c-h*d*p,this._y=h*d*c+f*u*p,this._z=h*u*p-f*d*c,this._w=h*u*c+f*d*p;break;case"YZX":this._x=f*u*c+h*d*p,this._y=h*d*c+f*u*p,this._z=h*u*p-f*d*c,this._w=h*u*c-f*d*p;break;case"XZY":this._x=f*u*c-h*d*p,this._y=h*d*c-f*u*p,this._z=h*u*p+f*d*c,this._w=h*u*c+f*d*p;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],h=t[2],u=t[6],c=t[10],f=n+o+c;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-h)*d,this._z=(a-s)*d}else if(n>o&&n>c){let d=2*Math.sqrt(1+n-o-c);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+h)/d}else if(o>c){let d=2*Math.sqrt(1+o-n-c);this._w=(r-h)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+c-n-o);this._w=(a-s)/d,this._x=(r+h)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,h=t._z,u=t._w;return this._x=n*u+a*o+s*h-r*l,this._y=s*u+a*l+r*o-n*h,this._z=r*u+a*h+n*l-s*o,this._w=a*u-n*o-s*l-r*h,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let h=Math.acos(o),u=Math.sin(h);l=Math.sin(l*h)/u,t=Math.sin(t*h)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},pu=class pu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,h=2*(a*s-o*n),u=2*(o*t-r*s),c=2*(r*n-a*t);return this.x=t+l*h+a*c-o*u,this.y=n+l*u+o*h-r*c,this.z=s+l*c+r*u-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ch.copy(this).projectOnVector(e),this.sub(ch)}reflect(e){return this.sub(ch.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};pu.prototype.isVector3=!0;var P=pu,ch=new P,jf=new un,mu=class mu{constructor(e,t,n,s,r,a,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,h)}set(e,t,n,s,r,a,o,l,h){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],u=n[4],c=n[7],f=n[2],d=n[5],p=n[8],y=s[0],m=s[3],g=s[6],b=s[1],T=s[4],x=s[7],S=s[2],M=s[5],A=s[8];return r[0]=a*y+o*b+l*S,r[3]=a*m+o*T+l*M,r[6]=a*g+o*x+l*A,r[1]=h*y+u*b+c*S,r[4]=h*m+u*T+c*M,r[7]=h*g+u*x+c*A,r[2]=f*y+d*b+p*S,r[5]=f*m+d*T+p*M,r[8]=f*g+d*x+p*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],u=e[8];return t*a*u-t*o*h-n*r*u+n*o*l+s*r*h-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],u=e[8],c=u*a-o*h,f=o*l-u*r,d=h*r-a*l,p=t*c+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return e[0]=c*y,e[1]=(s*h-u*n)*y,e[2]=(o*n-s*a)*y,e[3]=f*y,e[4]=(u*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=d*y,e[7]=(n*l-h*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*a+h*o)+a+e,-s*h,s*l,-s*(-h*a+l*o)+o+t,0,0,1),this}scale(e,t){return _s("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(hh.makeScale(e,t)),this}rotate(e){return _s("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(hh.makeRotation(-e)),this}translate(e,t){return _s("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(hh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};mu.prototype.isMatrix3=!0;var je=mu,hh=new je,Qf=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ed=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function W0(){let i={enabled:!0,workingColorSpace:yn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===mt&&(s.r=Ci(s.r),s.g=Ci(s.g),s.b=Ci(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===mt&&(s.r=fr(s.r),s.g=fr(s.g),s.b=fr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Oi?xa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return _s("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return _s("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[yn]:{primaries:e,whitePoint:n,transfer:xa,toXYZ:Qf,fromXYZ:ed,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Pt},outputColorSpaceConfig:{drawingBufferColorSpace:Pt}},[Pt]:{primaries:e,whitePoint:n,transfer:mt,toXYZ:Qf,fromXYZ:ed,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Pt}}}),i}var it=W0();function Ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Zs,ul=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Zs===void 0&&(Zs=mr("canvas")),Zs.width=e.width,Zs.height=e.height;let s=Zs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Zs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=mr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ci(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ci(t[n]/255)*255):t[n]=Ci(t[n]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},X0=0,xr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=$n(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(uh(s[a].image)):r.push(uh(s[a]))}else r=uh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function uh(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?ul.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}var q0=0,fh=new P,Kt=class i extends Qn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=On,s=On,r=Gt,a=ti,o=Dn,l=En,h=i.DEFAULT_ANISOTROPY,u=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=$n(),this.name="",this.source=new xr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(fh).x}get height(){return this.source.getSize(fh).y}get depth(){return this.source.getSize(fh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==jh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fi:e.x=e.x-Math.floor(e.x);break;case On:e.x=e.x<0?0:1;break;case dr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fi:e.y=e.y-Math.floor(e.y);break;case On:e.y=e.y<0?0:1;break;case dr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=jh;Kt.DEFAULT_ANISOTROPY=1;var gu=class gu{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,h=l[0],u=l[4],c=l[8],f=l[1],d=l[5],p=l[9],y=l[2],m=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(c-y)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(c+y)<.1&&Math.abs(p+m)<.1&&Math.abs(h+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(h+1)/2,x=(d+1)/2,S=(g+1)/2,M=(u+f)/4,A=(c+y)/4,_=(p+m)/4;return T>x&&T>S?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=M/n,r=A/n):x>S?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=M/s,r=_/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=A/r,s=_/r),this.set(n,s,r,t),this}let b=Math.sqrt((m-p)*(m-p)+(c-y)*(c-y)+(f-u)*(f-u));return Math.abs(b)<.001&&(b=1),this.x=(m-p)/b,this.y=(c-y)/b,this.z=(f-u)/b,this.w=Math.acos((h+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};gu.prototype.isVector4=!0;var gt=gu,fl=class extends Qn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:n.depth},r=new Kt(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Gt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new xr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jt=class extends fl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},_a=class extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var dl=class extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fl=class Fl{constructor(e,t,n,s,r,a,o,l,h,u,c,f,d,p,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,h,u,c,f,d,p,y,m)}set(e,t,n,s,r,a,o,l,h,u,c,f,d,p,y,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=h,g[6]=u,g[10]=c,g[14]=f,g[3]=d,g[7]=p,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Fl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ks.setFromMatrixColumn(e,0).length(),r=1/Ks.setFromMatrixColumn(e,1).length(),a=1/Ks.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),h=Math.sin(s),u=Math.cos(r),c=Math.sin(r);if(e.order==="XYZ"){let f=a*u,d=a*c,p=o*u,y=o*c;t[0]=l*u,t[4]=-l*c,t[8]=h,t[1]=d+p*h,t[5]=f-y*h,t[9]=-o*l,t[2]=y-f*h,t[6]=p+d*h,t[10]=a*l}else if(e.order==="YXZ"){let f=l*u,d=l*c,p=h*u,y=h*c;t[0]=f+y*o,t[4]=p*o-d,t[8]=a*h,t[1]=a*c,t[5]=a*u,t[9]=-o,t[2]=d*o-p,t[6]=y+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*u,d=l*c,p=h*u,y=h*c;t[0]=f-y*o,t[4]=-a*c,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*u,t[9]=y-f*o,t[2]=-a*h,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*u,d=a*c,p=o*u,y=o*c;t[0]=l*u,t[4]=p*h-d,t[8]=f*h+y,t[1]=l*c,t[5]=y*h+f,t[9]=d*h-p,t[2]=-h,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*h,p=o*l,y=o*h;t[0]=l*u,t[4]=y-f*c,t[8]=p*c+d,t[1]=c,t[5]=a*u,t[9]=-o*u,t[2]=-h*u,t[6]=d*c+p,t[10]=f-y*c}else if(e.order==="XZY"){let f=a*l,d=a*h,p=o*l,y=o*h;t[0]=l*u,t[4]=-c,t[8]=h*u,t[1]=f*c+y,t[5]=a*u,t[9]=d*c-p,t[2]=p*c-d,t[6]=o*u,t[10]=y*c+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Y0,e,Z0)}lookAt(e,t,n){let s=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Vi.crossVectors(n,Rn),Vi.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Vi.crossVectors(n,Rn)),Vi.normalize(),To.crossVectors(Rn,Vi),s[0]=Vi.x,s[4]=To.x,s[8]=Rn.x,s[1]=Vi.y,s[5]=To.y,s[9]=Rn.y,s[2]=Vi.z,s[6]=To.z,s[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],u=n[1],c=n[5],f=n[9],d=n[13],p=n[2],y=n[6],m=n[10],g=n[14],b=n[3],T=n[7],x=n[11],S=n[15],M=s[0],A=s[4],_=s[8],w=s[12],I=s[1],L=s[5],N=s[9],Y=s[13],j=s[2],G=s[6],$=s[10],Z=s[14],se=s[3],ue=s[7],D=s[11],H=s[15];return r[0]=a*M+o*I+l*j+h*se,r[4]=a*A+o*L+l*G+h*ue,r[8]=a*_+o*N+l*$+h*D,r[12]=a*w+o*Y+l*Z+h*H,r[1]=u*M+c*I+f*j+d*se,r[5]=u*A+c*L+f*G+d*ue,r[9]=u*_+c*N+f*$+d*D,r[13]=u*w+c*Y+f*Z+d*H,r[2]=p*M+y*I+m*j+g*se,r[6]=p*A+y*L+m*G+g*ue,r[10]=p*_+y*N+m*$+g*D,r[14]=p*w+y*Y+m*Z+g*H,r[3]=b*M+T*I+x*j+S*se,r[7]=b*A+T*L+x*G+S*ue,r[11]=b*_+T*N+x*$+S*D,r[15]=b*w+T*Y+x*Z+S*H,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],h=e[13],u=e[2],c=e[6],f=e[10],d=e[14],p=e[3],y=e[7],m=e[11],g=e[15],b=l*d-h*f,T=o*d-h*c,x=o*f-l*c,S=a*d-h*u,M=a*f-l*u,A=a*c-o*u;return t*(y*b-m*T+g*x)-n*(p*b-m*S+g*M)+s*(p*T-y*S+g*A)-r*(p*x-y*M+m*A)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],h=e[6],u=e[10];return t*(a*u-o*h)-n*(r*u-o*l)+s*(r*h-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],u=e[8],c=e[9],f=e[10],d=e[11],p=e[12],y=e[13],m=e[14],g=e[15],b=t*o-n*a,T=t*l-s*a,x=t*h-r*a,S=n*l-s*o,M=n*h-r*o,A=s*h-r*l,_=u*y-c*p,w=u*m-f*p,I=u*g-d*p,L=c*m-f*y,N=c*g-d*y,Y=f*g-d*m,j=b*Y-T*N+x*L+S*I-M*w+A*_;if(j===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/j;return e[0]=(o*Y-l*N+h*L)*G,e[1]=(s*N-n*Y-r*L)*G,e[2]=(y*A-m*M+g*S)*G,e[3]=(f*M-c*A-d*S)*G,e[4]=(l*I-a*Y-h*w)*G,e[5]=(t*Y-s*I+r*w)*G,e[6]=(m*x-p*A-g*T)*G,e[7]=(u*A-f*x+d*T)*G,e[8]=(a*N-o*I+h*_)*G,e[9]=(n*I-t*N-r*_)*G,e[10]=(p*M-y*x+g*b)*G,e[11]=(c*x-u*M-d*b)*G,e[12]=(o*w-a*L-l*_)*G,e[13]=(t*L-n*w+s*_)*G,e[14]=(y*T-p*S-m*b)*G,e[15]=(u*S-c*T+f*b)*G,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,h=r*a,u=r*o;return this.set(h*a+n,h*o-s*l,h*l+s*o,0,h*o+s*l,u*o+n,u*l-s*a,0,h*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,h=r+r,u=a+a,c=o+o,f=r*h,d=r*u,p=r*c,y=a*u,m=a*c,g=o*c,b=l*h,T=l*u,x=l*c,S=n.x,M=n.y,A=n.z;return s[0]=(1-(y+g))*S,s[1]=(d+x)*S,s[2]=(p-T)*S,s[3]=0,s[4]=(d-x)*M,s[5]=(1-(f+g))*M,s[6]=(m+b)*M,s[7]=0,s[8]=(p+T)*A,s[9]=(m-b)*A,s[10]=(1-(f+y))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ks.set(s[0],s[1],s[2]).length(),o=Ks.set(s[4],s[5],s[6]).length(),l=Ks.set(s[8],s[9],s[10]).length();r<0&&(a=-a),qn.copy(this);let h=1/a,u=1/o,c=1/l;return qn.elements[0]*=h,qn.elements[1]*=h,qn.elements[2]*=h,qn.elements[4]*=u,qn.elements[5]*=u,qn.elements[6]*=u,qn.elements[8]*=c,qn.elements[9]*=c,qn.elements[10]*=c,t.setFromRotationMatrix(qn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Jn,l=!1){let h=this.elements,u=2*r/(t-e),c=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),p,y;if(l)p=r/(a-r),y=a*r/(a-r);else if(o===Jn)p=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===pr)p=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=f,h[12]=0,h[1]=0,h[5]=c,h[9]=d,h[13]=0,h[2]=0,h[6]=0,h[10]=p,h[14]=y,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Jn,l=!1){let h=this.elements,u=2/(t-e),c=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),p,y;if(l)p=1/(a-r),y=a/(a-r);else if(o===Jn)p=-2/(a-r),y=-(a+r)/(a-r);else if(o===pr)p=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=0,h[12]=f,h[1]=0,h[5]=c,h[9]=0,h[13]=d,h[2]=0,h[6]=0,h[10]=p,h[14]=y,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Fl.prototype.isMatrix4=!0;var Qe=Fl,Ks=new P,qn=new Qe,Y0=new P(0,0,0),Z0=new P(1,1,1),Vi=new P,To=new P,Rn=new P,td=new Qe,nd=new un,pi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],u=s[9],c=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-c,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-c,d),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-st(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(st(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-c,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return td.makeRotationFromQuaternion(e),this.setFromRotationMatrix(td,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nd.setFromEuler(this),this.setFromQuaternion(nd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pi.DEFAULT_ORDER="XYZ";var va=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},K0=0,id=new P,Js=new un,bi=new Qe,wo=new P,ta=new P,J0=new P,$0=new un,sd=new P(1,0,0),rd=new P(0,1,0),ad=new P(0,0,1),od={type:"added"},j0={type:"removed"},$s={type:"childadded",child:null},dh={type:"childremoved",child:null},It=class i extends Qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=$n(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new pi,n=new un,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qe},normalMatrix:{value:new je}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new va,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Js.setFromAxisAngle(e,t),this.quaternion.multiply(Js),this}rotateOnWorldAxis(e,t){return Js.setFromAxisAngle(e,t),this.quaternion.premultiply(Js),this}rotateX(e){return this.rotateOnAxis(sd,e)}rotateY(e){return this.rotateOnAxis(rd,e)}rotateZ(e){return this.rotateOnAxis(ad,e)}translateOnAxis(e,t){return id.copy(e).applyQuaternion(this.quaternion),this.position.add(id.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(sd,e)}translateY(e){return this.translateOnAxis(rd,e)}translateZ(e){return this.translateOnAxis(ad,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?wo.copy(e):wo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ta.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(ta,wo,this.up):bi.lookAt(wo,ta,this.up),this.quaternion.setFromRotationMatrix(bi),s&&(bi.extractRotation(s.matrixWorld),Js.setFromRotationMatrix(bi),this.quaternion.premultiply(Js.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(od),$s.child=e,this.dispatchEvent($s),$s.child=null):Ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(j0),dh.child=e,this.dispatchEvent(dh),dh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(od),$s.child=e,this.dispatchEvent($s),$s.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,e,J0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,$0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,u=l.length;h<u;h++){let c=l[h];r(e.shapes,c)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),h=a(e.textures),u=a(e.images),c=a(e.shapes),f=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),u.length>0&&(n.images=u),c.length>0&&(n.shapes=c),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let h in o){let u=o[h];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};It.DEFAULT_UP=new P(0,1,0);It.DEFAULT_MATRIX_AUTO_UPDATE=!0;It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ke=class extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}},Q0={type:"move"},yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),g=this._getHandJoint(h,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=h.joints["index-finger-tip"],c=h.joints["thumb-tip"],f=u.position.distanceTo(c.position),d=.02,p=.005;h.inputState.pinching&&f>d+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&f<=d-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Q0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ke;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Sp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wi={h:0,s:0,l:0},Ao={h:0,s:0,l:0};function ph(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ce=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=it.workingColorSpace){if(e=ou(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ph(a,r,e+1/3),this.g=ph(a,r,e),this.b=ph(a,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,t=Pt){function n(r){r!==void 0&&parseFloat(r)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pt){let n=Sp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ci(e.r),this.g=Ci(e.g),this.b=Ci(e.b),this}copyLinearToSRGB(e){return this.r=fr(e.r),this.g=fr(e.g),this.b=fr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pt){return it.workingToColorSpace(hn.copy(this),e),Math.round(st(hn.r*255,0,255))*65536+Math.round(st(hn.g*255,0,255))*256+Math.round(st(hn.b*255,0,255))}getHexString(e=Pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(hn.copy(this),t);let n=hn.r,s=hn.g,r=hn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,h,u=(o+a)/2;if(o===a)l=0,h=0;else{let c=a-o;switch(h=u<=.5?c/(a+o):c/(2-a-o),a){case n:l=(s-r)/c+(s<r?6:0);break;case s:l=(r-n)/c+2;break;case r:l=(n-s)/c+4;break}l/=6}return e.h=l,e.s=h,e.l=u,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(hn.copy(this),t),e.r=hn.r,e.g=hn.g,e.b=hn.b,e}getStyle(e=Pt){it.workingToColorSpace(hn.copy(this),e);let t=hn.r,n=hn.g,s=hn.b;return e!==Pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Wi),this.setHSL(Wi.h+e,Wi.s+t,Wi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Wi),e.getHSL(Ao);let n=da(Wi.h,Ao.h,t),s=da(Wi.s,Ao.s,t),r=da(Wi.l,Ao.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new Ce;Ce.NAMES=Sp;var Ma=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ce(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ts=class extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pi,this.environmentIntensity=1,this.environmentRotation=new pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Yn=new P,Si=new P,mh=new P,Ei=new P,js=new P,Qs=new P,ld=new P,gh=new P,xh=new P,yh=new P,_h=new gt,vh=new gt,Mh=new gt,Ri=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Yn.subVectors(e,t),s.cross(Yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Yn.subVectors(s,t),Si.subVectors(n,t),mh.subVectors(e,t);let a=Yn.dot(Yn),o=Yn.dot(Si),l=Yn.dot(mh),h=Si.dot(Si),u=Si.dot(mh),c=a*h-o*o;if(c===0)return r.set(0,0,0),null;let f=1/c,d=(h*l-o*u)*f,p=(a*u-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ei.x),l.addScaledVector(a,Ei.y),l.addScaledVector(o,Ei.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return _h.setScalar(0),vh.setScalar(0),Mh.setScalar(0),_h.fromBufferAttribute(e,t),vh.fromBufferAttribute(e,n),Mh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(_h,r.x),a.addScaledVector(vh,r.y),a.addScaledVector(Mh,r.z),a}static isFrontFacing(e,t,n,s){return Yn.subVectors(n,t),Si.subVectors(e,t),Yn.cross(Si).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yn.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),Yn.cross(Si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;js.subVectors(s,n),Qs.subVectors(r,n),gh.subVectors(e,n);let l=js.dot(gh),h=Qs.dot(gh);if(l<=0&&h<=0)return t.copy(n);xh.subVectors(e,s);let u=js.dot(xh),c=Qs.dot(xh);if(u>=0&&c<=u)return t.copy(s);let f=l*c-u*h;if(f<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(js,a);yh.subVectors(e,r);let d=js.dot(yh),p=Qs.dot(yh);if(p>=0&&d<=p)return t.copy(r);let y=d*h-l*p;if(y<=0&&h>=0&&p<=0)return o=h/(h-p),t.copy(n).addScaledVector(Qs,o);let m=u*p-d*c;if(m<=0&&c-u>=0&&d-p>=0)return ld.subVectors(r,s),o=(c-u)/(c-u+(d-p)),t.copy(s).addScaledVector(ld,o);let g=1/(m+y+f);return a=y*g,o=f*g,t.copy(n).addScaledVector(js,a).addScaledVector(Qs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},In=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Zn):Zn.fromBufferAttribute(r,a),Zn.applyMatrix4(e.matrixWorld),this.expandByPoint(Zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ro.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ro.copy(n.boundingBox)),Ro.applyMatrix4(e.matrixWorld),this.union(Ro)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zn),Zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(na),Co.subVectors(this.max,na),er.subVectors(e.a,na),tr.subVectors(e.b,na),nr.subVectors(e.c,na),Xi.subVectors(tr,er),qi.subVectors(nr,tr),fs.subVectors(er,nr);let t=[0,-Xi.z,Xi.y,0,-qi.z,qi.y,0,-fs.z,fs.y,Xi.z,0,-Xi.x,qi.z,0,-qi.x,fs.z,0,-fs.x,-Xi.y,Xi.x,0,-qi.y,qi.x,0,-fs.y,fs.x,0];return!bh(t,er,tr,nr,Co)||(t=[1,0,0,0,1,0,0,0,1],!bh(t,er,tr,nr,Co))?!1:(Io.crossVectors(Xi,qi),t=[Io.x,Io.y,Io.z],bh(t,er,tr,nr,Co))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ti=[new P,new P,new P,new P,new P,new P,new P,new P],Zn=new P,Ro=new In,er=new P,tr=new P,nr=new P,Xi=new P,qi=new P,fs=new P,na=new P,Co=new P,Io=new P,ds=new P;function bh(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ds.fromArray(i,r);let o=s.x*Math.abs(ds.x)+s.y*Math.abs(ds.y)+s.z*Math.abs(ds.z),l=e.dot(ds),h=t.dot(ds),u=n.dot(ds);if(Math.max(-Math.max(l,h,u),Math.min(l,h,u))>o)return!1}return!0}var qt=new P,Po=new xe,eg=0,Lt=class extends Qn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:eg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=hl,this.updateRanges=[],this.gpuType=Ln,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Po.fromBufferAttribute(this,t),Po.applyMatrix3(e),this.setXY(t,Po.x,Po.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Kn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=_t(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Kn(t,this.array)),t}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Kn(t,this.array)),t}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Kn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Kn(t,this.array)),t}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),s=_t(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),s=_t(s,this.array),r=_t(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==hl&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}};var ba=class extends Lt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Sa=class extends Lt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ke=class extends Lt{constructor(e,t,n){super(new Float32Array(e),t,n)}},tg=new In,ia=new P,Sh=new P,vn=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):tg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ia.subVectors(e,this.center);let t=ia.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ia,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ia.copy(e.center).add(Sh)),this.expandByPoint(ia.copy(e.center).sub(Sh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ng=0,Fn=new Qe,Eh=new It,ir=new P,Cn=new In,sa=new In,nn=new P,xt=class i extends Qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=$n(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(w0(e)?Sa:ba)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Fn.makeRotationFromQuaternion(e),this.applyMatrix4(Fn),this}rotateX(e){return Fn.makeRotationX(e),this.applyMatrix4(Fn),this}rotateY(e){return Fn.makeRotationY(e),this.applyMatrix4(Fn),this}rotateZ(e){return Fn.makeRotationZ(e),this.applyMatrix4(Fn),this}translate(e,t,n){return Fn.makeTranslation(e,t,n),this.applyMatrix4(Fn),this}scale(e,t,n){return Fn.makeScale(e,t,n),this.applyMatrix4(Fn),this}lookAt(e){return Eh.lookAt(e),Eh.updateMatrix(),this.applyMatrix4(Eh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ir).negate(),this.translate(ir.x,ir.y,ir.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ke(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new In);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];sa.setFromBufferAttribute(o),this.morphTargetsRelative?(nn.addVectors(Cn.min,sa.min),Cn.expandByPoint(nn),nn.addVectors(Cn.max,sa.max),Cn.expandByPoint(nn)):(Cn.expandByPoint(sa.min),Cn.expandByPoint(sa.max))}Cn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)nn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(nn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let h=0,u=o.count;h<u;h++)nn.fromBufferAttribute(o,h),l&&(ir.fromBufferAttribute(e,h),nn.add(ir)),s=Math.max(s,n.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Lt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[];for(let _=0;_<n.count;_++)o[_]=new P,l[_]=new P;let h=new P,u=new P,c=new P,f=new xe,d=new xe,p=new xe,y=new P,m=new P;function g(_,w,I){h.fromBufferAttribute(n,_),u.fromBufferAttribute(n,w),c.fromBufferAttribute(n,I),f.fromBufferAttribute(r,_),d.fromBufferAttribute(r,w),p.fromBufferAttribute(r,I),u.sub(h),c.sub(h),d.sub(f),p.sub(f);let L=1/(d.x*p.y-p.x*d.y);isFinite(L)&&(y.copy(u).multiplyScalar(p.y).addScaledVector(c,-d.y).multiplyScalar(L),m.copy(c).multiplyScalar(d.x).addScaledVector(u,-p.x).multiplyScalar(L),o[_].add(y),o[w].add(y),o[I].add(y),l[_].add(m),l[w].add(m),l[I].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let _=0,w=b.length;_<w;++_){let I=b[_],L=I.start,N=I.count;for(let Y=L,j=L+N;Y<j;Y+=3)g(e.getX(Y+0),e.getX(Y+1),e.getX(Y+2))}let T=new P,x=new P,S=new P,M=new P;function A(_){S.fromBufferAttribute(s,_),M.copy(S);let w=o[_];T.copy(w),T.sub(S.multiplyScalar(S.dot(w))).normalize(),x.crossVectors(M,w);let L=x.dot(l[_])<0?-1:1;a.setXYZW(_,T.x,T.y,T.z,L)}for(let _=0,w=b.length;_<w;++_){let I=b[_],L=I.start,N=I.count;for(let Y=L,j=L+N;Y<j;Y+=3)A(e.getX(Y+0)),A(e.getX(Y+1)),A(e.getX(Y+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Lt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new P,r=new P,a=new P,o=new P,l=new P,h=new P,u=new P,c=new P;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),y=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,m),u.subVectors(a,r),c.subVectors(s,r),u.cross(c),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,y),h.fromBufferAttribute(n,m),o.add(u),l.add(u),h.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,h.x,h.y,h.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),c.subVectors(s,r),u.cross(c),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)nn.fromBufferAttribute(e,t),nn.normalize(),e.setXYZ(t,nn.x,nn.y,nn.z)}toNonIndexed(){function e(o,l){let h=o.array,u=o.itemSize,c=o.normalized,f=new h.constructor(l.length*u),d=0,p=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?d=l[y]*o.data.stride+o.offset:d=l[y]*u;for(let g=0;g<u;g++)f[p++]=h[d++]}return new Lt(f,u,c)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=e(l,n);t.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let u=0,c=h.length;u<c;u++){let f=h[u],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let h=n[l];e.data.attributes[l]=h.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],u=[];for(let c=0,f=h.length;c<f;c++){let d=h[c];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(t))}let r=e.morphAttributes;for(let h in r){let u=[],c=r[h];for(let f=0,d=c.length;f<d;f++)u.push(c[f].clone(t));this.morphAttributes[h]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,u=a.length;h<u;h++){let c=a[h];this.addGroup(c.start,c.count,c.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ws=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=hl,this.updateRanges=[],this.version=0,this.uuid=$n()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$n()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$n()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},xn=new P,Ji=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix4(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyNormalMatrix(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.transformDirection(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Kn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=_t(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Kn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Kn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Kn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Kn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),s=_t(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),s=_t(s,this.array),r=_t(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ya("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Lt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ya("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ig=0,sn=class extends Qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ig++}),this.uuid=$n(),this.name="",this.type="Material",this.blending=vs,this.side=jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tl,this.blendDst=nl,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=Ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gs,this.stencilZFail=gs,this.stencilZPass=gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==vs&&(n.blending=this.blending),this.side!==jn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==tl&&(n.blendSrc=this.blendSrc),this.blendDst!==nl&&(n.blendDst=this.blendDst),this.blendEquation!==Ki&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ms&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Hh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==gs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==gs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ce().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new xe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xe().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},_r=class extends sn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},sr,ra=new P,rr=new P,ar=new P,or=new xe,aa=new xe,Ep=new Qe,Lo=new P,oa=new P,Do=new P,cd=new xe,Th=new xe,hd=new xe,Ea=class extends It{constructor(e=new _r){if(super(),this.isSprite=!0,this.type="Sprite",sr===void 0){sr=new xt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ws(t,5);sr.setIndex([0,1,2,0,2,3]),sr.setAttribute("position",new Ji(n,3,0,!1)),sr.setAttribute("uv",new Ji(n,2,3,!1))}this.geometry=sr,this.material=e,this.center=new xe(.5,.5),this.count=1}raycast(e,t){e.camera===null&&Ze('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),rr.setFromMatrixScale(this.matrixWorld),Ep.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ar.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&rr.multiplyScalar(-ar.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;No(Lo.set(-.5,-.5,0),ar,a,rr,s,r),No(oa.set(.5,-.5,0),ar,a,rr,s,r),No(Do.set(.5,.5,0),ar,a,rr,s,r),cd.set(0,0),Th.set(1,0),hd.set(1,1);let o=e.ray.intersectTriangle(Lo,oa,Do,!1,ra);if(o===null&&(No(oa.set(-.5,.5,0),ar,a,rr,s,r),Th.set(0,1),o=e.ray.intersectTriangle(Lo,Do,oa,!1,ra),o===null))return;let l=e.ray.origin.distanceTo(ra);l<e.near||l>e.far||t.push({distance:l,point:ra.clone(),uv:Ri.getInterpolation(ra,Lo,oa,Do,cd,Th,hd,new xe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function No(i,e,t,n,s,r){or.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(aa.x=r*or.x-s*or.y,aa.y=s*or.x+r*or.y):aa.copy(or),i.copy(e),i.x+=aa.x,i.y+=aa.y,i.applyMatrix4(Ep)}var wi=new P,wh=new P,Uo=new P,Yi=new P,Ah=new P,Fo=new P,Rh=new P,As=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wi.copy(this.origin).addScaledVector(this.direction,t),wi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){wh.copy(e).add(t).multiplyScalar(.5),Uo.copy(t).sub(e).normalize(),Yi.copy(this.origin).sub(wh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Uo),o=Yi.dot(this.direction),l=-Yi.dot(Uo),h=Yi.lengthSq(),u=Math.abs(1-a*a),c,f,d,p;if(u>0)if(c=a*l-o,f=a*o-l,p=r*u,c>=0)if(f>=-p)if(f<=p){let y=1/u;c*=y,f*=y,d=c*(c+a*f+2*o)+f*(a*c+f+2*l)+h}else f=r,c=Math.max(0,-(a*f+o)),d=-c*c+f*(f+2*l)+h;else f=-r,c=Math.max(0,-(a*f+o)),d=-c*c+f*(f+2*l)+h;else f<=-p?(c=Math.max(0,-(-a*r+o)),f=c>0?-r:Math.min(Math.max(-r,-l),r),d=-c*c+f*(f+2*l)+h):f<=p?(c=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+h):(c=Math.max(0,-(a*r+o)),f=c>0?r:Math.min(Math.max(-r,-l),r),d=-c*c+f*(f+2*l)+h);else f=a>0?-r:r,c=Math.max(0,-(a*f+o)),d=-c*c+f*(f+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,c),s&&s.copy(wh).addScaledVector(Uo,f),d}intersectSphere(e,t){wi.subVectors(e.center,this.origin);let n=wi.dot(this.direction),s=wi.dot(wi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,h=1/this.direction.x,u=1/this.direction.y,c=1/this.direction.z,f=this.origin;return h>=0?(n=(e.min.x-f.x)*h,s=(e.max.x-f.x)*h):(n=(e.max.x-f.x)*h,s=(e.min.x-f.x)*h),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),c>=0?(o=(e.min.z-f.z)*c,l=(e.max.z-f.z)*c):(o=(e.max.z-f.z)*c,l=(e.min.z-f.z)*c),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,wi)!==null}intersectTriangle(e,t,n,s,r){Ah.subVectors(t,e),Fo.subVectors(n,e),Rh.crossVectors(Ah,Fo);let a=this.direction.dot(Rh),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Yi.subVectors(this.origin,e);let l=o*this.direction.dot(Fo.crossVectors(Yi,Fo));if(l<0)return null;let h=o*this.direction.dot(Ah.cross(Yi));if(h<0||l+h>a)return null;let u=-o*Yi.dot(Rh);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Je=class extends sn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=Ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ud=new Qe,ps=new As,Oo=new vn,fd=new P,Bo=new P,zo=new P,ko=new P,Ch=new P,Ho=new P,dd=new P,Go=new P,z=class extends It{constructor(e=new xt,t=new Je){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Ho.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let u=o[l],c=r[l];u!==0&&(Ch.fromBufferAttribute(c,e),a?Ho.addScaledVector(Ch,u):Ho.addScaledVector(Ch.sub(t),u))}t.add(Ho)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Oo.copy(n.boundingSphere),Oo.applyMatrix4(r),ps.copy(e.ray).recast(e.near),!(Oo.containsPoint(ps.origin)===!1&&(ps.intersectSphere(Oo,fd)===null||ps.origin.distanceToSquared(fd)>(e.far-e.near)**2))&&(ud.copy(r).invert(),ps.copy(e.ray).applyMatrix4(ud),!(n.boundingBox!==null&&ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ps)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,c=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,y=f.length;p<y;p++){let m=f[p],g=a[m.materialIndex],b=Math.max(m.start,d.start),T=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let x=b,S=T;x<S;x+=3){let M=o.getX(x),A=o.getX(x+1),_=o.getX(x+2);s=Vo(this,g,e,n,h,u,c,M,A,_),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(o.count,d.start+d.count);for(let m=p,g=y;m<g;m+=3){let b=o.getX(m),T=o.getX(m+1),x=o.getX(m+2);s=Vo(this,a,e,n,h,u,c,b,T,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,y=f.length;p<y;p++){let m=f[p],g=a[m.materialIndex],b=Math.max(m.start,d.start),T=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let x=b,S=T;x<S;x+=3){let M=x,A=x+1,_=x+2;s=Vo(this,g,e,n,h,u,c,M,A,_),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let m=p,g=y;m<g;m+=3){let b=m,T=m+1,x=m+2;s=Vo(this,a,e,n,h,u,c,b,T,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function sg(i,e,t,n,s,r,a,o){let l;if(e.side===$t?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===jn,o),l===null)return null;Go.copy(o),Go.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(Go);return h<t.near||h>t.far?null:{distance:h,point:Go.clone(),object:i}}function Vo(i,e,t,n,s,r,a,o,l,h){i.getVertexPosition(o,Bo),i.getVertexPosition(l,zo),i.getVertexPosition(h,ko);let u=sg(i,e,t,n,Bo,zo,ko,dd);if(u){let c=new P;Ri.getBarycoord(dd,Bo,zo,ko,c),s&&(u.uv=Ri.getInterpolatedAttribute(s,o,l,h,c,new xe)),r&&(u.uv1=Ri.getInterpolatedAttribute(r,o,l,h,c,new xe)),a&&(u.normal=Ri.getInterpolatedAttribute(a,o,l,h,c,new P),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c:h,normal:new P,materialIndex:0};Ri.getNormal(Bo,zo,ko,f.normal),u.face=f,u.barycoord=c}return u}var la=new gt,pd=new gt,md=new gt,rg=new gt,gd=new Qe,Wo=new P,Ih=new vn,xd=new Qe,Ph=new As,Rs=class extends z{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=zh,this.bindMatrix=new Qe,this.bindMatrixInverse=new Qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new In),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Wo),this.boundingBox.expandByPoint(Wo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new vn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Wo),this.boundingSphere.expandByPoint(Wo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ih.copy(this.boundingSphere),Ih.applyMatrix4(s),e.ray.intersectsSphere(Ih)!==!1&&(xd.copy(s).invert(),Ph.copy(e.ray).applyMatrix4(xd),!(this.boundingBox!==null&&Ph.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ph)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new gt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===zh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ap?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ge("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;pd.fromBufferAttribute(s.attributes.skinIndex,e),md.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(la.copy(t),t.set(0,0,0,0)):(la.set(...t,1),t.set(0,0,0)),la.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=md.getComponent(r);if(a!==0){let o=pd.getComponent(r);gd.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(rg.copy(la).applyMatrix4(gd),a)}}return t.isVector4&&(t.w=la.w),t.applyMatrix4(this.bindMatrixInverse)}},vr=class extends It{constructor(){super(),this.isBone=!0,this.type="Bone"}},$i=class extends Kt{constructor(e=null,t=1,n=1,s,r,a,o,l,h=Ut,u=Ut,c,f){super(null,a,o,l,h,u,s,r,c,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},yd=new Qe,ag=new Qe,Ta=class i{constructor(e=[],t=[]){this.uuid=$n(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ge("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:ag;yd.multiplyMatrices(o,t[r]),yd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new $i(t,e,e,Dn,Ln);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Ge("Skeleton: No bone found with UUID:",r),a=new vr),this.bones.push(a),this.boneInverses.push(new Qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},ji=class extends Lt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},lr=new Qe,_d=new Qe,Xo=[],vd=new In,og=new Qe,ca=new z,ha=new vn,wa=class extends z{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ji(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,og)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new In),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,lr),vd.copy(e.boundingBox).applyMatrix4(lr),this.boundingBox.union(vd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,lr),ha.copy(e.boundingSphere).applyMatrix4(lr),this.boundingSphere.union(ha)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ca.geometry=this.geometry,ca.material=this.material,ca.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ha.copy(this.boundingSphere),ha.applyMatrix4(n),e.ray.intersectsSphere(ha)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,lr),_d.multiplyMatrices(n,lr),ca.matrixWorld=_d,ca.raycast(e,Xo);for(let a=0,o=Xo.length;a<o;a++){let l=Xo[a];l.instanceId=r,l.object=this,t.push(l)}Xo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ji(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new $i(new Float32Array(s*this.count),s,this.count,Wl,Ln));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<n.length;h++)a+=n[h];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Lh=new P,lg=new P,cg=new je,hi=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Lh.subVectors(n,t).cross(lg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Lh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||cg.getNormalMatrix(e),s=this.coplanarPoint(Lh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ms=new vn,hg=new xe(.5,.5),qo=new P,Mr=class{constructor(e=new hi,t=new hi,n=new hi,s=new hi,r=new hi,a=new hi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Jn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],h=r[3],u=r[4],c=r[5],f=r[6],d=r[7],p=r[8],y=r[9],m=r[10],g=r[11],b=r[12],T=r[13],x=r[14],S=r[15];if(s[0].setComponents(h-a,d-u,g-p,S-b).normalize(),s[1].setComponents(h+a,d+u,g+p,S+b).normalize(),s[2].setComponents(h+o,d+c,g+y,S+T).normalize(),s[3].setComponents(h-o,d-c,g-y,S-T).normalize(),n)s[4].setComponents(l,f,m,x).normalize(),s[5].setComponents(h-l,d-f,g-m,S-x).normalize();else if(s[4].setComponents(h-l,d-f,g-m,S-x).normalize(),t===Jn)s[5].setComponents(h+l,d+f,g+m,S+x).normalize();else if(t===pr)s[5].setComponents(l,f,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(e){ms.center.set(0,0,0);let t=hg.distanceTo(e.center);return ms.radius=.7071067811865476+t,ms.applyMatrix4(e.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(qo.x=s.normal.x>0?e.max.x:e.min.x,qo.y=s.normal.y>0?e.max.y:e.min.y,qo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(qo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var br=class extends sn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},pl=new P,ml=new P,Md=new Qe,ua=new As,Yo=new vn,Dh=new P,bd=new P,Cs=class extends It{constructor(e=new xt,t=new br){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)pl.fromBufferAttribute(t,s-1),ml.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=pl.distanceTo(ml);e.setAttribute("lineDistance",new Ke(n,1))}else Ge("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yo.copy(n.boundingSphere),Yo.applyMatrix4(s),Yo.radius+=r,e.ray.intersectsSphere(Yo)===!1)return;Md.copy(s).invert(),ua.copy(e.ray).applyMatrix4(Md);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let y=d,m=p-1;y<m;y+=h){let g=u.getX(y),b=u.getX(y+1),T=Zo(this,e,ua,l,g,b,y);T&&t.push(T)}if(this.isLineLoop){let y=u.getX(p-1),m=u.getX(d),g=Zo(this,e,ua,l,y,m,p-1);g&&t.push(g)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let y=d,m=p-1;y<m;y+=h){let g=Zo(this,e,ua,l,y,y+1,y);g&&t.push(g)}if(this.isLineLoop){let y=Zo(this,e,ua,l,p-1,d,p-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Zo(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(pl.fromBufferAttribute(o,s),ml.fromBufferAttribute(o,r),t.distanceSqToSegment(pl,ml,Dh,bd)>n)return;Dh.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(Dh);if(!(h<e.near||h>e.far))return{distance:h,point:bd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Sd=new P,Ed=new P,Aa=class extends Cs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Sd.fromBufferAttribute(t,s),Ed.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Sd.distanceTo(Ed);e.setAttribute("lineDistance",new Ke(n,1))}else Ge("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ra=class extends Cs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Sr=class extends sn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Td=new Qe,Gh=new As,Ko=new vn,Jo=new P,Is=class extends It{constructor(e=new xt,t=new Sr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ko.copy(n.boundingSphere),Ko.applyMatrix4(s),Ko.radius+=r,e.ray.intersectsSphere(Ko)===!1)return;Td.copy(s).invert(),Gh.copy(e.ray).applyMatrix4(Td);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=n.index,c=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let p=f,y=d;p<y;p++){let m=h.getX(p);Jo.fromBufferAttribute(c,m),wd(Jo,m,l,s,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=f,y=d;p<y;p++)Jo.fromBufferAttribute(c,p),wd(Jo,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function wd(i,e,t,n,s,r,a){let o=Gh.distanceSqToPoint(i);if(o<t){let l=new P;Gh.closestPointToPoint(i,l),l.applyMatrix4(n);let h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ca=class extends Kt{constructor(e=[],t=ss,n,s,r,a,o,l,h,u){super(e,t,n,s,r,a,o,l,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Qi=class extends Kt{constructor(e,t,n,s,r,a,o,l,h){super(e,t,n,s,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ii=class extends Kt{constructor(e,t,n=ni,s,r,a,o=Ut,l=Ut,h,u=di,c=1){if(u!==di&&u!==rs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:c};super(f,s,r,a,o,l,u,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new xr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},gl=class extends Ii{constructor(e,t=ni,n=ss,s,r,a=Ut,o=Ut,l,h=di){let u={width:e,height:e,depth:1},c=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,h),this.image=c,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ia=class extends Kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ut=class i extends xt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],u=[],c=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ke(h,3)),this.setAttribute("normal",new Ke(u,3)),this.setAttribute("uv",new Ke(c,2));function p(y,m,g,b,T,x,S,M,A,_,w){let I=x/A,L=S/_,N=x/2,Y=S/2,j=M/2,G=A+1,$=_+1,Z=0,se=0,ue=new P;for(let D=0;D<$;D++){let H=D*L-Y;for(let U=0;U<G;U++){let ne=U*I-N;ue[y]=ne*b,ue[m]=H*T,ue[g]=j,h.push(ue.x,ue.y,ue.z),ue[y]=0,ue[m]=0,ue[g]=M>0?1:-1,u.push(ue.x,ue.y,ue.z),c.push(U/A),c.push(1-D/_),Z+=1}}for(let D=0;D<_;D++)for(let H=0;H<A;H++){let U=f+H+G*D,ne=f+H+G*(D+1),ye=f+(H+1)+G*(D+1),De=f+(H+1)+G*D;l.push(U,ne,De),l.push(ne,ye,De),se+=6}o.addGroup(d,se,w),d+=se,f+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Ps=class i extends xt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],h=[],u=t/2,c=Math.PI/2*e,f=t,d=2*c+f,p=n*2+r,y=s+1,m=new P,g=new P;for(let b=0;b<=p;b++){let T=0,x=0,S=0,M=0;if(b<=n){let w=b/n,I=w*Math.PI/2;x=-u-e*Math.cos(I),S=e*Math.sin(I),M=-e*Math.cos(I),T=w*c}else if(b<=n+r){let w=(b-n)/r;x=-u+w*t,S=e,M=0,T=c+w*f}else{let w=(b-n-r)/n,I=w*Math.PI/2;x=u+e*Math.sin(I),S=e*Math.cos(I),M=e*Math.sin(I),T=c+f+w*c}let A=Math.max(0,Math.min(1,T/d)),_=0;b===0?_=.5/s:b===p&&(_=-.5/s);for(let w=0;w<=s;w++){let I=w/s,L=I*Math.PI*2,N=Math.sin(L),Y=Math.cos(L);g.x=-S*Y,g.y=x,g.z=S*N,o.push(g.x,g.y,g.z),m.set(-S*Y,M,S*N),m.normalize(),l.push(m.x,m.y,m.z),h.push(I+_,A)}if(b>0){let w=(b-1)*y;for(let I=0;I<s;I++){let L=w+I,N=w+I+1,Y=b*y+I,j=b*y+I+1;a.push(L,N,Y),a.push(N,j,Y)}}}this.setIndex(a),this.setAttribute("position",new Ke(o,3)),this.setAttribute("normal",new Ke(l,3)),this.setAttribute("uv",new Ke(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Pi=class i extends xt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],h=new P,u=new xe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let c=0,f=3;c<=t;c++,f+=3){let d=n+c/t*s;h.x=e*Math.cos(d),h.y=e*Math.sin(d),a.push(h.x,h.y,h.z),o.push(0,0,1),u.x=(a[f]/e+1)/2,u.y=(a[f+1]/e+1)/2,l.push(u.x,u.y)}for(let c=1;c<=t;c++)r.push(c,c+1,0);this.setIndex(r),this.setAttribute("position",new Ke(a,3)),this.setAttribute("normal",new Ke(o,3)),this.setAttribute("uv",new Ke(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},$e=class i extends xt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let u=[],c=[],f=[],d=[],p=0,y=[],m=n/2,g=0;b(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(f,3)),this.setAttribute("uv",new Ke(d,2));function b(){let x=new P,S=new P,M=0,A=(t-e)/n;for(let _=0;_<=r;_++){let w=[],I=_/r,L=I*(t-e)+e;for(let N=0;N<=s;N++){let Y=N/s,j=Y*l+o,G=Math.sin(j),$=Math.cos(j);S.x=L*G,S.y=-I*n+m,S.z=L*$,c.push(S.x,S.y,S.z),x.set(G,A,$).normalize(),f.push(x.x,x.y,x.z),d.push(Y,1-I),w.push(p++)}y.push(w)}for(let _=0;_<s;_++)for(let w=0;w<r;w++){let I=y[w][_],L=y[w+1][_],N=y[w+1][_+1],Y=y[w][_+1];(e>0||w!==0)&&(u.push(I,L,Y),M+=3),(t>0||w!==r-1)&&(u.push(L,N,Y),M+=3)}h.addGroup(g,M,0),g+=M}function T(x){let S=p,M=new xe,A=new P,_=0,w=x===!0?e:t,I=x===!0?1:-1;for(let N=1;N<=s;N++)c.push(0,m*I,0),f.push(0,I,0),d.push(.5,.5),p++;let L=p;for(let N=0;N<=s;N++){let j=N/s*l+o,G=Math.cos(j),$=Math.sin(j);A.x=w*$,A.y=m*I,A.z=w*G,c.push(A.x,A.y,A.z),f.push(0,I,0),M.x=G*.5+.5,M.y=$*.5*I+.5,d.push(M.x,M.y),p++}for(let N=0;N<s;N++){let Y=S+N,j=L+N;x===!0?u.push(j,j+1,Y):u.push(j+1,j,Y),_+=3}h.addGroup(g,_,x===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},rn=class i extends $e{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Er=class i extends xt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),h(n),u(),this.setAttribute("position",new Ke(r,3)),this.setAttribute("normal",new Ke(r.slice(),3)),this.setAttribute("uv",new Ke(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let T=new P,x=new P,S=new P;for(let M=0;M<t.length;M+=3)d(t[M+0],T),d(t[M+1],x),d(t[M+2],S),l(T,x,S,b)}function l(b,T,x,S){let M=S+1,A=[];for(let _=0;_<=M;_++){A[_]=[];let w=b.clone().lerp(x,_/M),I=T.clone().lerp(x,_/M),L=M-_;for(let N=0;N<=L;N++)N===0&&_===M?A[_][N]=w:A[_][N]=w.clone().lerp(I,N/L)}for(let _=0;_<M;_++)for(let w=0;w<2*(M-_)-1;w++){let I=Math.floor(w/2);w%2===0?(f(A[_][I+1]),f(A[_+1][I]),f(A[_][I])):(f(A[_][I+1]),f(A[_+1][I+1]),f(A[_+1][I]))}}function h(b){let T=new P;for(let x=0;x<r.length;x+=3)T.x=r[x+0],T.y=r[x+1],T.z=r[x+2],T.normalize().multiplyScalar(b),r[x+0]=T.x,r[x+1]=T.y,r[x+2]=T.z}function u(){let b=new P;for(let T=0;T<r.length;T+=3){b.x=r[T+0],b.y=r[T+1],b.z=r[T+2];let x=m(b)/2/Math.PI+.5,S=g(b)/Math.PI+.5;a.push(x,1-S)}p(),c()}function c(){for(let b=0;b<a.length;b+=6){let T=a[b+0],x=a[b+2],S=a[b+4],M=Math.max(T,x,S),A=Math.min(T,x,S);M>.9&&A<.1&&(T<.2&&(a[b+0]+=1),x<.2&&(a[b+2]+=1),S<.2&&(a[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function d(b,T){let x=b*3;T.x=e[x+0],T.y=e[x+1],T.z=e[x+2]}function p(){let b=new P,T=new P,x=new P,S=new P,M=new xe,A=new xe,_=new xe;for(let w=0,I=0;w<r.length;w+=9,I+=6){b.set(r[w+0],r[w+1],r[w+2]),T.set(r[w+3],r[w+4],r[w+5]),x.set(r[w+6],r[w+7],r[w+8]),M.set(a[I+0],a[I+1]),A.set(a[I+2],a[I+3]),_.set(a[I+4],a[I+5]),S.copy(b).add(T).add(x).divideScalar(3);let L=m(S);y(M,I+0,b,L),y(A,I+2,T,L),y(_,I+4,x,L)}}function y(b,T,x,S){S<0&&b.x===1&&(a[T]=b.x-1),x.x===0&&x.z===0&&(a[T]=S/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function g(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Tr=class i extends Er{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ge("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,h;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),h=n[s]-a,h<0)o=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(a-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new xe:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,s=[],r=[],a=[],o=new P,l=new Qe;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new P)}r[0]=new P,a[0]=new P;let h=Number.MAX_VALUE,u=Math.abs(s[0].x),c=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=h&&(h=u,n.set(1,0,0)),c<=h&&(h=c,n.set(0,1,0)),f<=h&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(st(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(st(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Pa=class extends Bn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new xe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),c=Math.sin(this.aRotation),f=l-this.aX,d=h-this.aY;l=f*u-d*c+this.aX,h=f*c+d*u+this.aY}return n.set(l,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},xl=class extends Pa{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function lu(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,h){s(a,o,h*(o-r),h*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,h,u,c){let f=(a-r)/h-(o-r)/(h+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+c)+(l-o)/c;f*=u,d*=u,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Ad=new P,Rd=new P,Nh=new lu,Uh=new lu,Fh=new lu,wr=class extends Bn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new P){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let h,u;this.closed||o>0?h=s[(o-1)%r]:(Rd.subVectors(s[0],s[1]).add(s[0]),h=Rd);let c=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Ad.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Ad),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(h.distanceToSquared(c),d),y=Math.pow(c.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);y<1e-4&&(y=1),p<1e-4&&(p=y),m<1e-4&&(m=y),Nh.initNonuniformCatmullRom(h.x,c.x,f.x,u.x,p,y,m),Uh.initNonuniformCatmullRom(h.y,c.y,f.y,u.y,p,y,m),Fh.initNonuniformCatmullRom(h.z,c.z,f.z,u.z,p,y,m)}else this.curveType==="catmullrom"&&(Nh.initCatmullRom(h.x,c.x,f.x,u.x,this.tension),Uh.initCatmullRom(h.y,c.y,f.y,u.y,this.tension),Fh.initCatmullRom(h.z,c.z,f.z,u.z,this.tension));return n.set(Nh.calc(l),Uh.calc(l),Fh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Cd(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function ug(i,e){let t=1-i;return t*t*e}function fg(i,e){return 2*(1-i)*i*e}function dg(i,e){return i*i*e}function pa(i,e,t,n){return ug(i,e)+fg(i,t)+dg(i,n)}function pg(i,e){let t=1-i;return t*t*t*e}function mg(i,e){let t=1-i;return 3*t*t*i*e}function gg(i,e){return 3*(1-i)*i*i*e}function xg(i,e){return i*i*i*e}function ma(i,e,t,n,s){return pg(i,e)+mg(i,t)+gg(i,n)+xg(i,s)}var yl=class extends Bn{constructor(e=new xe,t=new xe,n=new xe,s=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new xe){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ma(e,s.x,r.x,a.x,o.x),ma(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_l=class extends Bn{constructor(e=new P,t=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ma(e,s.x,r.x,a.x,o.x),ma(e,s.y,r.y,a.y,o.y),ma(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},vl=class extends Bn{constructor(e=new xe,t=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new xe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ml=class extends Bn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bl=class extends Bn{constructor(e=new xe,t=new xe,n=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new xe){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(pa(e,s.x,r.x,a.x),pa(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},La=class extends Bn{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(pa(e,s.x,r.x,a.x),pa(e,s.y,r.y,a.y),pa(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sl=class extends Bn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new xe){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],h=s[a],u=s[a>s.length-2?s.length-1:a+1],c=s[a>s.length-3?s.length-1:a+2];return n.set(Cd(o,l.x,h.x,u.x,c.x),Cd(o,l.y,h.y,u.y,c.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new xe().fromArray(s))}return this}},yg=Object.freeze({__proto__:null,ArcCurve:xl,CatmullRomCurve3:wr,CubicBezierCurve:yl,CubicBezierCurve3:_l,EllipseCurve:Pa,LineCurve:vl,LineCurve3:Ml,QuadraticBezierCurve:bl,QuadraticBezierCurve3:La,SplineCurve:Sl});var Ar=class i extends Er{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Da=class i extends xt{constructor(e=[new xe(0,-.5),new xe(.5,0),new xe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=st(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],h=[],u=1/t,c=new P,f=new xe,d=new P,p=new P,y=new P,m=0,g=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:m=e[b+1].x-e[b].x,g=e[b+1].y-e[b].y,d.x=g*1,d.y=-m,d.z=g*0,y.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(y.x,y.y,y.z);break;default:m=e[b+1].x-e[b].x,g=e[b+1].y-e[b].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),l.push(d.x,d.y,d.z),y.copy(p)}for(let b=0;b<=t;b++){let T=n+b*u*s,x=Math.sin(T),S=Math.cos(T);for(let M=0;M<=e.length-1;M++){c.x=e[M].x*x,c.y=e[M].y,c.z=e[M].x*S,a.push(c.x,c.y,c.z),f.x=b/t,f.y=M/(e.length-1),o.push(f.x,f.y);let A=l[3*M+0]*x,_=l[3*M+1],w=l[3*M+0]*S;h.push(A,_,w)}}for(let b=0;b<t;b++)for(let T=0;T<e.length-1;T++){let x=T+b*e.length,S=x,M=x+e.length,A=x+e.length+1,_=x+1;r.push(S,M,_),r.push(A,_,M)}this.setIndex(r),this.setAttribute("position",new Ke(a,3)),this.setAttribute("uv",new Ke(o,2)),this.setAttribute("normal",new Ke(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Mn=class i extends Er{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},es=class i extends xt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),h=o+1,u=l+1,c=e/o,f=t/l,d=[],p=[],y=[],m=[];for(let g=0;g<u;g++){let b=g*f-a;for(let T=0;T<h;T++){let x=T*c-r;p.push(x,-b,0),y.push(0,0,1),m.push(T/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let b=0;b<o;b++){let T=b+h*g,x=b+h*(g+1),S=b+1+h*(g+1),M=b+1+h*g;d.push(T,x,M),d.push(x,S,M)}this.setIndex(d),this.setAttribute("position",new Ke(p,3)),this.setAttribute("normal",new Ke(y,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},zn=class i extends xt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],h=[],u=[],c=e,f=(t-e)/s,d=new P,p=new xe;for(let y=0;y<=s;y++){for(let m=0;m<=n;m++){let g=r+m/n*a;d.x=c*Math.cos(g),d.y=c*Math.sin(g),l.push(d.x,d.y,d.z),h.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,u.push(p.x,p.y)}c+=f}for(let y=0;y<s;y++){let m=y*(n+1);for(let g=0;g<n;g++){let b=g+m,T=b,x=b+n+1,S=b+n+2,M=b+1;o.push(T,x,M),o.push(x,S,M)}}this.setIndex(o),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var ot=class i extends xt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),h=0,u=[],c=new P,f=new P,d=[],p=[],y=[],m=[];for(let g=0;g<=n;g++){let b=[],T=g/n,x=a+T*o,S=e*Math.cos(x),M=Math.sqrt(e*e-S*S),A=0;g===0&&a===0?A=.5/t:g===n&&l===Math.PI&&(A=-.5/t);for(let _=0;_<=t;_++){let w=_/t,I=s+w*r;c.x=-M*Math.cos(I),c.y=S,c.z=M*Math.sin(I),p.push(c.x,c.y,c.z),f.copy(c).normalize(),y.push(f.x,f.y,f.z),m.push(w+A,1-T),b.push(h++)}u.push(b)}for(let g=0;g<n;g++)for(let b=0;b<t;b++){let T=u[g][b+1],x=u[g][b],S=u[g+1][b],M=u[g+1][b+1];(g!==0||a>0)&&d.push(T,x,M),(g!==n-1||l<Math.PI)&&d.push(x,S,M)}this.setIndex(d),this.setAttribute("position",new Ke(p,3)),this.setAttribute("normal",new Ke(y,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Vt=class i extends xt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],h=[],u=[],c=[],f=new P,d=new P,p=new P;for(let y=0;y<=n;y++){let m=a+y/n*o;for(let g=0;g<=s;g++){let b=g/s*r;d.x=(e+t*Math.cos(m))*Math.cos(b),d.y=(e+t*Math.cos(m))*Math.sin(b),d.z=t*Math.sin(m),h.push(d.x,d.y,d.z),f.x=e*Math.cos(b),f.y=e*Math.sin(b),p.subVectors(d,f).normalize(),u.push(p.x,p.y,p.z),c.push(g/s),c.push(y/n)}}for(let y=1;y<=n;y++)for(let m=1;m<=s;m++){let g=(s+1)*y+m-1,b=(s+1)*(y-1)+m-1,T=(s+1)*(y-1)+m,x=(s+1)*y+m;l.push(g,b,x),l.push(b,T,x)}this.setIndex(l),this.setAttribute("position",new Ke(h,3)),this.setAttribute("normal",new Ke(u,3)),this.setAttribute("uv",new Ke(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Na=class i extends xt{constructor(e=new La(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,l=new P,h=new xe,u=new P,c=[],f=[],d=[],p=[];y(),this.setIndex(p),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(f,3)),this.setAttribute("uv",new Ke(d,2));function y(){for(let T=0;T<t;T++)m(T);m(r===!1?t:0),b(),g()}function m(T){u=e.getPointAt(T/t,u);let x=a.normals[T],S=a.binormals[T];for(let M=0;M<=s;M++){let A=M/s*Math.PI*2,_=Math.sin(A),w=-Math.cos(A);l.x=w*x.x+_*S.x,l.y=w*x.y+_*S.y,l.z=w*x.z+_*S.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,c.push(o.x,o.y,o.z)}}function g(){for(let T=1;T<=t;T++)for(let x=1;x<=s;x++){let S=(s+1)*(T-1)+(x-1),M=(s+1)*T+(x-1),A=(s+1)*T+x,_=(s+1)*(T-1)+x;p.push(S,M,_),p.push(M,A,_)}}function b(){for(let T=0;T<=t;T++)for(let x=0;x<=s;x++)h.x=T/t,h.y=x/s,d.push(h.x,h.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new yg[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ks(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Id(s))s.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Id(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function dn(i){let e={};for(let t=0;t<i.length;t++){let n=ks(i[t]);for(let s in n)e[s]=n[s]}return e}function Id(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function _g(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function cu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var ii={clone:ks,merge:dn},vg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wt=class extends sn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vg,this.fragmentShader=Mg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ks(e.uniforms),this.uniformsGroups=_g(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ce().setHex(s.value);break;case"v2":this.uniforms[n].value=new xe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new P().fromArray(s.value);break;case"v4":this.uniforms[n].value=new gt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new je().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Qe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Rr=class extends wt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},et=class extends sn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ur,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},bn=class extends et{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new xe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return st(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ts=class extends sn{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ce(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ur,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ua=class extends sn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ur,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=Ol,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},El=class extends sn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=up,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Tl=class extends sn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function $o(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function bg(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Pd(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function Sg(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var mi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},wl=class extends mi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xs,endingEnd:xs}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ys:r=e,o=2*t-n;break;case ga:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ys:a=e,l=2*n-t;break;case ga:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let h=(n-t)*.5,u=this.valueSize;this._weightPrev=h/(t-o),this._weightNext=h/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,u=this._offsetPrev,c=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),y=p*p,m=y*p,g=-f*m+2*f*y-f*p,b=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*p+1,T=(-1-d)*m+(1.5+d)*y+.5*p,x=d*m-d*y;for(let S=0;S!==o;++S)r[S]=g*a[u+S]+b*a[h+S]+T*a[l+S]+x*a[c+S];return r}},Fa=class extends mi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,u=(n-t)/(s-t),c=1-u;for(let f=0;f!==o;++f)r[f]=a[h+f]*c+a[l+f]*u;return r}},Al=class extends mi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Rl=class extends mi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,u=this.inTangents,c=this.outTangents;if(!u||!c){let p=(n-t)/(s-t),y=1-p;for(let m=0;m!==o;++m)r[m]=a[h+m]*y+a[l+m]*p;return r}let f=o*2,d=e-1;for(let p=0;p!==o;++p){let y=a[h+p],m=a[l+p],g=d*f+p*2,b=c[g],T=c[g+1],x=e*f+p*2,S=u[x],M=u[x+1],A=(n-t)/(s-t),_,w,I,L,N;for(let Y=0;Y<8;Y++){_=A*A,w=_*A,I=1-A,L=I*I,N=L*I;let G=N*t+3*L*A*b+3*I*_*S+w*s-n;if(Math.abs(G)<1e-10)break;let $=3*L*(b-t)+6*I*A*(S-b)+3*_*(s-S);if(Math.abs($)<1e-10)break;A=A-G/$,A=Math.max(0,Math.min(1,A))}r[p]=N*y+3*L*A*T+3*I*_*M+w*m}return r}},Sn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=$o(t,this.TimeBufferType),this.values=$o(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:$o(e.times,Array),values:$o(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new wl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Rl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case bs:t=this.InterpolantFactoryMethodDiscrete;break;case Ss:t=this.InterpolantFactoryMethodLinear;break;case el:t=this.InterpolantFactoryMethodSmooth;break;case kh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ge("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return bs;case this.InterpolantFactoryMethodLinear:return Ss;case this.InterpolantFactoryMethodSmooth:return el;case this.InterpolantFactoryMethodBezier:return kh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ze("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ze("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&A0(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){Ze("KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===el,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=e[o],u=e[o+1];if(h!==u&&(o!==1||h!==e[0]))if(s)l=!0;else{let c=o*n,f=c-n,d=c+n;for(let p=0;p!==n;++p){let y=t[c+p];if(y!==t[f+p]||y!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let c=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[c+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,h=0;h!==n;++h)t[l+h]=t[o+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Sn.prototype.ValueTypeName="";Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=Ss;var Li=class extends Sn{constructor(e,t,n){super(e,t,n)}};Li.prototype.ValueTypeName="bool";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=bs;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var Oa=class extends Sn{constructor(e,t,n,s){super(e,t,n,s)}};Oa.prototype.ValueTypeName="color";var Di=class extends Sn{constructor(e,t,n,s){super(e,t,n,s)}};Di.prototype.ValueTypeName="number";var Cl=class extends mi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),h=e*o;for(let u=h+o;h!==u;h+=4)un.slerpFlat(r,0,a,h-o,a,h,l);return r}},Ni=class extends Sn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Cl(this.times,this.values,this.getValueSize(),e)}};Ni.prototype.ValueTypeName="quaternion";Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Ui=class extends Sn{constructor(e,t,n){super(e,t,n)}};Ui.prototype.ValueTypeName="string";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=bs;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var ns=class extends Sn{constructor(e,t,n,s){super(e,t,n,s)}};ns.prototype.ValueTypeName="vector";var Ls=class{constructor(e="",t=-1,n=[],s=Ec){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=$n(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Tg(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Sn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],h=[];l.push((o+r-1)%r,o,(o+1)%r),h.push(0,1,0);let u=bg(l);l=Pd(l,1,u),h=Pd(h,1,u),!s&&l[0]===0&&(l.push(r),h.push(h[0])),a.push(new Di(".morphTargetInfluences["+t[o].name+"]",l,h).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let h=e[o],u=h.name.match(r);if(u&&u.length>1){let c=u[1],f=s[c];f||(s[c]=f=[]),f.push(h)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Eg(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Di;case"vector":case"vector2":case"vector3":case"vector4":return ns;case"color":return Oa;case"quaternion":return Ni;case"bool":case"boolean":return Li;case"string":return Ui}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Tg(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Eg(i.type);if(i.times===void 0){let t=[],n=[];Sg(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var ui={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Ld(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Ld(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Ld(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch(e){return!1}}var Il=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,c){return h.push(u,c),this},this.removeHandler=function(u){let c=h.indexOf(u);return c!==-1&&h.splice(c,2),this},this.getHandler=function(u){for(let c=0,f=h.length;c<f;c+=2){let d=h[c],p=h[c+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Tp=new Il,gi=class{constructor(e){this.manager=e!==void 0?e:Tp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};gi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ai={},Vh=class extends Error{constructor(e,t){super(e),this.response=t}},Cr=class extends gi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ui.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Ai[e]!==void 0){Ai[e].push({onLoad:t,onProgress:n,onError:s});return}Ai[e]=[],Ai[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(h=>{if(h.status===200||h.status===0){if(h.status===0&&Ge("FileLoader: HTTP Status 0 received."),typeof ReadableStream=="undefined"||h.body===void 0||h.body.getReader===void 0)return h;let u=Ai[e],c=h.body.getReader(),f=h.headers.get("X-File-Size")||h.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,y=0,m=new ReadableStream({start(g){b();function b(){c.read().then(({done:T,value:x})=>{if(T)g.close();else{y+=x.byteLength;let S=new ProgressEvent("progress",{lengthComputable:p,loaded:y,total:d});for(let M=0,A=u.length;M<A;M++){let _=u[M];_.onProgress&&_.onProgress(S)}g.enqueue(x),b()}},T=>{g.error(T)})}}});return new Response(m)}else throw new Vh(`fetch for "${h.url}" responded with ${h.status}: ${h.statusText}`,h)}).then(h=>{switch(l){case"arraybuffer":return h.arrayBuffer();case"blob":return h.blob();case"document":return h.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return h.json();default:if(o==="")return h.text();{let c=/charset="?([^;"\s]*)"?/i.exec(o),f=c&&c[1]?c[1].toLowerCase():void 0,d=new TextDecoder(f);return h.arrayBuffer().then(p=>d.decode(p))}}}).then(h=>{ui.add(`file:${e}`,h);let u=Ai[e];delete Ai[e];for(let c=0,f=u.length;c<f;c++){let d=u[c];d.onLoad&&d.onLoad(h)}}).catch(h=>{let u=Ai[e];if(u===void 0)throw this.manager.itemError(e),h;delete Ai[e];for(let c=0,f=u.length;c<f;c++){let d=u[c];d.onError&&d.onError(h)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var cr=new WeakMap,Pl=class extends gi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ui.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let c=cr.get(a);c===void 0&&(c=[],cr.set(a,c)),c.push({onLoad:t,onError:s})}return a}let o=mr("img");function l(){u(),t&&t(this);let c=cr.get(this)||[];for(let f=0;f<c.length;f++){let d=c[f];d.onLoad&&d.onLoad(this)}cr.delete(this),r.manager.itemEnd(e)}function h(c){u(),s&&s(c),ui.remove(`image:${e}`);let f=cr.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(c)}cr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",h,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ui.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var Ba=class extends gi{constructor(e){super(e)}load(e,t,n,s){let r=new Kt,a=new Pl(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Ds=class extends It{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},za=class extends Ds{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ce(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Oh=new Qe,Dd=new P,Nd=new P,ka=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.mapType=En,this.map=null,this.mapPass=null,this.matrix=new Qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mr,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Dd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Dd),Nd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Nd),t.updateMatrixWorld(),Oh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Oh,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===pr||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Oh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},jo=new P,Qo=new un,ci=new P,Ha=class extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(jo,Qo,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jo,Qo,ci.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(jo,Qo,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jo,Qo,ci.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Zi=new P,Ud=new xe,Fd=new xe,Yt=class extends Ha{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Es*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Es*2*Math.atan(Math.tan(fa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z),Zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z)}getViewSize(e,t){return this.getViewBounds(e,Ud,Fd),t.subVectors(Fd,Ud)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/h,s*=a.width/l,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Wh=class extends ka{constructor(){super(new Yt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Es*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Ga=class extends Ds{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Wh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Xh=class extends ka{constructor(){super(new Yt(90,1,.5,500)),this.isPointLightShadow=!0}},Ns=class extends Ds{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Xh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},xi=class extends Ha{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},qh=class extends ka{constructor(){super(new xi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},is=class extends Ds{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new qh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Fi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Bh=new WeakMap,Va=class extends gi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap=="undefined"&&Ge("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch=="undefined"&&Ge("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ui.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(h=>{Bh.has(a)===!0?(s&&s(Bh.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(h),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(h){return h.blob()}).then(function(h){return createImageBitmap(h,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(h){ui.add(`image-bitmap:${e}`,h),t&&t(h),r.manager.itemEnd(e)}).catch(function(h){s&&s(h),Bh.set(l,h),ui.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ui.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var hr=-90,ur=1,Ll=class extends It{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Yt(hr,ur,e,t);s.layers=this.layers,this.add(s);let r=new Yt(hr,ur,e,t);r.layers=this.layers,this.add(r);let a=new Yt(hr,ur,e,t);a.layers=this.layers,this.add(a);let o=new Yt(hr,ur,e,t);o.layers=this.layers,this.add(o);let l=new Yt(hr,ur,e,t);l.layers=this.layers,this.add(l);let h=new Yt(hr,ur,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let h of t)this.remove(h);if(e===Jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===pr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,u]=this.children,c=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(c,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Dl=class extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Wa=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=wg.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function wg(){this._document.hidden===!1&&this.reset()}var Nl=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,h=t+t;l!==h;++l)if(n[l]!==n[l+t]){o.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,a=s;r!==a;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,s){un.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let a=this._workIndex*r;un.multiplyQuaternionsFlat(e,a,e,t,e,n),un.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,n,s,r){let a=1-s;for(let o=0;o!==r;++o){let l=t+o;e[l]=e[l]*a+e[n+o]*s}}_lerpAdditive(e,t,n,s,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*s}}},hu="\\[\\]\\.:\\/",Ag=new RegExp("["+hu+"]","g"),uu="[^"+hu+"]",Rg="[^"+hu.replace("\\.","")+"]",Cg=/((?:WC+[\/:])*)/.source.replace("WC",uu),Ig=/(WCOD+)?/.source.replace("WCOD",Rg),Pg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uu),Lg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uu),Dg=new RegExp("^"+Cg+Ig+Pg+Lg+"$"),Ng=["material","materials","bones","map"],Yh=class{constructor(e,t,n){let s=n||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ag,"")}static parseTrackName(e){let t=Dg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ng.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ge("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===h){h=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){Ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let a=e[s];if(a===void 0){let h=t.nodeName;Ze("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=Yh;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ul=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,a=r.length,o=new Array(a),l={endingStart:xs,endingEnd:xs};for(let h=0;h!==a;++h){let u=r[h].createInterpolant(null);o[h]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=lp,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,h=o.sampleValues;return l[0]=r,l[1]=r+n,h[0]=e/a,h[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,h=this._propertyBindings;switch(this.blendMode){case hp:for(let u=0,c=l.length;u!==c;++u)l[u].evaluate(a),h[u].accumulateAdditive(o);break;case Ec:default:for(let u=0,c=l.length;u!==c;++u)l[u].evaluate(a),h[u].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,a=n===cp;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(n===op){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){let o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let h=e<0;this._setEndings(h,!h,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings;n?(s.endingStart=ys,s.endingEnd=ys):(e?s.endingStart=this.zeroSlopeAtStart?ys:xs:s.endingStart=ga,t?s.endingEnd=this.zeroSlopeAtEnd?ys:xs:s.endingEnd=ga)}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=n,this}},Ug=new Float32Array(1),Us=class extends Qn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,h=this._bindingsByRootAndName,u=h[l];u===void 0&&(u={},h[l]=u);for(let c=0;c!==r;++c){let f=s[c],d=f.name,p=u[d];if(p!==void 0)++p.referenceCount,a[c]=p;else{if(p=a[c],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,d));continue}let y=t&&t._propertyBindings[c].binding.parsedPath;p=new Nl(bt.create(n,d,y),f.ValueTypeName,f.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,d),a[c]=p}o[c].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a[r],l=o.knownActions,h=l[l.length-1],u=e._byClipCacheIndex;h._byClipCacheIndex=u,l[u]=h,l.pop(),e._byClipCacheIndex=null;let c=o.actionByRoot,f=(e._localRoot||this._root).uuid;delete c[f],l.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,a=s[t];a===void 0&&(a={},s[t]=a),a[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[s],l=t[t.length-1],h=e._cacheIndex;l._cacheIndex=h,t[h]=l,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[s]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Fa(new Float32Array(2),new Float32Array(2),1,Ug),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,a=typeof e=="string"?Ls.findByName(s,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip[o],h=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Ec),l!==void 0){let c=l.actionByRoot[r];if(c!==void 0&&c.blendMode===n)return c;h=l.knownActions[0],a===null&&(a=h._clip)}if(a===null)return null;let u=new Ul(this,a,t,n);return this._bindAction(u,h),this._addInactiveAction(u,o,r),u}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?Ls.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let h=0;h!==n;++h)t[h]._update(s,e,r,a);let o=this._bindings,l=this._nActiveBindings;for(let h=0;h!==l;++h)o[h].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let h=a[o];this._deactivateAction(h);let u=h._cacheIndex,c=t[t.length-1];h._cacheIndex=null,h._byClipCacheIndex=null,c._cacheIndex=u,t[u]=c,t.pop(),this._removeInactiveBindingsForAction(h)}delete s[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a in n){let o=n[a].actionByRoot,l=o[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var xu=class xu{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};xu.prototype.isMatrix2=!0;var Zh=xu;function fu(i,e,t,n){let s=Fg(n);switch(t){case iu:return i*e;case Wl:return i*e/s.components*s.byteLength;case Xl:return i*e/s.components*s.byteLength;case as:return i*e*2/s.components*s.byteLength;case ql:return i*e*2/s.components*s.byteLength;case su:return i*e*3/s.components*s.byteLength;case Dn:return i*e*4/s.components*s.byteLength;case Yl:return i*e*4/s.components*s.byteLength;case ja:case Qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case eo:case to:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Kl:case $l:return Math.max(i,16)*Math.max(e,8)/4;case Zl:case Jl:return Math.max(i,8)*Math.max(e,8)/2;case jl:case Ql:case tc:case nc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ec:case no:case ic:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case sc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ac:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case oc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case lc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case cc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case hc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case uc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case fc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case dc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case pc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case mc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case gc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case xc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case yc:case _c:case vc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Mc:case bc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case io:case Sc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Fg(i){switch(i){case En:case Qh:return{byteLength:1,components:1};case Lr:case eu:case fn:return{byteLength:2,components:1};case Gl:case Vl:return{byteLength:2,components:4};case ni:case Hl:case Ln:return{byteLength:4,components:1};case tu:case nu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"185"}}));typeof window!="undefined"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="185");function Zp(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Bg(i){let e=new WeakMap;function t(o,l){let h=o.array,u=o.usage,c=h.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,h,u),o.onUploadCallback();let d;if(h instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array!="undefined"&&h instanceof Float16Array)d=i.HALF_FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=i.SHORT;else if(h instanceof Uint32Array)d=i.UNSIGNED_INT;else if(h instanceof Int32Array)d=i.INT;else if(h instanceof Int8Array)d=i.BYTE;else if(h instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:c}}function n(o,l,h){let u=l.array,c=l.updateRanges;if(i.bindBuffer(h,o),c.length===0)i.bufferSubData(h,0,u);else{c.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<c.length;d++){let p=c[f],y=c[d];y.start<=p.start+p.count+1?p.count=Math.max(p.count,y.start+y.count-p.start):(++f,c[f]=y)}c.length=f+1;for(let d=0,p=c.length;d<p;d++){let y=c[d];i.bufferSubData(h,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=e.get(o);if(h===void 0)e.set(o,t(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,l),h.version=o.version}}return{get:s,remove:r,update:a}}var zg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kg=`#ifdef USE_ALPHAHASH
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
#endif`,Hg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xg=`#ifdef USE_AOMAP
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
#endif`,qg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yg=`#ifdef USE_BATCHING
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
#endif`,Zg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$g=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jg=`#ifdef USE_IRIDESCENCE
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
#endif`,Qg=`#ifdef USE_BUMPMAP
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
#endif`,ex=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ix=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,rx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ax=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ox=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,lx=`#define PI 3.141592653589793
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
} // validated`,cx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,hx=`vec3 transformedNormal = objectNormal;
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
#endif`,ux=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,px=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mx="gl_FragColor = linearToOutputTexel( gl_FragColor );",gx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xx=`#ifdef USE_ENVMAP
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
#endif`,yx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,_x=`#ifdef USE_ENVMAP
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
#endif`,vx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mx=`#ifdef USE_ENVMAP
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
#endif`,bx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ex=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wx=`#ifdef USE_GRADIENTMAP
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
}`,Ax=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ix=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Px=`#ifdef USE_ENVMAP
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
#endif`,Lx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Nx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ux=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fx=`PhysicalMaterial material;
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
#endif`,Ox=`uniform sampler2D dfgLUT;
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
}`,Bx=`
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
#endif`,zx=`#if defined( RE_IndirectDiffuse )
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
#endif`,kx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hx=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Gx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kx=`#if defined( USE_POINTS_UV )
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
#endif`,Jx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$x=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ey=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ty=`#ifdef USE_MORPHTARGETS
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
#endif`,ny=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,iy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ry=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ay=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,oy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ly=`#ifdef USE_NORMALMAP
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
#endif`,cy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,uy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,py=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,my=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_y=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,My=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,by=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ey=`float getShadowMask() {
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
}`,Ty=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wy=`#ifdef USE_SKINNING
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
#endif`,Ay=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ry=`#ifdef USE_SKINNING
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
#endif`,Cy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Iy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Py=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ly=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dy=`#ifdef USE_TRANSMISSION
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
#endif`,Ny=`#ifdef USE_TRANSMISSION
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
#endif`,Uy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Oy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,By=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ky=`uniform sampler2D t2D;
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
}`,Hy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Vy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xy=`#include <common>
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
}`,qy=`#if DEPTH_PACKING == 3200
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
}`,Yy=`#define DISTANCE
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
}`,Zy=`#define DISTANCE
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
}`,Ky=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$y=`uniform float scale;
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
}`,jy=`uniform vec3 diffuse;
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
}`,Qy=`#include <common>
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
}`,e_=`uniform vec3 diffuse;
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
}`,t_=`#define LAMBERT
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
}`,n_=`#define LAMBERT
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
}`,i_=`#define MATCAP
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
}`,s_=`#define MATCAP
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
}`,r_=`#define NORMAL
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
}`,a_=`#define NORMAL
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
}`,o_=`#define PHONG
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
}`,l_=`#define PHONG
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
}`,c_=`#define STANDARD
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
}`,h_=`#define STANDARD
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
}`,u_=`#define TOON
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
}`,f_=`#define TOON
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
}`,d_=`uniform float size;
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
}`,p_=`uniform vec3 diffuse;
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
}`,m_=`#include <common>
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
}`,g_=`uniform vec3 color;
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
}`,x_=`uniform float rotation;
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
}`,y_=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:zg,alphahash_pars_fragment:kg,alphamap_fragment:Hg,alphamap_pars_fragment:Gg,alphatest_fragment:Vg,alphatest_pars_fragment:Wg,aomap_fragment:Xg,aomap_pars_fragment:qg,batching_pars_vertex:Yg,batching_vertex:Zg,begin_vertex:Kg,beginnormal_vertex:Jg,bsdfs:$g,iridescence_fragment:jg,bumpmap_pars_fragment:Qg,clipping_planes_fragment:ex,clipping_planes_pars_fragment:tx,clipping_planes_pars_vertex:nx,clipping_planes_vertex:ix,color_fragment:sx,color_pars_fragment:rx,color_pars_vertex:ax,color_vertex:ox,common:lx,cube_uv_reflection_fragment:cx,defaultnormal_vertex:hx,displacementmap_pars_vertex:ux,displacementmap_vertex:fx,emissivemap_fragment:dx,emissivemap_pars_fragment:px,colorspace_fragment:mx,colorspace_pars_fragment:gx,envmap_fragment:xx,envmap_common_pars_fragment:yx,envmap_pars_fragment:_x,envmap_pars_vertex:vx,envmap_physical_pars_fragment:Px,envmap_vertex:Mx,fog_vertex:bx,fog_pars_vertex:Sx,fog_fragment:Ex,fog_pars_fragment:Tx,gradientmap_pars_fragment:wx,lightmap_pars_fragment:Ax,lights_lambert_fragment:Rx,lights_lambert_pars_fragment:Cx,lights_pars_begin:Ix,lights_toon_fragment:Lx,lights_toon_pars_fragment:Dx,lights_phong_fragment:Nx,lights_phong_pars_fragment:Ux,lights_physical_fragment:Fx,lights_physical_pars_fragment:Ox,lights_fragment_begin:Bx,lights_fragment_maps:zx,lights_fragment_end:kx,lightprobes_pars_fragment:Hx,logdepthbuf_fragment:Gx,logdepthbuf_pars_fragment:Vx,logdepthbuf_pars_vertex:Wx,logdepthbuf_vertex:Xx,map_fragment:qx,map_pars_fragment:Yx,map_particle_fragment:Zx,map_particle_pars_fragment:Kx,metalnessmap_fragment:Jx,metalnessmap_pars_fragment:$x,morphinstance_vertex:jx,morphcolor_vertex:Qx,morphnormal_vertex:ey,morphtarget_pars_vertex:ty,morphtarget_vertex:ny,normal_fragment_begin:iy,normal_fragment_maps:sy,normal_pars_fragment:ry,normal_pars_vertex:ay,normal_vertex:oy,normalmap_pars_fragment:ly,clearcoat_normal_fragment_begin:cy,clearcoat_normal_fragment_maps:hy,clearcoat_pars_fragment:uy,iridescence_pars_fragment:fy,opaque_fragment:dy,packing:py,premultiplied_alpha_fragment:my,project_vertex:gy,dithering_fragment:xy,dithering_pars_fragment:yy,roughnessmap_fragment:_y,roughnessmap_pars_fragment:vy,shadowmap_pars_fragment:My,shadowmap_pars_vertex:by,shadowmap_vertex:Sy,shadowmask_pars_fragment:Ey,skinbase_vertex:Ty,skinning_pars_vertex:wy,skinning_vertex:Ay,skinnormal_vertex:Ry,specularmap_fragment:Cy,specularmap_pars_fragment:Iy,tonemapping_fragment:Py,tonemapping_pars_fragment:Ly,transmission_fragment:Dy,transmission_pars_fragment:Ny,uv_pars_fragment:Uy,uv_pars_vertex:Fy,uv_vertex:Oy,worldpos_vertex:By,background_vert:zy,background_frag:ky,backgroundCube_vert:Hy,backgroundCube_frag:Gy,cube_vert:Vy,cube_frag:Wy,depth_vert:Xy,depth_frag:qy,distance_vert:Yy,distance_frag:Zy,equirect_vert:Ky,equirect_frag:Jy,linedashed_vert:$y,linedashed_frag:jy,meshbasic_vert:Qy,meshbasic_frag:e_,meshlambert_vert:t_,meshlambert_frag:n_,meshmatcap_vert:i_,meshmatcap_frag:s_,meshnormal_vert:r_,meshnormal_frag:a_,meshphong_vert:o_,meshphong_frag:l_,meshphysical_vert:c_,meshphysical_frag:h_,meshtoon_vert:u_,meshtoon_frag:f_,points_vert:d_,points_frag:p_,shadow_vert:m_,shadow_frag:g_,sprite_vert:x_,sprite_frag:y_},we={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new P},probesMax:{value:new P},probesResolution:{value:new P}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},_i={basic:{uniforms:dn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:dn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ce(0)},envMapIntensity:{value:1}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:dn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:dn([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:dn([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Ce(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:dn([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:dn([we.points,we.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:dn([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:dn([we.common,we.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:dn([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:dn([we.sprite,we.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distance:{uniforms:dn([we.common,we.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distance_vert,fragmentShader:rt.distance_frag},shadow:{uniforms:dn([we.lights,we.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};_i.physical={uniforms:dn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var Ac={r:0,b:0,g:0},__=new Qe,Kp=new je;Kp.set(-1,0,0,0,1,0,0,0,1);function v_(i,e,t,n,s,r){let a=new Ce(0),o=s===!0?0:1,l,h,u=null,c=0,f=null;function d(b){let T=b.isScene===!0?b.background:null;if(T&&T.isTexture){let x=b.backgroundBlurriness>0;T=e.get(T,x)}return T}function p(b){let T=!1,x=d(b);x===null?m(a,o):x&&x.isColor&&(m(x,1),T=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(b,T){let x=d(T);x&&(x.isCubeTexture||x.mapping===$a)?(h===void 0&&(h=new z(new ut(1,1,1),new wt({name:"BackgroundCubeMaterial",uniforms:ks(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,M,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(__.makeRotationFromEuler(T.backgroundRotation)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Kp),h.material.toneMapped=it.getTransfer(x.colorSpace)!==mt,(u!==x||c!==x.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=x,c=x.version,f=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new z(new es(2,2),new wt({name:"BackgroundMaterial",uniforms:ks(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=it.getTransfer(x.colorSpace)!==mt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||c!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,c=x.version,f=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function m(b,T){b.getRGB(Ac,cu(i)),t.buffers.color.setClear(Ac.r,Ac.g,Ac.b,T,r)}function g(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,T=1){a.set(b),o=T,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,m(a,o)},render:p,addToRenderList:y,dispose:g}}function M_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(L,N,Y,j,G){let $=!1,Z=c(L,j,Y,N);r!==Z&&(r=Z,h(r.object)),$=d(L,j,Y,G),$&&p(L,j,Y,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,x(L,N,Y,j),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return i.createVertexArray()}function h(L){return i.bindVertexArray(L)}function u(L){return i.deleteVertexArray(L)}function c(L,N,Y,j){let G=j.wireframe===!0,$=n[N.id];$===void 0&&($={},n[N.id]=$);let Z=L.isInstancedMesh===!0?L.id:0,se=$[Z];se===void 0&&(se={},$[Z]=se);let ue=se[Y.id];ue===void 0&&(ue={},se[Y.id]=ue);let D=ue[G];return D===void 0&&(D=f(l()),ue[G]=D),D}function f(L){let N=[],Y=[],j=[];for(let G=0;G<t;G++)N[G]=0,Y[G]=0,j[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:Y,attributeDivisors:j,object:L,attributes:{},index:null}}function d(L,N,Y,j){let G=r.attributes,$=N.attributes,Z=0,se=Y.getAttributes();for(let ue in se)if(se[ue].location>=0){let H=G[ue],U=$[ue];if(U===void 0&&(ue==="instanceMatrix"&&L.instanceMatrix&&(U=L.instanceMatrix),ue==="instanceColor"&&L.instanceColor&&(U=L.instanceColor)),H===void 0||H.attribute!==U||U&&H.data!==U.data)return!0;Z++}return r.attributesNum!==Z||r.index!==j}function p(L,N,Y,j){let G={},$=N.attributes,Z=0,se=Y.getAttributes();for(let ue in se)if(se[ue].location>=0){let H=$[ue];H===void 0&&(ue==="instanceMatrix"&&L.instanceMatrix&&(H=L.instanceMatrix),ue==="instanceColor"&&L.instanceColor&&(H=L.instanceColor));let U={};U.attribute=H,H&&H.data&&(U.data=H.data),G[ue]=U,Z++}r.attributes=G,r.attributesNum=Z,r.index=j}function y(){let L=r.newAttributes;for(let N=0,Y=L.length;N<Y;N++)L[N]=0}function m(L){g(L,0)}function g(L,N){let Y=r.newAttributes,j=r.enabledAttributes,G=r.attributeDivisors;Y[L]=1,j[L]===0&&(i.enableVertexAttribArray(L),j[L]=1),G[L]!==N&&(i.vertexAttribDivisor(L,N),G[L]=N)}function b(){let L=r.newAttributes,N=r.enabledAttributes;for(let Y=0,j=N.length;Y<j;Y++)N[Y]!==L[Y]&&(i.disableVertexAttribArray(Y),N[Y]=0)}function T(L,N,Y,j,G,$,Z){Z===!0?i.vertexAttribIPointer(L,N,Y,G,$):i.vertexAttribPointer(L,N,Y,j,G,$)}function x(L,N,Y,j){y();let G=j.attributes,$=Y.getAttributes(),Z=N.defaultAttributeValues;for(let se in $){let ue=$[se];if(ue.location>=0){let D=G[se];if(D===void 0&&(se==="instanceMatrix"&&L.instanceMatrix&&(D=L.instanceMatrix),se==="instanceColor"&&L.instanceColor&&(D=L.instanceColor)),D!==void 0){let H=D.normalized,U=D.itemSize,ne=e.get(D);if(ne===void 0)continue;let ye=ne.buffer,De=ne.type,X=ne.bytesPerElement,fe=De===i.INT||De===i.UNSIGNED_INT||D.gpuType===Hl;if(D.isInterleavedBufferAttribute){let Q=D.data,ae=Q.stride,ge=D.offset;if(Q.isInstancedInterleavedBuffer){for(let Me=0;Me<ue.locationSize;Me++)g(ue.location+Me,Q.meshPerAttribute);L.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Me=0;Me<ue.locationSize;Me++)m(ue.location+Me);i.bindBuffer(i.ARRAY_BUFFER,ye);for(let Me=0;Me<ue.locationSize;Me++)T(ue.location+Me,U/ue.locationSize,De,H,ae*X,(ge+U/ue.locationSize*Me)*X,fe)}else{if(D.isInstancedBufferAttribute){for(let Q=0;Q<ue.locationSize;Q++)g(ue.location+Q,D.meshPerAttribute);L.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let Q=0;Q<ue.locationSize;Q++)m(ue.location+Q);i.bindBuffer(i.ARRAY_BUFFER,ye);for(let Q=0;Q<ue.locationSize;Q++)T(ue.location+Q,U/ue.locationSize,De,H,U*X,U/ue.locationSize*Q*X,fe)}}else if(Z!==void 0){let H=Z[se];if(H!==void 0)switch(H.length){case 2:i.vertexAttrib2fv(ue.location,H);break;case 3:i.vertexAttrib3fv(ue.location,H);break;case 4:i.vertexAttrib4fv(ue.location,H);break;default:i.vertexAttrib1fv(ue.location,H)}}}}b()}function S(){w();for(let L in n){let N=n[L];for(let Y in N){let j=N[Y];for(let G in j){let $=j[G];for(let Z in $)u($[Z].object),delete $[Z];delete j[G]}}delete n[L]}}function M(L){if(n[L.id]===void 0)return;let N=n[L.id];for(let Y in N){let j=N[Y];for(let G in j){let $=j[G];for(let Z in $)u($[Z].object),delete $[Z];delete j[G]}}delete n[L.id]}function A(L){for(let N in n){let Y=n[N];for(let j in Y){let G=Y[j];if(G[L.id]===void 0)continue;let $=G[L.id];for(let Z in $)u($[Z].object),delete $[Z];delete G[L.id]}}}function _(L){for(let N in n){let Y=n[N],j=L.isInstancedMesh===!0?L.id:0,G=Y[j];if(G!==void 0){for(let $ in G){let Z=G[$];for(let se in Z)u(Z[se].object),delete Z[se];delete G[$]}delete Y[j],Object.keys(Y).length===0&&delete n[N]}}}function w(){I(),a=!0,r!==s&&(r=s,h(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:w,resetDefaultState:I,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfObject:_,releaseStatesOfProgram:A,initAttributes:y,enableAttribute:m,disableUnusedAttributes:b}}function b_(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let d=0;d<u;d++)f+=h[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function S_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==Dn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let _=A===fn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==En&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Ln&&!_)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",u=l(h);u!==h&&(Ge("WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let c=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&f===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:c,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:b,maxVaryings:T,maxFragmentUniforms:x,maxSamples:S,samples:M}}function E_(i){let e=this,t=null,n=0,s=!1,r=!1,a=new hi,o=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(c,f){let d=c.length!==0||f||n!==0||s;return s=f,n=c.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(c,f){t=u(c,f,0)},this.setState=function(c,f,d){let p=c.clippingPlanes,y=c.clipIntersection,m=c.clipShadows,g=i.get(c);if(!s||p===null||p.length===0||r&&!m)r?u(null):h();else{let b=r?0:n,T=b*4,x=g.clippingState||null;l.value=x,x=u(p,f,T,d);for(let S=0;S!==T;++S)x[S]=t[S];g.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(c,f,d,p){let y=c!==null?c.length:0,m=null;if(y!==0){if(m=l.value,p!==!0||m===null){let g=d+y*4,b=f.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<g)&&(m=new Float32Array(g));for(let T=0,x=d;T!==y;++T,x+=4)a.copy(c[T]).applyMatrix4(b,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}var os=4,wp=[.125,.215,.35,.446,.526,.582],Hs=20,T_=256,ao=new xi,Ap=new Ce,yu=null,_u=0,vu=0,Mu=!1,w_=new P,Br=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=w_}=r;yu=this._renderer.getRenderTarget(),_u=this._renderer.getActiveCubeFace(),vu=this._renderer.getActiveMipmapLevel(),Mu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ip(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(yu,_u,vu),this._renderer.xr.enabled=Mu,e.scissorTest=!1,Fr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ss||e.mapping===Bs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),yu=this._renderer.getRenderTarget(),_u=this._renderer.getActiveCubeFace(),vu=this._renderer.getActiveMipmapLevel(),Mu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Gt,minFilter:Gt,generateMipmaps:!1,type:fn,format:Dn,colorSpace:yn,depthBuffer:!1},s=Rp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rp(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=A_(r)),this._blurMaterial=C_(r,e,t),this._ggxMaterial=R_(r,e,t)}return s}_compileMaterial(e){let t=new z(new xt,e);this._renderer.compile(t,ao)}_sceneToCubeUV(e,t,n,s,r){let l=new Yt(90,1,t,n),h=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],c=this._renderer,f=c.autoClear,d=c.toneMapping;c.getClearColor(Ap),c.toneMapping=ei,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(s),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new z(new ut,new Je({name:"PMREM.Background",side:$t,depthWrite:!1,depthTest:!1})));let y=this._backgroundBox,m=y.material,g=!1,b=e.background;b?b.isColor&&(m.color.copy(b),e.background=null,g=!0):(m.color.copy(Ap),g=!0);for(let T=0;T<6;T++){let x=T%3;x===0?(l.up.set(0,h[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[T],r.y,r.z)):x===1?(l.up.set(0,0,h[T]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[T],r.z)):(l.up.set(0,h[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[T]));let S=this._cubeSize;Fr(s,x*S,T>2?S:0,S,S),c.setRenderTarget(s),g&&c.render(y,l),c.render(e,l)}c.toneMapping=d,c.autoClear=f,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ss||e.mapping===Bs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ip()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cp());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Fr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,ao)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,h=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),c=Math.sqrt(h*h-u*u),f=0+h*1.25,d=c*f,{_lodMax:p}=this,y=this._sizeLods[n],m=3*y*(n>p-os?n-p+os:0),g=4*(this._cubeSize-y);l.envMap.value=e.texture,l.roughness.value=d,l.mipInt.value=p-t,Fr(r,m,g,3*y,2*y),s.setRenderTarget(r),s.render(o,ao),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=p-n,Fr(e,m,g,3*y,2*y),s.setRenderTarget(e),s.render(o,ao)}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&Ze("blur direction must be either latitudinal or longitudinal!");let u=3,c=this._lodMeshes[s];c.material=h;let f=h.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Hs-1),y=r/p,m=isFinite(r)?1+Math.floor(u*y):Hs;m>Hs&&Ge(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Hs}`);let g=[],b=0;for(let A=0;A<Hs;++A){let _=A/y,w=Math.exp(-_*_/2);g.push(w),A===0?b+=w:A<m&&(b+=2*w)}for(let A=0;A<g.length;A++)g[A]=g[A]/b;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=g,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:T}=this;f.dTheta.value=p,f.mipInt.value=T-n;let x=this._sizeLods[s],S=3*x*(s>T-os?s-T+os:0),M=4*(this._cubeSize-x);Fr(t,S,M,3*x,2*x),l.setRenderTarget(t),l.render(c,ao)}};function A_(i){let e=[],t=[],n=[],s=i,r=i-os+1+wp.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-os?l=wp[a-i+os-1]:a===0&&(l=0),t.push(l);let h=1/(o-2),u=-h,c=1+h,f=[u,u,c,u,c,c,u,u,c,c,u,c],d=6,p=6,y=3,m=2,g=1,b=new Float32Array(y*p*d),T=new Float32Array(m*p*d),x=new Float32Array(g*p*d);for(let M=0;M<d;M++){let A=M%3*2/3-1,_=M>2?0:-1,w=[A,_,0,A+2/3,_,0,A+2/3,_+1,0,A,_,0,A+2/3,_+1,0,A,_+1,0];b.set(w,y*p*M),T.set(f,m*p*M);let I=[M,M,M,M,M,M];x.set(I,g*p*M)}let S=new xt;S.setAttribute("position",new Lt(b,y)),S.setAttribute("uv",new Lt(T,m)),S.setAttribute("faceIndex",new Lt(x,g)),n.push(new z(S,null)),s>os&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Rp(i,e,t){let n=new Jt(i,e,t);return n.texture.mapping=$a,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Fr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function R_(i,e,t){return new wt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:T_,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Pc(),fragmentShader:`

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
		`,blending:kn,depthTest:!1,depthWrite:!1})}function C_(i,e,t){let n=new Float32Array(Hs),s=new P(0,1,0);return new wt({name:"SphericalGaussianBlur",defines:{n:Hs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Pc(),fragmentShader:`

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
		`,blending:kn,depthTest:!1,depthWrite:!1})}function Cp(){return new wt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Pc(),fragmentShader:`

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
		`,blending:kn,depthTest:!1,depthWrite:!1})}function Ip(){return new wt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Pc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:kn,depthTest:!1,depthWrite:!1})}function Pc(){return`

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
	`}var Cc=class extends Jt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ca(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ut(5,5,5),r=new wt({name:"CubemapFromEquirect",uniforms:ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$t,blending:kn});r.uniforms.tEquirect.value=t;let a=new z(s,r),o=t.minFilter;return t.minFilter===ti&&(t.minFilter=Gt),new Ll(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};function I_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Bl||d===zl)if(e.has(f)){let p=e.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let y=new Cc(p.height);return y.fromEquirectangularTexture(i,f),e.set(f,y),f.addEventListener("dispose",h),o(y.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture){let d=f.mapping,p=d===Bl||d===zl,y=d===ss||d===Bs;if(p||y){let m=t.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Br(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let b=f.image;return p&&b&&b.height>0||y&&b&&l(b)?(n===null&&(n=new Br(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function o(f,d){return d===Bl?f.mapping=ss:d===zl&&(f.mapping=Bs),f}function l(f){let d=0,p=6;for(let y=0;y<p;y++)f[y]!==void 0&&d++;return d===p}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function c(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:c}}function P_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&_s("WebGLRenderer: "+n+" extension not supported."),s}}}function L_(i,e,t,n){let s={},r=new WeakMap;function a(c){let f=c.target;f.index!==null&&e.remove(f.index);for(let p in f.attributes)e.remove(f.attributes[p]);f.removeEventListener("dispose",a),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(c,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(c){let f=c.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function h(c){let f=[],d=c.index,p=c.attributes.position,y=0;if(p===void 0)return;if(d!==null){let b=d.array;y=d.version;for(let T=0,x=b.length;T<x;T+=3){let S=b[T+0],M=b[T+1],A=b[T+2];f.push(S,M,M,A,A,S)}}else{let b=p.array;y=p.version;for(let T=0,x=b.length/3-1;T<x;T+=3){let S=T+0,M=T+1,A=T+2;f.push(S,M,M,A,A,S)}}let m=new(p.count>=65535?Sa:ba)(f,1);m.version=y;let g=r.get(c);g&&e.remove(g),r.set(c,m)}function u(c){let f=r.get(c);if(f){let d=c.index;d!==null&&f.version<d.version&&h(c)}else h(c);return r.get(c)}return{get:o,update:l,getWireframeAttribute:u}}function D_(i,e,t){let n;function s(c){n=c}let r,a;function o(c){r=c.type,a=c.bytesPerElement}function l(c,f){i.drawElements(n,f,r,c*a),t.update(f,n,1)}function h(c,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,c*a,d),t.update(f,n,d))}function u(c,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,c,0,d);let y=0;for(let m=0;m<d;m++)y+=f[m];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=u}function N_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ze("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function U_(i,e,t){let n=new WeakMap,s=new gt;function r(a,o,l){let h=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,c=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==c){let w=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],T=0;d===!0&&(T=1),p===!0&&(T=2),y===!0&&(T=3);let x=o.attributes.position.count*T,S=1;x>e.maxTextureSize&&(S=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let M=new Float32Array(x*S*4*c),A=new _a(M,x,S,c);A.type=Ln,A.needsUpdate=!0;let _=T*4;for(let I=0;I<c;I++){let L=m[I],N=g[I],Y=b[I],j=x*S*4*I;for(let G=0;G<L.count;G++){let $=G*_;d===!0&&(s.fromBufferAttribute(L,G),M[j+$+0]=s.x,M[j+$+1]=s.y,M[j+$+2]=s.z,M[j+$+3]=0),p===!0&&(s.fromBufferAttribute(N,G),M[j+$+4]=s.x,M[j+$+5]=s.y,M[j+$+6]=s.z,M[j+$+7]=0),y===!0&&(s.fromBufferAttribute(Y,G),M[j+$+8]=s.x,M[j+$+9]=s.y,M[j+$+10]=s.z,M[j+$+11]=Y.itemSize===4?s.w:1)}}f={count:c,texture:A,size:new xe(x,S)},n.set(o,f),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let y=0;y<h.length;y++)d+=h[y];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function F_(i,e,t,n,s){let r=new WeakMap;function a(h){let u=s.render.frame,c=h.geometry,f=e.get(h,c);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==u&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,u))),h.isSkinnedMesh){let d=h.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function o(){r=new WeakMap}function l(h){let u=h.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var O_={[Xa]:"LINEAR_TONE_MAPPING",[qa]:"REINHARD_TONE_MAPPING",[Ya]:"CINEON_TONE_MAPPING",[Os]:"ACES_FILMIC_TONE_MAPPING",[Ka]:"AGX_TONE_MAPPING",[Ja]:"NEUTRAL_TONE_MAPPING",[Za]:"CUSTOM_TONE_MAPPING"};function B_(i,e,t,n,s,r){let a=new Jt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,depthTexture:s?new Ii(e,t):void 0}),o=new Jt(e,t,{type:fn,depthBuffer:!1,stencilBuffer:!1}),l=new xt;l.setAttribute("position",new Ke([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new Ke([0,2,0,0,2,0],2));let h=new Rr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new z(l,h),c=new xi(-1,1,1,-1,0,1),f=null,d=null,p=!1,y,m=null,g=[],b=!1;this.setSize=function(T,x){a.setSize(T,x),o.setSize(T,x);for(let S=0;S<g.length;S++){let M=g[S];M.setSize&&M.setSize(T,x)}},this.setEffects=function(T){g=T,b=g.length>0&&g[0].isRenderPass===!0;let x=a.width,S=a.height;for(let M=0;M<g.length;M++){let A=g[M];A.setSize&&A.setSize(x,S)}},this.begin=function(T,x){if(p||T.toneMapping===ei&&g.length===0)return!1;if(m=x,x!==null){let S=x.width,M=x.height;(a.width!==S||a.height!==M)&&this.setSize(S,M)}return b===!1&&T.setRenderTarget(a),y=T.toneMapping,T.toneMapping=ei,!0},this.hasRenderPass=function(){return b},this.end=function(T,x){T.toneMapping=y,p=!0;let S=a,M=o;for(let A=0;A<g.length;A++){let _=g[A];if(_.enabled!==!1&&(_.render(T,M,S,x),_.needsSwap!==!1)){let w=S;S=M,M=w}}if(f!==T.outputColorSpace||d!==T.toneMapping){f=T.outputColorSpace,d=T.toneMapping,h.defines={},it.getTransfer(f)===mt&&(h.defines.SRGB_TRANSFER="");let A=O_[d];A&&(h.defines[A]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=S.texture,T.setRenderTarget(m),T.render(u,c),m=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.depthTexture&&a.depthTexture.dispose(),a.dispose(),o.dispose(),l.dispose(),h.dispose()}}var Jp=new Kt,Eu=new Ii(1,1),$p=new _a,jp=new dl,Qp=new Ca,Pp=[],Lp=[],Dp=new Float32Array(16),Np=new Float32Array(9),Up=new Float32Array(4);function zr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Pp[s];if(r===void 0&&(r=new Float32Array(s),Pp[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Lc(i,e){let t=Lp[e];t===void 0&&(t=new Int32Array(e),Lp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function z_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function k_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2fv(this.addr,e),Qt(t,e)}}function H_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;i.uniform3fv(this.addr,e),Qt(t,e)}}function G_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4fv(this.addr,e),Qt(t,e)}}function V_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if(jt(t,n))return;Up.set(n),i.uniformMatrix2fv(this.addr,!1,Up),Qt(t,n)}}function W_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if(jt(t,n))return;Np.set(n),i.uniformMatrix3fv(this.addr,!1,Np),Qt(t,n)}}function X_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if(jt(t,n))return;Dp.set(n),i.uniformMatrix4fv(this.addr,!1,Dp),Qt(t,n)}}function q_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Y_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2iv(this.addr,e),Qt(t,e)}}function Z_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3iv(this.addr,e),Qt(t,e)}}function K_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4iv(this.addr,e),Qt(t,e)}}function J_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function $_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2uiv(this.addr,e),Qt(t,e)}}function j_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3uiv(this.addr,e),Qt(t,e)}}function Q_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4uiv(this.addr,e),Qt(t,e)}}function ev(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Eu.compareFunction=t.isReversedDepthBuffer()?wc:Tc,r=Eu):r=Jp,t.setTexture2D(e||r,s)}function tv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||jp,s)}function nv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Qp,s)}function iv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||$p,s)}function sv(i){switch(i){case 5126:return z_;case 35664:return k_;case 35665:return H_;case 35666:return G_;case 35674:return V_;case 35675:return W_;case 35676:return X_;case 5124:case 35670:return q_;case 35667:case 35671:return Y_;case 35668:case 35672:return Z_;case 35669:case 35673:return K_;case 5125:return J_;case 36294:return $_;case 36295:return j_;case 36296:return Q_;case 35678:case 36198:case 36298:case 36306:case 35682:return ev;case 35679:case 36299:case 36307:return tv;case 35680:case 36300:case 36308:case 36293:return nv;case 36289:case 36303:case 36311:case 36292:return iv}}function rv(i,e){i.uniform1fv(this.addr,e)}function av(i,e){let t=zr(e,this.size,2);i.uniform2fv(this.addr,t)}function ov(i,e){let t=zr(e,this.size,3);i.uniform3fv(this.addr,t)}function lv(i,e){let t=zr(e,this.size,4);i.uniform4fv(this.addr,t)}function cv(i,e){let t=zr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function hv(i,e){let t=zr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function uv(i,e){let t=zr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function fv(i,e){i.uniform1iv(this.addr,e)}function dv(i,e){i.uniform2iv(this.addr,e)}function pv(i,e){i.uniform3iv(this.addr,e)}function mv(i,e){i.uniform4iv(this.addr,e)}function gv(i,e){i.uniform1uiv(this.addr,e)}function xv(i,e){i.uniform2uiv(this.addr,e)}function yv(i,e){i.uniform3uiv(this.addr,e)}function _v(i,e){i.uniform4uiv(this.addr,e)}function vv(i,e,t){let n=this.cache,s=e.length,r=Lc(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Eu:a=Jp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Mv(i,e,t){let n=this.cache,s=e.length,r=Lc(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||jp,r[a])}function bv(i,e,t){let n=this.cache,s=e.length,r=Lc(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Qp,r[a])}function Sv(i,e,t){let n=this.cache,s=e.length,r=Lc(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||$p,r[a])}function Ev(i){switch(i){case 5126:return rv;case 35664:return av;case 35665:return ov;case 35666:return lv;case 35674:return cv;case 35675:return hv;case 35676:return uv;case 5124:case 35670:return fv;case 35667:case 35671:return dv;case 35668:case 35672:return pv;case 35669:case 35673:return mv;case 5125:return gv;case 36294:return xv;case 36295:return yv;case 36296:return _v;case 35678:case 36198:case 36298:case 36306:case 35682:return vv;case 35679:case 36299:case 36307:return Mv;case 35680:case 36300:case 36308:case 36293:return bv;case 36289:case 36303:case 36311:case 36292:return Sv}}var Tu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=sv(t.type)}},wu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ev(t.type)}},Au=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},bu=/(\w+)(\])?(\[|\.)?/g;function Fp(i,e){i.seq.push(e),i.map[e.id]=e}function Tv(i,e,t){let n=i.name,s=n.length;for(bu.lastIndex=0;;){let r=bu.exec(n),a=bu.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){Fp(t,h===void 0?new Tu(o,i,e):new wu(o,i,e));break}else{let c=t.map[o];c===void 0&&(c=new Au(o),Fp(t,c)),t=c}}}var Or=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Tv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Op(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var wv=37297,Av=0;function Rv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Bp=new je;function Cv(i){it._getMatrix(Bp,it.workingColorSpace,i);let e=`mat3( ${Bp.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(i)){case xa:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function zp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Rv(i.getShaderSource(e),o)}else return r}function Iv(i,e){let t=Cv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var Pv={[Xa]:"Linear",[qa]:"Reinhard",[Ya]:"Cineon",[Os]:"ACESFilmic",[Ka]:"AgX",[Ja]:"Neutral",[Za]:"Custom"};function Lv(i,e){let t=Pv[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Rc=new P;function Dv(){it.getLuminanceCoefficients(Rc);let i=Rc.x.toFixed(4),e=Rc.y.toFixed(4),t=Rc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Nv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lo).join(`
`)}function Uv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Fv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function lo(i){return i!==""}function kp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Hp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ov=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ru(i){return i.replace(Ov,zv)}var Bv=new Map;function zv(i,e){let t=rt[e];if(t===void 0){let n=Bv.get(e);if(n!==void 0)t=rt[n],Ge('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Ru(t)}var kv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gp(i){return i.replace(kv,Hv)}function Hv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Gv={[Fs]:"SHADOWMAP_TYPE_PCF",[Ir]:"SHADOWMAP_TYPE_VSM"};function Vv(i){return Gv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Wv={[ss]:"ENVMAP_TYPE_CUBE",[Bs]:"ENVMAP_TYPE_CUBE",[$a]:"ENVMAP_TYPE_CUBE_UV"};function Xv(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":Wv[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var qv={[Bs]:"ENVMAP_MODE_REFRACTION"};function Yv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":qv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Zv={[Ol]:"ENVMAP_BLENDING_MULTIPLY",[sp]:"ENVMAP_BLENDING_MIX",[rp]:"ENVMAP_BLENDING_ADD"};function Kv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Zv[i.combine]||"ENVMAP_BLENDING_NONE"}function Jv(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function $v(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Vv(t),h=Xv(t),u=Yv(t),c=Kv(t),f=Jv(t),d=Nv(t),p=Uv(r),y=s.createProgram(),m,g,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(lo).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(lo).join(`
`),g.length>0&&(g+=`
`)):(m=[Vp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lo).join(`
`),g=[Vp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ei?"#define TONE_MAPPING":"",t.toneMapping!==ei?rt.tonemapping_pars_fragment:"",t.toneMapping!==ei?Lv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,Iv("linearToOutputTexel",t.outputColorSpace),Dv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(lo).join(`
`)),a=Ru(a),a=kp(a,t),a=Hp(a,t),o=Ru(o),o=kp(o,t),o=Hp(o,t),a=Gp(a),o=Gp(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===au?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===au?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let T=b+m+a,x=b+g+o,S=Op(s,s.VERTEX_SHADER,T),M=Op(s,s.FRAGMENT_SHADER,x);s.attachShader(y,S),s.attachShader(y,M),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function A(L){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(y)||"",Y=s.getShaderInfoLog(S)||"",j=s.getShaderInfoLog(M)||"",G=N.trim(),$=Y.trim(),Z=j.trim(),se=!0,ue=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(se=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,S,M);else{let D=zp(s,S,"vertex"),H=zp(s,M,"fragment");Ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+G+`
`+D+`
`+H)}else G!==""?Ge("WebGLProgram: Program Info Log:",G):($===""||Z==="")&&(ue=!1);ue&&(L.diagnostics={runnable:se,programLog:G,vertexShader:{log:$,prefix:m},fragmentShader:{log:Z,prefix:g}})}s.deleteShader(S),s.deleteShader(M),_=new Or(s,y),w=Fv(s,y)}let _;this.getUniforms=function(){return _===void 0&&A(this),_};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(y,wv)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Av++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=S,this.fragmentShader=M,this}var jv=0,Cu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Iu(e),t.set(e,n)),n}},Iu=class{constructor(e){this.id=jv++,this.code=e,this.usedTimes=0}};function Qv(i){return i===as||i===no||i===io}function eM(i,e,t,n,s,r){let a=new va,o=new Cu,l=new Set,h=[],u=new Map,c=n.logarithmicDepthBuffer,f=n.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function y(_,w,I,L,N,Y){let j=L.fog,G=N.geometry,$=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?L.environment:null,Z=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,se=e.get(_.envMap||$,Z),ue=se&&se.mapping===$a?se.image.height:null,D=d[_.type];_.precision!==null&&(f=n.getMaxPrecision(_.precision),f!==_.precision&&Ge("WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));let H=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,U=H!==void 0?H.length:0,ne=0;G.morphAttributes.position!==void 0&&(ne=1),G.morphAttributes.normal!==void 0&&(ne=2),G.morphAttributes.color!==void 0&&(ne=3);let ye,De,X,fe;if(D){let ze=_i[D];ye=ze.vertexShader,De=ze.fragmentShader}else{ye=_.vertexShader,De=_.fragmentShader;let ze=o.getVertexShaderStage(_),Bt=o.getFragmentShaderStage(_);o.update(_,ze,Bt),X=ze.id,fe=Bt.id}let Q=i.getRenderTarget(),ae=i.state.buffers.depth.getReversed(),ge=N.isInstancedMesh===!0,Me=N.isBatchedMesh===!0,re=!!_.map,te=!!_.matcap,me=!!se,de=!!_.aoMap,Ne=!!_.lightMap,ht=!!_.bumpMap&&_.wireframe===!1,Dt=!!_.normalMap,Nt=!!_.displacementMap,Ot=!!_.emissiveMap,V=!!_.metalnessMap,oe=!!_.roughnessMap,C=_.anisotropy>0,Le=_.clearcoat>0,ve=_.dispersion>0,R=_.iridescence>0,v=_.sheen>0,F=_.transmission>0,k=C&&!!_.anisotropyMap,J=Le&&!!_.clearcoatMap,pe=Le&&!!_.clearcoatNormalMap,_e=Le&&!!_.clearcoatRoughnessMap,ee=R&&!!_.iridescenceMap,ie=R&&!!_.iridescenceThicknessMap,be=v&&!!_.sheenColorMap,Be=v&&!!_.sheenRoughnessMap,Ae=!!_.specularMap,Ee=!!_.specularColorMap,qe=!!_.specularIntensityMap,Ye=F&&!!_.transmissionMap,tt=F&&!!_.thicknessMap,O=!!_.gradientMap,Se=!!_.alphaMap,le=_.alphaTest>0,Te=!!_.alphaHash,Pe=!!_.extensions,he=ei;_.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(he=i.toneMapping);let Ve={shaderID:D,shaderType:_.type,shaderName:_.name,vertexShader:ye,fragmentShader:De,defines:_.defines,customVertexShaderID:X,customFragmentShaderID:fe,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:Me,batchingColor:Me&&N._colorsTexture!==null,instancing:ge,instancingColor:ge&&N.instanceColor!==null,instancingMorph:ge&&N.morphTexture!==null,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:re,matcap:te,envMap:me,envMapMode:me&&se.mapping,envMapCubeUVHeight:ue,aoMap:de,lightMap:Ne,bumpMap:ht,normalMap:Dt,displacementMap:Nt,emissiveMap:Ot,normalMapObjectSpace:Dt&&_.normalMapType===fp,normalMapTangentSpace:Dt&&_.normalMapType===Ur,packedNormalMap:Dt&&_.normalMapType===Ur&&Qv(_.normalMap.format),metalnessMap:V,roughnessMap:oe,anisotropy:C,anisotropyMap:k,clearcoat:Le,clearcoatMap:J,clearcoatNormalMap:pe,clearcoatRoughnessMap:_e,dispersion:ve,iridescence:R,iridescenceMap:ee,iridescenceThicknessMap:ie,sheen:v,sheenColorMap:be,sheenRoughnessMap:Be,specularMap:Ae,specularColorMap:Ee,specularIntensityMap:qe,transmission:F,transmissionMap:Ye,thicknessMap:tt,gradientMap:O,opaque:_.transparent===!1&&_.blending===vs&&_.alphaToCoverage===!1,alphaMap:Se,alphaTest:le,alphaHash:Te,combine:_.combine,mapUv:re&&p(_.map.channel),aoMapUv:de&&p(_.aoMap.channel),lightMapUv:Ne&&p(_.lightMap.channel),bumpMapUv:ht&&p(_.bumpMap.channel),normalMapUv:Dt&&p(_.normalMap.channel),displacementMapUv:Nt&&p(_.displacementMap.channel),emissiveMapUv:Ot&&p(_.emissiveMap.channel),metalnessMapUv:V&&p(_.metalnessMap.channel),roughnessMapUv:oe&&p(_.roughnessMap.channel),anisotropyMapUv:k&&p(_.anisotropyMap.channel),clearcoatMapUv:J&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:pe&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&p(_.clearcoatRoughnessMap.channel),iridescenceMapUv:ee&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:be&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:Be&&p(_.sheenRoughnessMap.channel),specularMapUv:Ae&&p(_.specularMap.channel),specularColorMapUv:Ee&&p(_.specularColorMap.channel),specularIntensityMapUv:qe&&p(_.specularIntensityMap.channel),transmissionMapUv:Ye&&p(_.transmissionMap.channel),thicknessMapUv:tt&&p(_.thicknessMap.channel),alphaMapUv:Se&&p(_.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Dt||C),vertexNormals:!!G.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!G.attributes.uv&&(re||Se),fog:!!j,useFog:_.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||G.attributes.normal===void 0&&Dt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:c,reversedDepthBuffer:ae,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:ne,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:Y.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:he,decodeVideoTexture:re&&_.map.isVideoTexture===!0&&it.getTransfer(_.map.colorSpace)===mt,decodeVideoTextureEmissive:Ot&&_.emissiveMap.isVideoTexture===!0&&it.getTransfer(_.emissiveMap.colorSpace)===mt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ft,flipSided:_.side===$t,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Pe&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&_.extensions.multiDraw===!0||Me)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ve.vertexUv1s=l.has(1),Ve.vertexUv2s=l.has(2),Ve.vertexUv3s=l.has(3),l.clear(),Ve}function m(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let I in _.defines)w.push(I),w.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(g(w,_),b(w,_),w.push(i.outputColorSpace)),w.push(_.customProgramCacheKey),w.join()}function g(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapCubeUVHeight),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.morphAttributeCount),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbes),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function b(_,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function T(_){let w=d[_.type],I;if(w){let L=_i[w];I=ii.clone(L.uniforms)}else I=_.uniforms;return I}function x(_,w){let I=u.get(w);return I!==void 0?++I.usedTimes:(I=new $v(i,w,_,s),h.push(I),u.set(w,I)),I}function S(_){if(--_.usedTimes===0){let w=h.indexOf(_);h[w]=h[h.length-1],h.pop(),u.delete(_.cacheKey),_.destroy()}}function M(_){o.remove(_)}function A(){o.dispose()}return{getParameters:y,getProgramCacheKey:m,getUniforms:T,acquireProgram:x,releaseProgram:S,releaseShaderCache:M,programs:h,dispose:A}}function tM(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function nM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Wp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Xp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,y,m,g){let b=i[e];return b===void 0?(b={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:y,renderOrder:f.renderOrder,z:m,group:g},i[e]=b):(b.id=f.id,b.object=f,b.geometry=d,b.material=p,b.materialVariant=a(f),b.groupOrder=y,b.renderOrder=f.renderOrder,b.z=m,b.group=g),e++,b}function l(f,d,p,y,m,g){let b=o(f,d,p,y,m,g);p.transmission>0?n.push(b):p.transparent===!0?s.push(b):t.push(b)}function h(f,d,p,y,m,g){let b=o(f,d,p,y,m,g);p.transmission>0?n.unshift(b):p.transparent===!0?s.unshift(b):t.unshift(b)}function u(f,d,p){t.length>1&&t.sort(f||nM),n.length>1&&n.sort(d||Wp),s.length>1&&s.sort(d||Wp),p&&(t.reverse(),n.reverse(),s.reverse())}function c(){for(let f=e,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:h,finish:c,sort:u}}function iM(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Xp,i.set(n,[a])):s>=r.length?(a=new Xp,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function sM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Ce};break;case"SpotLight":t={position:new P,direction:new P,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function rM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var aM=0;function oM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function lM(i){let e=new sM,t=rM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new P);let s=new P,r=new Qe,a=new Qe;function o(h){let u=0,c=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,p=0,y=0,m=0,g=0,b=0,T=0,x=0,S=0,M=0,A=0;h.sort(oM);for(let w=0,I=h.length;w<I;w++){let L=h[w],N=L.color,Y=L.intensity,j=L.distance,G=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===as?G=L.shadow.map.texture:G=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=N.r*Y,c+=N.g*Y,f+=N.b*Y;else if(L.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(L.sh.coefficients[$],Y);A++}else if(L.isDirectionalLight){let $=e.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Z=L.shadow,se=t.get(L);se.shadowIntensity=Z.intensity,se.shadowBias=Z.bias,se.shadowNormalBias=Z.normalBias,se.shadowRadius=Z.radius,se.shadowMapSize=Z.mapSize,n.directionalShadow[d]=se,n.directionalShadowMap[d]=G,n.directionalShadowMatrix[d]=L.shadow.matrix,b++}n.directional[d]=$,d++}else if(L.isSpotLight){let $=e.get(L);$.position.setFromMatrixPosition(L.matrixWorld),$.color.copy(N).multiplyScalar(Y),$.distance=j,$.coneCos=Math.cos(L.angle),$.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),$.decay=L.decay,n.spot[y]=$;let Z=L.shadow;if(L.map&&(n.spotLightMap[S]=L.map,S++,Z.updateMatrices(L),L.castShadow&&M++),n.spotLightMatrix[y]=Z.matrix,L.castShadow){let se=t.get(L);se.shadowIntensity=Z.intensity,se.shadowBias=Z.bias,se.shadowNormalBias=Z.normalBias,se.shadowRadius=Z.radius,se.shadowMapSize=Z.mapSize,n.spotShadow[y]=se,n.spotShadowMap[y]=G,x++}y++}else if(L.isRectAreaLight){let $=e.get(L);$.color.copy(N).multiplyScalar(Y),$.halfWidth.set(L.width*.5,0,0),$.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=$,m++}else if(L.isPointLight){let $=e.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),$.distance=L.distance,$.decay=L.decay,L.castShadow){let Z=L.shadow,se=t.get(L);se.shadowIntensity=Z.intensity,se.shadowBias=Z.bias,se.shadowNormalBias=Z.normalBias,se.shadowRadius=Z.radius,se.shadowMapSize=Z.mapSize,se.shadowCameraNear=Z.camera.near,se.shadowCameraFar=Z.camera.far,n.pointShadow[p]=se,n.pointShadowMap[p]=G,n.pointShadowMatrix[p]=L.shadow.matrix,T++}n.point[p]=$,p++}else if(L.isHemisphereLight){let $=e.get(L);$.skyColor.copy(L.color).multiplyScalar(Y),$.groundColor.copy(L.groundColor).multiplyScalar(Y),n.hemi[g]=$,g++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=c,n.ambient[2]=f;let _=n.hash;(_.directionalLength!==d||_.pointLength!==p||_.spotLength!==y||_.rectAreaLength!==m||_.hemiLength!==g||_.numDirectionalShadows!==b||_.numPointShadows!==T||_.numSpotShadows!==x||_.numSpotMaps!==S||_.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=y,n.rectArea.length=m,n.point.length=p,n.hemi.length=g,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=x+S-M,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=A,_.directionalLength=d,_.pointLength=p,_.spotLength=y,_.rectAreaLength=m,_.hemiLength=g,_.numDirectionalShadows=b,_.numPointShadows=T,_.numSpotShadows=x,_.numSpotMaps=S,_.numLightProbes=A,n.version=aM++)}function l(h,u){let c=0,f=0,d=0,p=0,y=0,m=u.matrixWorldInverse;for(let g=0,b=h.length;g<b;g++){let T=h[g];if(T.isDirectionalLight){let x=n.directional[c];x.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),c++}else if(T.isSpotLight){let x=n.spot[d];x.position.setFromMatrixPosition(T.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(T.isRectAreaLight){let x=n.rectArea[p];x.position.setFromMatrixPosition(T.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(T.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(T.width*.5,0,0),x.halfHeight.set(0,T.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),p++}else if(T.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(T.matrixWorld),x.position.applyMatrix4(m),f++}else if(T.isHemisphereLight){let x=n.hemi[y];x.direction.setFromMatrixPosition(T.matrixWorld),x.direction.transformDirection(m),y++}}}return{setup:o,setupView:l,state:n}}function qp(i){let e=new lM(i),t=[],n=[],s=[];function r(f){c.camera=f,t.length=0,n.length=0,s.length=0}function a(f){t.push(f)}function o(f){n.push(f)}function l(f){s.push(f)}function h(){e.setup(t)}function u(f){e.setupView(t,f)}let c={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:h,setupLightsView:u,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function cM(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new qp(i),e.set(s,[o])):r>=a.length?(o=new qp(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var hM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,uM=`uniform sampler2D shadow_pass;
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
}`,fM=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],dM=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],Yp=new Qe,oo=new P,Su=new P;function pM(i,e,t){let n=new Mr,s=new xe,r=new xe,a=new gt,o=new El,l=new Tl,h={},u=t.maxTextureSize,c={[jn]:$t,[$t]:jn,[Ft]:Ft},f=new wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:hM,fragmentShader:uM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new xt;p.setAttribute("position",new Lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new z(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fs;let g=this.type;this.render=function(M,A,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===zd&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Fs);let w=i.getRenderTarget(),I=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),N=i.state;N.setBlending(kn),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let Y=g!==this.type;Y&&A.traverse(function(j){j.material&&(Array.isArray(j.material)?j.material.forEach(G=>G.needsUpdate=!0):j.material.needsUpdate=!0)});for(let j=0,G=M.length;j<G;j++){let $=M[j],Z=$.shadow;if(Z===void 0){Ge("WebGLShadowMap:",$,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let se=Z.getFrameExtents();s.multiply(se),r.copy(Z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/se.x),s.x=r.x*se.x,Z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/se.y),s.y=r.y*se.y,Z.mapSize.y=r.y));let ue=i.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=ue,Z.map===null||Y===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===Ir){if($.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new Jt(s.x,s.y,{format:as,type:fn,minFilter:Gt,magFilter:Gt,generateMipmaps:!1}),Z.map.texture.name=$.name+".shadowMap",Z.map.depthTexture=new Ii(s.x,s.y,Ln),Z.map.depthTexture.name=$.name+".shadowMapDepth",Z.map.depthTexture.format=di,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=Ut,Z.map.depthTexture.magFilter=Ut}else $.isPointLight?(Z.map=new Cc(s.x),Z.map.depthTexture=new gl(s.x,ni)):(Z.map=new Jt(s.x,s.y),Z.map.depthTexture=new Ii(s.x,s.y,ni)),Z.map.depthTexture.name=$.name+".shadowMap",Z.map.depthTexture.format=di,this.type===Fs?(Z.map.depthTexture.compareFunction=ue?wc:Tc,Z.map.depthTexture.minFilter=Gt,Z.map.depthTexture.magFilter=Gt):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=Ut,Z.map.depthTexture.magFilter=Ut);Z.camera.updateProjectionMatrix()}let D=Z.map.isWebGLCubeRenderTarget?6:1;for(let H=0;H<D;H++){if(Z.map.isWebGLCubeRenderTarget)i.setRenderTarget(Z.map,H),i.clear();else{H===0&&(i.setRenderTarget(Z.map),i.clear());let U=Z.getViewport(H);a.set(r.x*U.x,r.y*U.y,r.x*U.z,r.y*U.w),N.viewport(a)}if($.isPointLight){let U=Z.camera,ne=Z.matrix,ye=$.distance||U.far;ye!==U.far&&(U.far=ye,U.updateProjectionMatrix()),oo.setFromMatrixPosition($.matrixWorld),U.position.copy(oo),Su.copy(U.position),Su.add(fM[H]),U.up.copy(dM[H]),U.lookAt(Su),U.updateMatrixWorld(),ne.makeTranslation(-oo.x,-oo.y,-oo.z),Yp.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(Yp,U.coordinateSystem,U.reversedDepth)}else Z.updateMatrices($);n=Z.getFrustum(),x(A,_,Z.camera,$,this.type)}Z.isPointLightShadow!==!0&&this.type===Ir&&b(Z,_),Z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(w,I,L)};function b(M,A){let _=e.update(y);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Jt(s.x,s.y,{format:as,type:fn})),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(A,null,_,f,y,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(A,null,_,d,y,null)}function T(M,A,_,w){let I=null,L=_.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(L!==void 0)I=L;else if(I=_.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let N=I.uuid,Y=A.uuid,j=h[N];j===void 0&&(j={},h[N]=j);let G=j[Y];G===void 0&&(G=I.clone(),j[Y]=G,A.addEventListener("dispose",S)),I=G}if(I.visible=A.visible,I.wireframe=A.wireframe,w===Ir?I.side=A.shadowSide!==null?A.shadowSide:A.side:I.side=A.shadowSide!==null?A.shadowSide:c[A.side],I.alphaMap=A.alphaMap,I.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,I.map=A.map,I.clipShadows=A.clipShadows,I.clippingPlanes=A.clippingPlanes,I.clipIntersection=A.clipIntersection,I.displacementMap=A.displacementMap,I.displacementScale=A.displacementScale,I.displacementBias=A.displacementBias,I.wireframeLinewidth=A.wireframeLinewidth,I.linewidth=A.linewidth,_.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let N=i.properties.get(I);N.light=_}return I}function x(M,A,_,w,I){if(M.visible===!1)return;if(M.layers.test(A.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&I===Ir)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,M.matrixWorld);let Y=e.update(M),j=M.material;if(Array.isArray(j)){let G=Y.groups;for(let $=0,Z=G.length;$<Z;$++){let se=G[$],ue=j[se.materialIndex];if(ue&&ue.visible){let D=T(M,ue,w,I);M.onBeforeShadow(i,M,A,_,Y,D,se),i.renderBufferDirect(_,null,Y,D,M,se),M.onAfterShadow(i,M,A,_,Y,D,se)}}}else if(j.visible){let G=T(M,j,w,I);M.onBeforeShadow(i,M,A,_,Y,G,null),i.renderBufferDirect(_,null,Y,G,M,null),M.onAfterShadow(i,M,A,_,Y,G,null)}}let N=M.children;for(let Y=0,j=N.length;Y<j;Y++)x(N[Y],A,_,w,I)}function S(M){M.target.removeEventListener("dispose",S);for(let _ in h){let w=h[_],I=M.target.uuid;I in w&&(w[I].dispose(),delete w[I])}}}function mM(i,e){function t(){let O=!1,Se=new gt,le=null,Te=new gt(0,0,0,0);return{setMask:function(Pe){le!==Pe&&!O&&(i.colorMask(Pe,Pe,Pe,Pe),le=Pe)},setLocked:function(Pe){O=Pe},setClear:function(Pe,he,Ve,ze,Bt){Bt===!0&&(Pe*=ze,he*=ze,Ve*=ze),Se.set(Pe,he,Ve,ze),Te.equals(Se)===!1&&(i.clearColor(Pe,he,Ve,ze),Te.copy(Se))},reset:function(){O=!1,le=null,Te.set(-1,0,0,0)}}}function n(){let O=!1,Se=!1,le=null,Te=null,Pe=null;return{setReversed:function(he){if(Se!==he){let Ve=e.get("EXT_clip_control");he?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),Se=he;let ze=Pe;Pe=null,this.setClear(ze)}},getReversed:function(){return Se},setTest:function(he){he?Q(i.DEPTH_TEST):ae(i.DEPTH_TEST)},setMask:function(he){le!==he&&!O&&(i.depthMask(he),le=he)},setFunc:function(he){if(Se&&(he=bp[he]),Te!==he){switch(he){case il:i.depthFunc(i.NEVER);break;case sl:i.depthFunc(i.ALWAYS);break;case rl:i.depthFunc(i.LESS);break;case Ms:i.depthFunc(i.LEQUAL);break;case al:i.depthFunc(i.EQUAL);break;case ol:i.depthFunc(i.GEQUAL);break;case ll:i.depthFunc(i.GREATER);break;case cl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Te=he}},setLocked:function(he){O=he},setClear:function(he){Pe!==he&&(Pe=he,Se&&(he=1-he),i.clearDepth(he))},reset:function(){O=!1,le=null,Te=null,Pe=null,Se=!1}}}function s(){let O=!1,Se=null,le=null,Te=null,Pe=null,he=null,Ve=null,ze=null,Bt=null;return{setTest:function(Rt){O||(Rt?Q(i.STENCIL_TEST):ae(i.STENCIL_TEST))},setMask:function(Rt){Se!==Rt&&!O&&(i.stencilMask(Rt),Se=Rt)},setFunc:function(Rt,ai,oi){(le!==Rt||Te!==ai||Pe!==oi)&&(i.stencilFunc(Rt,ai,oi),le=Rt,Te=ai,Pe=oi)},setOp:function(Rt,ai,oi){(he!==Rt||Ve!==ai||ze!==oi)&&(i.stencilOp(Rt,ai,oi),he=Rt,Ve=ai,ze=oi)},setLocked:function(Rt){O=Rt},setClear:function(Rt){Bt!==Rt&&(i.clearStencil(Rt),Bt=Rt)},reset:function(){O=!1,Se=null,le=null,Te=null,Pe=null,he=null,Ve=null,ze=null,Bt=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,h=new WeakMap,u={},c={},f={},d=new WeakMap,p=[],y=null,m=!1,g=null,b=null,T=null,x=null,S=null,M=null,A=null,_=new Ce(0,0,0),w=0,I=!1,L=null,N=null,Y=null,j=null,G=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,se=0,ue=i.getParameter(i.VERSION);ue.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(ue)[1]),Z=se>=1):ue.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(ue)[1]),Z=se>=2);let D=null,H={},U=i.getParameter(i.SCISSOR_BOX),ne=i.getParameter(i.VIEWPORT),ye=new gt().fromArray(U),De=new gt().fromArray(ne);function X(O,Se,le,Te){let Pe=new Uint8Array(4),he=i.createTexture();i.bindTexture(O,he),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ve=0;Ve<le;Ve++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(Se,0,i.RGBA,1,1,Te,0,i.RGBA,i.UNSIGNED_BYTE,Pe):i.texImage2D(Se+Ve,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pe);return he}let fe={};fe[i.TEXTURE_2D]=X(i.TEXTURE_2D,i.TEXTURE_2D,1),fe[i.TEXTURE_CUBE_MAP]=X(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[i.TEXTURE_2D_ARRAY]=X(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),fe[i.TEXTURE_3D]=X(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Q(i.DEPTH_TEST),a.setFunc(Ms),ht(!1),Dt(Kh),Q(i.CULL_FACE),de(kn);function Q(O){u[O]!==!0&&(i.enable(O),u[O]=!0)}function ae(O){u[O]!==!1&&(i.disable(O),u[O]=!1)}function ge(O,Se){return f[O]!==Se?(i.bindFramebuffer(O,Se),f[O]=Se,O===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Se),O===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Se),!0):!1}function Me(O,Se){let le=p,Te=!1;if(O){le=d.get(Se),le===void 0&&(le=[],d.set(Se,le));let Pe=O.textures;if(le.length!==Pe.length||le[0]!==i.COLOR_ATTACHMENT0){for(let he=0,Ve=Pe.length;he<Ve;he++)le[he]=i.COLOR_ATTACHMENT0+he;le.length=Pe.length,Te=!0}}else le[0]!==i.BACK&&(le[0]=i.BACK,Te=!0);Te&&i.drawBuffers(le)}function re(O){return y!==O?(i.useProgram(O),y=O,!0):!1}let te={[Ki]:i.FUNC_ADD,[Hd]:i.FUNC_SUBTRACT,[Gd]:i.FUNC_REVERSE_SUBTRACT};te[Vd]=i.MIN,te[Wd]=i.MAX;let me={[Xd]:i.ZERO,[qd]:i.ONE,[Yd]:i.SRC_COLOR,[tl]:i.SRC_ALPHA,[Qd]:i.SRC_ALPHA_SATURATE,[$d]:i.DST_COLOR,[Kd]:i.DST_ALPHA,[Zd]:i.ONE_MINUS_SRC_COLOR,[nl]:i.ONE_MINUS_SRC_ALPHA,[jd]:i.ONE_MINUS_DST_COLOR,[Jd]:i.ONE_MINUS_DST_ALPHA,[ep]:i.CONSTANT_COLOR,[tp]:i.ONE_MINUS_CONSTANT_COLOR,[np]:i.CONSTANT_ALPHA,[ip]:i.ONE_MINUS_CONSTANT_ALPHA};function de(O,Se,le,Te,Pe,he,Ve,ze,Bt,Rt){if(O===kn){m===!0&&(ae(i.BLEND),m=!1);return}if(m===!1&&(Q(i.BLEND),m=!0),O!==kd){if(O!==g||Rt!==I){if((b!==Ki||S!==Ki)&&(i.blendEquation(i.FUNC_ADD),b=Ki,S=Ki),Rt)switch(O){case vs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pn:i.blendFunc(i.ONE,i.ONE);break;case Jh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $h:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ze("WebGLState: Invalid blending: ",O);break}else switch(O){case vs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Jh:Ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $h:Ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ze("WebGLState: Invalid blending: ",O);break}T=null,x=null,M=null,A=null,_.set(0,0,0),w=0,g=O,I=Rt}return}Pe=Pe||Se,he=he||le,Ve=Ve||Te,(Se!==b||Pe!==S)&&(i.blendEquationSeparate(te[Se],te[Pe]),b=Se,S=Pe),(le!==T||Te!==x||he!==M||Ve!==A)&&(i.blendFuncSeparate(me[le],me[Te],me[he],me[Ve]),T=le,x=Te,M=he,A=Ve),(ze.equals(_)===!1||Bt!==w)&&(i.blendColor(ze.r,ze.g,ze.b,Bt),_.copy(ze),w=Bt),g=O,I=!1}function Ne(O,Se){O.side===Ft?ae(i.CULL_FACE):Q(i.CULL_FACE);let le=O.side===$t;Se&&(le=!le),ht(le),O.blending===vs&&O.transparent===!1?de(kn):de(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let Te=O.stencilWrite;o.setTest(Te),Te&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Ot(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):ae(i.SAMPLE_ALPHA_TO_COVERAGE)}function ht(O){L!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),L=O)}function Dt(O){O!==Od?(Q(i.CULL_FACE),O!==N&&(O===Kh?i.cullFace(i.BACK):O===Bd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ae(i.CULL_FACE),N=O}function Nt(O){O!==Y&&(Z&&i.lineWidth(O),Y=O)}function Ot(O,Se,le){O?(Q(i.POLYGON_OFFSET_FILL),(j!==Se||G!==le)&&(j=Se,G=le,a.getReversed()&&(Se=-Se),i.polygonOffset(Se,le))):ae(i.POLYGON_OFFSET_FILL)}function V(O){O?Q(i.SCISSOR_TEST):ae(i.SCISSOR_TEST)}function oe(O){O===void 0&&(O=i.TEXTURE0+$-1),D!==O&&(i.activeTexture(O),D=O)}function C(O,Se,le){le===void 0&&(D===null?le=i.TEXTURE0+$-1:le=D);let Te=H[le];Te===void 0&&(Te={type:void 0,texture:void 0},H[le]=Te),(Te.type!==O||Te.texture!==Se)&&(D!==le&&(i.activeTexture(le),D=le),i.bindTexture(O,Se||fe[O]),Te.type=O,Te.texture=Se)}function Le(){let O=H[D];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function ve(){try{i.compressedTexImage2D(...arguments)}catch(O){Ze("WebGLState:",O)}}function R(){try{i.compressedTexImage3D(...arguments)}catch(O){Ze("WebGLState:",O)}}function v(){try{i.texSubImage2D(...arguments)}catch(O){Ze("WebGLState:",O)}}function F(){try{i.texSubImage3D(...arguments)}catch(O){Ze("WebGLState:",O)}}function k(){try{i.compressedTexSubImage2D(...arguments)}catch(O){Ze("WebGLState:",O)}}function J(){try{i.compressedTexSubImage3D(...arguments)}catch(O){Ze("WebGLState:",O)}}function pe(){try{i.texStorage2D(...arguments)}catch(O){Ze("WebGLState:",O)}}function _e(){try{i.texStorage3D(...arguments)}catch(O){Ze("WebGLState:",O)}}function ee(){try{i.texImage2D(...arguments)}catch(O){Ze("WebGLState:",O)}}function ie(){try{i.texImage3D(...arguments)}catch(O){Ze("WebGLState:",O)}}function be(O){return c[O]!==void 0?c[O]:i.getParameter(O)}function Be(O,Se){c[O]!==Se&&(i.pixelStorei(O,Se),c[O]=Se)}function Ae(O){ye.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),ye.copy(O))}function Ee(O){De.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),De.copy(O))}function qe(O,Se){let le=h.get(Se);le===void 0&&(le=new WeakMap,h.set(Se,le));let Te=le.get(O);Te===void 0&&(Te=i.getUniformBlockIndex(Se,O.name),le.set(O,Te))}function Ye(O,Se){let Te=h.get(Se).get(O);l.get(Se)!==Te&&(i.uniformBlockBinding(Se,Te,O.__bindingPointIndex),l.set(Se,Te))}function tt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},c={},D=null,H={},f={},d=new WeakMap,p=[],y=null,m=!1,g=null,b=null,T=null,x=null,S=null,M=null,A=null,_=new Ce(0,0,0),w=0,I=!1,L=null,N=null,Y=null,j=null,G=null,ye.set(0,0,i.canvas.width,i.canvas.height),De.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Q,disable:ae,bindFramebuffer:ge,drawBuffers:Me,useProgram:re,setBlending:de,setMaterial:Ne,setFlipSided:ht,setCullFace:Dt,setLineWidth:Nt,setPolygonOffset:Ot,setScissorTest:V,activeTexture:oe,bindTexture:C,unbindTexture:Le,compressedTexImage2D:ve,compressedTexImage3D:R,texImage2D:ee,texImage3D:ie,pixelStorei:Be,getParameter:be,updateUBOMapping:qe,uniformBlockBinding:Ye,texStorage2D:pe,texStorage3D:_e,texSubImage2D:v,texSubImage3D:F,compressedTexSubImage2D:k,compressedTexSubImage3D:J,scissor:Ae,viewport:Ee,reset:tt}}function gM(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new xe,u=new WeakMap,c=new Set,f,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(R){}function y(R,v){return p?new OffscreenCanvas(R,v):mr("canvas")}function m(R,v,F){let k=1,J=ve(R);if((J.width>F||J.height>F)&&(k=F/Math.max(J.width,J.height)),k<1)if(typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&R instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&R instanceof ImageBitmap||typeof VideoFrame!="undefined"&&R instanceof VideoFrame){let pe=Math.floor(k*J.width),_e=Math.floor(k*J.height);f===void 0&&(f=y(pe,_e));let ee=v?y(pe,_e):f;return ee.width=pe,ee.height=_e,ee.getContext("2d").drawImage(R,0,0,pe,_e),Ge("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+pe+"x"+_e+")."),ee}else return"data"in R&&Ge("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),R;return R}function g(R){return R.generateMipmaps}function b(R){i.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(R,v,F,k,J,pe=!1){if(R!==null){if(i[R]!==void 0)return i[R];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let _e;k&&(_e=e.get("EXT_texture_norm16"),_e||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=v;if(v===i.RED&&(F===i.FLOAT&&(ee=i.R32F),F===i.HALF_FLOAT&&(ee=i.R16F),F===i.UNSIGNED_BYTE&&(ee=i.R8),F===i.UNSIGNED_SHORT&&_e&&(ee=_e.R16_EXT),F===i.SHORT&&_e&&(ee=_e.R16_SNORM_EXT)),v===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(ee=i.R8UI),F===i.UNSIGNED_SHORT&&(ee=i.R16UI),F===i.UNSIGNED_INT&&(ee=i.R32UI),F===i.BYTE&&(ee=i.R8I),F===i.SHORT&&(ee=i.R16I),F===i.INT&&(ee=i.R32I)),v===i.RG&&(F===i.FLOAT&&(ee=i.RG32F),F===i.HALF_FLOAT&&(ee=i.RG16F),F===i.UNSIGNED_BYTE&&(ee=i.RG8),F===i.UNSIGNED_SHORT&&_e&&(ee=_e.RG16_EXT),F===i.SHORT&&_e&&(ee=_e.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(ee=i.RG8UI),F===i.UNSIGNED_SHORT&&(ee=i.RG16UI),F===i.UNSIGNED_INT&&(ee=i.RG32UI),F===i.BYTE&&(ee=i.RG8I),F===i.SHORT&&(ee=i.RG16I),F===i.INT&&(ee=i.RG32I)),v===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),F===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),F===i.UNSIGNED_INT&&(ee=i.RGB32UI),F===i.BYTE&&(ee=i.RGB8I),F===i.SHORT&&(ee=i.RGB16I),F===i.INT&&(ee=i.RGB32I)),v===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),F===i.UNSIGNED_INT&&(ee=i.RGBA32UI),F===i.BYTE&&(ee=i.RGBA8I),F===i.SHORT&&(ee=i.RGBA16I),F===i.INT&&(ee=i.RGBA32I)),v===i.RGB&&(F===i.UNSIGNED_SHORT&&_e&&(ee=_e.RGB16_EXT),F===i.SHORT&&_e&&(ee=_e.RGB16_SNORM_EXT),F===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(ee=i.R11F_G11F_B10F)),v===i.RGBA){let ie=pe?xa:it.getTransfer(J);F===i.FLOAT&&(ee=i.RGBA32F),F===i.HALF_FLOAT&&(ee=i.RGBA16F),F===i.UNSIGNED_BYTE&&(ee=ie===mt?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT&&_e&&(ee=_e.RGBA16_EXT),F===i.SHORT&&_e&&(ee=_e.RGBA16_SNORM_EXT),F===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function S(R,v){let F;return R?v===null||v===ni||v===Dr?F=i.DEPTH24_STENCIL8:v===Ln?F=i.DEPTH32F_STENCIL8:v===Lr&&(F=i.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===ni||v===Dr?F=i.DEPTH_COMPONENT24:v===Ln?F=i.DEPTH_COMPONENT32F:v===Lr&&(F=i.DEPTH_COMPONENT16),F}function M(R,v){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ut&&R.minFilter!==Gt?Math.log2(Math.max(v.width,v.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?v.mipmaps.length:1}function A(R){let v=R.target;v.removeEventListener("dispose",A),w(v),v.isVideoTexture&&u.delete(v),v.isHTMLTexture&&c.delete(v)}function _(R){let v=R.target;v.removeEventListener("dispose",_),L(v)}function w(R){let v=n.get(R);if(v.__webglInit===void 0)return;let F=R.source,k=d.get(F);if(k){let J=k[v.__cacheKey];J.usedTimes--,J.usedTimes===0&&I(R),Object.keys(k).length===0&&d.delete(F)}n.remove(R)}function I(R){let v=n.get(R);i.deleteTexture(v.__webglTexture);let F=R.source,k=d.get(F);delete k[v.__cacheKey],a.memory.textures--}function L(R){let v=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let k=0;k<6;k++){if(Array.isArray(v.__webglFramebuffer[k]))for(let J=0;J<v.__webglFramebuffer[k].length;J++)i.deleteFramebuffer(v.__webglFramebuffer[k][J]);else i.deleteFramebuffer(v.__webglFramebuffer[k]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[k])}else{if(Array.isArray(v.__webglFramebuffer))for(let k=0;k<v.__webglFramebuffer.length;k++)i.deleteFramebuffer(v.__webglFramebuffer[k]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let k=0;k<v.__webglColorRenderbuffer.length;k++)v.__webglColorRenderbuffer[k]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[k]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let F=R.textures;for(let k=0,J=F.length;k<J;k++){let pe=n.get(F[k]);pe.__webglTexture&&(i.deleteTexture(pe.__webglTexture),a.memory.textures--),n.remove(F[k])}n.remove(R)}let N=0;function Y(){N=0}function j(){return N}function G(R){N=R}function $(){let R=N;return R>=s.maxTextures&&Ge("WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),N+=1,R}function Z(R){let v=[];return v.push(R.wrapS),v.push(R.wrapT),v.push(R.wrapR||0),v.push(R.magFilter),v.push(R.minFilter),v.push(R.anisotropy),v.push(R.internalFormat),v.push(R.format),v.push(R.type),v.push(R.generateMipmaps),v.push(R.premultiplyAlpha),v.push(R.flipY),v.push(R.unpackAlignment),v.push(R.colorSpace),v.join()}function se(R,v){let F=n.get(R);if(R.isVideoTexture&&C(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&F.__version!==R.version){let k=R.image;if(k===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(k.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{ae(F,R,v);return}}else R.isExternalTexture&&(F.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+v)}function ue(R,v){let F=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&F.__version!==R.version){ae(F,R,v);return}else R.isExternalTexture&&(F.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+v)}function D(R,v){let F=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&F.__version!==R.version){ae(F,R,v);return}t.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+v)}function H(R,v){let F=n.get(R);if(R.isCubeDepthTexture!==!0&&R.version>0&&F.__version!==R.version){ge(F,R,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+v)}let U={[fi]:i.REPEAT,[On]:i.CLAMP_TO_EDGE,[dr]:i.MIRRORED_REPEAT},ne={[Ut]:i.NEAREST,[kl]:i.NEAREST_MIPMAP_NEAREST,[zs]:i.NEAREST_MIPMAP_LINEAR,[Gt]:i.LINEAR,[Pr]:i.LINEAR_MIPMAP_NEAREST,[ti]:i.LINEAR_MIPMAP_LINEAR},ye={[dp]:i.NEVER,[yp]:i.ALWAYS,[pp]:i.LESS,[Tc]:i.LEQUAL,[mp]:i.EQUAL,[wc]:i.GEQUAL,[gp]:i.GREATER,[xp]:i.NOTEQUAL};function De(R,v){if(v.type===Ln&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Gt||v.magFilter===Pr||v.magFilter===zs||v.magFilter===ti||v.minFilter===Gt||v.minFilter===Pr||v.minFilter===zs||v.minFilter===ti)&&Ge("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,U[v.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,U[v.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,U[v.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,ne[v.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,ne[v.minFilter]),v.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,ye[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Ut||v.minFilter!==zs&&v.minFilter!==ti||v.type===Ln&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function X(R,v){let F=!1;R.__webglInit===void 0&&(R.__webglInit=!0,v.addEventListener("dispose",A));let k=v.source,J=d.get(k);J===void 0&&(J={},d.set(k,J));let pe=Z(v);if(pe!==R.__cacheKey){J[pe]===void 0&&(J[pe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),J[pe].usedTimes++;let _e=J[R.__cacheKey];_e!==void 0&&(J[R.__cacheKey].usedTimes--,_e.usedTimes===0&&I(v)),R.__cacheKey=pe,R.__webglTexture=J[pe].texture}return F}function fe(R,v,F){return Math.floor(Math.floor(R/F)/v)}function Q(R,v,F,k){let pe=R.updateRanges;if(pe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,F,k,v.data);else{pe.sort((Be,Ae)=>Be.start-Ae.start);let _e=0;for(let Be=1;Be<pe.length;Be++){let Ae=pe[_e],Ee=pe[Be],qe=Ae.start+Ae.count,Ye=fe(Ee.start,v.width,4),tt=fe(Ae.start,v.width,4);Ee.start<=qe+1&&Ye===tt&&fe(Ee.start+Ee.count-1,v.width,4)===Ye?Ae.count=Math.max(Ae.count,Ee.start+Ee.count-Ae.start):(++_e,pe[_e]=Ee)}pe.length=_e+1;let ee=t.getParameter(i.UNPACK_ROW_LENGTH),ie=t.getParameter(i.UNPACK_SKIP_PIXELS),be=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let Be=0,Ae=pe.length;Be<Ae;Be++){let Ee=pe[Be],qe=Math.floor(Ee.start/4),Ye=Math.ceil(Ee.count/4),tt=qe%v.width,O=Math.floor(qe/v.width),Se=Ye,le=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,tt),t.pixelStorei(i.UNPACK_SKIP_ROWS,O),t.texSubImage2D(i.TEXTURE_2D,0,tt,O,Se,le,F,k,v.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ee),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,be)}}function ae(R,v,F){let k=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(k=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(k=i.TEXTURE_3D);let J=X(R,v),pe=v.source;t.bindTexture(k,R.__webglTexture,i.TEXTURE0+F);let _e=n.get(pe);if(pe.version!==_e.__version||J===!0){if(t.activeTexture(i.TEXTURE0+F),(typeof ImageBitmap!="undefined"&&v.image instanceof ImageBitmap)===!1){let le=it.getPrimaries(it.workingColorSpace),Te=v.colorSpace===Oi?null:it.getPrimaries(v.colorSpace),Pe=v.colorSpace===Oi||le===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let ie=m(v.image,!1,s.maxTextureSize);ie=Le(v,ie);let be=r.convert(v.format,v.colorSpace),Be=r.convert(v.type),Ae=x(v.internalFormat,be,Be,v.normalized,v.colorSpace,v.isVideoTexture);De(k,v);let Ee,qe=v.mipmaps,Ye=v.isVideoTexture!==!0,tt=_e.__version===void 0||J===!0,O=pe.dataReady,Se=M(v,ie);if(v.isDepthTexture)Ae=S(v.format===rs,v.type),tt&&(Ye?t.texStorage2D(i.TEXTURE_2D,1,Ae,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,Ae,ie.width,ie.height,0,be,Be,null));else if(v.isDataTexture)if(qe.length>0){Ye&&tt&&t.texStorage2D(i.TEXTURE_2D,Se,Ae,qe[0].width,qe[0].height);for(let le=0,Te=qe.length;le<Te;le++)Ee=qe[le],Ye?O&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Ee.width,Ee.height,be,Be,Ee.data):t.texImage2D(i.TEXTURE_2D,le,Ae,Ee.width,Ee.height,0,be,Be,Ee.data);v.generateMipmaps=!1}else Ye?(tt&&t.texStorage2D(i.TEXTURE_2D,Se,Ae,ie.width,ie.height),O&&Q(v,ie,be,Be)):t.texImage2D(i.TEXTURE_2D,0,Ae,ie.width,ie.height,0,be,Be,ie.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Ye&&tt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Se,Ae,qe[0].width,qe[0].height,ie.depth);for(let le=0,Te=qe.length;le<Te;le++)if(Ee=qe[le],v.format!==Dn)if(be!==null)if(Ye){if(O)if(v.layerUpdates.size>0){let Pe=fu(Ee.width,Ee.height,v.format,v.type);for(let he of v.layerUpdates){let Ve=Ee.data.subarray(he*Pe/Ee.data.BYTES_PER_ELEMENT,(he+1)*Pe/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,he,Ee.width,Ee.height,1,be,Ve)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,Ee.width,Ee.height,ie.depth,be,Ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,Ae,Ee.width,Ee.height,ie.depth,0,Ee.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ye?O&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,Ee.width,Ee.height,ie.depth,be,Be,Ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,Ae,Ee.width,Ee.height,ie.depth,0,be,Be,Ee.data)}else{Ye&&tt&&t.texStorage2D(i.TEXTURE_2D,Se,Ae,qe[0].width,qe[0].height);for(let le=0,Te=qe.length;le<Te;le++)Ee=qe[le],v.format!==Dn?be!==null?Ye?O&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,Ee.width,Ee.height,be,Ee.data):t.compressedTexImage2D(i.TEXTURE_2D,le,Ae,Ee.width,Ee.height,0,Ee.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ye?O&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Ee.width,Ee.height,be,Be,Ee.data):t.texImage2D(i.TEXTURE_2D,le,Ae,Ee.width,Ee.height,0,be,Be,Ee.data)}else if(v.isDataArrayTexture)if(Ye){if(tt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Se,Ae,ie.width,ie.height,ie.depth),O)if(v.layerUpdates.size>0){let le=fu(ie.width,ie.height,v.format,v.type);for(let Te of v.layerUpdates){let Pe=ie.data.subarray(Te*le/ie.data.BYTES_PER_ELEMENT,(Te+1)*le/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Te,ie.width,ie.height,1,be,Be,Pe)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,be,Be,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ae,ie.width,ie.height,ie.depth,0,be,Be,ie.data);else if(v.isData3DTexture)Ye?(tt&&t.texStorage3D(i.TEXTURE_3D,Se,Ae,ie.width,ie.height,ie.depth),O&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,be,Be,ie.data)):t.texImage3D(i.TEXTURE_3D,0,Ae,ie.width,ie.height,ie.depth,0,be,Be,ie.data);else if(v.isFramebufferTexture){if(tt)if(Ye)t.texStorage2D(i.TEXTURE_2D,Se,Ae,ie.width,ie.height);else{let le=ie.width,Te=ie.height;for(let Pe=0;Pe<Se;Pe++)t.texImage2D(i.TEXTURE_2D,Pe,Ae,le,Te,0,be,Be,null),le>>=1,Te>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in i){let le=i.canvas;if(le.hasAttribute("layoutsubtree")||le.setAttribute("layoutsubtree","true"),ie.parentNode!==le){le.appendChild(ie),c.add(v),le.onpaint=Te=>{let Pe=Te.changedElements;for(let he of c)Pe.includes(he.image)&&(he.needsUpdate=!0)},le.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ie);else{let Pe=i.RGBA,he=i.RGBA,Ve=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Pe,he,Ve,ie)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(qe.length>0){if(Ye&&tt){let le=ve(qe[0]);t.texStorage2D(i.TEXTURE_2D,Se,Ae,le.width,le.height)}for(let le=0,Te=qe.length;le<Te;le++)Ee=qe[le],Ye?O&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,be,Be,Ee):t.texImage2D(i.TEXTURE_2D,le,Ae,be,Be,Ee);v.generateMipmaps=!1}else if(Ye){if(tt){let le=ve(ie);t.texStorage2D(i.TEXTURE_2D,Se,Ae,le.width,le.height)}O&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,Be,ie)}else t.texImage2D(i.TEXTURE_2D,0,Ae,be,Be,ie);g(v)&&b(k),_e.__version=pe.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function ge(R,v,F){if(v.image.length!==6)return;let k=X(R,v),J=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+F);let pe=n.get(J);if(J.version!==pe.__version||k===!0){t.activeTexture(i.TEXTURE0+F);let _e=it.getPrimaries(it.workingColorSpace),ee=v.colorSpace===Oi?null:it.getPrimaries(v.colorSpace),ie=v.colorSpace===Oi||_e===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let be=v.isCompressedTexture||v.image[0].isCompressedTexture,Be=v.image[0]&&v.image[0].isDataTexture,Ae=[];for(let he=0;he<6;he++)!be&&!Be?Ae[he]=m(v.image[he],!0,s.maxCubemapSize):Ae[he]=Be?v.image[he].image:v.image[he],Ae[he]=Le(v,Ae[he]);let Ee=Ae[0],qe=r.convert(v.format,v.colorSpace),Ye=r.convert(v.type),tt=x(v.internalFormat,qe,Ye,v.normalized,v.colorSpace),O=v.isVideoTexture!==!0,Se=pe.__version===void 0||k===!0,le=J.dataReady,Te=M(v,Ee);De(i.TEXTURE_CUBE_MAP,v);let Pe;if(be){O&&Se&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Te,tt,Ee.width,Ee.height);for(let he=0;he<6;he++){Pe=Ae[he].mipmaps;for(let Ve=0;Ve<Pe.length;Ve++){let ze=Pe[Ve];v.format!==Dn?qe!==null?O?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ve,0,0,ze.width,ze.height,qe,ze.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ve,tt,ze.width,ze.height,0,ze.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ve,0,0,ze.width,ze.height,qe,Ye,ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ve,tt,ze.width,ze.height,0,qe,Ye,ze.data)}}}else{if(Pe=v.mipmaps,O&&Se){Pe.length>0&&Te++;let he=ve(Ae[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Te,tt,he.width,he.height)}for(let he=0;he<6;he++)if(Be){O?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Ae[he].width,Ae[he].height,qe,Ye,Ae[he].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,tt,Ae[he].width,Ae[he].height,0,qe,Ye,Ae[he].data);for(let Ve=0;Ve<Pe.length;Ve++){let Bt=Pe[Ve].image[he].image;O?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ve+1,0,0,Bt.width,Bt.height,qe,Ye,Bt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ve+1,tt,Bt.width,Bt.height,0,qe,Ye,Bt.data)}}else{O?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,qe,Ye,Ae[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,tt,qe,Ye,Ae[he]);for(let Ve=0;Ve<Pe.length;Ve++){let ze=Pe[Ve];O?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ve+1,0,0,qe,Ye,ze.image[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ve+1,tt,qe,Ye,ze.image[he])}}}g(v)&&b(i.TEXTURE_CUBE_MAP),pe.__version=J.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function Me(R,v,F,k,J,pe){let _e=r.convert(F.format,F.colorSpace),ee=r.convert(F.type),ie=x(F.internalFormat,_e,ee,F.normalized,F.colorSpace),be=n.get(v),Be=n.get(F);if(Be.__renderTarget=v,!be.__hasExternalTextures){let Ae=Math.max(1,v.width>>pe),Ee=Math.max(1,v.height>>pe);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?t.texImage3D(J,pe,ie,Ae,Ee,v.depth,0,_e,ee,null):t.texImage2D(J,pe,ie,Ae,Ee,0,_e,ee,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),oe(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,k,J,Be.__webglTexture,0,V(v)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,k,J,Be.__webglTexture,pe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function re(R,v,F){if(i.bindRenderbuffer(i.RENDERBUFFER,R),v.depthBuffer){let k=v.depthTexture,J=k&&k.isDepthTexture?k.type:null,pe=S(v.stencilBuffer,J),_e=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;oe(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,V(v),pe,v.width,v.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,V(v),pe,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,pe,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,R)}else{let k=v.textures;for(let J=0;J<k.length;J++){let pe=k[J],_e=r.convert(pe.format,pe.colorSpace),ee=r.convert(pe.type),ie=x(pe.internalFormat,_e,ee,pe.normalized,pe.colorSpace);oe(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,V(v),ie,v.width,v.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,V(v),ie,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ie,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function te(R,v,F){let k=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=n.get(v.depthTexture);if(J.__renderTarget=v,(!J.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),k){if(J.__webglInit===void 0&&(J.__webglInit=!0,v.depthTexture.addEventListener("dispose",A)),J.__webglTexture===void 0){J.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),De(i.TEXTURE_CUBE_MAP,v.depthTexture);let be=r.convert(v.depthTexture.format),Be=r.convert(v.depthTexture.type),Ae;v.depthTexture.format===di?Ae=i.DEPTH_COMPONENT24:v.depthTexture.format===rs&&(Ae=i.DEPTH24_STENCIL8);for(let Ee=0;Ee<6;Ee++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Ae,v.width,v.height,0,be,Be,null)}}else se(v.depthTexture,0);let pe=J.__webglTexture,_e=V(v),ee=k?i.TEXTURE_CUBE_MAP_POSITIVE_X+F:i.TEXTURE_2D,ie=v.depthTexture.format===rs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===di)oe(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,ee,pe,0,_e):i.framebufferTexture2D(i.FRAMEBUFFER,ie,ee,pe,0);else if(v.depthTexture.format===rs)oe(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,ee,pe,0,_e):i.framebufferTexture2D(i.FRAMEBUFFER,ie,ee,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function me(R){let v=n.get(R),F=R.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==R.depthTexture){let k=R.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),k){let J=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,k.removeEventListener("dispose",J)};k.addEventListener("dispose",J),v.__depthDisposeCallback=J}v.__boundDepthTexture=k}if(R.depthTexture&&!v.__autoAllocateDepthBuffer)if(F)for(let k=0;k<6;k++)te(v.__webglFramebuffer[k],R,k);else{let k=R.texture.mipmaps;k&&k.length>0?te(v.__webglFramebuffer[0],R,0):te(v.__webglFramebuffer,R,0)}else if(F){v.__webglDepthbuffer=[];for(let k=0;k<6;k++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[k]),v.__webglDepthbuffer[k]===void 0)v.__webglDepthbuffer[k]=i.createRenderbuffer(),re(v.__webglDepthbuffer[k],R,!1);else{let J=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=v.__webglDepthbuffer[k];i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,pe)}}else{let k=R.texture.mipmaps;if(k&&k.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),re(v.__webglDepthbuffer,R,!1);else{let J=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,pe)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function de(R,v,F){let k=n.get(R);v!==void 0&&Me(k.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&me(R)}function Ne(R){let v=R.texture,F=n.get(R),k=n.get(v);R.addEventListener("dispose",_);let J=R.textures,pe=R.isWebGLCubeRenderTarget===!0,_e=J.length>1;if(_e||(k.__webglTexture===void 0&&(k.__webglTexture=i.createTexture()),k.__version=v.version,a.memory.textures++),pe){F.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(v.mipmaps&&v.mipmaps.length>0){F.__webglFramebuffer[ee]=[];for(let ie=0;ie<v.mipmaps.length;ie++)F.__webglFramebuffer[ee][ie]=i.createFramebuffer()}else F.__webglFramebuffer[ee]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){F.__webglFramebuffer=[];for(let ee=0;ee<v.mipmaps.length;ee++)F.__webglFramebuffer[ee]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(_e)for(let ee=0,ie=J.length;ee<ie;ee++){let be=n.get(J[ee]);be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&oe(R)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let ee=0;ee<J.length;ee++){let ie=J[ee];F.__webglColorRenderbuffer[ee]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[ee]);let be=r.convert(ie.format,ie.colorSpace),Be=r.convert(ie.type),Ae=x(ie.internalFormat,be,Be,ie.normalized,ie.colorSpace,R.isXRRenderTarget===!0),Ee=V(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee,Ae,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,F.__webglColorRenderbuffer[ee])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),re(F.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pe){t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture),De(i.TEXTURE_CUBE_MAP,v);for(let ee=0;ee<6;ee++)if(v.mipmaps&&v.mipmaps.length>0)for(let ie=0;ie<v.mipmaps.length;ie++)Me(F.__webglFramebuffer[ee][ie],R,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ie);else Me(F.__webglFramebuffer[ee],R,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);g(v)&&b(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(_e){for(let ee=0,ie=J.length;ee<ie;ee++){let be=J[ee],Be=n.get(be),Ae=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Ae=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ae,Be.__webglTexture),De(Ae,be),Me(F.__webglFramebuffer,R,be,i.COLOR_ATTACHMENT0+ee,Ae,0),g(be)&&b(Ae)}t.unbindTexture()}else{let ee=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ee=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,k.__webglTexture),De(ee,v),v.mipmaps&&v.mipmaps.length>0)for(let ie=0;ie<v.mipmaps.length;ie++)Me(F.__webglFramebuffer[ie],R,v,i.COLOR_ATTACHMENT0,ee,ie);else Me(F.__webglFramebuffer,R,v,i.COLOR_ATTACHMENT0,ee,0);g(v)&&b(ee),t.unbindTexture()}R.depthBuffer&&me(R)}function ht(R){let v=R.textures;for(let F=0,k=v.length;F<k;F++){let J=v[F];if(g(J)){let pe=T(R),_e=n.get(J).__webglTexture;t.bindTexture(pe,_e),b(pe),t.unbindTexture()}}}let Dt=[],Nt=[];function Ot(R){if(R.samples>0){if(oe(R)===!1){let v=R.textures,F=R.width,k=R.height,J=i.COLOR_BUFFER_BIT,pe=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=n.get(R),ee=v.length>1;if(ee)for(let be=0;be<v.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer);let ie=R.texture.mipmaps;ie&&ie.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let be=0;be<v.length;be++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),ee){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_e.__webglColorRenderbuffer[be]);let Be=n.get(v[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Be,0)}i.blitFramebuffer(0,0,F,k,0,0,F,k,J,i.NEAREST),l===!0&&(Dt.length=0,Nt.length=0,Dt.push(i.COLOR_ATTACHMENT0+be),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Dt.push(pe),Nt.push(pe),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Nt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Dt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ee)for(let be=0;be<v.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,_e.__webglColorRenderbuffer[be]);let Be=n.get(v[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,Be,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let v=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function V(R){return Math.min(s.maxSamples,R.samples)}function oe(R){let v=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function C(R){let v=a.render.frame;u.get(R)!==v&&(u.set(R,v),R.update())}function Le(R,v){let F=R.colorSpace,k=R.format,J=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||F!==yn&&F!==Oi&&(it.getTransfer(F)===mt?(k!==Dn||J!==En)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ze("WebGLTextures: Unsupported texture color space:",F)),v}function ve(R){return typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement?(h.width=R.naturalWidth||R.width,h.height=R.naturalHeight||R.height):typeof VideoFrame!="undefined"&&R instanceof VideoFrame?(h.width=R.displayWidth,h.height=R.displayHeight):(h.width=R.width,h.height=R.height),h}this.allocateTextureUnit=$,this.resetTextureUnits=Y,this.getTextureUnits=j,this.setTextureUnits=G,this.setTexture2D=se,this.setTexture2DArray=ue,this.setTexture3D=D,this.setTextureCube=H,this.rebindTextures=de,this.setupRenderTarget=Ne,this.updateRenderTargetMipmap=ht,this.updateMultisampleRenderTarget=Ot,this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=oe,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function xM(i,e){function t(n,s=Oi){let r,a=it.getTransfer(s);if(n===En)return i.UNSIGNED_BYTE;if(n===Gl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Vl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===tu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Qh)return i.BYTE;if(n===eu)return i.SHORT;if(n===Lr)return i.UNSIGNED_SHORT;if(n===Hl)return i.INT;if(n===ni)return i.UNSIGNED_INT;if(n===Ln)return i.FLOAT;if(n===fn)return i.HALF_FLOAT;if(n===iu)return i.ALPHA;if(n===su)return i.RGB;if(n===Dn)return i.RGBA;if(n===di)return i.DEPTH_COMPONENT;if(n===rs)return i.DEPTH_STENCIL;if(n===Wl)return i.RED;if(n===Xl)return i.RED_INTEGER;if(n===as)return i.RG;if(n===ql)return i.RG_INTEGER;if(n===Yl)return i.RGBA_INTEGER;if(n===ja||n===Qa||n===eo||n===to)if(a===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ja)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ja)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===to)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Zl||n===Kl||n===Jl||n===$l)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Zl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Kl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Jl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$l)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===jl||n===Ql||n===ec||n===tc||n===nc||n===no||n===ic)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===jl||n===Ql)return a===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ec)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===tc)return r.COMPRESSED_R11_EAC;if(n===nc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===no)return r.COMPRESSED_RG11_EAC;if(n===ic)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===sc||n===rc||n===ac||n===oc||n===lc||n===cc||n===hc||n===uc||n===fc||n===dc||n===pc||n===mc||n===gc||n===xc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===sc)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rc)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ac)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===oc)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===lc)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===cc)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===hc)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===uc)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fc)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===dc)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pc)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===mc)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===gc)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xc)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===yc||n===_c||n===vc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===yc)return a===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_c)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Mc||n===bc||n===io||n===Sc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Mc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===bc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===io)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Dr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var yM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_M=`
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

}`,Pu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ia(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new wt({vertexShader:yM,fragmentShader:_M,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new z(new es(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lu=class extends Qn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,h=null,u=null,c=null,f=null,d=null,p=null,y=typeof XRWebGLBinding!="undefined",m=new Pu,g={},b=t.getContextAttributes(),T=null,x=null,S=[],M=[],A=new xe,_=null,w=new Yt;w.viewport=new gt;let I=new Yt;I.viewport=new gt;let L=[w,I],N=new Dl,Y=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let fe=S[X];return fe===void 0&&(fe=new yr,S[X]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(X){let fe=S[X];return fe===void 0&&(fe=new yr,S[X]=fe),fe.getGripSpace()},this.getHand=function(X){let fe=S[X];return fe===void 0&&(fe=new yr,S[X]=fe),fe.getHandSpace()};function G(X){let fe=M.indexOf(X.inputSource);if(fe===-1)return;let Q=S[fe];Q!==void 0&&(Q.update(X.inputSource,X.frame,h||a),Q.dispatchEvent({type:X.type,data:X.inputSource}))}function $(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",Z);for(let X=0;X<S.length;X++){let fe=M[X];fe!==null&&(M[X]=null,S[X].disconnect(fe))}Y=null,j=null,m.reset();for(let X in g)delete g[X];e.setRenderTarget(T),d=null,f=null,c=null,s=null,x=null,De.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(X){h=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return c===null&&y&&(c=new XRWebGLBinding(s,t)),c},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",$),s.addEventListener("inputsourceschange",Z),b.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(A),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,ae=null,ge=null;b.depth&&(ge=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=b.stencil?rs:di,ae=b.stencil?Dr:ni);let Me={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};c=this.getBinding(),f=c.createProjectionLayer(Me),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new Jt(f.textureWidth,f.textureHeight,{format:Dn,type:En,depthTexture:new Ii(f.textureWidth,f.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Q={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Q),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Jt(d.framebufferWidth,d.framebufferHeight,{format:Dn,type:En,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),De.setContext(s),De.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(X){for(let fe=0;fe<X.removed.length;fe++){let Q=X.removed[fe],ae=M.indexOf(Q);ae>=0&&(M[ae]=null,S[ae].disconnect(Q))}for(let fe=0;fe<X.added.length;fe++){let Q=X.added[fe],ae=M.indexOf(Q);if(ae===-1){for(let Me=0;Me<S.length;Me++)if(Me>=M.length){M.push(Q),ae=Me;break}else if(M[Me]===null){M[Me]=Q,ae=Me;break}if(ae===-1)break}let ge=S[ae];ge&&ge.connect(Q)}}let se=new P,ue=new P;function D(X,fe,Q){se.setFromMatrixPosition(fe.matrixWorld),ue.setFromMatrixPosition(Q.matrixWorld);let ae=se.distanceTo(ue),ge=fe.projectionMatrix.elements,Me=Q.projectionMatrix.elements,re=ge[14]/(ge[10]-1),te=ge[14]/(ge[10]+1),me=(ge[9]+1)/ge[5],de=(ge[9]-1)/ge[5],Ne=(ge[8]-1)/ge[0],ht=(Me[8]+1)/Me[0],Dt=re*Ne,Nt=re*ht,Ot=ae/(-Ne+ht),V=Ot*-Ne;if(fe.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(V),X.translateZ(Ot),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),ge[10]===-1)X.projectionMatrix.copy(fe.projectionMatrix),X.projectionMatrixInverse.copy(fe.projectionMatrixInverse);else{let oe=re+Ot,C=te+Ot,Le=Dt-V,ve=Nt+(ae-V),R=me*te/C*oe,v=de*te/C*oe;X.projectionMatrix.makePerspective(Le,ve,R,v,oe,C),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function H(X,fe){fe===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(fe.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let fe=X.near,Q=X.far;m.texture!==null&&(m.depthNear>0&&(fe=m.depthNear),m.depthFar>0&&(Q=m.depthFar)),N.near=I.near=w.near=fe,N.far=I.far=w.far=Q,(Y!==N.near||j!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),Y=N.near,j=N.far),N.layers.mask=X.layers.mask|6,w.layers.mask=N.layers.mask&-5,I.layers.mask=N.layers.mask&-3;let ae=X.parent,ge=N.cameras;H(N,ae);for(let Me=0;Me<ge.length;Me++)H(ge[Me],ae);ge.length===2?D(N,w,I):N.projectionMatrix.copy(w.projectionMatrix),U(X,N,ae)};function U(X,fe,Q){Q===null?X.matrix.copy(fe.matrixWorld):(X.matrix.copy(Q.matrixWorld),X.matrix.invert(),X.matrix.multiply(fe.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(fe.projectionMatrix),X.projectionMatrixInverse.copy(fe.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Es*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(X){l=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(X){return g[X]};let ne=null;function ye(X,fe){if(u=fe.getViewerPose(h||a),p=fe,u!==null){let Q=u.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let ae=!1;Q.length!==N.cameras.length&&(N.cameras.length=0,ae=!0);for(let te=0;te<Q.length;te++){let me=Q[te],de=null;if(d!==null)de=d.getViewport(me);else{let ht=c.getViewSubImage(f,me);de=ht.viewport,te===0&&(e.setRenderTargetTextures(x,ht.colorTexture,ht.depthStencilTexture),e.setRenderTarget(x))}let Ne=L[te];Ne===void 0&&(Ne=new Yt,Ne.layers.enable(te),Ne.viewport=new gt,L[te]=Ne),Ne.matrix.fromArray(me.transform.matrix),Ne.matrix.decompose(Ne.position,Ne.quaternion,Ne.scale),Ne.projectionMatrix.fromArray(me.projectionMatrix),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.viewport.set(de.x,de.y,de.width,de.height),te===0&&(N.matrix.copy(Ne.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),ae===!0&&N.cameras.push(Ne)}let ge=s.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){c=n.getBinding();let te=c.getDepthInformation(Q[0]);te&&te.isValid&&te.texture&&m.init(te,s.renderState)}if(ge&&ge.includes("camera-access")&&y){e.state.unbindTexture(),c=n.getBinding();for(let te=0;te<Q.length;te++){let me=Q[te].camera;if(me){let de=g[me];de||(de=new Ia,g[me]=de);let Ne=c.getCameraImage(me);de.sourceTexture=Ne}}}}for(let Q=0;Q<S.length;Q++){let ae=M[Q],ge=S[Q];ae!==null&&ge!==void 0&&ge.update(ae,fe,h||a)}ne&&ne(X,fe),fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:fe}),p=null}let De=new Zp;De.setAnimationLoop(ye),this.setAnimationLoop=function(X){ne=X},this.dispose=function(){}}},vM=new Qe,em=new je;em.set(-1,0,0,0,1,0,0,0,1);function MM(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,cu(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,b,T,x){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),c(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,x)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),y(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,b,T):g.isSpriteMaterial?h(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===$t&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===$t&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let b=e.get(g),T=b.envMap,x=b.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(vM.makeRotationFromEuler(x)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(em),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,b,T){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*b,m.scale.value=T*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function c(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,b){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===$t&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){let b=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function bM(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,S){let M=S.program;n.uniformBlockBinding(x,M)}function h(x,S){let M=s[x.id];M===void 0&&(m(x),M=u(x),s[x.id]=M,x.addEventListener("dispose",b));let A=S.program;n.updateUBOMapping(x,A);let _=e.render.frame;r[x.id]!==_&&(f(x),r[x.id]=_)}function u(x){let S=c();x.__bindingPointIndex=S;let M=i.createBuffer(),A=x.__size,_=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,A,_),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,M),M}function c(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return Ze("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){let S=s[x.id],M=x.uniforms,A=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let _=0,w=M.length;_<w;_++){let I=M[_];if(Array.isArray(I))for(let L=0,N=I.length;L<N;L++)d(I[L],_,L,A);else d(I,_,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(x,S,M,A){if(y(x,S,M,A)===!0){let _=x.__offset,w=x.value;if(Array.isArray(w)){let I=0;for(let L=0;L<w.length;L++){let N=w[L],Y=g(N);p(N,x.__data,I),typeof N!="number"&&typeof N!="boolean"&&!N.isMatrix3&&!ArrayBuffer.isView(N)&&(I+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}}else p(w,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,x.__data)}}function p(x,S,M){typeof x=="number"||typeof x=="boolean"?S[0]=x:x.isMatrix3?(S[0]=x.elements[0],S[1]=x.elements[1],S[2]=x.elements[2],S[3]=0,S[4]=x.elements[3],S[5]=x.elements[4],S[6]=x.elements[5],S[7]=0,S[8]=x.elements[6],S[9]=x.elements[7],S[10]=x.elements[8],S[11]=0):ArrayBuffer.isView(x)?S.set(new x.constructor(x.buffer,x.byteOffset,S.length)):x.toArray(S,M)}function y(x,S,M,A){let _=x.value,w=S+"_"+M;if(A[w]===void 0)return typeof _=="number"||typeof _=="boolean"?A[w]=_:ArrayBuffer.isView(_)?A[w]=_.slice():A[w]=_.clone(),!0;{let I=A[w];if(typeof _=="number"||typeof _=="boolean"){if(I!==_)return A[w]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(I.equals(_)===!1)return I.copy(_),!0}}return!1}function m(x){let S=x.uniforms,M=0,A=16;for(let w=0,I=S.length;w<I;w++){let L=Array.isArray(S[w])?S[w]:[S[w]];for(let N=0,Y=L.length;N<Y;N++){let j=L[N],G=Array.isArray(j.value)?j.value:[j.value];for(let $=0,Z=G.length;$<Z;$++){let se=G[$],ue=g(se),D=M%A,H=D%ue.boundary,U=D+H;M+=H,U!==0&&A-U<ue.storage&&(M+=A-U),j.__data=new Float32Array(ue.storage/Float32Array.BYTES_PER_ELEMENT),j.__offset=M,M+=ue.storage}}}let _=M%A;return _>0&&(M+=A-_),x.__size=M,x.__cache={},this}function g(x){let S={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(S.boundary=4,S.storage=4):x.isVector2?(S.boundary=8,S.storage=8):x.isVector3||x.isColor?(S.boundary=16,S.storage=12):x.isVector4?(S.boundary=16,S.storage=16):x.isMatrix3?(S.boundary=48,S.storage=48):x.isMatrix4?(S.boundary=64,S.storage=64):x.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(S.boundary=16,S.storage=x.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",x),S}function b(x){let S=x.target;S.removeEventListener("dispose",b);let M=a.indexOf(S.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function T(){for(let x in s)i.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:l,update:h,dispose:T}}var SM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yi=null;function EM(){return yi===null&&(yi=new $i(SM,16,16,as,fn),yi.name="DFG_LUT",yi.minFilter=Gt,yi.magFilter=Gt,yi.wrapS=On,yi.wrapT=On,yi.generateMipmaps=!1,yi.needsUpdate=!0),yi}var Ic=class{constructor(e={}){let{canvas:t=_p(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:f=!1,outputBufferType:d=En}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let y=d,m=new Set([Yl,ql,Xl]),g=new Set([En,ni,Lr,Dr,Gl,Vl]),b=new Uint32Array(4),T=new Int32Array(4),x=new P,S=null,M=null,A=[],_=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,L=!1,N=null,Y=null,j=null,G=null;this._outputColorSpace=Pt;let $=0,Z=0,se=null,ue=-1,D=null,H=new gt,U=new gt,ne=null,ye=new Ce(0),De=0,X=t.width,fe=t.height,Q=1,ae=null,ge=null,Me=new gt(0,0,X,fe),re=new gt(0,0,X,fe),te=!1,me=new Mr,de=!1,Ne=!1,ht=new Qe,Dt=new P,Nt=new gt,Ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},V=!1;function oe(){return se===null?Q:1}let C=n;function Le(E,B){return t.getContext(E,B)}try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"185"}`),t.addEventListener("webglcontextlost",Bt,!1),t.addEventListener("webglcontextrestored",Rt,!1),t.addEventListener("webglcontextcreationerror",ai,!1),C===null){let B="webgl2";if(C=Le(B,E),C===null)throw Le(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(E){throw Ze("WebGLRenderer: "+E.message),E}let ve,R,v,F,k,J,pe,_e,ee,ie,be,Be,Ae,Ee,qe,Ye,tt,O,Se,le,Te,Pe,he;function Ve(){ve=new P_(C),ve.init(),Te=new xM(C,ve),R=new S_(C,ve,e,Te),v=new mM(C,ve),R.reversedDepthBuffer&&f&&v.buffers.depth.setReversed(!0),Y=C.createFramebuffer(),j=C.createFramebuffer(),G=C.createFramebuffer(),F=new N_(C),k=new tM,J=new gM(C,ve,v,k,R,Te,F),pe=new I_(I),_e=new Bg(C),Pe=new M_(C,_e),ee=new L_(C,_e,F,Pe),ie=new F_(C,ee,_e,Pe,F),O=new U_(C,R,J),qe=new E_(k),be=new eM(I,pe,ve,R,Pe,qe),Be=new MM(I,k),Ae=new iM,Ee=new cM(ve),tt=new v_(I,pe,v,ie,p,l),Ye=new pM(I,ie,R),he=new bM(C,F,R,v),Se=new b_(C,ve,F),le=new D_(C,ve,F),F.programs=be.programs,I.capabilities=R,I.extensions=ve,I.properties=k,I.renderLists=Ae,I.shadowMap=Ye,I.state=v,I.info=F}Ve(),y!==En&&(w=new B_(y,t.width,t.height,o,s,r));let ze=new Lu(I,C);this.xr=ze,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let E=ve.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ve.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(E){E!==void 0&&(Q=E,this.setSize(X,fe,!1))},this.getSize=function(E){return E.set(X,fe)},this.setSize=function(E,B,K=!0){if(ze.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}X=E,fe=B,t.width=Math.floor(E*Q),t.height=Math.floor(B*Q),K===!0&&(t.style.width=E+"px",t.style.height=B+"px"),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(X*Q,fe*Q).floor()},this.setDrawingBufferSize=function(E,B,K){X=E,fe=B,Q=K,t.width=Math.floor(E*K),t.height=Math.floor(B*K),this.setViewport(0,0,E,B)},this.setEffects=function(E){if(y===En){Ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let B=0;B<E.length;B++)if(E[B].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(H)},this.getViewport=function(E){return E.copy(Me)},this.setViewport=function(E,B,K,W){E.isVector4?Me.set(E.x,E.y,E.z,E.w):Me.set(E,B,K,W),v.viewport(H.copy(Me).multiplyScalar(Q).round())},this.getScissor=function(E){return E.copy(re)},this.setScissor=function(E,B,K,W){E.isVector4?re.set(E.x,E.y,E.z,E.w):re.set(E,B,K,W),v.scissor(U.copy(re).multiplyScalar(Q).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(E){v.setScissorTest(te=E)},this.setOpaqueSort=function(E){ae=E},this.setTransparentSort=function(E){ge=E},this.getClearColor=function(E){return E.copy(tt.getClearColor())},this.setClearColor=function(){tt.setClearColor(...arguments)},this.getClearAlpha=function(){return tt.getClearAlpha()},this.setClearAlpha=function(){tt.setClearAlpha(...arguments)},this.clear=function(E=!0,B=!0,K=!0){let W=0;if(E){let q=!1;if(se!==null){let Ie=se.texture.format;q=m.has(Ie)}if(q){let Ie=se.texture.type,Fe=g.has(Ie),Re=tt.getClearColor(),He=tt.getClearAlpha(),We=Re.r,nt=Re.g,at=Re.b;Fe?(b[0]=We,b[1]=nt,b[2]=at,b[3]=He,C.clearBufferuiv(C.COLOR,0,b)):(T[0]=We,T[1]=nt,T[2]=at,T[3]=He,C.clearBufferiv(C.COLOR,0,T))}else W|=C.COLOR_BUFFER_BIT}B&&(W|=C.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(W|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&C.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),N=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Bt,!1),t.removeEventListener("webglcontextrestored",Rt,!1),t.removeEventListener("webglcontextcreationerror",ai,!1),tt.dispose(),Ae.dispose(),Ee.dispose(),k.dispose(),pe.dispose(),ie.dispose(),Pe.dispose(),he.dispose(),be.dispose(),ze.dispose(),ze.removeEventListener("sessionstart",Gf),ze.removeEventListener("sessionend",Vf),us.stop()};function Bt(E){E.preventDefault(),ya("WebGLRenderer: Context Lost."),L=!0}function Rt(){ya("WebGLRenderer: Context Restored."),L=!1;let E=F.autoReset,B=Ye.enabled,K=Ye.autoUpdate,W=Ye.needsUpdate,q=Ye.type;Ve(),F.autoReset=E,Ye.enabled=B,Ye.autoUpdate=K,Ye.needsUpdate=W,Ye.type=q}function ai(E){Ze("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function oi(E){let B=E.target;B.removeEventListener("dispose",oi),_0(B)}function _0(E){v0(E),k.remove(E)}function v0(E){let B=k.get(E).programs;B!==void 0&&(B.forEach(function(K){be.releaseProgram(K)}),E.isShaderMaterial&&be.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,K,W,q,Ie){B===null&&(B=Ot);let Fe=q.isMesh&&q.matrixWorld.determinantAffine()<0,Re=S0(E,B,K,W,q);v.setMaterial(W,Fe);let He=K.index,We=1;if(W.wireframe===!0){if(He=ee.getWireframeAttribute(K),He===void 0)return;We=2}let nt=K.drawRange,at=K.attributes.position,Xe=nt.start*We,Mt=(nt.start+nt.count)*We;Ie!==null&&(Xe=Math.max(Xe,Ie.start*We),Mt=Math.min(Mt,(Ie.start+Ie.count)*We)),He!==null?(Xe=Math.max(Xe,0),Mt=Math.min(Mt,He.count)):at!=null&&(Xe=Math.max(Xe,0),Mt=Math.min(Mt,at.count));let kt=Mt-Xe;if(kt<0||kt===1/0)return;Pe.setup(q,W,Re,K,He);let zt,Et=Se;if(He!==null&&(zt=_e.get(He),Et=le,Et.setIndex(zt)),q.isMesh)W.wireframe===!0?(v.setLineWidth(W.wireframeLinewidth*oe()),Et.setMode(C.LINES)):Et.setMode(C.TRIANGLES);else if(q.isLine){let ln=W.linewidth;ln===void 0&&(ln=1),v.setLineWidth(ln*oe()),q.isLineSegments?Et.setMode(C.LINES):q.isLineLoop?Et.setMode(C.LINE_LOOP):Et.setMode(C.LINE_STRIP)}else q.isPoints?Et.setMode(C.POINTS):q.isSprite&&Et.setMode(C.TRIANGLES);if(q.isBatchedMesh)if(ve.get("WEBGL_multi_draw"))Et.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let ln=q._multiDrawStarts,Ue=q._multiDrawCounts,An=q._multiDrawCount,dt=He?_e.get(He).bytesPerElement:1,Un=k.get(W).currentProgram.getUniforms();for(let li=0;li<An;li++)Un.setValue(C,"_gl_DrawID",li),Et.render(ln[li]/dt,Ue[li])}else if(q.isInstancedMesh)Et.renderInstances(Xe,kt,q.count);else if(K.isInstancedBufferGeometry){let ln=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ue=Math.min(K.instanceCount,ln);Et.renderInstances(Xe,kt,Ue)}else Et.render(Xe,kt)};function Hf(E,B,K){E.transparent===!0&&E.side===Ft&&E.forceSinglePass===!1?(E.side=$t,E.needsUpdate=!0,Eo(E,B,K),E.side=jn,E.needsUpdate=!0,Eo(E,B,K),E.side=Ft):Eo(E,B,K)}this.compile=function(E,B,K=null){K===null&&(K=E),M=Ee.get(K),M.init(B),_.push(M),K.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(M.pushLight(q),q.castShadow&&M.pushShadow(q))}),E!==K&&E.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(M.pushLight(q),q.castShadow&&M.pushShadow(q))}),M.setupLights();let W=new Set;return E.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let Ie=q.material;if(Ie)if(Array.isArray(Ie))for(let Fe=0;Fe<Ie.length;Fe++){let Re=Ie[Fe];Hf(Re,K,q),W.add(Re)}else Hf(Ie,K,q),W.add(Ie)}),M=_.pop(),W},this.compileAsync=function(E,B,K=null){let W=this.compile(E,B,K);return new Promise(q=>{function Ie(){if(W.forEach(function(Fe){k.get(Fe).currentProgram.isReady()&&W.delete(Fe)}),W.size===0){q(E);return}setTimeout(Ie,10)}ve.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let oh=null;function M0(E){oh&&oh(E)}function Gf(){us.stop()}function Vf(){us.start()}let us=new Zp;us.setAnimationLoop(M0),typeof self!="undefined"&&us.setContext(self),this.setAnimationLoop=function(E){oh=E,ze.setAnimationLoop(E),E===null?us.stop():us.start()},ze.addEventListener("sessionstart",Gf),ze.addEventListener("sessionend",Vf),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){Ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;N!==null&&N.renderStart(E,B);let K=ze.enabled===!0&&ze.isPresenting===!0,W=w!==null&&(se===null||K)&&w.begin(I,se);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ze.enabled===!0&&ze.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(ze.cameraAutoUpdate===!0&&ze.updateCamera(B),B=ze.getCamera()),E.isScene===!0&&E.onBeforeRender(I,E,B,se),M=Ee.get(E,_.length),M.init(B),M.state.textureUnits=J.getTextureUnits(),_.push(M),ht.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),me.setFromProjectionMatrix(ht,Jn,B.reversedDepth),Ne=this.localClippingEnabled,de=qe.init(this.clippingPlanes,Ne),S=Ae.get(E,A.length),S.init(),A.push(S),ze.enabled===!0&&ze.isPresenting===!0){let Fe=I.xr.getDepthSensingMesh();Fe!==null&&lh(Fe,B,-1/0,I.sortObjects)}lh(E,B,0,I.sortObjects),S.finish(),I.sortObjects===!0&&S.sort(ae,ge,B.reversedDepth),V=ze.enabled===!1||ze.isPresenting===!1||ze.hasDepthSensing()===!1,V&&tt.addToRenderList(S,E),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),de===!0&&qe.beginShadows();let q=M.state.shadowsArray;if(Ye.render(q,E,B),de===!0&&qe.endShadows(),(W&&w.hasRenderPass())===!1){let Fe=S.opaque,Re=S.transmissive;if(M.setupLights(),B.isArrayCamera){let He=B.cameras;if(Re.length>0)for(let We=0,nt=He.length;We<nt;We++){let at=He[We];Xf(Fe,Re,E,at)}V&&tt.render(E);for(let We=0,nt=He.length;We<nt;We++){let at=He[We];Wf(S,E,at,at.viewport)}}else Re.length>0&&Xf(Fe,Re,E,B),V&&tt.render(E),Wf(S,E,B)}se!==null&&Z===0&&(J.updateMultisampleRenderTarget(se),J.updateRenderTargetMipmap(se)),W&&w.end(I),E.isScene===!0&&E.onAfterRender(I,E,B),Pe.resetDefaultState(),ue=-1,D=null,_.pop(),_.length>0?(M=_[_.length-1],J.setTextureUnits(M.state.textureUnits),de===!0&&qe.setGlobalState(I.clippingPlanes,M.state.camera)):M=null,A.pop(),A.length>0?S=A[A.length-1]:S=null,N!==null&&N.renderEnd()};function lh(E,B,K,W){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)K=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLightProbeGrid)M.pushLightProbeGrid(E);else if(E.isLight)M.pushLight(E),E.castShadow&&M.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||me.intersectsSprite(E)){W&&Nt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ht);let Fe=ie.update(E),Re=E.material;Re.visible&&S.push(E,Fe,Re,K,Nt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||me.intersectsObject(E))){let Fe=ie.update(E),Re=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Nt.copy(E.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),Nt.copy(Fe.boundingSphere.center)),Nt.applyMatrix4(E.matrixWorld).applyMatrix4(ht)),Array.isArray(Re)){let He=Fe.groups;for(let We=0,nt=He.length;We<nt;We++){let at=He[We],Xe=Re[at.materialIndex];Xe&&Xe.visible&&S.push(E,Fe,Xe,K,Nt.z,at)}}else Re.visible&&S.push(E,Fe,Re,K,Nt.z,null)}}let Ie=E.children;for(let Fe=0,Re=Ie.length;Fe<Re;Fe++)lh(Ie[Fe],B,K,W)}function Wf(E,B,K,W){let{opaque:q,transmissive:Ie,transparent:Fe}=E;M.setupLightsView(K),de===!0&&qe.setGlobalState(I.clippingPlanes,K),W&&v.viewport(H.copy(W)),q.length>0&&So(q,B,K),Ie.length>0&&So(Ie,B,K),Fe.length>0&&So(Fe,B,K),v.buffers.depth.setTest(!0),v.buffers.depth.setMask(!0),v.buffers.color.setMask(!0),v.setPolygonOffset(!1)}function Xf(E,B,K,W){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[W.id]===void 0){let Xe=ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[W.id]=new Jt(1,1,{generateMipmaps:!0,type:Xe?fn:En,minFilter:ti,samples:Math.max(4,R.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace})}let Ie=M.state.transmissionRenderTarget[W.id],Fe=W.viewport||H;Ie.setSize(Fe.z*I.transmissionResolutionScale,Fe.w*I.transmissionResolutionScale);let Re=I.getRenderTarget(),He=I.getActiveCubeFace(),We=I.getActiveMipmapLevel();I.setRenderTarget(Ie),I.getClearColor(ye),De=I.getClearAlpha(),De<1&&I.setClearColor(16777215,.5),I.clear(),V&&tt.render(K);let nt=I.toneMapping;I.toneMapping=ei;let at=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),M.setupLightsView(W),de===!0&&qe.setGlobalState(I.clippingPlanes,W),So(E,K,W),J.updateMultisampleRenderTarget(Ie),J.updateRenderTargetMipmap(Ie),ve.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let Mt=0,kt=B.length;Mt<kt;Mt++){let zt=B[Mt],{object:Et,geometry:ln,material:Ue,group:An}=zt;if(Ue.side===Ft&&Et.layers.test(W.layers)){let dt=Ue.side;Ue.side=$t,Ue.needsUpdate=!0,qf(Et,K,W,ln,Ue,An),Ue.side=dt,Ue.needsUpdate=!0,Xe=!0}}Xe===!0&&(J.updateMultisampleRenderTarget(Ie),J.updateRenderTargetMipmap(Ie))}I.setRenderTarget(Re,He,We),I.setClearColor(ye,De),at!==void 0&&(W.viewport=at),I.toneMapping=nt}function So(E,B,K){let W=B.isScene===!0?B.overrideMaterial:null;for(let q=0,Ie=E.length;q<Ie;q++){let Fe=E[q],{object:Re,geometry:He,group:We}=Fe,nt=Fe.material;nt.allowOverride===!0&&W!==null&&(nt=W),Re.layers.test(K.layers)&&qf(Re,B,K,He,nt,We)}}function qf(E,B,K,W,q,Ie){E.onBeforeRender(I,B,K,W,q,Ie),E.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),q.onBeforeRender(I,B,K,W,E,Ie),q.transparent===!0&&q.side===Ft&&q.forceSinglePass===!1?(q.side=$t,q.needsUpdate=!0,I.renderBufferDirect(K,B,W,q,E,Ie),q.side=jn,q.needsUpdate=!0,I.renderBufferDirect(K,B,W,q,E,Ie),q.side=Ft):I.renderBufferDirect(K,B,W,q,E,Ie),E.onAfterRender(I,B,K,W,q,Ie)}function Eo(E,B,K){B.isScene!==!0&&(B=Ot);let W=k.get(E),q=M.state.lights,Ie=M.state.shadowsArray,Fe=q.state.version,Re=be.getParameters(E,q.state,Ie,B,K,M.state.lightProbeGridArray),He=be.getProgramCacheKey(Re),We=W.programs;W.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?B.environment:null,W.fog=B.fog;let nt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;W.envMap=pe.get(E.envMap||W.environment,nt),W.envMapRotation=W.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,We===void 0&&(E.addEventListener("dispose",oi),We=new Map,W.programs=We);let at=We.get(He);if(at!==void 0){if(W.currentProgram===at&&W.lightsStateVersion===Fe)return Zf(E,Re),at}else Re.uniforms=be.getUniforms(E),N!==null&&E.isNodeMaterial&&N.build(E,K,Re),E.onBeforeCompile(Re,I),at=be.acquireProgram(Re,He),We.set(He,at),W.uniforms=Re.uniforms;let Xe=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Xe.clippingPlanes=qe.uniform),Zf(E,Re),W.needsLights=T0(E),W.lightsStateVersion=Fe,W.needsLights&&(Xe.ambientLightColor.value=q.state.ambient,Xe.lightProbe.value=q.state.probe,Xe.directionalLights.value=q.state.directional,Xe.directionalLightShadows.value=q.state.directionalShadow,Xe.spotLights.value=q.state.spot,Xe.spotLightShadows.value=q.state.spotShadow,Xe.rectAreaLights.value=q.state.rectArea,Xe.ltc_1.value=q.state.rectAreaLTC1,Xe.ltc_2.value=q.state.rectAreaLTC2,Xe.pointLights.value=q.state.point,Xe.pointLightShadows.value=q.state.pointShadow,Xe.hemisphereLights.value=q.state.hemi,Xe.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Xe.spotLightMatrix.value=q.state.spotLightMatrix,Xe.spotLightMap.value=q.state.spotLightMap,Xe.pointShadowMatrix.value=q.state.pointShadowMatrix),W.lightProbeGrid=M.state.lightProbeGridArray.length>0,W.currentProgram=at,W.uniformsList=null,at}function Yf(E){if(E.uniformsList===null){let B=E.currentProgram.getUniforms();E.uniformsList=Or.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function Zf(E,B){let K=k.get(E);K.outputColorSpace=B.outputColorSpace,K.batching=B.batching,K.batchingColor=B.batchingColor,K.instancing=B.instancing,K.instancingColor=B.instancingColor,K.instancingMorph=B.instancingMorph,K.skinning=B.skinning,K.morphTargets=B.morphTargets,K.morphNormals=B.morphNormals,K.morphColors=B.morphColors,K.morphTargetsCount=B.morphTargetsCount,K.numClippingPlanes=B.numClippingPlanes,K.numIntersection=B.numClipIntersection,K.vertexAlphas=B.vertexAlphas,K.vertexTangents=B.vertexTangents,K.toneMapping=B.toneMapping}function b0(E,B){if(E.length===0)return null;if(E.length===1)return E[0].texture!==null?E[0]:null;x.setFromMatrixPosition(B.matrixWorld);for(let K=0,W=E.length;K<W;K++){let q=E[K];if(q.texture!==null&&q.boundingBox.containsPoint(x))return q}return null}function S0(E,B,K,W,q){B.isScene!==!0&&(B=Ot),J.resetTextureUnits();let Ie=B.fog,Fe=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?B.environment:null,Re=se===null?I.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:it.workingColorSpace,He=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,We=pe.get(W.envMap||Fe,He),nt=W.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,at=!!K.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Xe=!!K.morphAttributes.position,Mt=!!K.morphAttributes.normal,kt=!!K.morphAttributes.color,zt=ei;W.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(zt=I.toneMapping);let Et=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ln=Et!==void 0?Et.length:0,Ue=k.get(W),An=M.state.lights;if(de===!0&&(Ne===!0||E!==D)){let Ct=E===D&&W.id===ue;qe.setState(W,E,Ct)}let dt=!1;W.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==An.state.version||Ue.outputColorSpace!==Re||q.isBatchedMesh&&Ue.batching===!1||!q.isBatchedMesh&&Ue.batching===!0||q.isBatchedMesh&&Ue.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Ue.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Ue.instancing===!1||!q.isInstancedMesh&&Ue.instancing===!0||q.isSkinnedMesh&&Ue.skinning===!1||!q.isSkinnedMesh&&Ue.skinning===!0||q.isInstancedMesh&&Ue.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ue.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ue.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ue.instancingMorph===!1&&q.morphTexture!==null||Ue.envMap!==We||W.fog===!0&&Ue.fog!==Ie||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==qe.numPlanes||Ue.numIntersection!==qe.numIntersection)||Ue.vertexAlphas!==nt||Ue.vertexTangents!==at||Ue.morphTargets!==Xe||Ue.morphNormals!==Mt||Ue.morphColors!==kt||Ue.toneMapping!==zt||Ue.morphTargetsCount!==ln||!!Ue.lightProbeGrid!=M.state.lightProbeGridArray.length>0)&&(dt=!0):(dt=!0,Ue.__version=W.version);let Un=Ue.currentProgram;dt===!0&&(Un=Eo(W,B,q),N&&W.isNodeMaterial&&N.onUpdateProgram(W,Un,Ue));let li=!1,ki=!1,qs=!1,Tt=Un.getUniforms(),Ht=Ue.uniforms;if(v.useProgram(Un.program)&&(li=!0,ki=!0,qs=!0),W.id!==ue&&(ue=W.id,ki=!0),Ue.needsLights){let Ct=b0(M.state.lightProbeGridArray,q);Ue.lightProbeGrid!==Ct&&(Ue.lightProbeGrid=Ct,ki=!0)}if(li||D!==E){v.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Tt.setValue(C,"projectionMatrix",E.projectionMatrix),Tt.setValue(C,"viewMatrix",E.matrixWorldInverse);let Gi=Tt.map.cameraPosition;Gi!==void 0&&Gi.setValue(C,Dt.setFromMatrixPosition(E.matrixWorld)),R.logarithmicDepthBuffer&&Tt.setValue(C,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Tt.setValue(C,"isOrthographic",E.isOrthographicCamera===!0),D!==E&&(D=E,ki=!0,qs=!0)}if(Ue.needsLights&&(An.state.directionalShadowMap.length>0&&Tt.setValue(C,"directionalShadowMap",An.state.directionalShadowMap,J),An.state.spotShadowMap.length>0&&Tt.setValue(C,"spotShadowMap",An.state.spotShadowMap,J),An.state.pointShadowMap.length>0&&Tt.setValue(C,"pointShadowMap",An.state.pointShadowMap,J)),q.isSkinnedMesh){Tt.setOptional(C,q,"bindMatrix"),Tt.setOptional(C,q,"bindMatrixInverse");let Ct=q.skeleton;Ct&&(Ct.boneTexture===null&&Ct.computeBoneTexture(),Tt.setValue(C,"boneTexture",Ct.boneTexture,J))}q.isBatchedMesh&&(Tt.setOptional(C,q,"batchingTexture"),Tt.setValue(C,"batchingTexture",q._matricesTexture,J),Tt.setOptional(C,q,"batchingIdTexture"),Tt.setValue(C,"batchingIdTexture",q._indirectTexture,J),Tt.setOptional(C,q,"batchingColorTexture"),q._colorsTexture!==null&&Tt.setValue(C,"batchingColorTexture",q._colorsTexture,J));let Hi=K.morphAttributes;if((Hi.position!==void 0||Hi.normal!==void 0||Hi.color!==void 0)&&O.update(q,K,Un),(ki||Ue.receiveShadow!==q.receiveShadow)&&(Ue.receiveShadow=q.receiveShadow,Tt.setValue(C,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&B.environment!==null&&(Ht.envMapIntensity.value=B.environmentIntensity),Ht.dfgLUT!==void 0&&(Ht.dfgLUT.value=EM()),ki){if(Tt.setValue(C,"toneMappingExposure",I.toneMappingExposure),Ue.needsLights&&E0(Ht,qs),Ie&&W.fog===!0&&Be.refreshFogUniforms(Ht,Ie),Be.refreshMaterialUniforms(Ht,W,Q,fe,M.state.transmissionRenderTarget[E.id]),Ue.needsLights&&Ue.lightProbeGrid){let Ct=Ue.lightProbeGrid;Ht.probesSH.value=Ct.texture,Ht.probesMin.value.copy(Ct.boundingBox.min),Ht.probesMax.value.copy(Ct.boundingBox.max),Ht.probesResolution.value.copy(Ct.resolution)}Or.upload(C,Yf(Ue),Ht,J)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Or.upload(C,Yf(Ue),Ht,J),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Tt.setValue(C,"center",q.center),Tt.setValue(C,"modelViewMatrix",q.modelViewMatrix),Tt.setValue(C,"normalMatrix",q.normalMatrix),Tt.setValue(C,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let Ct=W.uniformsGroups;for(let Gi=0,Ys=Ct.length;Gi<Ys;Gi++){let Kf=Ct[Gi];he.update(Kf,Un),he.bind(Kf,Un)}}return Un}function E0(E,B){E.ambientLightColor.needsUpdate=B,E.lightProbe.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function T0(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(E,B,K){let W=k.get(E);W.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),k.get(E.texture).__webglTexture=B,k.get(E.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:K,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,B){let K=k.get(E);K.__webglFramebuffer=B,K.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(E,B=0,K=0){se=E,$=B,Z=K;let W=null,q=!1,Ie=!1;if(E){let Re=k.get(E);if(Re.__useDefaultFramebuffer!==void 0){v.bindFramebuffer(C.FRAMEBUFFER,Re.__webglFramebuffer),H.copy(E.viewport),U.copy(E.scissor),ne=E.scissorTest,v.viewport(H),v.scissor(U),v.setScissorTest(ne),ue=-1;return}else if(Re.__webglFramebuffer===void 0)J.setupRenderTarget(E);else if(Re.__hasExternalTextures)J.rebindTextures(E,k.get(E.texture).__webglTexture,k.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let nt=E.depthTexture;if(Re.__boundDepthTexture!==nt){if(nt!==null&&k.has(nt)&&(E.width!==nt.image.width||E.height!==nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");J.setupDepthRenderbuffer(E)}}let He=E.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(Ie=!0);let We=k.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(We[B])?W=We[B][K]:W=We[B],q=!0):E.samples>0&&J.useMultisampledRTT(E)===!1?W=k.get(E).__webglMultisampledFramebuffer:Array.isArray(We)?W=We[K]:W=We,H.copy(E.viewport),U.copy(E.scissor),ne=E.scissorTest}else H.copy(Me).multiplyScalar(Q).floor(),U.copy(re).multiplyScalar(Q).floor(),ne=te;if(K!==0&&(W=Y),v.bindFramebuffer(C.FRAMEBUFFER,W)&&v.drawBuffers(E,W),v.viewport(H),v.scissor(U),v.setScissorTest(ne),q){let Re=k.get(E.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+B,Re.__webglTexture,K)}else if(Ie){let Re=B;for(let He=0;He<E.textures.length;He++){let We=k.get(E.textures[He]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+He,We.__webglTexture,K,Re)}}else if(E!==null&&K!==0){let Re=k.get(E.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Re.__webglTexture,K)}ue=-1},this.readRenderTargetPixels=function(E,B,K,W,q,Ie,Fe,Re=0){if(!(E&&E.isWebGLRenderTarget)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=k.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Fe!==void 0&&(He=He[Fe]),He){v.bindFramebuffer(C.FRAMEBUFFER,He);try{let We=E.textures[Re],nt=We.format,at=We.type;if(E.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Re),!R.textureFormatReadable(nt)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!R.textureTypeReadable(at)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-W&&K>=0&&K<=E.height-q&&C.readPixels(B,K,W,q,Te.convert(nt),Te.convert(at),Ie)}finally{let We=se!==null?k.get(se).__webglFramebuffer:null;v.bindFramebuffer(C.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(E,B,K,W,q,Ie,Fe,Re=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let He=k.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Fe!==void 0&&(He=He[Fe]),He)if(B>=0&&B<=E.width-W&&K>=0&&K<=E.height-q){v.bindFramebuffer(C.FRAMEBUFFER,He);let We=E.textures[Re],nt=We.format,at=We.type;if(E.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Re),!R.textureFormatReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!R.textureTypeReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xe=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Xe),C.bufferData(C.PIXEL_PACK_BUFFER,Ie.byteLength,C.STREAM_READ),C.readPixels(B,K,W,q,Te.convert(nt),Te.convert(at),0);let Mt=se!==null?k.get(se).__webglFramebuffer:null;v.bindFramebuffer(C.FRAMEBUFFER,Mt);let kt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Mp(C,kt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Xe),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,Ie),C.deleteBuffer(Xe),C.deleteSync(kt),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,B=null,K=0){let W=Math.pow(2,-K),q=Math.floor(E.image.width*W),Ie=Math.floor(E.image.height*W),Fe=B!==null?B.x:0,Re=B!==null?B.y:0;J.setTexture2D(E,0),C.copyTexSubImage2D(C.TEXTURE_2D,K,0,0,Fe,Re,q,Ie),v.unbindTexture()},this.copyTextureToTexture=function(E,B,K=null,W=null,q=0,Ie=0){let Fe,Re,He,We,nt,at,Xe,Mt,kt,zt=E.isCompressedTexture?E.mipmaps[Ie]:E.image;if(K!==null)Fe=K.max.x-K.min.x,Re=K.max.y-K.min.y,He=K.isBox3?K.max.z-K.min.z:1,We=K.min.x,nt=K.min.y,at=K.isBox3?K.min.z:0;else{let Ht=Math.pow(2,-q);Fe=Math.floor(zt.width*Ht),Re=Math.floor(zt.height*Ht),E.isDataArrayTexture?He=zt.depth:E.isData3DTexture?He=Math.floor(zt.depth*Ht):He=1,We=0,nt=0,at=0}W!==null?(Xe=W.x,Mt=W.y,kt=W.z):(Xe=0,Mt=0,kt=0);let Et=Te.convert(B.format),ln=Te.convert(B.type),Ue;B.isData3DTexture?(J.setTexture3D(B,0),Ue=C.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(J.setTexture2DArray(B,0),Ue=C.TEXTURE_2D_ARRAY):(J.setTexture2D(B,0),Ue=C.TEXTURE_2D),v.activeTexture(C.TEXTURE0),v.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,B.flipY),v.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),v.pixelStorei(C.UNPACK_ALIGNMENT,B.unpackAlignment);let An=v.getParameter(C.UNPACK_ROW_LENGTH),dt=v.getParameter(C.UNPACK_IMAGE_HEIGHT),Un=v.getParameter(C.UNPACK_SKIP_PIXELS),li=v.getParameter(C.UNPACK_SKIP_ROWS),ki=v.getParameter(C.UNPACK_SKIP_IMAGES);v.pixelStorei(C.UNPACK_ROW_LENGTH,zt.width),v.pixelStorei(C.UNPACK_IMAGE_HEIGHT,zt.height),v.pixelStorei(C.UNPACK_SKIP_PIXELS,We),v.pixelStorei(C.UNPACK_SKIP_ROWS,nt),v.pixelStorei(C.UNPACK_SKIP_IMAGES,at);let qs=E.isDataArrayTexture||E.isData3DTexture,Tt=B.isDataArrayTexture||B.isData3DTexture;if(E.isDepthTexture){let Ht=k.get(E),Hi=k.get(B),Ct=k.get(Ht.__renderTarget),Gi=k.get(Hi.__renderTarget);v.bindFramebuffer(C.READ_FRAMEBUFFER,Ct.__webglFramebuffer),v.bindFramebuffer(C.DRAW_FRAMEBUFFER,Gi.__webglFramebuffer);for(let Ys=0;Ys<He;Ys++)qs&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,k.get(E).__webglTexture,q,at+Ys),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,k.get(B).__webglTexture,Ie,kt+Ys)),C.blitFramebuffer(We,nt,Fe,Re,Xe,Mt,Fe,Re,C.DEPTH_BUFFER_BIT,C.NEAREST);v.bindFramebuffer(C.READ_FRAMEBUFFER,null),v.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(q!==0||E.isRenderTargetTexture||k.has(E)){let Ht=k.get(E),Hi=k.get(B);v.bindFramebuffer(C.READ_FRAMEBUFFER,j),v.bindFramebuffer(C.DRAW_FRAMEBUFFER,G);for(let Ct=0;Ct<He;Ct++)qs?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ht.__webglTexture,q,at+Ct):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Ht.__webglTexture,q),Tt?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Hi.__webglTexture,Ie,kt+Ct):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Hi.__webglTexture,Ie),q!==0?C.blitFramebuffer(We,nt,Fe,Re,Xe,Mt,Fe,Re,C.COLOR_BUFFER_BIT,C.NEAREST):Tt?C.copyTexSubImage3D(Ue,Ie,Xe,Mt,kt+Ct,We,nt,Fe,Re):C.copyTexSubImage2D(Ue,Ie,Xe,Mt,We,nt,Fe,Re);v.bindFramebuffer(C.READ_FRAMEBUFFER,null),v.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Tt?E.isDataTexture||E.isData3DTexture?C.texSubImage3D(Ue,Ie,Xe,Mt,kt,Fe,Re,He,Et,ln,zt.data):B.isCompressedArrayTexture?C.compressedTexSubImage3D(Ue,Ie,Xe,Mt,kt,Fe,Re,He,Et,zt.data):C.texSubImage3D(Ue,Ie,Xe,Mt,kt,Fe,Re,He,Et,ln,zt):E.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,Ie,Xe,Mt,Fe,Re,Et,ln,zt.data):E.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,Ie,Xe,Mt,zt.width,zt.height,Et,zt.data):C.texSubImage2D(C.TEXTURE_2D,Ie,Xe,Mt,Fe,Re,Et,ln,zt);v.pixelStorei(C.UNPACK_ROW_LENGTH,An),v.pixelStorei(C.UNPACK_IMAGE_HEIGHT,dt),v.pixelStorei(C.UNPACK_SKIP_PIXELS,Un),v.pixelStorei(C.UNPACK_SKIP_ROWS,li),v.pixelStorei(C.UNPACK_SKIP_IMAGES,ki),Ie===0&&B.generateMipmaps&&C.generateMipmap(Ue),v.unbindTexture()},this.initRenderTarget=function(E){k.get(E).__webglFramebuffer===void 0&&J.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?J.setTextureCube(E,0):E.isData3DTexture?J.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?J.setTexture2DArray(E,0):J.setTexture2D(E,0),v.unbindTexture()},this.resetState=function(){$=0,Z=0,se=null,v.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};function Du(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new xt,h=0;for(let u=0;u<i.length;++u){let c=i[u],f=0;if(t!==(c.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in c.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(c.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==c.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in c.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(c.morphAttributes[d])}if(e){let d;if(t)d=c.index.count;else if(c.attributes.position!==void 0)d=c.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,d,u),h+=d}}if(t){let u=0,c=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)c.push(d.getX(p)+u);u+=i[f].attributes.position.count}l.setIndex(c)}for(let u in r){let c=nm(r[u]);if(!c)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,c)}for(let u in a){let c=a[u][0].length;if(c!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<c;++f){let d=[];for(let y=0;y<a[u].length;++y)d.push(a[u][y][f]);let p=nm(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function nm(i){let e,t,n,s=-1,r=0;for(let h=0;h<i.length;++h){let u=i[h];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new Lt(a,t,n),l=0;for(let h=0;h<i.length;++h){let u=i[h];if(u.isInterleavedBufferAttribute){let c=l/t;for(let f=0,d=u.count;f<d;f++)for(let p=0;p<t;p++){let y=u.getComponent(f,p);o.setComponent(f+c,p,y)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}function Nu(i,e){if(e===ru)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Nr||e===so){let t=i.getIndex();if(t===null){let a=[],o=i.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Nr)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Dc(i){let e=new Map,t=new Map,n=i.clone();return im(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function im(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)im(i.children[n],e.children[n],t)}var Nc=class extends gi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Hu(t)}),this.register(function(t){return new Gu(t)}),this.register(function(t){return new $u(t)}),this.register(function(t){return new ju(t)}),this.register(function(t){return new Qu(t)}),this.register(function(t){return new Wu(t)}),this.register(function(t){return new Xu(t)}),this.register(function(t){return new qu(t)}),this.register(function(t){return new Yu(t)}),this.register(function(t){return new ku(t)}),this.register(function(t){return new Zu(t)}),this.register(function(t){return new Vu(t)}),this.register(function(t){return new Ju(t)}),this.register(function(t){return new Ku(t)}),this.register(function(t){return new Bu(t)}),this.register(function(t){return new Uc(t,ct.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Uc(t,ct.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new ef(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let h=Fi.extractUrlBase(e);a=Fi.resolveURL(h,this.path)}else a=Fi.extractUrlBase(e);this.manager.itemStart(e);let o=function(h){s?s(h):console.error(h),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Cr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(h){try{r.parse(h,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===lm){try{a[ct.KHR_BINARY_GLTF]=new tf(e)}catch(c){s&&s(c);return}r=JSON.parse(a[ct.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let h=new cf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});h.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let c=this.pluginCallbacks[u](h);c.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[c.name]=c,a[c.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let c=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(c){case ct.KHR_MATERIALS_UNLIT:a[c]=new zu;break;case ct.KHR_DRACO_MESH_COMPRESSION:a[c]=new nf(r,this.dracoLoader);break;case ct.KHR_TEXTURE_TRANSFORM:a[c]=new sf;break;case ct.KHR_MESH_QUANTIZATION:a[c]=new rf;break;default:f.indexOf(c)>=0&&o[c]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+c+'".')}}h.setExtensions(a),h.setPlugins(o),h.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function TM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Wt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var ct={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Bu=class{constructor(e){this.parser=e,this.name=ct.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],h,u=new Ce(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],yn);let c=l.range!==void 0?l.range:0;switch(l.type){case"directional":h=new is(u),h.target.position.set(0,0,-1),h.add(h.target);break;case"point":h=new Ns(u),h.distance=c;break;case"spot":h=new Ga(u),h.distance=c,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,h.angle=l.spot.outerConeAngle,h.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,h.target.position.set(0,0,-1),h.add(h.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return h.position.set(0,0,0),vi(h,l),l.intensity!==void 0&&(h.intensity=l.intensity),h.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(h),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},zu=class{constructor(){this.name=ct.KHR_MATERIALS_UNLIT}getMaterialType(){return Je}extendParams(e,t,n){let s=[];e.color=new Ce(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],yn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Pt))}return Promise.all(s)}},ku=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Hu=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new xe(r,r)}return Promise.all(s)}},Gu=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Vu=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Wu=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SHEEN}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ce(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],yn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Pt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Xu=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},qu=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_VOLUME}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ce().setRGB(r[0],r[1],r[2],yn),Promise.all(s)}},Yu=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IOR}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Zu=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ce().setRGB(r[0],r[1],r[2],yn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Pt)),Promise.all(s)}},Ku=class{constructor(e){this.parser=e,this.name=ct.EXT_MATERIALS_BUMP}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Ju=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},$u=class{constructor(e){this.parser=e,this.name=ct.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},ju=class{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let h=n.options.manager.getHandler(o.uri);h!==null&&(l=h)}return n.loadTextureImage(e,a.source,l)}},Qu=class{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let h=n.options.manager.getHandler(o.uri);h!==null&&(l=h)}return n.loadTextureImage(e,a.source,l)}},Uc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,h=s.byteLength||0,u=s.count,c=s.byteStride,f=new Uint8Array(o,l,h);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,c,f,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(u*c);return a.decodeGltfBuffer(new Uint8Array(d),u,c,f,s.mode,s.filter),d})})}else return null}},ef=class{constructor(e){this.name=ct.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let h of s.primitives)if(h.mode!==Hn.TRIANGLES&&h.mode!==Hn.TRIANGLE_STRIP&&h.mode!==Hn.TRIANGLE_FAN&&h.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let h in a)o.push(this.parser.getDependency("accessor",a[h]).then(u=>(l[h]=u,l[h])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(h=>{let u=h.pop(),c=u.isGroup?u.children:[u],f=h[0].count,d=[];for(let p of c){let y=new Qe,m=new P,g=new un,b=new P(1,1,1),T=new wa(p.geometry,p.material,f);for(let x=0;x<f;x++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,x),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,x),l.SCALE&&b.fromBufferAttribute(l.SCALE,x),T.setMatrixAt(x,y.compose(m,g,b));for(let x in l)if(x==="_COLOR_0"){let S=l[x];T.instanceColor=new ji(S.array,S.itemSize,S.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&p.geometry.setAttribute(x,l[x]);It.prototype.copy.call(T,p),this.parser.assignFinalMaterial(T),d.push(T)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},lm="glTF",co=12,sm={JSON:1313821514,BIN:5130562},tf=class{constructor(e){this.name=ct.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,co),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==lm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-co,r=new DataView(e,co),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===sm.JSON){let h=new Uint8Array(e,co+a,o);this.content=n.decode(h)}else if(l===sm.BIN){let h=co+a;this.body=e.slice(h,h+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},nf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ct.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},h={};for(let u in a){let c=of[u]||u.toLowerCase();o[c]=a[u]}for(let u in e.attributes){let c=of[u]||u.toLowerCase();if(a[u]!==void 0){let f=n.accessors[e.attributes[u]],d=kr[f.componentType];h[c]=d.name,l[c]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(c,f){s.decodeDracoFile(u,function(d){for(let p in d.attributes){let y=d.attributes[p],m=l[p];m!==void 0&&(y.normalized=m)}c(d)},o,h,yn,f)})})}},sf=class{constructor(){this.name=ct.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},rf=class{constructor(){this.name=ct.KHR_MESH_QUANTIZATION}},Fc=class extends mi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,h=o*3,u=s-t,c=(n-t)/u,f=c*c,d=f*c,p=e*h,y=p-h,m=-2*d+3*f,g=d-f,b=1-m,T=g-f+c;for(let x=0;x!==o;x++){let S=a[y+x+o],M=a[y+x+l]*u,A=a[p+x+o],_=a[p+x]*u;r[x]=b*S+T*M+m*A+g*_}return r}},wM=new un,af=class extends Fc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return wM.fromArray(r).normalize().toArray(r),r}},Hn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},kr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},rm={9728:Ut,9729:Gt,9984:kl,9985:Pr,9986:zs,9987:ti},am={33071:On,33648:dr,10497:fi},Uu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},of={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ls={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},AM={CUBICSPLINE:void 0,LINEAR:Ss,STEP:bs},Fu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function RM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new et({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:jn})),i.DefaultMaterial}function Gs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function vi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function CM(i,e,t){let n=!1,s=!1,r=!1;for(let h=0,u=e.length;h<u;h++){let c=e[h];if(c.POSITION!==void 0&&(n=!0),c.NORMAL!==void 0&&(s=!0),c.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let h=0,u=e.length;h<u;h++){let c=e[h];if(n){let f=c.POSITION!==void 0?t.getDependency("accessor",c.POSITION):i.attributes.position;a.push(f)}if(s){let f=c.NORMAL!==void 0?t.getDependency("accessor",c.NORMAL):i.attributes.normal;o.push(f)}if(r){let f=c.COLOR_0!==void 0?t.getDependency("accessor",c.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(h){let u=h[0],c=h[1],f=h[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=c),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function IM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function PM(i){let e,t=i.extensions&&i.extensions[ct.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ou(t.attributes):e=i.indices+":"+Ou(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Ou(i.targets[n]);return e}function Ou(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function lf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function LM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var DM=new Qe,cf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new TM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator!="undefined"&&typeof navigator.userAgent!="undefined"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap=="undefined"||n&&s<17||r&&a<98?this.textureLoader=new Ba(this.options.manager):this.textureLoader=new Va(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Cr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Gs(r,o,s),vi(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[h,u]of a.children.entries())r(u,o.children[h])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ct.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Fi.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Uu[s.type],o=kr[s.componentType],l=s.normalized===!0,h=new o(s.count*a);return Promise.resolve(new Lt(h,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=Uu[s.type],h=kr[s.componentType],u=h.BYTES_PER_ELEMENT,c=u*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,y,m;if(d&&d!==c){let g=Math.floor(f/d),b="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,T=t.cache.get(b);T||(y=new h(o,g*d,s.count*d/u),T=new ws(y,d/u),t.cache.add(b,T)),m=new Ji(T,l,f%d/u,p)}else o===null?y=new h(s.count*l):y=new h(o,f,s.count*l),m=new Lt(y,l,p);if(s.sparse!==void 0){let g=Uu.SCALAR,b=kr[s.sparse.indices.componentType],T=s.sparse.indices.byteOffset||0,x=s.sparse.values.byteOffset||0,S=new b(a[1],T,s.sparse.count*g),M=new h(a[2],x,s.sparse.count*l);o!==null&&(m=new Lt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let A=0,_=S.length;A<_;A++){let w=S[A];if(m.setX(w,M[A*l]),l>=2&&m.setY(w,M[A*l+1]),l>=3&&m.setZ(w,M[A*l+2]),l>=4&&m.setW(w,M[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let h=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return u.magFilter=rm[f.magFilter]||Gt,u.minFilter=rm[f.minFilter]||ti,u.wrapS=am[f.wrapS]||fi,u.wrapT=am[f.wrapT]||fi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Ut&&u.minFilter!==Gt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=h,h}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(c=>c.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",h=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(c){h=!0;let f=new Blob([c],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(c){return new Promise(function(f,d){let p=f;t.isImageBitmapLoader===!0&&(p=function(y){let m=new Kt(y);m.needsUpdate=!0,f(m)}),t.load(Fi.resolveURL(c,r.path),p,void 0,d)})}).then(function(c){return h===!0&&o.revokeObjectURL(l),vi(c,a),c.userData.mimeType=a.mimeType||LM(a.uri),c}).catch(function(c){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),c});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[ct.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[ct.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[ct.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Sr,sn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new br,sn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return et}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},h=[];if(l[ct.KHR_MATERIALS_UNLIT]){let c=s[ct.KHR_MATERIALS_UNLIT];a=c.getMaterialType(),h.push(c.extendParams(o,r,t))}else{let c=r.pbrMetallicRoughness||{};if(o.color=new Ce(1,1,1),o.opacity=1,Array.isArray(c.baseColorFactor)){let f=c.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],yn),o.opacity=f[3]}c.baseColorTexture!==void 0&&h.push(t.assignTexture(o,"map",c.baseColorTexture,Pt)),o.metalness=c.metallicFactor!==void 0?c.metallicFactor:1,o.roughness=c.roughnessFactor!==void 0?c.roughnessFactor:1,c.metallicRoughnessTexture!==void 0&&(h.push(t.assignTexture(o,"metalnessMap",c.metallicRoughnessTexture)),h.push(t.assignTexture(o,"roughnessMap",c.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),h.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Ft);let u=r.alphaMode||Fu.OPAQUE;if(u===Fu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Fu.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Je&&(h.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new xe(1,1),r.normalTexture.scale!==void 0)){let c=r.normalTexture.scale;o.normalScale.set(c,c)}if(r.occlusionTexture!==void 0&&a!==Je&&(h.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Je){let c=r.emissiveFactor;o.emissive=new Ce().setRGB(c[0],c[1],c[2],yn)}return r.emissiveTexture!==void 0&&a!==Je&&h.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Pt)),Promise.all(h).then(function(){let c=new a(o);return r.name&&(c.name=r.name),vi(c,r),t.associations.set(c,{materials:e}),r.extensions&&Gs(s,c,r),c})}createUniqueName(e){let t=bt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[ct.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return om(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let h=e[o],u=PM(h),c=s[u];if(c)a.push(c.promise);else{let f;h.extensions&&h.extensions[ct.KHR_DRACO_MESH_COMPRESSION]?f=r(h):f=om(new xt,h,t),s[u]={primitive:h,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,h=a.length;l<h;l++){let u=a[l].material===void 0?RM(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let h=l.slice(0,l.length-1),u=l[l.length-1],c=[];for(let d=0,p=u.length;d<p;d++){let y=u[d],m=a[d],g,b=h[d];if(m.mode===Hn.TRIANGLES||m.mode===Hn.TRIANGLE_STRIP||m.mode===Hn.TRIANGLE_FAN||m.mode===void 0)g=r.isSkinnedMesh===!0?new Rs(y,b):new z(y,b),g.isSkinnedMesh===!0&&g.normalizeSkinWeights(),m.mode===Hn.TRIANGLE_STRIP?g.geometry=Nu(g.geometry,so):m.mode===Hn.TRIANGLE_FAN&&(g.geometry=Nu(g.geometry,Nr));else if(m.mode===Hn.LINES)g=new Aa(y,b);else if(m.mode===Hn.LINE_STRIP)g=new Cs(y,b);else if(m.mode===Hn.LINE_LOOP)g=new Ra(y,b);else if(m.mode===Hn.POINTS)g=new Is(y,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&IM(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),vi(g,r),m.extensions&&Gs(s,g,m),t.assignFinalMaterial(g),c.push(g)}for(let d=0,p=c.length;d<p;d++)t.associations.set(c[d],{meshes:e,primitives:d});if(c.length===1)return r.extensions&&Gs(s,c[0],r),c[0];let f=new ke;r.extensions&&Gs(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=c.length;d<p;d++)f.add(c[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Yt(ro.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new xi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),vi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let h=0,u=a.length;h<u;h++){let c=a[h];if(c){o.push(c);let f=new Qe;r!==null&&f.fromArray(r.array,h*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[h])}return new Ta(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],h=[],u=[];for(let c=0,f=s.channels.length;c<f;c++){let d=s.channels[c],p=s.samplers[d.sampler],y=d.target,m=y.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,b=s.parameters!==void 0?s.parameters[p.output]:p.output;y.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",b)),h.push(p),u.push(y))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(h),Promise.all(u)]).then(function(c){let f=c[0],d=c[1],p=c[2],y=c[3],m=c[4],g=[];for(let T=0,x=f.length;T<x;T++){let S=f[T],M=d[T],A=p[T],_=y[T],w=m[T];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let I=n._createAnimationTracks(S,M,A,_,w);if(I)for(let L=0;L<I.length;L++)g.push(I[L])}let b=new Ls(r,void 0,g);return vi(b,s),b})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,h=s.weights.length;l<h;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let h=0,u=o.length;h<u;h++)a.push(n.getDependency("node",o[h]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(h){let u=h[0],c=h[1],f=h[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,DM)});for(let d=0,p=c.length;d<p;d++)u.add(c[d]);if(u.userData.pivot!==void 0&&c.length>0){let d=u.userData.pivot,p=c[0];u.pivot=new P().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(h){return h.createNodeMesh&&h.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(h){return s._getNodeRef(s.cameraCache,r.camera,h)})),s._invokeAll(function(h){return h.createNodeAttachment&&h.createNodeAttachment(e)}).forEach(function(h){o.push(h)}),this.nodeCache[e]=Promise.all(o).then(function(h){let u;if(r.isBone===!0?u=new vr:h.length>1?u=new ke:h.length===1?u=h[0]:u=new It,u!==h[0])for(let c=0,f=h.length;c<f;c++)u.add(h[c]);if(r.name&&(u.userData.name=r.name,u.name=a),vi(u,r),r.extensions&&Gs(n,u,r),r.matrix!==void 0){let c=new Qe;c.fromArray(r.matrix),u.applyMatrix4(c)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let c=s.associations.get(u);s.associations.set(u,{...c})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new ke;n.name&&(r.name=s.createUniqueName(n.name)),vi(r,n),n.extensions&&Gs(t,r,n);let a=n.nodes||[],o=[];for(let l=0,h=a.length;l<h;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,c=l.length;u<c;u++){let f=l[u];f.parent!==null?r.add(Dc(f)):r.add(f)}let h=u=>{let c=new Map;for(let[f,d]of s.associations)(f instanceof sn||f instanceof Kt)&&c.set(f,d);return u.traverse(f=>{let d=s.associations.get(f);d!=null&&c.set(f,d)}),c};return s.associations=h(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];function h(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}ls[r.path]===ls.weights?(h(e),e.isGroup&&e.children.forEach(h)):l.push(o);let u;switch(ls[r.path]){case ls.weights:u=Di;break;case ls.rotation:u=Ni;break;case ls.translation:case ls.scale:u=ns;break;default:n.itemSize===1?u=Di:u=ns;break}let c=s.interpolation!==void 0?AM[s.interpolation]:Ss,f=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){let y=new u(l[d]+"."+ls[r.path],t.array,f,c);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),a.push(y)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=lf(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Ni?af:Fc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function NM(i,e,t){let n=e.attributes,s=new In;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,h=o.max;if(l!==void 0&&h!==void 0){if(s.set(new P(l[0],l[1],l[2]),new P(h[0],h[1],h[2])),o.normalized){let u=lf(kr[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new P,l=new P;for(let h=0,u=r.length;h<u;h++){let c=r[h];if(c.POSITION!==void 0){let f=t.json.accessors[c.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let y=lf(kr[f.componentType]);l.multiplyScalar(y)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new vn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function om(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=of[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return it.workingColorSpace!==yn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${it.workingColorSpace}" not supported.`),vi(i,e),NM(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?CM(i,e.targets,t):i})}var Zt=(i,e,t)=>Math.max(e,Math.min(t,i)),cm=i=>typeof i=="number"&&Number.isFinite(i)?Zt(i,-1,1):0,Oc={coastal:{id:"coastal",name:"Coastal Diorama",speedMul:1,gravMul:1,springMul:1},neon:{id:"neon",name:"Split-Synth Neon",speedMul:1.15,gravMul:.9,springMul:1.05},crafted:{id:"crafted",name:"Crafted Storybook",speedMul:1.04,gravMul:.96,springMul:1.14}};function Bi(i={}){let e=cm(i.x),t=cm(i.z),n=Math.hypot(e,t);return n>1&&(e/=n,t/=n),{x:e,z:t,jump:i.jump===!0,power:i.power===!0,alt:i.alt===!0,dash:i.dash===!0}}var hm={1:{title:"Ch. 1 \xB7 Awakening at the Pier",intro:"The Starlight Beacon shattered! Let's test our powers \u2014 I'll aim my Sun-Beam at that golden crystal!",speaker:"lumen",voiceId:"ch1_intro"},2:{title:"Ch. 2 \xB7 The Crystal Spiral",intro:"Tempest-9 froze the spiral stairs! Plant Light-Prisms in those glowing wall sockets, Lumen!",speaker:"tide",voiceId:"ch2_intro"},3:{title:"Ch. 3 \xB7 The Storm Crown (Tempest-9)",intro:"THE SKY BELONGS TO THE STORM! You tiny sparks will never relight this tower!",speaker:"boss",voiceId:"ch3_intro"}};function um(i){return i===1?{spawn:[{x:-11.5,y:.6,z:-1.3},{x:-11.5,y:.6,z:1.3}],checkpoint:{x:-11.5,y:.6,z:0},platforms:[{id:"start",x:-10,y:-.5,z:0,w:6.4,h:1,d:7.4,kind:"wood"},{id:"bridge0",x:-3.8,y:-.21,z:0,w:6.2,h:.42,d:4.4,kind:"light",active:!1},{id:"mid",x:5.2,y:-.5,z:0,w:12.2,h:1,d:7.6,kind:"wood"},{id:"towerShelf",x:10.8,y:3.6,z:-1.4,w:5.8,h:.7,d:4.4,kind:"stone"},{id:"ramp1",x:14,y:-.21,z:0,w:5.8,h:.42,d:4.4,kind:"light",active:!1},{id:"gateDeck",x:23,y:-.5,z:0,w:12.5,h:1,d:7.6,kind:"wood"},{id:"float1",x:30.8,y:-.21,z:0,w:1.8,h:.42,d:3,kind:"float",active:!1},{id:"float2",x:33.4,y:-.21,z:0,w:1.8,h:.42,d:3,kind:"float",active:!1},{id:"float3",x:36,y:-.21,z:0,w:1.8,h:.42,d:3,kind:"float",active:!1},{id:"float4",x:38.6,y:-.21,z:0,w:1.8,h:.42,d:3,kind:"float",active:!1},{id:"float5",x:41.2,y:-.21,z:0,w:1.8,h:.42,d:3,kind:"float",active:!1},{id:"farPier",x:45.25,y:-.5,z:0,w:4,h:1,d:7.6,kind:"wood"},{id:"laneDeck",x:56,y:-.5,z:0,w:17.5,h:1,d:7.6,kind:"wood"},{id:"exitDeck",x:69.4,y:-.5,z:0,w:9.3,h:1,d:7.6,kind:"wood"}],pool:{x:36.25,z:0,w:14,d:7.6,y:-.6},liftTimer:0,liftTime:4.5,pumps:[{id:"pumpA",x:28.3,y:0,z:2.8},{id:"pumpB",x:44.2,y:0,z:2.8}],walls:[{id:"seaGate",x:27.7,y:0,z:0,w:.6,h:8,d:7.6,kind:"gate",open:!1},{id:"divider",x:56,y:0,z:0,w:17.5,h:8,d:.4,kind:"rail"},{id:"sunEntry",x:47.6,y:0,z:-2,w:.4,h:8,d:3.6,kind:"sunGate",only:"stitch"},{id:"tideEntry",x:47.6,y:0,z:2,w:.4,h:8,d:3.6,kind:"tideGate",only:"patch"},{id:"ice1",x:50,y:0,z:-2,w:.6,h:8,d:3.6,kind:"ice",breakBy:"patch",open:!1},{id:"dark1",x:54,y:0,z:2,w:.6,h:8,d:3.6,kind:"dark",breakBy:"stitch",open:!1},{id:"ice2",x:58,y:0,z:-2,w:.6,h:8,d:3.6,kind:"ice",breakBy:"patch",open:!1},{id:"dark2",x:62,y:0,z:2,w:.6,h:8,d:3.6,kind:"dark",breakBy:"stitch",open:!1}],goalNeeds:["ice1","dark1","ice2","dark2"],noCheckpoint:[[29,44],[47,65]],crystals:[{id:"sunTut",x:-7.2,y:1.35,z:-1.4,r:1.2,charged:!1,opens:"bridge0",label:"LUMEN: TAP BEAM"}],plates:[],seesaws:[{id:"s1",x:6.2,y:.25,z:-1.4,w:4.8,tilt:0,cooldown:0}],switches:[{id:"bell1",x:12.2,y:4.2,z:-1.4,r:1.2,triggered:!1,opens:"ramp1",label:"RING TOWER BELL"}],latches:[{id:"gate1",x:20.4,y:1.65,z:0,r:1.3,pinned:!1,locked:!1,phase:0,opens:"seaGate"}],springs:[{id:"sp1",x:10.2,y:.1,z:2.2,r:1,power:13.4}],crates:[{id:"saltTut",x:1.4,y:.85,z:0,r:1.35,broken:!1,opens:null,label:"TIDE: TAP WAVE"}],gears:[{id:"g1a",x:-3.8,y:-.35,z:-3.4,r:1.85,speed:.85,angle:0},{id:"g1b",x:14,y:-.35,z:-3.4,r:1.95,speed:-.95,angle:.8}],motes:[{id:"m1",x:-5.2,y:1.1,z:0,taken:!1},{id:"m2",x:-2.4,y:1.1,z:0,taken:!1},{id:"m3",x:8.8,y:3.8,z:-1.4,taken:!1},{id:"m4",x:14,y:1.3,z:0,taken:!1}],enemies:[{id:"crab1",x:3.6,y:0,z:2.2,minX:2.3,maxX:5,vx:1.65,facing:0,state:"patrol",timer:0,shield:"lumen"},{id:"crab1b",x:23.2,y:0,z:2.2,minX:21.8,maxX:24.8,vx:-1.8,facing:Math.PI,state:"patrol",timer:0,shield:"tide"}],pegSockets:[],pegWall:null,goal:{x:71,y:.2,z:0,r:1.8,unlocked:!1},boss:null}:i===2?{spawn:[{x:-8,y:.6,z:-1.2},{x:-8,y:.6,z:1.2}],checkpoint:{x:-8,y:.6,z:0},platforms:[{id:"start",x:-6.5,y:-.5,z:0,w:6.8,h:1,d:7.2,kind:"wood"},{id:"pegBase",x:1.2,y:-.5,z:0,w:8.8,h:1,d:7.2,kind:"wood"},{id:"jarShelf",x:6.4,y:4.1,z:-1.8,w:6.4,h:.7,d:3.8,kind:"stone"},{id:"springIsle",x:12.2,y:.2,z:0,w:6,h:.8,d:6.4,kind:"metal"},{id:"bridge2",x:18.2,y:.39,z:0,w:6.2,h:.42,d:4.2,kind:"light",active:!1},{id:"liftDeck",x:25,y:.1,z:0,w:8,h:1,d:7.2,kind:"wood"},{id:"mirrorDeck",x:35.5,y:.1,z:0,w:13,h:1,d:8.4,kind:"stone"},{id:"darkBase",x:44.2,y:.1,z:0,w:4.4,h:1,d:6,kind:"stone"},{id:"s1",x:48,y:1.4,z:0,w:1.8,h:.4,d:2.4,kind:"dark",dark:!0,lit:!1,active:!1},{id:"s2",x:50.5,y:2.4,z:0,w:1.8,h:.4,d:2.4,kind:"dark",dark:!0,lit:!1,active:!1},{id:"s3",x:53,y:3.4,z:0,w:1.8,h:.4,d:2.4,kind:"dark",dark:!0,lit:!1,active:!1},{id:"s4",x:55.5,y:4.4,z:0,w:1.8,h:.4,d:2.4,kind:"dark",dark:!0,lit:!1,active:!1},{id:"beaconTop",x:61.5,y:5.1,z:0,w:9,h:1,d:6,kind:"stone"}],walls:[{id:"relayGate",x:29.4,y:.6,z:0,w:.6,h:8,d:8.4,kind:"gate",open:!1},{id:"mirrorExit",x:41.7,y:.6,z:0,w:.6,h:8,d:8.4,kind:"gate",open:!1}],mirrorRig:{padX:30.6,padZ:0,y:1.6,mirrors:[{id:"mA",x:33,z:0,o:1},{id:"mB",x:33,z:-3,o:1},{id:"mC",x:33,z:3,o:1}],lock:{x:39.5,z:-3,lit:!1,opens:"mirrorExit"},storm:{x:39.5,z:3,tripped:!1,spawns:"stormCrab"}},lanternRadius:4.8,bells:[{id:"bell1",x:50.5,y:3.4,z:-1,rung:!1,lights:["s1","s2"]},{id:"bell2",x:55.5,y:5.4,z:-1,rung:!1,lights:["s3","s4"]}],goalNeeds:["bell2"],crystals:[],plates:[],seesaws:[],switches:[],latches:[{id:"relay2",x:23,y:1.85,z:-1.2,r:1.3,pinned:!1,locked:!1,phase:0,opens:"relayGate"}],springs:[{id:"sp2a",x:4.8,y:.1,z:1.5,r:1.1,power:13.4}],crates:[{id:"fuseJar",x:7.4,y:4.95,z:-1.8,r:1.2,broken:!1,opens:"bridge2",label:"TIDE: SHATTER ICE"}],gears:[{id:"g2a",x:7.5,y:.25,z:1.5,r:1.9,speed:.95,angle:0},{id:"g2b",x:18.2,y:.25,z:-3.2,r:1.85,speed:-1.05,angle:1.1}],motes:[{id:"m2a",x:.6,y:2.6,z:-2.5,taken:!1},{id:"m2b",x:2.7,y:4,z:-2.5,taken:!1},{id:"m2c",x:7.5,y:2.8,z:1.5,taken:!1},{id:"m2d",x:18.2,y:1.6,z:0,taken:!1}],enemies:[{id:"crab2a",x:2.2,y:0,z:1.8,minX:-.8,maxX:3.6,vx:1.75,facing:0,state:"patrol",timer:0,shield:"lumen"},{id:"crab2b",x:12.2,y:.6,z:-1.6,minX:10.4,maxX:14,vx:-1.85,facing:Math.PI,state:"patrol",timer:0,shield:"tide"},{id:"stormCrab",x:37,y:.6,z:1.6,minX:34.6,maxX:40.4,vx:2.1,facing:0,state:"hidden",timer:0,shield:"lumen"}],pegSockets:[{x:.6,y:1.85,z:-2.65},{x:2.7,y:3.25,z:-2.65}],pegWall:{xMin:-2,xMax:5.2,yMin:.8,yMax:4.4,z:-3.2},goal:{x:63,y:5.8,z:0,r:1.8,unlocked:!1},boss:null}:{spawn:[{x:-5.4,y:.6,z:2.8},{x:5.4,y:.6,z:2.8}],checkpoint:{x:0,y:.6,z:3},platforms:[{id:"arena",x:0,y:-.5,z:.5,w:22.4,h:1,d:12.8,kind:"stone"}],crystals:[],plates:[],seesaws:[],switches:[],latches:[],springs:[{id:"spBossL",x:-4.4,y:.1,z:.6,r:1.1,power:14},{id:"spBossR",x:4.4,y:.1,z:.6,r:1.1,power:14}],crates:[],gears:[{id:"g3L",x:-8.6,y:-.1,z:-2,r:2.1,speed:1.35,angle:0},{id:"g3R",x:8.6,y:-.1,z:-2,r:2.1,speed:-1.35,angle:.5}],motes:[{id:"m3a",x:-4.4,y:3.2,z:.6,taken:!1},{id:"m3b",x:4.4,y:3.2,z:.6,taken:!1}],enemies:[{id:"crab3L",x:-6.2,y:0,z:3.2,minX:-8.2,maxX:-3.2,vx:1.9,facing:0,state:"patrol",timer:0,shield:"lumen"},{id:"crab3R",x:6.2,y:0,z:3.2,minX:3.2,maxX:8.2,vx:-1.9,facing:Math.PI,state:"patrol",timer:0,shield:"tide"}],pegSockets:[],pegWall:null,goal:{x:0,y:.2,z:-3.8,r:2,unlocked:!1},boss:{x:0,y:0,z:-2.6,hp:3,maxHp:3,angle:0,state:"sweep",stateTimer:0,suctionActive:!0,latchX:0,latchY:1.25,latchZ:-.7,coreY:2.35,strikeTimer:3.6,strikeCount:0,big:null,hazards:[]}}}function ff(i=[],e=1,t="coastal"){let n=[1,2,3].includes(Number(e))?Number(e):1,s=Oc[t]?t:"coastal",r=um(n),a=[0,1].map(l=>{var h,u;return{id:((h=i[l])==null?void 0:h.id)||(l===0?"bot-lumen":"bot-tide"),name:((u=i[l])==null?void 0:u.name)||(l===0?"Lumen":"Tide"),role:l===0?"stitch":"patch",color:l===0?"#F5B841":"#2CC4D6",bot:!i[l],x:r.spawn[l].x,y:r.spawn[l].y,z:r.spawn[l].z,vx:0,vy:0,vz:0,facing:0,grounded:!1,coyote:0,jumpBuf:0,canDoubleJump:!0,powerCd:0,powerAnim:0,dashCd:0,dashTimer:0,dashAnim:0,dashDx:1,dashDz:0,recallHold:0,stun:0,bubble:0,lantern:!1,lanternHold:0,input:Bi(),prev:Bi(),lastInput:-100,stats:{nails:0,smashes:0,combos:0,falls:0}}}),o=hm[n];return{kind:"coop",variant:s,phase:"playing",paused:!1,time:0,phaseTime:0,chapter:n,chapterTitle:o.title,story:o.intro,speaker:o.speaker,voiceId:o.voiceId,event:1,call:o.title,synergy:!1,level:r,players:a,nails:[],nextNailId:1,beams:[],waves:[],trails:[],pings:[],sparks:[],fx:{beam:0,wave:0,spring:0,dash:0,mote:0,ko:0}}}function fm(i,e){Oc[e]&&(i.variant=e,i.event++)}function yt(i,e,t,n="lumen",s=null){i.event++,i.call=e,t&&(i.story=t),i.speaker=n,i.voiceId=s}function UM(i,e){let t=um(e);i.chapter=e,i.level=t,i.nails=[],i.beams=[],i.waves=[],i.trails=[],i.pings=[],i.sparks=[],i.phase="playing",i.phaseTime=0;let n=hm[e];i.chapterTitle=n.title,yt(i,n.title,n.intro,n.speaker,n.voiceId);for(let s=0;s<2;s++){let r=i.players[s];r.x=t.spawn[s].x,r.y=t.spawn[s].y,r.z=t.spawn[s].z,r.vx=r.vy=r.vz=0,r.grounded=!1,r.powerAnim=0,r.dashTimer=0,r.dashAnim=0,r.stun=0,r.bubble=0,r.lantern=!1,r.lanternHold=0,r.botClimb=null}}function dm(i,e,t){if(i.paused)return;let n=i.players.find(r=>r.id===e);if(!n||n.bot)return;if((t==null?void 0:t.reset)===!0){n.input=Bi(),n.prev=Bi(),n.vx=n.vz=0,n.jumpBuf=0,n.lastInput=i.time;return}let s=Bi(t);s.jump&&!n.input.jump&&(n.jumpBuf=.14),n.input=s,n.lastInput=i.time}function FM(i){let e=i.level;if(i.phase==="victory")return null;if(i.chapter===1){let n=e.crystals[0];if(n&&!n.charged)return{x:n.x,y:n.y+1,z:n.z,who:"lumen",action:"BEAM",label:"1. LUMEN: TAP BEAM"};let s=e.crates[0];if(s&&!s.broken)return{x:s.x,y:s.y+1.2,z:s.z,who:"tide",action:"WAVE",label:"2. TIDE: TAP WAVE"};if(!e.switches[0].triggered){if(i.players[0].y>3)return{x:e.switches[0].x,y:e.switches[0].y+1.1,z:e.switches[0].z,who:"lumen",action:"TOUCH",label:"LUMEN: RING TOWER BELL"};let u=e.seesaws[0];return Math.abs(i.players[0].x-(u.x+1.4))<2.2?{x:u.x-1.4,y:u.y+1,z:u.z,who:"tide",action:"WAVE",label:"TIDE: TAP WAVE TO LAUNCH!"}:{x:u.x+1.4,y:u.y+1,z:u.z,who:"lumen",action:"STAND",label:"LUMEN: STAND ON SEESAW"}}let r=e.latches[0];if(!r.pinned)return{x:r.x,y:r.y+1.2,z:r.z,who:"lumen",action:"BEAM",label:"LUMEN: BEAM THE LOCK"};if(!r.locked)return{x:r.x,y:r.y+1.2,z:r.z,who:"tide",action:"WAVE",label:"TIDE: WAVE THE LOCK!"};let a=i.players[0],o=i.players[1];if(Math.min(a.x,o.x)<43.3){if(e.liftTimer>0)return{x:45.25,y:1.4,z:0,who:"both",action:"GO",label:"CRATES UP \u2014 CROSS NOW!"};let h=o.x>43.3?e.pumps[1]:e.pumps[0];return{x:h.x,y:1.6,z:h.z,who:"tide",action:"WAVE",label:"TIDE: WAVE THE PUMP WHEN LUMEN IS READY"}}let l=e.walls.find(h=>h.breakBy&&!h.open);return l?{x:l.x,y:2.2,z:l.z,who:l.breakBy==="patch"?"tide":"lumen",action:l.breakBy==="patch"?"WAVE":"BEAM",label:l.breakBy==="patch"?"TIDE: SMASH LUMEN'S ICE":"LUMEN: BURN TIDE'S DARK DOOR"}:{x:e.goal.x,y:e.goal.y+2.2,z:e.goal.z,who:"both",action:"GO",label:"BOTH: ENTER PORTAL"}}if(i.chapter===2){let n=e.crates[0];if(n&&!n.broken){let o=i.nails.filter(l=>{var h;return(h=l.targetId)==null?void 0:h.startsWith("peg-")}).length;if(o<2){let l=e.pegSockets[o]||e.pegSockets[0];return{x:l.x,y:l.y+.9,z:l.z,who:"lumen",action:"BEAM",label:`LUMEN: BEAM SOCKET (${o+1}/2)`}}return{x:n.x,y:n.y+1.2,z:n.z,who:"tide",action:"WAVE",label:"TIDE: CLIMB PRISMS & WAVE ICE!"}}let s=e.latches[0];if(!s.pinned)return{x:s.x,y:s.y+1.2,z:s.z,who:"lumen",action:"BEAM",label:"LUMEN: BEAM THE RELAY"};if(!s.locked)return{x:s.x,y:s.y+1.2,z:s.z,who:"tide",action:"WAVE",label:"TIDE: WAVE THE RELAY!"};let r=e.mirrorRig;if(r&&!r.lock.lit)return df(r).hit==="lock"?{x:r.padX,y:1.8,z:r.padZ,who:"lumen",action:"BEAM",label:"LUMEN: BEAM FROM THE SUN-PAD"}:{x:33,y:2.6,z:0,who:"tide",action:"WAVE",label:"TIDE: TURN MIRRORS TO AIM THE BEAM"};let a=(e.bells||[]).find(o=>!o.rung);return a?{x:a.x,y:a.y+.8,z:a.z,who:"both",action:"HOLD",label:"LUMEN: HOLD BEAM FOR LIGHT \xB7 TIDE: CLIMB & RING"}:{x:e.goal.x,y:e.goal.y+2.2,z:e.goal.z,who:"both",action:"GO",label:"BOTH: REACH THE BEACON"}}let t=e.boss;if(t&&t.state!=="defeated"){if(t.big){let n=i.players[t.big.target];return{x:n.x,y:n.y+2,z:n.z,who:"both",action:"SAVE",label:n.role==="stitch"?"SAVE LUMEN: TIDE BUBBLE OR LUMEN BEAM!":"SAVE TIDE: LUMEN BEAM OR TIDE BUBBLE!"}}return t.state==="jammed"?{x:t.x,y:t.coreY+1.2,z:t.z,who:"tide",action:"WAVE",label:"TIDE: JUMP & WAVE THE CORE!"}:t.state==="hurt"?{x:t.x,y:t.coreY+1.2,z:t.z,who:"both",action:"WAIT",label:"TEMPEST-9 STUNNED \u2014 GET READY!"}:{x:t.latchX,y:t.latchY+1.1,z:t.latchZ,who:"lumen",action:"BEAM",label:"LUMEN: BEAM STORM-SHIELD!"}}return null}var OM=(i,e)=>!i.open&&i.only!==e.role;function pm(i,e,t){let n=Math.max(0,Math.abs(e-i.x)-i.w/2),s=Math.max(0,Math.abs(t-i.z)-i.d/2);return Math.hypot(n,s)}function mm(i,e){let t=(i.level.walls||[]).find(n=>n.id===e);return t&&(t.open=!0),t}function uf(i){let e=i.level;if(!e.goalNeeds||e.goal.unlocked)return;let t=n=>{var s,r;return((s=(e.walls||[]).find(a=>a.id===n))==null?void 0:s.open)||((r=(e.bells||[]).find(a=>a.id===n))==null?void 0:r.rung)};e.goalNeeds.every(t)&&(e.goal.unlocked=!0)}function df(i){let e=i.padX,t=i.padZ,n=1,s=0,r=[];for(let a=0;a<8;a++){let o=null,l=40;for(let c of i.mirrors){let f=n?(c.x-e)/n:(c.z-t)/s,d=Math.abs(n?c.z-t:c.x-e);f>.05&&d<.4&&f<l&&(o={kind:"mirror",m:c},l=f)}for(let[c,f]of[["lock",i.lock],["storm",i.storm]]){let d=n?(f.x-e)/n:(f.z-t)/s,p=Math.abs(n?f.z-t:f.x-e);d>.05&&p<.6&&d<l&&(o={kind:c},l=d)}let h=e+n*l,u=t+s*l;if(r.push({x0:e,z0:t,x1:h,z1:u}),!o||o.kind!=="mirror")return{segs:r,hit:o?o.kind:null};e=h,t=u,[n,s]=o.m.o===0?[-s,-n]:[s,n]}return{segs:r,hit:null}}function BM(i,e){if(e.powerCd>0)return;e.powerCd=.34,e.powerAnim=.34,e.stats.nails++;let t=i.level,n=e.x+Math.cos(e.facing)*5,s=e.y+.7,r=e.z+Math.sin(e.facing)*5,a=null,o=t.boss;if(o&&o.big&&Math.hypot(o.x-e.x,o.z-e.z)<9){let h=i.players[o.big.target];i.beams.push({x0:e.x,y0:e.y+.72,z0:e.z,x1:o.x,y1:o.coreY,z1:o.z,ttl:.42}),i.sparks.push({x:o.big.x,y:.4,z:o.big.z,color:"#ffe875",ttl:.6}),o.big=null,e.powerCd=2.5,e.stats.combos++,i.fx.beam++,yt(i,"Strike blinded!",h===e?"Not today, Tempest!":"I've got you, Tide! My beam needs a moment now.","lumen",null);return}let l=t.mirrorRig;if(l&&Math.hypot(l.padX-e.x,l.padZ-e.z)<1.8){let{segs:h,hit:u}=df(l);for(let f of h)i.beams.push({x0:f.x0,y0:l.y,z0:f.z0,x1:f.x1,y1:l.y,z1:f.z1,ttl:.7});let c=h[h.length-1];if(i.sparks.push({x:c.x1,y:l.y,z:c.z1,color:u==="storm"?"#ff466e":"#ffe875",ttl:.6}),i.fx.beam++,u==="lock"&&!l.lock.lit)l.lock.lit=!0,mm(i,l.lock.opens),e.stats.combos++,yt(i,"Mirror lock lit!","The mirrors sent my light right into the lock! Door's open!","lumen",null);else if(u==="storm"&&!l.storm.tripped){l.storm.tripped=!0;let f=(t.enemies||[]).find(d=>d.id===l.storm.spawns);f&&(f.state="patrol"),yt(i,"Storm crystal hit!","Oops, that was the storm crystal! Turn a different mirror, Tide!","lumen",null)}else u||yt(i,"Beam went nowhere","Tide, turn the mirrors so my beam reaches the lock!","lumen",null);return}for(let h of t.walls||[])if(!h.open&&h.breakBy==="stitch"&&pm(h,e.x,e.z)<3.2){h.open=!0,e.stats.combos++,i.beams.push({x0:e.x,y0:e.y+.72,z0:e.z,x1:h.x,y1:1.2,z1:Zt(e.z,h.z-h.d/2,h.z+h.d/2),ttl:.42}),i.sparks.push({x:h.x,y:1.2,z:h.z,color:"#ffe875",ttl:.6}),i.fx.beam++,yt(i,"Dark door burned!","Your path's clear, Tide! Now get that ice for me!","lumen",null),uf(i);return}for(let h of t.crystals||[])if(!h.charged&&Math.hypot(h.x-e.x,h.z-e.z)<8){h.charged=!0,n=h.x,s=h.y,r=h.z,a=h.id;let u=t.platforms.find(c=>c.id===h.opens);u&&(u.active=!0),e.stats.combos++,yt(i,"Sun-Bridge lit!","Whoa, my Sun-Beam lit the bridge! Tide, smash that salt wall ahead with your Tidal Bell!","lumen","ch1_bridge");break}if(!a){for(let h of t.latches)if(!h.locked&&Math.hypot(h.x-e.x,h.z-e.z)<8){n=h.x,s=h.y,r=h.z,a=h.id,h.pinned=!0,yt(i,"Solar lock charged!","Solar Lock charged! Tide, ring your Tidal Bell right next to it!","lumen","ch1_lock_charged");break}}if(!a&&t.boss&&t.boss.state==="sweep"){let h=t.boss,u=h.latchX-e.x,c=h.latchZ-e.z,f=Math.abs(Math.atan2(Math.sin(Math.atan2(c,u)-e.facing),Math.cos(Math.atan2(c,u)-e.facing)));Math.hypot(u,c)<5.5&&f<.9&&(n=h.latchX,s=h.latchY,r=h.latchZ,a="boss-latch",h.state="jammed",h.stateTimer=5.5,h.suctionActive=!1,e.stats.combos++,yt(i,"Storm-shield blinded!","Storm-shield blinded! Tide, bounce off a geyser and Wave that glowing pink core!","lumen","ch3_blind"))}if(!a&&t.pegWall){let h=t.pegWall;if(e.x>=h.xMin-2.5&&e.x<=h.xMax+2.5&&Math.abs(e.z-h.z)<7){let u=i.nails.filter(f=>{var d;return(d=f.targetId)==null?void 0:d.startsWith("peg-")}).length%2,c=t.pegSockets[u]||{x:.6+u*2.1,y:1.85+u*1.4,z:-2.65};n=c.x,s=c.y,r=c.z,a="peg-"+u,i.nails=i.nails.filter(f=>f.targetId!==a),yt(i,"Light-Prism ledge placed!","Light-Prism locked in! Hop right across my ledges, Tide!","lumen","ch2_prism")}}if(!a){for(let h of t.enemies||[])if(h.state==="patrol"&&Math.hypot(h.x-e.x,h.z-e.z)<7.2){if(i.variant==="neon"&&h.shield==="tide")continue;n=h.x,s=h.y+.55,r=h.z,a=h.id,h.state="stunned",h.timer=5.5,i.variant==="neon"&&(e.dashCd=0),e.stats.combos++,i.sparks.push({x:h.x,y:h.y+.6,z:h.z,color:"#ffe875",ttl:.55});break}}if(!(a!=null&&a.startsWith("peg-"))){let h=i.nails.filter(u=>{var c;return!((c=u.targetId)!=null&&c.startsWith("peg-"))});h.length>=2&&(i.nails=i.nails.filter(u=>u!==h[0]))}i.nails.push({id:i.nextNailId++,x:n,y:s,z:r,pinned:!0,driven:!1,targetId:a,age:0}),i.beams.push({x0:e.x,y0:e.y+.72,z0:e.z,x1:n,y1:s,z1:r,ttl:.42}),i.sparks.push({x:n,y:s,z:r,color:"#ffe875",ttl:.45}),i.fx.beam++}function zM(i,e){if(e.powerCd>0)return;e.powerCd=.4,e.powerAnim=.36,e.stats.smashes++,i.fx.wave++,i.waves.push({x:e.x,y:e.y+.25,z:e.z,r:.4,maxR:3.4,ttl:.42}),i.sparks.push({x:e.x,y:e.y+.3,z:e.z,color:"#5ce8ff",ttl:.45});let t=i.level,n=i.players[0],s=t.boss;if(s&&s.big){let a=i.players[s.big.target];if(a===e||Math.hypot(a.x-e.x,a.z-e.z)<3.2){a.bubble=2.8,e.powerCd=2.5,e.stats.combos++,i.sparks.push({x:a.x,y:a.y+.8,z:a.z,color:"#5ce8ff",ttl:.7}),yt(i,"Bubble shield!",a===e?"Bubble up! Can't touch me!":"Bubble's on you, Lumen! I'll catch the next core.","tide",null);return}}for(let a of t.pumps||[])Math.hypot(a.x-e.x,a.z-e.z)<2.2&&(t.liftTimer=t.liftTime||4.5,e.stats.combos++,yt(i,"Crates up!","Crates are up! Go go go!","tide",null));if(t.mirrorRig){let a=null,o=2;for(let l of t.mirrorRig.mirrors){let h=Math.hypot(l.x-e.x,l.z-e.z);h<o&&(o=h,a=l)}a&&(a.o=1-a.o,e.stats.combos++,i.sparks.push({x:a.x,y:1.6,z:a.z,color:"#9cf6ff",ttl:.45}))}for(let a of t.walls||[])!a.open&&a.breakBy==="patch"&&pm(a,e.x,e.z)<2.2&&(a.open=!0,e.stats.combos++,i.sparks.push({x:a.x,y:1,z:a.z,color:"#9cf6ff",ttl:.6}),yt(i,"Ice smashed!","Ice is gone, Lumen! Now light up my dark door!","tide",null),uf(i));for(let a of t.bells||[])if(!a.rung&&Math.hypot(a.x-e.x,a.z-e.z)<2.4&&Math.abs(a.y-(e.y+.8))<1.6){a.rung=!0;for(let o of a.lights){let l=t.platforms.find(h=>h.id===o);l&&(l.lit=!0)}e.stats.combos++,i.sparks.push({x:a.x,y:a.y,z:a.z,color:"#ffe875",ttl:.7}),yt(i,"Lantern rest lit!",a.id==="bell1"?"Bell rung! Those steps stay lit now. Come up, Lumen!":"Last bell! The way to the beacon is lit!","tide",null),uf(i)}for(let a of t.seesaws)a.cooldown<=0&&Math.abs(e.x-(a.x-1.4))<2.4&&Math.abs(e.z-a.z)<2.2&&(a.tilt=1,a.cooldown=.75,Math.abs(n.x-(a.x+1.4))<2.6&&Math.abs(n.z-a.z)<2.4?(n.vy=15.4,n.vx=5.6,n.grounded=!1,e.stats.combos++,n.stats.combos++,yt(i,"Geyser launch!","Up you go, Lumen! Ring that Bell-Tower switch!","tide","ch1_launch")):yt(i,"Geyser rung!","Stand on the far end of the seesaw, Lumen, and I'll launch you!","tide","ch1_seesaw_miss"));for(let a of t.latches)if(a.pinned&&!a.locked&&Math.hypot(a.x-e.x,a.z-e.z)<3.8){a.locked=!0,a.opens?mm(i,a.opens):t.goal.unlocked=!0,e.stats.combos++,n.stats.combos++;for(let o of i.nails)o.targetId===a.id&&(o.driven=!0);a.opens==="seaGate"?yt(i,"Sea-Gate open!","Gate's open! The tide pool's next \u2014 I'll work the pump!","tide",null):a.opens==="relayGate"?yt(i,"Relay open!","Relay's lit! Mirrors ahead \u2014 you aim, I'll turn them!","tide",null):yt(i,"Star-Shard recovered!","Gate unlocked! Race you into the portal!","tide","ch1_gate_open")}for(let a of t.crates)if(!a.broken&&Math.hypot(a.x-e.x,a.z-e.z)<3&&Math.abs(a.y-e.y)<2.4){if(a.broken=!0,a.opens){let o=t.platforms.find(l=>l.id===a.opens);o&&(o.active=!0),yt(i,"Storm-Ice shattered!","Storm-Ice shattered! The crystal bridge is back \u2014 onward to the relay!","tide","ch2_ice")}else yt(i,"Salt Crystal shattered!","Haha! My Tidal Bell smashed right through it! Hop onto the seesaw tip, Lumen!","tide","ch1_salt");e.stats.combos++,i.sparks.push({x:a.x,y:a.y,z:a.z,color:"#9cf6ff",ttl:.6})}let r=t.boss;r&&r.state==="jammed"&&Math.hypot(r.x-e.x,r.z-e.z)<3.8&&e.y>.65&&(r.hp=Math.max(0,r.hp-1),e.stats.combos++,n.stats.combos++,i.nails=i.nails.filter(a=>a.targetId!=="boss-latch"),i.sparks.push({x:r.x,y:r.coreY,z:r.z,color:"#ff4da6",ttl:.8}),e.vy=8.8,e.vz=5.2,r.hp<=0?(r.state="defeated",r.suctionActive=!1,r.hazards=[],t.goal.unlocked=!0,i.phase="victory",i.phaseTime=0,yt(i,"Lighthouse Beacon Restored!","Tempest-9 is calmed! The Starlight Beacon shines across the sea again!","lumen","ch3_victory")):(r.state="hurt",r.stateTimer=1.9,yt(i,`Thunder Core struck! (${r.hp} left)`,r.hp===2?"Splashdown! Two more hits to calm the storm!":"Bullseye! One last wave and the lighthouse is ours!","tide",r.hp===2?"ch3_hit1":"ch3_hit2")));for(let a of t.enemies||[])a.state!=="ko"&&a.state!=="hidden"&&Math.hypot(a.x-e.x,a.z-e.z)<3.4&&(a.state==="stunned"||i.variant==="neon"&&a.shield==="tide"?(a.state="ko",a.timer=9,e.stats.combos+=2,n.stats.combos++,i.variant==="neon"&&(e.dashCd=0),i.fx.ko++,i.sparks.push({x:a.x,y:a.y+.7,z:a.z,color:"#5ce8ff",ttl:.7})):a.state==="patrol"&&(a.state="stunned",a.timer=4.5))}function kM(i,e){let t=i.players.find(x=>x!==e),n=i.level,s=t.x+(e.role==="stitch"?-1.4:1.4),r=t.z,a=!1,o=!1,l=null,h=!1;if(i.chapter===1){let x=n.crystals[0],S=n.crates[0];if(x&&!x.charged)e.role==="stitch"?(s=x.x-1.5,r=x.z,Math.hypot(e.x-x.x,e.z-x.z)<6.5&&(o=!0)):(s=-8.5,r=1.4);else if(S&&!S.broken)e.role==="patch"?(s=S.x-1.2,r=S.z,Math.hypot(e.x-S.x,e.z-S.z)<2.6&&(o=!0)):(s=-.5,r=-1.2);else if(n.switches[0].triggered)if(n.latches[0].locked)if(Math.min(e.x,t.x)<43.3)if(n.liftTimer>.6||n.liftTimer>0&&e.x>29.2)r=0,s=Math.abs(e.z)>.7&&(e.x<29.4||e.x>43&&e.x<44.4)?e.x<36?28.9:43.6:(e.x<36,45.4),t.x<29&&e.x>43.3&&(s=45.4);else if(e.role==="stitch")s=e.x>43.3?45.4:28.7,r=0;else{let _=e.x>43.3?n.pumps[1]:n.pumps[0],w=Math.abs(t.x-28.7)<.8&&t.grounded;e.x>43.3&&t.x>43.3?(s=45.4,r=.6):(s=_.x,r=_.z,Math.hypot(e.x-_.x,e.z-_.z)<1.2&&(w||e.x>43.3||t.x>43.3)&&(o=!0)),e.x>43.3&&t.x<43.3&&n.liftTimer<=0&&(s=n.pumps[1].x,r=n.pumps[1].z,Math.hypot(e.x-s,e.z-r)<1.2&&(o=!0))}else if(n.goal.unlocked)s=n.goal.x,r=n.goal.z;else{let M=e.role==="stitch"?-1:1,A=n.walls.filter(L=>L.breakBy&&Math.sign(L.z)===M&&!L.open),_=n.walls.filter(L=>L.breakBy&&Math.sign(L.z)===-M&&!L.open),w=A.length?Math.min(...A.map(L=>L.x)):64.5,I=_.find(L=>L.x<w);r=M*.6,I?(s=I.x,Math.abs(e.x-I.x)<1&&Math.abs(e.z-r)<.5&&(o=!0)):s=w-.9,e.x<47&&Math.abs(e.z-r)>.4&&(s=46.4)}else{let M=n.latches[0];s=M.x-1.8,r=M.z,e.role==="stitch"&&!M.pinned&&Math.abs(e.x-M.x)<6&&(o=!0),e.role==="patch"&&M.pinned&&Math.abs(e.x-M.x)<3&&(o=!0)}else{let M=n.seesaws[0];e.role==="stitch"?e.y>3?(s=n.switches[0].x,r=n.switches[0].z):(s=M.x+1.4,r=M.z):(s=M.x-1.4,r=M.z,Math.abs(t.x-(M.x+1.4))<2.4&&Math.abs(e.x-s)<1.5&&(o=!0))}}else if(i.chapter===2){let x=n.crates[0],S=i.nails.filter(M=>{var A;return(A=M.targetId)==null?void 0:A.startsWith("peg-")});if(x&&!x.broken){if(e.role==="stitch")s=1.4,r=-1.4,S.length<2&&Math.abs(e.x-s)<2.4&&(o=!0);else if(S.length>=2){let[M,A]=S[0].y<=S[1].y?S:[S[1],S[0]];if(e.y<1.5)s=M.x,r=M.z,a=e.grounded?Math.hypot(e.x-s,e.z-r)<.5:e.vy<0&&e.y<M.y-.1;else if(e.y<3){s=A.x,r=A.z;let _=e.grounded&&Math.abs(e.y-M.y)<.2;_&&e.botClimb!=="up"&&(e.botClimb="onLo"),!e.grounded&&e.botClimb!=="up"||_&&Math.hypot(e.x-M.x,e.z-M.z)>=.3?(s=M.x,r=M.z):_?(a=!0,e.botClimb="up"):!e.grounded&&e.vy<0&&e.y<A.y-.1?a=!0:e.grounded&&(e.botClimb=null)}else e.y<4?(s=x.x-1.6,r=x.z,a=e.grounded||e.vy<0):(s=x.x-.8,r=x.z,Math.hypot(e.x-x.x,e.z-x.z)<2.2&&(o=!0))}}else if(n.latches[0].locked){if(n.mirrorRig&&!n.mirrorRig.lock.lit){let M=n.mirrorRig,A=df(M).hit==="lock";if(e.role==="stitch")s=M.padX,r=M.padZ,A&&Math.hypot(e.x-s,e.z-r)<.6&&(o=!0);else{let _=A?null:M.mirrors.slice(0,2).find(w=>w.o!==0);_?(s=_.x-1.2,r=_.z,Math.hypot(e.x-s,e.z-r)<.4&&(o=!0)):(s=M.padX+1,r=1.4)}}else if((n.bells||[]).some(M=>!M.rung)){let M=n.platforms.filter(L=>L.dark),A=n.bells.find(L=>!L.rung),_=L=>L.y+L.h/2,w=M.filter(L=>L.lit),I=w.length?w[w.length-1]:{x:44.2,y:.1,h:1,w:4.4};if(e.role==="stitch"){let L=I.x+I.w/2-.25;if(Math.abs(e.y-_(I))>.3){let N=hf(e,M.filter(Y=>Y.lit),I);s=N.gx,r=0,a=N.jump}else s=L,r=0,Math.abs(e.x-L)<.35&&e.grounded&&(h=!0)}else{let L=M.find(Y=>Y.id===A.lights[A.lights.length-1]),N=t.lantern||L.lit;if(Math.abs(e.y-_(L))<.3&&e.grounded)s=A.x,r=L.z,Math.hypot(e.x-A.x,e.z-A.z)<2.2&&(o=!0);else if(!N&&e.y<_(I)+.3)s=I.x+Math.min(.3,I.w/2-.4),r=.8;else{let Y=hf(e,M.filter(j=>j.active),L);s=Y.gx,r=0,a=Y.jump}}}else if(s=n.goal.x,r=n.goal.z,e.y<5&&e.x>44){let M=n.platforms.filter(w=>w.dark&&w.active),A=n.platforms.find(w=>w.id==="beaconTop"),_=hf(e,M,A);s=_.gx>57?n.goal.x:_.gx,r=0,a=_.jump}}else{let M=n.latches[0];e.x<9&&e.y<2?(s=n.springs[0].x,r=n.springs[0].z):(s=M.x-1.6,r=M.z,e.role==="stitch"&&!M.pinned&&Math.abs(e.x-M.x)<6&&(o=!0),e.role==="patch"&&M.pinned&&Math.abs(e.x-M.x)<3&&(o=!0))}}else if(i.chapter===3&&n.boss&&n.boss.big){let x=n.boss,S=i.players[x.big.target];e.role==="stitch"?(S===e||t.bubble<=0)&&(s=e.x,r=e.z,Math.hypot(e.x-x.x,e.z-x.z)<8.5&&e.powerCd<=0?o=!0:(s=x.x-4,r=x.z+4)):S!==e?(s=S.x+1,r=S.z,Math.hypot(e.x-S.x,e.z-S.z)<2.6&&(t.bot?t.powerCd>.5:x.big.ttl<1.3)&&(o=!0)):(s=e.x,r=e.z)}else if(i.chapter===3&&n.boss){let x=n.boss;e.role==="stitch"?(s=-3.8,r=2.4,x.state==="sweep"&&(s=x.latchX-2.6,r=x.latchZ+2.6,l={x:x.latchX,z:x.latchZ},Math.hypot(e.x-s,e.z-r)<.6&&(o=!0))):x.state==="jammed"?(s=x.x,r=x.z+1.4,Math.hypot(e.x-x.x,e.z-x.z)<3.2&&(e.y<1?a=!0:o=!0)):(s=4.2,r=2.5)}let u=s-e.x,c=r-e.z,f=Math.hypot(u,c),d=e.grounded?0:.3,p=u-e.vx*d,y=c-e.vz*d,m=Math.hypot(p,y),g=f>.35||!e.grounded?Zt(p/Math.max(1,m),-1,1):0,b=f>.35||!e.grounded?Zt(y/Math.max(1,m),-1,1):0;if(l&&f<=.35){let x=Math.atan2(l.z-e.z,l.x-e.x);g=Math.cos(x)*.2,b=Math.sin(x)*.2}let T=a||f>1.2&&Math.abs(u)>.5&&Math.abs(e.vx)<.05&&e.grounded;return{x:g,z:b,jump:T&&!e.prev.jump&&(e.grounded||e.coyote>0||e.canDoubleJump&&e.vy<1.5),power:h||o&&!e.prev.power,alt:!1}}function hf(i,e,t){let n=o=>o.y+o.h/2,s=[...e,t].filter(o=>n(o)>i.y+.3).sort((o,l)=>n(o)-n(l))[0]||t,r=Math.abs(i.x-s.x)<s.w/2+1.9,a=i.grounded&&r||!i.grounded&&i.vy<0&&i.y<n(s)-.1&&r;return{gx:s.x,jump:a}}function HM(i){var t;let e=[];for(let n of i.level.platforms)n.active!==!1&&e.push({x:n.x,y:n.y,z:n.z,w:n.w,h:n.h,d:n.d});for(let n of i.nails)n.pinned&&((t=n.targetId)!=null&&t.startsWith("peg-"))&&e.push({x:n.x,y:n.y-.12,z:n.z,w:1.75,h:.24,d:1.45});return e}function gm(i,e=1/60){var u;if(i.paused)return;e=Zt(e,0,1/30),i.time+=e;let t=Oc[i.variant]||Oc.coastal;for(let c of[i.beams,i.waves,i.trails,i.pings,i.sparks])for(let f=c.length-1;f>=0;f--)c[f].ttl-=e,c[f].maxR&&(c[f].r=c[f].maxR*(1-Math.max(0,c[f].ttl)/.42)),c[f].ttl<=0&&c.splice(f,1);if(i.phase==="chapterClear"){i.phaseTime-=e,i.phaseTime<=0&&UM(i,i.chapter+1);return}if(i.phase==="victory"){i.phaseTime+=e;return}let n=i.level;n.liftTimer>0&&(n.liftTimer=Math.max(0,n.liftTimer-e));let s=i.players.find(c=>c.role==="stitch");for(let c of n.platforms)c.kind==="float"&&(c.active=n.liftTimer>0),c.dark&&(c.active=!!c.lit||!!(s!=null&&s.lantern)&&Math.hypot(c.x-s.x,c.z-s.z)<(n.lanternRadius||4.2));let r=HM(i);for(let c of n.gears||[])c.angle+=c.speed*e;for(let c of n.latches)!c.pinned&&!c.locked&&(c.phase+=e*2.2);for(let c of n.seesaws)c.cooldown=Math.max(0,c.cooldown-e),c.tilt*=Math.exp(-6*e);let a=i.players[0],o=i.players[1];i.synergy=Math.hypot(a.x-o.x,a.z-o.z)<4.2&&Math.abs(a.y-o.y)<2.5;let l=6.6*t.speedMul*(i.synergy?1.12:1);for(let c of n.enemies||[])c.state==="patrol"?(c.x+=c.vx*e,c.x>=c.maxX&&(c.x=c.maxX,c.vx=-Math.abs(c.vx)),c.x<=c.minX&&(c.x=c.minX,c.vx=Math.abs(c.vx)),c.facing=c.vx>=0?0:Math.PI):c.state==="stunned"?(c.timer-=e,c.timer<=0&&(c.state="patrol")):c.state==="ko"&&(c.timer-=e,c.timer<=0&&(c.state="patrol",c.x=(c.minX+c.maxX)/2));for(let c of i.players){let f=i.players.find(x=>x!==c),d=c.bot?kM(i,c):i.time-c.lastInput>.7?Bi():c.input;c.stun=Math.max(0,(c.stun||0)-e),c.bubble=Math.max(0,(c.bubble||0)-e),c.stun>0&&(d=Bi()),c.role==="stitch"&&((u=n.bells)!=null&&u.length)?(c.lanternHold=d.power&&c.grounded?c.lanternHold+e:d.power&&c.lantern?c.lanternHold:0,c.lantern=c.lanternHold>.3):(c.lantern=!1,c.lanternHold=0),c.powerCd=Math.max(0,c.powerCd-e),c.powerAnim=Math.max(0,c.powerAnim-e),c.dashCd=Math.max(0,(c.dashCd||0)-e),c.dashAnim=Math.max(0,(c.dashAnim||0)-e),c.coyote=c.grounded?.12:Math.max(0,c.coyote-e),c.jumpBuf=Math.max(0,c.jumpBuf-e),c.bot&&d.jump&&!c.prev.jump&&(c.jumpBuf=.14);let p=Math.hypot(d.x,d.z)>.15;if(p&&(c.facing=Math.atan2(d.z,d.x)),!c.lantern&&(d.dash&&!c.prev.dash||d.alt&&!c.prev.alt&&(p||!c.grounded))&&c.dashCd<=0&&(c.dashCd=.52,c.dashTimer=.17,c.dashAnim=.26,c.dashDx=Math.cos(c.facing),c.dashDz=Math.sin(c.facing),c.vy=Math.max(c.vy,1.5),i.fx.dash++,i.variant==="neon"&&i.synergy&&(c.vy=7.5,c.dashTimer=.22)),c.dashTimer>0)c.dashTimer-=e,c.vx=c.dashDx*15.8*t.speedMul,c.vz=c.dashDz*15.8*t.speedMul,i.trails.push({x:c.x,y:c.y+.45,z:c.z,color:c.color,ttl:.24});else{let x=1-Math.exp((c.grounded?-16:-4.5)*e),S=c.lantern?l*.45:l;c.vx+=(d.x*S-c.vx)*x,c.vz+=(d.z*S-c.vz)*x}let m=n.boss;if(m&&m.suctionActive&&m.state==="sweep"&&c.dashTimer<=0){let x=m.x-c.x,S=m.z-c.z,M=Math.hypot(x,S);if(M>1.6&&M<11){let A=(1.4+(3-m.hp)*.55)*e;c.vx+=x/M*A*2.2,c.vz+=S/M*A*2.2}}if(c.lantern&&(c.jumpBuf=0),c.jumpBuf>0&&(c.coyote>0||c.canDoubleJump)){let x=c.coyote<=0;x&&(c.canDoubleJump=!1),c.vy=x?Math.max(c.vy,7):10.4,c.grounded=!1,c.coyote=0,c.jumpBuf=0}if(d.power&&!c.prev.power&&(c.role==="stitch"?BM(i,c):zM(i,c)),c.role==="stitch"){let x=d.alt&&!p&&c.grounded,S=c.recallHold;if(c.recallHold=x?c.recallHold+e:0,x&&S<.6&&c.recallHold>=.6&&i.nails.length){let M=A=>i.players.some(_=>_!==c&&_.grounded&&Math.abs(_.x-A.x)<1.2&&Math.abs(_.z-A.z)<1&&Math.abs(_.y-A.y)<.3);i.nails=i.nails.filter(M),yt(i,"Prisms recalled!","Light-Prisms recalled!","lumen","ch2_recall")}}d.alt&&!c.prev.alt&&!p&&c.grounded&&(c.role==="stitch"||(i.pings.push({x:c.x,y:c.y+1.3,z:c.z,color:c.color,ttl:1.8}),yt(i,`${c.name}: Over here!`,null,"tide","tide_ping")));let g=c.y;c.x+=c.vx*e,c.z=Zt(c.z+c.vz*e,-5.2,5.2),c.dashTimer<=0&&(c.vy-=24*t.gravMul*e),c.y+=c.vy*e,c.grounded=!1;for(let x of n.crates)!x.broken&&x.id==="saltTut"&&Math.abs(c.x-x.x)<1.1&&c.y<4.8&&c.x<x.x&&(c.x=x.x-1.1);for(let x of n.walls||[]){if(!OM(x,c)||c.y>x.y+x.h||c.y+1.2<x.y)continue;let S=x.w/2+.3-Math.abs(c.x-x.x),M=x.d/2+.3-Math.abs(c.z-x.z);S>0&&M>0&&(S<M?(c.x+=Math.sign(c.x-x.x||-1)*S,c.vx=0):(c.z+=Math.sign(c.z-x.z||1)*M,c.vz=0))}let b=n.boss;if(b&&b.state!=="defeated"&&c.y<b.coreY-.3){let x=c.x-b.x,S=c.z-b.z,M=Math.hypot(x,S);if(M<1.3){let A=M>.01?1.3/M:0;c.x=b.x+(M>.01?x*A:1.3),c.z=b.z+S*A}}if(f&&Math.abs(c.y-f.y)<.9){let x=c.x-f.x,S=c.z-f.z,M=Math.hypot(x,S);if(M<.6){let A=(.6-M)/2,_=M>.01?x/M:c.role==="stitch"?-1:1,w=M>.01?S/M:0;c.x+=_*A,c.z+=w*A}}for(let x of r){let S=x.y+x.h/2;Math.abs(c.x-x.x)<=x.w/2+.28&&Math.abs(c.z-x.z)<=x.d/2+.28&&c.vy<=0&&g>=S-.35&&c.y<=S&&(c.y=S,c.vy=0,c.grounded=!0,c.canDoubleJump=!0)}for(let x of n.gears||[]){let S=x.y+.22;if(Math.hypot(c.x-x.x,c.z-x.z)<=x.r+.25&&c.vy<=0&&g>=S-.38&&c.y<=S){c.y=S,c.vy=0,c.grounded=!0,c.canDoubleJump=!0;let A=c.x-x.x,_=c.z-x.z,w=x.speed*e;c.x=x.x+A*Math.cos(w)-_*Math.sin(w),c.z=Zt(x.z+A*Math.sin(w)+_*Math.cos(w),-5.2,5.2)}}!c.grounded&&c.vy<-1&&f&&Math.hypot(c.x-f.x,c.z-f.z)<.75&&c.y>f.y+.5&&c.y<f.y+1.35&&(c.vy=10.4*1.28*t.springMul,c.canDoubleJump=!0,i.fx.spring++,i.sparks.push({x:c.x,y:c.y,z:c.z,color:"#68ffcf",ttl:.4}));for(let x of n.motes||[]){let S=i.synergy?2.2:1.35;!x.taken&&Math.hypot(c.x-x.x,c.z-x.z)<S&&Math.abs(c.y+.5-x.y)<1.6&&(x.taken=!0,c.stats.combos++,i.variant==="neon"&&(c.dashCd=0),i.fx.mote++,i.sparks.push({x:x.x,y:x.y,z:x.z,color:"#ffe875",ttl:.45}))}for(let x of n.enemies||[]){if(x.state==="ko"||x.state==="hidden")continue;let S=Math.hypot(c.x-x.x,c.z-x.z);if(S<1.05&&Math.abs(c.y-x.y)<1.25){let M=c.vy<-1.2&&g>x.y+.55;if(c.dashTimer>0)x.state==="stunned"||i.variant==="crafted"?(x.state="ko",x.timer=9,c.stats.combos+=2,i.fx.ko++):(x.state="stunned",x.timer=5,c.stats.combos++),i.sparks.push({x:x.x,y:x.y+.6,z:x.z,color:c.color,ttl:.55});else if(M)c.vy=10.4*1.18*t.springMul,c.canDoubleJump=!0,x.state==="stunned"||i.variant==="crafted"?(x.state="ko",x.timer=9,c.stats.combos+=2,i.fx.ko++):(x.state="stunned",x.timer=5,c.stats.combos++),i.fx.spring++,i.sparks.push({x:x.x,y:x.y+.6,z:x.z,color:"#68ffcf",ttl:.5});else if(x.state==="patrol"){let A=S>.05?(c.x-x.x)/S:-1,_=S>.05?(c.z-x.z)/S:0;c.vx=A*5.8,c.vz=_*5.8,c.vy=5.2,c.grounded=!1}}}for(let x of n.springs)Math.hypot(c.x-x.x,c.z-x.z)<x.r&&Math.abs(c.y-x.y)<.85&&c.vy<=1&&(c.vy=(x.power||14.8)*t.springMul,c.grounded=!1,c.canDoubleJump=!1,i.fx.spring++,i.sparks.push({x:x.x,y:x.y+.3,z:x.z,color:"#68f0ff",ttl:.45}));for(let x of n.switches)if(!x.triggered&&Math.hypot(c.x-x.x,c.z-x.z)<x.r&&Math.abs(c.y-x.y)<1.2){x.triggered=!0;let S=n.platforms.find(M=>M.id===x.opens);S&&(S.active=!0),yt(i,"Walkway lowered!","Tower bell rung! The walkway is down \u2014 let's unlock the Solar Sea-Gate together!","lumen","ch1_walkway")}let T=(n.noCheckpoint||[]).some(([x,S])=>c.x>x&&c.x<S)||f&&f.x<c.x-8;c.grounded&&c.y<1.5&&c.x>n.checkpoint.x+6&&!T&&(n.checkpoint={x:c.x,y:c.y+.5,z:Zt(c.z,-1.8,1.8)}),c.y<-5.5&&(c.stats.falls++,c.x=n.checkpoint.x,c.y=n.checkpoint.y+1,c.z=Zt((n.checkpoint.z||0)+(c.role==="stitch"?-.9:.9),-2.4,2.4),c.vx=c.vy=c.vz=0),c.prev={...d}}let h=n.boss;if(h&&h.state!=="defeated"){if(h.state==="sweep"){if(h.angle=Math.sin(i.time*(1.2+(3-h.hp)*.45))*.9,h.suctionActive=!0,h.strikeTimer-=e,h.strikeTimer<=0&&!h.big){h.strikeTimer=Math.max(1.8,3.4-(3-h.hp)*.65),h.strikeCount=(h.strikeCount||0)+1;let c=Math.floor(i.time)%2,f=i.players[c];h.strikeCount%3===0?(h.big={target:c,x:f.x,z:f.z,r:2.4,ttl:2.4},yt(i,`Big strike on ${f.role==="stitch"?"Lumen":"Tide"}!`,f.role==="stitch"?"Lumen, it's charging at you! Tide \u2014 bubble or beam, quick!":"It's aiming at Tide! Lumen, blind it \u2014 or Tide, bubble up!","boss",null)):h.hazards.push({x:Zt(f.x,-8,8),z:Zt(f.z,-1,4.5),r:1.5,ttl:1.35,struck:!1})}}else h.stateTimer-=e,h.stateTimer<=0&&(h.state="sweep",h.suctionActive=!0,i.nails=i.nails.filter(c=>c.targetId!=="boss-latch"));if(h.big){let c=h.big,f=i.players[c.target];c.ttl-=e,c.ttl>.8&&(c.x=f.x,c.z=f.z),c.ttl<=0&&(h.big=null,f.bubble>0?(i.sparks.push({x:f.x,y:f.y+.8,z:f.z,color:"#5ce8ff",ttl:.6}),yt(i,"Blocked!","The bubble held!","tide",null)):Math.hypot(f.x-c.x,f.z-c.z)<c.r&&f.y<1.6&&(f.stun=1.6,f.vy=7.5,f.vz=5.5,h.hp<h.maxHp&&h.state==="sweep"&&h.hp++,i.sparks.push({x:c.x,y:.4,z:c.z,color:"#ff466e",ttl:.7}),yt(i,"Direct hit!","HA! The storm feeds on your mistakes!","boss",null)))}for(let c=h.hazards.length-1;c>=0;c--){let f=h.hazards[c];if(f.ttl-=e,f.ttl<=.25&&!f.struck){f.struck=!0,i.sparks.push({x:f.x,y:.4,z:f.z,color:"#68e8ff",ttl:.4});for(let d of i.players)Math.hypot(d.x-f.x,d.z-f.z)<f.r&&d.y<1.2&&(d.vy=6.5,d.vz=4.5)}f.ttl<=0&&h.hazards.splice(c,1)}}i.chapter<3&&n.goal.unlocked&&i.players.every(f=>Math.hypot(f.x-n.goal.x,f.z-n.goal.z)<n.goal.r+1.5)&&(i.phase="chapterClear",i.phaseTime=2.6,yt(i,`Chapter ${i.chapter} Complete!`,i.chapter===1?"Star-Shard secured! Higher up the lighthouse we go!":"Two shards down \u2014 only Tempest-9 left at the Storm Crown!","lumen",i.chapter===1?"ch1_clear":"ch2_clear"))}function Bc(i){return{kind:"coop",variant:i.variant||"coastal",synergy:!!i.synergy,phase:i.phase,paused:!!i.paused,time:i.time,chapter:i.chapter,chapterTitle:i.chapterTitle,story:i.story,speaker:i.speaker,voiceId:i.voiceId,event:i.event,call:i.call,objective:FM(i),players:i.players.map(({id:e,name:t,role:n,color:s,bot:r,x:a,y:o,z:l,vx:h,vy:u,vz:c,facing:f,grounded:d,powerAnim:p,dashAnim:y,stats:m,stun:g,bubble:b,lantern:T})=>({id:e,name:t,role:n,color:s,bot:r,x:a,y:o,z:l,vx:h,vy:u,vz:c,facing:f,grounded:d,powerAnim:p,dashAnim:y||0,stats:{...m},stun:g||0,bubble:b||0,lantern:!!T})),level:{platforms:i.level.platforms.map(e=>({...e})),crystals:(i.level.crystals||[]).map(e=>({...e})),plates:i.level.plates.map(e=>({...e})),seesaws:i.level.seesaws.map(e=>({...e})),switches:i.level.switches.map(e=>({...e})),latches:i.level.latches.map(e=>({...e})),springs:i.level.springs.map(e=>({...e})),crates:i.level.crates.map(e=>({...e})),gears:(i.level.gears||[]).map(e=>({...e})),motes:(i.level.motes||[]).map(e=>({...e})),enemies:(i.level.enemies||[]).map(e=>({...e})),pegSockets:(i.level.pegSockets||[]).map(e=>({...e})),pegWall:i.level.pegWall?{...i.level.pegWall}:null,goal:{...i.level.goal},walls:(i.level.walls||[]).map(e=>({...e})),pumps:(i.level.pumps||[]).map(e=>({...e})),pool:i.level.pool?{...i.level.pool}:null,liftTimer:i.level.liftTimer||0,liftTime:i.level.liftTime||0,mirrorRig:i.level.mirrorRig?{...i.level.mirrorRig,mirrors:i.level.mirrorRig.mirrors.map(e=>({...e})),lock:{...i.level.mirrorRig.lock},storm:{...i.level.mirrorRig.storm}}:null,bells:(i.level.bells||[]).map(e=>({...e,lights:[...e.lights]})),lanternRadius:i.level.lanternRadius||0,boss:i.level.boss?{...i.level.boss,big:i.level.boss.big?{...i.level.boss.big}:null,hazards:i.level.boss.hazards.map(e=>({...e}))}:null},nails:i.nails.map(e=>({...e})),beams:i.beams.map(e=>({...e})),waves:i.waves.map(e=>({...e})),trails:(i.trails||[]).map(e=>({...e})),pings:i.pings.map(e=>({...e})),sparks:i.sparks.map(e=>({...e})),fx:{...i.fx}}}(function(i){if(i.document&&i.document.head){var e=i.document.createElement("style");e.textContent='[data-game-input],[data-game-input] *{-webkit-user-select:none!important;user-select:none!important;-webkit-touch-callout:none!important;-webkit-user-drag:none}[data-game-input] input,[data-game-input] textarea,[data-game-input] select,[data-game-input] [contenteditable="true"]{-webkit-user-select:text!important;user-select:text!important;-webkit-touch-callout:default!important}',i.document.head.appendChild(e)}function t(o,l){if(!o)return function(){};o.setAttribute("data-game-input","true");var h=o.ownerDocument||i.document,u=!1;function c(y){var m=y&&y.nodeType===3?y.parentElement:y;return!!(m&&m.closest&&m.closest('input,textarea,select,[contenteditable]:not([contenteditable="false"])'))}function f(){if(!u){var y=h.defaultView&&h.defaultView.getSelection?h.defaultView.getSelection():null;if(!(!y||y.isCollapsed||c(y.anchorNode)||c(y.focusNode))&&!(!o.contains(y.anchorNode)&&!o.contains(y.focusNode))){u=!0;try{y.removeAllRanges(),l()}finally{u=!1}}}}function d(y){c(y.target)||y.preventDefault()}for(var p=0;p<3;p++)o.addEventListener(["selectstart","dragstart","contextmenu"][p],d,!0);return o.addEventListener("pointerdown",f,!0),h.addEventListener("selectionchange",f),function(){for(var y=0;y<3;y++)o.removeEventListener(["selectstart","dragstart","contextmenu"][y],d,!0);o.removeEventListener("pointerdown",f,!0),h.removeEventListener("selectionchange",f),o.removeAttribute("data-game-input")}}function n(o){var l=Math.min(1,Math.abs(o));return l<=.06?0:Math.sign(o)*Math.pow((l-.06)/.94,1.2)}function s(o,l,h,u){var c=o-h.x,f=l-h.y,d=Math.hypot(c,f);if(d>u){var p=1-u/d;h.x+=c*p,h.y+=f*p,c*=u/d,f*=u/d,d=u}var y=n(d/u),m=d?y/d:0;return{dx:c,dy:f,x:c*m,y:f*m}}function r(o,l,h){var u=null,c=1/0;return o.forEach(function(f){if(!(f.disabled||f.hidden)){var d=f.getBoundingClientRect();if(!(!d.width||!d.height)){var p=Math.pow((l-d.left-d.width/2)/d.width,2)+Math.pow((h-d.top-d.height/2)/d.height,2);p<c&&(c=p,u=f)}}}),u}function a(o,l){if(!o)return function(){};var h=function(u){if(!(u.button!=null&&u.button!==0)&&!l.some(function(d){return d===u.target||d.contains(u.target)})){var c=r(l,u.clientX,u.clientY);if(c){u.preventDefault(),u.stopPropagation();var f;try{f=new PointerEvent("pointerdown",{bubbles:!0,cancelable:!0,pointerId:u.pointerId,pointerType:u.pointerType,isPrimary:u.isPrimary,clientX:u.clientX,clientY:u.clientY,button:u.button,buttons:u.buttons})}catch(d){f=new Event("pointerdown",{bubbles:!0,cancelable:!0}),["pointerId","pointerType","isPrimary","clientX","clientY","button","buttons"].forEach(function(p){Object.defineProperty(f,p,{value:u[p]})})}c.dispatchEvent(f)}}};return o.addEventListener("pointerdown",h),function(){o.removeEventListener("pointerdown",h)}}i.CPThumb={curve:n,sample:s,closest:r,fillActionGaps:a,protect:t}})(globalThis);function xm(i,{pauseButton:e=!1,onSwap:t=null,onVariant:n=null}={}){let s=U=>document.getElementById(U),r={x:0,z:0},a=new Set,o=new Set,l=[],h=[],u=!0,c="stitch",f=!1,d="coastal",p={" ":"jump",j:"power",k:"alt",shift:"dash"},y=(U,ne,ye,De)=>{U.addEventListener(ne,ye,De),h.push(()=>U.removeEventListener(ne,ye,De))};function m(){let U=Number(o.has("d")||o.has("arrowright"))-Number(o.has("a")||o.has("arrowleft")),ne=Number(o.has("s")||o.has("arrowdown"))-Number(o.has("w")||o.has("arrowup"));!U&&!ne&&(U=r.x,ne=r.z);let ye={t:"coop:input",x:u?U:0,z:u?ne:0,jump:!1,power:!1,alt:!1,dash:!1};if(u){for(let De of["jump","power","alt"])ye[De]=a.has(De);for(let[De,X]of Object.entries(p))o.has(De)&&(ye[X]=!0)}return ye}let g=(U=!1)=>{f||i(U?{...m(),reset:!0}:m())},b=0;function T(U,ne,ye,De){let X=null,fe=!1;function Q(){if(X===null)return!1;let ge=X;X=null,fe=!1,De();try{U.releasePointerCapture(ge)}catch(Me){}return!0}y(U,"pointerdown",ge=>{if(!(X!==null||!u||U.disabled)){ge.preventDefault(),X=ge.pointerId;try{U.setPointerCapture(X),fe=!0}catch(Me){}ne(ge),b=performance.now(),g()}}),y(U,"pointermove",ge=>{if(ge.pointerId===X){if(ge.pointerType==="mouse"&&ge.buttons===0){Q()&&g();return}if(ye){ge.preventDefault(),ye(ge);let Me=performance.now();Me-b>=33&&(b=Me,g())}}});let ae=ge=>{ge.pointerId===X&&Q()&&g()};for(let ge of["pointerup","pointercancel"])y(window,ge,ae,!0);y(U,"lostpointercapture",ae),l.push({release:Q,check(){X!==null&&fe&&U.hasPointerCapture&&!U.hasPointerCapture(X)&&Q()&&g()}})}let x=s("move"),S=x.querySelector(".stick-base"),M=x.querySelector(".stick-knob"),A={x:0,y:0},_=48;T(x,U=>{let ne=x.getBoundingClientRect();A.x=U.clientX,A.y=U.clientY,_=Math.min(64,Math.max(44,ne.width*.24)),r.x=r.z=0,S.style.left=A.x-ne.left+"px",S.style.top=A.y-ne.top+"px"},U=>{let ne=globalThis.CPThumb.sample(U.clientX,U.clientY,A,_),ye=x.getBoundingClientRect();r.x=ne.x,r.z=ne.y,S.style.left=A.x-ye.left+"px",S.style.top=A.y-ye.top+"px",M.style.transform=`translate(${ne.dx}px,${ne.dy}px)`},()=>{r.x=r.z=0,M.style.transform="",S.style.left="50%",S.style.top="50%"});for(let U of document.querySelectorAll("[data-action]")){let ne=U.dataset.action;T(U,()=>{var ye;a.add(ne),U.classList.add("held");try{(ye=navigator.vibrate)==null||ye.call(navigator,8)}catch(De){}},null,()=>{a.delete(ne),U.classList.remove("held")})}let I=globalThis.CPThumb.fillActionGaps(s("controls").querySelector(".actions"),[...document.querySelectorAll("[data-action]")]),L=()=>{l.forEach(U=>U.release()),a.clear(),r.x=r.z=0},N=(U=!0)=>{L(),o.clear();for(let ne of document.querySelectorAll("[data-action]"))ne.classList.remove("held");g(U)},Y=globalThis.CPThumb.protect(s("controls"),()=>N(!0));for(let U of["blur","pagehide","resize","orientationchange"])y(window,U,()=>N(!0));for(let U of["touchend","touchcancel"])y(window,U,ne=>{var ye;(ye=ne.touches)!=null&&ye.length||(L(),g(!1))},!0);y(document,"visibilitychange",()=>{document.hidden&&N(!0)});let j=["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"," ","j","k","shift","v","tab","r"];function G(U,ne){if(ne&&U.repeat)return;let ye=U.key.toLowerCase();if(!(!u||!j.includes(ye))){if(U.preventDefault(),ye==="tab"){ne&&t&&t();return}if(ye==="v"){ne&&n&&n();return}if(ye==="r"){ne&&N(!0);return}ne?o.add(ye):o.delete(ye),g()}}y(window,"keydown",U=>G(U,!0)),y(window,"keyup",U=>G(U,!1));let $=setInterval(()=>{u&&!document.hidden&&(l.forEach(U=>U.check()),g())},100),Z=s("controls").querySelector(".control-head"),se=document.createElement("button");se.type="button",se.textContent="Style: Coastal",se.hidden=!0;let ue=["coastal","neon","crafted"];se.onclick=()=>{let U=ue[(ue.indexOf(d)+1)%ue.length];i({t:"coop:variant",variant:U})},Z.appendChild(se);let D=document.createElement("button");D.textContent="End",D.hidden=!0,D.onclick=()=>{N(!0),i({t:"coop:quit"})},Z.appendChild(D);let H=e?document.createElement("button"):null;return H&&(H.type="button",H.textContent="Pause",H.onclick=()=>{N(!0),i({t:"game:pause",paused:!0})},Z.appendChild(H)),{reset:N,update(U,ne){let ye=U.players.find(Q=>Q.id===(ne==null?void 0:ne.id)),De=!!ye&&!ye.bot&&!U.paused;u&&!De&&N(!0),u=De,c=(ye==null?void 0:ye.role)||"stitch",d=U.variant||"coastal";let X={coastal:"Coastal",neon:"Neon",crafted:"Crafted"};se.textContent=`Style: ${X[d]||"Coastal"}`,se.hidden=!(ne!=null&&ne.isHost),D.hidden=!(ne!=null&&ne.isHost),H&&(H.disabled=!u),s("controls").classList.toggle("spectator",!u);let fe=c==="stitch";s("identity").textContent=ye?fe?`${ye.name} \xB7 LUMEN (SUN-BEAM)`:`${ye.name} \xB7 TIDE (TIDAL BELL)`:"SPECTATING \xB7 2 PLAYERS MAX",s("roleHint").textContent=fe?"BEAM CRYSTALS/ENEMIES \xB7 MOVE+DASH":"WAVE ICE/ENEMIES \xB7 MOVE+DASH",s("power").textContent=fe?"BEAM":"WAVE",s("power").classList.toggle("patch",!fe),s("alt").textContent=fe?"DASH / RECALL":"DASH / PING"},stop(){f||(N(!0),f=!0,Y(),I(),clearInterval($),h.forEach(U=>U()),se.remove(),D.remove(),H==null||H.remove())}}}function ym({voiceUrl:i=null}={}){let e=null,t=null,n=null,s=null,r=null,a=null,o=null,l=null,h=null,u=null,c=null,f=null,d=!1,p=null,y="explore",m=0,g=new Map,b=new Map,T=null,x=0,S=0,M=null,A=null,_=new Map,w=.3,I=3,L=8,N=(V,oe)=>/_(intro|clear|victory)$/.test(V||"")?3:oe==="boss"?2:1;function Y(V,oe,C){var R;if(!e||!oe)return;let Le=e.currentTime,ve=N(V,C);if(!(Le-((R=_.get(V))!=null?R:-99)<L)){if(Le>=x||ve>S){G(V,oe,C,ve);return}(!M||ve>=M.prio)&&(M={id:V,buf:oe,speaker:C,prio:ve,at:Le}),A&&clearTimeout(A),A=setTimeout(j,Math.max(50,(x+w-Le)*1e3))}}function j(){A=null;let V=M;M=null,!(!V||!e||e.currentTime-V.at>I)&&Y(V.id,V.buf,V.speaker)}function G(V,oe,C,Le){_.set(V,e.currentTime),S=Le,x=e.currentTime+oe.duration,M&&M.prio<=Le&&(M=null),me(oe,C)}let $=null,Z=0,se=[587.33,0,659.25,739.99,880,0,739.99,659.25,587.33,493.88,440,0,493.88,587.33,659.25,0,739.99,0,880,987.77,880,739.99,659.25,0,587.33,659.25,493.88,440,369.99,440,587.33,0],ue=[293.66,369.99,440,587.33,293.66,369.99,440,554.37,220,329.63,440,554.37,220,329.63,440,659.25,246.94,369.99,493.88,587.33,246.94,369.99,440,587.33,196,293.66,392,493.88,220,329.63,369.99,440],D=[[146.83,220,293.66,369.99],[110,164.81,220,277.18],[123.47,185,246.94,293.66],[98,146.83,196,246.94]],H=[739.99,0,659.25,587.33,493.88,0,587.33,659.25,739.99,880,987.77,0,880,739.99,659.25,0,587.33,0,739.99,659.25,554.37,0,493.88,440,493.88,587.33,739.99,0,659.25,554.37,493.88,0],U=[[123.47,185,246.94,369.99],[98,146.83,246.94,369.99],[146.83,220,329.63,369.99],[110,164.81,277.18,329.63]],ne=[293.66,349.23,440,0,466.16,440,349.23,329.63,293.66,0,261.63,293.66,349.23,329.63,261.63,220,293.66,440,587.33,0,523.25,466.16,440,392,440,466.16,440,349.23,329.63,261.63,293.66,0],ye=[73.42,73.42,146.83,73.42,87.31,87.31,130.81,110,58.27,58.27,116.54,58.27,65.41,65.41,82.41,110];function De(V,oe=1.75,C=2.6){let Le=V.sampleRate,ve=Math.floor(Le*oe),R=V.createBuffer(2,ve,Le);for(let v=0;v<2;v++){let F=R.getChannelData(v);for(let k=0;k<ve;k++){let J=Math.pow(1-k/ve,C);F[k]=(Math.random()*2-1)*J}}return R}function X(){if(!e||!h||u)return;let V=(C,Le,ve,R)=>{let v=e.createBufferSource();v.buffer=h,v.loop=!0;let F=e.createBiquadFilter();F.type="bandpass",F.frequency.value=Le,F.Q.value=.65;let k=e.createGain();k.gain.value=.55;let J=e.createOscillator();J.type="sine",J.frequency.value=C;let pe=e.createGain();return pe.gain.value=190,J.connect(pe).connect(F.frequency),v.connect(F).connect(k),Q(k,o,ve),v.start(e.currentTime,R),J.start(),{src:v,flt:F,lfo:J}},oe=V(.12,340,-.45,0);V(.16,410,.45,1.3),u=oe.src,c=oe.flt,f=oe.lfo}function fe(){if(!e){let V=window.AudioContext||window.webkitAudioContext;if(!V)return!1;e=new V,n=e.createDynamicsCompressor(),n.threshold.value=-14,n.knee.value=18,n.ratio.value=4,n.attack.value=.006,n.release.value=.18,t=e.createGain(),t.gain.value=.82,n.connect(t).connect(e.destination),s=e.createGain(),s.gain.value=.52,s.connect(n),r=e.createGain(),r.gain.value=.78,r.connect(n),a=e.createGain(),a.gain.value=1.15,a.connect(n),o=e.createGain(),o.gain.value=.065,o.connect(n);let oe=e.createConvolver();oe.buffer=De(e,1.55,2.5),l=e.createGain(),l.gain.value=.24,l.connect(oe).connect(n);let C=Math.floor(e.sampleRate*3);h=e.createBuffer(1,C,e.sampleRate);let Le=h.getChannelData(0),ve=0,R=0,v=0;for(let F=0;F<C;F++){let k=Math.random()*2-1;ve=.997*ve+k*.029,R=.985*R+k*.032,v=.95*v+k*.048,Le[F]=Math.max(-1,Math.min(1,(ve+R+v+k*.18)*1.4))}X()}return e.state==="suspended"&&e.resume().catch(()=>{}),!0}function Q(V,oe,C=0){let Le=oe||r;if(e&&e.createStereoPanner&&Math.abs(C)>.02){let ve=e.createStereoPanner();ve.pan.value=Math.max(-.85,Math.min(.85,C)),V.connect(ve).connect(Le)}else V.connect(Le)}function ae(V,oe,{type:C="triangle",vol:Le=.15,endFreq:ve=null,delay:R=0,bus:v=r,reverb:F=0,cutoff:k=0,attack:J=.014,pan:pe=0}={}){if(!d||!e||e.state!=="running")return;let _e=e.currentTime+R,ee=e.createOscillator(),ie=e.createGain();ee.type=C,ee.frequency.setValueAtTime(V,_e),ve&&ee.frequency.exponentialRampToValueAtTime(Math.max(30,ve),_e+oe),ie.gain.setValueAtTime(1e-4,_e),ie.gain.linearRampToValueAtTime(Le,_e+J),ie.gain.exponentialRampToValueAtTime(1e-4,_e+oe);let be=ee;if(k>0){let Be=e.createBiquadFilter();Be.type="lowpass",Be.frequency.setValueAtTime(k,_e),be.connect(Be),be=Be}if(be.connect(ie),Q(ie,v||r,pe),F>0&&l){let Be=e.createGain();Be.gain.value=F,ie.connect(Be).connect(l)}ee.start(_e),ee.stop(_e+oe+.03)}function ge(V=.14,oe=.12,C=1200,Le=0,ve=r,R=1,v=0){if(!d||!e||!h||e.state!=="running")return;let F=e.currentTime+Le,k=e.createBufferSource();k.buffer=h;let J=e.createBiquadFilter();J.type="bandpass",J.frequency.value=C,J.Q.value=R;let pe=e.createGain();pe.gain.setValueAtTime(oe,F),pe.gain.exponentialRampToValueAtTime(1e-4,F+V),k.connect(J).connect(pe),Q(pe,ve||r,v),k.start(F,Math.random()*1.5,V+.02)}function Me(V){if(!e||!s)return;let oe=e.currentTime;s.gain.cancelScheduledValues(oe),s.gain.setValueAtTime(s.gain.value,oe),s.gain.linearRampToValueAtTime(.22,oe+.08),$&&clearTimeout($),$=setTimeout(()=>{if(!e||!s)return;let C=e.currentTime;s.gain.cancelScheduledValues(C),s.gain.setValueAtTime(s.gain.value,C),s.gain.linearRampToValueAtTime(.52,C+.45)},Math.max(200,Math.round(V*1e3)))}async function re(V){if(!i||!V||!e)return null;if(g.has(V))return g.get(V);if(b.has(V))return b.get(V);let oe=fetch(i(V)).then(C=>C.ok?C.arrayBuffer():null).then(C=>C&&e?e.decodeAudioData(C.slice(0)):null).then(C=>(b.delete(V),C&&g.set(V,C),C)).catch(()=>(b.delete(V),null));return b.set(V,oe),oe}function te(V=[]){if(!(!i||!e))for(let oe of V)re(oe)}function me(V,oe){if(!d||!e||e.state!=="running"||!V)return;let C=e.currentTime;if(T){try{T.gain.gain.cancelScheduledValues(C),T.gain.gain.setValueAtTime(T.gain.gain.value,C),T.gain.gain.linearRampToValueAtTime(1e-4,C+.04),T.src.stop(C+.05)}catch(R){}T=null}let Le=e.createBufferSource();Le.buffer=V;let ve=e.createGain();if(ve.gain.setValueAtTime(.001,C),ve.gain.linearRampToValueAtTime(1,C+.025),oe==="boss"){let R=e.createBiquadFilter();R.type="lowshelf",R.frequency.value=180,R.gain.value=6.5;let v=e.createDelay(.4);v.delayTime.value=.095;let F=e.createGain();if(F.gain.value=.32,Le.connect(R).connect(ve),ve.connect(a),ve.connect(v).connect(F).connect(a),l){let k=e.createGain();k.gain.value=.55,ve.connect(k).connect(l)}}else{let R=e.createBiquadFilter();if(R.type="peaking",R.frequency.value=2800,R.gain.value=2.5,R.Q.value=1,Le.connect(R).connect(ve),ve.connect(a),l){let v=e.createGain();v.gain.value=.14,ve.connect(v).connect(l)}}T={src:Le,gain:ve},Le.onended=()=>{(T==null?void 0:T.src)===Le&&(T=null)},Me(V.duration),Le.start(C)}function de(V,oe,C=.48,Le=.068,ve=0){ae(V,C,{type:"triangle",vol:Le,bus:s,cutoff:V*4.2,reverb:.45,attack:.005,delay:oe,pan:ve}),ae(V*2,C*.42,{type:"sine",vol:Le*.28,bus:s,reverb:.45,attack:.004,delay:oe,pan:ve})}function Ne(V,oe,C=.28,Le=.072,ve=0){ae(V,C,{type:"sine",vol:Le,bus:s,reverb:.38,attack:.005,delay:oe,pan:ve}),ae(V*4,.038,{type:"triangle",vol:Le*.32,bus:s,attack:.002,delay:oe,pan:ve})}function ht(V,oe,C=2.1,Le=.022){for(let ve=0;ve<V.length;ve++){let R=V[ve],v=(ve/Math.max(1,V.length-1)-.5)*.55;ae(R*.998,C,{type:"sawtooth",vol:Le,bus:s,cutoff:780,reverb:.5,attack:.32,delay:oe,pan:v}),ae(R*1.002,C,{type:"triangle",vol:Le*.85,bus:s,cutoff:950,reverb:.5,attack:.36,delay:oe,pan:-v})}}function Dt(V){let oe=(Math.random()-.5)*1.1;y==="explore"?Math.random()<.6?(ae(1420,.22,{type:"sawtooth",vol:.018,endFreq:980,cutoff:2100,reverb:.7,attack:.04,delay:V,pan:oe}),ae(1520,.26,{type:"sawtooth",vol:.016,endFreq:910,cutoff:2e3,reverb:.7,attack:.04,delay:V+.28,pan:oe})):(ae(587.33,.85,{type:"sine",vol:.022,endFreq:584,reverb:.75,attack:.005,delay:V,pan:oe}),ae(1408,.45,{type:"triangle",vol:.01,reverb:.75,attack:.005,delay:V,pan:oe})):y==="mystic"?[1174.66,1479.98,1760,2217.46].forEach((C,Le)=>ae(C,.38,{type:"sine",vol:.016,reverb:.7,attack:.006,delay:V+Le*.065,pan:oe})):y==="boss"&&ge(.65,.045,220,V,o,.7,oe)}function Nt(V,oe){let C=Math.max(0,oe-e.currentTime);if(V%32===14&&Dt(C),y==="boss"){let Le=ne[V%ne.length];Le>0&&(ae(Le,.21,{type:"sawtooth",vol:.058,endFreq:Le*.996,bus:s,cutoff:1650,reverb:.35,attack:.01,delay:C,pan:-.15}),ae(Le*2,.14,{type:"triangle",vol:.022,bus:s,reverb:.4,attack:.008,delay:C,pan:.18}));let ve=ye[V%ye.length];ae(ve,.18,{type:"sawtooth",vol:.088,bus:s,cutoff:440,attack:.008,delay:C}),V%2===0&&ae(ve,.26,{type:"sine",vol:.1,bus:s,attack:.01,delay:C}),V%4===0&&ae(92,.14,{type:"sine",vol:.13,endFreq:38,bus:s,attack:.004,delay:C}),V%4===2&&ge(.075,.055,2100,C,s,1.5),V%2===1&&ge(.035,.022,5200,C,s,2.4,V%4===1?-.3:.3)}else if(y==="mystic"){let Le=ue[(V+16)%ue.length];de(Le,C,.52,.052,Math.sin(V*.6)*.35);let ve=H[V%H.length];if(ve>0&&(Ne(ve,C,.36,.058,.15),ae(ve*2,.28,{type:"sine",vol:.02,bus:s,reverb:.65,attack:.005,delay:C,pan:-.2})),V%8===0){let R=U[(V>>3)%U.length];ht(R,C,2.25,.022),ae(R[0]*.5,1.35,{type:"sine",vol:.095,bus:s,attack:.05,delay:C})}}else{let Le=ue[V%ue.length];de(Le,C,.44,.056,V%2?.24:-.24);let ve=se[V%se.length];if(ve>0&&Ne(ve,C,.3,.064,.12),V%8===0){let R=D[(V>>3)%D.length];ht(R,C,2.05,.02),ae(R[0]*.5,.95,{type:"sine",vol:.1,bus:s,attack:.03,delay:C})}if(V%8===4){let R=D[(V>>3)%D.length];ae(R[1]*.5,.55,{type:"sine",vol:.075,bus:s,attack:.03,delay:C})}V%4===0&&ae(112,.09,{type:"sine",vol:.065,endFreq:48,bus:s,attack:.005,delay:C}),V%2===1&&ge(.04,.018,4400,C,s,2,V%4===1?-.25:.25)}}function Ot(){p&&(clearInterval(p),p=null),!(!d||document.hidden||!e)&&(Z=Math.max(Z,e.currentTime+.04),p=setInterval(()=>{if(!d||!e||e.state!=="running"||document.hidden||y==="victory")return;c&&c.frequency.setTargetAtTime(y==="boss"?580:350,e.currentTime,.5),o&&o.gain.setTargetAtTime(y==="boss"?.105:.072,e.currentTime,.5);let V=y==="boss"?.175:y==="mystic"?.275:.245;for(Z<e.currentTime-.2&&(Z=e.currentTime+.02);Z<e.currentTime+.14;)Nt(m++,Z),Z+=V},45))}return document.addEventListener("visibilitychange",()=>{document.hidden?(p&&(clearInterval(p),p=null),e&&e.state==="running"&&e.suspend().catch(()=>{})):d&&(e&&e.state==="suspended"&&e.resume().catch(()=>{}),Ot())}),{unlock(){return fe()?(d=!0,t&&t.gain.setTargetAtTime(.82,e.currentTime,.05),te(["ch1_intro","ch1_bridge","ch1_salt","ch1_launch"]),Ot(),!0):!1},setEnabled(V){d=!!V,d?fe()&&(t&&t.gain.setTargetAtTime(.82,e.currentTime,.05),Ot()):(p&&(clearInterval(p),p=null),t&&e&&t.gain.setTargetAtTime(1e-4,e.currentTime,.05))},isEnabled(){return d},setMode(V){y!==V&&(y=V,V==="boss"&&te(["ch3_intro","ch3_blind","ch3_hit1","ch3_hit2","ch3_victory"]),d&&Ot())},preloadChapter(V){V===1?te(["ch1_intro","ch1_bridge","ch1_salt","ch1_launch","ch1_walkway","ch1_lock_charged","ch1_gate_open"]):V===2?te(["ch2_intro","ch2_prism","ch2_ice","ch2_clear"]):V===3&&te(["ch3_intro","ch3_blind","ch3_hit1","ch3_hit2","ch3_victory"])},speak(V,oe="lumen"){if(!(!d||!e)){if(V&&i){let C=g.get(V);if(C){Y(V,C,oe);return}re(V).then(Le=>{Le&&Y(V,Le,oe)});return}e.currentTime>=x&&this.voice(oe)}},voice(V){!d||!e||(V==="lumen"?(ae(680,.07,{type:"sine",vol:.09,endFreq:920,reverb:.25}),ae(880,.09,{type:"triangle",vol:.07,endFreq:1080,delay:.06,reverb:.25})):V==="tide"?(ae(340,.08,{type:"triangle",vol:.1,endFreq:440,reverb:.25}),ae(420,.11,{type:"sine",vol:.09,endFreq:370,delay:.07,reverb:.25})):V==="boss"&&(ae(110,.22,{type:"sawtooth",vol:.13,endFreq:75,cutoff:450,reverb:.45}),ge(.18,.08,420,.02)))},step(V="wood",oe=0){if(!d||!e)return;let C=(Math.random()-.5)*18;V==="light"?ae(1140+C*2,.068,{type:"sine",vol:.036,endFreq:1420,reverb:.28,attack:.004,pan:oe}):V==="metal"||V==="gear"?(ae(510+C*1.5,.048,{type:"triangle",vol:.04,endFreq:380,attack:.004,pan:oe}),ge(.024,.018,2800,0,r,2.2,oe)):V==="stone"?(ae(255+C,.04,{type:"sine",vol:.045,endFreq:128,attack:.004,pan:oe}),ge(.028,.028,1850,0,r,1.8,oe)):(ae(148+C,.055,{type:"triangle",vol:.052,endFreq:76,attack:.004,pan:oe}),ge(.034,.024,680,0,r,1.4,oe))},play(V,oe=0){!d||!e||(V==="jump"?(ae(280,.13,{type:"sine",vol:.14,endFreq:590,reverb:.15,pan:oe}),ge(.07,.04,1800,0,r,1,oe)):V==="land"?(ae(125,.08,{type:"sine",vol:.11,endFreq:52,pan:oe}),ge(.05,.045,520,0,r,1,oe)):V==="beam"?(ae(587.33,.24,{type:"triangle",vol:.13,endFreq:1174.66,reverb:.48,attack:.006,pan:oe}),ae(880,.26,{type:"sine",vol:.1,endFreq:1318.5,delay:.02,reverb:.5,attack:.006,pan:oe}),ae(1479.98,.2,{type:"sine",vol:.065,delay:.045,reverb:.55,attack:.005,pan:oe}),ge(.09,.038,3600,0,r,1.4,oe)):V==="recall"?(ae(980,.18,{type:"sine",vol:.12,endFreq:420,reverb:.35,pan:oe}),ae(660,.16,{type:"triangle",vol:.08,endFreq:330,delay:.04,reverb:.35,pan:oe})):V==="wave"?(ae(293.66,.52,{type:"sine",vol:.17,endFreq:291,reverb:.6,attack:.004,pan:oe}),ae(704.8,.34,{type:"triangle",vol:.085,reverb:.55,attack:.004,pan:oe}),ae(1174.66,.22,{type:"sine",vol:.055,reverb:.55,attack:.004,pan:oe}),ae(110,.24,{type:"sine",vol:.15,endFreq:48,pan:oe}),ge(.26,.085,1250,.015,r,.9,oe)):V==="ping"?(ae(880,.12,{type:"sine",vol:.12,reverb:.35,pan:oe}),ae(1174.66,.18,{type:"sine",vol:.11,delay:.09,reverb:.4,pan:oe})):V==="spring"?(ae(210,.24,{type:"sine",vol:.17,endFreq:860,reverb:.3,pan:oe}),ae(420,.2,{type:"triangle",vol:.1,endFreq:1120,delay:.04,reverb:.35,pan:oe}),ge(.18,.08,1500,0,r,1,oe)):V==="switch"?(ae(440,.14,{type:"triangle",vol:.15,reverb:.35,pan:oe}),ae(659.25,.18,{type:"triangle",vol:.15,delay:.08,reverb:.4,pan:oe}),ae(880,.26,{type:"sine",vol:.14,delay:.16,reverb:.45,pan:oe})):V==="shatter"?(ge(.26,.16,3200,0,r,.7,oe),[1568,1318.5,1046.5,880].forEach((C,Le)=>ae(C,.16,{type:"triangle",vol:.11,delay:Le*.032,reverb:.45,pan:oe}))):V==="blind"?(ae(523.25,.2,{type:"sawtooth",vol:.13,endFreq:1046.5,cutoff:2400,reverb:.4}),ae(783.99,.28,{type:"triangle",vol:.14,delay:.08,reverb:.45})):V==="bossHit"?(ae(150,.36,{type:"sawtooth",vol:.2,endFreq:44,cutoff:650,reverb:.4}),ge(.3,.18,850),ae(587.33,.26,{type:"triangle",vol:.13,delay:.1,reverb:.45})):V==="dash"?(ae(340,.14,{type:"triangle",vol:.14,endFreq:920,reverb:.25,attack:.005,pan:oe}),ge(.13,.09,2400,0,r,1.2,oe)):V==="mote"?(ae(1046.5,.14,{type:"sine",vol:.12,endFreq:1318.5,reverb:.45,attack:.005,pan:oe}),ae(1567.98,.18,{type:"triangle",vol:.09,delay:.05,reverb:.5,attack:.005,pan:oe})):V==="ko"?(ae(190,.22,{type:"sawtooth",vol:.17,endFreq:65,cutoff:800,reverb:.3,pan:oe}),ae(587.33,.18,{type:"triangle",vol:.13,delay:.05,reverb:.4,pan:oe}),ae(880,.22,{type:"sine",vol:.12,delay:.1,reverb:.45,pan:oe}),ge(.16,.12,1600,0,r,1,oe)):V==="thunder"?(ae(95,.42,{type:"sawtooth",vol:.18,endFreq:34,cutoff:380,reverb:.5}),ge(.36,.16,680,.01,r,.6)):V==="victory"&&([587.33,739.99,880,1174.66,1479.98].forEach((C,Le)=>ae(C,.55,{type:"triangle",vol:.16,delay:Le*.11,reverb:.6})),ae(293.66,1.2,{type:"sawtooth",vol:.09,cutoff:900,delay:.22,reverb:.55})))}}}var Hr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Nn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},GM=new xi(-1,1,1,-1,0,1),pf=class extends xt{constructor(){super(),this.setAttribute("position",new Ke([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ke([0,2,0,0,2,0],2))}},VM=new pf,cs=class{constructor(e){this._mesh=new z(VM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,GM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Gr=class extends Nn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof wt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ii.clone(e.uniforms),this.material=new wt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new cs(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ho=class extends Nn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},zc=class extends Nn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var kc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new xe);this._width=n.width,this._height=n.height,t=new Jt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:fn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Gr(Hr),this.copyPass.material.blending=kn,this.timer=new Wa}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ho!==void 0&&(a instanceof ho?n=!0:a instanceof zc&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new xe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Hc=class extends Nn{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ce}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var _m={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ce(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Vr=class i extends Nn{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new xe(e.x,e.y):new xe(256,256),this.clearColor=new Ce(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Jt(r,a,{type:fn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let c=new Jt(r,a,{type:fn});c.texture.name="UnrealBloomPass.h"+u,c.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(c);let f=new Jt(r,a,{type:fn});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=_m;this.highPassUniforms=ii.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new wt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new xe(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ii.clone(Hr.uniforms),this.blendMaterial=new wt({uniforms:this.copyUniforms,vertexShader:Hr.vertexShader,fragmentShader:Hr.fragmentShader,premultipliedAlpha:!0,blending:Pn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ce,this._oldClearAlpha=1,this._basic=new Je,this._fsQuad=new cs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new xe(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let s=0;s<e;s++)t.push(.39894*Math.exp(-.5*s*s/(n*n))/n);return new wt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new xe(.5,.5)},direction:{value:new xe(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new wt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Vr.BlurDirectionX=new xe(1,0);Vr.BlurDirectionY=new xe(0,1);var uo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Gc=class extends Nn{constructor(){super(),this.isOutputPass=!0,this.uniforms=ii.clone(uo.uniforms),this.material=new Rr({name:uo.name,uniforms:this.uniforms,vertexShader:uo.vertexShader,fragmentShader:uo.fragmentShader}),this._fsQuad=new cs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},it.getTransfer(this._outputColorSpace)===mt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Xa?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===qa?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ya?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Os?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ka?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ja?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Za&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var si=-.75,mf={color:"#9ed8f0",near:125,far:340},WM=new P(.55,.22,-.8).normalize(),vm={1:{top:"#1656b0",mid:"#63baec",hor:"#ffe4b2",fog:"#9ed8f0",sun:"#ffdca4",sunInt:3.35,hemiSky:"#fff1d9",hemiGnd:"#1e7898",deep:[.01,.145,.31],shallow:[.032,.59,.585],storm:0},2:{top:"#191d58",mid:"#964b8a",hor:"#ffb169",fog:"#c6889e",sun:"#ffb976",sunInt:3.05,hemiSky:"#ffd8ea",hemiGnd:"#2b4778",deep:[.018,.085,.255],shallow:[.055,.485,.565],storm:0},3:{top:"#0c1628",mid:"#264360",hor:"#5e889e",fog:"#3b5b72",sun:"#b8e3ff",sunInt:2.55,hemiSky:"#a8d5f2",hemiGnd:"#182d44",deep:[.008,.068,.155],shallow:[.024,.345,.425],storm:1}};function XM(i){let e=new Uint8Array(i.length*4);i.forEach((n,s)=>e.set([n,n,n,255],s*4));let t=new $i(e,i.length,1);return t.minFilter=t.magFilter=Ut,t.needsUpdate=!0,t}var Vc=XM([95,170,235,255]),Xt=new Map,bm={value:0},gf=new Map;function yf(i,e,t,n,s,r){let a=`${i}:${t}x${n}`;if(gf.has(a))return gf.get(a);let o=document.createElement("canvas");o.width=o.height=e,r(o.getContext("2d"),e);let l=new Qi(o);return l.wrapS=l.wrapT=fi,l.repeat.set(t,n),s&&(l.colorSpace=Pt),gf.set(a,l),l}function qM(i=1,e=2){return yf("wood",128,i,e,!0,(t,n)=>{t.fillStyle="#e8d5be",t.fillRect(0,0,n,n);for(let r=0;r<18;r++){t.strokeStyle=r%3===0?"rgba(110,68,34,0.24)":"rgba(150,98,52,0.16)",t.lineWidth=1.5+r%3;let a=r/18*n;t.beginPath(),t.moveTo(a,0),t.bezierCurveTo(a+(r%2?7:-7),n*.35,a-5,n*.7,a+2,n),t.stroke()}let s=t.createLinearGradient(0,0,n,0);s.addColorStop(0,"rgba(65,35,14,0.24)"),s.addColorStop(.12,"rgba(255,255,255,0.06)"),s.addColorStop(.88,"rgba(255,255,255,0.04)"),s.addColorStop(1,"rgba(65,35,14,0.24)"),t.fillStyle=s,t.fillRect(0,0,n,n),t.fillStyle="rgba(75,42,18,0.38)";for(let r of[12,n-12])t.beginPath(),t.arc(n*.26,r,3.2,0,Math.PI*2),t.arc(n*.74,r,3.2,0,Math.PI*2),t.fill()})}function YM(i=1,e=1){return yf("stone",128,i,e,!0,(t,n)=>{t.fillStyle="#ebe4da",t.fillRect(0,0,n,n);for(let s=0;s<45;s++)t.fillStyle=s%4===0?"rgba(115,158,95,0.18)":s%2?"rgba(120,104,90,0.14)":"rgba(255,252,245,0.18)",t.beginPath(),t.arc(s*53%n,s*89%n,3+s%7,0,Math.PI*2),t.fill();t.strokeStyle="rgba(85,72,62,0.22)",t.lineWidth=2,t.strokeRect(2,2,n-4,n-4)})}function ZM(){return yf("brass",128,1,1,!0,(i,e)=>{i.fillStyle="#f2e2c4",i.fillRect(0,0,e,e),i.strokeStyle="rgba(120,78,22,0.22)";for(let t=10;t<e*.7;t+=9)i.lineWidth=t%18===10?2.2:1.1,i.beginPath(),i.arc(e/2,e/2,t,0,Math.PI*2),i.stroke()})}function ft(i){let e="t"+i;return Xt.has(e)||Xt.set(e,new ts({color:i,gradientMap:Vc})),Xt.get(e)}function Mm(i,e="#fff0c8",t=.34){let n=`rt:${i}:${e}:${t}`;if(Xt.has(n))return Xt.get(n);let s=new ts({color:i,gradientMap:Vc}),r=new Ce(e);return s.onBeforeCompile=a=>{a.fragmentShader=a.fragmentShader.replace("#include <opaque_fragment>",`float rimF = pow(1.0 - clamp(abs(dot(normalize(vNormal), normalize(vViewPosition))), 0.0, 1.0), 2.7);
       outgoingLight += vec3(${r.r.toFixed(3)}, ${r.g.toFixed(3)}, ${r.b.toFixed(3)}) * (rimF * ${t.toFixed(3)});
       #include <opaque_fragment>`)},Xt.set(n,s),s}function xf(i,e=.08){let t=`wt:${i}:${e}`;if(Xt.has(t))return Xt.get(t);let n=new ts({color:i,gradientMap:Vc});return n.onBeforeCompile=s=>{s.uniforms.uWind=bm,s.vertexShader=`uniform float uWind;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float wH = max(0.0, position.y);
      transformed.x += sin(uWind * 2.1 + modelMatrix[3].x * 0.7 + modelMatrix[3].z * 0.5) * ${e.toFixed(3)} * wH;
      transformed.z += cos(uWind * 1.7 + modelMatrix[3].z * 0.6) * ${(e*.6).toFixed(3)} * wH;`)},Xt.set(t,n),n}function en(i,e=.8,t={}){let n="s"+i+e+JSON.stringify(t);return Xt.has(n)||Xt.set(n,new et({color:i,roughness:e,...t})),Xt.get(n)}function Gn(i,e=.68){let t="ws"+i+e;if(!Xt.has(t)){let n=qM(1,2);Xt.set(t,new et({color:i,map:n,bumpMap:n,bumpScale:.025,roughness:e}))}return Xt.get(t)}function po(i,e=.82){let t="ss"+i+e;if(!Xt.has(t)){let n=YM(1,1);Xt.set(t,new et({color:i,map:n,bumpMap:n,bumpScale:.03,roughness:e}))}return Xt.get(t)}function Vn(i="#e0aa48",e=.34,t=.55){let n=`bs:${i}:${e}:${t}`;if(!Xt.has(n)){let s=ZM();Xt.set(n,new et({color:i,map:s,bumpMap:s,bumpScale:.02,roughness:e,metalness:t}))}return Xt.get(n)}function _n(i,e=2){return new et({color:i,emissive:i,emissiveIntensity:e,roughness:.3})}var KM=new Je({color:"#2a1d36",side:$t}),JM=(()=>{let i=new ts({color:"#000000",emissive:"#2a1d36",emissiveIntensity:1,side:$t,gradientMap:Vc});return i.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <project_vertex>",`transformed += normalize(objectNormal) * 0.028;
#include <project_vertex>`)},i})();function Wc(i,{shellColor:e=null,addOutline:t=!0}={}){let n=[],s=null,r=null;i.traverse(a=>{if(!a.isMesh)return;let o=a.material,l=(o==null?void 0:o.name)||"";if(l==="LumenOrbMat")a.material=_n("#fff0a0",2.8),s=a.material;else if(l==="LumenRay")a.material=_n("#ffcf3a",1.7);else if(l==="BossCoreMat")a.material=_n("#ff4da6",3.6),r=a.material;else if(l==="BossCoilMat")a.material=_n("#9ef4ff",3);else if(l==="BossIron")a.material=en("#4e5f8a",.36,{metalness:.48});else if(l==="BossBase")a.material=en("#323c59",.44,{metalness:.42});else if(l==="BossVisor")a.material=en("#1b2036",.26,{metalness:.5});else if(l==="TideBell")a.material=new et({color:"#ffd25a",roughness:.28,metalness:.55,emissive:"#5fe6ff",emissiveIntensity:.45});else if(l.includes("Brass"))a.material=Vn("#e2b04a",.3,.65);else if(l.includes("Eye")||l==="Cheek"){let h=o!=null&&o.color?"#"+o.color.getHexString():"#ffffff";a.material=new Je({color:h})}else if(l==="CrabShellMat"&&e)a.material=Mm(e);else{let h=o!=null&&o.color?"#"+o.color.getHexString():"#ffb83a";a.material=Mm(h)}a.castShadow=a.receiveShadow=!0,a.isSkinnedMesh&&t&&n.push(a)});for(let a of n){let o=new Rs(a.geometry,JM);o.userData.outline=!0,o.bind(a.skeleton,a.bindMatrix),o.frustumCulled=!1,a.frustumCulled=!1,a.parent.add(o)}return i.userData.orbMat=s,i.userData.coreMat=r,i}function pn(i,e=.05){i.geometry.computeBoundingSphere();let t=new z(i.geometry,KM);return t.scale.setScalar(1+e/Math.max(.15,i.geometry.boundingSphere.radius)),t.userData.outline=!0,i.add(t),i}function an(i,e=!0){return i.traverse(t=>{t.isMesh&&!t.userData.outline&&!t.material.transparent&&(t.castShadow=e,t.receiveShadow=!0)}),i}function _f(i){let e=i%2147483646||7;return()=>(e=e*16807%2147483647)/2147483647}function Sm(i){let e=7;for(let t of String(i))e=(e*31+t.charCodeAt(0))%1e5;return e+1}function Em(){let i=new wt({side:$t,depthWrite:!1,fog:!1,uniforms:{top:{value:new Ce("#1656b0")},mid:{value:new Ce("#63baec")},hor:{value:new Ce("#ffe4b2")},sunDir:{value:WM},uT:{value:0},uStorm:{value:0}},vertexShader:`varying vec3 vP;
void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`uniform vec3 top,mid,hor,sunDir; uniform float uT, uStorm; varying vec3 vP;
void main(){
  float h = vP.y;
  vec3 c = mix(hor, mid, smoothstep(-0.02, 0.22, h));
  c = mix(c, top, smoothstep(0.18, 0.72, h));
  float s = max(dot(vP, sunDir), 0.);
  float sunGlow = 1.0 - uStorm * 0.65;
  c += vec3(1., .78, .48) * pow(s, 22.) * 0.75 * sunGlow + vec3(1., .95, .78) * pow(s, 750.) * 5.2 * sunGlow;
  // Soft high-altitude cirrus cloud ribbons
  float wisp = sin(vP.x * 5.2 + vP.z * 3.1 + uT * 0.04) * cos(vP.z * 4.4 - uT * 0.03);
  c += vec3(0.08, 0.07, 0.06) * smoothstep(0.35, 0.85, wisp) * smoothstep(0.04, 0.35, h) * smoothstep(0.75, 0.35, h);
  // Dramatic distant storm lightning flicker in Ch. 3
  if (uStorm > 0.01) {
    float bolt = pow(max(0.0, sin(uT * 2.3) * sin(uT * 7.9 + 1.4)), 14.0) * uStorm;
    c += vec3(0.45, 0.75, 1.0) * bolt * smoothstep(0.45, 0.02, abs(h - 0.14));
  }
  c = mix(c, hor * 0.82, smoothstep(0.0, -0.22, h));
  gl_FragColor = vec4(c, 1.);
}`}),e=new z(new ot(320,32,16),i);return e.renderOrder=-10,e}var fo=12;function $M(){let i=Array.from({length:fo},()=>new gt(9999,9999,0,0)),e=new wt({fog:!0,uniforms:ii.merge([we.fog,{t:{value:0},sunDir:{value:new P(.55,.3,-.82).normalize()},isles:{value:i},uDeep:{value:new P(.01,.145,.31)},uShallow:{value:new P(.032,.59,.585)}}]),vertexShader:`varying vec3 vW;
#include <fog_pars_vertex>
void main(){ vec4 w = modelMatrix*vec4(position,1.); vW = w.xyz; vec4 mvPosition = viewMatrix*w; gl_Position = projectionMatrix*mvPosition;
#include <fog_vertex>
}`,fragmentShader:`uniform float t; uniform vec3 sunDir, uDeep, uShallow; uniform vec4 isles[${fo}]; varying vec3 vW;
#include <fog_pars_fragment>
float h(vec2 p){ return sin(p.x*.35+t*1.1)*.5+sin(p.y*.42-t*.9)*.5+sin((p.x+p.y)*.9+t*1.7)*.25; }
float caustic(vec2 p){
  float a = sin(p.x*1.45 + t*1.3 + sin(p.y*1.2 - t*0.9));
  float b = cos(p.y*1.55 - t*1.1 + cos(p.x*1.1 + t*0.8));
  return pow(clamp(1.0 - abs(a + b)*0.55, 0.0, 1.0), 3.2);
}
void main(){
  float d = 1e3;
  for(int i=0;i<${fo};i++){ vec2 q = abs(vW.xz-isles[i].xy)-isles[i].zw+1.5; d = min(d, length(max(q,0.))+min(max(q.x,q.y),0.)-1.5); }
  d += sin(vW.x*1.3)*.25+sin(vW.z*1.7+vW.x*.4)*.25;
  vec3 c = mix(uShallow, uDeep, smoothstep(0., 8.5, d));
  float dist = length(cameraPosition.xz - vW.xz);
  float nearFade = smoothstep(85., 14., dist);
  float n = h(vW.xz) * nearFade;
  c += vec3(.014, .038, .048) * n;
  // Shimmering underwater reef caustics around every island's turquoise shallows!
  float reef = (1.0 - smoothstep(0.4, 5.8, d)) * nearFade;
  c += vec3(0.24, 0.52, 0.44) * caustic(vW.xz * 0.72) * reef * 0.55;
  // Crisp dual-band animated shoreline surf foam
  float foam = smoothstep(.36, .0, abs(d - 0.16 - 0.2*sin(t*1.6+vW.x*.5))) * 0.92
             + smoothstep(.15, .0, abs(d - 1.35 - 0.45*sin(t*1.2+vW.z*.7+vW.x*.3))) * .26 * (.5+.5*sin(vW.x*1.7+vW.z*1.3));
  c = mix(c, vec3(1., .98, .94), clamp(foam, 0., 1.));
  vec3 V = normalize(cameraPosition - vW); vec3 N = normalize(vec3(-.095*n, 1., -.095*n));
  float spec = pow(max(dot(reflect(-sunDir, N), V), 0.), 260.) * .65;
  float sparkle = pow(max(dot(reflect(-sunDir, normalize(vec3(-.22*h(vW.xz*2.6), 1., -.22*h(vW.zx*2.4)))), V), 0.), 90.) * .25 * nearFade;
  float fres = pow(1. - max(dot(N, V), 0.), 4.2);
  c = mix(c, vec3(.82, .72, .62), fres * .36) + vec3(1., .88, .64) * (spec * 1.6 + sparkle);
  gl_FragColor = vec4(c, 1.);
#include <fog_fragment>
}`}),t=new es(650,650,1,1);t.rotateX(-Math.PI/2);let n=new z(t,e);return n.position.y=si,n.userData.setIsles=s=>{let r=0;for(let a of s){if(r>=fo)break;a.kind==="light"||a.kind==="float"||a.dark||a.y>1.2||i[r++].set(a.x,a.z,a.w/2+.4,a.d/2+.4)}for(;r<fo;r++)i[r].set(9999,9999,0,0)},n}function vf(i,e,t,n,s,r=2.4,a=-.55,o=1/0){let l=[],h=Math.min(60,Math.round((n+s)*1.3)),u=new Ce;for(let f=0;f<h;f++){let d=i()<.75,p=d?.45+i()*.45:.9+i()*1.1,y=new Tr(p,0),m=(i()-.5)*n,g=(i()-.5)*s;d&&(i()<.7?g=Math.sign(g||1)*s/2*(.95+i()*.12):m=Math.sign(m||1)*(n/2-p*.9));let b=.75+i()*.6;y.scale(1,b,1),y.rotateY(i()*6);let T=Math.min((d?a:a-.35)-i()*r*.35,o-p*b);y.translate(e+m,T,t+g),u.setHSL(.055+i()*.04,.24+i()*.08,.3+i()*.08);let x=new Float32Array(y.attributes.position.count*3);for(let S=0;S<y.attributes.position.count;S++){let M=y.attributes.position.getY(S),A=ro.clamp(.58+(M-(a-r))/Math.max(.6,r)*.58,.52,1.18);x.set([u.r*A,u.g*A,u.b*A],S*3)}y.setAttribute("color",new Lt(x,3)),y.deleteAttribute("uv"),l.push(y.index?y.toNonIndexed():y)}let c=new z(Du(l),en("#ffffff",.9,{flatShading:!0,vertexColors:!0}));return c.castShadow=c.receiveShadow=!0,c}var jM=2.6;function QM(i,e,t){let n=[],s=e.y-e.h/2-.3,r=2.2;for(let l of t)if(!(l===e||l.kind==="light")&&Math.abs(l.x-e.x)<(l.w+e.w)/2+1&&Math.abs(l.z-e.z)<(l.d+e.d)/2+1){let h=l.y+l.h/2;h<s&&(r=Math.min(r,s-h-jM))}r=Math.max(0,r);let a=Math.round((e.w+e.d)*1.1);for(let l=0;l<a;l++){let h=i(),u=Math.min(.6+i()*.6,.35+r*.5),c=new Tr(u,0),f=1-h*.8;c.scale(1,Math.min(1,(.25+r)/(2*u)),1),c.translate((i()-.5)*e.w*f,-h*r*.7,(i()-.5)*e.d*f),c.deleteAttribute("uv"),n.push(c.index?c.toNonIndexed():c)}let o=new z(Du(n),en("#a8968a",.9,{flatShading:!0}));return o.position.set(e.x,e.y-e.h/2-.3,e.z),o.castShadow=o.receiveShadow=!0,o}var eb=(()=>{let n=[],s=[];for(let a=0;a<=6;a++){let o=a/6,l=o*2.25,h=Math.sin(o*Math.PI*.78)*.44-o*o*.62,u=Math.sin(Math.pow(o,.65)*Math.PI)*.44+.025*(1-o);if(n.push(-u,h-.04*(1-o),l,0,h+.05,l,u,h-.04*(1-o),l),a<6){let c=a*3,f=c+3;s.push(c,f,c+1,c+1,f,f+1,c+1,f+1,c+2,c+2,f+1,f+2)}}let r=new xt;return r.setAttribute("position",new Ke(n,3)),r.setIndex(s),r.computeVertexNormals(),r})();function Tm(i,e=3.4,t=.22){let n=new ke,s=7,r=0,a=0;for(let l=0;l<s;l++){let h=l/s,u=.135-h*.05,c=.165-h*.05,f=new z(new $e(u,c,e/s+.06,9),Gn(l%2?"#9c6b3f":"#b27f4e",.78)),d=t*(.12+h*.24);r+=d,a+=e/s,f.position.set(r,a-e/s/2,0),f.rotation.z=-d*1.15,n.add(f)}let o=en("#5c381c",.72);for(let l=0;l<3;l++){let h=l/3*Math.PI*2+.4,u=new z(new ot(.115,8,6),o);u.position.set(r+Math.cos(h)*.14,a-.1,Math.sin(h)*.14),n.add(u)}for(let l=0;l<8;l++){let h=xf(l%2?"#3aa856":"#58c966",.085);h.side=Ft;let u=new z(eb,h);u.position.set(r,a,0),u.rotation.y=l/8*Math.PI*2+i()*.25,u.rotation.x=l%2?.18:-.06,n.add(u)}return an(n)}function tb(i){let e=new ke,t=en("#362e42",.55,{metalness:.4}),n=new z(new $e(.11,.16,.22,8),t);n.position.y=.11,e.add(n);let s=new z(new $e(.045,.065,1.55,8),t);s.position.y=.95,e.add(s);let r=new z(new ut(.32,.05,.05),t);r.position.set(.12,1.72,0),e.add(r);let a=new z(new rn(.22,.18,8),Vn("#d9a441",.34,.6));a.position.set(.24,1.66,0),e.add(a);let o=new z(new $e(.14,.11,.28,8),_n("#ffd16e",3.2));if(o.position.set(.24,1.46,0),e.add(o),i){let l=new Ns("#ffb050",5.5,5.5,2);l.position.set(.24,1.46,0),e.add(l)}return an(e)}function nb(){let i=new ke,e=new z(new $e(.24,.22,.62,10),Gn("#9a6234",.74));e.position.y=.31,i.add(e);for(let t of[.14,.48]){let n=new z(new Vt(.235,.02,5,12),en("#3e3846",.5,{metalness:.5}));n.rotation.x=Math.PI/2,n.position.y=t,i.add(n)}return an(i)}function ib(){let i=new ke,e=new Je({color:"#fffaf0",side:Ft}),t=new z(new rn(.09,.48,6),e);t.rotation.x=Math.PI/2,i.add(t);let n=[];for(let s of[-1,1]){let r=new ke,a=new z(new es(.62,.22),e);a.rotation.x=-Math.PI/2,a.position.x=s*.31,r.add(a),i.add(r),n.push(r)}return i.userData.wings=n,i}function sb(i){let e=new ke;e.add(vf(i,0,0,10,10,4,.2));for(let o=0;o<6;o++){let l=new z(new $e(2.2-o*.18,2.4-o*.18,3,20),ft(o%2?"#f6f0e6":"#e0504a"));l.position.y=1.5+o*3,e.add(l)}let t=new z(new $e(1.9,1.9,.4,20),en("#3e3346"));t.position.y=18.2,e.add(t);let n=new z(new ot(1.1,16,12),_n("#fff1b0",4));n.position.y=19.5,e.add(n);let s=new z(new rn(1.7,2,20),ft("#3e3346"));s.position.y=21.3,e.add(s);let r=new ke;r.position.y=19.5,e.add(r);let a=new z(new rn(5,40,24,1,!0),new Je({color:"#fff0c0",transparent:!0,opacity:.05,blending:Pn,depthWrite:!1,side:Ft}));return a.geometry.translate(0,-20,0),a.rotation.z=Math.PI/2-.08,r.add(a),e.userData.pivot=r,e}function rb(i,e){let t=new Ua({color:"#fff3ea",emissive:"#f7b89c",emissiveIntensity:.25,fog:!1}),n=new ke;for(let s=0;s<6;s++){let r=new z(new ot(1,10,8),t);r.position.set((s-2.5)*1.3,Math.sin(s)*.4,i()*.6),r.scale.setScalar(1+i()*.9),n.add(r)}return n.scale.setScalar(e),n}function wm(i){let e=_f(11),t=new ke,n=Em();t.add(n);let s=$M();t.add(s);let r=sb(e);r.position.set(-24,si+.1,-96),r.scale.setScalar(.66),t.add(r);for(let[y,m,g]of[[-45,-70,1.6],[70,-80,2],[-80,-40,1.2],[8,-95,1.4],[40,-60,1]]){let b=vf(e,0,0,8,8,3,.2);b.position.set(y,si,m),b.scale.setScalar(g),b.castShadow=!1,t.add(b);let T=Tm(e,5,.22);T.position.set(y+2,si+.6,m),T.scale.setScalar(g),t.add(T)}for(let[y,m,g,b]of[[-60,38,-150,4],[40,48,-170,5],[110,30,-130,3.5],[-120,26,-120,3]]){let T=rb(e,b);T.position.set(y,m,g),t.add(T)}let a=Array.from({length:7},(y,m)=>{let g=ib();return g.scale.setScalar(.9+m%3*.22),g.userData.cx=-22+(m-3)*14,g.userData.cz=-38-m%4*18,g.userData.y=7.5+m%4*2.8,g.userData.r=9+m%3*5,g.userData.spd=.28+m%3*.08,g.userData.ph=m*1.3,t.add(g),g}),o=85,l=new Float32Array(o*3);for(let y=0;y<o;y++)l[y*3]=(e()-.3)*58,l[y*3+1]=.4+e()*6.5,l[y*3+2]=(e()-.5)*20;let h=new xt;h.setAttribute("position",new Lt(l,3));let u=new wt({transparent:!0,depthWrite:!1,blending:Pn,uniforms:{uT:{value:0}},vertexShader:`uniform float uT; varying float vA;
      void main(){
        vec3 p = position;
        p.x += sin(uT * 0.45 + position.z * 0.6 + position.y) * 1.4;
        p.y += sin(uT * 0.8 + position.x * 0.4) * 0.45;
        vA = 0.35 + 0.45 * sin(uT * 1.9 + position.x * 1.3 + position.z);
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_PointSize = clamp(52.0 / max(1.0, -mv.z), 2.0, 6.5);
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`varying float vA;
      void main(){
        float d = length(gl_PointCoord - 0.5) * 2.0;
        if (d > 1.0) discard;
        gl_FragColor = vec4(vec3(1.0, 0.91, 0.65), (1.0 - d * d) * max(0.0, vA));
      }`}),c=new Is(h,u);c.frustumCulled=!1,t.add(c),i.add(t),i.background=null,i.fog=new Ma(mf.color,mf.near,mf.far);let f=new za("#fff1d9","#1e7898",.98),d=new is("#ffdca4",3.35);d.castShadow=!0,d.shadow.mapSize.set(2048,2048),d.shadow.bias=-4e-4,d.shadow.normalBias=.03,Object.assign(d.shadow.camera,{left:-20,right:20,top:16,bottom:-16,near:1,far:90});let p=new is("#8ec8ff",1.15);return p.position.set(26,10,-18),i.add(f,d,d.target,p),{ocean:s,sun:d,setIsles:s.userData.setIsles,setChapter(y=1){let m=vm[y]||vm[1];n.material.uniforms.top.value.set(m.top),n.material.uniforms.mid.value.set(m.mid),n.material.uniforms.hor.value.set(m.hor),n.material.uniforms.uStorm.value=m.storm,s.material.uniforms.uDeep.value.set(...m.deep),s.material.uniforms.uShallow.value.set(...m.shallow),i.fog.color.set(m.fog),d.color.set(m.sun),d.intensity=m.sunInt,f.color.set(m.hemiSky),f.groundColor.set(m.hemiGnd)},follow(y,m){d.target.position.set(y,0,m),d.position.set(y-16,26,m+18),c.position.set(y*.65,0,m*.5)},update(y){bm.value=y,n.material.uniforms.uT.value=y,s.material.uniforms.t.value=y,u.uniforms.uT.value=y,r.userData.pivot.rotation.y=y*.35;for(let m of a){let g=y*m.userData.spd+m.userData.ph;m.position.set(m.userData.cx+Math.cos(g)*m.userData.r,m.userData.y+Math.sin(y*1.1+m.userData.ph)*.55,m.userData.cz+Math.sin(g)*m.userData.r),m.rotation.y=-g;let b=Math.sin(y*5.8+m.userData.ph*2.1)*.42;m.userData.wings[0].rotation.z=b,m.userData.wings[1].rotation.z=-b}}}}var ab=["#c78a4e","#b87a42","#d49a5a"];function Am(i,e=[]){if(i.kind==="float")return lb(i);if(i.dark)return cb(i);let t=_f(Sm(i.id)),n=new ke,s=i.y+i.h/2,r=i.y<1.2;if(i.kind==="light"){let l=Math.max(3,Math.floor(i.w/.8)),h=new et({color:"#ffe7a0",emissive:"#ffb84a",emissiveIntensity:.4,transparent:!0,opacity:.85,roughness:.2});for(let u=0;u<l;u++){let c=new z(new ut(i.w/l-.1,.14,i.d-.6),h);c.position.set(i.x-i.w/2+(u+.5)*i.w/l,s-.07,i.z),c.userData.y0=s-.07,n.add(c)}return n.userData.planks=n.children.slice(),n}r?n.add(vf(t,i.x,i.z,i.w,i.d,2.4,Math.min(s-.75,si+.15),s-.3)):n.add(QM(t,i,e));let a=new z(new ut(i.w+.52,.24,i.d+.52),ft("#6ac454"));a.position.set(i.x,s-.19,i.z),n.add(a);let o=new z(new ut(i.w+.34,.22,i.d+.34),ft("#4c983e"));if(o.position.set(i.x,s-.36,i.z),n.add(o),r){let l=new z(new ut(i.w+.2,Math.max(.1,s-.4-si),i.d+.2),en("#9a8476",.9));l.position.set(i.x,(s-.4+si)/2,i.z),n.add(l)}if(i.kind==="wood"){let l=Math.max(2,Math.floor(i.w/.62));for(let d=0;d<l;d++){let p=new z(new ut(i.w/l-.06,.16,i.d-.3),Gn(ab[d%3],.68));p.position.set(i.x-i.w/2+(d+.5)*(i.w/l),s-.08+(t()-.5)*.02,i.z),n.add(p)}for(let d of[-1,1]){let p=new z(new ut(i.w,.22,.26),Gn("#8a5a33",.74));p.position.set(i.x,s-.1,i.z+d*(i.d/2-.1)),n.add(p)}let h=Math.max(1,Math.floor(i.w/2.4)),u=i.z-i.d/2-.22,c=en("#e6cf9c",.85),f=null;for(let d=0;d<=h;d++){let p=i.x-i.w/2+.2+d*(i.w-.4)/h,y=new z(new $e(.13,.16,.86,8),Gn("#7a4c2b",.8));y.position.set(p,s+.13,u),n.add(y);let m=new z(new ot(.145,8,6),Vn("#d6a240",.36,.58));if(m.scale.y=.55,m.position.set(p,s+.57,u),n.add(m),f!==null){let g=[];for(let T=0;T<=6;T++){let x=T/6;g.push(new P(f+(p-f)*x,s+.44-Math.sin(x*Math.PI)*.22,u))}let b=new z(new Na(new wr(g),8,.032,5,!1),c);n.add(b)}f=p}}else if(i.kind==="metal"){let l=new z(new ut(i.w-.1,.2,i.d-.1),Vn("#d49e3e",.36,.55));l.position.set(i.x,s-.1,i.z),n.add(l);for(let[h,u]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let c=new z(new ot(.14,8,6),Vn("#8a642c",.4,.6));c.position.set(i.x+h*(i.w/2-.35),s,i.z+u*(i.d/2-.35)),n.add(c)}}else{let l=Math.max(1,Math.round(i.w/1.6)),h=Math.max(1,Math.round(i.d/1.6));for(let u=0;u<l;u++)for(let c=0;c<h;c++){let f=new z(new ut(i.w/l-.08,.18,i.d/h-.08),po(t()<.5?"#cbbca8":"#bfae98",.82));f.position.set(i.x-i.w/2+(u+.5)*i.w/l,s-.09+t()*.02,i.z-i.d/2+(c+.5)*i.d/h),n.add(f)}}for(let l=0;l<Math.min(40,i.w*2);l++){let h=t()<.5?-1:1,u=t()<.5,c=u?i.x+(t()-.5)*i.w:i.x+h*(i.w/2+.1),f=u?i.z+h*(i.d/2+.12):i.z+(t()-.5)*i.d,d=new z(new rn(.12,.45,5),xf(t()<.5?"#6cbf55":"#8fd66e",.11));if(d.position.set(c,s+.05,f),d.rotation.z=(t()-.5)*.6,n.add(d),t()<.3){let p=new z(new ot(.09,6,4),xf(["#ff8fb1","#fff27a","#ffffff"][l%3],.09));p.position.set(c+.1,s+.2,f),n.add(p)}}if(r&&i.w>=6&&i.d>=6){let l=i.z-i.d/2-.85,h=c=>!e.some(f=>f!==i&&Math.abs(f.x-c)<f.w/2+.9&&Math.abs(f.z-l)<f.d/2+.9),u=[[i.x-i.w/2+.8,"palm"],[i.x+i.w/2-.8,"lantern"]];for(let[c,f]of u){if(!h(c))continue;let d=new z(new $e(.75,1,s-si+.1,8),en("#8f7464",.9,{flatShading:!0}));d.position.set(c,(s+si)/2-.1,l),n.add(d);let p=new z(new $e(.8,.8,.25,8),ft("#7cc865"));p.position.set(c,s-.1,l),n.add(p);let y=f==="palm"?Tm(t,2.9+t()*1,(t()-.5)*.5):tb(!0);if(y.position.set(c,s,l),n.add(y),f==="palm"){let m=nb();m.position.set(c+.42,s,l+.18),m.rotation.y=t()*2,n.add(m)}}}return an(n)}function Rm(i){let e=new ke;e.position.set(i.x,i.y,i.z);let t=new z(new $e(i.r,i.r,.35,24),Vn("#e4b04e",.34,.6));e.add(t);let n=12;for(let a=0;a<n;a++){let o=new z(new ut(.4,.33,.45),Vn("#c99438",.38,.58)),l=a/n*Math.PI*2;o.position.set(Math.cos(l)*(i.r+.15),0,Math.sin(l)*(i.r+.15)),o.rotation.y=-l,e.add(o)}let s=new z(new $e(.5,.5,.45,12),Gn("#7a4c2b",.72));e.add(s);let r=new z(new $e(.25,.25,Math.max(.2,i.y-si+.5),8),en("#6b5a4a"));return r.position.y=-(i.y-si)/2,e.add(r),an(e)}function Wr(i,e,t,n=1){let s=new ke,r=new z(new ot(.11*n,12,10),new Je({color:"#ffffff"}));r.scale.set(.85,1.15,.6),s.add(r);let a=new z(new ot(.075*n,10,8),new Je({color:"#1d1530"}));a.position.set(0,-.01,.045*n),a.scale.set(.8,1.1,.5),s.add(a);let o=new z(new ot(.025*n,6,4),new Je({color:"#ffffff"}));return o.position.set(.025*n,.04*n,.08*n),s.add(o),s.position.set(i,e,t),s}function Cm(i,e,t,n){let s=new Je({color:n});for(let r of[-1,1]){let a=new z(new Pi(.06,12),s);a.position.set(r*.25,e,t),a.rotation.y=r*.5,i.add(a)}}function Im(){let i=new ke,e=new ke;i.add(e);let t=pn(new z(new ot(.42,20,16),ft("#ffb83a")));t.scale.set(1,1.05,.95),t.position.y=.55,e.add(t);let n=new z(new ot(.3,16,12),ft("#fff0c8"));n.scale.set(1,1,.5),n.position.set(0,.48,.24),e.add(n);let s=pn(new z(new ot(.44,24,18),ft("#ffe7b0")));s.position.y=1.22,e.add(s),s.add(Wr(-.15,.04,.37),Wr(.15,.04,.37)),Cm(s,-.1,.37,"#ff9a7a");let r=new ke;r.position.y=1.62,e.add(r);let a=_n("#ffcf3a",1.6);for(let c=0;c<7;c++){let f=new z(new rn(.075,.32,6),a),d=(c-3)*.33;f.position.set(Math.sin(d)*.3,Math.cos(d)*.1+.08-.1,-.05),f.rotation.z=-d,r.add(f)}let o=pn(new z(new Vt(.33,.08,8,20),ft("#e8442f")));o.rotation.x=Math.PI/2,o.position.y=.86,e.add(o);let l=new z(new ut(.16,.42,.06),ft("#e8442f"));l.position.set(.18,.68,-.34),l.rotation.set(.5,0,-.3),e.add(l);for(let c of[-1,1]){let f=pn(new z(new Ps(.09,.28,4,8),ft("#ffb83a")));f.position.set(c*.44,.6,.05),f.rotation.z=c*.6,e.add(f)}let h=new z(new $e(.035,.035,1.1,6),en("#6b4a2e"));h.position.set(.58,.75,.18),h.rotation.z=-.25,e.add(h);let u=new z(new Ar(.17,1),_n("#fff0a0",2.5));u.position.set(.72,1.32,.18),e.add(u);for(let c of[-1,1]){let f=pn(new z(new ot(.15,10,8),ft("#8a4a24")));f.scale.set(1,.6,1.3),f.position.set(c*.18,.08,.05),e.add(f)}return i.userData={body:e,orb:u,crown:r,head:s,color:"#ffc94a"},an(i)}function Pm(){let i=new ke,e=new ke;i.add(e);let t=[];for(let u=0;u<=12;u++){let c=u/12;t.push(new xe(.5*Math.pow(1-c,.55)*(1+.15*Math.sin(c*3))+.02,c*1.2))}let n=pn(new z(new Da(t,24),ft("#2fb6d6")),.04);n.position.y=.05,e.add(n);let s=new z(new Vt(.5,.06,8,24),ft("#e6fbff"));s.rotation.x=Math.PI/2,s.position.y=.1,e.add(s);let r=pn(new z(new ot(.4,24,18),ft("#d8f6ff")));r.position.y=1.18,e.add(r),r.add(Wr(-.14,.02,.34),Wr(.14,.02,.34)),Cm(r,-.11,.33,"#ff9fb4");let a=pn(new z(new ot(.47,24,16,0,Math.PI*2,0,Math.PI*.62),ft("#1f93c0")),.04);a.position.y=1.2,a.rotation.x=-.35,e.add(a);let o=pn(new z(new Vt(.18,.07,8,16,Math.PI*1.5),ft("#e6fbff")));o.position.set(0,1.72,-.12),o.rotation.set(0,Math.PI/2,.6),e.add(o);for(let u of[-1,1]){let c=pn(new z(new Ps(.085,.26,4,8),ft("#2fb6d6")));c.position.set(u*.42,.62,.08),c.rotation.z=u*.7,e.add(c)}let l=new z(new $e(.08,.2,.26,14),new et({color:"#ffd25a",roughness:.35,metalness:.3,emissive:"#5fe6ff",emissiveIntensity:.4}));l.position.set(-.64,.48,.22),e.add(l);let h=new z(new rn(.1,.22,8),ft("#ff9fb4"));return h.position.set(.2,1.45,.3),h.rotation.z=-.6,e.add(h),i.userData={body:e,bell:l,head:r,color:"#5fe6ff"},an(i)}function Lm(i){let e=new ke,t=new ke;t.rotation.y=Math.PI/2,e.add(t);let n=i.shield==="tide"?"#2fb6d6":"#f0a030",s=pn(new z(new ot(.55,16,10,0,Math.PI*2,0,Math.PI/2),ft(n)));s.scale.y=.8,s.position.y=.35,t.add(s);let r=new z(new $e(.5,.45,.2,16),ft("#e8603a"));r.position.y=.3,t.add(r);let a=new z(new Vt(.16,.04,6,12),en("#e2b04a",.4,{metalness:.3}));a.position.set(0,.85,-.1),t.add(a);for(let o of[-1,1]){let l=pn(new z(new ot(.2,10,8),ft("#ff7a4a")));l.scale.set(1,.7,1.3),l.position.set(o*.6,.35,.35),t.add(l)}t.add(Wr(-.16,.6,.38,1.1),Wr(.16,.6,.38,1.1));for(let o=0;o<6;o++){let l=new z(new $e(.03,.03,.45,4),en("#5a3a3a")),h=o<3?-1:1;l.position.set(h*.45,.15,-.2+o%3*.2),l.rotation.z=h*.9,t.add(l)}return e.scale.setScalar(1.15),e.userData.spinPart=a,an(e)}function Dm(i){let e=new z(new zn(.55,.72,32),new Je({color:i,transparent:!0,opacity:.75,depthWrite:!1}));return e.rotation.x=-Math.PI/2,e}var ob={uniforms:{tDiffuse:{value:null}},vertexShader:`varying vec2 vUv;
void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`uniform sampler2D tDiffuse; varying vec2 vUv;
void main(){ vec4 c = texture2D(tDiffuse,vUv);
  // Subtle filmic contrast & warm-highlight / cool-shadow studio split-grade
  c.rgb = mix(c.rgb, smoothstep(-0.02, 1.02, c.rgb), 0.18);
  float v = smoothstep(1.08, .34, length(vUv-.5)*1.22); c.rgb *= mix(.78,1.,v);
  c.rgb *= vec3(1.02,1.005,.985); gl_FragColor = c; }`};function Nm(i,e,t,{quality:n}={}){i.toneMapping=Os,i.toneMappingExposure=1.08,i.shadowMap.enabled=!0,i.shadowMap.type=Fs;try{let d=new Br(i),p=new Ts;p.add(Em()),e.environment=d.fromScene(p,.04).texture,e.environmentIntensity=.72,d.dispose()}catch(d){}let s=new kc(i);s.addPass(new Hc(e,t));let r=new Vr(new xe(640,360),.36,.5,1.04);s.addPass(r),s.addPass(new Gc),s.addPass(new Gr(ob));let a=n==="low"?0:n==="med"?1:2,o=0,l=!!n,h=0,u=0,c=0,f=()=>{i.shadowMap.enabled=a>=1,e.traverse(d=>{d.material&&d.isMesh&&(d.material.needsUpdate=!0)})};return a<2&&f(),{get level(){return a},pulseBloom(d=.35){o=Math.max(o,d)},setSize(d,p){s.setSize(d,p),r.resolution.set(Math.max(1,d/2),Math.max(1,p/2))},render(d,p){o>0?(o=Math.max(0,o-d*1.8),r.strength=.42+o):r.strength=.42,!l&&a>0&&(c||(c=p),h++,d>1/45&&u++,p-c>3e3&&(h>30&&u/h>.5&&(a--,f()),h=0,u=0,c=p)),a>=2?s.render(d):i.render(e,t)}}}function Um(){let i=new ke,e="#55638a",t="#e2b04a",n=pn(new z(new $e(1.25,1.45,.7,20),ft("#3e4868")),.06);n.position.y=.35,i.add(n);let s=pn(new z(new ot(1.15,24,18),ft(e)),.06);s.scale.set(1,.95,.9),s.position.y=1.35,i.add(s);let r=new z(new Vt(1.08,.12,8,28),ft(t));r.rotation.x=Math.PI/2,r.position.y=1.1,i.add(r);let a=new z(new ot(.62,18,14),ft("#2a2f48"));a.scale.set(1.2,.7,.5),a.position.set(0,1.55,.78),i.add(a);let o=_n("#ff4da6",3);for(let c of[-1,1]){let f=new z(new ot(.14,12,8),o);f.scale.set(1.3,.7,.6),f.position.set(c*.28,1.6,1.02),i.add(f)}for(let c of[-1,1]){let f=pn(new z(new Ps(.28,.8,6,10),ft(e)),.05);f.position.set(c*1.35,1.15,.15),f.rotation.z=c*.5,i.add(f);let d=pn(new z(new ot(.36,12,10),ft(t)),.05);d.position.set(c*1.7,.6,.35),i.add(d);let p=new z(new $e(.05,.05,1.2,6),en("#c9c2b0",.5));p.position.set(c*.75,2.5,-.2),p.rotation.z=-c*.35,i.add(p);let y=new z(new ot(.11,8,6),_n("#a8f6ff",3));y.position.set(c*.97,3.05,-.2),i.add(y)}let l=new z(new Vt(.85,.16,6,14),ft(t));l.position.set(0,1.5,-1.05),i.add(l);let h=new z(new ot(.42,18,14),_n("#ff4da6",3.5));h.position.set(0,2.25,0),i.add(h);let u=ft("#c8cfe6");for(let c=0;c<6;c++){let f=c/6*Math.PI*2,d=new z(new ot(.38+c%2*.12,10,8),u);d.position.set(Math.cos(f)*.75,2.55+c%2*.12,Math.sin(f)*.6),i.add(d)}return i.userData={gear:l,core:h},an(i)}function Fm(i,e=0){let t=_f(Sm("wall")),n=new ke,s=i.xMax-i.xMin+1.2,r=i.yMax+.6,a=r-(e-.1),o=(i.xMin+i.xMax)/2,l=r-a/2,h=i.z-.35,u=Math.max(2,Math.round(a/.7)),c=1.2;for(let f=0;f<u;f++){let d=f%2?c/2:0;for(let p=-s/2-d;p<s/2;p+=c){let y=Math.max(-s/2,p),m=Math.min(s/2,p+c);if(m-y<.2)continue;let g=new z(new ut(m-y-.06,a/u-.06,.45),po(["#b5a593","#a8988a","#c2b3a0"][Math.floor(t()*3)],.85));g.position.set(o+(y+m)/2,l-a/2+(f+.5)*a/u,h),n.add(g)}}for(let f=0;f<5;f++){let d=new z(new ot(.25,6,4),ft("#5cb85a"));d.scale.set(1.4,.6,.6),d.position.set(o+(t()-.5)*s,l+a/2-t()*.6,h+.2),n.add(d)}return an(n)}var Mi=2.6;function Om(i,e){let t=new ke;t.position.set(i.x,e,i.z);let n=i.d>=i.w?"z":"x",s=Math.max(i.w,i.d),r=Math.min(i.w,i.d),a=(u,c,f,d,p=0,y=0,m=0)=>{let g=new z(n==="z"?new ut(u,c,f):new ut(f,c,u),d);return g.position.set(n==="z"?p:m,y,n==="z"?m:p),t.add(g),g},o=(u,c,f=.18)=>{for(let d of[-1,1]){let p=new z(new $e(f,f*1.15,u,8),c);p.position.set(n==="z"?0:d*s/2,u/2,n==="z"?d*s/2:0),t.add(p)}};if(t.userData.kind=i.kind,i.kind==="rail"){let u=Gn("#8a5a33",.74),c=Math.max(2,Math.round(s/1.6));for(let f=0;f<=c;f++){let d=new z(new $e(.1,.12,1.1,6),u),p=-s/2+f*s/c;d.position.set(n==="z"?0:p,.55,n==="z"?p:0),t.add(d)}return a(.12,.12,s,u,0,1.05),a(.1,.1,s,u,0,.6),an(t)}if(i.kind==="gate"){o(Mi-.2,po("#b7aa9a",.82),.28);let u=Vn("#d9a441",.34,.6);for(let d of[-1,1]){let p=new z(new ot(.3,10,8),u);p.position.set(n==="z"?0:d*s/2,Mi-.05,n==="z"?d*s/2:0),t.add(p)}let c=new ke;t.add(c);let f=Math.max(3,Math.round(s/.55));for(let d=1;d<f;d++){let p=new z(new $e(.07,.07,Mi,6),u),y=-s/2+d*s/f;p.position.set(n==="z"?0:y,Mi/2,n==="z"?y:0),c.add(p)}for(let d of[.5,Mi-.3]){let p=new z(n==="z"?new ut(.16,.16,s):new ut(s,.16,.16),u);p.position.y=d,c.add(p)}return t.userData.slide=c,an(t)}if(i.kind==="sunGate"||i.kind==="tideGate"){let u=i.kind==="sunGate"?"#ffc94a":"#5fe6ff";o(Mi,ft(i.kind==="sunGate"?"#f0a030":"#2fb6d6"),.16);let c=a(.06,Mi-.2,s-.3,new et({color:u,emissive:u,emissiveIntensity:.9,transparent:!0,opacity:.38,depthWrite:!1,side:Ft}),0,Mi/2),f=new z(i.kind==="sunGate"?new Mn(.32):new Vt(.26,.08,8,16),_n(u,2.2));return f.position.set(0,Mi+.35,0),t.add(f),t.userData.curtain=c,t.userData.sigil=f,t}if(i.kind==="ice"){let u=new et({color:"#c8f6ff",emissive:"#3ac8ff",emissiveIntensity:.3,transparent:!0,opacity:.85,roughness:.1,flatShading:!0}),c=Math.max(2,Math.round(s/1.1));for(let f=0;f<c;f++){let d=new z(new Ar(.75,0),u),p=-s/2+(f+.5)*s/c;d.scale.set(.7,1.7+f%2*.35,.9),d.position.set(n==="z"?0:p,1.1,n==="z"?p:0),d.rotation.y=f,t.add(d)}return t}o(Mi,en("#4a4060",.8),.2);let l=new et({color:"#2b2340",emissive:"#4a2c9a",emissiveIntensity:.25,transparent:!0,opacity:.8,roughness:1,depthWrite:!1}),h=[];for(let u=0;u<9;u++){let c=new z(new ot(.42+u%3*.1,10,8),l),f=-s/2+.4+u*.37%1*(s-.8);c.position.set(n==="z"?0:f,.4+u%4*.6,n==="z"?f:0),t.add(c),h.push(c)}for(let u of[-.25,.25]){let c=new z(new ot(.08,8,6),_n("#c8a0ff",3));c.position.set(n==="z"?.5:u,1.6,n==="z"?u:.5),t.add(c)}return t.userData.puffs=h,t}function lb(i){let e=new ke,t=i.y+i.h/2,n=new z(new ut(i.w,.9,i.d),Gn("#c48a4b",.7));n.position.set(i.x,t-.45,i.z),e.add(n);for(let r of[t-.14,t-.8]){let a=new z(new ut(i.w+.04,.1,i.d+.04),Gn("#7a4c2b",.78));a.position.set(i.x,r,i.z),e.add(a)}for(let r of[-1,1]){let a=new z(new ut(.12,.85,i.d+.04),Gn("#8a5a33",.75));a.position.set(i.x+r*(i.w/2-.06),t-.45,i.z),e.add(a)}let s=new z(new Vt(.28,.09,8,16),ft("#e0504a"));return s.position.set(i.x,t-.45,i.z+i.d/2+.05),e.add(s),an(e)}function cb(i){let e=new ke,t=new et({color:"#cfc6ff",emissive:"#7a5cff",emissiveIntensity:.25,transparent:!0,opacity:.25,roughness:.6,depthWrite:!1}),n=new z(new ut(i.w,i.h,i.d),t);n.position.set(i.x,i.y,i.z),e.add(n);let s=new z(new zn(.3,.42,6),new Je({color:"#ffd452",transparent:!0,opacity:.4,depthWrite:!1}));return s.rotation.x=-Math.PI/2,s.position.set(i.x,i.y+i.h/2+.02,i.z),e.add(s),e.userData={mat:t,rune:s,slab:n},e}function Bm(i,e){let t=new ke;t.position.set(i.x,e,i.z);let n=new z(new $e(.55,.65,.3,12),po("#b7aa9a",.82));n.position.y=.15,t.add(n);let s=new z(new $e(.35,.35,1.1,12),Vn("#d9a441",.34,.6));s.position.y=.85,t.add(s);let r=new z(new Vt(.36,.06,6,14),en("#e0504a",.5));r.position.set(0,1.55,0),r.rotation.x=Math.PI/2,t.add(r);let a=new z(new $e(.08,.1,.7,8),Vn("#c99438",.36,.58));a.position.set(.45,1.05,0),a.rotation.z=Math.PI/2,t.add(a);let o=new z(new ot(.16,12,8),_n("#5fe6ff",1));return o.position.y=1.55,t.add(o),t.userData={wheel:r,gem:o},an(t)}function zm(i,e){let t=new ke;t.position.set(i.x,e,i.z);let n=Gn("#7a4c2b",.76);for(let o of[-1,1]){let l=new z(new $e(.08,.1,1.9,6),n);l.position.set(o*.55,.95,0),t.add(l)}let s=new z(new ut(1.3,.12,.14),n);s.position.y=1.9,t.add(s);let r=new ke;r.position.y=1.85,t.add(r);let a=new z(new $e(.18,.42,.6,16,1,!0),new et({color:"#e2b04a",roughness:.28,metalness:.55,emissive:"#ffb000",emissiveIntensity:0,side:Ft}));return a.position.y=-.32,r.add(a),t.userData={pivot:r,bell:a},an(t)}var Mf=i=>i===0?Math.PI/4:-Math.PI/4;function km(i,e,t){let n=new ke;n.position.set(i.x,t,i.z);let s=new z(new $e(.55,.65,.3,14),Vn("#d9a441",.34,.6));s.position.y=.15,n.add(s);let r=new ke;r.position.y=.3,n.add(r);let a=new z(new ut(1.3,1.7,.14),Gn("#7a4c2b",.75));a.position.y=e-t-.3,r.add(a);let o=new z(new ut(1.1,1.5,.16),new et({color:"#e8f8ff",roughness:.04,metalness:.85,emissive:"#9fdcff",emissiveIntensity:.22}));return o.position.copy(a.position),r.add(o),r.rotation.y=Mf(i.o),n.userData={turn:r},an(n)}function bf(i,e,t,n){let s=new ke;s.position.set(i.x,t,i.z);let r=new z(new $e(.4,.55,e-t-.4,10),po(n?"#6a6080":"#b7aa9a",.82));r.position.y=(e-t-.4)/2,s.add(r);let a=new z(new Mn(.45,0),new et({color:n?"#c8a0ff":"#fff3b0",emissive:n?"#8a3cff":"#ffb000",emissiveIntensity:.6,roughness:.15,metalness:.1}));return a.scale.y=1.4,a.position.y=e-t,s.add(a),s.userData={gem:a},an(s)}function Hm(i,e){let t=new ke;t.position.set(i.padX,e+.04,i.padZ);let n=new z(new $e(.85,.95,.12,24),Vn("#d9a441",.32,.6));t.add(n);let s=new z(new zn(.35,.6,24),new Je({color:"#ffd452",transparent:!0,opacity:.85}));s.rotation.x=-Math.PI/2,s.position.y=.07,t.add(s);for(let r=0;r<8;r++){let a=new z(new rn(.08,.3,4),ft("#ffcf3a")),o=r/8*Math.PI*2;a.position.set(Math.cos(o)*.75,.1,Math.sin(o)*.75),a.rotation.set(Math.PI/2,0,-o+Math.PI/2),t.add(a)}return t}function Gm(){let i=new ke,e=new z(new zn(.85,1,40),new Je({color:"#ff4da6",transparent:!0,opacity:.85,depthWrite:!1,side:Ft}));e.rotation.x=-Math.PI/2,i.add(e);let t=new z(new Pi(1,40),new Je({color:"#ff4da6",transparent:!0,opacity:.25,depthWrite:!1}));t.rotation.x=-Math.PI/2,t.position.y=.01,i.add(t);let n=new z(new rn(.3,.6,4),_n("#ff4da6",2));return n.rotation.x=Math.PI,n.position.y=3.2,i.add(n),i.userData={ring:e,fill:t,arrow:n},i.visible=!1,i}var pt=i=>document.getElementById(i),sh=new URLSearchParams(location.search),Qr=sh.get("mode")==="tv";document.body.className=Qr?"tv":"solo";var s0="coastal",Vm=Number(sh.get("ch")),Jc=[1,2,3].includes(Vm)?Vm:1,Wm=(window.__COOP_REF__||"").trim(),r0=/^[0-9a-f]{7,40}$/.test(Wm)?`?ref=${Wm}`:"",hb=i=>`/game-assets/public/coop-assets/${i}${r0}`,ub=i=>`/game-assets/public/coop-audio/${i}.mp3${r0}`,At=ym({voiceUrl:ub}),vo=-1;function Bf(){if(At.unlock()){let i=pt("sound");i&&(i.textContent="\u{1F50A}",i.setAttribute("aria-pressed","true")),At.preloadChapter((ce==null?void 0:ce.chapter)||1),ce!=null&&ce.voiceId&&vo!==ce.event&&(vo=ce.event,At.speak(ce.voiceId,ce.speaker))}}window.CPCoopSound=Bf;pt("sound")&&(pt("sound").onclick=()=>{At.isEnabled()?(At.setEnabled(!1),pt("sound").textContent="\u{1F507}",pt("sound").setAttribute("aria-pressed","false")):Bf()});var tn=new Ts,ri=new Yt(40,16/9,.3,400),Kr=new Ic({antialias:!0,powerPreference:"high-performance"});pt("world").appendChild(Kr.domElement);var Jr=wm(tn),Xn=Nm(Kr,tn,ri,{quality:sh.get("quality")||""}),vt={stone:new et({color:"#b7aa9a",roughness:.85}),ruler:new et({color:"#f2c144",roughness:.38}),metal:new et({color:"#8a9ab0",roughness:.5,metalness:.3}),brass:new et({color:"#e6b842",roughness:.4,metalness:.3}),brassOn:new et({color:"#6effb0",emissive:"#22aa66",emissiveIntensity:.9}),spring:new et({color:"#5ce8ff",emissive:"#1e90b8",emissiveIntensity:.65,roughness:.25}),glass:new et({color:"#c8f6ff",emissive:"#3ac8ff",emissiveIntensity:.35,transparent:!0,opacity:.82,roughness:.1,flatShading:!0}),fuse:new et({color:"#ffd94a",emissive:"#ff9d00",emissiveIntensity:1.2}),crystalOff:new et({color:"#ffd452",emissive:"#e69500",emissiveIntensity:.9,roughness:.2}),crystalOn:new et({color:"#fff3b0",emissive:"#ffc23a",emissiveIntensity:3.2,roughness:.2}),mote:new et({color:"#fff08a",emissive:"#ffbb22",emissiveIntensity:2.2,roughness:.15}),peg:new et({color:"#46586e",roughness:.75}),socket:new Je({color:"#ffd452",transparent:!0,opacity:.88}),goalLock:new et({color:"#b39a7a",roughness:.6}),goalOpen:new et({color:"#b8fff0",emissive:"#2fe0b0",emissiveIntensity:3}),latch:new et({color:"#e08e36",emissive:"#7a4200",emissiveIntensity:.32,roughness:.4}),latchPin:new et({color:"#68e8ff",emissive:"#1a9ab8",emissiveIntensity:.95}),latchDone:new et({color:"#52e088",emissive:"#18964c",emissiveIntensity:.9}),suction:new Je({color:"#5ce8ff",transparent:!0,opacity:.24,side:Ft,depthWrite:!1}),shadow:new Je({color:"#060c14",transparent:!0,opacity:.36,depthWrite:!1})},fb=new Pi(.48,16);function Lf(i=1){let e=new z(fb,vt.shadow);return e.rotation.x=-Math.PI/2,e.scale.setScalar(i),tn.add(e),e}var db=[Lf(1),Lf(1)],Df=Lf(3.1);Df.visible=!1;var pb=new Nc,Xs=[new ke,new ke],ea=[new ke,new ke],zf=[Im(),Pm()];zf.forEach((i,e)=>{i.scale.setScalar(1.3),ea[e].add(i)});var Sf=zf.map(i=>{let e=Dm(i.userData.color);return tn.add(e),e});Xs[0].add(ea[0]);Xs[1].add(ea[1]);tn.add(Xs[0],Xs[1]);var Xc=[0,1].map(i=>{let e=new z(new ot(1.15,32,20),new wt({transparent:!0,depthWrite:!1,blending:Pn,uniforms:{uA:{value:1}},vertexShader:"varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }",fragmentShader:"uniform float uA; varying vec3 vN; varying vec3 vV; void main(){ float f = pow(1.0 - abs(dot(vN, vV)), 2.2); vec3 c = mix(vec3(0.35,0.9,1.0), vec3(1.0,0.85,1.0), smoothstep(0.6,1.0,f)); gl_FragColor = vec4(c * (0.08 + f * 1.4) * uA, 1.0); }"}));return e.position.y=.95,e.visible=!1,Xs[i].add(e),e}),qc=[0,1].map(i=>{let e=new ke;e.position.y=2.55;for(let t=0;t<3;t++){let n=new z(new Mn(.24,0),new Je({color:new Ce("#ffe875").multiplyScalar(2.2),toneMapped:!1}));n.scale.set(1,1,.45);let s=t/3*Math.PI*2;n.position.set(Math.cos(s)*.62,0,Math.sin(s)*.62),e.add(n)}return e.visible=!1,Xs[i].add(e),e}),mb=(()=>{let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,214,120,0.75)"),t.addColorStop(.6,"rgba(255,170,60,0.35)"),t.addColorStop(.93,"rgba(255,150,40,0.18)"),t.addColorStop(1,"rgba(255,150,40,0)"),e.fillStyle=t,e.fillRect(0,0,128,128);let n=new Qi(i);return n.colorSpace=Pt,n})(),Vs=new z(new Pi(1,48),new Je({map:mb,transparent:!0,opacity:.8,blending:Pn,depthWrite:!1}));Vs.rotation.x=-Math.PI/2;Vs.visible=!1;tn.add(Vs);var kf=new z(new zn(.975,1,64),new Je({color:"#ffc860",transparent:!0,opacity:.35,blending:Pn,depthWrite:!1}));kf.rotation.x=-Math.PI/2;Vs.add(kf);kf.position.z=.001;var $c=Gm();tn.add($c);var Ws=new ke,th=new ke,nh=Um();nh.scale.setScalar(.95);th.add(nh);Ws.add(th);var Mo=new z(new rn(2.2,7.2,16,1,!0),vt.suction);Mo.rotation.x=-Math.PI/2;Mo.position.set(0,.9,5.2);Ws.add(Mo);Ws.visible=!1;tn.add(Ws);var Nf=[0,1].map(()=>{let i=new ke;return i.add(new z(new Mn(.34),vt.crystalOff)),i.visible=!1,tn.add(i),i}),gb=new $e(.09,.14,1,8),xb=new $e(.3,.36,1,12,1,!0),Xm=Array.from({length:8},()=>{let i=new z(gb,new Je({color:new Ce("#fff6c8").multiplyScalar(3),transparent:!0,opacity:.95,toneMapped:!1})),e=new z(xb,new Je({color:"#ffb02e",transparent:!0,opacity:.4,blending:Pn,depthWrite:!1}));return i.add(e),i.visible=!1,tn.add(i),i}),hs=new z(new $e(.045,.045,1,6),new Je({color:"#68ffcf",transparent:!0,opacity:.55}));hs.visible=!1;tn.add(hs);var yb=new Vt(1,.09,8,24),qm=Array.from({length:4},()=>{let i=new z(yb,new Je({color:new Ce("#9ff4ff").multiplyScalar(2),transparent:!0,opacity:.85,toneMapped:!1}));return i.rotation.x=Math.PI/2,i.visible=!1,tn.add(i),i}),_b=new ot(.24,8,6),Ym=Array.from({length:12},()=>{let i=new z(_b,new Je({color:"#ffe875",transparent:!0,opacity:.65}));return i.visible=!1,tn.add(i),i}),vb=new zn(.78,1,20),Mb=new $e(.18,.28,11,8),Zm=Array.from({length:4},()=>{let i=new ke,e=new z(vb,new Je({color:"#ff4da6",transparent:!0,opacity:.78,side:Ft}));e.rotation.x=-Math.PI/2,e.position.y=.08;let t=new z(Mb,new Je({color:"#a8f6ff",transparent:!0,opacity:.92}));return t.position.y=5.5,t.visible=!1,i.add(e,t),i.userData={ring:e,bolt:t,wasStruck:!1},i.visible=!1,tn.add(i),i}),bb=new Mn(.09,0),ih=7,Sb=Array.from({length:ih},(i,e)=>{let t=e/ih*Math.PI*2;return new P(Math.cos(t),.6+e%3*.35,Math.sin(t)).normalize()}),Km=Array.from({length:12},()=>{let i=new ke,e=new Je({color:"#ffd36b",toneMapped:!1});for(let t=0;t<ih;t++)i.add(new z(bb,e));return i.userData.mat=e,i.visible=!1,tn.add(i),i}),Eb=new Ce,Tb=new ot(.16,8,6),wb=new Je({color:"#f6e6d0",transparent:!0,opacity:.7,depthWrite:!1}),Uf=Array.from({length:12},()=>{let i=new z(Tb,wb.clone());return i.visible=!1,i.userData={life:0,vx:0,vz:0},tn.add(i),i}),Ef=0;function Ab(i,e,t){for(let n=0;n<6;n++){let s=Uf[Ef];Ef=(Ef+1)%Uf.length;let r=n/6*Math.PI*2;s.position.set(i,e+.1,t),s.userData.life=1,s.userData.vx=Math.cos(r)*1.6,s.userData.vz=Math.sin(r)*1.6,s.visible=!0}}var zi=0,Rb=new Vt(.45,.06,8,16),Jm=Array.from({length:4},()=>{let i=new z(Rb,new Je({color:"#2cc4d6"}));return i.rotation.x=Math.PI/2,i.visible=!1,tn.add(i),i}),Cb={sun:"#ffd452",wave:"#5ce8ff",go:"#8affd8"},a0={};for(let i of["sun","wave","go"]){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d"),n=Cb[i];if(t.translate(64,64),t.fillStyle="rgba(26,22,48,0.72)",t.beginPath(),t.arc(0,0,58,0,Math.PI*2),t.fill(),t.lineWidth=6,t.strokeStyle=n,t.stroke(),t.fillStyle=n,t.strokeStyle=n,t.lineCap="round",i==="sun"){t.beginPath(),t.arc(0,0,17,0,Math.PI*2),t.fill(),t.lineWidth=7;for(let r=0;r<8;r++){let a=r*Math.PI/4;t.beginPath(),t.moveTo(Math.cos(a)*27,Math.sin(a)*27),t.lineTo(Math.cos(a)*40,Math.sin(a)*40),t.stroke()}}else if(i==="wave"){t.beginPath(),t.moveTo(-13,8),t.quadraticCurveTo(-13,-16,0,-16),t.quadraticCurveTo(13,-16,13,8),t.lineTo(17,12),t.lineTo(-17,12),t.closePath(),t.fill(),t.beginPath(),t.arc(0,15,4,0,Math.PI*2),t.fill(),t.lineWidth=5;for(let r of[26,37])for(let a of[-1,1])t.beginPath(),t.arc(0,0,r,a<0?Math.PI*.75:-Math.PI*.25,a<0?Math.PI*1.25:Math.PI*.25),t.stroke()}else{t.lineWidth=9,t.lineJoin="round";for(let r of[-16,6])t.beginPath(),t.moveTo(-18,r),t.lineTo(0,r+16),t.lineTo(18,r),t.stroke()}let s=new Qi(e);s.colorSpace=Pt,a0[i]=s}function jc(i,e=.8){let t=new Ea(new _r({map:a0[i],transparent:!0,depthWrite:!1,toneMapped:!1}));return t.scale.setScalar(e),t.renderOrder=5,t}var Ib={BEAM:["sun"],TOUCH:["sun"],WAVE:["wave"],GO:["go"],HOLD:["sun","wave"],SAVE:["sun","wave"]},Qc={sun:jc("sun",1.1),wave:jc("wave",1.1),go:jc("go",1.1)},$r=new ke,o0=new Je({color:"#ffd452",transparent:!0,opacity:.92}),bo=new z(new rn(.32,.65,6),o0);bo.rotation.x=Math.PI;bo.position.y=1.6;var l0=new Je({color:"#ffd452",transparent:!0,opacity:.58,side:Ft}),rh=new z(new zn(.55,.78,20),l0);rh.rotation.x=-Math.PI/2;rh.position.y=-.35;$r.add(bo,rh,Qc.sun,Qc.wave,Qc.go);$r.visible=!1;tn.add($r);function ah(i,e){pb.load(hb(i),t=>e(t.scene,t),void 0,()=>{})}ah("prism-prop.glb",i=>{for(let e of Nf)e.clear(),e.add(i.clone())});var c0=[null,null];function Tf(i,e,t=.12){if(!i||!i.actions[e])return null;let n=i.actions[e];if(i.cur!==e){let s=i.actions[i.cur];s&&s.fadeOut(t),n.reset().fadeIn(t).play(),i.cur=e}return n}function h0(i,e){ah(e,(t,n)=>{Wc(t),t.scale.setScalar(1.18),ea[i].clear(),ea[i].add(t);let s=new Us(t),r={};for(let a of n.animations||[])r[a.name]=s.clipAction(a);r.Idle&&r.Idle.play(),c0[i]={root:t,mixer:s,actions:r,cur:"Idle",orbMat:t.userData.orbMat}})}h0(0,"lumen-rigged.glb");h0(1,"tide-rigged.glb");var yo=null;function u0(i,e){if(!yo||!i||!e)return;let t=Dc(yo.scene);Wc(t,{shellColor:e.shield==="tide"?"#2fb6d6":"#f0a030"}),t.scale.setScalar(1.12);let n=i.userData.stunRing;for(;i.children.length;)i.remove(i.children[0]);i.add(t),n&&i.add(n);let s=new Us(t),r={};for(let o of yo.animations||[])r[o.name]=s.clipAction(o);let a=e.state==="stunned"?"Stun":"Run";r[a]&&r[a].play(),i.userData.rig={mixer:s,actions:r,cur:a},i.userData.spinPart=null}ah("crab-rigged.glb",(i,e)=>{var n;yo={scene:i,animations:e.animations||[]};let t=((n=ce==null?void 0:ce.level)==null?void 0:n.enemies)||[];for(let s=0;s<Oe.enemies.length;s++)t[s]&&u0(Oe.enemies[s],t[s])});var Zr=null;ah("tempest-rigged.glb",(i,e)=>{Wc(i),i.scale.setScalar(.98),th.clear(),th.add(i);let t=new Us(i),n={};for(let s of e.animations||[])n[s.name]=t.clipAction(s);n.Sweep&&n.Sweep.play(),Zr={mixer:t,actions:n,cur:"Sweep",coreMat:i.userData.coreMat}});var St=new ke;tn.add(St);var f0=-1,d0="",Oe={platforms:new Map,crystals:new Map,plates:new Map,seesaws:new Map,switches:new Map,latches:new Map,crates:new Map,gears:[],motes:[],enemies:[],sockets:[],goal:null,walls:[],pumps:[],bells:[],mirrors:[],lock:null,storm:null,glyphs:[]};function Pb(i,e,t){var a;f0=e,d0=t,(a=Jr.setChapter)==null||a.call(Jr,e),Jr.setIsles(i.platforms),St.traverse(o=>{o.isMesh&&o.geometry&&o.geometry.dispose()}),St.clear();for(let o of[Oe.platforms,Oe.crystals,Oe.plates,Oe.seesaws,Oe.switches,Oe.latches,Oe.crates])o.clear();Oe.gears.length=0,Oe.motes.length=0,Oe.enemies.length=0,Oe.sockets.length=0,Oe.walls.length=0,Oe.pumps.length=0,Oe.bells.length=0,Oe.mirrors.length=0,Oe.lock=Oe.storm=null,Oe.glyphs.length=0;for(let o of i.platforms){let l=Am(o,i.platforms);St.add(l),Oe.platforms.set(o.id,l)}for(let o of i.gears||[]){let l=Rm(o);St.add(l),Oe.gears.push(l)}for(let o of i.motes||[]){let l=new z(new Mn(.28,0),vt.mote);l.position.set(o.x,o.y,o.z),St.add(l),Oe.motes.push(l)}for(let o of i.enemies||[]){let l=Lm(o);l.position.set(o.x,o.y,o.z);let h=new z(new Vt(.38,.045,6,14),new Je({color:"#ffe875"}));h.rotation.x=Math.PI/2,h.position.y=1.25,h.visible=!1,l.add(h),l.userData.stunRing=h,yo&&u0(l,o),St.add(l),Oe.enemies.push(l)}for(let o of i.crystals||[]){let l=new ke;l.position.set(o.x,o.y,o.z);let h=xo(i,o.x,o.y,o.z)-.03,u=Math.max(.3,o.y-.5-h),c=new z(new $e(.45,.6,u,10),vt.stone);c.position.y=h+u/2-o.y;let f=new z(new Vt(.5,.06,6,20),vt.brass);f.rotation.x=Math.PI/2,f.position.y=h+u-o.y,l.add(f);let d=new z(new Mn(.54),vt.crystalOff);l.add(c,d),l.userData.gem=d,St.add(l),Oe.crystals.set(o.id,l)}for(let o of i.seesaws||[]){let l=new ke;l.position.set(o.x,o.y,o.z);let h=new z(new rn(.45,.5,4),vt.metal);h.position.y=-.1,l.add(h);let u=new z(new ut(o.w,.18,1.45),vt.ruler);l.add(u),St.add(l),Oe.seesaws.set(o.id,u)}for(let o of i.switches||[]){let l=new z(new $e(.55,.65,.35,14),vt.brass);l.position.set(o.x,o.y,o.z),St.add(l),Oe.switches.set(o.id,l)}for(let o of i.latches||[]){let l=new z(new ut(.68,1.5,1.3),vt.latch);l.position.set(o.x,o.y,o.z),St.add(l),Oe.latches.set(o.id,l);let h=xo(i,o.x,o.y,o.z)-.03,u=o.y+1.3-h;for(let c of[-1,1]){let f=new z(new ut(.5,u,.5),vt.stone);f.position.set(o.x,h+u/2,o.z+c*1),St.add(f);let d=new z(new ot(.3,10,8),vt.brass);d.position.set(o.x,h+u+.15,o.z+c*1),St.add(d)}}for(let o of i.springs||[]){let l=new z(new $e(o.r*.85,o.r*.95,.3,14),vt.spring);l.position.set(o.x,o.y,o.z),St.add(l)}for(let o of i.crates||[]){let l=new ke;if(l.position.set(o.x,o.y,o.z),o.id==="saltTut")for(let h of[-2.4,-.8,.8,2.4]){let u=new z(new $e(.58,.72,2.1,7),vt.glass);u.position.set(0,.25,h);let c=new z(new Mn(.32),vt.fuse);c.position.set(0,.25,h),l.add(u,c)}else{let h=new z(new $e(.75,.85,1.35,8),vt.glass),u=new z(new Mn(.36),vt.fuse);l.add(h,u)}St.add(l),Oe.crates.set(o.id,l)}if(i.pegWall){let o=i.pegWall,l=o.xMax-o.xMin+1.2,h=o.yMax-o.yMin+1.2;St.add(Fm(o,xo(i,(o.xMin+o.xMax)/2,o.yMin,o.z+.5)-.03))}for(let o of i.pegSockets||[]){let l=new z(new Vt(.46,.07,8,18),vt.socket);l.position.set(o.x,o.y,o.z+.12),St.add(l),Oe.sockets.push(l)}let n=(o,l,h)=>xo(i,o,l,h)-.03;for(let o of i.walls||[]){let l=Om(o,n(o.x,o.y+.3,o.z));St.add(l),Oe.walls.push(l)}if(i.pool){let o=i.pool,l=new et({color:"#7a4c2b",roughness:.9}),h=Math.round(o.w/1.75);for(let u of[-1,1])for(let c=0;c<=h;c++){let f=new z(new $e(.16,.2,1.6,7),l);f.position.set(o.x-o.w/2+c*o.w/h,-.5,o.z+u*(o.d/2+.15)),f.castShadow=!0,St.add(f)}for(let u of[-1,1]){let c=new z(new $e(.04,.04,o.w,5),new et({color:"#e8d3a0"}));c.rotation.z=Math.PI/2,c.position.set(o.x,.15,o.z+u*(o.d/2+.15)),St.add(c)}}for(let o of i.pumps||[]){let l=Bm(o,n(o.x,o.y+.3,o.z));St.add(l),Oe.pumps.push(l)}for(let o of i.bells||[]){let l=-2.5;for(let u of i.platforms){let c=u.y+u.h/2;c<=o.y+.35&&Math.abs(o.x-u.x)<=u.w/2&&Math.abs(o.z-u.z)<=u.d/2&&c>l&&(l=c)}let h=zm(o,l);h.userData.pivot.position.y=Math.max(1.85,o.y-l+.3),St.add(h),Oe.bells.push(h)}let s=i.mirrorRig;if(s){let o=n(s.padX,s.y,s.padZ);St.add(Hm(s,o));for(let l of s.mirrors){let h=km(l,s.y,n(l.x,s.y,l.z));St.add(h),Oe.mirrors.push(h)}Oe.lock=bf(s.lock,s.y,n(s.lock.x,s.y,s.lock.z),!1),St.add(Oe.lock),Oe.storm=bf(s.storm,s.y,n(s.storm.x,s.y,s.storm.z),!0),St.add(Oe.storm)}let r=(o,l,h,u,c)=>{let f=jc(o,.62);f.position.set(l,h,u),f.userData.y0=h,f.userData.done=c,St.add(f),Oe.glyphs.push(f)};if((i.walls||[]).forEach((o,l)=>{o.breakBy&&r(o.breakBy==="patch"?"wave":"sun",o.x,n(o.x,o.y+.3,o.z)+3,o.z,h=>h.walls[l].open)}),(i.pumps||[]).forEach(o=>r("wave",o.x,n(o.x,o.y+.3,o.z)+2.4,o.z,null)),(i.bells||[]).forEach((o,l)=>r("wave",o.x,o.y+1,o.z,h=>h.bells[l].rung)),s&&(s.mirrors.forEach(o=>r("wave",o.x,s.y+1.3,o.z,l=>l.mirrorRig.lock.lit)),r("sun",s.padX,n(s.padX,s.y,s.padZ)+1.6,s.padZ,o=>o.mirrorRig.lock.lit)),(i.crystals||[]).forEach((o,l)=>r("sun",o.x,o.y+1.3,o.z,h=>h.crystals[l].charged)),(i.crates||[]).forEach((o,l)=>r("wave",o.x,o.y+1.6,o.z,h=>h.crates[l].broken)),i.goal){let o=new z(new Vt(1.25,.16,10,22),vt.goalLock);o.position.set(i.goal.x,i.goal.y+1.25,i.goal.z),St.add(o),Oe.goal=o}}function Lb(i,e){if(!e)return i;if(e.compact){if(!(i!=null&&i.level)||i.chapter!==e.chapter)return i}else return e;if(i.variant=e.variant||i.variant||"coastal",i.synergy=!!e.synergy,i.phase=e.phase,i.paused=e.paused,i.event=e.event,i.call=e.call,i.story=e.story,i.speaker=e.speaker,i.voiceId=e.voiceId,i.objective=e.objective,i.nails=e.nails,i.beams=e.beams,i.waves=e.waves,i.trails=e.trails,i.pings=e.pings,i.sparks=e.sparks,e.fx&&(i.fx=e.fx),e.players&&i.players)for(let p=0;p<e.players.length;p++)i.players[p]&&Object.assign(i.players[p],e.players[p]);let t=new Set(e.activePlats||[]);for(let p of i.level.platforms)p.active=t.has(p.id);let n=i.level.crystals||[];if(e.crystals)for(let p=0;p<n.length;p++)n[p].charged=!!e.crystals[p];let s=i.level.seesaws||[];if(e.seesaws)for(let p=0;p<s.length;p++)s[p].tilt=e.seesaws[p];let r=i.level.switches||[];if(e.switches)for(let p=0;p<r.length;p++)r[p].triggered=!!e.switches[p];let a=i.level.latches||[];if(e.latches)for(let p=0;p<a.length;p++){let y=e.latches[p];y&&(a[p].pinned=!!y[0],a[p].locked=!!y[1],a[p].phase=y[2])}let o=i.level.crates||[];if(e.crates)for(let p=0;p<o.length;p++)o[p].broken=!!e.crates[p];let l=i.level.gears||[];if(e.gears)for(let p=0;p<l.length;p++)l[p].angle=e.gears[p];let h=i.level.motes||[];if(e.motes)for(let p=0;p<h.length;p++)h[p].taken=!!e.motes[p];let u=i.level.enemies||[];if(e.enemies)for(let p=0;p<u.length;p++){let y=e.enemies[p];y&&(u[p].x=y[0],u[p].y=y[1],u[p].z=y[2],u[p].facing=y[3],u[p].state=y[4])}let c=i.level.walls||[];if(e.walls)for(let p=0;p<c.length;p++)c[p].open=!!e.walls[p];e.liftTimer!=null&&(i.level.liftTimer=e.liftTimer);let f=i.level.mirrorRig;if(f&&e.mirrors)for(let p=0;p<f.mirrors.length;p++)f.mirrors[p].o=e.mirrors[p];f&&e.mirrorLock&&(f.lock.lit=!!e.mirrorLock[0],f.storm.tripped=!!e.mirrorLock[1]);let d=i.level.bells||[];if(e.bells)for(let p=0;p<d.length;p++)d[p].rung=!!e.bells[p];return i.level.goal&&(i.level.goal.unlocked=!!e.goalOpen),e.boss&&i.level.boss&&Object.assign(i.level.boss,e.boss),i}var jr=0,p0=Qr,wn=ff([{id:"solo-lumen",name:"Lumen"}],Jc,s0),ce=Bc(wn),Ff=-1;function Db(){fm(wn,"coastal"),ce.variant="coastal"}var Nb=()=>{};function m0(){jr=1-jr;for(let i=0;i<2;i++)wn.players[i].bot=i!==jr,wn.players[i].input=Bi(),wn.players[i].lastInput=-100;eh==null||eh.reset(!0)}var eh=Qr?null:xm(i=>{if(i.t==="coop:quit"){location.href="/";return}if(i.t==="coop:variant")return;let e=wn.players[jr];e&&dm(wn,e.id,i)},{onSwap:m0,onVariant:Nb}),Of=!1;if(Qr)window.addEventListener("message",i=>{var e;i.source!==parent||i.origin!==location.origin||((e=i.data)==null?void 0:e.t)==="coop:state"&&i.data.g&&(ce=Lb(ce,i.data.g))}),parent.postMessage({t:"coop:ready"},location.origin);else{for(let e of document.querySelectorAll("[data-ch]"))e.classList.toggle("on",Number(e.dataset.ch)===Jc),e.onclick=()=>{Jc=Number(e.dataset.ch);for(let t of document.querySelectorAll("[data-ch]"))t.classList.toggle("on",t===e)};Db();let i=()=>{wn=ff([{id:"solo-lumen",name:"Lumen"}],Jc,s0),jr=0,wn.players[0].bot=!1,wn.players[1].bot=!0,ce=Bc(wn),vo=-1,Ff=-1,Bf(),p0=!0,Of=!1,pt("help").style.display="none"};pt("begin").textContent="Start Adventure",pt("begin").onclick=i,(window.__COOP_AUTOSTART__||sh.get("autostart")==="1")&&(window.__COOP_AUTOSTART__=!1,i()),pt("swap").onclick=m0,pt("exit").onclick=()=>{location.href="/"}}function g0(){let i=pt("world").clientWidth,e=pt("world").clientHeight;!i||!e||(Kr.setPixelRatio(Math.min(window.devicePixelRatio||1,1.25)),Kr.setSize(i,e,!1),Xn.setSize(i*Kr.getPixelRatio(),e*Kr.getPixelRatio()),ri.aspect=i/e,ri.updateProjectionMatrix())}new ResizeObserver(g0).observe(pt("world"));g0();var $m=performance.now(),wf=0,jm=[!1,!1],Qm=[!0,!0],mo=[0,0],lt=[new P(-11.5,.6,-1.3),new P(-11.5,.6,1.3)],Af=[0,0],Rf=0,e0=new P(-8,6,12),go=new P(-9,1.5,0),Yc=new P,Tn=new P,Xr=new P,qr=new P,Yr=new P,t0=new P(0,1,0);function n0(i,e,t){let n=(e-i+Math.PI)%(Math.PI*2)-Math.PI;return n<-Math.PI&&(n+=Math.PI*2),i+n*t}var Ub={lumen:"LUMEN",tide:"TIDE",boss:"TEMPEST-9"},Fb={lumen:"#ffd452",tide:"#5ce8ff",both:"#68ffcf"},mn={chapter:"",call:"",story:"",speaker:"",objLabel:"",objWho:"",variant:""},Wn={beam:0,wave:0,spring:0,dash:0,mote:0,ko:0},Zc=[.06,.19],_o=0,i0=-9999,gn={x:0,y:0,z:0,ttl:0,max:1.35},on={plats:new Map,walls:[],lockLit:!1,goalOpen:!1,seeded:!1};function Ob(i){var e,t,n;if(on.plats.clear(),on.walls.length=0,!i){on.seeded=!1;return}for(let s of i.platforms||[])on.plats.set(s.id,s.active!==!1);for(let s of i.walls||[])on.walls.push(!!s.open);on.lockLit=!!((t=(e=i.mirrorRig)==null?void 0:e.lock)!=null&&t.lit),on.goalOpen=!!((n=i.goal)!=null&&n.unlocked),on.seeded=!0,gn.ttl=0}function Kc(i,e,t,n,s=1.35){n-i0<1800||(i0=n,gn.x=i,gn.y=e,gn.z=t,gn.ttl=s,gn.max=s)}function Cf(i=.22,e=.38,t=.046){var n,s;zi=Math.max(zi,i),_o=Math.max(_o,t),(n=Xn.pulseBloom)==null||n.call(Xn,e);try{(s=navigator.vibrate)==null||s.call(navigator,20)}catch(r){}}var If=i=>Zt((i-go.x)/10.5,-.75,.75),Pf={y:-2.47,surface:"wood"};function x0(i,e,t,n){let s=-2.5,r="wood";if(i!=null&&i.platforms)for(let a of i.platforms){if(a.active===!1)continue;let o=a.y+a.h/2;o<=t+.35&&Math.abs(e-a.x)<=a.w/2+.35&&Math.abs(n-a.z)<=a.d/2+.35&&o>s&&(s=o,r=a.dark?"light":a.kind||"wood")}for(let a of(i==null?void 0:i.gears)||[]){let o=a.y+.22;o<=t+.35&&Math.hypot(e-a.x,n-a.z)<=a.r+.25&&o>s&&(s=o,r="gear")}return Pf.y=s+.03,Pf.surface=r,Pf}function xo(i,e,t,n){return x0(i,e,t,n).y}function y0(i){var A,_,w,I,L,N,Y,j,G,$,Z,se,ue;let e=Math.min(.1,(i-$m)/1e3);$m=i;let t=_o>0;t&&(_o=Math.max(0,_o-e));let n=t?0:e;if(!Qr&&p0&&!t){wf+=e;let D=0;for(;wf>=1/60&&D++<6;)gm(wn,1/60),wf-=1/60;ce=Bc(wn);let H=wn.players[jr];if(eh.update(ce,{id:H.id,isHost:!1}),ce.phase==="victory"&&!Of){Of=!0;let U=pt("help");if(U){U.querySelector("strong").textContent="Starlight Beacon Restored!";let ne=ce.players.reduce((ye,De)=>{var X;return ye+(((X=De.stats)==null?void 0:X.combos)||0)},0);U.querySelector("span").innerHTML=`You calmed <b>Tempest-9</b> in <b>${Math.round(ce.time||0)}s</b> with <b>${ne}</b> co-op combos! Play again or pick a chapter:`,pt("begin").textContent="Play Again",U.style.display="flex"}}}let s="coastal";ce.level&&(f0!==ce.chapter||d0!==s)&&(Pb(ce.level,ce.chapter,s),Ob(ce.level),At.preloadChapter(ce.chapter)),Jr.update(i/1e3);let r=ce.chapterTitle||"Lumen & Tide";mn.chapter!==r&&(mn.chapter=r,pt("chapterLabel").textContent=r,mn.chapterAt=i),pt("hud").classList.toggle("quiet",i-(mn.chapterAt||0)>3500);let a=ce.call||"";mn.call!==a&&(mn.call=a,pt("call").textContent=a);let o=ce.story||"";pt("storyText")&&mn.story!==o&&(mn.story=o,pt("storyText").textContent=o);let l=ce.speaker||"lumen";pt("speakerTag")&&mn.speaker!==l&&(mn.speaker=l,pt("speakerTag").textContent=Ub[l]||"LUMEN",pt("speakerTag").className=l);let h=ce.objective;if(pt("objPill")){let D=(h==null?void 0:h.label)||"",H=(h==null?void 0:h.who)||"both";(mn.objLabel!==D||mn.objWho!==H)&&(mn.objLabel=D,mn.objWho=H,D?(pt("objPill").textContent=D,pt("objPill").className=H,pt("objPill").style.display=""):pt("objPill").style.display="none")}let u=((A=ce.level)==null?void 0:A.motes)||[],c=`${u.filter(D=>D.taken).length} / ${u.length}`;if(pt("moteCount")&&mn.motes!==c&&(mn.motes=c,pt("moteCount").querySelector("b").textContent=c),h&&ce.phase!=="victory"){$r.visible=!0,$r.position.set(h.x,h.y,h.z),bo.position.y=1.55+Math.sin(i*.006)*.24,bo.rotation.y=i*.0028,rh.scale.setScalar(.85+Math.sin(i*.007)*.2);let D=Fb[h.who]||"#68ffcf";o0.color.set(D),l0.color.set(D);let H=Ib[h.action]||[],U=1.1*(1+Math.max(0,Math.sin(i*.008))*.12);["sun","wave","go"].forEach(ne=>{let ye=Qc[ne],De=H.indexOf(ne);ye.visible=De>=0,De>=0&&(ye.position.set(H.length>1?De?.65:-.65:0,2.25+Math.sin(i*.006)*.2,0),ye.scale.setScalar(U))})}else $r.visible=!1;At.setMode(ce.phase==="victory"?"victory":ce.chapter===3?"boss":ce.chapter===2?"mystic":"explore");let f=If(lt[0].x),d=If(lt[1].x);if(ce.fx&&(ce.fx.beam>Wn.beam&&At.play("beam",f),ce.fx.wave>Wn.wave&&At.play("wave",d),ce.fx.spring>Wn.spring&&At.play("spring",(f+d)*.5),(ce.fx.dash||0)>Wn.dash&&At.play("dash",(f+d)*.5),(ce.fx.mote||0)>Wn.mote&&At.play("mote",(f+d)*.5),(ce.fx.ko||0)>Wn.ko&&(At.play("ko",(f+d)*.5),Cf(.22,.36,.045)),Wn.beam=ce.fx.beam,Wn.wave=ce.fx.wave,Wn.spring=ce.fx.spring,Wn.dash=ce.fx.dash||0,Wn.mote=ce.fx.mote||0,Wn.ko=ce.fx.ko||0),ce.event!==Ff){Ff=ce.event,At.isEnabled()&&vo!==ce.event&&(vo=ce.event,At.speak(ce.voiceId,ce.speaker));let D=ce.call||"";/restored|victory/i.test(D)?(At.play("victory"),(_=Xn.pulseBloom)==null||_.call(Xn,.6)):/core struck/i.test(D)?(At.play("bossHit"),Cf(.46,.55,.056)):/blinded/i.test(D)?(At.play("blind"),(w=Xn.pulseBloom)==null||w.call(Xn,.32)):/shattered/i.test(D)?(At.play("shatter",d),Cf(.2,.34,.042)):/recalled/i.test(D)?At.play("recall",f):/geyser/i.test(D)?At.play("spring",d):/raised|lowered|recovered|complete|sun-bridge/i.test(D)?At.play("switch"):/over here/i.test(D)&&At.play("ping")}if(ce.level&&on.seeded&&ce.phase!=="victory"){for(let ne of ce.level.platforms){let ye=on.plats.get(ne.id),De=ne.active!==!1;ye===!1&&De&&!ne.dark&&Kc(ne.x,ne.y+.5,ne.z,i,1.3),on.plats.set(ne.id,De)}let D=ce.level.walls||[];for(let ne=0;ne<D.length;ne++){let ye=!!D[ne].open;on.walls[ne]===!1&&ye&&Kc(D[ne].x,D[ne].y+1,D[ne].z,i,1.35),on.walls[ne]=ye}let H=!!((L=(I=ce.level.mirrorRig)==null?void 0:I.lock)!=null&&L.lit);if(!on.lockLit&&H){let ne=ce.level.mirrorRig.lock;Kc(ne.x,ce.level.mirrorRig.y+.6,ne.z,i,1.4)}on.lockLit=H;let U=!!((N=ce.level.goal)!=null&&N.unlocked);if(!on.goalOpen&&U&&ce.chapter!==3){let ne=ce.level.goal;Kc(ne.x,ne.y+1.2,ne.z,i,1.4)}on.goalOpen=U}if(ce.level){for(let re of ce.level.platforms){let te=Oe.platforms.get(re.id);if(!te)continue;let me=re.active!==!1;if(re.kind==="float"){let Ne=te.userData.rise=((Y=te.userData.rise)!=null?Y:0)+((me?1:0)-((j=te.userData.rise)!=null?j:0))*(1-Math.exp(-6*e));te.position.y=(1-Ne)*-.85+Math.sin(i*.003+re.x)*.05,te.rotation.z=Math.sin(i*.002+re.x)*.03*(1-Ne*.5);continue}if(re.dark){let Ne=te.userData;Ne.k=((G=Ne.k)!=null?G:0)+((me?1:0)-(($=Ne.k)!=null?$:0))*(1-Math.exp(-8*e)),Ne.mat.opacity=.22+Ne.k*.73,Ne.mat.emissiveIntensity=.25+Ne.k*.6+(re.lit?.3:0),Ne.mat.depthWrite=Ne.k>.6,Ne.rune.material.opacity=re.lit?.95:.3+Ne.k*.5;continue}me&&!te.visible&&(te.userData.onAt=i),te.visible=me;let de=te.userData.planks;if(de&&me){let Ne=(i-(te.userData.onAt||0))/1e3;for(let ht=0;ht<de.length;ht++){let Dt=Zt((Ne-ht*.06)/.35,0,1),Nt=1-Math.pow(1-Dt,3);de[ht].scale.set(1,1,Math.max(.001,Nt)),de[ht].position.y=de[ht].userData.y0-(1-Nt)*.6+Math.sin(i*.002+ht*.6)*.02}}}let D=ce.level.gears||[];for(let re=0;re<Oe.gears.length;re++)D[re]&&(Oe.gears[re].rotation.y=-D[re].angle);let H=ce.level.motes||[];for(let re=0;re<Oe.motes.length;re++){let te=Oe.motes[re],me=H[re];te&&me&&(te.visible=!me.taken,te.rotation.y=i*.003+re,te.position.y=me.y+Math.sin(i*.004+re)*.16)}let U=ce.level.enemies||[];for(let re=0;re<Oe.enemies.length;re++){let te=Oe.enemies[re],me=U[re];if(!(!te||!me)&&(te.visible=me.state!=="ko"&&me.state!=="hidden",te.visible)){let de=te.userData.rig;if(de)te.position.set(me.x,me.y,me.z),te.rotation.y=-me.facing,te.rotation.z=0,Tf(de,me.state==="stunned"?"Stun":"Run",.1),de.mixer.update(n);else{let Ne=me.state==="patrol"?Math.abs(Math.sin(i*.014+re))*.09:0;te.position.set(me.x,me.y+Ne,me.z),te.rotation.y=-me.facing,te.rotation.z=me.state==="stunned"?Math.PI:Math.sin(i*.014+re)*.08,te.userData.spinPart&&(te.userData.spinPart.rotation.y=i*(me.state==="stunned"?.002:.012))}te.userData.stunRing&&(te.userData.stunRing.visible=me.state==="stunned",te.userData.stunRing.rotation.z=i*.01)}}for(let re of ce.level.crystals||[]){let te=Oe.crystals.get(re.id);te&&te.userData.gem&&(te.userData.gem.material=re.charged?vt.crystalOn:vt.crystalOff,te.userData.gem.rotation.y=i*.0022,te.userData.gem.position.y=Math.sin(i*.004)*.1)}for(let re of ce.level.seesaws||[]){let te=Oe.seesaws.get(re.id);te&&(te.rotation.z=re.tilt*.34)}for(let re of ce.level.switches||[]){let te=Oe.switches.get(re.id);te&&(te.material=re.triggered?vt.brassOn:vt.brass)}for(let re of ce.level.latches||[]){let te=Oe.latches.get(re.id);te&&(te.position.y=re.y+(re.pinned||re.locked?0:Math.sin(re.phase)*.45),te.material=re.locked?vt.latchDone:re.pinned?vt.latchPin:vt.latch)}for(let re of ce.level.crates||[]){let te=Oe.crates.get(re.id);te&&(te.visible=!re.broken)}for(let re of Oe.glyphs){let te=re.userData.done?!!re.userData.done(ce.level):!1,me=h&&ce.phase!=="victory"&&Math.hypot(re.position.x-h.x,re.position.z-h.z)<1.6;re.visible=!te&&!me,te||(re.position.y=re.userData.y0+Math.sin(i*.003+re.userData.y0*3)*.08)}let ne=ce.level.walls||[];for(let re=0;re<Oe.walls.length;re++){let te=Oe.walls[re],me=ne[re],de=te.userData;me&&(de.slide?(de.slide.position.y+=((me.open?-2.7:0)-de.slide.position.y)*(1-Math.exp(-5*e)),de.slide.visible=de.slide.position.y>-2.6):(me.kind==="ice"||me.kind==="dark")&&(de.gone=((Z=de.gone)!=null?Z:0)+((me.open?1:0)-((se=de.gone)!=null?se:0))*(1-Math.exp(-7*e)),te.visible=de.gone<.97,te.scale.set(1,Math.max(.01,1-de.gone),1),de.puffs&&de.puffs.forEach((Ne,ht)=>{Ne.position.y+=Math.sin(i*.002+ht)*.002,Ne.scale.setScalar(1+Math.sin(i*.003+ht*1.3)*.08+de.gone)})),de.curtain&&(de.curtain.material.opacity=.3+Math.sin(i*.004+re)*.1,de.sigil.rotation.y=i*.002))}let ye=ce.level.liftTimer||0;for(let re of Oe.pumps)re.userData.wheel.rotation.z+=e*(ye>0?9:.4),re.userData.gem.material.emissiveIntensity=ye>0?3+Math.sin(i*.02):1;let De=ce.level.bells||[];for(let re=0;re<Oe.bells.length;re++){let te=Oe.bells[re].userData,me=De[re];if(!me)continue;me.rung&&!te.rungAt&&(te.rungAt=i),me.rung||(te.rungAt=0);let de=te.rungAt?(i-te.rungAt)/1e3:99;te.pivot.rotation.z=Math.sin(de*14)*.5*Math.exp(-de*1.4)+Math.sin(i*.0015+re)*.04,te.bell.material.emissiveIntensity=me.rung?.9+Math.sin(i*.004)*.2:0}let X=ce.level.mirrorRig;if(X){for(let me=0;me<Oe.mirrors.length;me++){let de=Oe.mirrors[me].userData.turn,Ne=Mf(X.mirrors[me].o);de.rotation.y+=(Ne-de.rotation.y)*(1-Math.exp(-10*e))}let re=Oe.lock.userData.gem,te=Oe.storm.userData.gem;re.rotation.y=i*.0015,te.rotation.y=-i*.0015,re.material.emissiveIntensity=X.lock.lit?3:.6,te.material.emissiveIntensity=X.storm.tripped?2+Math.sin(i*.015)*1:.6,te.material.emissive.set(X.storm.tripped?"#ff2e6e":"#8a3cff")}let fe=.9+Math.sin(i*.006)*.16;for(let re of Oe.sockets)re.scale.setScalar(fe);Oe.goal&&ce.level.goal&&(Oe.goal.material=ce.level.goal.unlocked?vt.goalOpen:vt.goalLock,Oe.goal.rotation.y=i*.0014);let Q=ce.level.boss,ae=!!Q&&Q.state!=="defeated";if(Ws.visible=ae,Df.visible=ae,pt("bossBar").hidden=!Q,Q){if(pt("bossFill").style.width=`${Math.round(Q.hp/Q.maxHp*100)}%`,Rf=n0(Rf,Q.angle,1-Math.exp(-14*e)),Ws.position.set(Q.x,Q.y+(Q.state==="hurt"?Math.sin(i*.04)*.18:0),Q.z),Ws.rotation.y=Rf,Zr){let re=Q.state==="hurt"?"Hurt":Q.state==="jammed"?"Jammed":"Sweep";Tf(Zr,re,.15),Zr.mixer.update(n),Zr.coreMat&&(Zr.coreMat.emissiveIntensity=Q.state==="jammed"?5.2+Math.sin(i*.02)*1.4:3.4+Math.sin(i*.01)*.5)}else nh.userData.gear.rotation.z=i*.002,nh.userData.core.scale.setScalar(1+Math.sin(i*.012)*.12);Df.position.set(Q.x,.06,Q.z),Mo.visible=!!Q.suctionActive&&Q.state==="sweep",Mo.rotation.z=i*.008}let ge=(Q==null?void 0:Q.hazards)||[];for(let re=0;re<Zm.length;re++){let te=Zm[re],me=ge[re];if(te.visible=!!me,me){te.position.set(me.x,.05,me.z);let de=1-Math.max(0,me.ttl/1.35);te.userData.ring.scale.setScalar(me.r*(.55+de*.45)),te.userData.ring.material.color.set(me.struck?"#a8f6ff":"#ff4da6"),me.struck&&!te.userData.wasStruck&&(At.play("thunder"),zi=Math.max(zi,.25)),te.userData.wasStruck=!!me.struck,te.userData.bolt.visible=!!me.struck}else te.userData.wasStruck=!1}let Me=Q==null?void 0:Q.big;if($c.visible=!!Me,Me){let re=Me.ttl<.8,te=$c.userData;$c.position.set(Me.x,xo(ce.level,Me.x,3,Me.z)+.04,Me.z);let me=1+Math.sin(i*(re?.06:.012))*.06;te.ring.scale.setScalar(Me.r*me),te.fill.scale.setScalar(Me.r*(re?1:.6));let de=re?"#ffffff":"#ff4da6";te.ring.material.color.set(de),te.fill.material.opacity=re?.45:.22,te.arrow.position.y=3.2+Math.sin(i*.01)*.25}}let p=Qr?1-Math.exp(-18*e):1;for(let D=0;D<2;D++){let H=ce.players[D],U=Xs[D],ne=ea[D],ye=db[D];if(!H)continue;let De=If(lt[D].x);H.vy>7.5&&!jm[D]&&At.play("jump",De),jm[D]=H.vy>7.5,H.grounded&&!Qm[D]&&(At.play("land",De),mo[D]=.18,Ab(H.x,H.y,H.z),Zc[D]=.22),Qm[D]=!!H.grounded,mo[D]=Math.max(0,mo[D]-e);let X=H.x-lt[D].x,fe=H.y-lt[D].y,Q=H.z-lt[D].z;X*X+fe*fe+Q*Q>16?lt[D].set(H.x,H.y,H.z):(lt[D].x+=X*p,lt[D].y+=fe*p,lt[D].z+=Q*p);let ae=-H.facing+Math.PI/2;Af[D]=n0(Af[D],ae,p);let ge=Math.hypot(H.vx,H.vz),Me=c0[D],re=!Me&&H.grounded&&ge>.4?Math.abs(Math.sin(i*.017))*.09:0;if(U.position.set(lt[D].x,lt[D].y+re,lt[D].z),U.rotation.y=Af[D],(H.dashAnim||0)>.02)ne.scale.set(.84,.84,1.32),U.rotation.x=.28;else if(mo[D]>0){let de=mo[D]/.18;ne.scale.set(1+.2*de,1-.22*de,1+.2*de),U.rotation.x=0}else if(!H.grounded&&Math.abs(H.vy)>2){let de=Math.min(.22,Math.abs(H.vy)*.016);ne.scale.set(1-de*.5,1+de,1-de*.5),U.rotation.x=Zt(ge*.03,0,.22)}else ne.scale.set(1,1,1),U.rotation.x=!Me&&H.powerAnim>0?Math.sin(H.powerAnim*18)*.35:Zt(ge*.024,0,.16);if(Me){let de="Idle";(H.stun||0)>0?de="Stun":(H.powerAnim||0)>.04?de="Cast":H.grounded?ge>.45&&(de="Run"):de="Jump";let Ne=Tf(Me,de,de==="Cast"?.06:.12);Ne&&(Ne.timeScale=de==="Run"?Zt(ge/5.2,.82,1.48):1),Me.mixer.update(n),Me.orbMat&&(Me.orbMat.emissiveIntensity=H.powerAnim>0?6:2.6+Math.sin(i*.006)*.5)}else{let de=zf[D].userData,Ne=H.grounded&&ge<.4?Math.sin(i*.004+D*1.7):0;de.body.scale.set(1+Ne*.025,1-Ne*.03,1+Ne*.025),de.head.rotation.z=Math.sin(i*.0013+D)*.08,de.orb&&(de.orb.material.emissiveIntensity=H.powerAnim>0?6:2.5+Math.sin(i*.006)*.5),de.crown&&(de.crown.rotation.z=Math.sin(i*.002)*.06),de.bell&&(de.bell.rotation.z=H.powerAnim>0?Math.sin(i*.05)*.6:Math.sin(i*.003)*.1)}let te=x0(ce.level,lt[D].x,lt[D].y,lt[D].z),me=te.y;if(H.grounded&&ge>1.15&&(H.stun||0)<=0&&!t&&(Zc[D]-=e*Zt(ge/4.8,.78,1.35),Zc[D]<=0&&(At.step(te.surface,De),Zc[D]=.27)),ye.visible=me>-2&&Xn.level===0,Sf[D].position.set(lt[D].x,me+.02,lt[D].z),Sf[D].visible=me>-2,Sf[D].material.opacity=.5+Math.sin(i*.004+D)*.2,ye.position.set(lt[D].x,me,lt[D].z),ye.scale.setScalar(Math.max(.42,1-Math.max(0,lt[D].y-me)*.1)),Xc[D].visible=(H.bubble||0)>0,Xc[D].visible&&(Xc[D].scale.setScalar(1+Math.sin(i*.008)*.04),Xc[D].material.uniforms.uA.value=H.bubble<.6?Math.sin(i*.04)>0?1:.3:1),qc[D].visible=(H.stun||0)>0,qc[D].visible?(qc[D].rotation.y=i*.008,qc[D].position.y=2.55+Math.sin(i*.01)*.08,U.rotation.z=Math.sin(i*.012)*.12):U.rotation.z=0,D===0&&(Vs.visible=!!H.lantern,H.lantern)){let de=ce.level.lanternRadius||4.8;Vs.position.set(lt[0].x,me+.05,lt[0].z),Vs.scale.setScalar(de*(1+Math.sin(i*.005)*.02))}}if(ce.synergy&&ce.players[0]&&ce.players[1]){hs.visible=!0,Xr.set(lt[0].x,lt[0].y+.55,lt[0].z),qr.set(lt[1].x,lt[1].y+.55,lt[1].z),Yr.subVectors(qr,Xr);let D=Math.max(.1,Yr.length());hs.position.addVectors(Xr,qr).multiplyScalar(.5),hs.scale.set(1,D,1),hs.quaternion.setFromUnitVectors(t0,Yr.normalize()),hs.material.opacity=.38+Math.sin(i*.01)*.16}else hs.visible=!1;let y=ce.nails||[];for(let D=0;D<Nf.length;D++){let H=Nf[D],U=y[D];H.visible=!!U,U&&(H.position.set(U.x,U.y,U.z),H.rotation.y=i*.0025)}let m=ce.beams||[];for(let D=0;D<Xm.length;D++){let H=Xm[D],U=m[D];if(H.visible=!!U,U){Xr.set(U.x0,U.y0,U.z0),qr.set(U.x1,U.y1,U.z1),Yr.subVectors(qr,Xr);let ne=Math.max(.1,Yr.length());H.position.addVectors(Xr,qr).multiplyScalar(.5),H.scale.set(1,ne,1),H.quaternion.setFromUnitVectors(t0,Yr.normalize()),H.material.opacity=Math.min(.95,U.ttl/.42*.95)}}let g=ce.waves||[];for(let D=0;D<qm.length;D++){let H=qm[D],U=g[D];H.visible=!!U,U&&(H.position.set(U.x,U.y,U.z),H.scale.setScalar(Math.max(.3,U.r)),H.material.opacity=Math.min(.85,U.ttl/.42*.85))}let b=ce.trails||[];for(let D=0;D<Ym.length;D++){let H=Ym[D],U=b[D];H.visible=!!U,U&&(H.position.set(U.x,U.y,U.z),H.scale.setScalar(Math.max(.15,U.ttl/.24*.95)),H.material.color.set(U.color||"#ffe875"))}let T=ce.sparks||[];for(let D=0;D<Km.length;D++){let H=Km[D],U=T[D];if(H.visible=!!U,U){let ne=Zt(1-U.ttl/.6,0,1);H.position.set(U.x,U.y,U.z);for(let ye=0;ye<ih;ye++){let De=H.children[ye],X=Sb[ye];De.position.set(X.x*ne*1.5,X.y*ne*1.3-ne*ne*.7,X.z*ne*1.5),De.scale.setScalar(1.6*(1-ne)+.2),De.rotation.set(ne*6+ye,ne*4,0)}H.userData.mat.color.copy(Eb.set(U.color)).multiplyScalar(2.5)}}for(let D of Uf)if(D.visible){if(D.userData.life-=e*2.4,D.userData.life<=0){D.visible=!1;continue}D.position.x+=D.userData.vx*e,D.position.z+=D.userData.vz*e,D.position.y+=e*.5,D.scale.setScalar(1+(1-D.userData.life)*1.6),D.material.opacity=.7*D.userData.life}let x=ce.pings||[];for(let D=0;D<Jm.length;D++){let H=Jm[D],U=x[D];H.visible=!!U,U&&(H.position.set(U.x,U.y+Math.sin(i*.01)*.2,U.z),H.material.color.set(U.color))}let S=ce.players[0],M=ce.players[1];if(S&&M){let D=(lt[0].x+lt[1].x)/2,H=Math.max(.8,(lt[0].y+lt[1].y)/2+1),U=(lt[0].z+lt[1].z)/2,ne=Math.hypot(lt[0].x-lt[1].x,lt[0].z-lt[1].z),ye=Math.max(14,Math.min(25,12+ne*.85))+(ce.chapter===3?4:0),De=0,X=0,fe=0;ce.chapter===1&&D>24?(X=1.7,fe=1.1):ce.chapter===2&&D>23&&D<37?(X=2.5,fe=.8):ce.chapter===2&&D>=37&&(De=-1.8,X=1.4),Yc.set(D+ye*.12+De,H+ye*.45+X,U+ye*.92+fe),Tn.set(D+.6,H+.3,U-.8);let Q=(ue=ce.level)==null?void 0:ue.boss;ce.chapter===3&&Q&&Q.state!=="defeated"&&(Tn.x+=(Q.x-Tn.x)*.24,Tn.y+=(1.5-Tn.y)*.2,Tn.z+=(Q.z-Tn.z)*.24);let ae=40;if(gn.ttl>0){gn.ttl=Math.max(0,gn.ttl-e);let Me=Math.sin(Zt(gn.ttl/gn.max,0,1)*Math.PI),re=Me*.56;Tn.x+=(gn.x-Tn.x)*re,Tn.y+=(gn.y+.6-Tn.y)*re,Tn.z+=(gn.z-Tn.z)*re,Yc.x+=(gn.x-D)*(re*.35),Yc.z+=(gn.z-U)*(re*.35),ae=40-Me*3.8}Math.abs(ri.fov-ae)>.015&&(ri.fov+=(ae-ri.fov)*(1-Math.exp(-6*e)),ri.updateProjectionMatrix());let ge=1-Math.exp(-4.5*e);if(e0.lerp(Yc,ge),go.lerp(Tn,ge),ri.position.copy(e0),zi>0){zi=Math.max(0,zi-e);let Me=zi*zi*1.6;ri.position.x+=Math.sin(i*.09)*Me,ri.position.y+=Math.sin(i*.11+1)*Me}ri.lookAt(go),Jr.follow(go.x,go.z)}Xn.render(e,i),requestAnimationFrame(y0)}requestAnimationFrame(y0);})();
