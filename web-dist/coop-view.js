(()=>{var fp=0,mu=1,pp=2;var Vs=1,mp=2,Br=3,Jn=0,rn=1,Bt=2,Gn=0,As=1,bn=2,gu=3,xu=4,gp=5;var $i=100,xp=101,yp=102,_p=103,vp=104,Mp=200,bp=201,Ep=202,Tp=203,xl=204,yl=205,Sp=206,wp=207,Ap=208,Rp=209,Cp=210,Ip=211,Pp=212,Lp=213,Dp=214,_l=0,vl=1,Ml=2,Rs=3,bl=4,El=5,Tl=6,Sl=7,$l=0,Np=1,Up=2,$n=0,aa=1,la=2,ca=3,Ws=4,ha=5,ua=6,da=7,jh="attached",zp="detached",yu=300,os=301,Xs=302,jl=303,Ql=304,fa=306,ai=1e3,Bn=1001,Er=1002,Gt=1003,ec=1004;var qs=1005;var Zt=1006,kr=1007;var jn=1008;var En=1009,_u=1010,vu=1011,Hr=1012,tc=1013,Qn=1014,Ln=1015,dn=1016,nc=1017,ic=1018,Gr=1020,Mu=35902,bu=35899,Eu=1021,Tu=1022,Dn=1023,li=1026,as=1027,sc=1028,rc=1029,ls=1030,oc=1031;var ac=1033,pa=33776,ma=33777,ga=33778,xa=33779,lc=35840,cc=35841,hc=35842,uc=35843,dc=36196,fc=37492,pc=37496,mc=37488,gc=37489,ya=37490,xc=37491,yc=37808,_c=37809,vc=37810,Mc=37811,bc=37812,Ec=37813,Tc=37814,Sc=37815,wc=37816,Ac=37817,Rc=37818,Cc=37819,Ic=37820,Pc=37821,Lc=36492,Dc=36494,Nc=36495,Uc=36283,zc=36284,_a=36285,Fc=36286;var Cs=2300,Is=2301,gl=2302,Qh=2303,eu=2400,tu=2401,nu=2402,Fp=2500;var Su=0,va=1,Vr=2,Op=3200;var Wr=0,Bp=1,Ui="",Ft="srgb",xn="srgb-linear",wo="linear",Mt="srgb";var Ts=7680;var iu=519,kp=512,Hp=513,Gp=514,Oc=515,Vp=516,Wp=517,Bc=518,Xp=519,wl=35044;var wu="300 es",Kn=2e3,Tr=2001;function rg(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function og(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Sr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function qp(){let i=Sr("canvas");return i.style.display="block",i}var Ef={},wr=null;function Ao(...i){let e="THREE."+i.shift();wr?wr("log",e,...i):console.log(e,...i)}function Yp(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ye(...i){i=Yp(i);let e="THREE."+i.shift();if(wr)wr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function et(...i){i=Yp(i);let e="THREE."+i.shift();if(wr)wr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ws(...i){let e=i.join(" ");e in Ef||(Ef[e]=!0,Ye(...i))}function Zp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Kp={[_l]:vl,[Ml]:Tl,[bl]:Sl,[Rs]:El,[vl]:_l,[Tl]:Ml,[Sl]:bl,[El]:Rs},ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Tf=1234567,bo=Math.PI/180,Ps=180/Math.PI;function kn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]+"-"+cn[e&255]+cn[e>>8&255]+"-"+cn[e>>16&15|64]+cn[e>>24&255]+"-"+cn[t&63|128]+cn[t>>8&255]+"-"+cn[t>>16&255]+cn[t>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function ht(i,e,t){return Math.max(e,Math.min(t,i))}function Au(i,e){return(i%e+e)%e}function ag(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function lg(i,e,t){return i!==e?(t-i)/(e-i):0}function Eo(i,e,t){return(1-t)*i+t*e}function cg(i,e,t,n){return Eo(i,e,1-Math.exp(-t*n))}function hg(i,e=1){return e-Math.abs(Au(i,e*2)-e)}function ug(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function dg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function fg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function pg(i,e){return i+Math.random()*(e-i)}function mg(i){return i*(.5-Math.random())}function gg(i){i!==void 0&&(Tf=i);let e=Tf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function xg(i){return i*bo}function yg(i){return i*Ps}function _g(i){return(i&i-1)===0&&i!==0}function vg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Mg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function bg(i,e,t,n,s){let r=Math.cos,o=Math.sin,l=r(t/2),a=o(t/2),h=r((e+n)/2),u=o((e+n)/2),d=r((e-n)/2),c=o((e-n)/2),f=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(l*u,a*d,a*c,l*h);break;case"YZY":i.set(a*c,l*u,a*d,l*h);break;case"ZXZ":i.set(a*d,a*c,l*u,l*h);break;case"XZX":i.set(l*u,a*p,a*f,l*h);break;case"YXY":i.set(a*f,l*u,a*p,l*h);break;case"ZYZ":i.set(a*p,a*f,l*u,l*h);break;default:Ye("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Zn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function St(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var cs={DEG2RAD:bo,RAD2DEG:Ps,generateUUID:kn,clamp:ht,euclideanModulo:Au,mapLinear:ag,inverseLerp:lg,lerp:Eo,damp:cg,pingpong:hg,smoothstep:ug,smootherstep:dg,randInt:fg,randFloat:pg,randFloatSpread:mg,seededRandom:gg,degToRad:xg,radToDeg:yg,isPowerOfTwo:_g,ceilPowerOfTwo:vg,floorPowerOfTwo:Mg,setQuaternionFromProperEuler:bg,normalize:St,denormalize:Zn},Du=class Du{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Du.prototype.isVector2=!0;var pe=Du,un=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,l){let a=n[s+0],h=n[s+1],u=n[s+2],d=n[s+3],c=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(d!==x||a!==c||h!==f||u!==p){let m=a*c+h*f+u*p+d*x;m<0&&(c=-c,f=-f,p=-p,x=-x,m=-m);let g=1-l;if(m<.9995){let T=Math.acos(m),S=Math.sin(T);g=Math.sin(g*T)/S,l=Math.sin(l*T)/S,a=a*g+c*l,h=h*g+f*l,u=u*g+p*l,d=d*g+x*l}else{a=a*g+c*l,h=h*g+f*l,u=u*g+p*l,d=d*g+x*l;let T=1/Math.sqrt(a*a+h*h+u*u+d*d);a*=T,h*=T,u*=T,d*=T}}e[t]=a,e[t+1]=h,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let l=n[s],a=n[s+1],h=n[s+2],u=n[s+3],d=r[o],c=r[o+1],f=r[o+2],p=r[o+3];return e[t]=l*p+u*d+a*f-h*c,e[t+1]=a*p+u*c+h*d-l*f,e[t+2]=h*p+u*f+l*c-a*d,e[t+3]=u*p-l*d-a*c-h*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,l=Math.cos,a=Math.sin,h=l(n/2),u=l(s/2),d=l(r/2),c=a(n/2),f=a(s/2),p=a(r/2);switch(o){case"XYZ":this._x=c*u*d+h*f*p,this._y=h*f*d-c*u*p,this._z=h*u*p+c*f*d,this._w=h*u*d-c*f*p;break;case"YXZ":this._x=c*u*d+h*f*p,this._y=h*f*d-c*u*p,this._z=h*u*p-c*f*d,this._w=h*u*d+c*f*p;break;case"ZXY":this._x=c*u*d-h*f*p,this._y=h*f*d+c*u*p,this._z=h*u*p+c*f*d,this._w=h*u*d-c*f*p;break;case"ZYX":this._x=c*u*d-h*f*p,this._y=h*f*d+c*u*p,this._z=h*u*p-c*f*d,this._w=h*u*d+c*f*p;break;case"YZX":this._x=c*u*d+h*f*p,this._y=h*f*d+c*u*p,this._z=h*u*p-c*f*d,this._w=h*u*d-c*f*p;break;case"XZY":this._x=c*u*d-h*f*p,this._y=h*f*d-c*u*p,this._z=h*u*p+c*f*d,this._w=h*u*d+c*f*p;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],l=t[5],a=t[9],h=t[2],u=t[6],d=t[10],c=n+l+d;if(c>0){let f=.5/Math.sqrt(c+1);this._w=.25/f,this._x=(u-a)*f,this._y=(r-h)*f,this._z=(o-s)*f}else if(n>l&&n>d){let f=2*Math.sqrt(1+n-l-d);this._w=(u-a)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+h)/f}else if(l>d){let f=2*Math.sqrt(1+l-n-d);this._w=(r-h)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(a+u)/f}else{let f=2*Math.sqrt(1+d-n-l);this._w=(o-s)/f,this._x=(r+h)/f,this._y=(a+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,l=t._x,a=t._y,h=t._z,u=t._w;return this._x=n*u+o*l+s*h-r*a,this._y=s*u+o*a+r*l-n*h,this._z=r*u+o*h+n*a-s*l,this._w=o*u-n*l-s*a-r*h,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,l=this.dot(e);l<0&&(n=-n,s=-s,r=-r,o=-o,l=-l);let a=1-t;if(l<.9995){let h=Math.acos(l),u=Math.sin(h);a=Math.sin(a*h)/u,t=Math.sin(t*h)/u,this._x=this._x*a+n*t,this._y=this._y*a+s*t,this._z=this._z*a+r*t,this._w=this._w*a+o*t,this._onChangeCallback()}else this._x=this._x*a+n*t,this._y=this._y*a+s*t,this._z=this._z*a+r*t,this._w=this._w*a+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Nu=class Nu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,l=e.z,a=e.w,h=2*(o*s-l*n),u=2*(l*t-r*s),d=2*(r*n-o*t);return this.x=t+a*h+o*d-l*u,this.y=n+a*u+l*h-r*d,this.z=s+a*d+r*u-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,l=t.y,a=t.z;return this.x=s*a-r*l,this.y=r*o-n*a,this.z=n*l-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return bh.copy(this).projectOnVector(e),this.sub(bh)}reflect(e){return this.sub(bh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Nu.prototype.isVector3=!0;var L=Nu,bh=new L,Sf=new un,Uu=class Uu{constructor(e,t,n,s,r,o,l,a,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,l,a,h)}set(e,t,n,s,r,o,l,a,h){let u=this.elements;return u[0]=e,u[1]=s,u[2]=l,u[3]=t,u[4]=r,u[5]=a,u[6]=n,u[7]=o,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],l=n[3],a=n[6],h=n[1],u=n[4],d=n[7],c=n[2],f=n[5],p=n[8],x=s[0],m=s[3],g=s[6],T=s[1],S=s[4],v=s[7],R=s[2],b=s[5],M=s[8];return r[0]=o*x+l*T+a*R,r[3]=o*m+l*S+a*b,r[6]=o*g+l*v+a*M,r[1]=h*x+u*T+d*R,r[4]=h*m+u*S+d*b,r[7]=h*g+u*v+d*M,r[2]=c*x+f*T+p*R,r[5]=c*m+f*S+p*b,r[8]=c*g+f*v+p*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],h=e[7],u=e[8];return t*o*u-t*l*h-n*r*u+n*l*a+s*r*h-s*o*a}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],h=e[7],u=e[8],d=u*o-l*h,c=l*a-u*r,f=h*r-o*a,p=t*d+n*c+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=d*x,e[1]=(s*h-u*n)*x,e[2]=(l*n-s*o)*x,e[3]=c*x,e[4]=(u*t-s*a)*x,e[5]=(s*r-l*t)*x,e[6]=f*x,e[7]=(n*a-h*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,l){let a=Math.cos(r),h=Math.sin(r);return this.set(n*a,n*h,-n*(a*o+h*l)+o+e,-s*h,s*a,-s*(-h*o+a*l)+l+t,0,0,1),this}scale(e,t){return ws("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Eh.makeScale(e,t)),this}rotate(e){return ws("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Eh.makeRotation(-e)),this}translate(e,t){return ws("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Eh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Uu.prototype.isMatrix3=!0;var ot=Uu,Eh=new ot,wf=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Af=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Eg(){let i={enabled:!0,workingColorSpace:xn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Mt&&(s.r=wi(s.r),s.g=wi(s.g),s.b=wi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Mt&&(s.r=br(s.r),s.g=br(s.g),s.b=br(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ui?wo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ws("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ws("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[xn]:{primaries:e,whitePoint:n,transfer:wo,toXYZ:wf,fromXYZ:Af,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:e,whitePoint:n,transfer:Mt,toXYZ:wf,fromXYZ:Af,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),i}var ft=Eg();function wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function br(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var sr,Al=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{sr===void 0&&(sr=Sr("canvas")),sr.width=e.width,sr.height=e.height;let s=sr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=sr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Sr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=wi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(wi(t[n]/255)*255):t[n]=wi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Tg=0,Ar=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=kn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(Th(s[o].image)):r.push(Th(s[o]))}else r=Th(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Th(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Al.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}var Sg=0,Sh=new L,jt=class i extends ci{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Bn,s=Bn,r=Zt,o=jn,l=Dn,a=En,h=i.DEFAULT_ANISOTROPY,u=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sg++}),this.uuid=kn(),this.name="",this.source=new Ar(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=l,this.internalFormat=null,this.type=a,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Sh).x}get height(){return this.source.getSize(Sh).y}get depth(){return this.source.getSize(Sh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ai:e.x=e.x-Math.floor(e.x);break;case Bn:e.x=e.x<0?0:1;break;case Er:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ai:e.y=e.y-Math.floor(e.y);break;case Bn:e.y=e.y<0?0:1;break;case Er:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};jt.DEFAULT_IMAGE=null;jt.DEFAULT_MAPPING=yu;jt.DEFAULT_ANISOTROPY=1;var zu=class zu{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,a=e.elements,h=a[0],u=a[4],d=a[8],c=a[1],f=a[5],p=a[9],x=a[2],m=a[6],g=a[10];if(Math.abs(u-c)<.01&&Math.abs(d-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+c)<.1&&Math.abs(d+x)<.1&&Math.abs(p+m)<.1&&Math.abs(h+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(h+1)/2,v=(f+1)/2,R=(g+1)/2,b=(u+c)/4,M=(d+x)/4,y=(p+m)/4;return S>v&&S>R?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=b/n,r=M/n):v>R?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=b/s,r=y/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=M/r,s=y/r),this.set(n,s,r,t),this}let T=Math.sqrt((m-p)*(m-p)+(d-x)*(d-x)+(c-u)*(c-u));return Math.abs(T)<.001&&(T=1),this.x=(m-p)/T,this.y=(d-x)/T,this.z=(c-u)/T,this.w=Math.acos((h+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};zu.prototype.isVector4=!0;var Tt=zu,Rl=class extends ci{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:n.depth},r=new jt(s),o=n.count;for(let l=0;l<o;l++)this.textures[l]=r.clone(),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Zt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ar(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qt=class extends Rl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ro=class extends jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Cl=class extends jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Jl=class Jl{constructor(e,t,n,s,r,o,l,a,h,u,d,c,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,l,a,h,u,d,c,f,p,x,m)}set(e,t,n,s,r,o,l,a,h,u,d,c,f,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=l,g[13]=a,g[2]=h,g[6]=u,g[10]=d,g[14]=c,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Jl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/rr.setFromMatrixColumn(e,0).length(),r=1/rr.setFromMatrixColumn(e,1).length(),o=1/rr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),l=Math.sin(n),a=Math.cos(s),h=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let c=o*u,f=o*d,p=l*u,x=l*d;t[0]=a*u,t[4]=-a*d,t[8]=h,t[1]=f+p*h,t[5]=c-x*h,t[9]=-l*a,t[2]=x-c*h,t[6]=p+f*h,t[10]=o*a}else if(e.order==="YXZ"){let c=a*u,f=a*d,p=h*u,x=h*d;t[0]=c+x*l,t[4]=p*l-f,t[8]=o*h,t[1]=o*d,t[5]=o*u,t[9]=-l,t[2]=f*l-p,t[6]=x+c*l,t[10]=o*a}else if(e.order==="ZXY"){let c=a*u,f=a*d,p=h*u,x=h*d;t[0]=c-x*l,t[4]=-o*d,t[8]=p+f*l,t[1]=f+p*l,t[5]=o*u,t[9]=x-c*l,t[2]=-o*h,t[6]=l,t[10]=o*a}else if(e.order==="ZYX"){let c=o*u,f=o*d,p=l*u,x=l*d;t[0]=a*u,t[4]=p*h-f,t[8]=c*h+x,t[1]=a*d,t[5]=x*h+c,t[9]=f*h-p,t[2]=-h,t[6]=l*a,t[10]=o*a}else if(e.order==="YZX"){let c=o*a,f=o*h,p=l*a,x=l*h;t[0]=a*u,t[4]=x-c*d,t[8]=p*d+f,t[1]=d,t[5]=o*u,t[9]=-l*u,t[2]=-h*u,t[6]=f*d+p,t[10]=c-x*d}else if(e.order==="XZY"){let c=o*a,f=o*h,p=l*a,x=l*h;t[0]=a*u,t[4]=-d,t[8]=h*u,t[1]=c*d+x,t[5]=o*u,t[9]=f*d-p,t[2]=p*d-f,t[6]=l*u,t[10]=x*d+c}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wg,e,Ag)}lookAt(e,t,n){let s=this.elements;return An.subVectors(e,t),An.lengthSq()===0&&(An.z=1),An.normalize(),Xi.crossVectors(n,An),Xi.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),Xi.crossVectors(n,An)),Xi.normalize(),Ba.crossVectors(An,Xi),s[0]=Xi.x,s[4]=Ba.x,s[8]=An.x,s[1]=Xi.y,s[5]=Ba.y,s[9]=An.y,s[2]=Xi.z,s[6]=Ba.z,s[10]=An.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],l=n[4],a=n[8],h=n[12],u=n[1],d=n[5],c=n[9],f=n[13],p=n[2],x=n[6],m=n[10],g=n[14],T=n[3],S=n[7],v=n[11],R=n[15],b=s[0],M=s[4],y=s[8],w=s[12],I=s[1],P=s[5],U=s[9],q=s[13],ne=s[2],H=s[6],j=s[10],J=s[14],le=s[3],ye=s[7],Me=s[11],ve=s[15];return r[0]=o*b+l*I+a*ne+h*le,r[4]=o*M+l*P+a*H+h*ye,r[8]=o*y+l*U+a*j+h*Me,r[12]=o*w+l*q+a*J+h*ve,r[1]=u*b+d*I+c*ne+f*le,r[5]=u*M+d*P+c*H+f*ye,r[9]=u*y+d*U+c*j+f*Me,r[13]=u*w+d*q+c*J+f*ve,r[2]=p*b+x*I+m*ne+g*le,r[6]=p*M+x*P+m*H+g*ye,r[10]=p*y+x*U+m*j+g*Me,r[14]=p*w+x*q+m*J+g*ve,r[3]=T*b+S*I+v*ne+R*le,r[7]=T*M+S*P+v*H+R*ye,r[11]=T*y+S*U+v*j+R*Me,r[15]=T*w+S*q+v*J+R*ve,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],l=e[5],a=e[9],h=e[13],u=e[2],d=e[6],c=e[10],f=e[14],p=e[3],x=e[7],m=e[11],g=e[15],T=a*f-h*c,S=l*f-h*d,v=l*c-a*d,R=o*f-h*u,b=o*c-a*u,M=o*d-l*u;return t*(x*T-m*S+g*v)-n*(p*T-m*R+g*b)+s*(p*S-x*R+g*M)-r*(p*v-x*b+m*M)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],l=e[9],a=e[2],h=e[6],u=e[10];return t*(o*u-l*h)-n*(r*u-l*a)+s*(r*h-o*a)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],h=e[7],u=e[8],d=e[9],c=e[10],f=e[11],p=e[12],x=e[13],m=e[14],g=e[15],T=t*l-n*o,S=t*a-s*o,v=t*h-r*o,R=n*a-s*l,b=n*h-r*l,M=s*h-r*a,y=u*x-d*p,w=u*m-c*p,I=u*g-f*p,P=d*m-c*x,U=d*g-f*x,q=c*g-f*m,ne=T*q-S*U+v*P+R*I-b*w+M*y;if(ne===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/ne;return e[0]=(l*q-a*U+h*P)*H,e[1]=(s*U-n*q-r*P)*H,e[2]=(x*M-m*b+g*R)*H,e[3]=(c*b-d*M-f*R)*H,e[4]=(a*I-o*q-h*w)*H,e[5]=(t*q-s*I+r*w)*H,e[6]=(m*v-p*M-g*S)*H,e[7]=(u*M-c*v+f*S)*H,e[8]=(o*U-l*I+h*y)*H,e[9]=(n*I-t*U-r*y)*H,e[10]=(p*b-x*v+g*T)*H,e[11]=(d*v-u*b-f*T)*H,e[12]=(l*w-o*P-a*y)*H,e[13]=(t*P-n*w+s*y)*H,e[14]=(x*S-p*R-m*T)*H,e[15]=(u*R-d*S+c*T)*H,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,l=e.y,a=e.z,h=r*o,u=r*l;return this.set(h*o+n,h*l-s*a,h*a+s*l,0,h*l+s*a,u*l+n,u*a-s*o,0,h*a-s*l,u*a+s*o,r*a*a+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,l=t._z,a=t._w,h=r+r,u=o+o,d=l+l,c=r*h,f=r*u,p=r*d,x=o*u,m=o*d,g=l*d,T=a*h,S=a*u,v=a*d,R=n.x,b=n.y,M=n.z;return s[0]=(1-(x+g))*R,s[1]=(f+v)*R,s[2]=(p-S)*R,s[3]=0,s[4]=(f-v)*b,s[5]=(1-(c+g))*b,s[6]=(m+T)*b,s[7]=0,s[8]=(p+S)*M,s[9]=(m-T)*M,s[10]=(1-(c+x))*M,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=rr.set(s[0],s[1],s[2]).length(),l=rr.set(s[4],s[5],s[6]).length(),a=rr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Xn.copy(this);let h=1/o,u=1/l,d=1/a;return Xn.elements[0]*=h,Xn.elements[1]*=h,Xn.elements[2]*=h,Xn.elements[4]*=u,Xn.elements[5]*=u,Xn.elements[6]*=u,Xn.elements[8]*=d,Xn.elements[9]*=d,Xn.elements[10]*=d,t.setFromRotationMatrix(Xn),n.x=o,n.y=l,n.z=a,this}makePerspective(e,t,n,s,r,o,l=Kn,a=!1){let h=this.elements,u=2*r/(t-e),d=2*r/(n-s),c=(t+e)/(t-e),f=(n+s)/(n-s),p,x;if(a)p=r/(o-r),x=o*r/(o-r);else if(l===Kn)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(l===Tr)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return h[0]=u,h[4]=0,h[8]=c,h[12]=0,h[1]=0,h[5]=d,h[9]=f,h[13]=0,h[2]=0,h[6]=0,h[10]=p,h[14]=x,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,n,s,r,o,l=Kn,a=!1){let h=this.elements,u=2/(t-e),d=2/(n-s),c=-(t+e)/(t-e),f=-(n+s)/(n-s),p,x;if(a)p=1/(o-r),x=o/(o-r);else if(l===Kn)p=-2/(o-r),x=-(o+r)/(o-r);else if(l===Tr)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return h[0]=u,h[4]=0,h[8]=0,h[12]=c,h[1]=0,h[5]=d,h[9]=0,h[13]=f,h[2]=0,h[6]=0,h[10]=p,h[14]=x,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Jl.prototype.isMatrix4=!0;var rt=Jl,rr=new L,Xn=new rt,wg=new L(0,0,0),Ag=new L(1,1,1),Xi=new L,Ba=new L,An=new L,Rf=new rt,Cf=new un,hi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],l=s[8],a=s[1],h=s[5],u=s[9],d=s[2],c=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(c,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,f),this._z=Math.atan2(a,h)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ht(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-ht(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(c,f),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(l,f));break;case"XZY":this._z=Math.asin(-ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(c,h),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Rf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cf.setFromEuler(this),this.setFromQuaternion(Cf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hi.DEFAULT_ORDER="XYZ";var Co=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Rg=0,If=new L,or=new un,_i=new rt,ka=new L,co=new L,Cg=new L,Ig=new un,Pf=new L(1,0,0),Lf=new L(0,1,0),Df=new L(0,0,1),Nf={type:"added"},Pg={type:"removed"},ar={type:"childadded",child:null},wh={type:"childremoved",child:null},Ut=class i extends ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=kn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new hi,n=new un,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new rt},normalMatrix:{value:new ot}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Co,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return or.setFromAxisAngle(e,t),this.quaternion.multiply(or),this}rotateOnWorldAxis(e,t){return or.setFromAxisAngle(e,t),this.quaternion.premultiply(or),this}rotateX(e){return this.rotateOnAxis(Pf,e)}rotateY(e){return this.rotateOnAxis(Lf,e)}rotateZ(e){return this.rotateOnAxis(Df,e)}translateOnAxis(e,t){return If.copy(e).applyQuaternion(this.quaternion),this.position.add(If.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Pf,e)}translateY(e){return this.translateOnAxis(Lf,e)}translateZ(e){return this.translateOnAxis(Df,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ka.copy(e):ka.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),co.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(co,ka,this.up):_i.lookAt(ka,co,this.up),this.quaternion.setFromRotationMatrix(_i),s&&(_i.extractRotation(s.matrixWorld),or.setFromRotationMatrix(_i),this.quaternion.premultiply(or.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(et("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Nf),ar.child=e,this.dispatchEvent(ar),ar.child=null):et("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Pg),wh.child=e,this.dispatchEvent(wh),wh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_i.multiply(e.parent.matrixWorld)),e.applyMatrix4(_i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Nf),ar.child=e,this.dispatchEvent(ar),ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(co,e,Cg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(co,Ig,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let h=0,u=a.length;h<u;h++){let d=a[h];r(e.shapes,d)}else r(e.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,h=this.material.length;a<h;a++)l.push(r(e.materials,this.material[a]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];s.animations.push(r(e.animations,a))}}if(t){let l=o(e.geometries),a=o(e.materials),h=o(e.textures),u=o(e.images),d=o(e.shapes),c=o(e.skeletons),f=o(e.animations),p=o(e.nodes);l.length>0&&(n.geometries=l),a.length>0&&(n.materials=a),h.length>0&&(n.textures=h),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),c.length>0&&(n.skeletons=c),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(l){let a=[];for(let h in l){let u=l[h];delete u.metadata,a.push(u)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Ut.DEFAULT_UP=new L(0,1,0);Ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ee=class extends Ut{constructor(){super(),this.isGroup=!0,this.type="Group"}},Lg={type:"move"},Rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ee,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ee,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ee,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,l=this._targetRay,a=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),g=this._getHandJoint(h,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],c=u.position.distanceTo(d.position),f=.02,p=.005;h.inputState.pinching&&c>f+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&c<=f-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Lg)))}return l!==null&&(l.visible=s!==null),a!==null&&(a.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ee;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Jp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},Ha={h:0,s:0,l:0};function Ah(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Re=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ft.workingColorSpace){if(e=Au(e,1),t=ht(t,0,1),n=ht(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ah(o,r,e+1/3),this.g=Ah(o,r,e),this.b=Ah(o,r,e-1/3)}return ft.colorSpaceToWorking(this,s),this}setStyle(e,t=Ft){function n(r){r!==void 0&&parseFloat(r)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){let n=Jp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wi(e.r),this.g=wi(e.g),this.b=wi(e.b),this}copyLinearToSRGB(e){return this.r=br(e.r),this.g=br(e.g),this.b=br(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return ft.workingToColorSpace(hn.copy(this),e),Math.round(ht(hn.r*255,0,255))*65536+Math.round(ht(hn.g*255,0,255))*256+Math.round(ht(hn.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(hn.copy(this),t);let n=hn.r,s=hn.g,r=hn.b,o=Math.max(n,s,r),l=Math.min(n,s,r),a,h,u=(l+o)/2;if(l===o)a=0,h=0;else{let d=o-l;switch(h=u<=.5?d/(o+l):d/(2-o-l),o){case n:a=(s-r)/d+(s<r?6:0);break;case s:a=(r-n)/d+2;break;case r:a=(n-s)/d+4;break}a/=6}return e.h=a,e.s=h,e.l=u,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(hn.copy(this),t),e.r=hn.r,e.g=hn.g,e.b=hn.b,e}getStyle(e=Ft){ft.workingToColorSpace(hn.copy(this),e);let t=hn.r,n=hn.g,s=hn.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(qi),this.setHSL(qi.h+e,qi.s+t,qi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(qi),e.getHSL(Ha);let n=Eo(qi.h,Ha.h,t),s=Eo(qi.s,Ha.s,t),r=Eo(qi.l,Ha.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new Re;Re.NAMES=Jp;var Io=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Re(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Po=class extends Ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hi,this.environmentIntensity=1,this.environmentRotation=new hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},qn=new L,vi=new L,Rh=new L,Mi=new L,lr=new L,cr=new L,Uf=new L,Ch=new L,Ih=new L,Ph=new L,Lh=new Tt,Dh=new Tt,Nh=new Tt,Si=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),qn.subVectors(e,t),s.cross(qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){qn.subVectors(s,t),vi.subVectors(n,t),Rh.subVectors(e,t);let o=qn.dot(qn),l=qn.dot(vi),a=qn.dot(Rh),h=vi.dot(vi),u=vi.dot(Rh),d=o*h-l*l;if(d===0)return r.set(0,0,0),null;let c=1/d,f=(h*a-l*u)*c,p=(o*u-l*a)*c;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(e,t,n,s,r,o,l,a){return this.getBarycoord(e,t,n,s,Mi)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,Mi.x),a.addScaledVector(o,Mi.y),a.addScaledVector(l,Mi.z),a)}static getInterpolatedAttribute(e,t,n,s,r,o){return Lh.setScalar(0),Dh.setScalar(0),Nh.setScalar(0),Lh.fromBufferAttribute(e,t),Dh.fromBufferAttribute(e,n),Nh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Lh,r.x),o.addScaledVector(Dh,r.y),o.addScaledVector(Nh,r.z),o}static isFrontFacing(e,t,n,s){return qn.subVectors(n,t),vi.subVectors(e,t),qn.cross(vi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qn.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),qn.cross(vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,l;lr.subVectors(s,n),cr.subVectors(r,n),Ch.subVectors(e,n);let a=lr.dot(Ch),h=cr.dot(Ch);if(a<=0&&h<=0)return t.copy(n);Ih.subVectors(e,s);let u=lr.dot(Ih),d=cr.dot(Ih);if(u>=0&&d<=u)return t.copy(s);let c=a*d-u*h;if(c<=0&&a>=0&&u<=0)return o=a/(a-u),t.copy(n).addScaledVector(lr,o);Ph.subVectors(e,r);let f=lr.dot(Ph),p=cr.dot(Ph);if(p>=0&&f<=p)return t.copy(r);let x=f*h-a*p;if(x<=0&&h>=0&&p<=0)return l=h/(h-p),t.copy(n).addScaledVector(cr,l);let m=u*p-f*d;if(m<=0&&d-u>=0&&f-p>=0)return Uf.subVectors(r,s),l=(d-u)/(d-u+(f-p)),t.copy(s).addScaledVector(Uf,l);let g=1/(m+x+c);return o=x*g,l=c*g,t.copy(n).addScaledVector(lr,o).addScaledVector(cr,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Cn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,l=r.count;o<l;o++)e.isMesh===!0?e.getVertexPosition(o,Yn):Yn.fromBufferAttribute(r,o),Yn.applyMatrix4(e.matrixWorld),this.expandByPoint(Yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ga.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ga.copy(n.boundingBox)),Ga.applyMatrix4(e.matrixWorld),this.union(Ga)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Yn),Yn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ho),Va.subVectors(this.max,ho),hr.subVectors(e.a,ho),ur.subVectors(e.b,ho),dr.subVectors(e.c,ho),Yi.subVectors(ur,hr),Zi.subVectors(dr,ur),vs.subVectors(hr,dr);let t=[0,-Yi.z,Yi.y,0,-Zi.z,Zi.y,0,-vs.z,vs.y,Yi.z,0,-Yi.x,Zi.z,0,-Zi.x,vs.z,0,-vs.x,-Yi.y,Yi.x,0,-Zi.y,Zi.x,0,-vs.y,vs.x,0];return!Uh(t,hr,ur,dr,Va)||(t=[1,0,0,0,1,0,0,0,1],!Uh(t,hr,ur,dr,Va))?!1:(Wa.crossVectors(Yi,Zi),t=[Wa.x,Wa.y,Wa.z],Uh(t,hr,ur,dr,Va))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},bi=[new L,new L,new L,new L,new L,new L,new L,new L],Yn=new L,Ga=new Cn,hr=new L,ur=new L,dr=new L,Yi=new L,Zi=new L,vs=new L,ho=new L,Va=new L,Wa=new L,Ms=new L;function Uh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ms.fromArray(i,r);let l=s.x*Math.abs(Ms.x)+s.y*Math.abs(Ms.y)+s.z*Math.abs(Ms.z),a=e.dot(Ms),h=t.dot(Ms),u=n.dot(Ms);if(Math.max(-Math.max(a,h,u),Math.min(a,h,u))>l)return!1}return!0}var Jt=new L,Xa=new pe,Dg=0,Ot=class extends ci{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=wl,this.updateRanges=[],this.gpuType=Ln,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Xa.fromBufferAttribute(this,t),Xa.applyMatrix3(e),this.setXY(t,Xa.x,Xa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Zn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=St(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Zn(t,this.array)),t}setX(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Zn(t,this.array)),t}setY(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Zn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Zn(t,this.array)),t}setW(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array),r=St(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==wl&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}};var Lo=class extends Ot{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Do=class extends Ot{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var st=class extends Ot{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ng=new Cn,uo=new L,zh=new L,_n=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ng.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;uo.subVectors(e,this.center);let t=uo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(uo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(uo.copy(e.center).add(zh)),this.expandByPoint(uo.copy(e.center).sub(zh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ug=0,On=new rt,Fh=new Ut,fr=new L,Rn=new Cn,fo=new Cn,sn=new L,bt=class i extends ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ug++}),this.uuid=kn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(rg(e)?Do:Lo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ot().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return On.makeRotationFromQuaternion(e),this.applyMatrix4(On),this}rotateX(e){return On.makeRotationX(e),this.applyMatrix4(On),this}rotateY(e){return On.makeRotationY(e),this.applyMatrix4(On),this}rotateZ(e){return On.makeRotationZ(e),this.applyMatrix4(On),this}translate(e,t,n){return On.makeTranslation(e,t,n),this.applyMatrix4(On),this}scale(e,t,n){return On.makeScale(e,t,n),this.applyMatrix4(On),this}lookAt(e){return Fh.lookAt(e),Fh.updateMatrix(),this.applyMatrix4(Fh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fr).negate(),this.translate(fr.x,fr.y,fr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new st(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&et('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let l=t[r];fo.setFromBufferAttribute(l),this.morphTargetsRelative?(sn.addVectors(Rn.min,fo.min),Rn.expandByPoint(sn),sn.addVectors(Rn.max,fo.max),Rn.expandByPoint(sn)):(Rn.expandByPoint(fo.min),Rn.expandByPoint(fo.max))}Rn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)sn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(sn));if(t)for(let r=0,o=t.length;r<o;r++){let l=t[r],a=this.morphTargetsRelative;for(let h=0,u=l.count;h<u;h++)sn.fromBufferAttribute(l,h),a&&(fr.fromBufferAttribute(e,h),sn.add(fr)),s=Math.max(s,n.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&et('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){et("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ot(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let l=[],a=[];for(let y=0;y<n.count;y++)l[y]=new L,a[y]=new L;let h=new L,u=new L,d=new L,c=new pe,f=new pe,p=new pe,x=new L,m=new L;function g(y,w,I){h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,w),d.fromBufferAttribute(n,I),c.fromBufferAttribute(r,y),f.fromBufferAttribute(r,w),p.fromBufferAttribute(r,I),u.sub(h),d.sub(h),f.sub(c),p.sub(c);let P=1/(f.x*p.y-p.x*f.y);isFinite(P)&&(x.copy(u).multiplyScalar(p.y).addScaledVector(d,-f.y).multiplyScalar(P),m.copy(d).multiplyScalar(f.x).addScaledVector(u,-p.x).multiplyScalar(P),l[y].add(x),l[w].add(x),l[I].add(x),a[y].add(m),a[w].add(m),a[I].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let y=0,w=T.length;y<w;++y){let I=T[y],P=I.start,U=I.count;for(let q=P,ne=P+U;q<ne;q+=3)g(e.getX(q+0),e.getX(q+1),e.getX(q+2))}let S=new L,v=new L,R=new L,b=new L;function M(y){R.fromBufferAttribute(s,y),b.copy(R);let w=l[y];S.copy(w),S.sub(R.multiplyScalar(R.dot(w))).normalize(),v.crossVectors(b,w);let P=v.dot(a[y])<0?-1:1;o.setXYZW(y,S.x,S.y,S.z,P)}for(let y=0,w=T.length;y<w;++y){let I=T[y],P=I.start,U=I.count;for(let q=P,ne=P+U;q<ne;q+=3)M(e.getX(q+0)),M(e.getX(q+1)),M(e.getX(q+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ot(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let c=0,f=n.count;c<f;c++)n.setXYZ(c,0,0,0);let s=new L,r=new L,o=new L,l=new L,a=new L,h=new L,u=new L,d=new L;if(e)for(let c=0,f=e.count;c<f;c+=3){let p=e.getX(c+0),x=e.getX(c+1),m=e.getX(c+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),l.fromBufferAttribute(n,p),a.fromBufferAttribute(n,x),h.fromBufferAttribute(n,m),l.add(u),a.add(u),h.add(u),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(m,h.x,h.y,h.z)}else for(let c=0,f=t.count;c<f;c+=3)s.fromBufferAttribute(t,c+0),r.fromBufferAttribute(t,c+1),o.fromBufferAttribute(t,c+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),n.setXYZ(c+0,u.x,u.y,u.z),n.setXYZ(c+1,u.x,u.y,u.z),n.setXYZ(c+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)sn.fromBufferAttribute(e,t),sn.normalize(),e.setXYZ(t,sn.x,sn.y,sn.z)}toNonIndexed(){function e(l,a){let h=l.array,u=l.itemSize,d=l.normalized,c=new h.constructor(a.length*u),f=0,p=0;for(let x=0,m=a.length;x<m;x++){l.isInterleavedBufferAttribute?f=a[x]*l.data.stride+l.offset:f=a[x]*u;for(let g=0;g<u;g++)c[p++]=h[f++]}return new Ot(c,u,d)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let a=s[l],h=e(a,n);t.setAttribute(l,h)}let r=this.morphAttributes;for(let l in r){let a=[],h=r[l];for(let u=0,d=h.length;u<d;u++){let c=h[u],f=e(c,n);a.push(f)}t.morphAttributes[l]=a}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,a=o.length;l<a;l++){let h=o[l];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let h in a)a[h]!==void 0&&(e[h]=a[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let a in n){let h=n[a];e.data.attributes[a]=h.toJSON(e.data)}let s={},r=!1;for(let a in this.morphAttributes){let h=this.morphAttributes[a],u=[];for(let d=0,c=h.length;d<c;d++){let f=h[d];u.push(f.toJSON(e.data))}u.length>0&&(s[a]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(t))}let r=e.morphAttributes;for(let h in r){let u=[],d=r[h];for(let c=0,f=d.length;c<f;c++)u.push(d[c].clone(t));this.morphAttributes[h]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let h=0,u=o.length;h<u;h++){let d=o[h];this.addGroup(d.start,d.count,d.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ls=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=wl,this.updateRanges=[],this.version=0,this.uuid=kn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},gn=new L,ji=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix4(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyNormalMatrix(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.transformDirection(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Zn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=St(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Zn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Zn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Zn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Zn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array),r=St(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ao("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ot(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ao("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},zg=0,on=class extends ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=kn(),this.name="",this.type="Material",this.blending=As,this.side=Jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xl,this.blendDst=yl,this.blendEquation=$i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=Rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=iu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ts,this.stencilZFail=Ts,this.stencilZPass=Ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==As&&(n.blending=this.blending),this.side!==Jn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==xl&&(n.blendSrc=this.blendSrc),this.blendDst!==yl&&(n.blendDst=this.blendDst),this.blendEquation!==$i&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Rs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==iu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ts&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ts&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ts&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let l in r){let a=r[l];delete a.metadata,o.push(a)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Re().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new pe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pe().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Cr=class extends on{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},pr,po=new L,mr=new L,gr=new L,xr=new pe,mo=new pe,$p=new rt,qa=new L,go=new L,Ya=new L,zf=new pe,Oh=new pe,Ff=new pe,No=class extends Ut{constructor(e=new Cr){if(super(),this.isSprite=!0,this.type="Sprite",pr===void 0){pr=new bt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ls(t,5);pr.setIndex([0,1,2,0,2,3]),pr.setAttribute("position",new ji(n,3,0,!1)),pr.setAttribute("uv",new ji(n,2,3,!1))}this.geometry=pr,this.material=e,this.center=new pe(.5,.5),this.count=1}raycast(e,t){e.camera===null&&et('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),mr.setFromMatrixScale(this.matrixWorld),$p.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),gr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&mr.multiplyScalar(-gr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Za(qa.set(-.5,-.5,0),gr,o,mr,s,r),Za(go.set(.5,-.5,0),gr,o,mr,s,r),Za(Ya.set(.5,.5,0),gr,o,mr,s,r),zf.set(0,0),Oh.set(1,0),Ff.set(1,1);let l=e.ray.intersectTriangle(qa,go,Ya,!1,po);if(l===null&&(Za(go.set(-.5,.5,0),gr,o,mr,s,r),Oh.set(0,1),l=e.ray.intersectTriangle(qa,Ya,go,!1,po),l===null))return;let a=e.ray.origin.distanceTo(po);a<e.near||a>e.far||t.push({distance:a,point:po.clone(),uv:Si.getInterpolation(po,qa,go,Ya,zf,Oh,Ff,new pe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Za(i,e,t,n,s,r){xr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(mo.x=r*xr.x-s*xr.y,mo.y=s*xr.x+r*xr.y):mo.copy(xr),i.copy(e),i.x+=mo.x,i.y+=mo.y,i.applyMatrix4($p)}var Ei=new L,Bh=new L,Ka=new L,Ki=new L,kh=new L,Ja=new L,Hh=new L,Ds=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ei.copy(this.origin).addScaledVector(this.direction,t),Ei.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Bh.copy(e).add(t).multiplyScalar(.5),Ka.copy(t).sub(e).normalize(),Ki.copy(this.origin).sub(Bh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ka),l=Ki.dot(this.direction),a=-Ki.dot(Ka),h=Ki.lengthSq(),u=Math.abs(1-o*o),d,c,f,p;if(u>0)if(d=o*a-l,c=o*l-a,p=r*u,d>=0)if(c>=-p)if(c<=p){let x=1/u;d*=x,c*=x,f=d*(d+o*c+2*l)+c*(o*d+c+2*a)+h}else c=r,d=Math.max(0,-(o*c+l)),f=-d*d+c*(c+2*a)+h;else c=-r,d=Math.max(0,-(o*c+l)),f=-d*d+c*(c+2*a)+h;else c<=-p?(d=Math.max(0,-(-o*r+l)),c=d>0?-r:Math.min(Math.max(-r,-a),r),f=-d*d+c*(c+2*a)+h):c<=p?(d=0,c=Math.min(Math.max(-r,-a),r),f=c*(c+2*a)+h):(d=Math.max(0,-(o*r+l)),c=d>0?r:Math.min(Math.max(-r,-a),r),f=-d*d+c*(c+2*a)+h);else c=o>0?-r:r,d=Math.max(0,-(o*c+l)),f=-d*d+c*(c+2*a)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Bh).addScaledVector(Ka,c),f}intersectSphere(e,t){Ei.subVectors(e.center,this.origin);let n=Ei.dot(this.direction),s=Ei.dot(Ei)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=n-o,a=n+o;return a<0?null:l<0?this.at(a,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,l,a,h=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,c=this.origin;return h>=0?(n=(e.min.x-c.x)*h,s=(e.max.x-c.x)*h):(n=(e.max.x-c.x)*h,s=(e.min.x-c.x)*h),u>=0?(r=(e.min.y-c.y)*u,o=(e.max.y-c.y)*u):(r=(e.max.y-c.y)*u,o=(e.min.y-c.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(l=(e.min.z-c.z)*d,a=(e.max.z-c.z)*d):(l=(e.max.z-c.z)*d,a=(e.min.z-c.z)*d),n>a||l>s)||((l>n||n!==n)&&(n=l),(a<s||s!==s)&&(s=a),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ei)!==null}intersectTriangle(e,t,n,s,r){kh.subVectors(t,e),Ja.subVectors(n,e),Hh.crossVectors(kh,Ja);let o=this.direction.dot(Hh),l;if(o>0){if(s)return null;l=1}else if(o<0)l=-1,o=-o;else return null;Ki.subVectors(this.origin,e);let a=l*this.direction.dot(Ja.crossVectors(Ki,Ja));if(a<0)return null;let h=l*this.direction.dot(kh.cross(Ki));if(h<0||a+h>o)return null;let u=-l*Ki.dot(Hh);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},je=class extends on{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=$l,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Of=new rt,bs=new Ds,$a=new _n,Bf=new L,ja=new L,Qa=new L,el=new L,Gh=new L,tl=new L,kf=new L,nl=new L,N=class extends Ut{constructor(e=new bt,t=new je){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(r&&l){tl.set(0,0,0);for(let a=0,h=r.length;a<h;a++){let u=l[a],d=r[a];u!==0&&(Gh.fromBufferAttribute(d,e),o?tl.addScaledVector(Gh,u):tl.addScaledVector(Gh.sub(t),u))}t.add(tl)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$a.copy(n.boundingSphere),$a.applyMatrix4(r),bs.copy(e.ray).recast(e.near),!($a.containsPoint(bs.origin)===!1&&(bs.intersectSphere($a,Bf)===null||bs.origin.distanceToSquared(Bf)>(e.far-e.near)**2))&&(Of.copy(r).invert(),bs.copy(e.ray).applyMatrix4(Of),!(n.boundingBox!==null&&bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,bs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,l=r.index,a=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,c=r.groups,f=r.drawRange;if(l!==null)if(Array.isArray(o))for(let p=0,x=c.length;p<x;p++){let m=c[p],g=o[m.materialIndex],T=Math.max(m.start,f.start),S=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=T,R=S;v<R;v+=3){let b=l.getX(v),M=l.getX(v+1),y=l.getX(v+2);s=il(this,g,e,n,h,u,d,b,M,y),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let T=l.getX(m),S=l.getX(m+1),v=l.getX(m+2);s=il(this,o,e,n,h,u,d,T,S,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(a!==void 0)if(Array.isArray(o))for(let p=0,x=c.length;p<x;p++){let m=c[p],g=o[m.materialIndex],T=Math.max(m.start,f.start),S=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=T,R=S;v<R;v+=3){let b=v,M=v+1,y=v+2;s=il(this,g,e,n,h,u,d,b,M,y),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let T=m,S=m+1,v=m+2;s=il(this,o,e,n,h,u,d,T,S,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Fg(i,e,t,n,s,r,o,l){let a;if(e.side===rn?a=n.intersectTriangle(o,r,s,!0,l):a=n.intersectTriangle(s,r,o,e.side===Jn,l),a===null)return null;nl.copy(l),nl.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(nl);return h<t.near||h>t.far?null:{distance:h,point:nl.clone(),object:i}}function il(i,e,t,n,s,r,o,l,a,h){i.getVertexPosition(l,ja),i.getVertexPosition(a,Qa),i.getVertexPosition(h,el);let u=Fg(i,e,t,n,ja,Qa,el,kf);if(u){let d=new L;Si.getBarycoord(kf,ja,Qa,el,d),s&&(u.uv=Si.getInterpolatedAttribute(s,l,a,h,d,new pe)),r&&(u.uv1=Si.getInterpolatedAttribute(r,l,a,h,d,new pe)),o&&(u.normal=Si.getInterpolatedAttribute(o,l,a,h,d,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let c={a:l,b:a,c:h,normal:new L,materialIndex:0};Si.getNormal(ja,Qa,el,c.normal),u.face=c,u.barycoord=d}return u}var xo=new Tt,Hf=new Tt,Gf=new Tt,Og=new Tt,Vf=new rt,sl=new L,Vh=new _n,Wf=new rt,Wh=new Ds,Uo=class extends N{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=jh,this.bindMatrix=new rt,this.bindMatrixInverse=new rt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Cn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,sl),this.boundingBox.expandByPoint(sl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new _n),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,sl),this.boundingSphere.expandByPoint(sl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vh.copy(this.boundingSphere),Vh.applyMatrix4(s),e.ray.intersectsSphere(Vh)!==!1&&(Wf.copy(s).invert(),Wh.copy(e.ray).applyMatrix4(Wf),!(this.boundingBox!==null&&Wh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Wh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Tt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===jh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===zp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ye("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Hf.fromBufferAttribute(s.attributes.skinIndex,e),Gf.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(xo.copy(t),t.set(0,0,0,0)):(xo.set(...t,1),t.set(0,0,0)),xo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Gf.getComponent(r);if(o!==0){let l=Hf.getComponent(r);Vf.multiplyMatrices(n.bones[l].matrixWorld,n.boneInverses[l]),t.addScaledVector(Og.copy(xo).applyMatrix4(Vf),o)}}return t.isVector4&&(t.w=xo.w),t.applyMatrix4(this.bindMatrixInverse)}},Ir=class extends Ut{constructor(){super(),this.isBone=!0,this.type="Bone"}},Qi=class extends jt{constructor(e=null,t=1,n=1,s,r,o,l,a,h=Gt,u=Gt,d,c){super(null,o,l,a,h,u,s,r,d,c),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Xf=new rt,Bg=new rt,zo=class i{constructor(e=[],t=[]){this.uuid=kn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ye("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new rt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new rt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let l=e[r]?e[r].matrixWorld:Bg;Xf.multiplyMatrices(l,t[r]),Xf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Qi(t,e,e,Dn,Ln);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(Ye("Skeleton: No bone found with UUID:",r),o=new Ir),this.bones.push(o),this.boneInverses.push(new rt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let l=n[s];e.boneInverses.push(l.toArray())}return e}},es=class extends Ot{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},yr=new rt,qf=new rt,rl=[],Yf=new Cn,kg=new rt,yo=new N,_o=new _n,Ns=class extends N{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new es(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,kg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Cn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,yr),Yf.copy(e.boundingBox).applyMatrix4(yr),this.boundingBox.union(Yf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _n),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,yr),_o.copy(e.boundingSphere).applyMatrix4(yr),this.boundingSphere.union(_o)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let l=0;l<n.length;l++)n[l]=s[o+l]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(yo.geometry=this.geometry,yo.material=this.material,yo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_o.copy(this.boundingSphere),_o.applyMatrix4(n),e.ray.intersectsSphere(_o)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,yr),qf.multiplyMatrices(n,yr),yo.matrixWorld=qf,yo.raycast(e,rl);for(let o=0,l=rl.length;o<l;o++){let a=rl[o];a.instanceId=r,a.object=this,t.push(a)}rl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new es(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qi(new Float32Array(s*this.count),s,this.count,sc,Ln));let r=this.morphTexture.source.data.data,o=0;for(let h=0;h<n.length;h++)o+=n[h];let l=this.geometry.morphTargetsRelative?1:1-o,a=s*e;return r[a]=l,r.set(n,a+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Xh=new L,Hg=new L,Gg=new ot,ri=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Xh.subVectors(n,t).cross(Hg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Xh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Gg.getNormalMatrix(e),s=this.coplanarPoint(Xh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Es=new _n,Vg=new pe(.5,.5),ol=new L,Pr=class{constructor(e=new ri,t=new ri,n=new ri,s=new ri,r=new ri,o=new ri){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Kn,n=!1){let s=this.planes,r=e.elements,o=r[0],l=r[1],a=r[2],h=r[3],u=r[4],d=r[5],c=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],T=r[12],S=r[13],v=r[14],R=r[15];if(s[0].setComponents(h-o,f-u,g-p,R-T).normalize(),s[1].setComponents(h+o,f+u,g+p,R+T).normalize(),s[2].setComponents(h+l,f+d,g+x,R+S).normalize(),s[3].setComponents(h-l,f-d,g-x,R-S).normalize(),n)s[4].setComponents(a,c,m,v).normalize(),s[5].setComponents(h-a,f-c,g-m,R-v).normalize();else if(s[4].setComponents(h-a,f-c,g-m,R-v).normalize(),t===Kn)s[5].setComponents(h+a,f+c,g+m,R+v).normalize();else if(t===Tr)s[5].setComponents(a,c,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Es)}intersectsSprite(e){Es.center.set(0,0,0);let t=Vg.distanceTo(e.center);return Es.radius=.7071067811865476+t,Es.applyMatrix4(e.matrixWorld),this.intersectsSphere(Es)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ol.x=s.normal.x>0?e.max.x:e.min.x,ol.y=s.normal.y>0?e.max.y:e.min.y,ol.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ol)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ts=class extends on{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Il=new L,Pl=new L,Zf=new rt,vo=new Ds,al=new _n,qh=new L,Kf=new L,Us=class extends Ut{constructor(e=new bt,t=new ts){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Il.fromBufferAttribute(t,s-1),Pl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Il.distanceTo(Pl);e.setAttribute("lineDistance",new st(n,1))}else Ye("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),al.copy(n.boundingSphere),al.applyMatrix4(s),al.radius+=r,e.ray.intersectsSphere(al)===!1)return;Zf.copy(s).invert(),vo.copy(e.ray).applyMatrix4(Zf);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),a=l*l,h=this.isLineSegments?2:1,u=n.index,c=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=f,m=p-1;x<m;x+=h){let g=u.getX(x),T=u.getX(x+1),S=ll(this,e,vo,a,g,T,x);S&&t.push(S)}if(this.isLineLoop){let x=u.getX(p-1),m=u.getX(f),g=ll(this,e,vo,a,x,m,p-1);g&&t.push(g)}}else{let f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let x=f,m=p-1;x<m;x+=h){let g=ll(this,e,vo,a,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=ll(this,e,vo,a,p-1,f,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function ll(i,e,t,n,s,r,o){let l=i.geometry.attributes.position;if(Il.fromBufferAttribute(l,s),Pl.fromBufferAttribute(l,r),t.distanceSqToSegment(Il,Pl,qh,Kf)>n)return;qh.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(qh);if(!(h<e.near||h>e.far))return{distance:h,point:Kf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Jf=new L,$f=new L,zs=class extends Us{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Jf.fromBufferAttribute(t,s),$f.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Jf.distanceTo($f);e.setAttribute("lineDistance",new st(n,1))}else Ye("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Fo=class extends Us{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Lr=class extends on{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},jf=new rt,su=new Ds,cl=new _n,hl=new L,Oo=class extends Ut{constructor(e=new bt,t=new Lr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),cl.copy(n.boundingSphere),cl.applyMatrix4(s),cl.radius+=r,e.ray.intersectsSphere(cl)===!1)return;jf.copy(s).invert(),su.copy(e.ray).applyMatrix4(jf);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),a=l*l,h=n.index,d=n.attributes.position;if(h!==null){let c=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let p=c,x=f;p<x;p++){let m=h.getX(p);hl.fromBufferAttribute(d,m),Qf(hl,m,a,s,e,t,this)}}else{let c=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let p=c,x=f;p<x;p++)hl.fromBufferAttribute(d,p),Qf(hl,p,a,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Qf(i,e,t,n,s,r,o){let l=su.distanceSqToPoint(i);if(l<t){let a=new L;su.closestPointToPoint(i,a),a.applyMatrix4(n);let h=s.ray.origin.distanceTo(a);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(l),point:a,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Bo=class extends jt{constructor(e=[],t=os,n,s,r,o,l,a,h,u){super(e,t,n,s,r,o,l,a,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ai=class extends jt{constructor(e,t,n,s,r,o,l,a,h){super(e,t,n,s,r,o,l,a,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ri=class extends jt{constructor(e,t,n=Qn,s,r,o,l=Gt,a=Gt,h,u=li,d=1){if(u!==li&&u!==as)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let c={width:e,height:t,depth:d};super(c,s,r,o,l,a,u,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ar(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ll=class extends Ri{constructor(e,t=Qn,n=os,s,r,o=Gt,l=Gt,a,h=li){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,l,a,h),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ko=class extends jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},pt=class i extends bt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let a=[],h=[],u=[],d=[],c=0,f=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(a),this.setAttribute("position",new st(h,3)),this.setAttribute("normal",new st(u,3)),this.setAttribute("uv",new st(d,2));function p(x,m,g,T,S,v,R,b,M,y,w){let I=v/M,P=R/y,U=v/2,q=R/2,ne=b/2,H=M+1,j=y+1,J=0,le=0,ye=new L;for(let Me=0;Me<j;Me++){let ve=Me*P-q;for(let re=0;re<H;re++){let D=re*I-U;ye[x]=D*T,ye[m]=ve*S,ye[g]=ne,h.push(ye.x,ye.y,ye.z),ye[x]=0,ye[m]=0,ye[g]=b>0?1:-1,u.push(ye.x,ye.y,ye.z),d.push(re/M),d.push(1-Me/y),J+=1}}for(let Me=0;Me<y;Me++)for(let ve=0;ve<M;ve++){let re=c+ve+H*Me,D=c+ve+H*(Me+1),z=c+(ve+1)+H*(Me+1),se=c+(ve+1)+H*Me;a.push(re,D,se),a.push(D,z,se),le+=6}l.addGroup(f,le,w),f+=le,c+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},ns=class i extends bt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],l=[],a=[],h=[],u=t/2,d=Math.PI/2*e,c=t,f=2*d+c,p=n*2+r,x=s+1,m=new L,g=new L;for(let T=0;T<=p;T++){let S=0,v=0,R=0,b=0;if(T<=n){let w=T/n,I=w*Math.PI/2;v=-u-e*Math.cos(I),R=e*Math.sin(I),b=-e*Math.cos(I),S=w*d}else if(T<=n+r){let w=(T-n)/r;v=-u+w*t,R=e,b=0,S=d+w*c}else{let w=(T-n-r)/n,I=w*Math.PI/2;v=u+e*Math.sin(I),R=e*Math.cos(I),b=e*Math.sin(I),S=d+c+w*d}let M=Math.max(0,Math.min(1,S/f)),y=0;T===0?y=.5/s:T===p&&(y=-.5/s);for(let w=0;w<=s;w++){let I=w/s,P=I*Math.PI*2,U=Math.sin(P),q=Math.cos(P);g.x=-R*q,g.y=v,g.z=R*U,l.push(g.x,g.y,g.z),m.set(-R*q,b,R*U),m.normalize(),a.push(m.x,m.y,m.z),h.push(I+y,M)}if(T>0){let w=(T-1)*x;for(let I=0;I<s;I++){let P=w+I,U=w+I+1,q=T*x+I,ne=T*x+I+1;o.push(P,U,q),o.push(U,ne,q)}}}this.setIndex(o),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(a,3)),this.setAttribute("uv",new st(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Hn=class i extends bt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],l=[],a=[],h=new L,u=new pe;o.push(0,0,0),l.push(0,0,1),a.push(.5,.5);for(let d=0,c=3;d<=t;d++,c+=3){let f=n+d/t*s;h.x=e*Math.cos(f),h.y=e*Math.sin(f),o.push(h.x,h.y,h.z),l.push(0,0,1),u.x=(o[c]/e+1)/2,u.y=(o[c+1]/e+1)/2,a.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new st(o,3)),this.setAttribute("normal",new st(l,3)),this.setAttribute("uv",new st(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ge=class i extends bt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,l=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:l,thetaLength:a};let h=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],c=[],f=[],p=0,x=[],m=n/2,g=0;T(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new st(d,3)),this.setAttribute("normal",new st(c,3)),this.setAttribute("uv",new st(f,2));function T(){let v=new L,R=new L,b=0,M=(t-e)/n;for(let y=0;y<=r;y++){let w=[],I=y/r,P=I*(t-e)+e;for(let U=0;U<=s;U++){let q=U/s,ne=q*a+l,H=Math.sin(ne),j=Math.cos(ne);R.x=P*H,R.y=-I*n+m,R.z=P*j,d.push(R.x,R.y,R.z),v.set(H,M,j).normalize(),c.push(v.x,v.y,v.z),f.push(q,1-I),w.push(p++)}x.push(w)}for(let y=0;y<s;y++)for(let w=0;w<r;w++){let I=x[w][y],P=x[w+1][y],U=x[w+1][y+1],q=x[w][y+1];(e>0||w!==0)&&(u.push(I,P,q),b+=3),(t>0||w!==r-1)&&(u.push(P,U,q),b+=3)}h.addGroup(g,b,0),g+=b}function S(v){let R=p,b=new pe,M=new L,y=0,w=v===!0?e:t,I=v===!0?1:-1;for(let U=1;U<=s;U++)d.push(0,m*I,0),c.push(0,I,0),f.push(.5,.5),p++;let P=p;for(let U=0;U<=s;U++){let ne=U/s*a+l,H=Math.cos(ne),j=Math.sin(ne);M.x=w*j,M.y=m*I,M.z=w*H,d.push(M.x,M.y,M.z),c.push(0,I,0),b.x=H*.5+.5,b.y=j*.5*I+.5,f.push(b.x,b.y),p++}for(let U=0;U<s;U++){let q=R+U,ne=P+U;v===!0?u.push(ne,ne+1,q):u.push(ne+1,ne,q),y+=3}h.addGroup(g,y,v===!0?1:2),g+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},en=class i extends Ge{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,l=Math.PI*2){super(0,e,t,n,s,r,o,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Dr=class i extends bt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];l(s),h(n),u(),this.setAttribute("position",new st(r,3)),this.setAttribute("normal",new st(r.slice(),3)),this.setAttribute("uv",new st(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(T){let S=new L,v=new L,R=new L;for(let b=0;b<t.length;b+=3)f(t[b+0],S),f(t[b+1],v),f(t[b+2],R),a(S,v,R,T)}function a(T,S,v,R){let b=R+1,M=[];for(let y=0;y<=b;y++){M[y]=[];let w=T.clone().lerp(v,y/b),I=S.clone().lerp(v,y/b),P=b-y;for(let U=0;U<=P;U++)U===0&&y===b?M[y][U]=w:M[y][U]=w.clone().lerp(I,U/P)}for(let y=0;y<b;y++)for(let w=0;w<2*(b-y)-1;w++){let I=Math.floor(w/2);w%2===0?(c(M[y][I+1]),c(M[y+1][I]),c(M[y][I])):(c(M[y][I+1]),c(M[y+1][I+1]),c(M[y+1][I]))}}function h(T){let S=new L;for(let v=0;v<r.length;v+=3)S.x=r[v+0],S.y=r[v+1],S.z=r[v+2],S.normalize().multiplyScalar(T),r[v+0]=S.x,r[v+1]=S.y,r[v+2]=S.z}function u(){let T=new L;for(let S=0;S<r.length;S+=3){T.x=r[S+0],T.y=r[S+1],T.z=r[S+2];let v=m(T)/2/Math.PI+.5,R=g(T)/Math.PI+.5;o.push(v,1-R)}p(),d()}function d(){for(let T=0;T<o.length;T+=6){let S=o[T+0],v=o[T+2],R=o[T+4],b=Math.max(S,v,R),M=Math.min(S,v,R);b>.9&&M<.1&&(S<.2&&(o[T+0]+=1),v<.2&&(o[T+2]+=1),R<.2&&(o[T+4]+=1))}}function c(T){r.push(T.x,T.y,T.z)}function f(T,S){let v=T*3;S.x=e[v+0],S.y=e[v+1],S.z=e[v+2]}function p(){let T=new L,S=new L,v=new L,R=new L,b=new pe,M=new pe,y=new pe;for(let w=0,I=0;w<r.length;w+=9,I+=6){T.set(r[w+0],r[w+1],r[w+2]),S.set(r[w+3],r[w+4],r[w+5]),v.set(r[w+6],r[w+7],r[w+8]),b.set(o[I+0],o[I+1]),M.set(o[I+2],o[I+3]),y.set(o[I+4],o[I+5]),R.copy(T).add(S).add(v).divideScalar(3);let P=m(R);x(b,I+0,T,P),x(M,I+2,S,P),x(y,I+4,v,P)}}function x(T,S,v,R){R<0&&T.x===1&&(o[S]=T.x-1),v.x===0&&v.z===0&&(o[S]=R/2/Math.PI+.5)}function m(T){return Math.atan2(T.z,-T.x)}function g(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Fs=class i extends Dr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var In=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ye("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let l=0,a=r-1,h;for(;l<=a;)if(s=Math.floor(l+(a-l)/2),h=n[s]-o,h<0)l=s+1;else if(h>0)a=s-1;else{a=s;break}if(s=a,n[s]===o)return s/(r-1);let u=n[s],c=n[s+1]-u,f=(o-u)/c;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),l=this.getPoint(r),a=t||(o.isVector2?new pe:new L);return a.copy(l).sub(o).normalize(),a}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,s=[],r=[],o=[],l=new L,a=new rt;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new L)}r[0]=new L,o[0]=new L;let h=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),c=Math.abs(s[0].z);u<=h&&(h=u,n.set(1,0,0)),d<=h&&(h=d,n.set(0,1,0)),c<=h&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),l.crossVectors(s[f-1],s[f]),l.length()>Number.EPSILON){l.normalize();let p=Math.acos(ht(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(a.makeRotationAxis(l,p))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(ht(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(l.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(a.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Nr=class extends In{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,l=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=l,this.aRotation=a}getPoint(e,t=new pe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+e*r,a=this.aX+this.xRadius*Math.cos(l),h=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),c=a-this.aX,f=h-this.aY;a=c*u-f*d+this.aX,h=c*d+f*u+this.aY}return n.set(a,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Dl=class extends Nr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ru(){let i=0,e=0,t=0,n=0;function s(r,o,l,a){i=r,e=l,t=-3*r+3*o-2*l-a,n=2*r-2*o+l+a}return{initCatmullRom:function(r,o,l,a,h){s(o,l,h*(l-r),h*(a-o))},initNonuniformCatmullRom:function(r,o,l,a,h,u,d){let c=(o-r)/h-(l-r)/(h+u)+(l-o)/u,f=(l-o)/u-(a-o)/(u+d)+(a-l)/d;c*=u,f*=u,s(o,l,c,f)},calc:function(r){let o=r*r,l=o*r;return i+e*r+t*o+n*l}}}var ep=new L,tp=new L,Yh=new Ru,Zh=new Ru,Kh=new Ru,Nl=class extends In{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,l=Math.floor(o),a=o-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:a===0&&l===r-1&&(l=r-2,a=1);let h,u;this.closed||l>0?h=s[(l-1)%r]:(tp.subVectors(s[0],s[1]).add(s[0]),h=tp);let d=s[l%r],c=s[(l+1)%r];if(this.closed||l+2<r?u=s[(l+2)%r]:(ep.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=ep),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(h.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(c),f),m=Math.pow(c.distanceToSquared(u),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Yh.initNonuniformCatmullRom(h.x,d.x,c.x,u.x,p,x,m),Zh.initNonuniformCatmullRom(h.y,d.y,c.y,u.y,p,x,m),Kh.initNonuniformCatmullRom(h.z,d.z,c.z,u.z,p,x,m)}else this.curveType==="catmullrom"&&(Yh.initCatmullRom(h.x,d.x,c.x,u.x,this.tension),Zh.initCatmullRom(h.y,d.y,c.y,u.y,this.tension),Kh.initCatmullRom(h.z,d.z,c.z,u.z,this.tension));return n.set(Yh.calc(a),Zh.calc(a),Kh.calc(a)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function np(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,l=i*i,a=i*l;return(2*t-2*n+r+o)*a+(-3*t+3*n-2*r-o)*l+r*i+t}function Wg(i,e){let t=1-i;return t*t*e}function Xg(i,e){return 2*(1-i)*i*e}function qg(i,e){return i*i*e}function To(i,e,t,n){return Wg(i,e)+Xg(i,t)+qg(i,n)}function Yg(i,e){let t=1-i;return t*t*t*e}function Zg(i,e){let t=1-i;return 3*t*t*i*e}function Kg(i,e){return 3*(1-i)*i*i*e}function Jg(i,e){return i*i*i*e}function So(i,e,t,n,s){return Yg(i,e)+Zg(i,t)+Kg(i,n)+Jg(i,s)}var Ho=class extends In{constructor(e=new pe,t=new pe,n=new pe,s=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new pe){let n=t,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(So(e,s.x,r.x,o.x,l.x),So(e,s.y,r.y,o.y,l.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ul=class extends In{constructor(e=new L,t=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(So(e,s.x,r.x,o.x,l.x),So(e,s.y,r.y,o.y,l.y),So(e,s.z,r.z,o.z,l.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Go=class extends In{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zl=class extends In{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vo=class extends In{constructor(e=new pe,t=new pe,n=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new pe){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(To(e,s.x,r.x,o.x),To(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fl=class extends In{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(To(e,s.x,r.x,o.x),To(e,s.y,r.y,o.y),To(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wo=class extends In{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),l=r-o,a=s[o===0?o:o-1],h=s[o],u=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(np(l,a.x,h.x,u.x,d.x),np(l,a.y,h.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new pe().fromArray(s))}return this}},ru=Object.freeze({__proto__:null,ArcCurve:Dl,CatmullRomCurve3:Nl,CubicBezierCurve:Ho,CubicBezierCurve3:Ul,EllipseCurve:Nr,LineCurve:Go,LineCurve3:zl,QuadraticBezierCurve:Vo,QuadraticBezierCurve3:Fl,SplineCurve:Wo}),Ol=class extends In{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ru[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,l=this.curves[r],a=l.getLength(),h=a===0?0:1-o/a;return l.getPointAt(h,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],l=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,a=o.getPoints(l);for(let h=0;h<a.length;h++){let u=a[h];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new ru[s.type]().fromJSON(s))}return this}},Xo=class extends Ol{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Go(this.currentPoint.clone(),new pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Vo(this.currentPoint.clone(),new pe(e,t),new pe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let l=new Ho(this.currentPoint.clone(),new pe(e,t),new pe(n,s),new pe(r,o));return this.curves.push(l),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Wo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let l=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(e+l,t+a,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,l,a){let h=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+h,t+u,n,s,r,o,l,a),this}absellipse(e,t,n,s,r,o,l,a){let h=new Nr(e,t,n,s,r,o,l,a);if(this.curves.length>0){let d=h.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(h);let u=h.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ur=class extends Xo{constructor(e){super(e),this.uuid=kn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Xo().fromJSON(s))}return this}};function $g(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=jp(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let l,a,h;if(n&&(r=nx(i,e,r,t)),i.length>80*t){l=i[0],a=i[1];let u=l,d=a;for(let c=t;c<s;c+=t){let f=i[c],p=i[c+1];f<l&&(l=f),p<a&&(a=p),f>u&&(u=f),p>d&&(d=p)}h=Math.max(u-l,d-a),h=h!==0?32767/h:0}return qo(r,o,t,l,a,h,0),o}function jp(i,e,t,n,s){let r;if(s===fx(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=ip(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=ip(o/n|0,i[o],i[o+1],r);return r&&zr(r,r.next)&&(Zo(r),r=r.next),r}function Os(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(zr(t,t.next)||Ht(t.prev,t,t.next)===0)){if(Zo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function qo(i,e,t,n,s,r,o){if(!i)return;!o&&r&&ax(i,n,s,r);let l=i;for(;i.prev!==i.next;){let a=i.prev,h=i.next;if(r?Qg(i,n,s,r):jg(i)){e.push(a.i,i.i,h.i),Zo(i),i=h.next,l=h.next;continue}if(i=h,i===l){o?o===1?(i=ex(Os(i),e),qo(i,e,t,n,s,r,2)):o===2&&tx(i,e,t,n,s,r):qo(Os(i),e,t,n,s,r,1);break}}}function jg(i){let e=i.prev,t=i,n=i.next;if(Ht(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,l=e.y,a=t.y,h=n.y,u=Math.min(s,r,o),d=Math.min(l,a,h),c=Math.max(s,r,o),f=Math.max(l,a,h),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=c&&p.y>=d&&p.y<=f&&Mo(s,l,r,a,o,h,p.x,p.y)&&Ht(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Qg(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Ht(s,r,o)>=0)return!1;let l=s.x,a=r.x,h=o.x,u=s.y,d=r.y,c=o.y,f=Math.min(l,a,h),p=Math.min(u,d,c),x=Math.max(l,a,h),m=Math.max(u,d,c),g=ou(f,p,e,t,n),T=ou(x,m,e,t,n),S=i.prevZ,v=i.nextZ;for(;S&&S.z>=g&&v&&v.z<=T;){if(S.x>=f&&S.x<=x&&S.y>=p&&S.y<=m&&S!==s&&S!==o&&Mo(l,u,a,d,h,c,S.x,S.y)&&Ht(S.prev,S,S.next)>=0||(S=S.prevZ,v.x>=f&&v.x<=x&&v.y>=p&&v.y<=m&&v!==s&&v!==o&&Mo(l,u,a,d,h,c,v.x,v.y)&&Ht(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;S&&S.z>=g;){if(S.x>=f&&S.x<=x&&S.y>=p&&S.y<=m&&S!==s&&S!==o&&Mo(l,u,a,d,h,c,S.x,S.y)&&Ht(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;v&&v.z<=T;){if(v.x>=f&&v.x<=x&&v.y>=p&&v.y<=m&&v!==s&&v!==o&&Mo(l,u,a,d,h,c,v.x,v.y)&&Ht(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function ex(i,e){let t=i;do{let n=t.prev,s=t.next.next;!zr(n,s)&&em(n,t,t.next,s)&&Yo(n,s)&&Yo(s,n)&&(e.push(n.i,t.i,s.i),Zo(t),Zo(t.next),t=i=s),t=t.next}while(t!==i);return Os(t)}function tx(i,e,t,n,s,r){let o=i;do{let l=o.next.next;for(;l!==o.prev;){if(o.i!==l.i&&hx(o,l)){let a=tm(o,l);o=Os(o,o.next),a=Os(a,a.next),qo(o,e,t,n,s,r,0),qo(a,e,t,n,s,r,0);return}l=l.next}o=o.next}while(o!==i)}function nx(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let l=e[r]*n,a=r<o-1?e[r+1]*n:i.length,h=jp(i,l,a,n,!1);h===h.next&&(h.steiner=!0),s.push(cx(h))}s.sort(ix);for(let r=0;r<s.length;r++)t=sx(s[r],t);return t}function ix(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function sx(i,e){let t=rx(i,e);if(!t)return e;let n=tm(t,i);return Os(n,n.next),Os(t,t.next)}function rx(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(zr(i,t))return t;do{if(zr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,o=t.x<t.next.x?t:t.next,d===n))return o}t=t.next}while(t!==e);if(!o)return null;let l=o,a=o.x,h=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=a&&n!==t.x&&Qp(s<h?n:r,s,a,h,s<h?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);Yo(t,i)&&(d<u||d===u&&(t.x>o.x||t.x===o.x&&ox(o,t)))&&(o=t,u=d)}t=t.next}while(t!==l);return o}function ox(i,e){return Ht(i.prev,i,e.prev)<0&&Ht(e.next,i,i.next)<0}function ax(i,e,t,n){let s=i;do s.z===0&&(s.z=ou(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,lx(s)}function lx(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,l=0;for(let h=0;h<t&&(l++,o=o.nextZ,!!o);h++);let a=t;for(;l>0||a>0&&o;)l!==0&&(a===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,l--):(s=o,o=o.nextZ,a--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function ou(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function cx(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Qp(i,e,t,n,s,r,o,l){return(s-o)*(e-l)>=(i-o)*(r-l)&&(i-o)*(n-l)>=(t-o)*(e-l)&&(t-o)*(r-l)>=(s-o)*(n-l)}function Mo(i,e,t,n,s,r,o,l){return!(i===o&&e===l)&&Qp(i,e,t,n,s,r,o,l)}function hx(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!ux(i,e)&&(Yo(i,e)&&Yo(e,i)&&dx(i,e)&&(Ht(i.prev,i,e.prev)||Ht(i,e.prev,e))||zr(i,e)&&Ht(i.prev,i,i.next)>0&&Ht(e.prev,e,e.next)>0)}function Ht(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function zr(i,e){return i.x===e.x&&i.y===e.y}function em(i,e,t,n){let s=dl(Ht(i,e,t)),r=dl(Ht(i,e,n)),o=dl(Ht(t,n,i)),l=dl(Ht(t,n,e));return!!(s!==r&&o!==l||s===0&&ul(i,t,e)||r===0&&ul(i,n,e)||o===0&&ul(t,i,n)||l===0&&ul(t,e,n))}function ul(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function dl(i){return i>0?1:i<0?-1:0}function ux(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&em(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Yo(i,e){return Ht(i.prev,i,i.next)<0?Ht(i,e,i.next)>=0&&Ht(i,i.prev,e)>=0:Ht(i,e,i.prev)<0||Ht(i,i.next,e)<0}function dx(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function tm(i,e){let t=au(i.i,i.x,i.y),n=au(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function ip(i,e,t,n){let s=au(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Zo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function au(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function fx(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var lu=class{static triangulate(e,t,n=2){return $g(e,t,n)}},Ss=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];sp(e),rp(n,e);let o=e.length;t.forEach(sp);for(let a=0;a<t.length;a++)s.push(o),o+=t[a].length,rp(n,t[a]);let l=lu.triangulate(n,s);for(let a=0;a<l.length;a+=3)r.push(l.slice(a,a+3));return r}};function sp(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function rp(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ko=class i extends bt{constructor(e=new Ur([new pe(.5,.5),new pe(-.5,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let l=0,a=e.length;l<a;l++){let h=e[l];o(h)}this.setAttribute("position",new st(s,3)),this.setAttribute("uv",new st(r,2)),this.computeVertexNormals();function o(l){let a=[],h=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,c=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,T=t.UVGenerator!==void 0?t.UVGenerator:px,S,v=!1,R,b,M,y;if(g){S=g.getSpacedPoints(u),v=!0,c=!1;let B=g.isCatmullRomCurve3?g.closed:!1;R=g.computeFrenetFrames(u,B),b=new L,M=new L,y=new L}c||(m=0,f=0,p=0,x=0);let w=l.extractPoints(h),I=w.shape,P=w.holes;if(!Ss.isClockWise(I)){I=I.reverse();for(let B=0,Q=P.length;B<Q;B++){let $=P[B];Ss.isClockWise($)&&(P[B]=$.reverse())}}function q(B){let $=10000000000000001e-36,he=B[0];for(let ge=1;ge<=B.length;ge++){let xe=ge%B.length,Fe=B[xe],Ve=Fe.x-he.x,Be=Fe.y-he.y,E=Ve*Ve+Be*Be,X=Math.max(Math.abs(Fe.x),Math.abs(Fe.y),Math.abs(he.x),Math.abs(he.y)),ee=$*X*X;if(E<=ee){B.splice(xe,1),ge--;continue}he=Fe}}q(I),P.forEach(q);let ne=P.length,H=I;for(let B=0;B<ne;B++){let Q=P[B];I=I.concat(Q)}function j(B,Q,$){return Q||et("ExtrudeGeometry: vec does not exist"),B.clone().addScaledVector(Q,$)}let J=I.length;function le(B,Q,$){let he,ge,xe,Fe=B.x-Q.x,Ve=B.y-Q.y,Be=$.x-B.x,E=$.y-B.y,X=Fe*Fe+Ve*Ve,ee=Fe*E-Ve*Be;if(Math.abs(ee)>Number.EPSILON){let A=Math.sqrt(X),_=Math.sqrt(Be*Be+E*E),F=Q.x-Ve/A,V=Q.y+Fe/A,ie=$.x-E/_,be=$.y+Be/_,Te=((ie-F)*E-(be-V)*Be)/(Fe*E-Ve*Be);he=F+Fe*Te-B.x,ge=V+Ve*Te-B.y;let oe=he*he+ge*ge;if(oe<=2)return new pe(he,ge);xe=Math.sqrt(oe/2)}else{let A=!1;Fe>Number.EPSILON?Be>Number.EPSILON&&(A=!0):Fe<-Number.EPSILON?Be<-Number.EPSILON&&(A=!0):Math.sign(Ve)===Math.sign(E)&&(A=!0),A?(he=-Ve,ge=Fe,xe=Math.sqrt(X)):(he=Fe,ge=Ve,xe=Math.sqrt(X/2))}return new pe(he/xe,ge/xe)}let ye=[];for(let B=0,Q=H.length,$=Q-1,he=B+1;B<Q;B++,$++,he++)$===Q&&($=0),he===Q&&(he=0),ye[B]=le(H[B],H[$],H[he]);let Me=[],ve,re=ye.concat();for(let B=0,Q=ne;B<Q;B++){let $=P[B];ve=[];for(let he=0,ge=$.length,xe=ge-1,Fe=he+1;he<ge;he++,xe++,Fe++)xe===ge&&(xe=0),Fe===ge&&(Fe=0),ve[he]=le($[he],$[xe],$[Fe]);Me.push(ve),re=re.concat(ve)}let D;if(m===0)D=Ss.triangulateShape(H,P);else{let B=[],Q=[];for(let $=0;$<m;$++){let he=$/m,ge=f*Math.cos(he*Math.PI/2),xe=p*Math.sin(he*Math.PI/2)+x;for(let Fe=0,Ve=H.length;Fe<Ve;Fe++){let Be=j(H[Fe],ye[Fe],xe);we(Be.x,Be.y,-ge),he===0&&B.push(Be)}for(let Fe=0,Ve=ne;Fe<Ve;Fe++){let Be=P[Fe];ve=Me[Fe];let E=[];for(let X=0,ee=Be.length;X<ee;X++){let A=j(Be[X],ve[X],xe);we(A.x,A.y,-ge),he===0&&E.push(A)}he===0&&Q.push(E)}}D=Ss.triangulateShape(B,Q)}let z=D.length,se=p+x;for(let B=0;B<J;B++){let Q=c?j(I[B],re[B],se):I[B];v?(M.copy(R.normals[0]).multiplyScalar(Q.x),b.copy(R.binormals[0]).multiplyScalar(Q.y),y.copy(S[0]).add(M).add(b),we(y.x,y.y,y.z)):we(Q.x,Q.y,0)}for(let B=1;B<=u;B++)for(let Q=0;Q<J;Q++){let $=c?j(I[Q],re[Q],se):I[Q];v?(M.copy(R.normals[B]).multiplyScalar($.x),b.copy(R.binormals[B]).multiplyScalar($.y),y.copy(S[B]).add(M).add(b),we(y.x,y.y,y.z)):we($.x,$.y,d/u*B)}for(let B=m-1;B>=0;B--){let Q=B/m,$=f*Math.cos(Q*Math.PI/2),he=p*Math.sin(Q*Math.PI/2)+x;for(let ge=0,xe=H.length;ge<xe;ge++){let Fe=j(H[ge],ye[ge],he);we(Fe.x,Fe.y,d+$)}for(let ge=0,xe=P.length;ge<xe;ge++){let Fe=P[ge];ve=Me[ge];for(let Ve=0,Be=Fe.length;Ve<Be;Ve++){let E=j(Fe[Ve],ve[Ve],he);v?we(E.x,E.y+S[u-1].y,S[u-1].x+$):we(E.x,E.y,d+$)}}}G(),ce();function G(){let B=s.length/3;if(c){let Q=0,$=J*Q;for(let he=0;he<z;he++){let ge=D[he];Se(ge[2]+$,ge[1]+$,ge[0]+$)}Q=u+m*2,$=J*Q;for(let he=0;he<z;he++){let ge=D[he];Se(ge[0]+$,ge[1]+$,ge[2]+$)}}else{for(let Q=0;Q<z;Q++){let $=D[Q];Se($[2],$[1],$[0])}for(let Q=0;Q<z;Q++){let $=D[Q];Se($[0]+J*u,$[1]+J*u,$[2]+J*u)}}n.addGroup(B,s.length/3-B,0)}function ce(){let B=s.length/3,Q=0;ae(H,Q),Q+=H.length;for(let $=0,he=P.length;$<he;$++){let ge=P[$];ae(ge,Q),Q+=ge.length}n.addGroup(B,s.length/3-B,1)}function ae(B,Q){let $=B.length;for(;--$>=0;){let he=$,ge=$-1;ge<0&&(ge=B.length-1);for(let xe=0,Fe=u+m*2;xe<Fe;xe++){let Ve=J*xe,Be=J*(xe+1),E=Q+he+Ve,X=Q+ge+Ve,ee=Q+ge+Be,A=Q+he+Be;Y(E,X,ee,A)}}}function we(B,Q,$){a.push(B),a.push(Q),a.push($)}function Se(B,Q,$){me(B),me(Q),me($);let he=s.length/3,ge=T.generateTopUV(n,s,he-3,he-2,he-1);W(ge[0]),W(ge[1]),W(ge[2])}function Y(B,Q,$,he){me(B),me(Q),me(he),me(Q),me($),me(he);let ge=s.length/3,xe=T.generateSideWallUV(n,s,ge-6,ge-3,ge-2,ge-1);W(xe[0]),W(xe[1]),W(xe[3]),W(xe[1]),W(xe[2]),W(xe[3])}function me(B){s.push(a[B*3+0]),s.push(a[B*3+1]),s.push(a[B*3+2])}function W(B){r.push(B.x),r.push(B.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return mx(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let l=t[e.shapes[r]];n.push(l)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ru[s.type]().fromJSON(s)),new i(n,e.options)}},px={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],l=e[n*3],a=e[n*3+1],h=e[s*3],u=e[s*3+1];return[new pe(r,o),new pe(l,a),new pe(h,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],l=e[t*3+1],a=e[t*3+2],h=e[n*3],u=e[n*3+1],d=e[n*3+2],c=e[s*3],f=e[s*3+1],p=e[s*3+2],x=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(l-u)<Math.abs(o-h)?[new pe(o,1-a),new pe(h,1-d),new pe(c,1-p),new pe(x,1-g)]:[new pe(l,1-a),new pe(u,1-d),new pe(f,1-p),new pe(m,1-g)]}};function mx(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ci=class i extends Dr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Jo=class i extends bt{constructor(e=[new pe(0,-.5),new pe(.5,0),new pe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ht(s,0,Math.PI*2);let r=[],o=[],l=[],a=[],h=[],u=1/t,d=new L,c=new pe,f=new L,p=new L,x=new L,m=0,g=0;for(let T=0;T<=e.length-1;T++)switch(T){case 0:m=e[T+1].x-e[T].x,g=e[T+1].y-e[T].y,f.x=g*1,f.y=-m,f.z=g*0,x.copy(f),f.normalize(),a.push(f.x,f.y,f.z);break;case e.length-1:a.push(x.x,x.y,x.z);break;default:m=e[T+1].x-e[T].x,g=e[T+1].y-e[T].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),a.push(f.x,f.y,f.z),x.copy(p)}for(let T=0;T<=t;T++){let S=n+T*u*s,v=Math.sin(S),R=Math.cos(S);for(let b=0;b<=e.length-1;b++){d.x=e[b].x*v,d.y=e[b].y,d.z=e[b].x*R,o.push(d.x,d.y,d.z),c.x=T/t,c.y=b/(e.length-1),l.push(c.x,c.y);let M=a[3*b+0]*v,y=a[3*b+1],w=a[3*b+0]*R;h.push(M,y,w)}}for(let T=0;T<t;T++)for(let S=0;S<e.length-1;S++){let v=S+T*e.length,R=v,b=v+e.length,M=v+e.length+1,y=v+1;r.push(R,b,y),r.push(M,y,b)}this.setIndex(r),this.setAttribute("position",new st(o,3)),this.setAttribute("uv",new st(l,2)),this.setAttribute("normal",new st(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},yn=class i extends Dr{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},is=class i extends bt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,l=Math.floor(n),a=Math.floor(s),h=l+1,u=a+1,d=e/l,c=t/a,f=[],p=[],x=[],m=[];for(let g=0;g<u;g++){let T=g*c-o;for(let S=0;S<h;S++){let v=S*d-r;p.push(v,-T,0),x.push(0,0,1),m.push(S/l),m.push(1-g/a)}}for(let g=0;g<a;g++)for(let T=0;T<l;T++){let S=T+h*g,v=T+h*(g+1),R=T+1+h*(g+1),b=T+1+h*g;f.push(S,v,b),f.push(v,R,b)}this.setIndex(f),this.setAttribute("position",new st(p,3)),this.setAttribute("normal",new st(x,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Pn=class i extends bt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let l=[],a=[],h=[],u=[],d=e,c=(t-e)/s,f=new L,p=new pe;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let g=r+m/n*o;f.x=d*Math.cos(g),f.y=d*Math.sin(g),a.push(f.x,f.y,f.z),h.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,u.push(p.x,p.y)}d+=c}for(let x=0;x<s;x++){let m=x*(n+1);for(let g=0;g<n;g++){let T=g+m,S=T,v=T+n+1,R=T+n+2,b=T+1;l.push(S,v,b),l.push(v,R,b)}}this.setIndex(l),this.setAttribute("position",new st(a,3)),this.setAttribute("normal",new st(h,3)),this.setAttribute("uv",new st(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var tt=class i extends bt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let a=Math.min(o+l,Math.PI),h=0,u=[],d=new L,c=new L,f=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let T=[],S=g/n,v=o+S*l,R=e*Math.cos(v),b=Math.sqrt(e*e-R*R),M=0;g===0&&o===0?M=.5/t:g===n&&a===Math.PI&&(M=-.5/t);for(let y=0;y<=t;y++){let w=y/t,I=s+w*r;d.x=-b*Math.cos(I),d.y=R,d.z=b*Math.sin(I),p.push(d.x,d.y,d.z),c.copy(d).normalize(),x.push(c.x,c.y,c.z),m.push(w+M,1-S),T.push(h++)}u.push(T)}for(let g=0;g<n;g++)for(let T=0;T<t;T++){let S=u[g][T+1],v=u[g][T],R=u[g+1][T],b=u[g+1][T+1];(g!==0||o>0)&&f.push(S,v,b),(g!==n-1||a<Math.PI)&&f.push(v,R,b)}this.setIndex(f),this.setAttribute("position",new st(p,3)),this.setAttribute("normal",new st(x,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Pt=class i extends bt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let a=[],h=[],u=[],d=[],c=new L,f=new L,p=new L;for(let x=0;x<=n;x++){let m=o+x/n*l;for(let g=0;g<=s;g++){let T=g/s*r;f.x=(e+t*Math.cos(m))*Math.cos(T),f.y=(e+t*Math.cos(m))*Math.sin(T),f.z=t*Math.sin(m),h.push(f.x,f.y,f.z),c.x=e*Math.cos(T),c.y=e*Math.sin(T),p.subVectors(f,c).normalize(),u.push(p.x,p.y,p.z),d.push(g/s),d.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,T=(s+1)*(x-1)+m-1,S=(s+1)*(x-1)+m,v=(s+1)*x+m;a.push(g,T,v),a.push(T,S,v)}this.setIndex(a),this.setAttribute("position",new st(h,3)),this.setAttribute("normal",new st(u,3)),this.setAttribute("uv",new st(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};function Ys(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(op(s))s.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(op(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function fn(i){let e={};for(let t=0;t<i.length;t++){let n=Ys(i[t]);for(let s in n)e[s]=n[s]}return e}function op(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function gx(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Cu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}var ei={clone:Ys,merge:fn},xx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nt=class extends on{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xx,this.fragmentShader=yx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ys(e.uniforms),this.uniformsGroups=gx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Re().setHex(s.value);break;case"v2":this.uniforms[n].value=new pe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Tt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ot().fromArray(s.value);break;case"m4":this.uniforms[n].value=new rt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Fr=class extends Nt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},at=class extends on{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wr,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},vn=class extends at{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ht(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Re(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Re(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Re(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Bs=class extends on{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Re(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wr,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var $o=class extends on{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wr,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=$l,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Bl=class extends on{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Op,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},kl=class extends on{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function fl(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function _x(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function ap(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let l=t[r]*e;for(let a=0;a!==e;++a)s[o++]=i[l+a]}return s}function vx(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var ui=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let a=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let l=n+o>>>1;e<t[l]?o=l:n=l+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Hl=class extends ui{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:eu,endingEnd:eu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,l=s[r],a=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case tu:r=e,l=2*t-n;break;case nu:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=n}if(a===void 0)switch(this.getSettings_().endingEnd){case tu:o=e,a=2*n-t;break;case nu:o=1,a=n+s[1]-s[0];break;default:o=e-1,a=t}let h=(n-t)*.5,u=this.valueSize;this._weightPrev=h/(t-l),this._weightNext=h/(a-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,h=a-l,u=this._offsetPrev,d=this._offsetNext,c=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),x=p*p,m=x*p,g=-c*m+2*c*x-c*p,T=(1+c)*m+(-1.5-2*c)*x+(-.5+c)*p+1,S=(-1-f)*m+(1.5+f)*x+.5*p,v=f*m-f*x;for(let R=0;R!==l;++R)r[R]=g*o[u+R]+T*o[h+R]+S*o[a+R]+v*o[d+R];return r}},Gl=class extends ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,h=a-l,u=(n-t)/(s-t),d=1-u;for(let c=0;c!==l;++c)r[c]=o[h+c]*d+o[a+c]*u;return r}},Vl=class extends ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Wl=class extends ui{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,h=a-l,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(n-t)/(s-t),x=1-p;for(let m=0;m!==l;++m)r[m]=o[h+m]*x+o[a+m]*p;return r}let c=l*2,f=e-1;for(let p=0;p!==l;++p){let x=o[h+p],m=o[a+p],g=f*c+p*2,T=d[g],S=d[g+1],v=e*c+p*2,R=u[v],b=u[v+1],M=(n-t)/(s-t),y,w,I,P,U;for(let q=0;q<8;q++){y=M*M,w=y*M,I=1-M,P=I*I,U=P*I;let H=U*t+3*P*M*T+3*I*y*R+w*s-n;if(Math.abs(H)<1e-10)break;let j=3*P*(T-t)+6*I*M*(R-T)+3*y*(s-R);if(Math.abs(j)<1e-10)break;M=M-H/j,M=Math.max(0,Math.min(1,M))}r[p]=U*x+3*P*M*S+3*I*y*b+w*m}return r}},Mn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=fl(t,this.TimeBufferType),this.values=fl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:fl(e.times,Array),values:fl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Vl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Wl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Cs:t=this.InterpolantFactoryMethodDiscrete;break;case Is:t=this.InterpolantFactoryMethodLinear;break;case gl:t=this.InterpolantFactoryMethodSmooth;break;case Qh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ye("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cs;case this.InterpolantFactoryMethodLinear:return Is;case this.InterpolantFactoryMethodSmooth:return gl;case this.InterpolantFactoryMethodBezier:return Qh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(et("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(et("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let l=0;l!==r;l++){let a=n[l];if(typeof a=="number"&&isNaN(a)){et("KeyframeTrack: Time is not a valid number.",this,l,a),e=!1;break}if(o!==null&&o>a){et("KeyframeTrack: Out of order keys.",this,l,a,o),e=!1;break}o=a}if(s!==void 0&&og(s))for(let l=0,a=s.length;l!==a;++l){let h=s[l];if(isNaN(h)){et("KeyframeTrack: Value is not a valid number.",this,l,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===gl,r=e.length-1,o=1;for(let l=1;l<r;++l){let a=!1,h=e[l],u=e[l+1];if(h!==u&&(l!==1||h!==e[0]))if(s)a=!0;else{let d=l*n,c=d-n,f=d+n;for(let p=0;p!==n;++p){let x=t[d+p];if(x!==t[c+p]||x!==t[f+p]){a=!0;break}}}if(a){if(l!==o){e[o]=e[l];let d=l*n,c=o*n;for(let f=0;f!==n;++f)t[c+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let l=r*n,a=o*n,h=0;h!==n;++h)t[a+h]=t[l+h];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Mn.prototype.ValueTypeName="";Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=Is;var Ii=class extends Mn{constructor(e,t,n){super(e,t,n)}};Ii.prototype.ValueTypeName="bool";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=Cs;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var jo=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}};jo.prototype.ValueTypeName="color";var Pi=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}};Pi.prototype.ValueTypeName="number";var Xl=class extends ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=(n-t)/(s-t),h=e*l;for(let u=h+l;h!==u;h+=4)un.slerpFlat(r,0,o,h-l,o,h,a);return r}},Li=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Xl(this.times,this.values,this.getValueSize(),e)}};Li.prototype.ValueTypeName="quaternion";Li.prototype.InterpolantFactoryMethodSmooth=void 0;var Di=class extends Mn{constructor(e,t,n){super(e,t,n)}};Di.prototype.ValueTypeName="string";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=Cs;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}};ss.prototype.ValueTypeName="vector";var Qo=class{constructor(e="",t=-1,n=[],s=Fp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=kn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,l=n.length;o!==l;++o)t.push(bx(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Mn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let l=0;l<r;l++){let a=[],h=[];a.push((l+r-1)%r,l,(l+1)%r),h.push(0,1,0);let u=_x(a);a=ap(a,1,u),h=ap(h,1,u),!s&&a[0]===0&&(a.push(r),h.push(h[0])),o.push(new Pi(".morphTargetInfluences["+t[l].name+"]",a,h).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let l=0,a=e.length;l<a;l++){let h=e[l],u=h.name.match(r);if(u&&u.length>1){let d=u[1],c=s[d];c||(s[d]=c=[]),c.push(h)}}let o=[];for(let l in s)o.push(this.CreateFromMorphTargetSequence(l,s[l],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Mx(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Pi;case"vector":case"vector2":case"vector3":case"vector4":return ss;case"color":return jo;case"quaternion":return Li;case"bool":case"boolean":return Ii;case"string":return Di}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function bx(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Mx(i.type);if(i.times===void 0){let t=[],n=[];vx(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var oi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(lp(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!lp(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function lp(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch(e){return!1}}var ql=class{constructor(e,t,n){let s=this,r=!1,o=0,l=0,a,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){l++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,l),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),a?a(u):u},this.setURLModifier=function(u){return a=u,this},this.addHandler=function(u,d){return h.push(u,d),this},this.removeHandler=function(u){let d=h.indexOf(u);return d!==-1&&h.splice(d,2),this},this.getHandler=function(u){for(let d=0,c=h.length;d<c;d+=2){let f=h[d],p=h[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},nm=new ql,di=class{constructor(e){this.manager=e!==void 0?e:nm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};di.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ti={},cu=class extends Error{constructor(e,t){super(e),this.response=t}},Or=class extends di{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=oi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Ti[e]!==void 0){Ti[e].push({onLoad:t,onProgress:n,onError:s});return}Ti[e]=[],Ti[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),l=this.mimeType,a=this.responseType;fetch(o).then(h=>{if(h.status===200||h.status===0){if(h.status===0&&Ye("FileLoader: HTTP Status 0 received."),typeof ReadableStream=="undefined"||h.body===void 0||h.body.getReader===void 0)return h;let u=Ti[e],d=h.body.getReader(),c=h.headers.get("X-File-Size")||h.headers.get("Content-Length"),f=c?parseInt(c):0,p=f!==0,x=0,m=new ReadableStream({start(g){T();function T(){d.read().then(({done:S,value:v})=>{if(S)g.close();else{x+=v.byteLength;let R=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let b=0,M=u.length;b<M;b++){let y=u[b];y.onProgress&&y.onProgress(R)}g.enqueue(v),T()}},S=>{g.error(S)})}}});return new Response(m)}else throw new cu(`fetch for "${h.url}" responded with ${h.status}: ${h.statusText}`,h)}).then(h=>{switch(a){case"arraybuffer":return h.arrayBuffer();case"blob":return h.blob();case"document":return h.text().then(u=>new DOMParser().parseFromString(u,l));case"json":return h.json();default:if(l==="")return h.text();{let d=/charset="?([^;"\s]*)"?/i.exec(l),c=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(c);return h.arrayBuffer().then(p=>f.decode(p))}}}).then(h=>{oi.add(`file:${e}`,h);let u=Ti[e];delete Ti[e];for(let d=0,c=u.length;d<c;d++){let f=u[d];f.onLoad&&f.onLoad(h)}}).catch(h=>{let u=Ti[e];if(u===void 0)throw this.manager.itemError(e),h;delete Ti[e];for(let d=0,c=u.length;d<c;d++){let f=u[d];f.onError&&f.onError(h)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var _r=new WeakMap,Yl=class extends di{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=oi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let d=_r.get(o);d===void 0&&(d=[],_r.set(o,d)),d.push({onLoad:t,onError:s})}return o}let l=Sr("img");function a(){u(),t&&t(this);let d=_r.get(this)||[];for(let c=0;c<d.length;c++){let f=d[c];f.onLoad&&f.onLoad(this)}_r.delete(this),r.manager.itemEnd(e)}function h(d){u(),s&&s(d),oi.remove(`image:${e}`);let c=_r.get(this)||[];for(let f=0;f<c.length;f++){let p=c[f];p.onError&&p.onError(d)}_r.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){l.removeEventListener("load",a,!1),l.removeEventListener("error",h,!1)}return l.addEventListener("load",a,!1),l.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),oi.add(`image:${e}`,l),r.manager.itemStart(e),l.src=e,l}};var ea=class extends di{constructor(e){super(e)}load(e,t,n,s){let r=new jt,o=new Yl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(l){r.image=l,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},ks=class extends Ut{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ta=class extends ks{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Re(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Jh=new rt,cp=new L,hp=new L,na=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.mapType=En,this.map=null,this.mapPass=null,this.matrix=new rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pr,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new Tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;cp.setFromMatrixPosition(e.matrixWorld),t.position.copy(cp),hp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(hp),t.updateMatrixWorld(),Jh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jh,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===Tr||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Jh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},pl=new L,ml=new un,si=new L,ia=class extends Ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=Kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(pl,ml,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pl,ml,si.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(pl,ml,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pl,ml,si.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ji=new L,up=new pe,dp=new pe,$t=class extends ia{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ps*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(bo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ps*2*Math.atan(Math.tan(bo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ji.x,Ji.y).multiplyScalar(-e/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ji.x,Ji.y).multiplyScalar(-e/Ji.z)}getViewSize(e,t){return this.getViewBounds(e,up,dp),t.subVectors(dp,up)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(bo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/a,t-=o.offsetY*n/h,s*=o.width/a,n*=o.height/h}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},hu=class extends na{constructor(){super(new $t(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ps*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},sa=class extends ks{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new hu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},uu=class extends na{constructor(){super(new $t(90,1,.5,500)),this.isPointLightShadow=!0}},Hs=class extends ks{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new uu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},fi=class extends ia{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,l=s+t,a=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,l-=u*this.view.offsetY,a=l-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},du=class extends na{constructor(){super(new fi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rs=class extends ks{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.shadow=new du}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ni=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var $h=new WeakMap,ra=class extends di{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap=="undefined"&&Ye("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch=="undefined"&&Ye("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=oi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(h=>{$h.has(o)===!0?(s&&s($h.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(h),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let l={};l.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",l.headers=this.requestHeader,l.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let a=fetch(e,l).then(function(h){return h.blob()}).then(function(h){return createImageBitmap(h,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(h){oi.add(`image-bitmap:${e}`,h),t&&t(h),r.manager.itemEnd(e)}).catch(function(h){s&&s(h),$h.set(a,h),oi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});oi.add(`image-bitmap:${e}`,a),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var vr=-90,Mr=1,Zl=class extends Ut{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $t(vr,Mr,e,t);s.layers=this.layers,this.add(s);let r=new $t(vr,Mr,e,t);r.layers=this.layers,this.add(r);let o=new $t(vr,Mr,e,t);o.layers=this.layers,this.add(o);let l=new $t(vr,Mr,e,t);l.layers=this.layers,this.add(l);let a=new $t(vr,Mr,e,t);a.layers=this.layers,this.add(a);let h=new $t(vr,Mr,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,l,a]=t;for(let h of t)this.remove(h);if(e===Kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===Tr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,a,h,u]=this.children,d=e.getRenderTarget(),c=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,c,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Kl=class extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},oa=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Ex.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Ex(){this._document.hidden===!1&&this.reset()}var Iu="\\[\\]\\.:\\/",Tx=new RegExp("["+Iu+"]","g"),Pu="[^"+Iu+"]",Sx="[^"+Iu.replace("\\.","")+"]",wx=/((?:WC+[\/:])*)/.source.replace("WC",Pu),Ax=/(WCOD+)?/.source.replace("WCOD",Sx),Rx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pu),Cx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pu),Ix=new RegExp("^"+wx+Ax+Rx+Cx+"$"),Px=["material","materials","bones","map"],fu=class{constructor(e,t,n){let s=n||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},It=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Tx,"")}static parseTrackName(e){let t=Ix.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Px.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===t||l.uuid===t)return l;let a=n(l.children);if(a)return a}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){et("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){et("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===h){h=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){et("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){et("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){et("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let o=e[s];if(o===void 0){let h=t.nodeName;et("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=fu;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ZE=new Float32Array(1);var Gs=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=ht(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(ht(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Fu=class Fu{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Fu.prototype.isMatrix2=!0;var pu=Fu;function Lu(i,e,t,n){let s=Lx(n);switch(t){case Eu:return i*e;case sc:return i*e/s.components*s.byteLength;case rc:return i*e/s.components*s.byteLength;case ls:return i*e*2/s.components*s.byteLength;case oc:return i*e*2/s.components*s.byteLength;case Tu:return i*e*3/s.components*s.byteLength;case Dn:return i*e*4/s.components*s.byteLength;case ac:return i*e*4/s.components*s.byteLength;case pa:case ma:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ga:case xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cc:case uc:return Math.max(i,16)*Math.max(e,8)/4;case lc:case hc:return Math.max(i,8)*Math.max(e,8)/2;case dc:case fc:case mc:case gc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case pc:case ya:case xc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _c:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case vc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Mc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case bc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ec:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Tc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Sc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case wc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ac:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Rc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Cc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ic:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Pc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Lc:case Dc:case Nc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Uc:case zc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case _a:case Fc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Lx(i){switch(i){case En:case _u:return{byteLength:1,components:1};case Hr:case vu:case dn:return{byteLength:2,components:1};case nc:case ic:return{byteLength:2,components:4};case Qn:case tc:case Ln:return{byteLength:4,components:1};case Mu:case bu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"185"}}));typeof window!="undefined"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="185");function Sm(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Nx(i){let e=new WeakMap;function t(l,a){let h=l.array,u=l.usage,d=h.byteLength,c=i.createBuffer();i.bindBuffer(a,c),i.bufferData(a,h,u),l.onUploadCallback();let f;if(h instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array!="undefined"&&h instanceof Float16Array)f=i.HALF_FLOAT;else if(h instanceof Uint16Array)l.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=i.SHORT;else if(h instanceof Uint32Array)f=i.UNSIGNED_INT;else if(h instanceof Int32Array)f=i.INT;else if(h instanceof Int8Array)f=i.BYTE;else if(h instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:c,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,a,h){let u=a.array,d=a.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort((f,p)=>f.start-p.start);let c=0;for(let f=1;f<d.length;f++){let p=d[c],x=d[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++c,d[c]=x)}d.length=c+1;for(let f=0,p=d.length;f<p;f++){let x=d[f];i.bufferSubData(h,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}a.clearUpdateRanges()}a.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let a=e.get(l);a&&(i.deleteBuffer(a.buffer),e.delete(l))}function o(l,a){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,a));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,a),h.version=l.version}}return{get:s,remove:r,update:o}}var Ux=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zx=`#ifdef USE_ALPHAHASH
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
#endif`,Fx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ox=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hx=`#ifdef USE_AOMAP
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
#endif`,Gx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vx=`#ifdef USE_BATCHING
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
#endif`,Wx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zx=`#ifdef USE_IRIDESCENCE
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
#endif`,Kx=`#ifdef USE_BUMPMAP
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
#endif`,Jx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$x=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ey=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ty=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ny=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,iy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,sy=`#define PI 3.141592653589793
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
} // validated`,ry=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,oy=`vec3 transformedNormal = objectNormal;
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
#endif`,ay=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ly=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,uy="gl_FragColor = linearToOutputTexel( gl_FragColor );",dy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fy=`#ifdef USE_ENVMAP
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
#endif`,py=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,my=`#ifdef USE_ENVMAP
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
#endif`,gy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xy=`#ifdef USE_ENVMAP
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
#endif`,yy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_y=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,My=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,by=`#ifdef USE_GRADIENTMAP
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
}`,Ey=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ty=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ay=`#ifdef USE_ENVMAP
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
#endif`,Ry=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Iy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Py=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ly=`PhysicalMaterial material;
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
#endif`,Dy=`uniform sampler2D dfgLUT;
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
}`,Ny=`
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
#endif`,Uy=`#if defined( RE_IndirectDiffuse )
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
#endif`,zy=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fy=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Oy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,By=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ky=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xy=`#if defined( USE_POINTS_UV )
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
#endif`,qy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ky=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Jy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$y=`#ifdef USE_MORPHTARGETS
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
#endif`,jy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,e_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,t_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,s_=`#ifdef USE_NORMALMAP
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
#endif`,r_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,o_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,a_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,l_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,c_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,h_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,u_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,d_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,f_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,p_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,m_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,g_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,x_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,__=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,v_=`float getShadowMask() {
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
}`,M_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,b_=`#ifdef USE_SKINNING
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
#endif`,E_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,T_=`#ifdef USE_SKINNING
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
#endif`,S_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,w_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,A_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,R_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,C_=`#ifdef USE_TRANSMISSION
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
#endif`,I_=`#ifdef USE_TRANSMISSION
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
#endif`,P_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,U_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,z_=`uniform sampler2D t2D;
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
}`,F_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,B_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H_=`#include <common>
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
}`,G_=`#if DEPTH_PACKING == 3200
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
}`,V_=`#define DISTANCE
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
}`,W_=`#define DISTANCE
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
}`,X_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,q_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y_=`uniform float scale;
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
}`,Z_=`uniform vec3 diffuse;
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
}`,K_=`#include <common>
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
}`,J_=`uniform vec3 diffuse;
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
}`,$_=`#define LAMBERT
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
}`,j_=`#define LAMBERT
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
}`,Q_=`#define MATCAP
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
}`,ev=`#define MATCAP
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
}`,tv=`#define NORMAL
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
}`,nv=`#define NORMAL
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
}`,iv=`#define PHONG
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
}`,sv=`#define PHONG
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
}`,rv=`#define STANDARD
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
}`,ov=`#define STANDARD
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
}`,av=`#define TOON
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
}`,lv=`#define TOON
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
}`,cv=`uniform float size;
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
}`,hv=`uniform vec3 diffuse;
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
}`,uv=`#include <common>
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
}`,dv=`uniform vec3 color;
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
}`,fv=`uniform float rotation;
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
}`,pv=`uniform vec3 diffuse;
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
}`,mt={alphahash_fragment:Ux,alphahash_pars_fragment:zx,alphamap_fragment:Fx,alphamap_pars_fragment:Ox,alphatest_fragment:Bx,alphatest_pars_fragment:kx,aomap_fragment:Hx,aomap_pars_fragment:Gx,batching_pars_vertex:Vx,batching_vertex:Wx,begin_vertex:Xx,beginnormal_vertex:qx,bsdfs:Yx,iridescence_fragment:Zx,bumpmap_pars_fragment:Kx,clipping_planes_fragment:Jx,clipping_planes_pars_fragment:$x,clipping_planes_pars_vertex:jx,clipping_planes_vertex:Qx,color_fragment:ey,color_pars_fragment:ty,color_pars_vertex:ny,color_vertex:iy,common:sy,cube_uv_reflection_fragment:ry,defaultnormal_vertex:oy,displacementmap_pars_vertex:ay,displacementmap_vertex:ly,emissivemap_fragment:cy,emissivemap_pars_fragment:hy,colorspace_fragment:uy,colorspace_pars_fragment:dy,envmap_fragment:fy,envmap_common_pars_fragment:py,envmap_pars_fragment:my,envmap_pars_vertex:gy,envmap_physical_pars_fragment:Ay,envmap_vertex:xy,fog_vertex:yy,fog_pars_vertex:_y,fog_fragment:vy,fog_pars_fragment:My,gradientmap_pars_fragment:by,lightmap_pars_fragment:Ey,lights_lambert_fragment:Ty,lights_lambert_pars_fragment:Sy,lights_pars_begin:wy,lights_toon_fragment:Ry,lights_toon_pars_fragment:Cy,lights_phong_fragment:Iy,lights_phong_pars_fragment:Py,lights_physical_fragment:Ly,lights_physical_pars_fragment:Dy,lights_fragment_begin:Ny,lights_fragment_maps:Uy,lights_fragment_end:zy,lightprobes_pars_fragment:Fy,logdepthbuf_fragment:Oy,logdepthbuf_pars_fragment:By,logdepthbuf_pars_vertex:ky,logdepthbuf_vertex:Hy,map_fragment:Gy,map_pars_fragment:Vy,map_particle_fragment:Wy,map_particle_pars_fragment:Xy,metalnessmap_fragment:qy,metalnessmap_pars_fragment:Yy,morphinstance_vertex:Zy,morphcolor_vertex:Ky,morphnormal_vertex:Jy,morphtarget_pars_vertex:$y,morphtarget_vertex:jy,normal_fragment_begin:Qy,normal_fragment_maps:e_,normal_pars_fragment:t_,normal_pars_vertex:n_,normal_vertex:i_,normalmap_pars_fragment:s_,clearcoat_normal_fragment_begin:r_,clearcoat_normal_fragment_maps:o_,clearcoat_pars_fragment:a_,iridescence_pars_fragment:l_,opaque_fragment:c_,packing:h_,premultiplied_alpha_fragment:u_,project_vertex:d_,dithering_fragment:f_,dithering_pars_fragment:p_,roughnessmap_fragment:m_,roughnessmap_pars_fragment:g_,shadowmap_pars_fragment:x_,shadowmap_pars_vertex:y_,shadowmap_vertex:__,shadowmask_pars_fragment:v_,skinbase_vertex:M_,skinning_pars_vertex:b_,skinning_vertex:E_,skinnormal_vertex:T_,specularmap_fragment:S_,specularmap_pars_fragment:w_,tonemapping_fragment:A_,tonemapping_pars_fragment:R_,transmission_fragment:C_,transmission_pars_fragment:I_,uv_pars_fragment:P_,uv_pars_vertex:L_,uv_vertex:D_,worldpos_vertex:N_,background_vert:U_,background_frag:z_,backgroundCube_vert:F_,backgroundCube_frag:O_,cube_vert:B_,cube_frag:k_,depth_vert:H_,depth_frag:G_,distance_vert:V_,distance_frag:W_,equirect_vert:X_,equirect_frag:q_,linedashed_vert:Y_,linedashed_frag:Z_,meshbasic_vert:K_,meshbasic_frag:J_,meshlambert_vert:$_,meshlambert_frag:j_,meshmatcap_vert:Q_,meshmatcap_frag:ev,meshnormal_vert:tv,meshnormal_frag:nv,meshphong_vert:iv,meshphong_frag:sv,meshphysical_vert:rv,meshphysical_frag:ov,meshtoon_vert:av,meshtoon_frag:lv,points_vert:cv,points_frag:hv,shadow_vert:uv,shadow_frag:dv,sprite_vert:fv,sprite_frag:pv},De={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new L},probesMax:{value:new L},probesResolution:{value:new L}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},mi={basic:{uniforms:fn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:fn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Re(0)},envMapIntensity:{value:1}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:fn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:fn([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:fn([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new Re(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:fn([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:fn([De.points,De.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:fn([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:fn([De.common,De.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:fn([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:fn([De.sprite,De.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distance:{uniforms:fn([De.common,De.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distance_vert,fragmentShader:mt.distance_frag},shadow:{uniforms:fn([De.lights,De.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};mi.physical={uniforms:fn([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};var kc={r:0,b:0,g:0},mv=new rt,wm=new ot;wm.set(-1,0,0,0,1,0,0,0,1);function gv(i,e,t,n,s,r){let o=new Re(0),l=s===!0?0:1,a,h,u=null,d=0,c=null;function f(T){let S=T.isScene===!0?T.background:null;if(S&&S.isTexture){let v=T.backgroundBlurriness>0;S=e.get(S,v)}return S}function p(T){let S=!1,v=f(T);v===null?m(o,l):v&&v.isColor&&(m(v,1),S=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(T,S){let v=f(S);v&&(v.isCubeTexture||v.mapping===fa)?(h===void 0&&(h=new N(new pt(1,1,1),new Nt({name:"BackgroundCubeMaterial",uniforms:Ys(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,b,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=v,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(mv.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(wm),h.material.toneMapped=ft.getTransfer(v.colorSpace)!==Mt,(u!==v||d!==v.version||c!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,c=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(a===void 0&&(a=new N(new is(2,2),new Nt({name:"BackgroundMaterial",uniforms:Ys(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=v,a.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,a.material.toneMapped=ft.getTransfer(v.colorSpace)!==Mt,v.matrixAutoUpdate===!0&&v.updateMatrix(),a.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||c!==i.toneMapping)&&(a.material.needsUpdate=!0,u=v,d=v.version,c=i.toneMapping),a.layers.enableAll(),T.unshift(a,a.geometry,a.material,0,0,null))}function m(T,S){T.getRGB(kc,Cu(i)),t.buffers.color.setClear(kc.r,kc.g,kc.b,S,r)}function g(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0)}return{getClearColor:function(){return o},setClearColor:function(T,S=1){o.set(T),l=S,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,m(o,l)},render:p,addToRenderList:x,dispose:g}}function xv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=c(null),r=s,o=!1;function l(P,U,q,ne,H){let j=!1,J=d(P,ne,q,U);r!==J&&(r=J,h(r.object)),j=f(P,ne,q,H),j&&p(P,ne,q,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,v(P,U,q,ne),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function a(){return i.createVertexArray()}function h(P){return i.bindVertexArray(P)}function u(P){return i.deleteVertexArray(P)}function d(P,U,q,ne){let H=ne.wireframe===!0,j=n[U.id];j===void 0&&(j={},n[U.id]=j);let J=P.isInstancedMesh===!0?P.id:0,le=j[J];le===void 0&&(le={},j[J]=le);let ye=le[q.id];ye===void 0&&(ye={},le[q.id]=ye);let Me=ye[H];return Me===void 0&&(Me=c(a()),ye[H]=Me),Me}function c(P){let U=[],q=[],ne=[];for(let H=0;H<t;H++)U[H]=0,q[H]=0,ne[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:q,attributeDivisors:ne,object:P,attributes:{},index:null}}function f(P,U,q,ne){let H=r.attributes,j=U.attributes,J=0,le=q.getAttributes();for(let ye in le)if(le[ye].location>=0){let ve=H[ye],re=j[ye];if(re===void 0&&(ye==="instanceMatrix"&&P.instanceMatrix&&(re=P.instanceMatrix),ye==="instanceColor"&&P.instanceColor&&(re=P.instanceColor)),ve===void 0||ve.attribute!==re||re&&ve.data!==re.data)return!0;J++}return r.attributesNum!==J||r.index!==ne}function p(P,U,q,ne){let H={},j=U.attributes,J=0,le=q.getAttributes();for(let ye in le)if(le[ye].location>=0){let ve=j[ye];ve===void 0&&(ye==="instanceMatrix"&&P.instanceMatrix&&(ve=P.instanceMatrix),ye==="instanceColor"&&P.instanceColor&&(ve=P.instanceColor));let re={};re.attribute=ve,ve&&ve.data&&(re.data=ve.data),H[ye]=re,J++}r.attributes=H,r.attributesNum=J,r.index=ne}function x(){let P=r.newAttributes;for(let U=0,q=P.length;U<q;U++)P[U]=0}function m(P){g(P,0)}function g(P,U){let q=r.newAttributes,ne=r.enabledAttributes,H=r.attributeDivisors;q[P]=1,ne[P]===0&&(i.enableVertexAttribArray(P),ne[P]=1),H[P]!==U&&(i.vertexAttribDivisor(P,U),H[P]=U)}function T(){let P=r.newAttributes,U=r.enabledAttributes;for(let q=0,ne=U.length;q<ne;q++)U[q]!==P[q]&&(i.disableVertexAttribArray(q),U[q]=0)}function S(P,U,q,ne,H,j,J){J===!0?i.vertexAttribIPointer(P,U,q,H,j):i.vertexAttribPointer(P,U,q,ne,H,j)}function v(P,U,q,ne){x();let H=ne.attributes,j=q.getAttributes(),J=U.defaultAttributeValues;for(let le in j){let ye=j[le];if(ye.location>=0){let Me=H[le];if(Me===void 0&&(le==="instanceMatrix"&&P.instanceMatrix&&(Me=P.instanceMatrix),le==="instanceColor"&&P.instanceColor&&(Me=P.instanceColor)),Me!==void 0){let ve=Me.normalized,re=Me.itemSize,D=e.get(Me);if(D===void 0)continue;let z=D.buffer,se=D.type,G=D.bytesPerElement,ce=se===i.INT||se===i.UNSIGNED_INT||Me.gpuType===tc;if(Me.isInterleavedBufferAttribute){let ae=Me.data,we=ae.stride,Se=Me.offset;if(ae.isInstancedInterleavedBuffer){for(let Y=0;Y<ye.locationSize;Y++)g(ye.location+Y,ae.meshPerAttribute);P.isInstancedMesh!==!0&&ne._maxInstanceCount===void 0&&(ne._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Y=0;Y<ye.locationSize;Y++)m(ye.location+Y);i.bindBuffer(i.ARRAY_BUFFER,z);for(let Y=0;Y<ye.locationSize;Y++)S(ye.location+Y,re/ye.locationSize,se,ve,we*G,(Se+re/ye.locationSize*Y)*G,ce)}else{if(Me.isInstancedBufferAttribute){for(let ae=0;ae<ye.locationSize;ae++)g(ye.location+ae,Me.meshPerAttribute);P.isInstancedMesh!==!0&&ne._maxInstanceCount===void 0&&(ne._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let ae=0;ae<ye.locationSize;ae++)m(ye.location+ae);i.bindBuffer(i.ARRAY_BUFFER,z);for(let ae=0;ae<ye.locationSize;ae++)S(ye.location+ae,re/ye.locationSize,se,ve,re*G,re/ye.locationSize*ae*G,ce)}}else if(J!==void 0){let ve=J[le];if(ve!==void 0)switch(ve.length){case 2:i.vertexAttrib2fv(ye.location,ve);break;case 3:i.vertexAttrib3fv(ye.location,ve);break;case 4:i.vertexAttrib4fv(ye.location,ve);break;default:i.vertexAttrib1fv(ye.location,ve)}}}}T()}function R(){w();for(let P in n){let U=n[P];for(let q in U){let ne=U[q];for(let H in ne){let j=ne[H];for(let J in j)u(j[J].object),delete j[J];delete ne[H]}}delete n[P]}}function b(P){if(n[P.id]===void 0)return;let U=n[P.id];for(let q in U){let ne=U[q];for(let H in ne){let j=ne[H];for(let J in j)u(j[J].object),delete j[J];delete ne[H]}}delete n[P.id]}function M(P){for(let U in n){let q=n[U];for(let ne in q){let H=q[ne];if(H[P.id]===void 0)continue;let j=H[P.id];for(let J in j)u(j[J].object),delete j[J];delete H[P.id]}}}function y(P){for(let U in n){let q=n[U],ne=P.isInstancedMesh===!0?P.id:0,H=q[ne];if(H!==void 0){for(let j in H){let J=H[j];for(let le in J)u(J[le].object),delete J[le];delete H[j]}delete q[ne],Object.keys(q).length===0&&delete n[U]}}}function w(){I(),o=!0,r!==s&&(r=s,h(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:w,resetDefaultState:I,dispose:R,releaseStatesOfGeometry:b,releaseStatesOfObject:y,releaseStatesOfProgram:M,initAttributes:x,enableAttribute:m,disableUnusedAttributes:T}}function yv(i,e,t){let n;function s(a){n=a}function r(a,h){i.drawArrays(n,a,h),t.update(h,n,1)}function o(a,h,u){u!==0&&(i.drawArraysInstanced(n,a,h,u),t.update(h,n,u))}function l(a,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,h,0,u);let c=0;for(let f=0;f<u;f++)c+=h[f];t.update(c,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function _v(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let M=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(M){return!(M!==Dn&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(M){let y=M===dn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==En&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&M!==Ln&&!y)}function a(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",u=a(h);u!==h&&(Ye("WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let d=t.logarithmicDepthBuffer===!0,c=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&c===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:l,precision:h,logarithmicDepthBuffer:d,reversedDepthBuffer:c,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:T,maxVaryings:S,maxFragmentUniforms:v,maxSamples:R,samples:b}}function vv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ri,l=new ot,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(d,c){let f=d.length!==0||c||n!==0||s;return s=c,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,c){t=u(d,c,0)},this.setState=function(d,c,f){let p=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,g=i.get(d);if(!s||p===null||p.length===0||r&&!m)r?u(null):h();else{let T=r?0:n,S=T*4,v=g.clippingState||null;a.value=v,v=u(p,c,S,f);for(let R=0;R!==S;++R)v[R]=t[R];g.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=T}};function h(){a.value!==t&&(a.value=t,a.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,c,f,p){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=a.value,p!==!0||m===null){let g=f+x*4,T=c.matrixWorldInverse;l.getNormalMatrix(T),(m===null||m.length<g)&&(m=new Float32Array(g));for(let S=0,v=f;S!==x;++S,v+=4)o.copy(d[S]).applyMatrix4(T,l),o.normal.toArray(m,v),m[v+3]=o.constant}a.value=m,a.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var hs=4,im=[.125,.215,.35,.446,.526,.582],Zs=20,Mv=256,Ma=new fi,sm=new Re,Ou=null,Bu=0,ku=0,Hu=!1,bv=new L,Gc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:l=bv}=r;Ou=this._renderer.getRenderTarget(),Bu=this._renderer.getActiveCubeFace(),ku=this._renderer.getActiveMipmapLevel(),Hu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,n,s,a,l),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=am(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=om(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Ou,Bu,ku),this._renderer.xr.enabled=Hu,e.scissorTest=!1,Xr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===os||e.mapping===Xs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ou=this._renderer.getRenderTarget(),Bu=this._renderer.getActiveCubeFace(),ku=this._renderer.getActiveMipmapLevel(),Hu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Zt,minFilter:Zt,generateMipmaps:!1,type:dn,format:Dn,colorSpace:xn,depthBuffer:!1},s=rm(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=rm(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Ev(r)),this._blurMaterial=Sv(r,e,t),this._ggxMaterial=Tv(r,e,t)}return s}_compileMaterial(e){let t=new N(new bt,e);this._renderer.compile(t,Ma)}_sceneToCubeUV(e,t,n,s,r){let a=new $t(90,1,t,n),h=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,c=d.autoClear,f=d.toneMapping;d.getClearColor(sm),d.toneMapping=$n,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new N(new pt,new je({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,m=x.material,g=!1,T=e.background;T?T.isColor&&(m.color.copy(T),e.background=null,g=!0):(m.color.copy(sm),g=!0);for(let S=0;S<6;S++){let v=S%3;v===0?(a.up.set(0,h[S],0),a.position.set(r.x,r.y,r.z),a.lookAt(r.x+u[S],r.y,r.z)):v===1?(a.up.set(0,0,h[S]),a.position.set(r.x,r.y,r.z),a.lookAt(r.x,r.y+u[S],r.z)):(a.up.set(0,h[S],0),a.position.set(r.x,r.y,r.z),a.lookAt(r.x,r.y,r.z+u[S]));let R=this._cubeSize;Xr(s,v*R,S>2?R:0,R,R),d.setRenderTarget(s),g&&d.render(x,a),d.render(e,a)}d.toneMapping=f,d.autoClear=c,e.background=T}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===os||e.mapping===Xs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=am()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=om());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let l=r.uniforms;l.envMap.value=e;let a=this._cubeSize;Xr(t,0,0,3*a,2*a),n.setRenderTarget(t),n.render(o,Ma)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,l=this._lodMeshes[n];l.material=o;let a=o.uniforms,h=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),d=Math.sqrt(h*h-u*u),c=0+h*1.25,f=d*c,{_lodMax:p}=this,x=this._sizeLods[n],m=3*x*(n>p-hs?n-p+hs:0),g=4*(this._cubeSize-x);a.envMap.value=e.texture,a.roughness.value=f,a.mipInt.value=p-t,Xr(r,m,g,3*x,2*x),s.setRenderTarget(r),s.render(l,Ma),a.envMap.value=r.texture,a.roughness.value=0,a.mipInt.value=p-n,Xr(e,m,g,3*x,2*x),s.setRenderTarget(e),s.render(l,Ma)}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,l){let a=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&et("blur direction must be either latitudinal or longitudinal!");let u=3,d=this._lodMeshes[s];d.material=h;let c=h.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Zs-1),x=r/p,m=isFinite(r)?1+Math.floor(u*x):Zs;m>Zs&&Ye(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Zs}`);let g=[],T=0;for(let M=0;M<Zs;++M){let y=M/x,w=Math.exp(-y*y/2);g.push(w),M===0?T+=w:M<m&&(T+=2*w)}for(let M=0;M<g.length;M++)g[M]=g[M]/T;c.envMap.value=e.texture,c.samples.value=m,c.weights.value=g,c.latitudinal.value=o==="latitudinal",l&&(c.poleAxis.value=l);let{_lodMax:S}=this;c.dTheta.value=p,c.mipInt.value=S-n;let v=this._sizeLods[s],R=3*v*(s>S-hs?s-S+hs:0),b=4*(this._cubeSize-v);Xr(t,R,b,3*v,2*v),a.setRenderTarget(t),a.render(d,Ma)}};function Ev(i){let e=[],t=[],n=[],s=i,r=i-hs+1+im.length;for(let o=0;o<r;o++){let l=Math.pow(2,s);e.push(l);let a=1/l;o>i-hs?a=im[o-i+hs-1]:o===0&&(a=0),t.push(a);let h=1/(l-2),u=-h,d=1+h,c=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,p=6,x=3,m=2,g=1,T=new Float32Array(x*p*f),S=new Float32Array(m*p*f),v=new Float32Array(g*p*f);for(let b=0;b<f;b++){let M=b%3*2/3-1,y=b>2?0:-1,w=[M,y,0,M+2/3,y,0,M+2/3,y+1,0,M,y,0,M+2/3,y+1,0,M,y+1,0];T.set(w,x*p*b),S.set(c,m*p*b);let I=[b,b,b,b,b,b];v.set(I,g*p*b)}let R=new bt;R.setAttribute("position",new Ot(T,x)),R.setAttribute("uv",new Ot(S,m)),R.setAttribute("faceIndex",new Ot(v,g)),n.push(new N(R,null)),s>hs&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function rm(i,e,t){let n=new Qt(i,e,t);return n.texture.mapping=fa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Xr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Tv(i,e,t){return new Nt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Mv,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Xc(),fragmentShader:`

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
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function Sv(i,e,t){let n=new Float32Array(Zs),s=new L(0,1,0);return new Nt({name:"SphericalGaussianBlur",defines:{n:Zs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Xc(),fragmentShader:`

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
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function om(){return new Nt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xc(),fragmentShader:`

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
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function am(){return new Nt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function Xc(){return`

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
	`}var Vc=class extends Qt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Bo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new pt(5,5,5),r=new Nt({name:"CubemapFromEquirect",uniforms:Ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:Gn});r.uniforms.tEquirect.value=t;let o=new N(s,r),l=t.minFilter;return t.minFilter===jn&&(t.minFilter=Zt),new Zl(1,10,this).update(e,o),t.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}};function wv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(c,f=!1){return c==null?null:f?o(c):r(c)}function r(c){if(c&&c.isTexture){let f=c.mapping;if(f===jl||f===Ql)if(e.has(c)){let p=e.get(c).texture;return l(p,c.mapping)}else{let p=c.image;if(p&&p.height>0){let x=new Vc(p.height);return x.fromEquirectangularTexture(i,c),e.set(c,x),c.addEventListener("dispose",h),l(x.texture,c.mapping)}else return null}}return c}function o(c){if(c&&c.isTexture){let f=c.mapping,p=f===jl||f===Ql,x=f===os||f===Xs;if(p||x){let m=t.get(c),g=m!==void 0?m.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==g)return n===null&&(n=new Gc(i)),m=p?n.fromEquirectangular(c,m):n.fromCubemap(c,m),m.texture.pmremVersion=c.pmremVersion,t.set(c,m),m.texture;if(m!==void 0)return m.texture;{let T=c.image;return p&&T&&T.height>0||x&&T&&a(T)?(n===null&&(n=new Gc(i)),m=p?n.fromEquirectangular(c):n.fromCubemap(c),m.texture.pmremVersion=c.pmremVersion,t.set(c,m),c.addEventListener("dispose",u),m.texture):null}}}return c}function l(c,f){return f===jl?c.mapping=os:f===Ql&&(c.mapping=Xs),c}function a(c){let f=0,p=6;for(let x=0;x<p;x++)c[x]!==void 0&&f++;return f===p}function h(c){let f=c.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(c){let f=c.target;f.removeEventListener("dispose",u);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Av(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ws("WebGLRenderer: "+n+" extension not supported."),s}}}function Rv(i,e,t,n){let s={},r=new WeakMap;function o(d){let c=d.target;c.index!==null&&e.remove(c.index);for(let p in c.attributes)e.remove(c.attributes[p]);c.removeEventListener("dispose",o),delete s[c.id];let f=r.get(c);f&&(e.remove(f),r.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function l(d,c){return s[c.id]===!0||(c.addEventListener("dispose",o),s[c.id]=!0,t.memory.geometries++),c}function a(d){let c=d.attributes;for(let f in c)e.update(c[f],i.ARRAY_BUFFER)}function h(d){let c=[],f=d.index,p=d.attributes.position,x=0;if(p===void 0)return;if(f!==null){let T=f.array;x=f.version;for(let S=0,v=T.length;S<v;S+=3){let R=T[S+0],b=T[S+1],M=T[S+2];c.push(R,b,b,M,M,R)}}else{let T=p.array;x=p.version;for(let S=0,v=T.length/3-1;S<v;S+=3){let R=S+0,b=S+1,M=S+2;c.push(R,b,b,M,M,R)}}let m=new(p.count>=65535?Do:Lo)(c,1);m.version=x;let g=r.get(d);g&&e.remove(g),r.set(d,m)}function u(d){let c=r.get(d);if(c){let f=d.index;f!==null&&c.version<f.version&&h(d)}else h(d);return r.get(d)}return{get:l,update:a,getWireframeAttribute:u}}function Cv(i,e,t){let n;function s(d){n=d}let r,o;function l(d){r=d.type,o=d.bytesPerElement}function a(d,c){i.drawElements(n,c,r,d*o),t.update(c,n,1)}function h(d,c,f){f!==0&&(i.drawElementsInstanced(n,c,r,d*o,f),t.update(c,n,f))}function u(d,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,c,0,r,d,0,f);let x=0;for(let m=0;m<f;m++)x+=c[m];t.update(x,n,1)}this.setMode=s,this.setIndex=l,this.render=a,this.renderInstances=h,this.renderMultiDraw=u}function Iv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,l){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:et("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Pv(i,e,t){let n=new WeakMap,s=new Tt;function r(o,l,a){let h=o.morphTargetInfluences,u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,d=u!==void 0?u.length:0,c=n.get(l);if(c===void 0||c.count!==d){let w=function(){M.dispose(),n.delete(l),l.removeEventListener("dispose",w)};c!==void 0&&c.texture.dispose();let f=l.morphAttributes.position!==void 0,p=l.morphAttributes.normal!==void 0,x=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],g=l.morphAttributes.normal||[],T=l.morphAttributes.color||[],S=0;f===!0&&(S=1),p===!0&&(S=2),x===!0&&(S=3);let v=l.attributes.position.count*S,R=1;v>e.maxTextureSize&&(R=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let b=new Float32Array(v*R*4*d),M=new Ro(b,v,R,d);M.type=Ln,M.needsUpdate=!0;let y=S*4;for(let I=0;I<d;I++){let P=m[I],U=g[I],q=T[I],ne=v*R*4*I;for(let H=0;H<P.count;H++){let j=H*y;f===!0&&(s.fromBufferAttribute(P,H),b[ne+j+0]=s.x,b[ne+j+1]=s.y,b[ne+j+2]=s.z,b[ne+j+3]=0),p===!0&&(s.fromBufferAttribute(U,H),b[ne+j+4]=s.x,b[ne+j+5]=s.y,b[ne+j+6]=s.z,b[ne+j+7]=0),x===!0&&(s.fromBufferAttribute(q,H),b[ne+j+8]=s.x,b[ne+j+9]=s.y,b[ne+j+10]=s.z,b[ne+j+11]=q.itemSize===4?s.w:1)}}c={count:d,texture:M,size:new pe(v,R)},n.set(l,c),l.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<h.length;x++)f+=h[x];let p=l.morphTargetsRelative?1:1-f;a.getUniforms().setValue(i,"morphTargetBaseInfluence",p),a.getUniforms().setValue(i,"morphTargetInfluences",h)}a.getUniforms().setValue(i,"morphTargetsTexture",c.texture,t),a.getUniforms().setValue(i,"morphTargetsTextureSize",c.size)}return{update:r}}function Lv(i,e,t,n,s){let r=new WeakMap;function o(h){let u=s.render.frame,d=h.geometry,c=e.get(h,d);if(r.get(c)!==u&&(e.update(c),r.set(c,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",a)===!1&&h.addEventListener("dispose",a),r.get(h)!==u&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,u))),h.isSkinnedMesh){let f=h.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return c}function l(){r=new WeakMap}function a(h){let u=h.target;u.removeEventListener("dispose",a),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:l}}var Dv={[aa]:"LINEAR_TONE_MAPPING",[la]:"REINHARD_TONE_MAPPING",[ca]:"CINEON_TONE_MAPPING",[Ws]:"ACES_FILMIC_TONE_MAPPING",[ua]:"AGX_TONE_MAPPING",[da]:"NEUTRAL_TONE_MAPPING",[ha]:"CUSTOM_TONE_MAPPING"};function Nv(i,e,t,n,s,r){let o=new Qt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,depthTexture:s?new Ri(e,t):void 0}),l=new Qt(e,t,{type:dn,depthBuffer:!1,stencilBuffer:!1}),a=new bt;a.setAttribute("position",new st([-1,3,0,-1,-1,0,3,-1,0],3)),a.setAttribute("uv",new st([0,2,0,0,2,0],2));let h=new Fr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new N(a,h),d=new fi(-1,1,1,-1,0,1),c=null,f=null,p=!1,x,m=null,g=[],T=!1;this.setSize=function(S,v){o.setSize(S,v),l.setSize(S,v);for(let R=0;R<g.length;R++){let b=g[R];b.setSize&&b.setSize(S,v)}},this.setEffects=function(S){g=S,T=g.length>0&&g[0].isRenderPass===!0;let v=o.width,R=o.height;for(let b=0;b<g.length;b++){let M=g[b];M.setSize&&M.setSize(v,R)}},this.begin=function(S,v){if(p||S.toneMapping===$n&&g.length===0)return!1;if(m=v,v!==null){let R=v.width,b=v.height;(o.width!==R||o.height!==b)&&this.setSize(R,b)}return T===!1&&S.setRenderTarget(o),x=S.toneMapping,S.toneMapping=$n,!0},this.hasRenderPass=function(){return T},this.end=function(S,v){S.toneMapping=x,p=!0;let R=o,b=l;for(let M=0;M<g.length;M++){let y=g[M];if(y.enabled!==!1&&(y.render(S,b,R,v),y.needsSwap!==!1)){let w=R;R=b,b=w}}if(c!==S.outputColorSpace||f!==S.toneMapping){c=S.outputColorSpace,f=S.toneMapping,h.defines={},ft.getTransfer(c)===Mt&&(h.defines.SRGB_TRANSFER="");let M=Dv[f];M&&(h.defines[M]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=R.texture,S.setRenderTarget(m),S.render(u,d),m=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.depthTexture&&o.depthTexture.dispose(),o.dispose(),l.dispose(),a.dispose(),h.dispose()}}var Am=new jt,Wu=new Ri(1,1),Rm=new Ro,Cm=new Cl,Im=new Bo,lm=[],cm=[],hm=new Float32Array(16),um=new Float32Array(9),dm=new Float32Array(4);function Yr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=lm[s];if(r===void 0&&(r=new Float32Array(s),lm[s]=r),e!==0){n.toArray(r,0);for(let o=1,l=0;o!==e;++o)l+=t,i[o].toArray(r,l)}return r}function tn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function nn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function qc(i,e){let t=cm[e];t===void 0&&(t=new Int32Array(e),cm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Uv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function zv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2fv(this.addr,e),nn(t,e)}}function Fv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;i.uniform3fv(this.addr,e),nn(t,e)}}function Ov(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4fv(this.addr,e),nn(t,e)}}function Bv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;dm.set(n),i.uniformMatrix2fv(this.addr,!1,dm),nn(t,n)}}function kv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;um.set(n),i.uniformMatrix3fv(this.addr,!1,um),nn(t,n)}}function Hv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;hm.set(n),i.uniformMatrix4fv(this.addr,!1,hm),nn(t,n)}}function Gv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Vv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2iv(this.addr,e),nn(t,e)}}function Wv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;i.uniform3iv(this.addr,e),nn(t,e)}}function Xv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4iv(this.addr,e),nn(t,e)}}function qv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Yv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2uiv(this.addr,e),nn(t,e)}}function Zv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;i.uniform3uiv(this.addr,e),nn(t,e)}}function Kv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4uiv(this.addr,e),nn(t,e)}}function Jv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Wu.compareFunction=t.isReversedDepthBuffer()?Bc:Oc,r=Wu):r=Am,t.setTexture2D(e||r,s)}function $v(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Cm,s)}function jv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Im,s)}function Qv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Rm,s)}function eM(i){switch(i){case 5126:return Uv;case 35664:return zv;case 35665:return Fv;case 35666:return Ov;case 35674:return Bv;case 35675:return kv;case 35676:return Hv;case 5124:case 35670:return Gv;case 35667:case 35671:return Vv;case 35668:case 35672:return Wv;case 35669:case 35673:return Xv;case 5125:return qv;case 36294:return Yv;case 36295:return Zv;case 36296:return Kv;case 35678:case 36198:case 36298:case 36306:case 35682:return Jv;case 35679:case 36299:case 36307:return $v;case 35680:case 36300:case 36308:case 36293:return jv;case 36289:case 36303:case 36311:case 36292:return Qv}}function tM(i,e){i.uniform1fv(this.addr,e)}function nM(i,e){let t=Yr(e,this.size,2);i.uniform2fv(this.addr,t)}function iM(i,e){let t=Yr(e,this.size,3);i.uniform3fv(this.addr,t)}function sM(i,e){let t=Yr(e,this.size,4);i.uniform4fv(this.addr,t)}function rM(i,e){let t=Yr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function oM(i,e){let t=Yr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function aM(i,e){let t=Yr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function lM(i,e){i.uniform1iv(this.addr,e)}function cM(i,e){i.uniform2iv(this.addr,e)}function hM(i,e){i.uniform3iv(this.addr,e)}function uM(i,e){i.uniform4iv(this.addr,e)}function dM(i,e){i.uniform1uiv(this.addr,e)}function fM(i,e){i.uniform2uiv(this.addr,e)}function pM(i,e){i.uniform3uiv(this.addr,e)}function mM(i,e){i.uniform4uiv(this.addr,e)}function gM(i,e,t){let n=this.cache,s=e.length,r=qc(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Wu:o=Am;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||o,r[l])}function xM(i,e,t){let n=this.cache,s=e.length,r=qc(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Cm,r[o])}function yM(i,e,t){let n=this.cache,s=e.length,r=qc(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Im,r[o])}function _M(i,e,t){let n=this.cache,s=e.length,r=qc(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Rm,r[o])}function vM(i){switch(i){case 5126:return tM;case 35664:return nM;case 35665:return iM;case 35666:return sM;case 35674:return rM;case 35675:return oM;case 35676:return aM;case 5124:case 35670:return lM;case 35667:case 35671:return cM;case 35668:case 35672:return hM;case 35669:case 35673:return uM;case 5125:return dM;case 36294:return fM;case 36295:return pM;case 36296:return mM;case 35678:case 36198:case 36298:case 36306:case 35682:return gM;case 35679:case 36299:case 36307:return xM;case 35680:case 36300:case 36308:case 36293:return yM;case 36289:case 36303:case 36311:case 36292:return _M}}var Xu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=eM(t.type)}},qu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vM(t.type)}},Yu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(e,t[l.id],n)}}},Gu=/(\w+)(\])?(\[|\.)?/g;function fm(i,e){i.seq.push(e),i.map[e.id]=e}function MM(i,e,t){let n=i.name,s=n.length;for(Gu.lastIndex=0;;){let r=Gu.exec(n),o=Gu.lastIndex,l=r[1],a=r[2]==="]",h=r[3];if(a&&(l=l|0),h===void 0||h==="["&&o+2===s){fm(t,h===void 0?new Xu(l,i,e):new qu(l,i,e));break}else{let d=t.map[l];d===void 0&&(d=new Yu(l),fm(t,d)),t=d}}}var qr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let l=e.getActiveUniform(t,o),a=e.getUniformLocation(t,l.name);MM(l,a,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let l=t[r],a=n[l.id];a.needsUpdate!==!1&&l.setValue(e,a.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function pm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var bM=37297,EM=0;function TM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let l=o+1;n.push(`${l===e?">":" "} ${l}: ${t[o]}`)}return n.join(`
`)}var mm=new ot;function SM(i){ft._getMatrix(mm,ft.workingColorSpace,i);let e=`mat3( ${mm.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(i)){case wo:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function gm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+TM(i.getShaderSource(e),l)}else return r}function wM(i,e){let t=SM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var AM={[aa]:"Linear",[la]:"Reinhard",[ca]:"Cineon",[Ws]:"ACESFilmic",[ua]:"AgX",[da]:"Neutral",[ha]:"Custom"};function RM(i,e){let t=AM[e];return t===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Hc=new L;function CM(){ft.getLuminanceCoefficients(Hc);let i=Hc.x.toFixed(4),e=Hc.y.toFixed(4),t=Hc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function IM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ea).join(`
`)}function PM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function LM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:l}}return t}function Ea(i){return i!==""}function xm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ym(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var DM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zu(i){return i.replace(DM,UM)}var NM=new Map;function UM(i,e){let t=mt[e];if(t===void 0){let n=NM.get(e);if(n!==void 0)t=mt[n],Ye('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Zu(t)}var zM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _m(i){return i.replace(zM,FM)}function FM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vm(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var OM={[Vs]:"SHADOWMAP_TYPE_PCF",[Br]:"SHADOWMAP_TYPE_VSM"};function BM(i){return OM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var kM={[os]:"ENVMAP_TYPE_CUBE",[Xs]:"ENVMAP_TYPE_CUBE",[fa]:"ENVMAP_TYPE_CUBE_UV"};function HM(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":kM[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var GM={[Xs]:"ENVMAP_MODE_REFRACTION"};function VM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":GM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var WM={[$l]:"ENVMAP_BLENDING_MULTIPLY",[Np]:"ENVMAP_BLENDING_MIX",[Up]:"ENVMAP_BLENDING_ADD"};function XM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":WM[i.combine]||"ENVMAP_BLENDING_NONE"}function qM(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function YM(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,l=t.fragmentShader,a=BM(t),h=HM(t),u=VM(t),d=XM(t),c=qM(t),f=IM(t),p=PM(r),x=s.createProgram(),m,g,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ea).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ea).join(`
`),g.length>0&&(g+=`
`)):(m=[vm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ea).join(`
`),g=[vm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",c?"#define CUBEUV_TEXEL_WIDTH "+c.texelWidth:"",c?"#define CUBEUV_TEXEL_HEIGHT "+c.texelHeight:"",c?"#define CUBEUV_MAX_MIP "+c.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$n?"#define TONE_MAPPING":"",t.toneMapping!==$n?mt.tonemapping_pars_fragment:"",t.toneMapping!==$n?RM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,wM("linearToOutputTexel",t.outputColorSpace),CM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ea).join(`
`)),o=Zu(o),o=xm(o,t),o=ym(o,t),l=Zu(l),l=xm(l,t),l=ym(l,t),o=_m(o),l=_m(l),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===wu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let S=T+m+o,v=T+g+l,R=pm(s,s.VERTEX_SHADER,S),b=pm(s,s.FRAGMENT_SHADER,v);s.attachShader(x,R),s.attachShader(x,b),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function M(P){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(x)||"",q=s.getShaderInfoLog(R)||"",ne=s.getShaderInfoLog(b)||"",H=U.trim(),j=q.trim(),J=ne.trim(),le=!0,ye=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(le=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,R,b);else{let Me=gm(s,R,"vertex"),ve=gm(s,b,"fragment");et("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+H+`
`+Me+`
`+ve)}else H!==""?Ye("WebGLProgram: Program Info Log:",H):(j===""||J==="")&&(ye=!1);ye&&(P.diagnostics={runnable:le,programLog:H,vertexShader:{log:j,prefix:m},fragmentShader:{log:J,prefix:g}})}s.deleteShader(R),s.deleteShader(b),y=new qr(s,x),w=LM(s,x)}let y;this.getUniforms=function(){return y===void 0&&M(this),y};let w;this.getAttributes=function(){return w===void 0&&M(this),w};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(x,bM)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=EM++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=b,this}var ZM=0,Ku=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ju(e),t.set(e,n)),n}},Ju=class{constructor(e){this.id=ZM++,this.code=e,this.usedTimes=0}};function KM(i){return i===ls||i===ya||i===_a}function JM(i,e,t,n,s,r){let o=new Co,l=new Ku,a=new Set,h=[],u=new Map,d=n.logarithmicDepthBuffer,c=n.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return a.add(y),y===0?"uv":`uv${y}`}function x(y,w,I,P,U,q){let ne=P.fog,H=U.geometry,j=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?P.environment:null,J=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,le=e.get(y.envMap||j,J),ye=le&&le.mapping===fa?le.image.height:null,Me=f[y.type];y.precision!==null&&(c=n.getMaxPrecision(y.precision),c!==y.precision&&Ye("WebGLProgram.getParameters:",y.precision,"not supported, using",c,"instead."));let ve=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,re=ve!==void 0?ve.length:0,D=0;H.morphAttributes.position!==void 0&&(D=1),H.morphAttributes.normal!==void 0&&(D=2),H.morphAttributes.color!==void 0&&(D=3);let z,se,G,ce;if(Me){let Xe=mi[Me];z=Xe.vertexShader,se=Xe.fragmentShader}else{z=y.vertexShader,se=y.fragmentShader;let Xe=l.getVertexShaderStage(y),Wt=l.getFragmentShaderStage(y);l.update(y,Xe,Wt),G=Xe.id,ce=Wt.id}let ae=i.getRenderTarget(),we=i.state.buffers.depth.getReversed(),Se=U.isInstancedMesh===!0,Y=U.isBatchedMesh===!0,me=!!y.map,W=!!y.matcap,B=!!le,Q=!!y.aoMap,$=!!y.lightMap,he=!!y.bumpMap&&y.wireframe===!1,ge=!!y.normalMap,xe=!!y.displacementMap,Fe=!!y.emissiveMap,Ve=!!y.metalnessMap,Be=!!y.roughnessMap,E=y.anisotropy>0,X=y.clearcoat>0,ee=y.dispersion>0,A=y.iridescence>0,_=y.sheen>0,F=y.transmission>0,V=E&&!!y.anisotropyMap,ie=X&&!!y.clearcoatMap,be=X&&!!y.clearcoatNormalMap,Te=X&&!!y.clearcoatRoughnessMap,oe=A&&!!y.iridescenceMap,fe=A&&!!y.iridescenceThicknessMap,Ie=_&&!!y.sheenColorMap,Ke=_&&!!y.sheenRoughnessMap,Ne=!!y.specularMap,Pe=!!y.specularColorMap,Qe=!!y.specularIntensityMap,it=F&&!!y.transmissionMap,lt=F&&!!y.thicknessMap,O=!!y.gradientMap,Ae=!!y.alphaMap,de=y.alphaTest>0,Le=!!y.alphaHash,Oe=!!y.extensions,_e=$n;y.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(_e=i.toneMapping);let Ze={shaderID:Me,shaderType:y.type,shaderName:y.name,vertexShader:z,fragmentShader:se,defines:y.defines,customVertexShaderID:G,customFragmentShaderID:ce,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:c,batching:Y,batchingColor:Y&&U._colorsTexture!==null,instancing:Se,instancingColor:Se&&U.instanceColor!==null,instancingMorph:Se&&U.morphTexture!==null,outputColorSpace:ae===null?i.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:ft.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:me,matcap:W,envMap:B,envMapMode:B&&le.mapping,envMapCubeUVHeight:ye,aoMap:Q,lightMap:$,bumpMap:he,normalMap:ge,displacementMap:xe,emissiveMap:Fe,normalMapObjectSpace:ge&&y.normalMapType===Bp,normalMapTangentSpace:ge&&y.normalMapType===Wr,packedNormalMap:ge&&y.normalMapType===Wr&&KM(y.normalMap.format),metalnessMap:Ve,roughnessMap:Be,anisotropy:E,anisotropyMap:V,clearcoat:X,clearcoatMap:ie,clearcoatNormalMap:be,clearcoatRoughnessMap:Te,dispersion:ee,iridescence:A,iridescenceMap:oe,iridescenceThicknessMap:fe,sheen:_,sheenColorMap:Ie,sheenRoughnessMap:Ke,specularMap:Ne,specularColorMap:Pe,specularIntensityMap:Qe,transmission:F,transmissionMap:it,thicknessMap:lt,gradientMap:O,opaque:y.transparent===!1&&y.blending===As&&y.alphaToCoverage===!1,alphaMap:Ae,alphaTest:de,alphaHash:Le,combine:y.combine,mapUv:me&&p(y.map.channel),aoMapUv:Q&&p(y.aoMap.channel),lightMapUv:$&&p(y.lightMap.channel),bumpMapUv:he&&p(y.bumpMap.channel),normalMapUv:ge&&p(y.normalMap.channel),displacementMapUv:xe&&p(y.displacementMap.channel),emissiveMapUv:Fe&&p(y.emissiveMap.channel),metalnessMapUv:Ve&&p(y.metalnessMap.channel),roughnessMapUv:Be&&p(y.roughnessMap.channel),anisotropyMapUv:V&&p(y.anisotropyMap.channel),clearcoatMapUv:ie&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:be&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&p(y.clearcoatRoughnessMap.channel),iridescenceMapUv:oe&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:Ke&&p(y.sheenRoughnessMap.channel),specularMapUv:Ne&&p(y.specularMap.channel),specularColorMapUv:Pe&&p(y.specularColorMap.channel),specularIntensityMapUv:Qe&&p(y.specularIntensityMap.channel),transmissionMapUv:it&&p(y.transmissionMap.channel),thicknessMapUv:lt&&p(y.thicknessMap.channel),alphaMapUv:Ae&&p(y.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(ge||E),vertexNormals:!!H.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!H.attributes.uv&&(me||Ae),fog:!!ne,useFog:y.fog===!0,fogExp2:!!ne&&ne.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||H.attributes.normal===void 0&&ge===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:we,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:D,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:q.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:_e,decodeVideoTexture:me&&y.map.isVideoTexture===!0&&ft.getTransfer(y.map.colorSpace)===Mt,decodeVideoTextureEmissive:Fe&&y.emissiveMap.isVideoTexture===!0&&ft.getTransfer(y.emissiveMap.colorSpace)===Mt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Bt,flipSided:y.side===rn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Oe&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&y.extensions.multiDraw===!0||Y)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ze.vertexUv1s=a.has(1),Ze.vertexUv2s=a.has(2),Ze.vertexUv3s=a.has(3),a.clear(),Ze}function m(y){let w=[];if(y.shaderID?w.push(y.shaderID):(w.push(y.customVertexShaderID),w.push(y.customFragmentShaderID)),y.defines!==void 0)for(let I in y.defines)w.push(I),w.push(y.defines[I]);return y.isRawShaderMaterial===!1&&(g(w,y),T(w,y),w.push(i.outputColorSpace)),w.push(y.customProgramCacheKey),w.join()}function g(y,w){y.push(w.precision),y.push(w.outputColorSpace),y.push(w.envMapMode),y.push(w.envMapCubeUVHeight),y.push(w.mapUv),y.push(w.alphaMapUv),y.push(w.lightMapUv),y.push(w.aoMapUv),y.push(w.bumpMapUv),y.push(w.normalMapUv),y.push(w.displacementMapUv),y.push(w.emissiveMapUv),y.push(w.metalnessMapUv),y.push(w.roughnessMapUv),y.push(w.anisotropyMapUv),y.push(w.clearcoatMapUv),y.push(w.clearcoatNormalMapUv),y.push(w.clearcoatRoughnessMapUv),y.push(w.iridescenceMapUv),y.push(w.iridescenceThicknessMapUv),y.push(w.sheenColorMapUv),y.push(w.sheenRoughnessMapUv),y.push(w.specularMapUv),y.push(w.specularColorMapUv),y.push(w.specularIntensityMapUv),y.push(w.transmissionMapUv),y.push(w.thicknessMapUv),y.push(w.combine),y.push(w.fogExp2),y.push(w.sizeAttenuation),y.push(w.morphTargetsCount),y.push(w.morphAttributeCount),y.push(w.numDirLights),y.push(w.numPointLights),y.push(w.numSpotLights),y.push(w.numSpotLightMaps),y.push(w.numHemiLights),y.push(w.numRectAreaLights),y.push(w.numDirLightShadows),y.push(w.numPointLightShadows),y.push(w.numSpotLightShadows),y.push(w.numSpotLightShadowsWithMaps),y.push(w.numLightProbes),y.push(w.shadowMapType),y.push(w.toneMapping),y.push(w.numClippingPlanes),y.push(w.numClipIntersection),y.push(w.depthPacking)}function T(y,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function S(y){let w=f[y.type],I;if(w){let P=mi[w];I=ei.clone(P.uniforms)}else I=y.uniforms;return I}function v(y,w){let I=u.get(w);return I!==void 0?++I.usedTimes:(I=new YM(i,w,y,s),h.push(I),u.set(w,I)),I}function R(y){if(--y.usedTimes===0){let w=h.indexOf(y);h[w]=h[h.length-1],h.pop(),u.delete(y.cacheKey),y.destroy()}}function b(y){l.remove(y)}function M(){l.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:S,acquireProgram:v,releaseProgram:R,releaseShaderCache:b,programs:h,dispose:M}}function $M(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function s(o,l,a){i.get(o)[l]=a}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function jM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Mm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function bm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(c){let f=0;return c.isInstancedMesh&&(f+=2),c.isSkinnedMesh&&(f+=1),f}function l(c,f,p,x,m,g){let T=i[e];return T===void 0?(T={id:c.id,object:c,geometry:f,material:p,materialVariant:o(c),groupOrder:x,renderOrder:c.renderOrder,z:m,group:g},i[e]=T):(T.id=c.id,T.object=c,T.geometry=f,T.material=p,T.materialVariant=o(c),T.groupOrder=x,T.renderOrder=c.renderOrder,T.z=m,T.group=g),e++,T}function a(c,f,p,x,m,g){let T=l(c,f,p,x,m,g);p.transmission>0?n.push(T):p.transparent===!0?s.push(T):t.push(T)}function h(c,f,p,x,m,g){let T=l(c,f,p,x,m,g);p.transmission>0?n.unshift(T):p.transparent===!0?s.unshift(T):t.unshift(T)}function u(c,f,p){t.length>1&&t.sort(c||jM),n.length>1&&n.sort(f||Mm),s.length>1&&s.sort(f||Mm),p&&(t.reverse(),n.reverse(),s.reverse())}function d(){for(let c=e,f=i.length;c<f;c++){let p=i[c];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:h,finish:d,sort:u}}function QM(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new bm,i.set(n,[o])):s>=r.length?(o=new bm,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function eb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Re};break;case"SpotLight":t={position:new L,direction:new L,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":t={color:new Re,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function tb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var nb=0;function ib(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function sb(i){let e=new eb,t=tb(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new L);let s=new L,r=new rt,o=new rt;function l(h){let u=0,d=0,c=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,p=0,x=0,m=0,g=0,T=0,S=0,v=0,R=0,b=0,M=0;h.sort(ib);for(let w=0,I=h.length;w<I;w++){let P=h[w],U=P.color,q=P.intensity,ne=P.distance,H=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===ls?H=P.shadow.map.texture:H=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=U.r*q,d+=U.g*q,c+=U.b*q;else if(P.isLightProbe){for(let j=0;j<9;j++)n.probe[j].addScaledVector(P.sh.coefficients[j],q);M++}else if(P.isDirectionalLight){let j=e.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let J=P.shadow,le=t.get(P);le.shadowIntensity=J.intensity,le.shadowBias=J.bias,le.shadowNormalBias=J.normalBias,le.shadowRadius=J.radius,le.shadowMapSize=J.mapSize,n.directionalShadow[f]=le,n.directionalShadowMap[f]=H,n.directionalShadowMatrix[f]=P.shadow.matrix,T++}n.directional[f]=j,f++}else if(P.isSpotLight){let j=e.get(P);j.position.setFromMatrixPosition(P.matrixWorld),j.color.copy(U).multiplyScalar(q),j.distance=ne,j.coneCos=Math.cos(P.angle),j.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),j.decay=P.decay,n.spot[x]=j;let J=P.shadow;if(P.map&&(n.spotLightMap[R]=P.map,R++,J.updateMatrices(P),P.castShadow&&b++),n.spotLightMatrix[x]=J.matrix,P.castShadow){let le=t.get(P);le.shadowIntensity=J.intensity,le.shadowBias=J.bias,le.shadowNormalBias=J.normalBias,le.shadowRadius=J.radius,le.shadowMapSize=J.mapSize,n.spotShadow[x]=le,n.spotShadowMap[x]=H,v++}x++}else if(P.isRectAreaLight){let j=e.get(P);j.color.copy(U).multiplyScalar(q),j.halfWidth.set(P.width*.5,0,0),j.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=j,m++}else if(P.isPointLight){let j=e.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),j.distance=P.distance,j.decay=P.decay,P.castShadow){let J=P.shadow,le=t.get(P);le.shadowIntensity=J.intensity,le.shadowBias=J.bias,le.shadowNormalBias=J.normalBias,le.shadowRadius=J.radius,le.shadowMapSize=J.mapSize,le.shadowCameraNear=J.camera.near,le.shadowCameraFar=J.camera.far,n.pointShadow[p]=le,n.pointShadowMap[p]=H,n.pointShadowMatrix[p]=P.shadow.matrix,S++}n.point[p]=j,p++}else if(P.isHemisphereLight){let j=e.get(P);j.skyColor.copy(P.color).multiplyScalar(q),j.groundColor.copy(P.groundColor).multiplyScalar(q),n.hemi[g]=j,g++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=De.LTC_FLOAT_1,n.rectAreaLTC2=De.LTC_FLOAT_2):(n.rectAreaLTC1=De.LTC_HALF_1,n.rectAreaLTC2=De.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=c;let y=n.hash;(y.directionalLength!==f||y.pointLength!==p||y.spotLength!==x||y.rectAreaLength!==m||y.hemiLength!==g||y.numDirectionalShadows!==T||y.numPointShadows!==S||y.numSpotShadows!==v||y.numSpotMaps!==R||y.numLightProbes!==M)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=p,n.hemi.length=g,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=v+R-b,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=M,y.directionalLength=f,y.pointLength=p,y.spotLength=x,y.rectAreaLength=m,y.hemiLength=g,y.numDirectionalShadows=T,y.numPointShadows=S,y.numSpotShadows=v,y.numSpotMaps=R,y.numLightProbes=M,n.version=nb++)}function a(h,u){let d=0,c=0,f=0,p=0,x=0,m=u.matrixWorldInverse;for(let g=0,T=h.length;g<T;g++){let S=h[g];if(S.isDirectionalLight){let v=n.directional[d];v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(S.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(S.isRectAreaLight){let v=n.rectArea[p];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(S.width*.5,0,0),v.halfHeight.set(0,S.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),p++}else if(S.isPointLight){let v=n.point[c];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),c++}else if(S.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:l,setupView:a,state:n}}function Em(i){let e=new sb(i),t=[],n=[],s=[];function r(c){d.camera=c,t.length=0,n.length=0,s.length=0}function o(c){t.push(c)}function l(c){n.push(c)}function a(c){s.push(c)}function h(){e.setup(t)}function u(c){e.setupView(t,c)}let d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:h,setupLightsView:u,pushLight:o,pushShadow:l,pushLightProbeGrid:a}}function rb(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),l;return o===void 0?(l=new Em(i),e.set(s,[l])):r>=o.length?(l=new Em(i),o.push(l)):l=o[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var ob=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ab=`uniform sampler2D shadow_pass;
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
}`,lb=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],cb=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Tm=new rt,ba=new L,Vu=new L;function hb(i,e,t){let n=new Pr,s=new pe,r=new pe,o=new Tt,l=new Bl,a=new kl,h={},u=t.maxTextureSize,d={[Jn]:rn,[rn]:Jn,[Bt]:Bt},c=new Nt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:ob,fragmentShader:ab}),f=c.clone();f.defines.HORIZONTAL_PASS=1;let p=new bt;p.setAttribute("position",new Ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new N(p,c),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vs;let g=this.type;this.render=function(b,M,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===mp&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Vs);let w=i.getRenderTarget(),I=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Gn),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let q=g!==this.type;q&&M.traverse(function(ne){ne.material&&(Array.isArray(ne.material)?ne.material.forEach(H=>H.needsUpdate=!0):ne.material.needsUpdate=!0)});for(let ne=0,H=b.length;ne<H;ne++){let j=b[ne],J=j.shadow;if(J===void 0){Ye("WebGLShadowMap:",j,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let le=J.getFrameExtents();s.multiply(le),r.copy(J.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/le.x),s.x=r.x*le.x,J.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/le.y),s.y=r.y*le.y,J.mapSize.y=r.y));let ye=i.state.buffers.depth.getReversed();if(J.camera._reversedDepth=ye,J.map===null||q===!0){if(J.map!==null&&(J.map.depthTexture!==null&&(J.map.depthTexture.dispose(),J.map.depthTexture=null),J.map.dispose()),this.type===Br){if(j.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}J.map=new Qt(s.x,s.y,{format:ls,type:dn,minFilter:Zt,magFilter:Zt,generateMipmaps:!1}),J.map.texture.name=j.name+".shadowMap",J.map.depthTexture=new Ri(s.x,s.y,Ln),J.map.depthTexture.name=j.name+".shadowMapDepth",J.map.depthTexture.format=li,J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=Gt,J.map.depthTexture.magFilter=Gt}else j.isPointLight?(J.map=new Vc(s.x),J.map.depthTexture=new Ll(s.x,Qn)):(J.map=new Qt(s.x,s.y),J.map.depthTexture=new Ri(s.x,s.y,Qn)),J.map.depthTexture.name=j.name+".shadowMap",J.map.depthTexture.format=li,this.type===Vs?(J.map.depthTexture.compareFunction=ye?Bc:Oc,J.map.depthTexture.minFilter=Zt,J.map.depthTexture.magFilter=Zt):(J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=Gt,J.map.depthTexture.magFilter=Gt);J.camera.updateProjectionMatrix()}let Me=J.map.isWebGLCubeRenderTarget?6:1;for(let ve=0;ve<Me;ve++){if(J.map.isWebGLCubeRenderTarget)i.setRenderTarget(J.map,ve),i.clear();else{ve===0&&(i.setRenderTarget(J.map),i.clear());let re=J.getViewport(ve);o.set(r.x*re.x,r.y*re.y,r.x*re.z,r.y*re.w),U.viewport(o)}if(j.isPointLight){let re=J.camera,D=J.matrix,z=j.distance||re.far;z!==re.far&&(re.far=z,re.updateProjectionMatrix()),ba.setFromMatrixPosition(j.matrixWorld),re.position.copy(ba),Vu.copy(re.position),Vu.add(lb[ve]),re.up.copy(cb[ve]),re.lookAt(Vu),re.updateMatrixWorld(),D.makeTranslation(-ba.x,-ba.y,-ba.z),Tm.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),J._frustum.setFromProjectionMatrix(Tm,re.coordinateSystem,re.reversedDepth)}else J.updateMatrices(j);n=J.getFrustum(),v(M,y,J.camera,j,this.type)}J.isPointLightShadow!==!0&&this.type===Br&&T(J,y),J.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(w,I,P)};function T(b,M){let y=e.update(x);c.defines.VSM_SAMPLES!==b.blurSamples&&(c.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,c.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Qt(s.x,s.y,{format:ls,type:dn})),c.uniforms.shadow_pass.value=b.map.depthTexture,c.uniforms.resolution.value=b.mapSize,c.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(M,null,y,c,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(M,null,y,f,x,null)}function S(b,M,y,w){let I=null,P=y.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)I=P;else if(I=y.isPointLight===!0?a:l,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let U=I.uuid,q=M.uuid,ne=h[U];ne===void 0&&(ne={},h[U]=ne);let H=ne[q];H===void 0&&(H=I.clone(),ne[q]=H,M.addEventListener("dispose",R)),I=H}if(I.visible=M.visible,I.wireframe=M.wireframe,w===Br?I.side=M.shadowSide!==null?M.shadowSide:M.side:I.side=M.shadowSide!==null?M.shadowSide:d[M.side],I.alphaMap=M.alphaMap,I.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,I.map=M.map,I.clipShadows=M.clipShadows,I.clippingPlanes=M.clippingPlanes,I.clipIntersection=M.clipIntersection,I.displacementMap=M.displacementMap,I.displacementScale=M.displacementScale,I.displacementBias=M.displacementBias,I.wireframeLinewidth=M.wireframeLinewidth,I.linewidth=M.linewidth,y.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let U=i.properties.get(I);U.light=y}return I}function v(b,M,y,w,I){if(b.visible===!1)return;if(b.layers.test(M.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&I===Br)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,b.matrixWorld);let q=e.update(b),ne=b.material;if(Array.isArray(ne)){let H=q.groups;for(let j=0,J=H.length;j<J;j++){let le=H[j],ye=ne[le.materialIndex];if(ye&&ye.visible){let Me=S(b,ye,w,I);b.onBeforeShadow(i,b,M,y,q,Me,le),i.renderBufferDirect(y,null,q,Me,b,le),b.onAfterShadow(i,b,M,y,q,Me,le)}}}else if(ne.visible){let H=S(b,ne,w,I);b.onBeforeShadow(i,b,M,y,q,H,null),i.renderBufferDirect(y,null,q,H,b,null),b.onAfterShadow(i,b,M,y,q,H,null)}}let U=b.children;for(let q=0,ne=U.length;q<ne;q++)v(U[q],M,y,w,I)}function R(b){b.target.removeEventListener("dispose",R);for(let y in h){let w=h[y],I=b.target.uuid;I in w&&(w[I].dispose(),delete w[I])}}}function ub(i,e){function t(){let O=!1,Ae=new Tt,de=null,Le=new Tt(0,0,0,0);return{setMask:function(Oe){de!==Oe&&!O&&(i.colorMask(Oe,Oe,Oe,Oe),de=Oe)},setLocked:function(Oe){O=Oe},setClear:function(Oe,_e,Ze,Xe,Wt){Wt===!0&&(Oe*=Xe,_e*=Xe,Ze*=Xe),Ae.set(Oe,_e,Ze,Xe),Le.equals(Ae)===!1&&(i.clearColor(Oe,_e,Ze,Xe),Le.copy(Ae))},reset:function(){O=!1,de=null,Le.set(-1,0,0,0)}}}function n(){let O=!1,Ae=!1,de=null,Le=null,Oe=null;return{setReversed:function(_e){if(Ae!==_e){let Ze=e.get("EXT_clip_control");_e?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT),Ae=_e;let Xe=Oe;Oe=null,this.setClear(Xe)}},getReversed:function(){return Ae},setTest:function(_e){_e?ae(i.DEPTH_TEST):we(i.DEPTH_TEST)},setMask:function(_e){de!==_e&&!O&&(i.depthMask(_e),de=_e)},setFunc:function(_e){if(Ae&&(_e=Kp[_e]),Le!==_e){switch(_e){case _l:i.depthFunc(i.NEVER);break;case vl:i.depthFunc(i.ALWAYS);break;case Ml:i.depthFunc(i.LESS);break;case Rs:i.depthFunc(i.LEQUAL);break;case bl:i.depthFunc(i.EQUAL);break;case El:i.depthFunc(i.GEQUAL);break;case Tl:i.depthFunc(i.GREATER);break;case Sl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Le=_e}},setLocked:function(_e){O=_e},setClear:function(_e){Oe!==_e&&(Oe=_e,Ae&&(_e=1-_e),i.clearDepth(_e))},reset:function(){O=!1,de=null,Le=null,Oe=null,Ae=!1}}}function s(){let O=!1,Ae=null,de=null,Le=null,Oe=null,_e=null,Ze=null,Xe=null,Wt=null;return{setTest:function(Lt){O||(Lt?ae(i.STENCIL_TEST):we(i.STENCIL_TEST))},setMask:function(Lt){Ae!==Lt&&!O&&(i.stencilMask(Lt),Ae=Lt)},setFunc:function(Lt,ti,ni){(de!==Lt||Le!==ti||Oe!==ni)&&(i.stencilFunc(Lt,ti,ni),de=Lt,Le=ti,Oe=ni)},setOp:function(Lt,ti,ni){(_e!==Lt||Ze!==ti||Xe!==ni)&&(i.stencilOp(Lt,ti,ni),_e=Lt,Ze=ti,Xe=ni)},setLocked:function(Lt){O=Lt},setClear:function(Lt){Wt!==Lt&&(i.clearStencil(Lt),Wt=Lt)},reset:function(){O=!1,Ae=null,de=null,Le=null,Oe=null,_e=null,Ze=null,Xe=null,Wt=null}}}let r=new t,o=new n,l=new s,a=new WeakMap,h=new WeakMap,u={},d={},c={},f=new WeakMap,p=[],x=null,m=!1,g=null,T=null,S=null,v=null,R=null,b=null,M=null,y=new Re(0,0,0),w=0,I=!1,P=null,U=null,q=null,ne=null,H=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,le=0,ye=i.getParameter(i.VERSION);ye.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(ye)[1]),J=le>=1):ye.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(ye)[1]),J=le>=2);let Me=null,ve={},re=i.getParameter(i.SCISSOR_BOX),D=i.getParameter(i.VIEWPORT),z=new Tt().fromArray(re),se=new Tt().fromArray(D);function G(O,Ae,de,Le){let Oe=new Uint8Array(4),_e=i.createTexture();i.bindTexture(O,_e),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ze=0;Ze<de;Ze++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(Ae,0,i.RGBA,1,1,Le,0,i.RGBA,i.UNSIGNED_BYTE,Oe):i.texImage2D(Ae+Ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Oe);return _e}let ce={};ce[i.TEXTURE_2D]=G(i.TEXTURE_2D,i.TEXTURE_2D,1),ce[i.TEXTURE_CUBE_MAP]=G(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[i.TEXTURE_2D_ARRAY]=G(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ce[i.TEXTURE_3D]=G(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),ae(i.DEPTH_TEST),o.setFunc(Rs),he(!1),ge(mu),ae(i.CULL_FACE),Q(Gn);function ae(O){u[O]!==!0&&(i.enable(O),u[O]=!0)}function we(O){u[O]!==!1&&(i.disable(O),u[O]=!1)}function Se(O,Ae){return c[O]!==Ae?(i.bindFramebuffer(O,Ae),c[O]=Ae,O===i.DRAW_FRAMEBUFFER&&(c[i.FRAMEBUFFER]=Ae),O===i.FRAMEBUFFER&&(c[i.DRAW_FRAMEBUFFER]=Ae),!0):!1}function Y(O,Ae){let de=p,Le=!1;if(O){de=f.get(Ae),de===void 0&&(de=[],f.set(Ae,de));let Oe=O.textures;if(de.length!==Oe.length||de[0]!==i.COLOR_ATTACHMENT0){for(let _e=0,Ze=Oe.length;_e<Ze;_e++)de[_e]=i.COLOR_ATTACHMENT0+_e;de.length=Oe.length,Le=!0}}else de[0]!==i.BACK&&(de[0]=i.BACK,Le=!0);Le&&i.drawBuffers(de)}function me(O){return x!==O?(i.useProgram(O),x=O,!0):!1}let W={[$i]:i.FUNC_ADD,[xp]:i.FUNC_SUBTRACT,[yp]:i.FUNC_REVERSE_SUBTRACT};W[_p]=i.MIN,W[vp]=i.MAX;let B={[Mp]:i.ZERO,[bp]:i.ONE,[Ep]:i.SRC_COLOR,[xl]:i.SRC_ALPHA,[Cp]:i.SRC_ALPHA_SATURATE,[Ap]:i.DST_COLOR,[Sp]:i.DST_ALPHA,[Tp]:i.ONE_MINUS_SRC_COLOR,[yl]:i.ONE_MINUS_SRC_ALPHA,[Rp]:i.ONE_MINUS_DST_COLOR,[wp]:i.ONE_MINUS_DST_ALPHA,[Ip]:i.CONSTANT_COLOR,[Pp]:i.ONE_MINUS_CONSTANT_COLOR,[Lp]:i.CONSTANT_ALPHA,[Dp]:i.ONE_MINUS_CONSTANT_ALPHA};function Q(O,Ae,de,Le,Oe,_e,Ze,Xe,Wt,Lt){if(O===Gn){m===!0&&(we(i.BLEND),m=!1);return}if(m===!1&&(ae(i.BLEND),m=!0),O!==gp){if(O!==g||Lt!==I){if((T!==$i||R!==$i)&&(i.blendEquation(i.FUNC_ADD),T=$i,R=$i),Lt)switch(O){case As:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bn:i.blendFunc(i.ONE,i.ONE);break;case gu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:et("WebGLState: Invalid blending: ",O);break}else switch(O){case As:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case gu:et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xu:et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:et("WebGLState: Invalid blending: ",O);break}S=null,v=null,b=null,M=null,y.set(0,0,0),w=0,g=O,I=Lt}return}Oe=Oe||Ae,_e=_e||de,Ze=Ze||Le,(Ae!==T||Oe!==R)&&(i.blendEquationSeparate(W[Ae],W[Oe]),T=Ae,R=Oe),(de!==S||Le!==v||_e!==b||Ze!==M)&&(i.blendFuncSeparate(B[de],B[Le],B[_e],B[Ze]),S=de,v=Le,b=_e,M=Ze),(Xe.equals(y)===!1||Wt!==w)&&(i.blendColor(Xe.r,Xe.g,Xe.b,Wt),y.copy(Xe),w=Wt),g=O,I=!1}function $(O,Ae){O.side===Bt?we(i.CULL_FACE):ae(i.CULL_FACE);let de=O.side===rn;Ae&&(de=!de),he(de),O.blending===As&&O.transparent===!1?Q(Gn):Q(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let Le=O.stencilWrite;l.setTest(Le),Le&&(l.setMask(O.stencilWriteMask),l.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),l.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Fe(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ae(i.SAMPLE_ALPHA_TO_COVERAGE):we(i.SAMPLE_ALPHA_TO_COVERAGE)}function he(O){P!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),P=O)}function ge(O){O!==fp?(ae(i.CULL_FACE),O!==U&&(O===mu?i.cullFace(i.BACK):O===pp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):we(i.CULL_FACE),U=O}function xe(O){O!==q&&(J&&i.lineWidth(O),q=O)}function Fe(O,Ae,de){O?(ae(i.POLYGON_OFFSET_FILL),(ne!==Ae||H!==de)&&(ne=Ae,H=de,o.getReversed()&&(Ae=-Ae),i.polygonOffset(Ae,de))):we(i.POLYGON_OFFSET_FILL)}function Ve(O){O?ae(i.SCISSOR_TEST):we(i.SCISSOR_TEST)}function Be(O){O===void 0&&(O=i.TEXTURE0+j-1),Me!==O&&(i.activeTexture(O),Me=O)}function E(O,Ae,de){de===void 0&&(Me===null?de=i.TEXTURE0+j-1:de=Me);let Le=ve[de];Le===void 0&&(Le={type:void 0,texture:void 0},ve[de]=Le),(Le.type!==O||Le.texture!==Ae)&&(Me!==de&&(i.activeTexture(de),Me=de),i.bindTexture(O,Ae||ce[O]),Le.type=O,Le.texture=Ae)}function X(){let O=ve[Me];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function ee(){try{i.compressedTexImage2D(...arguments)}catch(O){et("WebGLState:",O)}}function A(){try{i.compressedTexImage3D(...arguments)}catch(O){et("WebGLState:",O)}}function _(){try{i.texSubImage2D(...arguments)}catch(O){et("WebGLState:",O)}}function F(){try{i.texSubImage3D(...arguments)}catch(O){et("WebGLState:",O)}}function V(){try{i.compressedTexSubImage2D(...arguments)}catch(O){et("WebGLState:",O)}}function ie(){try{i.compressedTexSubImage3D(...arguments)}catch(O){et("WebGLState:",O)}}function be(){try{i.texStorage2D(...arguments)}catch(O){et("WebGLState:",O)}}function Te(){try{i.texStorage3D(...arguments)}catch(O){et("WebGLState:",O)}}function oe(){try{i.texImage2D(...arguments)}catch(O){et("WebGLState:",O)}}function fe(){try{i.texImage3D(...arguments)}catch(O){et("WebGLState:",O)}}function Ie(O){return d[O]!==void 0?d[O]:i.getParameter(O)}function Ke(O,Ae){d[O]!==Ae&&(i.pixelStorei(O,Ae),d[O]=Ae)}function Ne(O){z.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),z.copy(O))}function Pe(O){se.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),se.copy(O))}function Qe(O,Ae){let de=h.get(Ae);de===void 0&&(de=new WeakMap,h.set(Ae,de));let Le=de.get(O);Le===void 0&&(Le=i.getUniformBlockIndex(Ae,O.name),de.set(O,Le))}function it(O,Ae){let Le=h.get(Ae).get(O);a.get(Ae)!==Le&&(i.uniformBlockBinding(Ae,Le,O.__bindingPointIndex),a.set(Ae,Le))}function lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},Me=null,ve={},c={},f=new WeakMap,p=[],x=null,m=!1,g=null,T=null,S=null,v=null,R=null,b=null,M=null,y=new Re(0,0,0),w=0,I=!1,P=null,U=null,q=null,ne=null,H=null,z.set(0,0,i.canvas.width,i.canvas.height),se.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:ae,disable:we,bindFramebuffer:Se,drawBuffers:Y,useProgram:me,setBlending:Q,setMaterial:$,setFlipSided:he,setCullFace:ge,setLineWidth:xe,setPolygonOffset:Fe,setScissorTest:Ve,activeTexture:Be,bindTexture:E,unbindTexture:X,compressedTexImage2D:ee,compressedTexImage3D:A,texImage2D:oe,texImage3D:fe,pixelStorei:Ke,getParameter:Ie,updateUBOMapping:Qe,uniformBlockBinding:it,texStorage2D:be,texStorage3D:Te,texSubImage2D:_,texSubImage3D:F,compressedTexSubImage2D:V,compressedTexSubImage3D:ie,scissor:Ne,viewport:Pe,reset:lt}}function db(i,e,t,n,s,r,o){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new pe,u=new WeakMap,d=new Set,c,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(A){}function x(A,_){return p?new OffscreenCanvas(A,_):Sr("canvas")}function m(A,_,F){let V=1,ie=ee(A);if((ie.width>F||ie.height>F)&&(V=F/Math.max(ie.width,ie.height)),V<1)if(typeof HTMLImageElement!="undefined"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&A instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&A instanceof ImageBitmap||typeof VideoFrame!="undefined"&&A instanceof VideoFrame){let be=Math.floor(V*ie.width),Te=Math.floor(V*ie.height);c===void 0&&(c=x(be,Te));let oe=_?x(be,Te):c;return oe.width=be,oe.height=Te,oe.getContext("2d").drawImage(A,0,0,be,Te),Ye("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+be+"x"+Te+")."),oe}else return"data"in A&&Ye("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),A;return A}function g(A){return A.generateMipmaps}function T(A){i.generateMipmap(A)}function S(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(A,_,F,V,ie,be=!1){if(A!==null){if(i[A]!==void 0)return i[A];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Te;V&&(Te=e.get("EXT_texture_norm16"),Te||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let oe=_;if(_===i.RED&&(F===i.FLOAT&&(oe=i.R32F),F===i.HALF_FLOAT&&(oe=i.R16F),F===i.UNSIGNED_BYTE&&(oe=i.R8),F===i.UNSIGNED_SHORT&&Te&&(oe=Te.R16_EXT),F===i.SHORT&&Te&&(oe=Te.R16_SNORM_EXT)),_===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(oe=i.R8UI),F===i.UNSIGNED_SHORT&&(oe=i.R16UI),F===i.UNSIGNED_INT&&(oe=i.R32UI),F===i.BYTE&&(oe=i.R8I),F===i.SHORT&&(oe=i.R16I),F===i.INT&&(oe=i.R32I)),_===i.RG&&(F===i.FLOAT&&(oe=i.RG32F),F===i.HALF_FLOAT&&(oe=i.RG16F),F===i.UNSIGNED_BYTE&&(oe=i.RG8),F===i.UNSIGNED_SHORT&&Te&&(oe=Te.RG16_EXT),F===i.SHORT&&Te&&(oe=Te.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(oe=i.RG8UI),F===i.UNSIGNED_SHORT&&(oe=i.RG16UI),F===i.UNSIGNED_INT&&(oe=i.RG32UI),F===i.BYTE&&(oe=i.RG8I),F===i.SHORT&&(oe=i.RG16I),F===i.INT&&(oe=i.RG32I)),_===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(oe=i.RGB8UI),F===i.UNSIGNED_SHORT&&(oe=i.RGB16UI),F===i.UNSIGNED_INT&&(oe=i.RGB32UI),F===i.BYTE&&(oe=i.RGB8I),F===i.SHORT&&(oe=i.RGB16I),F===i.INT&&(oe=i.RGB32I)),_===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(oe=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(oe=i.RGBA16UI),F===i.UNSIGNED_INT&&(oe=i.RGBA32UI),F===i.BYTE&&(oe=i.RGBA8I),F===i.SHORT&&(oe=i.RGBA16I),F===i.INT&&(oe=i.RGBA32I)),_===i.RGB&&(F===i.UNSIGNED_SHORT&&Te&&(oe=Te.RGB16_EXT),F===i.SHORT&&Te&&(oe=Te.RGB16_SNORM_EXT),F===i.UNSIGNED_INT_5_9_9_9_REV&&(oe=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(oe=i.R11F_G11F_B10F)),_===i.RGBA){let fe=be?wo:ft.getTransfer(ie);F===i.FLOAT&&(oe=i.RGBA32F),F===i.HALF_FLOAT&&(oe=i.RGBA16F),F===i.UNSIGNED_BYTE&&(oe=fe===Mt?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT&&Te&&(oe=Te.RGBA16_EXT),F===i.SHORT&&Te&&(oe=Te.RGBA16_SNORM_EXT),F===i.UNSIGNED_SHORT_4_4_4_4&&(oe=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(oe=i.RGB5_A1)}return(oe===i.R16F||oe===i.R32F||oe===i.RG16F||oe===i.RG32F||oe===i.RGBA16F||oe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function R(A,_){let F;return A?_===null||_===Qn||_===Gr?F=i.DEPTH24_STENCIL8:_===Ln?F=i.DEPTH32F_STENCIL8:_===Hr&&(F=i.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Qn||_===Gr?F=i.DEPTH_COMPONENT24:_===Ln?F=i.DEPTH_COMPONENT32F:_===Hr&&(F=i.DEPTH_COMPONENT16),F}function b(A,_){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==Gt&&A.minFilter!==Zt?Math.log2(Math.max(_.width,_.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?_.mipmaps.length:1}function M(A){let _=A.target;_.removeEventListener("dispose",M),w(_),_.isVideoTexture&&u.delete(_),_.isHTMLTexture&&d.delete(_)}function y(A){let _=A.target;_.removeEventListener("dispose",y),P(_)}function w(A){let _=n.get(A);if(_.__webglInit===void 0)return;let F=A.source,V=f.get(F);if(V){let ie=V[_.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&I(A),Object.keys(V).length===0&&f.delete(F)}n.remove(A)}function I(A){let _=n.get(A);i.deleteTexture(_.__webglTexture);let F=A.source,V=f.get(F);delete V[_.__cacheKey],o.memory.textures--}function P(A){let _=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(_.__webglFramebuffer[V]))for(let ie=0;ie<_.__webglFramebuffer[V].length;ie++)i.deleteFramebuffer(_.__webglFramebuffer[V][ie]);else i.deleteFramebuffer(_.__webglFramebuffer[V]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[V])}else{if(Array.isArray(_.__webglFramebuffer))for(let V=0;V<_.__webglFramebuffer.length;V++)i.deleteFramebuffer(_.__webglFramebuffer[V]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let V=0;V<_.__webglColorRenderbuffer.length;V++)_.__webglColorRenderbuffer[V]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[V]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let F=A.textures;for(let V=0,ie=F.length;V<ie;V++){let be=n.get(F[V]);be.__webglTexture&&(i.deleteTexture(be.__webglTexture),o.memory.textures--),n.remove(F[V])}n.remove(A)}let U=0;function q(){U=0}function ne(){return U}function H(A){U=A}function j(){let A=U;return A>=s.maxTextures&&Ye("WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),U+=1,A}function J(A){let _=[];return _.push(A.wrapS),_.push(A.wrapT),_.push(A.wrapR||0),_.push(A.magFilter),_.push(A.minFilter),_.push(A.anisotropy),_.push(A.internalFormat),_.push(A.format),_.push(A.type),_.push(A.generateMipmaps),_.push(A.premultiplyAlpha),_.push(A.flipY),_.push(A.unpackAlignment),_.push(A.colorSpace),_.join()}function le(A,_){let F=n.get(A);if(A.isVideoTexture&&E(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&F.__version!==A.version){let V=A.image;if(V===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{we(F,A,_);return}}else A.isExternalTexture&&(F.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+_)}function ye(A,_){let F=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&F.__version!==A.version){we(F,A,_);return}else A.isExternalTexture&&(F.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+_)}function Me(A,_){let F=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&F.__version!==A.version){we(F,A,_);return}t.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+_)}function ve(A,_){let F=n.get(A);if(A.isCubeDepthTexture!==!0&&A.version>0&&F.__version!==A.version){Se(F,A,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+_)}let re={[ai]:i.REPEAT,[Bn]:i.CLAMP_TO_EDGE,[Er]:i.MIRRORED_REPEAT},D={[Gt]:i.NEAREST,[ec]:i.NEAREST_MIPMAP_NEAREST,[qs]:i.NEAREST_MIPMAP_LINEAR,[Zt]:i.LINEAR,[kr]:i.LINEAR_MIPMAP_NEAREST,[jn]:i.LINEAR_MIPMAP_LINEAR},z={[kp]:i.NEVER,[Xp]:i.ALWAYS,[Hp]:i.LESS,[Oc]:i.LEQUAL,[Gp]:i.EQUAL,[Bc]:i.GEQUAL,[Vp]:i.GREATER,[Wp]:i.NOTEQUAL};function se(A,_){if(_.type===Ln&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===Zt||_.magFilter===kr||_.magFilter===qs||_.magFilter===jn||_.minFilter===Zt||_.minFilter===kr||_.minFilter===qs||_.minFilter===jn)&&Ye("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,re[_.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,re[_.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,re[_.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,D[_.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,D[_.minFilter]),_.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,z[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Gt||_.minFilter!==qs&&_.minFilter!==jn||_.type===Ln&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function G(A,_){let F=!1;A.__webglInit===void 0&&(A.__webglInit=!0,_.addEventListener("dispose",M));let V=_.source,ie=f.get(V);ie===void 0&&(ie={},f.set(V,ie));let be=J(_);if(be!==A.__cacheKey){ie[be]===void 0&&(ie[be]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,F=!0),ie[be].usedTimes++;let Te=ie[A.__cacheKey];Te!==void 0&&(ie[A.__cacheKey].usedTimes--,Te.usedTimes===0&&I(_)),A.__cacheKey=be,A.__webglTexture=ie[be].texture}return F}function ce(A,_,F){return Math.floor(Math.floor(A/F)/_)}function ae(A,_,F,V){let be=A.updateRanges;if(be.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,F,V,_.data);else{be.sort((Ke,Ne)=>Ke.start-Ne.start);let Te=0;for(let Ke=1;Ke<be.length;Ke++){let Ne=be[Te],Pe=be[Ke],Qe=Ne.start+Ne.count,it=ce(Pe.start,_.width,4),lt=ce(Ne.start,_.width,4);Pe.start<=Qe+1&&it===lt&&ce(Pe.start+Pe.count-1,_.width,4)===it?Ne.count=Math.max(Ne.count,Pe.start+Pe.count-Ne.start):(++Te,be[Te]=Pe)}be.length=Te+1;let oe=t.getParameter(i.UNPACK_ROW_LENGTH),fe=t.getParameter(i.UNPACK_SKIP_PIXELS),Ie=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let Ke=0,Ne=be.length;Ke<Ne;Ke++){let Pe=be[Ke],Qe=Math.floor(Pe.start/4),it=Math.ceil(Pe.count/4),lt=Qe%_.width,O=Math.floor(Qe/_.width),Ae=it,de=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,lt),t.pixelStorei(i.UNPACK_SKIP_ROWS,O),t.texSubImage2D(i.TEXTURE_2D,0,lt,O,Ae,de,F,V,_.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,oe),t.pixelStorei(i.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ie)}}function we(A,_,F){let V=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(V=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(V=i.TEXTURE_3D);let ie=G(A,_),be=_.source;t.bindTexture(V,A.__webglTexture,i.TEXTURE0+F);let Te=n.get(be);if(be.version!==Te.__version||ie===!0){if(t.activeTexture(i.TEXTURE0+F),(typeof ImageBitmap!="undefined"&&_.image instanceof ImageBitmap)===!1){let de=ft.getPrimaries(ft.workingColorSpace),Le=_.colorSpace===Ui?null:ft.getPrimaries(_.colorSpace),Oe=_.colorSpace===Ui||de===Le?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe)}t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let fe=m(_.image,!1,s.maxTextureSize);fe=X(_,fe);let Ie=r.convert(_.format,_.colorSpace),Ke=r.convert(_.type),Ne=v(_.internalFormat,Ie,Ke,_.normalized,_.colorSpace,_.isVideoTexture);se(V,_);let Pe,Qe=_.mipmaps,it=_.isVideoTexture!==!0,lt=Te.__version===void 0||ie===!0,O=be.dataReady,Ae=b(_,fe);if(_.isDepthTexture)Ne=R(_.format===as,_.type),lt&&(it?t.texStorage2D(i.TEXTURE_2D,1,Ne,fe.width,fe.height):t.texImage2D(i.TEXTURE_2D,0,Ne,fe.width,fe.height,0,Ie,Ke,null));else if(_.isDataTexture)if(Qe.length>0){it&&lt&&t.texStorage2D(i.TEXTURE_2D,Ae,Ne,Qe[0].width,Qe[0].height);for(let de=0,Le=Qe.length;de<Le;de++)Pe=Qe[de],it?O&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Pe.width,Pe.height,Ie,Ke,Pe.data):t.texImage2D(i.TEXTURE_2D,de,Ne,Pe.width,Pe.height,0,Ie,Ke,Pe.data);_.generateMipmaps=!1}else it?(lt&&t.texStorage2D(i.TEXTURE_2D,Ae,Ne,fe.width,fe.height),O&&ae(_,fe,Ie,Ke)):t.texImage2D(i.TEXTURE_2D,0,Ne,fe.width,fe.height,0,Ie,Ke,fe.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){it&&lt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ae,Ne,Qe[0].width,Qe[0].height,fe.depth);for(let de=0,Le=Qe.length;de<Le;de++)if(Pe=Qe[de],_.format!==Dn)if(Ie!==null)if(it){if(O)if(_.layerUpdates.size>0){let Oe=Lu(Pe.width,Pe.height,_.format,_.type);for(let _e of _.layerUpdates){let Ze=Pe.data.subarray(_e*Oe/Pe.data.BYTES_PER_ELEMENT,(_e+1)*Oe/Pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,_e,Pe.width,Pe.height,1,Ie,Ze)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,Pe.width,Pe.height,fe.depth,Ie,Pe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,de,Ne,Pe.width,Pe.height,fe.depth,0,Pe.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?O&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,Pe.width,Pe.height,fe.depth,Ie,Ke,Pe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,de,Ne,Pe.width,Pe.height,fe.depth,0,Ie,Ke,Pe.data)}else{it&&lt&&t.texStorage2D(i.TEXTURE_2D,Ae,Ne,Qe[0].width,Qe[0].height);for(let de=0,Le=Qe.length;de<Le;de++)Pe=Qe[de],_.format!==Dn?Ie!==null?it?O&&t.compressedTexSubImage2D(i.TEXTURE_2D,de,0,0,Pe.width,Pe.height,Ie,Pe.data):t.compressedTexImage2D(i.TEXTURE_2D,de,Ne,Pe.width,Pe.height,0,Pe.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?O&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Pe.width,Pe.height,Ie,Ke,Pe.data):t.texImage2D(i.TEXTURE_2D,de,Ne,Pe.width,Pe.height,0,Ie,Ke,Pe.data)}else if(_.isDataArrayTexture)if(it){if(lt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ae,Ne,fe.width,fe.height,fe.depth),O)if(_.layerUpdates.size>0){let de=Lu(fe.width,fe.height,_.format,_.type);for(let Le of _.layerUpdates){let Oe=fe.data.subarray(Le*de/fe.data.BYTES_PER_ELEMENT,(Le+1)*de/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Le,fe.width,fe.height,1,Ie,Ke,Oe)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,Ie,Ke,fe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ne,fe.width,fe.height,fe.depth,0,Ie,Ke,fe.data);else if(_.isData3DTexture)it?(lt&&t.texStorage3D(i.TEXTURE_3D,Ae,Ne,fe.width,fe.height,fe.depth),O&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,Ie,Ke,fe.data)):t.texImage3D(i.TEXTURE_3D,0,Ne,fe.width,fe.height,fe.depth,0,Ie,Ke,fe.data);else if(_.isFramebufferTexture){if(lt)if(it)t.texStorage2D(i.TEXTURE_2D,Ae,Ne,fe.width,fe.height);else{let de=fe.width,Le=fe.height;for(let Oe=0;Oe<Ae;Oe++)t.texImage2D(i.TEXTURE_2D,Oe,Ne,de,Le,0,Ie,Ke,null),de>>=1,Le>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in i){let de=i.canvas;if(de.hasAttribute("layoutsubtree")||de.setAttribute("layoutsubtree","true"),fe.parentNode!==de){de.appendChild(fe),d.add(_),de.onpaint=Le=>{let Oe=Le.changedElements;for(let _e of d)Oe.includes(_e.image)&&(_e.needsUpdate=!0)},de.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,fe);else{let Oe=i.RGBA,_e=i.RGBA,Ze=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Oe,_e,Ze,fe)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Qe.length>0){if(it&&lt){let de=ee(Qe[0]);t.texStorage2D(i.TEXTURE_2D,Ae,Ne,de.width,de.height)}for(let de=0,Le=Qe.length;de<Le;de++)Pe=Qe[de],it?O&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Ie,Ke,Pe):t.texImage2D(i.TEXTURE_2D,de,Ne,Ie,Ke,Pe);_.generateMipmaps=!1}else if(it){if(lt){let de=ee(fe);t.texStorage2D(i.TEXTURE_2D,Ae,Ne,de.width,de.height)}O&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ie,Ke,fe)}else t.texImage2D(i.TEXTURE_2D,0,Ne,Ie,Ke,fe);g(_)&&T(V),Te.__version=be.version,_.onUpdate&&_.onUpdate(_)}A.__version=_.version}function Se(A,_,F){if(_.image.length!==6)return;let V=G(A,_),ie=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+F);let be=n.get(ie);if(ie.version!==be.__version||V===!0){t.activeTexture(i.TEXTURE0+F);let Te=ft.getPrimaries(ft.workingColorSpace),oe=_.colorSpace===Ui?null:ft.getPrimaries(_.colorSpace),fe=_.colorSpace===Ui||Te===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let Ie=_.isCompressedTexture||_.image[0].isCompressedTexture,Ke=_.image[0]&&_.image[0].isDataTexture,Ne=[];for(let _e=0;_e<6;_e++)!Ie&&!Ke?Ne[_e]=m(_.image[_e],!0,s.maxCubemapSize):Ne[_e]=Ke?_.image[_e].image:_.image[_e],Ne[_e]=X(_,Ne[_e]);let Pe=Ne[0],Qe=r.convert(_.format,_.colorSpace),it=r.convert(_.type),lt=v(_.internalFormat,Qe,it,_.normalized,_.colorSpace),O=_.isVideoTexture!==!0,Ae=be.__version===void 0||V===!0,de=ie.dataReady,Le=b(_,Pe);se(i.TEXTURE_CUBE_MAP,_);let Oe;if(Ie){O&&Ae&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,lt,Pe.width,Pe.height);for(let _e=0;_e<6;_e++){Oe=Ne[_e].mipmaps;for(let Ze=0;Ze<Oe.length;Ze++){let Xe=Oe[Ze];_.format!==Dn?Qe!==null?O?de&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ze,0,0,Xe.width,Xe.height,Qe,Xe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ze,lt,Xe.width,Xe.height,0,Xe.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ze,0,0,Xe.width,Xe.height,Qe,it,Xe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ze,lt,Xe.width,Xe.height,0,Qe,it,Xe.data)}}}else{if(Oe=_.mipmaps,O&&Ae){Oe.length>0&&Le++;let _e=ee(Ne[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,lt,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(Ke){O?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,Ne[_e].width,Ne[_e].height,Qe,it,Ne[_e].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,lt,Ne[_e].width,Ne[_e].height,0,Qe,it,Ne[_e].data);for(let Ze=0;Ze<Oe.length;Ze++){let Wt=Oe[Ze].image[_e].image;O?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ze+1,0,0,Wt.width,Wt.height,Qe,it,Wt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ze+1,lt,Wt.width,Wt.height,0,Qe,it,Wt.data)}}else{O?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,Qe,it,Ne[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,lt,Qe,it,Ne[_e]);for(let Ze=0;Ze<Oe.length;Ze++){let Xe=Oe[Ze];O?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ze+1,0,0,Qe,it,Xe.image[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ze+1,lt,Qe,it,Xe.image[_e])}}}g(_)&&T(i.TEXTURE_CUBE_MAP),be.__version=ie.version,_.onUpdate&&_.onUpdate(_)}A.__version=_.version}function Y(A,_,F,V,ie,be){let Te=r.convert(F.format,F.colorSpace),oe=r.convert(F.type),fe=v(F.internalFormat,Te,oe,F.normalized,F.colorSpace),Ie=n.get(_),Ke=n.get(F);if(Ke.__renderTarget=_,!Ie.__hasExternalTextures){let Ne=Math.max(1,_.width>>be),Pe=Math.max(1,_.height>>be);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?t.texImage3D(ie,be,fe,Ne,Pe,_.depth,0,Te,oe,null):t.texImage2D(ie,be,fe,Ne,Pe,0,Te,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),Be(_)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,V,ie,Ke.__webglTexture,0,Ve(_)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,V,ie,Ke.__webglTexture,be),t.bindFramebuffer(i.FRAMEBUFFER,null)}function me(A,_,F){if(i.bindRenderbuffer(i.RENDERBUFFER,A),_.depthBuffer){let V=_.depthTexture,ie=V&&V.isDepthTexture?V.type:null,be=R(_.stencilBuffer,ie),Te=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Be(_)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ve(_),be,_.width,_.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ve(_),be,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,be,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,A)}else{let V=_.textures;for(let ie=0;ie<V.length;ie++){let be=V[ie],Te=r.convert(be.format,be.colorSpace),oe=r.convert(be.type),fe=v(be.internalFormat,Te,oe,be.normalized,be.colorSpace);Be(_)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ve(_),fe,_.width,_.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ve(_),fe,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,fe,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function W(A,_,F){let V=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=n.get(_.depthTexture);if(ie.__renderTarget=_,(!ie.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),V){if(ie.__webglInit===void 0&&(ie.__webglInit=!0,_.depthTexture.addEventListener("dispose",M)),ie.__webglTexture===void 0){ie.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture),se(i.TEXTURE_CUBE_MAP,_.depthTexture);let Ie=r.convert(_.depthTexture.format),Ke=r.convert(_.depthTexture.type),Ne;_.depthTexture.format===li?Ne=i.DEPTH_COMPONENT24:_.depthTexture.format===as&&(Ne=i.DEPTH24_STENCIL8);for(let Pe=0;Pe<6;Pe++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Ne,_.width,_.height,0,Ie,Ke,null)}}else le(_.depthTexture,0);let be=ie.__webglTexture,Te=Ve(_),oe=V?i.TEXTURE_CUBE_MAP_POSITIVE_X+F:i.TEXTURE_2D,fe=_.depthTexture.format===as?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===li)Be(_)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,oe,be,0,Te):i.framebufferTexture2D(i.FRAMEBUFFER,fe,oe,be,0);else if(_.depthTexture.format===as)Be(_)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,oe,be,0,Te):i.framebufferTexture2D(i.FRAMEBUFFER,fe,oe,be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function B(A){let _=n.get(A),F=A.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==A.depthTexture){let V=A.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),V){let ie=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,V.removeEventListener("dispose",ie)};V.addEventListener("dispose",ie),_.__depthDisposeCallback=ie}_.__boundDepthTexture=V}if(A.depthTexture&&!_.__autoAllocateDepthBuffer)if(F)for(let V=0;V<6;V++)W(_.__webglFramebuffer[V],A,V);else{let V=A.texture.mipmaps;V&&V.length>0?W(_.__webglFramebuffer[0],A,0):W(_.__webglFramebuffer,A,0)}else if(F){_.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[V]),_.__webglDepthbuffer[V]===void 0)_.__webglDepthbuffer[V]=i.createRenderbuffer(),me(_.__webglDepthbuffer[V],A,!1);else{let ie=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=_.__webglDepthbuffer[V];i.bindRenderbuffer(i.RENDERBUFFER,be),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,be)}}else{let V=A.texture.mipmaps;if(V&&V.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),me(_.__webglDepthbuffer,A,!1);else{let ie=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,be),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,be)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Q(A,_,F){let V=n.get(A);_!==void 0&&Y(V.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&B(A)}function $(A){let _=A.texture,F=n.get(A),V=n.get(_);A.addEventListener("dispose",y);let ie=A.textures,be=A.isWebGLCubeRenderTarget===!0,Te=ie.length>1;if(Te||(V.__webglTexture===void 0&&(V.__webglTexture=i.createTexture()),V.__version=_.version,o.memory.textures++),be){F.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(_.mipmaps&&_.mipmaps.length>0){F.__webglFramebuffer[oe]=[];for(let fe=0;fe<_.mipmaps.length;fe++)F.__webglFramebuffer[oe][fe]=i.createFramebuffer()}else F.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){F.__webglFramebuffer=[];for(let oe=0;oe<_.mipmaps.length;oe++)F.__webglFramebuffer[oe]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(Te)for(let oe=0,fe=ie.length;oe<fe;oe++){let Ie=n.get(ie[oe]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&Be(A)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let oe=0;oe<ie.length;oe++){let fe=ie[oe];F.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[oe]);let Ie=r.convert(fe.format,fe.colorSpace),Ke=r.convert(fe.type),Ne=v(fe.internalFormat,Ie,Ke,fe.normalized,fe.colorSpace,A.isXRRenderTarget===!0),Pe=Ve(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe,Ne,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,F.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),me(F.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(be){t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture),se(i.TEXTURE_CUBE_MAP,_);for(let oe=0;oe<6;oe++)if(_.mipmaps&&_.mipmaps.length>0)for(let fe=0;fe<_.mipmaps.length;fe++)Y(F.__webglFramebuffer[oe][fe],A,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,fe);else Y(F.__webglFramebuffer[oe],A,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);g(_)&&T(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let oe=0,fe=ie.length;oe<fe;oe++){let Ie=ie[oe],Ke=n.get(Ie),Ne=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Ne=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ne,Ke.__webglTexture),se(Ne,Ie),Y(F.__webglFramebuffer,A,Ie,i.COLOR_ATTACHMENT0+oe,Ne,0),g(Ie)&&T(Ne)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(oe=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,V.__webglTexture),se(oe,_),_.mipmaps&&_.mipmaps.length>0)for(let fe=0;fe<_.mipmaps.length;fe++)Y(F.__webglFramebuffer[fe],A,_,i.COLOR_ATTACHMENT0,oe,fe);else Y(F.__webglFramebuffer,A,_,i.COLOR_ATTACHMENT0,oe,0);g(_)&&T(oe),t.unbindTexture()}A.depthBuffer&&B(A)}function he(A){let _=A.textures;for(let F=0,V=_.length;F<V;F++){let ie=_[F];if(g(ie)){let be=S(A),Te=n.get(ie).__webglTexture;t.bindTexture(be,Te),T(be),t.unbindTexture()}}}let ge=[],xe=[];function Fe(A){if(A.samples>0){if(Be(A)===!1){let _=A.textures,F=A.width,V=A.height,ie=i.COLOR_BUFFER_BIT,be=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(A),oe=_.length>1;if(oe)for(let Ie=0;Ie<_.length;Ie++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer);let fe=A.texture.mipmaps;fe&&fe.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Ie=0;Ie<_.length;Ie++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[Ie]);let Ke=n.get(_[Ie]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ke,0)}i.blitFramebuffer(0,0,F,V,0,0,F,V,ie,i.NEAREST),a===!0&&(ge.length=0,xe.length=0,ge.push(i.COLOR_ATTACHMENT0+Ie),A.depthBuffer&&A.resolveDepthBuffer===!1&&(ge.push(be),xe.push(be),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,xe)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ge))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let Ie=0;Ie<_.length;Ie++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,Te.__webglColorRenderbuffer[Ie]);let Ke=n.get(_[Ie]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,Ke,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&a){let _=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function Ve(A){return Math.min(s.maxSamples,A.samples)}function Be(A){let _=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function E(A){let _=o.render.frame;u.get(A)!==_&&(u.set(A,_),A.update())}function X(A,_){let F=A.colorSpace,V=A.format,ie=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||F!==xn&&F!==Ui&&(ft.getTransfer(F)===Mt?(V!==Dn||ie!==En)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):et("WebGLTextures: Unsupported texture color space:",F)),_}function ee(A){return typeof HTMLImageElement!="undefined"&&A instanceof HTMLImageElement?(h.width=A.naturalWidth||A.width,h.height=A.naturalHeight||A.height):typeof VideoFrame!="undefined"&&A instanceof VideoFrame?(h.width=A.displayWidth,h.height=A.displayHeight):(h.width=A.width,h.height=A.height),h}this.allocateTextureUnit=j,this.resetTextureUnits=q,this.getTextureUnits=ne,this.setTextureUnits=H,this.setTexture2D=le,this.setTexture2DArray=ye,this.setTexture3D=Me,this.setTextureCube=ve,this.rebindTextures=Q,this.setupRenderTarget=$,this.updateRenderTargetMipmap=he,this.updateMultisampleRenderTarget=Fe,this.setupDepthRenderbuffer=B,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=Be,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function fb(i,e){function t(n,s=Ui){let r,o=ft.getTransfer(s);if(n===En)return i.UNSIGNED_BYTE;if(n===nc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ic)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Mu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===bu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===_u)return i.BYTE;if(n===vu)return i.SHORT;if(n===Hr)return i.UNSIGNED_SHORT;if(n===tc)return i.INT;if(n===Qn)return i.UNSIGNED_INT;if(n===Ln)return i.FLOAT;if(n===dn)return i.HALF_FLOAT;if(n===Eu)return i.ALPHA;if(n===Tu)return i.RGB;if(n===Dn)return i.RGBA;if(n===li)return i.DEPTH_COMPONENT;if(n===as)return i.DEPTH_STENCIL;if(n===sc)return i.RED;if(n===rc)return i.RED_INTEGER;if(n===ls)return i.RG;if(n===oc)return i.RG_INTEGER;if(n===ac)return i.RGBA_INTEGER;if(n===pa||n===ma||n===ga||n===xa)if(o===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===lc||n===cc||n===hc||n===uc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===lc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===cc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===hc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===uc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===dc||n===fc||n===pc||n===mc||n===gc||n===ya||n===xc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===dc||n===fc)return o===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===pc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===mc)return r.COMPRESSED_R11_EAC;if(n===gc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ya)return r.COMPRESSED_RG11_EAC;if(n===xc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===yc||n===_c||n===vc||n===Mc||n===bc||n===Ec||n===Tc||n===Sc||n===wc||n===Ac||n===Rc||n===Cc||n===Ic||n===Pc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===yc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_c)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===vc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Mc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===bc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ec)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Tc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ac)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Rc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Cc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ic)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Pc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Lc||n===Dc||n===Nc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Lc)return o===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Dc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Nc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Uc||n===zc||n===_a||n===Fc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Uc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===zc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_a)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Gr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var pb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mb=`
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

}`,$u=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ko(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Nt({vertexShader:pb,fragmentShader:mb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new N(new is(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ju=class extends ci{constructor(e,t){super();let n=this,s=null,r=1,o=null,l="local-floor",a=1,h=null,u=null,d=null,c=null,f=null,p=null,x=typeof XRWebGLBinding!="undefined",m=new $u,g={},T=t.getContextAttributes(),S=null,v=null,R=[],b=[],M=new pe,y=null,w=new $t;w.viewport=new Tt;let I=new $t;I.viewport=new Tt;let P=[w,I],U=new Kl,q=null,ne=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let ce=R[G];return ce===void 0&&(ce=new Rr,R[G]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(G){let ce=R[G];return ce===void 0&&(ce=new Rr,R[G]=ce),ce.getGripSpace()},this.getHand=function(G){let ce=R[G];return ce===void 0&&(ce=new Rr,R[G]=ce),ce.getHandSpace()};function H(G){let ce=b.indexOf(G.inputSource);if(ce===-1)return;let ae=R[ce];ae!==void 0&&(ae.update(G.inputSource,G.frame,h||o),ae.dispatchEvent({type:G.type,data:G.inputSource}))}function j(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",J);for(let G=0;G<R.length;G++){let ce=b[G];ce!==null&&(b[G]=null,R[G].disconnect(ce))}q=null,ne=null,m.reset();for(let G in g)delete g[G];e.setRenderTarget(S),f=null,c=null,d=null,s=null,v=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){l=G,n.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(G){h=G},this.getBaseLayer=function(){return c!==null?c:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",j),s.addEventListener("inputsourceschange",J),T.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(M),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,we=null,Se=null;T.depth&&(Se=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=T.stencil?as:li,we=T.stencil?Gr:Qn);let Y={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:r};d=this.getBinding(),c=d.createProjectionLayer(Y),s.updateRenderState({layers:[c]}),e.setPixelRatio(1),e.setSize(c.textureWidth,c.textureHeight,!1),v=new Qt(c.textureWidth,c.textureHeight,{format:Dn,type:En,depthTexture:new Ri(c.textureWidth,c.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1})}else{let ae={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ae),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Qt(f.framebufferWidth,f.framebufferHeight,{format:Dn,type:En,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(a),h=null,o=await s.requestReferenceSpace(l),se.setContext(s),se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J(G){for(let ce=0;ce<G.removed.length;ce++){let ae=G.removed[ce],we=b.indexOf(ae);we>=0&&(b[we]=null,R[we].disconnect(ae))}for(let ce=0;ce<G.added.length;ce++){let ae=G.added[ce],we=b.indexOf(ae);if(we===-1){for(let Y=0;Y<R.length;Y++)if(Y>=b.length){b.push(ae),we=Y;break}else if(b[Y]===null){b[Y]=ae,we=Y;break}if(we===-1)break}let Se=R[we];Se&&Se.connect(ae)}}let le=new L,ye=new L;function Me(G,ce,ae){le.setFromMatrixPosition(ce.matrixWorld),ye.setFromMatrixPosition(ae.matrixWorld);let we=le.distanceTo(ye),Se=ce.projectionMatrix.elements,Y=ae.projectionMatrix.elements,me=Se[14]/(Se[10]-1),W=Se[14]/(Se[10]+1),B=(Se[9]+1)/Se[5],Q=(Se[9]-1)/Se[5],$=(Se[8]-1)/Se[0],he=(Y[8]+1)/Y[0],ge=me*$,xe=me*he,Fe=we/(-$+he),Ve=Fe*-$;if(ce.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(Ve),G.translateZ(Fe),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),Se[10]===-1)G.projectionMatrix.copy(ce.projectionMatrix),G.projectionMatrixInverse.copy(ce.projectionMatrixInverse);else{let Be=me+Fe,E=W+Fe,X=ge-Ve,ee=xe+(we-Ve),A=B*W/E*Be,_=Q*W/E*Be;G.projectionMatrix.makePerspective(X,ee,A,_,Be,E),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function ve(G,ce){ce===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(ce.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let ce=G.near,ae=G.far;m.texture!==null&&(m.depthNear>0&&(ce=m.depthNear),m.depthFar>0&&(ae=m.depthFar)),U.near=I.near=w.near=ce,U.far=I.far=w.far=ae,(q!==U.near||ne!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),q=U.near,ne=U.far),U.layers.mask=G.layers.mask|6,w.layers.mask=U.layers.mask&-5,I.layers.mask=U.layers.mask&-3;let we=G.parent,Se=U.cameras;ve(U,we);for(let Y=0;Y<Se.length;Y++)ve(Se[Y],we);Se.length===2?Me(U,w,I):U.projectionMatrix.copy(w.projectionMatrix),re(G,U,we)};function re(G,ce,ae){ae===null?G.matrix.copy(ce.matrixWorld):(G.matrix.copy(ae.matrixWorld),G.matrix.invert(),G.matrix.multiply(ce.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(ce.projectionMatrix),G.projectionMatrixInverse.copy(ce.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Ps*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(c===null&&f===null))return a},this.setFoveation=function(G){a=G,c!==null&&(c.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(G){return g[G]};let D=null;function z(G,ce){if(u=ce.getViewerPose(h||o),p=ce,u!==null){let ae=u.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let we=!1;ae.length!==U.cameras.length&&(U.cameras.length=0,we=!0);for(let W=0;W<ae.length;W++){let B=ae[W],Q=null;if(f!==null)Q=f.getViewport(B);else{let he=d.getViewSubImage(c,B);Q=he.viewport,W===0&&(e.setRenderTargetTextures(v,he.colorTexture,he.depthStencilTexture),e.setRenderTarget(v))}let $=P[W];$===void 0&&($=new $t,$.layers.enable(W),$.viewport=new Tt,P[W]=$),$.matrix.fromArray(B.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(B.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(Q.x,Q.y,Q.width,Q.height),W===0&&(U.matrix.copy($.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),we===!0&&U.cameras.push($)}let Se=s.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let W=d.getDepthInformation(ae[0]);W&&W.isValid&&W.texture&&m.init(W,s.renderState)}if(Se&&Se.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let W=0;W<ae.length;W++){let B=ae[W].camera;if(B){let Q=g[B];Q||(Q=new ko,g[B]=Q);let $=d.getCameraImage(B);Q.sourceTexture=$}}}}for(let ae=0;ae<R.length;ae++){let we=b[ae],Se=R[ae];we!==null&&Se!==void 0&&Se.update(we,ce,h||o)}D&&D(G,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),p=null}let se=new Sm;se.setAnimationLoop(z),this.setAnimationLoop=function(G){D=G},this.dispose=function(){}}},gb=new rt,Pm=new ot;Pm.set(-1,0,0,0,1,0,0,0,1);function xb(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Cu(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,T,S,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),c(m,g),g.isMeshPhysicalMaterial&&f(m,g,v)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&l(m,g)):g.isPointsMaterial?a(m,g,T,S):g.isSpriteMaterial?h(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===rn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===rn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let T=e.get(g),S=T.envMap,v=T.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(gb.makeRotationFromEuler(v)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Pm),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function l(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function a(m,g,T,S){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*T,m.scale.value=S*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function c(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,T){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===rn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let T=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function yb(i,e,t,n){let s={},r={},o=[],l=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function a(v,R){let b=R.program;n.uniformBlockBinding(v,b)}function h(v,R){let b=s[v.id];b===void 0&&(m(v),b=u(v),s[v.id]=b,v.addEventListener("dispose",T));let M=R.program;n.updateUBOMapping(v,M);let y=e.render.frame;r[v.id]!==y&&(c(v),r[v.id]=y)}function u(v){let R=d();v.__bindingPointIndex=R;let b=i.createBuffer(),M=v.__size,y=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,M,y),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,R,b),b}function d(){for(let v=0;v<l;v++)if(o.indexOf(v)===-1)return o.push(v),v;return et("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function c(v){let R=s[v.id],b=v.uniforms,M=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let y=0,w=b.length;y<w;y++){let I=b[y];if(Array.isArray(I))for(let P=0,U=I.length;P<U;P++)f(I[P],y,P,M);else f(I,y,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(v,R,b,M){if(x(v,R,b,M)===!0){let y=v.__offset,w=v.value;if(Array.isArray(w)){let I=0;for(let P=0;P<w.length;P++){let U=w[P],q=g(U);p(U,v.__data,I),typeof U!="number"&&typeof U!="boolean"&&!U.isMatrix3&&!ArrayBuffer.isView(U)&&(I+=q.storage/Float32Array.BYTES_PER_ELEMENT)}}else p(w,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,v.__data)}}function p(v,R,b){typeof v=="number"||typeof v=="boolean"?R[0]=v:v.isMatrix3?(R[0]=v.elements[0],R[1]=v.elements[1],R[2]=v.elements[2],R[3]=0,R[4]=v.elements[3],R[5]=v.elements[4],R[6]=v.elements[5],R[7]=0,R[8]=v.elements[6],R[9]=v.elements[7],R[10]=v.elements[8],R[11]=0):ArrayBuffer.isView(v)?R.set(new v.constructor(v.buffer,v.byteOffset,R.length)):v.toArray(R,b)}function x(v,R,b,M){let y=v.value,w=R+"_"+b;if(M[w]===void 0)return typeof y=="number"||typeof y=="boolean"?M[w]=y:ArrayBuffer.isView(y)?M[w]=y.slice():M[w]=y.clone(),!0;{let I=M[w];if(typeof y=="number"||typeof y=="boolean"){if(I!==y)return M[w]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(I.equals(y)===!1)return I.copy(y),!0}}return!1}function m(v){let R=v.uniforms,b=0,M=16;for(let w=0,I=R.length;w<I;w++){let P=Array.isArray(R[w])?R[w]:[R[w]];for(let U=0,q=P.length;U<q;U++){let ne=P[U],H=Array.isArray(ne.value)?ne.value:[ne.value];for(let j=0,J=H.length;j<J;j++){let le=H[j],ye=g(le),Me=b%M,ve=Me%ye.boundary,re=Me+ve;b+=ve,re!==0&&M-re<ye.storage&&(b+=M-re),ne.__data=new Float32Array(ye.storage/Float32Array.BYTES_PER_ELEMENT),ne.__offset=b,b+=ye.storage}}}let y=b%M;return y>0&&(b+=M-y),v.__size=b,v.__cache={},this}function g(v){let R={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(R.boundary=4,R.storage=4):v.isVector2?(R.boundary=8,R.storage=8):v.isVector3||v.isColor?(R.boundary=16,R.storage=12):v.isVector4?(R.boundary=16,R.storage=16):v.isMatrix3?(R.boundary=48,R.storage=48):v.isMatrix4?(R.boundary=64,R.storage=64):v.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(R.boundary=16,R.storage=v.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",v),R}function T(v){let R=v.target;R.removeEventListener("dispose",T);let b=o.indexOf(R.__bindingPointIndex);o.splice(b,1),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function S(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:a,update:h,dispose:S}}var _b=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),pi=null;function vb(){return pi===null&&(pi=new Qi(_b,16,16,ls,dn),pi.name="DFG_LUT",pi.minFilter=Zt,pi.magFilter=Zt,pi.wrapS=Bn,pi.wrapT=Bn,pi.generateMipmaps=!1,pi.needsUpdate=!0),pi}var Wc=class{constructor(e={}){let{canvas:t=qp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:c=!1,outputBufferType:f=En}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=f,m=new Set([ac,oc,rc]),g=new Set([En,Qn,Hr,Gr,nc,ic]),T=new Uint32Array(4),S=new Int32Array(4),v=new L,R=null,b=null,M=[],y=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,P=!1,U=null,q=null,ne=null,H=null;this._outputColorSpace=Ft;let j=0,J=0,le=null,ye=-1,Me=null,ve=new Tt,re=new Tt,D=null,z=new Re(0),se=0,G=t.width,ce=t.height,ae=1,we=null,Se=null,Y=new Tt(0,0,G,ce),me=new Tt(0,0,G,ce),W=!1,B=new Pr,Q=!1,$=!1,he=new rt,ge=new L,xe=new Tt,Fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ve=!1;function Be(){return le===null?ae:1}let E=n;function X(C,k){return t.getContext(C,k)}try{let C={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"185"}`),t.addEventListener("webglcontextlost",Wt,!1),t.addEventListener("webglcontextrestored",Lt,!1),t.addEventListener("webglcontextcreationerror",ti,!1),E===null){let k="webgl2";if(E=X(k,C),E===null)throw X(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(C){throw et("WebGLRenderer: "+C.message),C}let ee,A,_,F,V,ie,be,Te,oe,fe,Ie,Ke,Ne,Pe,Qe,it,lt,O,Ae,de,Le,Oe,_e;function Ze(){ee=new Av(E),ee.init(),Le=new fb(E,ee),A=new _v(E,ee,e,Le),_=new ub(E,ee),A.reversedDepthBuffer&&c&&_.buffers.depth.setReversed(!0),q=E.createFramebuffer(),ne=E.createFramebuffer(),H=E.createFramebuffer(),F=new Iv(E),V=new $M,ie=new db(E,ee,_,V,A,Le,F),be=new wv(I),Te=new Nx(E),Oe=new xv(E,Te),oe=new Rv(E,Te,F,Oe),fe=new Lv(E,oe,Te,Oe,F),O=new Pv(E,A,ie),Qe=new vv(V),Ie=new JM(I,be,ee,A,Oe,Qe),Ke=new xb(I,V),Ne=new QM,Pe=new rb(ee),lt=new gv(I,be,_,fe,p,a),it=new hb(I,fe,A),_e=new yb(E,F,A,_),Ae=new yv(E,ee,F),de=new Cv(E,ee,F),F.programs=Ie.programs,I.capabilities=A,I.extensions=ee,I.properties=V,I.renderLists=Ne,I.shadowMap=it,I.state=_,I.info=F}Ze(),x!==En&&(w=new Nv(x,t.width,t.height,l,s,r));let Xe=new ju(I,E);this.xr=Xe,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){let C=ee.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ee.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(C){C!==void 0&&(ae=C,this.setSize(G,ce,!1))},this.getSize=function(C){return C.set(G,ce)},this.setSize=function(C,k,te=!0){if(Xe.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}G=C,ce=k,t.width=Math.floor(C*ae),t.height=Math.floor(k*ae),te===!0&&(t.style.width=C+"px",t.style.height=k+"px"),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,C,k)},this.getDrawingBufferSize=function(C){return C.set(G*ae,ce*ae).floor()},this.setDrawingBufferSize=function(C,k,te){G=C,ce=k,ae=te,t.width=Math.floor(C*te),t.height=Math.floor(k*te),this.setViewport(0,0,C,k)},this.setEffects=function(C){if(x===En){et("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let k=0;k<C.length;k++)if(C[k].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(ve)},this.getViewport=function(C){return C.copy(Y)},this.setViewport=function(C,k,te,Z){C.isVector4?Y.set(C.x,C.y,C.z,C.w):Y.set(C,k,te,Z),_.viewport(ve.copy(Y).multiplyScalar(ae).round())},this.getScissor=function(C){return C.copy(me)},this.setScissor=function(C,k,te,Z){C.isVector4?me.set(C.x,C.y,C.z,C.w):me.set(C,k,te,Z),_.scissor(re.copy(me).multiplyScalar(ae).round())},this.getScissorTest=function(){return W},this.setScissorTest=function(C){_.setScissorTest(W=C)},this.setOpaqueSort=function(C){we=C},this.setTransparentSort=function(C){Se=C},this.getClearColor=function(C){return C.copy(lt.getClearColor())},this.setClearColor=function(){lt.setClearColor(...arguments)},this.getClearAlpha=function(){return lt.getClearAlpha()},this.setClearAlpha=function(){lt.setClearAlpha(...arguments)},this.clear=function(C=!0,k=!0,te=!0){let Z=0;if(C){let K=!1;if(le!==null){let ze=le.texture.format;K=m.has(ze)}if(K){let ze=le.texture.type,He=g.has(ze),Ue=lt.getClearColor(),qe=lt.getClearAlpha(),Je=Ue.r,ct=Ue.g,gt=Ue.b;He?(T[0]=Je,T[1]=ct,T[2]=gt,T[3]=qe,E.clearBufferuiv(E.COLOR,0,T)):(S[0]=Je,S[1]=ct,S[2]=gt,S[3]=qe,E.clearBufferiv(E.COLOR,0,S))}else Z|=E.COLOR_BUFFER_BIT}k&&(Z|=E.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&(Z|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&E.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),U=C},this.dispose=function(){t.removeEventListener("webglcontextlost",Wt,!1),t.removeEventListener("webglcontextrestored",Lt,!1),t.removeEventListener("webglcontextcreationerror",ti,!1),lt.dispose(),Ne.dispose(),Pe.dispose(),V.dispose(),be.dispose(),fe.dispose(),Oe.dispose(),_e.dispose(),Ie.dispose(),Xe.dispose(),Xe.removeEventListener("sessionstart",mf),Xe.removeEventListener("sessionend",gf),_s.stop()};function Wt(C){C.preventDefault(),Ao("WebGLRenderer: Context Lost."),P=!0}function Lt(){Ao("WebGLRenderer: Context Restored."),P=!1;let C=F.autoReset,k=it.enabled,te=it.autoUpdate,Z=it.needsUpdate,K=it.type;Ze(),F.autoReset=C,it.enabled=k,it.autoUpdate=te,it.needsUpdate=Z,it.type=K}function ti(C){et("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ni(C){let k=C.target;k.removeEventListener("dispose",ni),j0(k)}function j0(C){Q0(C),V.remove(C)}function Q0(C){let k=V.get(C).programs;k!==void 0&&(k.forEach(function(te){Ie.releaseProgram(te)}),C.isShaderMaterial&&Ie.releaseShaderCache(C))}this.renderBufferDirect=function(C,k,te,Z,K,ze){k===null&&(k=Fe);let He=K.isMesh&&K.matrixWorld.determinantAffine()<0,Ue=ng(C,k,te,Z,K);_.setMaterial(Z,He);let qe=te.index,Je=1;if(Z.wireframe===!0){if(qe=oe.getWireframeAttribute(te),qe===void 0)return;Je=2}let ct=te.drawRange,gt=te.attributes.position,$e=ct.start*Je,At=(ct.start+ct.count)*Je;ze!==null&&($e=Math.max($e,ze.start*Je),At=Math.min(At,(ze.start+ze.count)*Je)),qe!==null?($e=Math.max($e,0),At=Math.min(At,qe.count)):gt!=null&&($e=Math.max($e,0),At=Math.min(At,gt.count));let qt=At-$e;if(qt<0||qt===1/0)return;Oe.setup(K,Z,Ue,te,qe);let Xt,Rt=Ae;if(qe!==null&&(Xt=Te.get(qe),Rt=de,Rt.setIndex(Xt)),K.isMesh)Z.wireframe===!0?(_.setLineWidth(Z.wireframeLinewidth*Be()),Rt.setMode(E.LINES)):Rt.setMode(E.TRIANGLES);else if(K.isLine){let ln=Z.linewidth;ln===void 0&&(ln=1),_.setLineWidth(ln*Be()),K.isLineSegments?Rt.setMode(E.LINES):K.isLineLoop?Rt.setMode(E.LINE_LOOP):Rt.setMode(E.LINE_STRIP)}else K.isPoints?Rt.setMode(E.POINTS):K.isSprite&&Rt.setMode(E.TRIANGLES);if(K.isBatchedMesh)if(ee.get("WEBGL_multi_draw"))Rt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let ln=K._multiDrawStarts,ke=K._multiDrawCounts,wn=K._multiDrawCount,vt=qe?Te.get(qe).bytesPerElement:1,Fn=V.get(Z).currentProgram.getUniforms();for(let ii=0;ii<wn;ii++)Fn.setValue(E,"_gl_DrawID",ii),Rt.render(ln[ii]/vt,ke[ii])}else if(K.isInstancedMesh)Rt.renderInstances($e,qt,K.count);else if(te.isInstancedBufferGeometry){let ln=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,ke=Math.min(te.instanceCount,ln);Rt.renderInstances($e,qt,ke)}else Rt.render($e,qt)};function pf(C,k,te){C.transparent===!0&&C.side===Bt&&C.forceSinglePass===!1?(C.side=rn,C.needsUpdate=!0,Oa(C,k,te),C.side=Jn,C.needsUpdate=!0,Oa(C,k,te),C.side=Bt):Oa(C,k,te)}this.compile=function(C,k,te=null){te===null&&(te=C),b=Pe.get(te),b.init(k),y.push(b),te.traverseVisible(function(K){K.isLight&&K.layers.test(k.layers)&&(b.pushLight(K),K.castShadow&&b.pushShadow(K))}),C!==te&&C.traverseVisible(function(K){K.isLight&&K.layers.test(k.layers)&&(b.pushLight(K),K.castShadow&&b.pushShadow(K))}),b.setupLights();let Z=new Set;return C.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let ze=K.material;if(ze)if(Array.isArray(ze))for(let He=0;He<ze.length;He++){let Ue=ze[He];pf(Ue,te,K),Z.add(Ue)}else pf(ze,te,K),Z.add(ze)}),b=y.pop(),Z},this.compileAsync=function(C,k,te=null){let Z=this.compile(C,k,te);return new Promise(K=>{function ze(){if(Z.forEach(function(He){V.get(He).currentProgram.isReady()&&Z.delete(He)}),Z.size===0){K(C);return}setTimeout(ze,10)}ee.get("KHR_parallel_shader_compile")!==null?ze():setTimeout(ze,10)})};let vh=null;function eg(C){vh&&vh(C)}function mf(){_s.stop()}function gf(){_s.start()}let _s=new Sm;_s.setAnimationLoop(eg),typeof self!="undefined"&&_s.setContext(self),this.setAnimationLoop=function(C){vh=C,Xe.setAnimationLoop(C),C===null?_s.stop():_s.start()},Xe.addEventListener("sessionstart",mf),Xe.addEventListener("sessionend",gf),this.render=function(C,k){if(k!==void 0&&k.isCamera!==!0){et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;U!==null&&U.renderStart(C,k);let te=Xe.enabled===!0&&Xe.isPresenting===!0,Z=w!==null&&(le===null||te)&&w.begin(I,le);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Xe.enabled===!0&&Xe.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(Xe.cameraAutoUpdate===!0&&Xe.updateCamera(k),k=Xe.getCamera()),C.isScene===!0&&C.onBeforeRender(I,C,k,le),b=Pe.get(C,y.length),b.init(k),b.state.textureUnits=ie.getTextureUnits(),y.push(b),he.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),B.setFromProjectionMatrix(he,Kn,k.reversedDepth),$=this.localClippingEnabled,Q=Qe.init(this.clippingPlanes,$),R=Ne.get(C,M.length),R.init(),M.push(R),Xe.enabled===!0&&Xe.isPresenting===!0){let He=I.xr.getDepthSensingMesh();He!==null&&Mh(He,k,-1/0,I.sortObjects)}Mh(C,k,0,I.sortObjects),R.finish(),I.sortObjects===!0&&R.sort(we,Se,k.reversedDepth),Ve=Xe.enabled===!1||Xe.isPresenting===!1||Xe.hasDepthSensing()===!1,Ve&&lt.addToRenderList(R,C),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Q===!0&&Qe.beginShadows();let K=b.state.shadowsArray;if(it.render(K,C,k),Q===!0&&Qe.endShadows(),(Z&&w.hasRenderPass())===!1){let He=R.opaque,Ue=R.transmissive;if(b.setupLights(),k.isArrayCamera){let qe=k.cameras;if(Ue.length>0)for(let Je=0,ct=qe.length;Je<ct;Je++){let gt=qe[Je];yf(He,Ue,C,gt)}Ve&&lt.render(C);for(let Je=0,ct=qe.length;Je<ct;Je++){let gt=qe[Je];xf(R,C,gt,gt.viewport)}}else Ue.length>0&&yf(He,Ue,C,k),Ve&&lt.render(C),xf(R,C,k)}le!==null&&J===0&&(ie.updateMultisampleRenderTarget(le),ie.updateRenderTargetMipmap(le)),Z&&w.end(I),C.isScene===!0&&C.onAfterRender(I,C,k),Oe.resetDefaultState(),ye=-1,Me=null,y.pop(),y.length>0?(b=y[y.length-1],ie.setTextureUnits(b.state.textureUnits),Q===!0&&Qe.setGlobalState(I.clippingPlanes,b.state.camera)):b=null,M.pop(),M.length>0?R=M[M.length-1]:R=null,U!==null&&U.renderEnd()};function Mh(C,k,te,Z){if(C.visible===!1)return;if(C.layers.test(k.layers)){if(C.isGroup)te=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(k);else if(C.isLightProbeGrid)b.pushLightProbeGrid(C);else if(C.isLight)b.pushLight(C),C.castShadow&&b.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||B.intersectsSprite(C)){Z&&xe.setFromMatrixPosition(C.matrixWorld).applyMatrix4(he);let He=fe.update(C),Ue=C.material;Ue.visible&&R.push(C,He,Ue,te,xe.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||B.intersectsObject(C))){let He=fe.update(C),Ue=C.material;if(Z&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),xe.copy(C.boundingSphere.center)):(He.boundingSphere===null&&He.computeBoundingSphere(),xe.copy(He.boundingSphere.center)),xe.applyMatrix4(C.matrixWorld).applyMatrix4(he)),Array.isArray(Ue)){let qe=He.groups;for(let Je=0,ct=qe.length;Je<ct;Je++){let gt=qe[Je],$e=Ue[gt.materialIndex];$e&&$e.visible&&R.push(C,He,$e,te,xe.z,gt)}}else Ue.visible&&R.push(C,He,Ue,te,xe.z,null)}}let ze=C.children;for(let He=0,Ue=ze.length;He<Ue;He++)Mh(ze[He],k,te,Z)}function xf(C,k,te,Z){let{opaque:K,transmissive:ze,transparent:He}=C;b.setupLightsView(te),Q===!0&&Qe.setGlobalState(I.clippingPlanes,te),Z&&_.viewport(ve.copy(Z)),K.length>0&&Fa(K,k,te),ze.length>0&&Fa(ze,k,te),He.length>0&&Fa(He,k,te),_.buffers.depth.setTest(!0),_.buffers.depth.setMask(!0),_.buffers.color.setMask(!0),_.setPolygonOffset(!1)}function yf(C,k,te,Z){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[Z.id]===void 0){let $e=ee.has("EXT_color_buffer_half_float")||ee.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[Z.id]=new Qt(1,1,{generateMipmaps:!0,type:$e?dn:En,minFilter:jn,samples:Math.max(4,A.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ft.workingColorSpace})}let ze=b.state.transmissionRenderTarget[Z.id],He=Z.viewport||ve;ze.setSize(He.z*I.transmissionResolutionScale,He.w*I.transmissionResolutionScale);let Ue=I.getRenderTarget(),qe=I.getActiveCubeFace(),Je=I.getActiveMipmapLevel();I.setRenderTarget(ze),I.getClearColor(z),se=I.getClearAlpha(),se<1&&I.setClearColor(16777215,.5),I.clear(),Ve&&lt.render(te);let ct=I.toneMapping;I.toneMapping=$n;let gt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),b.setupLightsView(Z),Q===!0&&Qe.setGlobalState(I.clippingPlanes,Z),Fa(C,te,Z),ie.updateMultisampleRenderTarget(ze),ie.updateRenderTargetMipmap(ze),ee.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let At=0,qt=k.length;At<qt;At++){let Xt=k[At],{object:Rt,geometry:ln,material:ke,group:wn}=Xt;if(ke.side===Bt&&Rt.layers.test(Z.layers)){let vt=ke.side;ke.side=rn,ke.needsUpdate=!0,_f(Rt,te,Z,ln,ke,wn),ke.side=vt,ke.needsUpdate=!0,$e=!0}}$e===!0&&(ie.updateMultisampleRenderTarget(ze),ie.updateRenderTargetMipmap(ze))}I.setRenderTarget(Ue,qe,Je),I.setClearColor(z,se),gt!==void 0&&(Z.viewport=gt),I.toneMapping=ct}function Fa(C,k,te){let Z=k.isScene===!0?k.overrideMaterial:null;for(let K=0,ze=C.length;K<ze;K++){let He=C[K],{object:Ue,geometry:qe,group:Je}=He,ct=He.material;ct.allowOverride===!0&&Z!==null&&(ct=Z),Ue.layers.test(te.layers)&&_f(Ue,k,te,qe,ct,Je)}}function _f(C,k,te,Z,K,ze){C.onBeforeRender(I,k,te,Z,K,ze),C.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),K.onBeforeRender(I,k,te,Z,C,ze),K.transparent===!0&&K.side===Bt&&K.forceSinglePass===!1?(K.side=rn,K.needsUpdate=!0,I.renderBufferDirect(te,k,Z,K,C,ze),K.side=Jn,K.needsUpdate=!0,I.renderBufferDirect(te,k,Z,K,C,ze),K.side=Bt):I.renderBufferDirect(te,k,Z,K,C,ze),C.onAfterRender(I,k,te,Z,K,ze)}function Oa(C,k,te){k.isScene!==!0&&(k=Fe);let Z=V.get(C),K=b.state.lights,ze=b.state.shadowsArray,He=K.state.version,Ue=Ie.getParameters(C,K.state,ze,k,te,b.state.lightProbeGridArray),qe=Ie.getProgramCacheKey(Ue),Je=Z.programs;Z.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?k.environment:null,Z.fog=k.fog;let ct=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;Z.envMap=be.get(C.envMap||Z.environment,ct),Z.envMapRotation=Z.environment!==null&&C.envMap===null?k.environmentRotation:C.envMapRotation,Je===void 0&&(C.addEventListener("dispose",ni),Je=new Map,Z.programs=Je);let gt=Je.get(qe);if(gt!==void 0){if(Z.currentProgram===gt&&Z.lightsStateVersion===He)return Mf(C,Ue),gt}else Ue.uniforms=Ie.getUniforms(C),U!==null&&C.isNodeMaterial&&U.build(C,te,Ue),C.onBeforeCompile(Ue,I),gt=Ie.acquireProgram(Ue,qe),Je.set(qe,gt),Z.uniforms=Ue.uniforms;let $e=Z.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&($e.clippingPlanes=Qe.uniform),Mf(C,Ue),Z.needsLights=sg(C),Z.lightsStateVersion=He,Z.needsLights&&($e.ambientLightColor.value=K.state.ambient,$e.lightProbe.value=K.state.probe,$e.directionalLights.value=K.state.directional,$e.directionalLightShadows.value=K.state.directionalShadow,$e.spotLights.value=K.state.spot,$e.spotLightShadows.value=K.state.spotShadow,$e.rectAreaLights.value=K.state.rectArea,$e.ltc_1.value=K.state.rectAreaLTC1,$e.ltc_2.value=K.state.rectAreaLTC2,$e.pointLights.value=K.state.point,$e.pointLightShadows.value=K.state.pointShadow,$e.hemisphereLights.value=K.state.hemi,$e.directionalShadowMatrix.value=K.state.directionalShadowMatrix,$e.spotLightMatrix.value=K.state.spotLightMatrix,$e.spotLightMap.value=K.state.spotLightMap,$e.pointShadowMatrix.value=K.state.pointShadowMatrix),Z.lightProbeGrid=b.state.lightProbeGridArray.length>0,Z.currentProgram=gt,Z.uniformsList=null,gt}function vf(C){if(C.uniformsList===null){let k=C.currentProgram.getUniforms();C.uniformsList=qr.seqWithValue(k.seq,C.uniforms)}return C.uniformsList}function Mf(C,k){let te=V.get(C);te.outputColorSpace=k.outputColorSpace,te.batching=k.batching,te.batchingColor=k.batchingColor,te.instancing=k.instancing,te.instancingColor=k.instancingColor,te.instancingMorph=k.instancingMorph,te.skinning=k.skinning,te.morphTargets=k.morphTargets,te.morphNormals=k.morphNormals,te.morphColors=k.morphColors,te.morphTargetsCount=k.morphTargetsCount,te.numClippingPlanes=k.numClippingPlanes,te.numIntersection=k.numClipIntersection,te.vertexAlphas=k.vertexAlphas,te.vertexTangents=k.vertexTangents,te.toneMapping=k.toneMapping}function tg(C,k){if(C.length===0)return null;if(C.length===1)return C[0].texture!==null?C[0]:null;v.setFromMatrixPosition(k.matrixWorld);for(let te=0,Z=C.length;te<Z;te++){let K=C[te];if(K.texture!==null&&K.boundingBox.containsPoint(v))return K}return null}function ng(C,k,te,Z,K){k.isScene!==!0&&(k=Fe),ie.resetTextureUnits();let ze=k.fog,He=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?k.environment:null,Ue=le===null?I.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:ft.workingColorSpace,qe=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Je=be.get(Z.envMap||He,qe),ct=Z.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,gt=!!te.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),$e=!!te.morphAttributes.position,At=!!te.morphAttributes.normal,qt=!!te.morphAttributes.color,Xt=$n;Z.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(Xt=I.toneMapping);let Rt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,ln=Rt!==void 0?Rt.length:0,ke=V.get(Z),wn=b.state.lights;if(Q===!0&&($===!0||C!==Me)){let Dt=C===Me&&Z.id===ye;Qe.setState(Z,C,Dt)}let vt=!1;Z.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==wn.state.version||ke.outputColorSpace!==Ue||K.isBatchedMesh&&ke.batching===!1||!K.isBatchedMesh&&ke.batching===!0||K.isBatchedMesh&&ke.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&ke.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&ke.instancing===!1||!K.isInstancedMesh&&ke.instancing===!0||K.isSkinnedMesh&&ke.skinning===!1||!K.isSkinnedMesh&&ke.skinning===!0||K.isInstancedMesh&&ke.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&ke.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&ke.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&ke.instancingMorph===!1&&K.morphTexture!==null||ke.envMap!==Je||Z.fog===!0&&ke.fog!==ze||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==Qe.numPlanes||ke.numIntersection!==Qe.numIntersection)||ke.vertexAlphas!==ct||ke.vertexTangents!==gt||ke.morphTargets!==$e||ke.morphNormals!==At||ke.morphColors!==qt||ke.toneMapping!==Xt||ke.morphTargetsCount!==ln||!!ke.lightProbeGrid!=b.state.lightProbeGridArray.length>0)&&(vt=!0):(vt=!0,ke.__version=Z.version);let Fn=ke.currentProgram;vt===!0&&(Fn=Oa(Z,k,K),U&&Z.isNodeMaterial&&U.onUpdateProgram(Z,Fn,ke));let ii=!1,Gi=!1,nr=!1,Ct=Fn.getUniforms(),Yt=ke.uniforms;if(_.useProgram(Fn.program)&&(ii=!0,Gi=!0,nr=!0),Z.id!==ye&&(ye=Z.id,Gi=!0),ke.needsLights){let Dt=tg(b.state.lightProbeGridArray,K);ke.lightProbeGrid!==Dt&&(ke.lightProbeGrid=Dt,Gi=!0)}if(ii||Me!==C){_.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Ct.setValue(E,"projectionMatrix",C.projectionMatrix),Ct.setValue(E,"viewMatrix",C.matrixWorldInverse);let Wi=Ct.map.cameraPosition;Wi!==void 0&&Wi.setValue(E,ge.setFromMatrixPosition(C.matrixWorld)),A.logarithmicDepthBuffer&&Ct.setValue(E,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Ct.setValue(E,"isOrthographic",C.isOrthographicCamera===!0),Me!==C&&(Me=C,Gi=!0,nr=!0)}if(ke.needsLights&&(wn.state.directionalShadowMap.length>0&&Ct.setValue(E,"directionalShadowMap",wn.state.directionalShadowMap,ie),wn.state.spotShadowMap.length>0&&Ct.setValue(E,"spotShadowMap",wn.state.spotShadowMap,ie),wn.state.pointShadowMap.length>0&&Ct.setValue(E,"pointShadowMap",wn.state.pointShadowMap,ie)),K.isSkinnedMesh){Ct.setOptional(E,K,"bindMatrix"),Ct.setOptional(E,K,"bindMatrixInverse");let Dt=K.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),Ct.setValue(E,"boneTexture",Dt.boneTexture,ie))}K.isBatchedMesh&&(Ct.setOptional(E,K,"batchingTexture"),Ct.setValue(E,"batchingTexture",K._matricesTexture,ie),Ct.setOptional(E,K,"batchingIdTexture"),Ct.setValue(E,"batchingIdTexture",K._indirectTexture,ie),Ct.setOptional(E,K,"batchingColorTexture"),K._colorsTexture!==null&&Ct.setValue(E,"batchingColorTexture",K._colorsTexture,ie));let Vi=te.morphAttributes;if((Vi.position!==void 0||Vi.normal!==void 0||Vi.color!==void 0)&&O.update(K,te,Fn),(Gi||ke.receiveShadow!==K.receiveShadow)&&(ke.receiveShadow=K.receiveShadow,Ct.setValue(E,"receiveShadow",K.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&k.environment!==null&&(Yt.envMapIntensity.value=k.environmentIntensity),Yt.dfgLUT!==void 0&&(Yt.dfgLUT.value=vb()),Gi){if(Ct.setValue(E,"toneMappingExposure",I.toneMappingExposure),ke.needsLights&&ig(Yt,nr),ze&&Z.fog===!0&&Ke.refreshFogUniforms(Yt,ze),Ke.refreshMaterialUniforms(Yt,Z,ae,ce,b.state.transmissionRenderTarget[C.id]),ke.needsLights&&ke.lightProbeGrid){let Dt=ke.lightProbeGrid;Yt.probesSH.value=Dt.texture,Yt.probesMin.value.copy(Dt.boundingBox.min),Yt.probesMax.value.copy(Dt.boundingBox.max),Yt.probesResolution.value.copy(Dt.resolution)}qr.upload(E,vf(ke),Yt,ie)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(qr.upload(E,vf(ke),Yt,ie),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Ct.setValue(E,"center",K.center),Ct.setValue(E,"modelViewMatrix",K.modelViewMatrix),Ct.setValue(E,"normalMatrix",K.normalMatrix),Ct.setValue(E,"modelMatrix",K.matrixWorld),Z.uniformsGroups!==void 0){let Dt=Z.uniformsGroups;for(let Wi=0,ir=Dt.length;Wi<ir;Wi++){let bf=Dt[Wi];_e.update(bf,Fn),_e.bind(bf,Fn)}}return Fn}function ig(C,k){C.ambientLightColor.needsUpdate=k,C.lightProbe.needsUpdate=k,C.directionalLights.needsUpdate=k,C.directionalLightShadows.needsUpdate=k,C.pointLights.needsUpdate=k,C.pointLightShadows.needsUpdate=k,C.spotLights.needsUpdate=k,C.spotLightShadows.needsUpdate=k,C.rectAreaLights.needsUpdate=k,C.hemisphereLights.needsUpdate=k}function sg(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return le},this.setRenderTargetTextures=function(C,k,te){let Z=V.get(C);Z.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),V.get(C.texture).__webglTexture=k,V.get(C.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:te,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,k){let te=V.get(C);te.__webglFramebuffer=k,te.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(C,k=0,te=0){le=C,j=k,J=te;let Z=null,K=!1,ze=!1;if(C){let Ue=V.get(C);if(Ue.__useDefaultFramebuffer!==void 0){_.bindFramebuffer(E.FRAMEBUFFER,Ue.__webglFramebuffer),ve.copy(C.viewport),re.copy(C.scissor),D=C.scissorTest,_.viewport(ve),_.scissor(re),_.setScissorTest(D),ye=-1;return}else if(Ue.__webglFramebuffer===void 0)ie.setupRenderTarget(C);else if(Ue.__hasExternalTextures)ie.rebindTextures(C,V.get(C.texture).__webglTexture,V.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let ct=C.depthTexture;if(Ue.__boundDepthTexture!==ct){if(ct!==null&&V.has(ct)&&(C.width!==ct.image.width||C.height!==ct.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ie.setupDepthRenderbuffer(C)}}let qe=C.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(ze=!0);let Je=V.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Je[k])?Z=Je[k][te]:Z=Je[k],K=!0):C.samples>0&&ie.useMultisampledRTT(C)===!1?Z=V.get(C).__webglMultisampledFramebuffer:Array.isArray(Je)?Z=Je[te]:Z=Je,ve.copy(C.viewport),re.copy(C.scissor),D=C.scissorTest}else ve.copy(Y).multiplyScalar(ae).floor(),re.copy(me).multiplyScalar(ae).floor(),D=W;if(te!==0&&(Z=q),_.bindFramebuffer(E.FRAMEBUFFER,Z)&&_.drawBuffers(C,Z),_.viewport(ve),_.scissor(re),_.setScissorTest(D),K){let Ue=V.get(C.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ue.__webglTexture,te)}else if(ze){let Ue=k;for(let qe=0;qe<C.textures.length;qe++){let Je=V.get(C.textures[qe]);E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0+qe,Je.__webglTexture,te,Ue)}}else if(C!==null&&te!==0){let Ue=V.get(C.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Ue.__webglTexture,te)}ye=-1},this.readRenderTargetPixels=function(C,k,te,Z,K,ze,He,Ue=0){if(!(C&&C.isWebGLRenderTarget)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=V.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&He!==void 0&&(qe=qe[He]),qe){_.bindFramebuffer(E.FRAMEBUFFER,qe);try{let Je=C.textures[Ue],ct=Je.format,gt=Je.type;if(C.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+Ue),!A.textureFormatReadable(ct)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!A.textureTypeReadable(gt)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=C.width-Z&&te>=0&&te<=C.height-K&&E.readPixels(k,te,Z,K,Le.convert(ct),Le.convert(gt),ze)}finally{let Je=le!==null?V.get(le).__webglFramebuffer:null;_.bindFramebuffer(E.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(C,k,te,Z,K,ze,He,Ue=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qe=V.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&He!==void 0&&(qe=qe[He]),qe)if(k>=0&&k<=C.width-Z&&te>=0&&te<=C.height-K){_.bindFramebuffer(E.FRAMEBUFFER,qe);let Je=C.textures[Ue],ct=Je.format,gt=Je.type;if(C.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+Ue),!A.textureFormatReadable(ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!A.textureTypeReadable(gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $e=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,$e),E.bufferData(E.PIXEL_PACK_BUFFER,ze.byteLength,E.STREAM_READ),E.readPixels(k,te,Z,K,Le.convert(ct),Le.convert(gt),0);let At=le!==null?V.get(le).__webglFramebuffer:null;_.bindFramebuffer(E.FRAMEBUFFER,At);let qt=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await Zp(E,qt,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,$e),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,ze),E.deleteBuffer($e),E.deleteSync(qt),ze}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,k=null,te=0){let Z=Math.pow(2,-te),K=Math.floor(C.image.width*Z),ze=Math.floor(C.image.height*Z),He=k!==null?k.x:0,Ue=k!==null?k.y:0;ie.setTexture2D(C,0),E.copyTexSubImage2D(E.TEXTURE_2D,te,0,0,He,Ue,K,ze),_.unbindTexture()},this.copyTextureToTexture=function(C,k,te=null,Z=null,K=0,ze=0){let He,Ue,qe,Je,ct,gt,$e,At,qt,Xt=C.isCompressedTexture?C.mipmaps[ze]:C.image;if(te!==null)He=te.max.x-te.min.x,Ue=te.max.y-te.min.y,qe=te.isBox3?te.max.z-te.min.z:1,Je=te.min.x,ct=te.min.y,gt=te.isBox3?te.min.z:0;else{let Yt=Math.pow(2,-K);He=Math.floor(Xt.width*Yt),Ue=Math.floor(Xt.height*Yt),C.isDataArrayTexture?qe=Xt.depth:C.isData3DTexture?qe=Math.floor(Xt.depth*Yt):qe=1,Je=0,ct=0,gt=0}Z!==null?($e=Z.x,At=Z.y,qt=Z.z):($e=0,At=0,qt=0);let Rt=Le.convert(k.format),ln=Le.convert(k.type),ke;k.isData3DTexture?(ie.setTexture3D(k,0),ke=E.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(ie.setTexture2DArray(k,0),ke=E.TEXTURE_2D_ARRAY):(ie.setTexture2D(k,0),ke=E.TEXTURE_2D),_.activeTexture(E.TEXTURE0),_.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,k.flipY),_.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),_.pixelStorei(E.UNPACK_ALIGNMENT,k.unpackAlignment);let wn=_.getParameter(E.UNPACK_ROW_LENGTH),vt=_.getParameter(E.UNPACK_IMAGE_HEIGHT),Fn=_.getParameter(E.UNPACK_SKIP_PIXELS),ii=_.getParameter(E.UNPACK_SKIP_ROWS),Gi=_.getParameter(E.UNPACK_SKIP_IMAGES);_.pixelStorei(E.UNPACK_ROW_LENGTH,Xt.width),_.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Xt.height),_.pixelStorei(E.UNPACK_SKIP_PIXELS,Je),_.pixelStorei(E.UNPACK_SKIP_ROWS,ct),_.pixelStorei(E.UNPACK_SKIP_IMAGES,gt);let nr=C.isDataArrayTexture||C.isData3DTexture,Ct=k.isDataArrayTexture||k.isData3DTexture;if(C.isDepthTexture){let Yt=V.get(C),Vi=V.get(k),Dt=V.get(Yt.__renderTarget),Wi=V.get(Vi.__renderTarget);_.bindFramebuffer(E.READ_FRAMEBUFFER,Dt.__webglFramebuffer),_.bindFramebuffer(E.DRAW_FRAMEBUFFER,Wi.__webglFramebuffer);for(let ir=0;ir<qe;ir++)nr&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,V.get(C).__webglTexture,K,gt+ir),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,V.get(k).__webglTexture,ze,qt+ir)),E.blitFramebuffer(Je,ct,He,Ue,$e,At,He,Ue,E.DEPTH_BUFFER_BIT,E.NEAREST);_.bindFramebuffer(E.READ_FRAMEBUFFER,null),_.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(K!==0||C.isRenderTargetTexture||V.has(C)){let Yt=V.get(C),Vi=V.get(k);_.bindFramebuffer(E.READ_FRAMEBUFFER,ne),_.bindFramebuffer(E.DRAW_FRAMEBUFFER,H);for(let Dt=0;Dt<qe;Dt++)nr?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Yt.__webglTexture,K,gt+Dt):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Yt.__webglTexture,K),Ct?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Vi.__webglTexture,ze,qt+Dt):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Vi.__webglTexture,ze),K!==0?E.blitFramebuffer(Je,ct,He,Ue,$e,At,He,Ue,E.COLOR_BUFFER_BIT,E.NEAREST):Ct?E.copyTexSubImage3D(ke,ze,$e,At,qt+Dt,Je,ct,He,Ue):E.copyTexSubImage2D(ke,ze,$e,At,Je,ct,He,Ue);_.bindFramebuffer(E.READ_FRAMEBUFFER,null),_.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else Ct?C.isDataTexture||C.isData3DTexture?E.texSubImage3D(ke,ze,$e,At,qt,He,Ue,qe,Rt,ln,Xt.data):k.isCompressedArrayTexture?E.compressedTexSubImage3D(ke,ze,$e,At,qt,He,Ue,qe,Rt,Xt.data):E.texSubImage3D(ke,ze,$e,At,qt,He,Ue,qe,Rt,ln,Xt):C.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,ze,$e,At,He,Ue,Rt,ln,Xt.data):C.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,ze,$e,At,Xt.width,Xt.height,Rt,Xt.data):E.texSubImage2D(E.TEXTURE_2D,ze,$e,At,He,Ue,Rt,ln,Xt);_.pixelStorei(E.UNPACK_ROW_LENGTH,wn),_.pixelStorei(E.UNPACK_IMAGE_HEIGHT,vt),_.pixelStorei(E.UNPACK_SKIP_PIXELS,Fn),_.pixelStorei(E.UNPACK_SKIP_ROWS,ii),_.pixelStorei(E.UNPACK_SKIP_IMAGES,Gi),ze===0&&k.generateMipmaps&&E.generateMipmap(ke),_.unbindTexture()},this.initRenderTarget=function(C){V.get(C).__webglFramebuffer===void 0&&ie.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?ie.setTextureCube(C,0):C.isData3DTexture?ie.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?ie.setTexture2DArray(C,0):ie.setTexture2D(C,0),_.unbindTexture()},this.resetState=function(){j=0,J=0,le=null,_.reset(),Oe.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}};function Qu(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},l=i[0].morphTargetsRelative,a=new bt,h=0;for(let u=0;u<i.length;++u){let d=i[u],c=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),c++}if(c!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(l!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(e){let f;if(t)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;a.addGroup(h,f,u),h+=f}}if(t){let u=0,d=[];for(let c=0;c<i.length;++c){let f=i[c].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+u);u+=i[c].attributes.position.count}a.setIndex(d)}for(let u in r){let d=Dm(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;a.setAttribute(u,d)}for(let u in o){let d=o[u][0].length;if(d!==0){a.morphAttributes=a.morphAttributes||{},a.morphAttributes[u]=[];for(let c=0;c<d;++c){let f=[];for(let x=0;x<o[u].length;++x)f.push(o[u][x][c]);let p=Dm(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;a.morphAttributes[u].push(p)}}}return a}function Dm(i){let e,t,n,s=-1,r=0;for(let h=0;h<i.length;++h){let u=i[h];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),l=new Ot(o,t,n),a=0;for(let h=0;h<i.length;++h){let u=i[h];if(u.isInterleavedBufferAttribute){let d=a/t;for(let c=0,f=u.count;c<f;c++)for(let p=0;p<t;p++){let x=u.getComponent(c,p);l.setComponent(c+d,p,x)}}else o.set(u.array,a);a+=u.count*t}return s!==void 0&&(l.gpuType=s),l}function ed(i,e){if(e===Su)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Vr||e===va){let t=i.getIndex();if(t===null){let o=[],l=i.getAttribute("position");if(l!==void 0){for(let a=0;a<l.count;a++)o.push(a);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Vr)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Nm(i){let e=new Map,t=new Map,n=i.clone();return Um(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),l=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=l.map(function(a){return t.get(a)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Um(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Um(i.children[n],e.children[n],t)}var Yc=class extends di{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ad(t)}),this.register(function(t){return new ld(t)}),this.register(function(t){return new xd(t)}),this.register(function(t){return new yd(t)}),this.register(function(t){return new _d(t)}),this.register(function(t){return new hd(t)}),this.register(function(t){return new ud(t)}),this.register(function(t){return new dd(t)}),this.register(function(t){return new fd(t)}),this.register(function(t){return new od(t)}),this.register(function(t){return new pd(t)}),this.register(function(t){return new cd(t)}),this.register(function(t){return new gd(t)}),this.register(function(t){return new md(t)}),this.register(function(t){return new sd(t)}),this.register(function(t){return new Zc(t,xt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Zc(t,xt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new vd(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let h=Ni.extractUrlBase(e);o=Ni.resolveURL(h,this.path)}else o=Ni.extractUrlBase(e);this.manager.itemStart(e);let l=function(h){s?s(h):console.error(h),r.manager.itemError(e),r.manager.itemEnd(e)},a=new Or(this.manager);a.setPath(this.path),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(h){try{r.parse(h,o,function(u){t(u),r.manager.itemEnd(e)},l)}catch(u){l(u)}},n,l)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},l={},a=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(a.decode(new Uint8Array(e,0,4))===km){try{o[xt.KHR_BINARY_GLTF]=new Md(e)}catch(d){s&&s(d);return}r=JSON.parse(o[xt.KHR_BINARY_GLTF].content)}else r=JSON.parse(a.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let h=new Rd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});h.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let d=this.pluginCallbacks[u](h);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),l[d.name]=d,o[d.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let d=r.extensionsUsed[u],c=r.extensionsRequired||[];switch(d){case xt.KHR_MATERIALS_UNLIT:o[d]=new rd;break;case xt.KHR_DRACO_MESH_COMPRESSION:o[d]=new bd(r,this.dracoLoader);break;case xt.KHR_TEXTURE_TRANSFORM:o[d]=new Ed;break;case xt.KHR_MESH_QUANTIZATION:o[d]=new Td;break;default:c.indexOf(d)>=0&&l[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}h.setExtensions(o),h.setPlugins(l),h.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Mb(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Kt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var xt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},sd=class{constructor(e){this.parser=e,this.name=xt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,a=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],h,u=new Re(16777215);a.color!==void 0&&u.setRGB(a.color[0],a.color[1],a.color[2],xn);let d=a.range!==void 0?a.range:0;switch(a.type){case"directional":h=new rs(u),h.target.position.set(0,0,-1),h.add(h.target);break;case"point":h=new Hs(u),h.distance=d;break;case"spot":h=new sa(u),h.distance=d,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle!==void 0?a.spot.innerConeAngle:0,a.spot.outerConeAngle=a.spot.outerConeAngle!==void 0?a.spot.outerConeAngle:Math.PI/4,h.angle=a.spot.outerConeAngle,h.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,h.target.position.set(0,0,-1),h.add(h.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+a.type)}return h.position.set(0,0,0),gi(h,a),a.intensity!==void 0&&(h.intensity=a.intensity),h.name=t.createUniqueName(a.name||"light_"+e),s=Promise.resolve(h),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],l=(r.extensions&&r.extensions[this.name]||{}).light;return l===void 0?null:this._loadLight(l).then(function(a){return n._getNodeRef(t.cache,l,a)})}},rd=class{constructor(){this.name=xt.KHR_MATERIALS_UNLIT}getMaterialType(){return je}extendParams(e,t,n){let s=[];e.color=new Re(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],xn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ft))}return Promise.all(s)}},od=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},ad=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?vn:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new pe(r,r)}return Promise.all(s)}},ld=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?vn:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},cd=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?vn:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},hd=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?vn:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Re(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],xn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Ft)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},ud=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?vn:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},dd=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?vn:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Re().setRGB(r[0],r[1],r[2],xn),Promise.all(s)}},fd=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_IOR}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?vn:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},pd=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?vn:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Re().setRGB(r[0],r[1],r[2],xn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Ft)),Promise.all(s)}},md=class{constructor(e){this.parser=e,this.name=xt.EXT_MATERIALS_BUMP}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?vn:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},gd=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?vn:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},xd=class{constructor(e){this.parser=e,this.name=xt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},yd=class{constructor(e){this.parser=e,this.name=xt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],l=s.images[o.source],a=n.textureLoader;if(l.uri){let h=n.options.manager.getHandler(l.uri);h!==null&&(a=h)}return n.loadTextureImage(e,o.source,a)}},_d=class{constructor(e){this.parser=e,this.name=xt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],l=s.images[o.source],a=n.textureLoader;if(l.uri){let h=n.options.manager.getHandler(l.uri);h!==null&&(a=h)}return n.loadTextureImage(e,o.source,a)}},Zc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(l){let a=s.byteOffset||0,h=s.byteLength||0,u=s.count,d=s.byteStride,c=new Uint8Array(l,a,h);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,d,c,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*d);return o.decodeGltfBuffer(new Uint8Array(f),u,d,c,s.mode,s.filter),f})})}else return null}},vd=class{constructor(e){this.name=xt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let h of s.primitives)if(h.mode!==Vn.TRIANGLES&&h.mode!==Vn.TRIANGLE_STRIP&&h.mode!==Vn.TRIANGLE_FAN&&h.mode!==void 0)return null;let o=n.extensions[this.name].attributes,l=[],a={};for(let h in o)l.push(this.parser.getDependency("accessor",o[h]).then(u=>(a[h]=u,a[h])));return l.length<1?null:(l.push(this.parser.createNodeMesh(e)),Promise.all(l).then(h=>{let u=h.pop(),d=u.isGroup?u.children:[u],c=h[0].count,f=[];for(let p of d){let x=new rt,m=new L,g=new un,T=new L(1,1,1),S=new Ns(p.geometry,p.material,c);for(let v=0;v<c;v++)a.TRANSLATION&&m.fromBufferAttribute(a.TRANSLATION,v),a.ROTATION&&g.fromBufferAttribute(a.ROTATION,v),a.SCALE&&T.fromBufferAttribute(a.SCALE,v),S.setMatrixAt(v,x.compose(m,g,T));for(let v in a)if(v==="_COLOR_0"){let R=a[v];S.instanceColor=new es(R.array,R.itemSize,R.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&p.geometry.setAttribute(v,a[v]);Ut.prototype.copy.call(S,p),this.parser.assignFinalMaterial(S),f.push(S)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},km="glTF",Ta=12,zm={JSON:1313821514,BIN:5130562},Md=class{constructor(e){this.name=xt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ta),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==km)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Ta,r=new DataView(e,Ta),o=0;for(;o<s;){let l=r.getUint32(o,!0);o+=4;let a=r.getUint32(o,!0);if(o+=4,a===zm.JSON){let h=new Uint8Array(e,Ta+o,l);this.content=n.decode(h)}else if(a===zm.BIN){let h=Ta+o;this.body=e.slice(h,h+l)}o+=l}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},bd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=xt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,l={},a={},h={};for(let u in o){let d=wd[u]||u.toLowerCase();l[d]=o[u]}for(let u in e.attributes){let d=wd[u]||u.toLowerCase();if(o[u]!==void 0){let c=n.accessors[e.attributes[u]],f=Zr[c.componentType];h[d]=f.name,a[d]=c.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(d,c){s.decodeDracoFile(u,function(f){for(let p in f.attributes){let x=f.attributes[p],m=a[p];m!==void 0&&(x.normalized=m)}d(f)},l,h,xn,c)})})}},Ed=class{constructor(){this.name=xt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Td=class{constructor(){this.name=xt.KHR_MESH_QUANTIZATION}},Kc=class extends ui{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=l*2,h=l*3,u=s-t,d=(n-t)/u,c=d*d,f=c*d,p=e*h,x=p-h,m=-2*f+3*c,g=f-c,T=1-m,S=g-c+d;for(let v=0;v!==l;v++){let R=o[x+v+l],b=o[x+v+a]*u,M=o[p+v+l],y=o[p+v]*u;r[v]=T*R+S*b+m*M+g*y}return r}},bb=new un,Sd=class extends Kc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return bb.fromArray(r).normalize().toArray(r),r}},Vn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Zr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Fm={9728:Gt,9729:Zt,9984:ec,9985:kr,9986:qs,9987:jn},Om={33071:Bn,33648:Er,10497:ai},td={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},wd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},us={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Eb={CUBICSPLINE:void 0,LINEAR:Is,STEP:Cs},nd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Tb(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new at({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Jn})),i.DefaultMaterial}function Ks(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function gi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Sb(i,e,t){let n=!1,s=!1,r=!1;for(let h=0,u=e.length;h<u;h++){let d=e[h];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(s=!0),d.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],l=[],a=[];for(let h=0,u=e.length;h<u;h++){let d=e[h];if(n){let c=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):i.attributes.position;o.push(c)}if(s){let c=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):i.attributes.normal;l.push(c)}if(r){let c=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):i.attributes.color;a.push(c)}}return Promise.all([Promise.all(o),Promise.all(l),Promise.all(a)]).then(function(h){let u=h[0],d=h[1],c=h[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=d),r&&(i.morphAttributes.color=c),i.morphTargetsRelative=!0,i})}function wb(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Ab(i){let e,t=i.extensions&&i.extensions[xt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+id(t.attributes):e=i.indices+":"+id(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+id(i.targets[n]);return e}function id(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Ad(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Rb(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Cb=new rt,Rd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Mb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator!="undefined"&&typeof navigator.userAgent!="undefined"){let l=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(l)===!0;let a=l.match(/Version\/(\d+)/);s=n&&a?parseInt(a[1],10):-1,r=l.indexOf("Firefox")>-1,o=r?l.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap=="undefined"||n&&s<17||r&&o<98?this.textureLoader=new ea(this.options.manager):this.textureLoader=new ra(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Or(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let l={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Ks(r,l,s),gi(l,s),Promise.all(n._invokeAll(function(a){return a.afterRoot&&a.afterRoot(l)})).then(function(){for(let a of l.scenes)a.updateMatrixWorld();e(l)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let l=0,a=o.length;l<a;l++)e[o[l]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,l)=>{let a=this.associations.get(o);a!=null&&this.associations.set(l,a);for(let[h,u]of o.children.entries())r(u,l.children[h])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[xt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Ni.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=td[s.type],l=Zr[s.componentType],a=s.normalized===!0,h=new l(s.count*o);return Promise.resolve(new Ot(h,o,a))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let l=o[0],a=td[s.type],h=Zr[s.componentType],u=h.BYTES_PER_ELEMENT,d=u*a,c=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,x,m;if(f&&f!==d){let g=Math.floor(c/f),T="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,S=t.cache.get(T);S||(x=new h(l,g*f,s.count*f/u),S=new Ls(x,f/u),t.cache.add(T,S)),m=new ji(S,a,c%f/u,p)}else l===null?x=new h(s.count*a):x=new h(l,c,s.count*a),m=new Ot(x,a,p);if(s.sparse!==void 0){let g=td.SCALAR,T=Zr[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,R=new T(o[1],S,s.sparse.count*g),b=new h(o[2],v,s.sparse.count*a);l!==null&&(m=new Ot(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let M=0,y=R.length;M<y;M++){let w=R[M];if(m.setX(w,b[M*a]),a>=2&&m.setY(w,b[M*a+1]),a>=3&&m.setZ(w,b[M*a+2]),a>=4&&m.setW(w,b[M*a+3]),a>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],l=this.textureLoader;if(o.uri){let a=n.manager.getHandler(o.uri);a!==null&&(l=a)}return this.loadTextureImage(e,r,l)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],l=r.images[t],a=(l.uri||l.bufferView)+":"+o.sampler;if(this.textureCache[a])return this.textureCache[a];let h=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||l.name||"",u.name===""&&typeof l.uri=="string"&&l.uri.startsWith("data:image/")===!1&&(u.name=l.uri);let c=(r.samplers||{})[o.sampler]||{};return u.magFilter=Fm[c.magFilter]||Zt,u.minFilter=Fm[c.minFilter]||jn,u.wrapS=Om[c.wrapS]||ai,u.wrapT=Om[c.wrapT]||ai,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Gt&&u.minFilter!==Zt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[a]=h,h}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let o=s.images[e],l=self.URL||self.webkitURL,a=o.uri||"",h=!1;if(o.bufferView!==void 0)a=n.getDependency("bufferView",o.bufferView).then(function(d){h=!0;let c=new Blob([d],{type:o.mimeType});return a=l.createObjectURL(c),a});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(a).then(function(d){return new Promise(function(c,f){let p=c;t.isImageBitmapLoader===!0&&(p=function(x){let m=new jt(x);m.needsUpdate=!0,c(m)}),t.load(Ni.resolveURL(d,r.path),p,void 0,f)})}).then(function(d){return h===!0&&l.revokeObjectURL(a),gi(d,o),d.userData.mimeType=o.mimeType||Rb(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",a),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[xt.KHR_TEXTURE_TRANSFORM]){let l=n.extensions!==void 0?n.extensions[xt.KHR_TEXTURE_TRANSFORM]:void 0;if(l){let a=r.associations.get(o);o=r.extensions[xt.KHR_TEXTURE_TRANSFORM].extendTexture(o,l),r.associations.set(o,a)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let l="PointsMaterial:"+n.uuid,a=this.cache.get(l);a||(a=new Lr,on.prototype.copy.call(a,n),a.color.copy(n.color),a.map=n.map,a.sizeAttenuation=!1,this.cache.add(l,a)),n=a}else if(e.isLine){let l="LineBasicMaterial:"+n.uuid,a=this.cache.get(l);a||(a=new ts,on.prototype.copy.call(a,n),a.color.copy(n.color),a.map=n.map,this.cache.add(l,a)),n=a}if(s||r||o){let l="ClonedMaterial:"+n.uuid+":";s&&(l+="derivative-tangents:"),r&&(l+="vertex-colors:"),o&&(l+="flat-shading:");let a=this.cache.get(l);a||(a=n.clone(),r&&(a.vertexColors=!0),o&&(a.flatShading=!0),s&&(a.normalScale&&(a.normalScale.y*=-1),a.clearcoatNormalScale&&(a.clearcoatNormalScale.y*=-1)),this.cache.add(l,a),this.associations.set(a,this.associations.get(n))),n=a}e.material=n}getMaterialType(){return at}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,l={},a=r.extensions||{},h=[];if(a[xt.KHR_MATERIALS_UNLIT]){let d=s[xt.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),h.push(d.extendParams(l,r,t))}else{let d=r.pbrMetallicRoughness||{};if(l.color=new Re(1,1,1),l.opacity=1,Array.isArray(d.baseColorFactor)){let c=d.baseColorFactor;l.color.setRGB(c[0],c[1],c[2],xn),l.opacity=c[3]}d.baseColorTexture!==void 0&&h.push(t.assignTexture(l,"map",d.baseColorTexture,Ft)),l.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,l.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(h.push(t.assignTexture(l,"metalnessMap",d.metallicRoughnessTexture)),h.push(t.assignTexture(l,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(c){return c.getMaterialType&&c.getMaterialType(e)}),h.push(Promise.all(this._invokeAll(function(c){return c.extendMaterialParams&&c.extendMaterialParams(e,l)})))}r.doubleSided===!0&&(l.side=Bt);let u=r.alphaMode||nd.OPAQUE;if(u===nd.BLEND?(l.transparent=!0,l.depthWrite=!1):(l.transparent=!1,u===nd.MASK&&(l.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==je&&(h.push(t.assignTexture(l,"normalMap",r.normalTexture)),l.normalScale=new pe(1,1),r.normalTexture.scale!==void 0)){let d=r.normalTexture.scale;l.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&o!==je&&(h.push(t.assignTexture(l,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(l.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==je){let d=r.emissiveFactor;l.emissive=new Re().setRGB(d[0],d[1],d[2],xn)}return r.emissiveTexture!==void 0&&o!==je&&h.push(t.assignTexture(l,"emissiveMap",r.emissiveTexture,Ft)),Promise.all(h).then(function(){let d=new o(l);return r.name&&(d.name=r.name),gi(d,r),t.associations.set(d,{materials:e}),r.extensions&&Ks(s,d,r),d})}createUniqueName(e){let t=It.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(l){return n[xt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(l,t).then(function(a){return Bm(a,l,t)})}let o=[];for(let l=0,a=e.length;l<a;l++){let h=e[l],u=Ab(h),d=s[u];if(d)o.push(d.promise);else{let c;h.extensions&&h.extensions[xt.KHR_DRACO_MESH_COMPRESSION]?c=r(h):c=Bm(new bt,h,t),s[u]={primitive:h,promise:c},o.push(c)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,l=[];for(let a=0,h=o.length;a<h;a++){let u=o[a].material===void 0?Tb(this.cache):this.getDependency("material",o[a].material);l.push(u)}return l.push(t.loadGeometries(o)),Promise.all(l).then(function(a){let h=a.slice(0,a.length-1),u=a[a.length-1],d=[];for(let f=0,p=u.length;f<p;f++){let x=u[f],m=o[f],g,T=h[f];if(m.mode===Vn.TRIANGLES||m.mode===Vn.TRIANGLE_STRIP||m.mode===Vn.TRIANGLE_FAN||m.mode===void 0)g=r.isSkinnedMesh===!0?new Uo(x,T):new N(x,T),g.isSkinnedMesh===!0&&g.normalizeSkinWeights(),m.mode===Vn.TRIANGLE_STRIP?g.geometry=ed(g.geometry,va):m.mode===Vn.TRIANGLE_FAN&&(g.geometry=ed(g.geometry,Vr));else if(m.mode===Vn.LINES)g=new zs(x,T);else if(m.mode===Vn.LINE_STRIP)g=new Us(x,T);else if(m.mode===Vn.LINE_LOOP)g=new Fo(x,T);else if(m.mode===Vn.POINTS)g=new Oo(x,T);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&wb(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),gi(g,r),m.extensions&&Ks(s,g,m),t.assignFinalMaterial(g),d.push(g)}for(let f=0,p=d.length;f<p;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return r.extensions&&Ks(s,d[0],r),d[0];let c=new Ee;r.extensions&&Ks(s,c,r),t.associations.set(c,{meshes:e});for(let f=0,p=d.length;f<p;f++)c.add(d[f]);return c})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new $t(cs.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new fi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),gi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,l=[],a=[];for(let h=0,u=o.length;h<u;h++){let d=o[h];if(d){l.push(d);let c=new rt;r!==null&&c.fromArray(r.array,h*16),a.push(c)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[h])}return new zo(l,a)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],l=[],a=[],h=[],u=[];for(let d=0,c=s.channels.length;d<c;d++){let f=s.channels[d],p=s.samplers[f.sampler],x=f.target,m=x.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,T=s.parameters!==void 0?s.parameters[p.output]:p.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),l.push(this.getDependency("accessor",g)),a.push(this.getDependency("accessor",T)),h.push(p),u.push(x))}return Promise.all([Promise.all(o),Promise.all(l),Promise.all(a),Promise.all(h),Promise.all(u)]).then(function(d){let c=d[0],f=d[1],p=d[2],x=d[3],m=d[4],g=[];for(let S=0,v=c.length;S<v;S++){let R=c[S],b=f[S],M=p[S],y=x[S],w=m[S];if(R===void 0)continue;R.updateMatrix&&R.updateMatrix();let I=n._createAnimationTracks(R,b,M,y,w);if(I)for(let P=0;P<I.length;P++)g.push(I[P])}let T=new Qo(r,void 0,g);return gi(T,s),T})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(l){if(l.isMesh)for(let a=0,h=s.weights.length;a<h;a++)l.morphTargetInfluences[a]=s.weights[a]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],l=s.children||[];for(let h=0,u=l.length;h<u;h++)o.push(n.getDependency("node",l[h]));let a=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),a]).then(function(h){let u=h[0],d=h[1],c=h[2];c!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(c,Cb)});for(let f=0,p=d.length;f<p;f++)u.add(d[f]);if(u.userData.pivot!==void 0&&d.length>0){let f=u.userData.pivot,p=d[0];u.pivot=new L().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",l=[],a=s._invokeOne(function(h){return h.createNodeMesh&&h.createNodeMesh(e)});return a&&l.push(a),r.camera!==void 0&&l.push(s.getDependency("camera",r.camera).then(function(h){return s._getNodeRef(s.cameraCache,r.camera,h)})),s._invokeAll(function(h){return h.createNodeAttachment&&h.createNodeAttachment(e)}).forEach(function(h){l.push(h)}),this.nodeCache[e]=Promise.all(l).then(function(h){let u;if(r.isBone===!0?u=new Ir:h.length>1?u=new Ee:h.length===1?u=h[0]:u=new Ut,u!==h[0])for(let d=0,c=h.length;d<c;d++)u.add(h[d]);if(r.name&&(u.userData.name=r.name,u.name=o),gi(u,r),r.extensions&&Ks(n,u,r),r.matrix!==void 0){let d=new rt;d.fromArray(r.matrix),u.applyMatrix4(d)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let d=s.associations.get(u);s.associations.set(u,{...d})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Ee;n.name&&(r.name=s.createUniqueName(n.name)),gi(r,n),n.extensions&&Ks(t,r,n);let o=n.nodes||[],l=[];for(let a=0,h=o.length;a<h;a++)l.push(s.getDependency("node",o[a]));return Promise.all(l).then(function(a){for(let u=0,d=a.length;u<d;u++){let c=a[u];c.parent!==null?r.add(Nm(c)):r.add(c)}let h=u=>{let d=new Map;for(let[c,f]of s.associations)(c instanceof on||c instanceof jt)&&d.set(c,f);return u.traverse(c=>{let f=s.associations.get(c);f!=null&&d.set(c,f)}),d};return s.associations=h(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],l=e.name?e.name:e.uuid,a=[];function h(f){f.morphTargetInfluences&&a.push(f.name?f.name:f.uuid)}us[r.path]===us.weights?(h(e),e.isGroup&&e.children.forEach(h)):a.push(l);let u;switch(us[r.path]){case us.weights:u=Pi;break;case us.rotation:u=Li;break;case us.translation:case us.scale:u=ss;break;default:n.itemSize===1?u=Pi:u=ss;break}let d=s.interpolation!==void 0?Eb[s.interpolation]:Is,c=this._getArrayFromAccessor(n);for(let f=0,p=a.length;f<p;f++){let x=new u(a[f]+"."+us[r.path],t.array,c,d);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Ad(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Li?Sd:Kc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Ib(i,e,t){let n=e.attributes,s=new Cn;if(n.POSITION!==void 0){let l=t.json.accessors[n.POSITION],a=l.min,h=l.max;if(a!==void 0&&h!==void 0){if(s.set(new L(a[0],a[1],a[2]),new L(h[0],h[1],h[2])),l.normalized){let u=Ad(Zr[l.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let l=new L,a=new L;for(let h=0,u=r.length;h<u;h++){let d=r[h];if(d.POSITION!==void 0){let c=t.json.accessors[d.POSITION],f=c.min,p=c.max;if(f!==void 0&&p!==void 0){if(a.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),a.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),a.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),c.normalized){let x=Ad(Zr[c.componentType]);a.multiplyScalar(x)}l.max(a)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(l)}i.boundingBox=s;let o=new _n;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Bm(i,e,t){let n=e.attributes,s=[];function r(o,l){return t.getDependency("accessor",o).then(function(a){i.setAttribute(l,a)})}for(let o in n){let l=wd[o]||o.toLowerCase();l in i.attributes||s.push(r(n[o],l))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(l){i.setIndex(l)});s.push(o)}return ft.workingColorSpace!==xn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ft.workingColorSpace}" not supported.`),gi(i,e),Ib(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Sb(i,e.targets,t):i})}var kt=(i,e,t)=>Math.max(e,Math.min(t,i)),Hm=i=>typeof i=="number"&&Number.isFinite(i)?kt(i,-1,1):0,Jc={coastal:{id:"coastal",name:"Coastal Diorama",speedMul:1,gravMul:1,springMul:1},neon:{id:"neon",name:"Split-Synth Neon",speedMul:1.15,gravMul:.9,springMul:1.05},crafted:{id:"crafted",name:"Crafted Storybook",speedMul:1.04,gravMul:.96,springMul:1.14}};function zi(i={}){let e=Hm(i.x),t=Hm(i.z),n=Math.hypot(e,t);return n>1&&(e/=n,t/=n),{x:e,z:t,jump:i.jump===!0,power:i.power===!0,alt:i.alt===!0,dash:i.dash===!0}}var Gm={1:{title:"Ch. 1 \xB7 Awakening at the Pier",intro:"The Starlight Beacon shattered! Let's test our powers \u2014 I'll aim my Sun-Beam at that golden crystal!",speaker:"lumen",voiceId:"ch1_intro"},2:{title:"Ch. 2 \xB7 The Crystal Spiral",intro:"Tempest-9 froze the spiral stairs! Plant Light-Prisms in those glowing wall sockets, Lumen!",speaker:"tide",voiceId:"ch2_intro"},3:{title:"Ch. 3 \xB7 The Storm Crown (Tempest-9)",intro:"THE SKY BELONGS TO THE STORM! You tiny sparks will never relight this tower!",speaker:"boss",voiceId:"ch3_intro"}};function Vm(i){return i===1?{spawn:[{x:-11.5,y:.6,z:-1.3},{x:-11.5,y:.6,z:1.3}],checkpoint:{x:-11.5,y:.6,z:0},platforms:[{id:"start",x:-10,y:-.5,z:0,w:6.4,h:1,d:7.4,kind:"wood"},{id:"bridge0",x:-3.8,y:-.21,z:0,w:6.2,h:.42,d:4.4,kind:"light",active:!1},{id:"mid",x:5.2,y:-.5,z:0,w:12.2,h:1,d:7.6,kind:"wood"},{id:"towerShelf",x:10.8,y:3.6,z:-1.4,w:5.8,h:.7,d:4.4,kind:"stone"},{id:"ramp1",x:14,y:-.21,z:0,w:5.8,h:.42,d:4.4,kind:"light",active:!1},{id:"gateDeck",x:23,y:-.5,z:0,w:12.5,h:1,d:7.6,kind:"wood"},{id:"float1",x:30.8,y:-.21,z:0,w:1.8,h:.42,d:3,kind:"float",active:!1},{id:"float2",x:33.4,y:-.21,z:0,w:1.8,h:.42,d:3,kind:"float",active:!1},{id:"float3",x:36,y:-.21,z:0,w:1.8,h:.42,d:3,kind:"float",active:!1},{id:"float4",x:38.6,y:-.21,z:0,w:1.8,h:.42,d:3,kind:"float",active:!1},{id:"float5",x:41.2,y:-.21,z:0,w:1.8,h:.42,d:3,kind:"float",active:!1},{id:"farPier",x:45.25,y:-.5,z:0,w:4,h:1,d:7.6,kind:"wood"},{id:"laneDeck",x:56,y:-.5,z:0,w:17.5,h:1,d:7.6,kind:"wood"},{id:"exitDeck",x:69.4,y:-.5,z:0,w:9.3,h:1,d:7.6,kind:"wood"},{id:"run1",x:80.025,y:-.5,z:0,w:11.95,h:1,d:2.6,kind:"stone"},{id:"bump1",x:94,y:-.21,z:0,w:6,h:.42,d:2.6,kind:"bump",active:!1,timer:0,gap:[86,102]},{id:"run2",x:108.5,y:-.5,z:0,w:13,h:1,d:2.6,kind:"stone"},{id:"bump2",x:123,y:-.21,z:0,w:6,h:.42,d:2.6,kind:"bump",active:!1,timer:0,gap:[115,131]},{id:"run3",x:137.5,y:-.5,z:0,w:13,h:1,d:2.6,kind:"stone"}],pool:{x:36.25,z:0,w:14,d:7.6,y:-.6},liftTimer:0,liftTime:4.5,pumps:[{id:"pumpA",x:28.3,y:0,z:2.8},{id:"pumpB",x:44.2,y:0,z:2.8}],walls:[{id:"seaGate",x:27.7,y:0,z:0,w:.6,h:8,d:7.6,kind:"gate",open:!1},{id:"divider",x:56,y:0,z:0,w:17.5,h:8,d:.4,kind:"rail"},{id:"sunEntry",x:47.6,y:0,z:-2,w:.4,h:8,d:3.6,kind:"sunGate",only:"stitch"},{id:"tideEntry",x:47.6,y:0,z:2,w:.4,h:8,d:3.6,kind:"tideGate",only:"patch"},{id:"ice1",x:50,y:0,z:-2,w:.6,h:8,d:3.6,kind:"ice",breakBy:"patch",open:!1},{id:"dark1",x:54,y:0,z:2,w:.6,h:8,d:3.6,kind:"dark",breakBy:"stitch",open:!1},{id:"ice2",x:58,y:0,z:-2,w:.6,h:8,d:3.6,kind:"ice",breakBy:"patch",open:!1},{id:"dark2",x:62,y:0,z:2,w:.6,h:8,d:3.6,kind:"dark",breakBy:"stitch",open:!1},{id:"chaseGate",x:74.3,y:0,z:0,w:.5,h:8,d:7.6,kind:"gate",open:!1},{id:"cages",x:78,y:0,z:0,w:1.2,h:6,d:2.6,kind:"cages",open:!1},{id:"rock1",x:83,y:0,z:0,w:1.1,h:6,d:2.6,kind:"rock",breakBy:"stitch",open:!1},{id:"rock2",x:107,y:0,z:0,w:1.1,h:6,d:2.6,kind:"rock",breakBy:"stitch",open:!1},{id:"rock3",x:112,y:0,z:0,w:1.1,h:6,d:2.6,kind:"rock",breakBy:"stitch",open:!1},{id:"rock4",x:135,y:0,z:0,w:1.1,h:6,d:2.6,kind:"rock",breakBy:"stitch",open:!1}],goalNeeds:["ice1","dark1","ice2","dark2"],goalOpens:"chaseGate",cages:[{id:"turtle",x:78,z:-.6,by:"stitch"},{id:"gull",x:78,z:.6,by:"patch"}],noCheckpoint:[[29,44],[47,65],[73,150]],views:[{id:"side",x0:74.6,lane0:74.05,dir:0}],chase:{trigger:75.6,startWave:68,speed:4.6,waveX:68,active:!1,done:!1,caught:0,restarts:[{x:76.5,wave:66},{x:104,wave:93.5},{x:133,wave:122.5}],endX:139},crystals:[{id:"sunTut",x:-7.2,y:1.35,z:-1.4,r:1.2,charged:!1,opens:"bridge0",label:"LUMEN: TAP BEAM"}],plates:[],seesaws:[{id:"s1",x:6.2,y:.25,z:-1.4,w:4.8,tilt:0,cooldown:0}],switches:[{id:"bell1",x:12.2,y:4.2,z:-1.4,r:1.2,triggered:!1,opens:"ramp1",label:"RING TOWER BELL"}],latches:[{id:"gate1",x:20.4,y:1.65,z:0,r:1.3,pinned:!1,locked:!1,phase:0,opens:"seaGate"}],springs:[{id:"sp1",x:10.2,y:.1,z:2.2,r:1,power:13.4}],crates:[{id:"saltTut",x:1.4,y:.85,z:0,r:1.35,broken:!1,opens:null,label:"TIDE: TAP WAVE"}],gears:[{id:"g1a",x:-3.8,y:-.35,z:-3.4,r:1.85,speed:.85,angle:0},{id:"g1b",x:14,y:-.35,z:-3.4,r:1.95,speed:-.95,angle:.8}],motes:[{id:"m1",x:-5.2,y:1.1,z:0,taken:!1},{id:"m2",x:-2.4,y:1.1,z:0,taken:!1},{id:"m3",x:8.8,y:3.8,z:-1.4,taken:!1},{id:"m4",x:14,y:1.3,z:0,taken:!1}],enemies:[{id:"crab1",x:3.6,y:0,z:2.2,minX:2.3,maxX:5,vx:1.65,facing:0,state:"patrol",timer:0,shield:"lumen"},{id:"crab1b",x:23.2,y:0,z:2.2,minX:21.8,maxX:24.8,vx:-1.8,facing:Math.PI,state:"patrol",timer:0,shield:"tide"}],pegSockets:[],pegWall:null,goal:{x:141,y:.2,z:0,r:1.8,unlocked:!1},boss:null}:i===2?{spawn:[{x:-8,y:.6,z:-1.2},{x:-8,y:.6,z:1.2}],checkpoint:{x:-8,y:.6,z:0},platforms:[{id:"start",x:-6.5,y:-.5,z:0,w:6.8,h:1,d:7.2,kind:"wood"},{id:"pegBase",x:1.2,y:-.5,z:0,w:8.8,h:1,d:7.2,kind:"wood"},{id:"jarShelf",x:6.4,y:4.1,z:-1.8,w:6.4,h:.7,d:3.8,kind:"stone"},{id:"springIsle",x:12.2,y:.2,z:0,w:6,h:.8,d:6.4,kind:"metal"},{id:"bridge2",x:18.2,y:.39,z:0,w:6.2,h:.42,d:4.2,kind:"light",active:!1},{id:"liftDeck",x:25,y:.1,z:0,w:8,h:1,d:7.2,kind:"wood"},{id:"mirrorDeck",x:35.5,y:.1,z:0,w:13,h:1,d:8.4,kind:"stone"},{id:"darkBase",x:44.2,y:.1,z:0,w:4.4,h:1,d:6,kind:"stone"},{id:"s1",x:48,y:1.4,z:0,w:1.8,h:.4,d:2.4,kind:"dark",dark:!0,lit:!1,active:!1},{id:"s2",x:50.5,y:2.4,z:0,w:1.8,h:.4,d:2.4,kind:"dark",dark:!0,lit:!1,active:!1},{id:"s3",x:53,y:3.4,z:0,w:1.8,h:.4,d:2.4,kind:"dark",dark:!0,lit:!1,active:!1},{id:"s4",x:55.5,y:4.4,z:0,w:1.8,h:.4,d:2.4,kind:"dark",dark:!0,lit:!1,active:!1},{id:"beaconTop",x:61.5,y:5.1,z:0,w:9,h:1,d:6,kind:"stone"},{id:"hallOut",x:68.25,y:5.1,z:0,w:4.5,h:1,d:8,kind:"metal"},{id:"cog1",x:72.42,y:5.3,z:0,w:3.84,h:.6,d:2.4,kind:"cog",active:!1},{id:"cog2",x:76.25,y:5.3,z:0,w:3.84,h:.6,d:2.4,kind:"cog",active:!1},{id:"cog3",x:80.08,y:5.3,z:0,w:3.84,h:.6,d:2.4,kind:"cog",active:!1},{id:"clockBridge",x:76.25,y:5.39,z:0,w:11.5,h:.42,d:3.6,kind:"light",active:!1},{id:"hallIn",x:84,y:5.1,z:0,w:4,h:1,d:8,kind:"metal"},{id:"mazeFloor",x:98,y:5.1,z:0,w:24,h:1,d:14,kind:"metal"}],views:[{id:"tiny",x0:66.5,dir:0,powers:{stitch:"shrink",patch:"windup"}},{id:"top",x0:88,dir:0}],cps:[{x:67.5,y:6.1,z:0},{x:84.5,y:6.1,z:0},{x:89,y:6.1,z:0},{x:96,y:6.1,z:0},{x:104,y:6.1,z:0}],keys:[{id:"key1",x:68.5,y:5.6,z:3},{id:"key2",x:99.5,y:5.6,z:-5.5}],windTimer:0,windTime:5,pads:[{id:"pad1",x:84,y:5.6,z:0,r:1,done:!1,opens:["clockWall","clockBridge"]},{id:"pad2",x:96.5,y:5.6,z:-4.5,r:1,done:!1,opens:["tt1"]},{id:"pad3",x:104.5,y:5.6,z:4,r:1,done:!1,opens:["tt2"]}],walls:[{id:"relayGate",x:29.4,y:.6,z:0,w:.6,h:8,d:8.4,kind:"gate",open:!1},{id:"mirrorExit",x:41.7,y:.6,z:0,w:.6,h:8,d:8.4,kind:"gate",open:!1},{id:"clockWall",x:70.5,y:5.6,z:0,w:.5,h:8,d:8,kind:"clock",open:!1,hole:[-.8,.8]},{id:"wA1",x:94,y:5.6,z:-4.25,w:.5,h:8,d:5.5,kind:"maze",hole:[-5.5,-4.5]},{id:"wA2",x:94,y:5.6,z:4.25,w:.5,h:8,d:5.5,kind:"maze"},{id:"tt1",x:94,y:5.6,z:0,w:.5,h:8,d:3,kind:"turn",open:!1},{id:"wB1",x:102,y:5.6,z:-2.25,w:.5,h:8,d:9.5,kind:"maze",hole:[-5.5,-4.5],jam:!0},{id:"wB2",x:102,y:5.6,z:6.25,w:.5,h:8,d:1.5,kind:"maze"},{id:"tt2",x:102,y:5.6,z:4,w:.5,h:8,d:3,kind:"turn",open:!1}],mirrorRig:{padX:30.6,padZ:0,y:1.6,mirrors:[{id:"mA",x:33,z:0,o:1},{id:"mB",x:33,z:-3,o:1},{id:"mC",x:33,z:3,o:1}],lock:{x:39.5,z:-3,lit:!1,opens:"mirrorExit"},storm:{x:39.5,z:3,tripped:!1,spawns:"stormCrab"}},lanternRadius:4.8,bells:[{id:"bell1",x:50.5,y:3.4,z:-1,rung:!1,lights:["s1","s2"]},{id:"bell2",x:55.5,y:5.4,z:-1,rung:!1,lights:["s3","s4"]}],goalNeeds:["bell2"],crystals:[],plates:[],seesaws:[],switches:[],latches:[{id:"relay2",x:23,y:1.85,z:-1.2,r:1.3,pinned:!1,locked:!1,phase:0,opens:"relayGate"}],springs:[{id:"sp2a",x:4.8,y:.1,z:1.5,r:1.1,power:13.4}],crates:[{id:"fuseJar",x:7.4,y:4.95,z:-1.8,r:1.2,broken:!1,opens:"bridge2",label:"TIDE: SHATTER ICE"}],gears:[{id:"g2a",x:7.5,y:.25,z:1.5,r:1.9,speed:.95,angle:0},{id:"g2b",x:18.2,y:.25,z:-3.2,r:1.85,speed:-1.05,angle:1.1}],motes:[{id:"m2a",x:.6,y:2.6,z:-2.5,taken:!1},{id:"m2b",x:2.7,y:4,z:-2.5,taken:!1},{id:"m2c",x:7.5,y:2.8,z:1.5,taken:!1},{id:"m2d",x:18.2,y:1.6,z:0,taken:!1}],enemies:[{id:"crab2a",x:2.2,y:0,z:1.8,minX:-.8,maxX:3.6,vx:1.75,facing:0,state:"patrol",timer:0,shield:"lumen"},{id:"crab2b",x:12.2,y:.6,z:-1.6,minX:10.4,maxX:14,vx:-1.85,facing:Math.PI,state:"patrol",timer:0,shield:"tide"},{id:"stormCrab",x:37,y:.6,z:1.6,minX:34.6,maxX:40.4,vx:2.1,facing:0,state:"hidden",timer:0,shield:"lumen"}],pegSockets:[{x:.6,y:1.85,z:-2.65},{x:2.7,y:3.25,z:-2.65}],pegWall:{xMin:-2,xMax:5.2,yMin:.8,yMax:4.4,z:-3.2},goal:{x:107.5,y:5.8,z:0,r:1.8,unlocked:!1},boss:null}:{spawn:[{x:-81,y:8.65,z:-1},{x:-82.6,y:8.65,z:1}],checkpoint:{x:-81.8,y:8.65,z:0},platforms:[{id:"cliff",x:-83,y:8.1,z:0,w:10,h:1,d:6,kind:"stone"},{id:"arena",x:0,y:-.5,z:.5,w:22.4,h:1,d:12.8,kind:"stone"}],views:[{id:"chase",x0:-1e3,dir:0,powers:{stitch:"kite",patch:"gust"}},{id:"orbit",x0:-11,dir:0,powers:{stitch:"beam",patch:"wave"}}],clouds:[{id:"cl1",x:-62,y:6,z:0,w:3,h:3,d:3.4,gone:!1},{id:"cl2",x:-45,y:4.5,z:-1.4,w:3,h:3,d:3.4,gone:!1},{id:"cl3",x:-30,y:3.5,z:1.4,w:3,h:3,d:3.4,gone:!1}],gusts:[],glide:{edge:-78,landX:-11.2,fails:0},keys:[{id:"bossKey",x:0,y:0,z:4.6}],windTimer:0,windTime:5,crystals:[],plates:[],seesaws:[],switches:[],latches:[],springs:[{id:"spBossL",x:-4.4,y:.1,z:.6,r:1.1,power:14},{id:"spBossR",x:4.4,y:.1,z:.6,r:1.1,power:14}],crates:[],gears:[{id:"g3L",x:-8.6,y:-.1,z:-2,r:2.1,speed:1.35,angle:0},{id:"g3R",x:8.6,y:-.1,z:-2,r:2.1,speed:-1.35,angle:.5}],motes:[{id:"m3a",x:-4.4,y:3.2,z:.6,taken:!1},{id:"m3b",x:4.4,y:3.2,z:.6,taken:!1}],enemies:[{id:"crab3L",x:-6.2,y:0,z:3.2,minX:-8.2,maxX:-3.2,vx:1.9,facing:0,state:"patrol",timer:0,shield:"lumen"},{id:"crab3R",x:6.2,y:0,z:3.2,minX:3.2,maxX:8.2,vx:-1.9,facing:Math.PI,state:"patrol",timer:0,shield:"tide"}],pegSockets:[],pegWall:null,goal:{x:0,y:.2,z:-3.8,r:2,unlocked:!1},boss:{x:0,y:0,z:-2.6,hp:3,maxHp:3,awake:!1,phasePowers:{3:{stitch:"beam",patch:"wave"},2:{stitch:"shrink",patch:"windup"},1:{stitch:"kite",patch:"gust"}},angle:0,state:"sweep",stateTimer:0,suctionActive:!0,latchX:0,latchY:1.25,latchZ:-.7,coreY:2.35,strikeTimer:3.6,strikeCount:0,big:null,hazards:[]}}}function Ld(i=[],e=1,t="coastal"){let n=[1,2,3].includes(Number(e))?Number(e):1,s=Jc[t]?t:"coastal",r=Vm(n),o=[0,1].map(a=>{var h,u;return{id:((h=i[a])==null?void 0:h.id)||(a===0?"bot-lumen":"bot-tide"),name:((u=i[a])==null?void 0:u.name)||(a===0?"Lumen":"Tide"),role:a===0?"stitch":"patch",color:a===0?"#F5B841":"#2CC4D6",bot:!i[a],x:r.spawn[a].x,y:r.spawn[a].y,z:r.spawn[a].z,vx:0,vy:0,vz:0,facing:0,grounded:!1,coyote:0,jumpBuf:0,canDoubleJump:!0,powerCd:0,powerAnim:0,dashCd:0,dashTimer:0,dashAnim:0,dashDx:1,dashDz:0,recallHold:0,stun:0,bubble:0,lantern:!1,lanternHold:0,input:zi(),prev:zi(),lastInput:-100,stats:{nails:0,smashes:0,combos:0,falls:0}}}),l=Gm[n];return{kind:"coop",variant:s,phase:"playing",view:"diorama",viewAt:0,viewDir:0,friend:null,friendUsed:!1,friendEvent:null,paused:!1,time:0,phaseTime:0,chapter:n,chapterTitle:l.title,story:l.intro,speaker:l.speaker,voiceId:l.voiceId,event:1,call:l.title,synergy:!1,level:r,players:o,nails:[],nextNailId:1,beams:[],waves:[],trails:[],pings:[],sparks:[],fx:{beam:0,wave:0,spring:0,dash:0,mote:0,ko:0}}}function Wm(i,e){Jc[e]&&(i.variant=e,i.event++)}function ut(i,e,t,n="lumen",s=null){i.event++,i.call=e,t&&(i.story=t),i.speaker=n,i.voiceId=s}function Pb(i,e){let t=Vm(e);i.chapter=e,i.level=t,i.nails=[],i.beams=[],i.waves=[],i.trails=[],i.pings=[],i.sparks=[],i.phase="playing",i.phaseTime=0,i.view="diorama",i.viewAt=Math.round((i.time||0)*100)/100,i.viewDir=0;let n=Gm[e];i.chapterTitle=n.title,ut(i,n.title,n.intro,n.speaker,n.voiceId);for(let s=0;s<2;s++){let r=i.players[s];r.x=t.spawn[s].x,r.y=t.spawn[s].y,r.z=t.spawn[s].z,r.vx=r.vy=r.vz=0,r.grounded=!1,r.powerAnim=0,r.dashTimer=0,r.dashAnim=0,r.stun=0,r.bubble=0,r.lantern=!1,r.lanternHold=0,r.botClimb=null,r.tiny=!1,r.kite=!1,r.tow=!1}}function Xm(i,e,t){if(i.paused)return;let n=i.players.find(r=>r.id===e);if(!n||n.bot)return;if((t==null?void 0:t.reset)===!0){n.input=zi(),n.prev=zi(),n.vx=n.vz=0,n.jumpBuf=0,n.lastInput=i.time;return}let s=zi(t);s.jump&&!n.input.jump&&(n.jumpBuf=.14),n.input=s,n.lastInput=i.time}function Lb(i){var n,s,r,o;let e=i.level;if(i.phase==="victory")return null;if(i.chapter===1){let l=e.crystals[0];if(l&&!l.charged)return{x:l.x,y:l.y+1,z:l.z,who:"lumen",action:"BEAM",label:"1. LUMEN: TAP BEAM"};let a=e.crates[0];if(a&&!a.broken)return{x:a.x,y:a.y+1.2,z:a.z,who:"tide",action:"WAVE",label:"2. TIDE: TAP WAVE"};if(!e.switches[0].triggered){if(i.players[0].y>3)return{x:e.switches[0].x,y:e.switches[0].y+1.1,z:e.switches[0].z,who:"lumen",action:"TOUCH",label:"LUMEN: RING TOWER BELL"};let g=e.seesaws[0];return Math.abs(i.players[0].x-(g.x+1.4))<2.2?{x:g.x-1.4,y:g.y+1,z:g.z,who:"tide",action:"WAVE",label:"TIDE: TAP WAVE TO LAUNCH!"}:{x:g.x+1.4,y:g.y+1,z:g.z,who:"lumen",action:"STAND",label:"LUMEN: STAND ON SEESAW"}}let h=e.latches[0];if(!h.pinned)return{x:h.x,y:h.y+1.2,z:h.z,who:"lumen",action:"BEAM",label:"LUMEN: BEAM THE LOCK"};if(!h.locked)return{x:h.x,y:h.y+1.2,z:h.z,who:"tide",action:"WAVE",label:"TIDE: WAVE THE LOCK!"};let u=i.players[0],d=i.players[1];if(Math.min(u.x,d.x)<43.3){if(e.liftTimer>0)return{x:45.25,y:1.4,z:0,who:"both",action:"GO",label:"CRATES UP \u2014 CROSS NOW!"};let m=d.x>43.3?e.pumps[1]:e.pumps[0];return{x:m.x,y:1.6,z:m.z,who:"tide",action:"WAVE",label:"TIDE: WAVE THE PUMP WHEN LUMEN IS READY"}}let c=e.walls.find(m=>m.breakBy&&!m.open);if(c)return{x:c.x,y:2.2,z:c.z,who:c.breakBy==="patch"?"tide":"lumen",action:c.breakBy==="patch"?"WAVE":"BEAM",label:c.breakBy==="patch"?"TIDE: SMASH LUMEN'S ICE":"LUMEN: BURN TIDE'S DARK DOOR"};let f=e.walls.find(m=>m.kind==="cages"&&!m.open);if((n=e.chase)!=null&&n.active&&f)return{x:f.x,y:2.4,z:0,who:"both",action:"CHOOSE",label:"FREE ONE: LUMEN BEAM = TURTLE \xB7 TIDE WAVE = GULL"};let p=e.walls.find(m=>m.kind==="rock"&&!m.open&&m.x>Math.min(u.x,d.x)-1),x=e.platforms.find(m=>m.kind==="bump"&&m.gap[1]>Math.min(u.x,d.x));return(s=e.chase)!=null&&s.active&&x&&(!p||x.gap[0]<p.x)&&!x.active?{x:x.x,y:1.2,z:0,who:"tide",action:"WAVE",label:"TIDE: WAVE A WATER BUMP"}:(r=e.chase)!=null&&r.active&&p?{x:p.x,y:2.4,z:0,who:"lumen",action:"BEAM",label:"LUMEN: BEAM THE ROCK"}:{x:e.goal.x,y:e.goal.y+2.2,z:e.goal.z,who:"both",action:"GO",label:(o=e.chase)!=null&&o.active?"RUN!":"BOTH: ENTER PORTAL"}}if(i.chapter===2){let l=e.crates[0];if(l&&!l.broken){let p=i.nails.filter(x=>{var m;return(m=x.targetId)==null?void 0:m.startsWith("peg-")}).length;if(p<2){let x=e.pegSockets[p]||e.pegSockets[0];return{x:x.x,y:x.y+.9,z:x.z,who:"lumen",action:"BEAM",label:`LUMEN: BEAM SOCKET (${p+1}/2)`}}return{x:l.x,y:l.y+1.2,z:l.z,who:"tide",action:"WAVE",label:"TIDE: CLIMB PRISMS & WAVE ICE!"}}let a=e.latches[0];if(!a.pinned)return{x:a.x,y:a.y+1.2,z:a.z,who:"lumen",action:"BEAM",label:"LUMEN: BEAM THE RELAY"};if(!a.locked)return{x:a.x,y:a.y+1.2,z:a.z,who:"tide",action:"WAVE",label:"TIDE: WAVE THE RELAY!"};let h=e.mirrorRig;if(h&&!h.lock.lit)return Ud(h).hit==="lock"?{x:h.padX,y:1.8,z:h.padZ,who:"lumen",action:"BEAM",label:"LUMEN: BEAM FROM THE SUN-PAD"}:{x:33,y:2.6,z:0,who:"tide",action:"WAVE",label:"TIDE: TURN MIRRORS TO AIM THE BEAM"};let u=(e.bells||[]).find(p=>!p.rung);if(u)return{x:u.x,y:u.y+.8,z:u.z,who:"both",action:"HOLD",label:"LUMEN: HOLD BEAM FOR LIGHT \xB7 TIDE: CLIMB & RING"};let d=e.pads||[],c=i.players.find(p=>p.role==="stitch"),f=(e.windTimer||0)>0;if(d.length&&Math.max(...i.players.map(p=>p.x))>62){let p=d.find(x=>!x.done);if(p){let x=p.id==="pad2"?null:p.id==="pad1"?e.keys[0]:e.keys[1];if(p.id!=="pad1"||c.x>66)return c.tiny?x&&!f?{x:x.x,y:x.y+1.4,z:x.z,who:"tide",action:"WAVE",label:"TIDE: WIND THE KEY"}:{x:p.x,y:p.y+1.2,z:p.z,who:"lumen",action:"GO",label:"LUMEN: STAND ON THE PAD"}:{x:c.x,y:c.y+2,z:c.z,who:"lumen",action:"BEAM",label:"LUMEN: SHRINK"}}}return{x:e.goal.x,y:e.goal.y+2.2,z:e.goal.z,who:"both",action:"GO",label:d.length?"BOTH: REACH THE CLOCK HEART":"BOTH: REACH THE BEACON"}}let t=e.boss;if(t&&t.state!=="defeated"){if(t.big){let l=i.players[t.big.target];return{x:l.x,y:l.y+2,z:l.z,who:"both",action:"SAVE",label:l.role==="stitch"?"SAVE LUMEN: TIDE BUBBLE OR LUMEN BEAM!":"SAVE TIDE: LUMEN BEAM OR TIDE BUBBLE!"}}return t.state==="jammed"?{x:t.x,y:t.coreY+1.2,z:t.z,who:"tide",action:"WAVE",label:"TIDE: JUMP & WAVE THE CORE!"}:t.state==="hurt"?{x:t.x,y:t.coreY+1.2,z:t.z,who:"both",action:"WAIT",label:"TEMPEST-9 STUNNED \u2014 GET READY!"}:{x:t.latchX,y:t.latchY+1.1,z:t.latchZ,who:"lumen",action:"BEAM",label:"LUMEN: BEAM STORM-SHIELD!"}}return null}var Db=(i,e,t)=>!i.open&&i.only!==e.role&&!(i.hole&&e.tiny&&e.z>i.hole[0]&&e.z<i.hole[1]&&(!i.jam||((t==null?void 0:t.windTimer)||0)>0));function Dd(i,e,t){let n=Math.max(0,Math.abs(e-i.x)-i.w/2),s=Math.max(0,Math.abs(t-i.z)-i.d/2);return Math.hypot(n,s)}function Nd(i,e){let t=(i.level.walls||[]).find(n=>n.id===e);return t&&(t.open=!0),t}function Id(i){let e=i.level;if(!e.goalNeeds||e.goal.unlocked)return;let t=n=>{var s,r;return((s=(e.walls||[]).find(o=>o.id===n))==null?void 0:s.open)||((r=(e.bells||[]).find(o=>o.id===n))==null?void 0:r.rung)};e.goalNeeds.every(t)&&(e.goal.unlocked=!0,e.goalOpens&&Nd(i,e.goalOpens))}function Ud(i){let e=i.padX,t=i.padZ,n=1,s=0,r=[];for(let o=0;o<8;o++){let l=null,a=40;for(let d of i.mirrors){let c=n?(d.x-e)/n:(d.z-t)/s,f=Math.abs(n?d.z-t:d.x-e);c>.05&&f<.4&&c<a&&(l={kind:"mirror",m:d},a=c)}for(let[d,c]of[["lock",i.lock],["storm",i.storm]]){let f=n?(c.x-e)/n:(c.z-t)/s,p=Math.abs(n?c.z-t:c.x-e);f>.05&&p<.6&&f<a&&(l={kind:d},a=f)}let h=e+n*a,u=t+s*a;if(r.push({x0:e,z0:t,x1:h,z1:u}),!l||l.kind!=="mirror")return{segs:r,hit:l?l.kind:null};e=h,t=u,[n,s]=l.m.o===0?[-s,-n]:[s,n]}return{segs:r,hit:null}}function Nb(i,e){var u;if(e.powerCd>0)return;let t=(u=i.level.boss)!=null&&u.big?"beam":Sa(i.level,e);if(t==="kite")return;if(t==="shrink"){e.powerCd=.4,e.powerAnim=.3,e.tiny=!e.tiny,i.sparks.push({x:e.x,y:e.y+.5,z:e.z,color:"#ffe875",ttl:.5}),e.tiny&&ut(i,"Tiny!","I can fit through there now!","lumen",null);return}e.powerCd=.34,e.powerAnim=.34,e.stats.nails++;let n=i.level,s=e.x+Math.cos(e.facing)*5,r=e.y+.7,o=e.z+Math.sin(e.facing)*5,l=null,a=n.boss;if(a&&a.big&&Math.hypot(a.x-e.x,a.z-e.z)<9){let d=i.players[a.big.target];i.beams.push({x0:e.x,y0:e.y+.72,z0:e.z,x1:a.x,y1:a.coreY,z1:a.z,ttl:.42}),i.sparks.push({x:a.big.x,y:.4,z:a.big.z,color:"#ffe875",ttl:.6}),a.big=null,e.powerCd=2.5,e.stats.combos++,i.fx.beam++,ut(i,"Strike blinded!",d===e?"Not today, Tempest!":"I've got you, Tide! My beam needs a moment now.","lumen",null);return}let h=n.mirrorRig;if(h&&Math.hypot(h.padX-e.x,h.padZ-e.z)<1.8){let{segs:d,hit:c}=Ud(h);for(let p of d)i.beams.push({x0:p.x0,y0:h.y,z0:p.z0,x1:p.x1,y1:h.y,z1:p.z1,ttl:.7});let f=d[d.length-1];if(i.sparks.push({x:f.x1,y:h.y,z:f.z1,color:c==="storm"?"#ff466e":"#ffe875",ttl:.6}),i.fx.beam++,c==="lock"&&!h.lock.lit)h.lock.lit=!0,Nd(i,h.lock.opens),e.stats.combos++,ut(i,"Mirror lock lit!","The mirrors sent my light right into the lock! Door's open!","lumen",null);else if(c==="storm"&&!h.storm.tripped){h.storm.tripped=!0;let p=(n.enemies||[]).find(x=>x.id===h.storm.spawns);p&&(p.state="patrol"),ut(i,"Storm crystal hit!","Oops, that was the storm crystal! Turn a different mirror, Tide!","lumen",null)}else c||ut(i,"Beam went nowhere","Tide, turn the mirrors so my beam reaches the lock!","lumen",null);return}if(!qm(i,"turtle",e)){for(let d of n.walls||[])if(!d.open&&d.breakBy==="stitch"&&Dd(d,e.x,e.z)<3.2){d.open=!0,e.stats.combos++,i.beams.push({x0:e.x,y0:e.y+.72,z0:e.z,x1:d.x,y1:1.2,z1:kt(e.z,d.z-d.d/2,d.z+d.d/2),ttl:.42}),i.sparks.push({x:d.x,y:1.2,z:d.z,color:"#ffe875",ttl:.6}),i.fx.beam++,d.kind==="rock"?ut(i,"Rock blasted!","Rock gone! Keep running!","lumen",null):ut(i,"Dark door burned!","Your path's clear, Tide! Now get that ice for me!","lumen",null),Id(i);return}for(let d of n.crystals||[])if(!d.charged&&Math.hypot(d.x-e.x,d.z-e.z)<8){d.charged=!0,s=d.x,r=d.y,o=d.z,l=d.id;let c=n.platforms.find(f=>f.id===d.opens);c&&(c.active=!0),e.stats.combos++,ut(i,"Sun-Bridge lit!","Whoa, my Sun-Beam lit the bridge! Tide, smash that salt wall ahead with your Tidal Bell!","lumen","ch1_bridge");break}if(!l){for(let d of n.latches)if(!d.locked&&Math.hypot(d.x-e.x,d.z-e.z)<8){s=d.x,r=d.y,o=d.z,l=d.id,d.pinned=!0,ut(i,"Solar lock charged!","Solar Lock charged! Tide, ring your Tidal Bell right next to it!","lumen","ch1_lock_charged");break}}if(!l&&n.boss&&n.boss.awake&&n.boss.state==="sweep"){let d=n.boss,c=d.latchX-e.x,f=d.latchZ-e.z,p=Math.abs(Math.atan2(Math.sin(Math.atan2(f,c)-e.facing),Math.cos(Math.atan2(f,c)-e.facing)));Math.hypot(c,f)<5.5&&p<.9&&(s=d.latchX,r=d.latchY,o=d.latchZ,l="boss-latch",d.state="jammed",d.stateTimer=5.5,d.suctionActive=!1,e.stats.combos++,ut(i,"Storm-shield blinded!","Storm-shield blinded! Tide, bounce off a geyser and Wave that glowing pink core!","lumen","ch3_blind"))}if(!l&&n.pegWall){let d=n.pegWall;if(e.x>=d.xMin-2.5&&e.x<=d.xMax+2.5&&Math.abs(e.z-d.z)<7){let c=i.nails.filter(p=>{var x;return(x=p.targetId)==null?void 0:x.startsWith("peg-")}).length%2,f=n.pegSockets[c]||{x:.6+c*2.1,y:1.85+c*1.4,z:-2.65};s=f.x,r=f.y,o=f.z,l="peg-"+c,i.nails=i.nails.filter(p=>p.targetId!==l),ut(i,"Light-Prism ledge placed!","Light-Prism locked in! Hop right across my ledges, Tide!","lumen","ch2_prism")}}if(!l){for(let d of n.enemies||[])if(d.state==="patrol"&&Math.hypot(d.x-e.x,d.z-e.z)<7.2){if(i.variant==="neon"&&d.shield==="tide")continue;s=d.x,r=d.y+.55,o=d.z,l=d.id,d.state="stunned",d.timer=5.5,i.variant==="neon"&&(e.dashCd=0),e.stats.combos++,i.sparks.push({x:d.x,y:d.y+.6,z:d.z,color:"#ffe875",ttl:.55});break}}if(!(l!=null&&l.startsWith("peg-"))){let d=i.nails.filter(c=>{var f;return!((f=c.targetId)!=null&&f.startsWith("peg-"))});d.length>=2&&(i.nails=i.nails.filter(c=>c!==d[0]))}i.nails.push({id:i.nextNailId++,x:s,y:r,z:o,pinned:!0,driven:!1,targetId:l,age:0}),i.beams.push({x0:e.x,y0:e.y+.72,z0:e.z,x1:s,y1:r,z1:o,ttl:.42}),i.sparks.push({x:s,y:r,z:o,color:"#ffe875",ttl:.45}),i.fx.beam++}}function Ub(i,e){var l;if(e.powerCd>0)return;let t=(l=i.level.boss)!=null&&l.big?"wave":Sa(i.level,e);if(t==="gust"){e.powerCd=1.3,e.powerAnim=.4;let a=Math.cos(e.facing),h=Math.sin(e.facing),u=i.players.find(c=>c.role==="stitch"),d=e.tow?{x:u.x,y:e.y-.5,z:u.z,r:2,ttl:.6,vx:u.vx,vz:u.vz}:{x:e.x+a*1.4,y:e.y,z:e.z+h*1.4,r:2.4,ttl:1.2,vx:0,vz:0};i.level.gusts.push(d),i.fx.gust=(i.fx.gust||0)+1;for(let c of i.level.clouds||[])!c.gone&&c.x-e.x>-1.5&&c.x-e.x<9&&Math.abs(c.z-e.z)<3.5&&Math.abs(c.y-e.y)<4.5&&(c.gone=!0,e.stats.combos++,i.sparks.push({x:c.x,y:c.y,z:c.z,color:"#9cf6ff",ttl:.7}));return}if(t==="windup"){e.powerCd=.4,e.powerAnim=.36;let a=(i.level.keys||[]).find(h=>Math.hypot(h.x-e.x,h.z-e.z)<2.2);a&&(i.level.windTimer<=0&&(e.stats.combos++,ut(i,"Wound up!","Gears are turning, go!","tide",null)),i.level.windTimer=i.level.windTime||5,i.fx.wave++,i.sparks.push({x:a.x,y:a.y+.8,z:a.z,color:"#5ce8ff",ttl:.6}));return}e.powerCd=.4,e.powerAnim=.36,e.stats.smashes++,i.fx.wave++,i.waves.push({x:e.x,y:e.y+.25,z:e.z,r:.4,maxR:3.4,ttl:.42}),i.sparks.push({x:e.x,y:e.y+.3,z:e.z,color:"#5ce8ff",ttl:.45});let n=i.level,s=i.players[0],r=n.boss;if(r&&r.big){let a=i.players[r.big.target];if(a===e||Math.hypot(a.x-e.x,a.z-e.z)<3.2){a.bubble=2.8,e.powerCd=2.5,e.stats.combos++,i.sparks.push({x:a.x,y:a.y+.8,z:a.z,color:"#5ce8ff",ttl:.7}),ut(i,"Bubble shield!",a===e?"Bubble up! Can't touch me!":"Bubble's on you, Lumen! I'll catch the next core.","tide",null);return}}for(let a of n.pumps||[])Math.hypot(a.x-e.x,a.z-e.z)<2.2&&(n.liftTimer=n.liftTime||4.5,e.stats.combos++,ut(i,"Crates up!","Crates are up! Go go go!","tide",null));if(qm(i,"gull",e))return;for(let a of n.platforms)a.kind==="bump"&&e.x>a.gap[0]-3.5&&e.x<a.gap[1]+.5&&Math.abs(e.z)<2&&(a.timer<=0&&(e.stats.combos++,ut(i,"Water bump!","Hop on, quick!","tide",null)),a.timer=n.bumpTime||3.2,i.sparks.push({x:a.x,y:.4,z:a.z,color:"#9cf6ff",ttl:.6}));if(n.mirrorRig){let a=null,h=2;for(let u of n.mirrorRig.mirrors){let d=Math.hypot(u.x-e.x,u.z-e.z);d<h&&(h=d,a=u)}a&&(a.o=1-a.o,e.stats.combos++,i.sparks.push({x:a.x,y:1.6,z:a.z,color:"#9cf6ff",ttl:.45}))}for(let a of n.walls||[])!a.open&&a.breakBy==="patch"&&Dd(a,e.x,e.z)<2.2&&(a.open=!0,e.stats.combos++,i.sparks.push({x:a.x,y:1,z:a.z,color:"#9cf6ff",ttl:.6}),ut(i,"Ice smashed!","Ice is gone, Lumen! Now light up my dark door!","tide",null),Id(i));for(let a of n.bells||[])if(!a.rung&&Math.hypot(a.x-e.x,a.z-e.z)<2.4&&Math.abs(a.y-(e.y+.8))<1.6){a.rung=!0;for(let h of a.lights){let u=n.platforms.find(d=>d.id===h);u&&(u.lit=!0)}e.stats.combos++,i.sparks.push({x:a.x,y:a.y,z:a.z,color:"#ffe875",ttl:.7}),ut(i,"Lantern rest lit!",a.id==="bell1"?"Bell rung! Those steps stay lit now. Come up, Lumen!":"Last bell! The way to the beacon is lit!","tide",null),Id(i)}for(let a of n.seesaws)a.cooldown<=0&&Math.abs(e.x-(a.x-1.4))<2.4&&Math.abs(e.z-a.z)<2.2&&(a.tilt=1,a.cooldown=.75,Math.abs(s.x-(a.x+1.4))<2.6&&Math.abs(s.z-a.z)<2.4?(s.vy=15.4,s.vx=5.6,s.grounded=!1,e.stats.combos++,s.stats.combos++,ut(i,"Geyser launch!","Up you go, Lumen! Ring that Bell-Tower switch!","tide","ch1_launch")):ut(i,"Geyser rung!","Stand on the far end of the seesaw, Lumen, and I'll launch you!","tide","ch1_seesaw_miss"));for(let a of n.latches)if(a.pinned&&!a.locked&&Math.hypot(a.x-e.x,a.z-e.z)<3.8){a.locked=!0,a.opens?Nd(i,a.opens):n.goal.unlocked=!0,e.stats.combos++,s.stats.combos++;for(let h of i.nails)h.targetId===a.id&&(h.driven=!0);a.opens==="seaGate"?ut(i,"Sea-Gate open!","Gate's open! The tide pool's next \u2014 I'll work the pump!","tide",null):a.opens==="relayGate"?ut(i,"Relay open!","Relay's lit! Mirrors ahead \u2014 you aim, I'll turn them!","tide",null):ut(i,"Star-Shard recovered!","Gate unlocked! Race you into the portal!","tide","ch1_gate_open")}for(let a of n.crates)if(!a.broken&&Math.hypot(a.x-e.x,a.z-e.z)<3&&Math.abs(a.y-e.y)<2.4){if(a.broken=!0,a.opens){let h=n.platforms.find(u=>u.id===a.opens);h&&(h.active=!0),ut(i,"Storm-Ice shattered!","Storm-Ice shattered! The crystal bridge is back \u2014 onward to the relay!","tide","ch2_ice")}else ut(i,"Salt Crystal shattered!","Haha! My Tidal Bell smashed right through it! Hop onto the seesaw tip, Lumen!","tide","ch1_salt");e.stats.combos++,i.sparks.push({x:a.x,y:a.y,z:a.z,color:"#9cf6ff",ttl:.6})}let o=n.boss;o&&o.state==="jammed"&&Math.hypot(o.x-e.x,o.z-e.z)<3.8&&e.y>.65&&(e.vy=8.8,e.vz=5.2,Pd(i)),zb(i,e)}function Pd(i){let e=i.level,t=e.boss,[n,s]=[i.players.find(r=>r.role==="stitch"),i.players.find(r=>r.role==="patch")];t.hp=Math.max(0,t.hp-1),s.stats.combos++,n.stats.combos++,i.nails=i.nails.filter(r=>r.targetId!=="boss-latch"),i.sparks.push({x:t.x,y:t.coreY,z:t.z,color:"#ff4da6",ttl:.8}),t.hp===1&&(t.coreY=5),t.hp<=0?(t.state="defeated",t.suctionActive=!1,t.hazards=[],e.goal.unlocked=!0,i.phase="victory",i.phaseTime=0,ut(i,"Lighthouse Beacon Restored!","Tempest-9 is calmed! The Starlight Beacon shines across the sea again!","lumen","ch3_victory")):(t.state="hurt",t.stateTimer=1.9,ut(i,`Thunder Core struck! (${t.hp} left)`,t.hp===2?"Splashdown! Two more hits to calm the storm!":"Bullseye! One last wave and the lighthouse is ours!","tide",t.hp===2?"ch3_hit1":"ch3_hit2"))}function zb(i,e){let t=i.level,n=i.players[0];for(let s of t.enemies||[])s.state!=="ko"&&s.state!=="hidden"&&Math.hypot(s.x-e.x,s.z-e.z)<3.4&&(s.state==="stunned"||i.variant==="neon"&&s.shield==="tide"?(s.state="ko",s.timer=9,e.stats.combos+=2,n.stats.combos++,i.variant==="neon"&&(e.dashCd=0),i.fx.ko++,i.sparks.push({x:s.x,y:s.y+.7,z:s.z,color:"#5ce8ff",ttl:.7})):s.state==="patrol"&&(s.state="stunned",s.timer=4.5))}function Fb(i,e){let t=i.players.find(v=>v!==e),n=i.level,s=t.x+(e.role==="stitch"?-1.4:1.4),r=t.z,o=!1,l=!1,a=null,h=!1;if(i.chapter===1){let v=n.crystals[0],R=n.crates[0];if(v&&!v.charged)e.role==="stitch"?(s=v.x-1.5,r=v.z,Math.hypot(e.x-v.x,e.z-v.z)<6.5&&(l=!0)):(s=-8.5,r=1.4);else if(R&&!R.broken)e.role==="patch"?(s=R.x-1.2,r=R.z,Math.hypot(e.x-R.x,e.z-R.z)<2.6&&(l=!0)):(s=-.5,r=-1.2);else if(n.switches[0].triggered)if(n.latches[0].locked)if(Math.min(e.x,t.x)<43.3)if(n.liftTimer>.6||n.liftTimer>0&&e.x>29.2)r=0,s=Math.abs(e.z)>.7&&(e.x<29.4||e.x>43&&e.x<44.4)?e.x<36?28.9:43.6:(e.x<36,45.4),t.x<29&&e.x>43.3&&(s=45.4);else if(e.role==="stitch")s=e.x>43.3?45.4:28.7,r=0;else{let y=e.x>43.3?n.pumps[1]:n.pumps[0],w=Math.abs(t.x-28.7)<.8&&t.grounded;e.x>43.3&&t.x>43.3?(s=45.4,r=.6):(s=y.x,r=y.z,Math.hypot(e.x-y.x,e.z-y.z)<1.2&&(w||e.x>43.3||t.x>43.3)&&(l=!0)),e.x>43.3&&t.x<43.3&&n.liftTimer<=0&&(s=n.pumps[1].x,r=n.pumps[1].z,Math.hypot(e.x-s,e.z-r)<1.2&&(l=!0))}else if(n.goal.unlocked)n.chase&&!n.chase.done&&Math.min(e.x,t.x)>73?{gx:s,gz:r,wantJump:o,wantPower:l}=kb(n,e,t):(s=n.goal.x,r=n.goal.z);else{let b=e.role==="stitch"?-1:1,M=n.walls.filter(P=>P.breakBy&&Math.sign(P.z)===b&&!P.open),y=n.walls.filter(P=>P.breakBy&&Math.sign(P.z)===-b&&!P.open),w=M.length?Math.min(...M.map(P=>P.x)):64.5,I=y.find(P=>P.x<w);r=b*.6,I?(s=I.x,Math.abs(e.x-I.x)<1&&Math.abs(e.z-r)<.5&&(l=!0)):s=w-.9,e.x<47&&Math.abs(e.z-r)>.4&&(s=46.4)}else{let b=n.latches[0];s=b.x-1.8,r=b.z,e.role==="stitch"&&!b.pinned&&Math.abs(e.x-b.x)<6&&(l=!0),e.role==="patch"&&b.pinned&&Math.abs(e.x-b.x)<3&&(l=!0)}else{let b=n.seesaws[0];e.role==="stitch"?e.y>3?(s=n.switches[0].x,r=n.switches[0].z):(s=b.x+1.4,r=b.z):(s=b.x-1.4,r=b.z,Math.abs(t.x-(b.x+1.4))<2.4&&Math.abs(e.x-s)<1.5&&(l=!0))}}else if(i.chapter===2){let v=n.crates[0],R=i.nails.filter(b=>{var M;return(M=b.targetId)==null?void 0:M.startsWith("peg-")});if(v&&!v.broken){if(e.role==="stitch")s=1.4,r=-1.4,R.length<2&&Math.abs(e.x-s)<2.4&&(l=!0);else if(R.length>=2){let[b,M]=R[0].y<=R[1].y?R:[R[1],R[0]];if(e.y<1.5)s=b.x,r=b.z,o=e.grounded?Math.hypot(e.x-s,e.z-r)<.5:e.vy<0&&e.y<b.y-.1;else if(e.y<3){s=M.x,r=M.z;let y=e.grounded&&Math.abs(e.y-b.y)<.2;y&&e.botClimb!=="up"&&(e.botClimb="onLo"),!e.grounded&&e.botClimb!=="up"||y&&Math.hypot(e.x-b.x,e.z-b.z)>=.3?(s=b.x,r=b.z):y?(o=!0,e.botClimb="up"):!e.grounded&&e.vy<0&&e.y<M.y-.1?o=!0:e.grounded&&(e.botClimb=null)}else e.y<4?(s=v.x-1.6,r=v.z,o=e.grounded||e.vy<0):(s=v.x-.8,r=v.z,Math.hypot(e.x-v.x,e.z-v.z)<2.2&&(l=!0))}}else if(n.latches[0].locked){if(n.mirrorRig&&!n.mirrorRig.lock.lit){let b=n.mirrorRig,M=Ud(b).hit==="lock";if(e.role==="stitch")s=b.padX,r=b.padZ,M&&Math.hypot(e.x-s,e.z-r)<.6&&(l=!0);else{let y=M?null:b.mirrors.slice(0,2).find(w=>w.o!==0);y?(s=y.x-1.2,r=y.z,Math.hypot(e.x-s,e.z-r)<.4&&(l=!0)):(s=b.padX+1,r=1.4)}}else if((n.bells||[]).some(b=>!b.rung)){let b=n.platforms.filter(P=>P.dark),M=n.bells.find(P=>!P.rung),y=P=>P.y+P.h/2,w=b.filter(P=>P.lit),I=w.length?w[w.length-1]:{x:44.2,y:.1,h:1,w:4.4};if(e.role==="stitch"){let P=I.x+I.w/2-.25;if(Math.abs(e.y-y(I))>.3){let U=Cd(e,b.filter(q=>q.lit),I);s=U.gx,r=0,o=U.jump}else s=P,r=0,Math.abs(e.x-P)<.35&&e.grounded&&(h=!0)}else{let P=b.find(q=>q.id===M.lights[M.lights.length-1]),U=t.lantern||P.lit;if(Math.abs(e.y-y(P))<.3&&e.grounded)s=M.x,r=P.z,Math.hypot(e.x-M.x,e.z-M.z)<2.2&&(l=!0);else if(!U&&e.y<y(I)+.3)s=I.x+Math.min(.3,I.w/2-.4),r=.8;else{let q=Cd(e,b.filter(ne=>ne.active),P);s=q.gx,r=0,o=q.jump}}}else if(s=n.goal.x,r=n.goal.z,n.keys&&e.y>4.8&&e.x>57)({gx:s,gz:r,wantJump:o,wantPower:l}=Ob(n,e,t));else if(e.y<5&&e.x>44){let b=n.platforms.filter(w=>w.dark&&w.active),M=n.platforms.find(w=>w.id==="beaconTop"),y=Cd(e,b,M);s=y.gx>57?n.goal.x:y.gx,r=0,o=y.jump}}else{let b=n.latches[0];e.x<9&&e.y<2?(s=n.springs[0].x,r=n.springs[0].z):(s=b.x-1.6,r=b.z,e.role==="stitch"&&!b.pinned&&Math.abs(e.x-b.x)<6&&(l=!0),e.role==="patch"&&b.pinned&&Math.abs(e.x-b.x)<3&&(l=!0))}}else if(i.chapter===3&&n.glide&&Math.min(e.x,t.x)<-11)({gx:s,gz:r,wantJump:o,wantPower:l,holdPower:h}=Bb(n,e,t));else if(i.chapter===3&&n.boss&&n.boss.awake&&!n.boss.big&&n.boss.hp<3&&n.boss.state==="sweep"){let v=n.boss,R=n.windTimer||0;if(v.hp===2)if(e.role==="stitch")s=v.x+.4,r=v.z+3.2,!e.tiny&&e.grounded?l=!0:e.tiny&&R>1&&(s=v.x,r=v.z);else{let b=n.keys[0];s=b.x,r=b.z-.6,Math.hypot(e.x-s,e.z-r)<.8&&t.tiny&&Math.hypot(t.x-v.x,t.z-v.z)<4.2&&R<=.3&&(l=!0)}else{let b=v.x,M=v.z+1.5;e.role==="patch"?(s=b,r=M+1.4,a={x:b,z:v.z},Math.hypot(e.x-s,e.z-r)<.5&&!t.grounded&&t.y>.8&&(l=!0)):(s=b,r=M,Math.hypot(e.x-s,e.z-r)<.6&&e.grounded&&t.powerCd<=0&&Math.hypot(t.x-b,t.z-(M+1.4))<.7&&(o=!0),e.grounded||(h=!0,r=v.z+.4))}}else if(i.chapter===3&&n.boss&&n.boss.big){let v=n.boss,R=i.players[v.big.target];e.role==="stitch"?(R===e||t.bubble<=0)&&(s=e.x,r=e.z,Math.hypot(e.x-v.x,e.z-v.z)<8.5&&e.powerCd<=0?l=!0:(s=v.x-4,r=v.z+4)):R!==e?(s=R.x+1,r=R.z,Math.hypot(e.x-R.x,e.z-R.z)<2.6&&(t.bot?t.powerCd>.5:v.big.ttl<1.3)&&(l=!0)):(s=e.x,r=e.z)}else if(i.chapter===3&&n.boss){let v=n.boss;e.role==="stitch"?(s=-3.8,r=2.4,v.state==="sweep"&&(s=v.latchX-2.6,r=v.latchZ+2.6,a={x:v.latchX,z:v.latchZ},Math.hypot(e.x-s,e.z-r)<.6&&(l=!0))):v.state==="jammed"?(s=v.x,r=v.z+1.4,Math.hypot(e.x-v.x,e.z-v.z)<3.2&&(e.y<1?o=!0:l=!0)):(s=4.2,r=2.5)}let u=s-e.x,d=r-e.z,c=Math.hypot(u,d),f=e.grounded?0:.3,p=u-e.vx*f,x=d-e.vz*f,m=Math.hypot(p,x),g=c>.35||!e.grounded?kt(p/Math.max(1,m),-1,1):0,T=c>.35||!e.grounded?kt(x/Math.max(1,m),-1,1):0;if(a&&c<=.35){let v=Math.atan2(a.z-e.z,a.x-e.x);g=Math.cos(v)*.2,T=Math.sin(v)*.2}let S=o||c>1.2&&Math.abs(u)>.5&&Math.abs(e.vx)<.05&&e.grounded;return{x:g,z:T,jump:S&&!e.prev.jump&&(e.grounded||e.coyote>0||e.canDoubleJump&&e.vy<1.5),power:h||l&&!e.prev.power,alt:!1}}function Ob(i,e,t){let n={gx:i.goal.x,gz:0,wantJump:!1,wantPower:!1},s=u=>i.pads.find(d=>d.id===u),r=u=>i.walls.find(d=>d.id===u),o=e.role==="stitch",l=(u,d,c=.4)=>Math.hypot(e.x-u,e.z-d)<c,a=i.windTimer||0,h=()=>{let u=i.platforms.find(d=>d.active!==!1&&Math.abs(e.x-d.x)<d.w/2&&Math.abs(e.z-d.z)<d.d/2&&Math.abs(e.y-(d.y+d.h/2))<.2);return!!u&&e.grounded&&e.x>u.x+u.w/2-.45&&u.id!=="mazeFloor"&&u.id!=="beaconTop"};if(!s("pad1").done)return o?e.x<70?(n.gx=69.7,n.gz=0,l(69.7,0,.6)&&!e.tiny&&(n.wantPower=!0),e.tiny&&a>3.2&&(n.gx=84)):(n.gx=84,n.gz=0,e.x<82.5&&a<=.4&&(n.gx=Math.min(e.x,70.2)),n.wantJump=h()):(n.gx=68.5,n.gz=2.4,l(68.5,2.4,.8)&&t.tiny&&t.x>69.2&&t.x<70.4&&a<=.3&&(n.wantPower=!0)),n;if(e.x<88.5)return n.gx=e.x<70.8&&Math.abs(e.z)>.6?70:90,n.gz=0,n;if(!r("tt1").open){if(o){if(!e.tiny)return n.gx=e.x,n.gz=e.z,n.wantPower=!0,n;e.x<93.4?(n.gx=93.2,n.gz=-5,l(93.2,-5,.35)&&(n.gx=96.5)):(n.gx=96.5,n.gz=-4.5)}else n.gx=92,n.gz=0;return n}return r("tt2").open?e.x<102.8?(n.gx=e.x<101.2&&Math.abs(e.z-4)>.6?100.8:103.6,n.gz=4,n):(n.gx=i.goal.x,n.gz=0,n):(o?e.x<101.4?(n.gx=101.2,n.gz=-5,l(101.2,-5,.35)&&a>.8&&(n.gx=104)):(n.gx=104.5,n.gz=4):(n.gx=99.5,n.gz=-4.6,e.x<95&&(n.gz=0),l(99.5,-4.6,.9)&&Math.hypot(t.x-101.2,t.z+5)<1.2&&t.tiny&&a<=.3&&(n.wantPower=!0)),n)}function Bb(i,e,t){let n={gx:-6,gz:0,wantJump:!1,wantPower:!1,holdPower:!1},s=i.glide,r=e.role==="stitch"?e:t,o=e.role==="stitch"?t:e;if(e.grounded&&e.x<s.edge+.5)return e.role==="stitch"?(n.gx=s.edge+2,n.gz=0,e.x>s.edge-.7&&Math.abs(o.x-e.x)<2.6&&(n.wantJump=!0),e.x>s.edge-1.5&&Math.abs(o.x-e.x)>2.6&&(n.gx=e.x)):(n.gx=s.edge+2,n.gz=0,!r.grounded&&r.x>s.edge-.5&&e.x>s.edge-.8&&(n.wantJump=!0),r.grounded&&e.x>r.x-1.2&&(n.gx=r.x-1.4)),n;if(e.grounded)return n;let a=(i.clouds||[]).find(h=>!h.gone&&h.x-e.x>-1&&h.x-e.x<9&&Math.abs(h.y-e.y)<h.h/2+1.6);if(e.role==="stitch")n.holdPower=!0,n.gz=a?a.z+(a.z<=0?1:-1)*(a.d/2+1.3):0,n.gx=e.x+6;else{let h=(s.landX-r.x)/7.2*1.3+1.2;o.tow&&r.x<s.landX-2&&(r.y<h||a&&Math.abs(a.z-r.z)<a.d/2+.8)&&(n.wantPower=!0),n.gx=r.x-1.3,n.gz=r.z}return n}function kb(i,e,t){let n=Math.min(e.x,t.x),s=i.walls.find(u=>(u.kind==="rock"||u.kind==="cages")&&!u.open&&u.x>n-1),r=i.platforms.find(u=>u.kind==="bump"&&u.gap[1]>e.x-.3),o={gx:i.goal.x,gz:0,wantJump:!1,wantPower:!1};if(s&&(!r||s.x<r.gap[0]))return o.gx=s.x-(e.role==="stitch"?2.2:1.2),e.role==="stitch"&&Math.abs(e.x-o.gx)<1&&(o.wantPower=!0),o;if(!r)return o;let[l,a]=r.gap,h=r.w/2;return e.x<l?(o.gx=l-(e.role==="stitch"?2.2:3),e.role==="patch"&&r.timer<.6&&e.x>l-3.5&&t.x>l-3&&t.grounded&&(o.wantPower=!0),r.timer>.9&&(o.gx=r.x,e.grounded&&e.x>l-.45&&(o.wantJump=!0))):e.x<r.x+h+.2&&e.y>-.4?(o.gx=a+1.5,e.grounded&&e.x>r.x+h-.7&&(o.wantJump=!0)):(o.gx=a+1.5,!e.grounded&&e.vy<0&&e.y<.2&&(o.wantJump=!0)),o}function Cd(i,e,t){let n=l=>l.y+l.h/2,s=[...e,t].filter(l=>n(l)>i.y+.3).sort((l,a)=>n(l)-n(a))[0]||t,r=Math.abs(i.x-s.x)<s.w/2+1.9,o=i.grounded&&r||!i.grounded&&i.vy<0&&i.y<n(s)-.1&&r;return{gx:s.x,jump:o}}function Sa(i,e){var s,r;let t=e.role==="stitch"?"beam":"wave";for(let o of i.views||[])o.powers&&e.x>o.x0-.5&&(t=o.powers[e.role]||t);let n=i.boss;return n&&n.awake&&n.state!=="defeated"&&e.x>-12&&(t=((r=(s=n.phasePowers)==null?void 0:s[n.hp])==null?void 0:r[e.role])||t),t}function Hb(i,e){let t=(i.views||[]).find(n=>n.id==="side");return t&&e.x>t.x0-2.6?t:null}function Gb(i){let e=i.level.views||[],t="diorama",n=0;for(let s of e)i.players.every(r=>r.x>s.x0)&&(t=s.id,n=s.dir||0);if(t==="diorama"&&i.view!=="diorama"){let s=e.find(r=>r.id===i.view);s&&i.players.some(r=>r.x>s.x0-1)&&(t=i.view,n=i.viewDir)}t!==i.view&&(i.view=t,i.viewDir=n,i.viewAt=Math.round(i.time*100)/100)}function Vb(i,e){let t=i.level,n=t.glide;for(let s=(t.gusts||[]).length-1;s>=0;s--){let r=t.gusts[s];r.ttl-=e,r.x+=(r.vx||0)*e,r.z+=(r.vz||0)*e,r.ttl<=0&&t.gusts.splice(s,1)}if(n&&i.players.some(s=>s.x<n.landX-.3&&s.y<-3)){if(i.friend==="turtle"&&!i.friendUsed){let s=i.players.find(r=>r.role==="stitch");Ym(i,"catch",s.x,-1,s.z);for(let r of i.players)r.y=Math.max(r.y,-1),r.vy=13,r.stun=0,r.vx=Math.max(r.vx,6);ut(i,"The turtle!","Our turtle caught us! Up we go!","tide",null);return}n.fails++;for(let s of i.players){let r=t.spawn[s.role==="stitch"?0:1];s.x=r.x,s.y=r.y,s.z=r.z,s.vx=s.vy=s.vz=0,s.stun=0,s.stats.falls++}for(let s of t.clouds||[])s.gone=!1;t.gusts.length=0,ut(i,"Into the sea!","Hold on tight, Tide. Again!","lumen",null)}}function qm(i,e,t){let n=i.level,s=(n.walls||[]).find(r=>r.id==="cages");return!s||s.open||i.friend||Dd(s,t.x,t.z)>(t.role==="stitch"?3.2:2.6)?!1:(i.friend=e,i.friendUsed=!1,s.open=!0,t.stats.combos++,i.friendEvent={kind:"freed",who:e,x:s.x,y:1,z:e==="turtle"?-.6:.6,at:Math.round(i.time*100)/100},i.sparks.push({x:s.x,y:1,z:0,color:e==="turtle"?"#7be39a":"#ffd86b",ttl:.9}),ut(i,e==="turtle"?"Turtle freed!":"Gull freed!",e==="turtle"?"Go on, little one!":"Fly, gull! Fly!",t.role==="stitch"?"lumen":"tide",null),!0)}function Ym(i,e,t,n,s){i.friendUsed=!0,i.friendEvent={kind:e,who:i.friend,x:t,y:n,z:s,at:Math.round(i.time*100)/100},i.sparks.push({x:t,y:n,z:s,color:i.friend==="turtle"?"#7be39a":"#ffd86b",ttl:.9})}function Wb(i){let e=i.level;for(let t of e.pads||[])if(!t.done&&i.players.some(n=>n.grounded&&Math.hypot(n.x-t.x,n.z-t.z)<t.r&&Math.abs(n.y-t.y)<.6)){t.done=!0;for(let n of t.opens){let s=(e.walls||[]).find(o=>o.id===n);s&&(s.open=!0,s.kind==="turn"&&(s.turned=!0));let r=e.platforms.find(o=>o.id===n);r&&(r.active=!0)}i.sparks.push({x:t.x,y:t.y+.4,z:t.z,color:"#ffe875",ttl:.7}),ut(i,"Click!",t.id==="pad1"?"Door open, come on in!":"That turned it! Your way is open!","lumen",null)}if(i.friend==="gull"&&!i.friendUsed){let t=i.players.find(n=>n.role==="stitch");for(let n of e.walls||[])n.jam&&t.tiny&&Math.abs(t.x-n.x)<1.6&&t.z>n.hole[0]-.6&&t.z<n.hole[1]+.6&&(n.jam=!1,Ym(i,"peck",n.x,n.y+1,(n.hole[0]+n.hole[1])/2),ut(i,"The gull!","Our gull! It pecked the gears loose!","lumen",null))}for(let t of e.cps||[])t.x>e.checkpoint.x&&i.players.some(n=>n.grounded&&n.x>t.x&&Math.abs(n.y-t.y)<1.2)&&(e.checkpoint={...t});for(let t of i.players)t.tiny&&Sa(e,t)!=="shrink"&&(t.tiny=!1)}function Xb(i,e){let t=i.level,n=t.chase;if(!n||n.done)return;if(!n.active){t.goal.unlocked&&i.players.some(l=>l.x>n.trigger)&&(n.active=!0,n.waveX=n.startWave,ut(i,"Storm wave!","Wave! Run, Tide!","lumen",null));return}if(i.players.every(l=>l.x>n.endX)){n.done=!0,n.active=!1;return}if(n.waveX+=n.speed*e,!i.players.some(l=>l.x<n.waveX+.4||l.y<-3))return;let r=Math.min(...i.players.map(l=>l.x)),o=[...n.restarts].reverse().find(l=>r>l.x-.5)||n.restarts[0];n.waveX=o.wave,n.caught++;for(let l of i.players)l.x=o.x+(l.role==="stitch"?.6:-.6),l.y=.6,l.z=l.role==="stitch"?-.8:.8,l.vx=l.vy=l.vz=0,l.dashTimer=0,l.stats.falls++;for(let l of t.platforms)l.kind==="bump"&&(l.timer=0,l.active=!1);t.checkpoint={x:o.x,y:.6,z:0},i.sparks.push({x:o.x,y:1,z:0,color:"#9cf6ff",ttl:.8}),ut(i,"Wave got us!","Again! Stay together!","tide",null)}function qb(i){var t;let e=[];for(let n of i.level.platforms)n.active!==!1&&e.push({x:n.x,y:n.y,z:n.z,w:n.w,h:n.h,d:n.d});for(let n of i.nails)n.pinned&&((t=n.targetId)!=null&&t.startsWith("peg-"))&&e.push({x:n.x,y:n.y-.12,z:n.z,w:1.75,h:.24,d:1.45});return e}function Zm(i,e=1/60){var u,d;if(i.paused)return;e=kt(e,0,1/30),i.time+=e;let t=Jc[i.variant]||Jc.coastal;for(let c of[i.beams,i.waves,i.trails,i.pings,i.sparks])for(let f=c.length-1;f>=0;f--)c[f].ttl-=e,c[f].maxR&&(c[f].r=c[f].maxR*(1-Math.max(0,c[f].ttl)/.42)),c[f].ttl<=0&&c.splice(f,1);if(i.phase==="chapterClear"){i.phaseTime-=e,i.phaseTime<=0&&Pb(i,i.chapter+1);return}if(i.phase==="victory"){i.phaseTime+=e;return}let n=i.level;n.liftTimer>0&&(n.liftTimer=Math.max(0,n.liftTimer-e)),n.windTimer>0&&(n.windTimer=Math.max(0,n.windTimer-e));let s=i.players.find(c=>c.role==="stitch");for(let c of n.platforms)c.kind==="float"&&(c.active=n.liftTimer>0),c.kind==="bump"&&(c.timer=Math.max(0,c.timer-e),c.active=c.timer>0),c.kind==="cog"&&(c.active=(n.windTimer||0)>0),c.dark&&(c.active=!!c.lit||!!(s!=null&&s.lantern)&&Math.hypot(c.x-s.x,c.z-s.z)<(n.lanternRadius||4.2));let r=qb(i);for(let c of n.gears||[])c.angle+=c.speed*e;for(let c of n.latches)!c.pinned&&!c.locked&&(c.phase+=e*2.2);for(let c of n.seesaws)c.cooldown=Math.max(0,c.cooldown-e),c.tilt*=Math.exp(-6*e);let o=i.players[0],l=i.players[1];i.synergy=Math.hypot(o.x-l.x,o.z-l.z)<4.2&&Math.abs(o.y-l.y)<2.5;let a=6.6*t.speedMul*(i.synergy?1.12:1);for(let c of n.enemies||[])c.state==="patrol"?(c.x+=c.vx*e,c.x>=c.maxX&&(c.x=c.maxX,c.vx=-Math.abs(c.vx)),c.x<=c.minX&&(c.x=c.minX,c.vx=Math.abs(c.vx)),c.facing=c.vx>=0?0:Math.PI):c.state==="stunned"?(c.timer-=e,c.timer<=0&&(c.state="patrol")):c.state==="ko"&&(c.timer-=e,c.timer<=0&&(c.state="patrol",c.x=(c.minX+c.maxX)/2));for(let c of i.players){let f=i.players.find(M=>M!==c),p=c.bot?Fb(i,c):i.time-c.lastInput>.7?zi():c.input;if(c.stun=Math.max(0,(c.stun||0)-e),c.bubble=Math.max(0,(c.bubble||0)-e),c.stun>0&&(p=zi()),i.view==="chase"&&!c.bot){let M=Math.cos(i.viewDir||0),y=Math.sin(i.viewDir||0);p={...p,x:-p.z*M-p.x*y,z:-p.z*y+p.x*M}}let x=Hb(n,c);x&&(p={...p,z:0}),c.role==="stitch"&&((u=n.bells)!=null&&u.length)?(c.lanternHold=p.power&&c.grounded?c.lanternHold+e:p.power&&c.lantern?c.lanternHold:0,c.lantern=c.lanternHold>.3):(c.lantern=!1,c.lanternHold=0),c.powerCd=Math.max(0,c.powerCd-e),c.powerAnim=Math.max(0,c.powerAnim-e),c.dashCd=Math.max(0,(c.dashCd||0)-e),c.dashAnim=Math.max(0,(c.dashAnim||0)-e),c.coyote=c.grounded?.12:Math.max(0,c.coyote-e),c.jumpBuf=Math.max(0,c.jumpBuf-e),c.bot&&p.jump&&!c.prev.jump&&(c.jumpBuf=.14);let m=Math.hypot(p.x,p.z)>.15;if(m&&(c.facing=Math.atan2(p.z,p.x)),!c.lantern&&(p.dash&&!c.prev.dash||p.alt&&!c.prev.alt&&(m||!c.grounded))&&c.dashCd<=0&&(c.dashCd=.52,c.dashTimer=.17,c.dashAnim=.26,c.dashDx=Math.cos(c.facing),c.dashDz=Math.sin(c.facing),c.vy=Math.max(c.vy,1.5),i.fx.dash++,i.variant==="neon"&&i.synergy&&(c.vy=7.5,c.dashTimer=.22)),c.dashTimer>0)c.dashTimer-=e,c.vx=c.dashDx*15.8*t.speedMul,c.vz=c.dashDz*15.8*t.speedMul,i.trails.push({x:c.x,y:c.y+.45,z:c.z,color:c.color,ttl:.24});else{let M=1-Math.exp((c.grounded?-16:-4.5)*e),y=c.lantern?a*.45:c.tiny?a*.85:a;c.vx+=(p.x*y-c.vx)*M,c.vz+=(p.z*y-c.vz)*M}let T=n.boss;if(T&&T.awake&&T.suctionActive&&T.state==="sweep"&&c.dashTimer<=0){let M=T.x-c.x,y=T.z-c.z,w=Math.hypot(M,y);if(w>1.6&&w<11){let I=(1.4+(3-T.hp)*.55)*e;c.vx+=M/w*I*2.2,c.vz+=y/w*I*2.2}}if(c.lantern&&(c.jumpBuf=0),c.jumpBuf>0&&(c.coyote>0||c.canDoubleJump)){let M=c.coyote<=0;M&&(c.canDoubleJump=!1),c.vy=M?Math.max(c.vy,7):10.4,c.grounded=!1,c.coyote=0,c.jumpBuf=0}if(p.power&&!c.prev.power&&(c.role==="stitch"?Nb(i,c):Ub(i,c)),c.role==="stitch"){let M=p.alt&&!m&&c.grounded,y=c.recallHold;if(c.recallHold=M?c.recallHold+e:0,M&&y<.6&&c.recallHold>=.6&&i.nails.length){let w=I=>i.players.some(P=>P!==c&&P.grounded&&Math.abs(P.x-I.x)<1.2&&Math.abs(P.z-I.z)<1&&Math.abs(P.y-I.y)<.3);i.nails=i.nails.filter(w),ut(i,"Prisms recalled!","Light-Prisms recalled!","lumen","ch2_recall")}}p.alt&&!c.prev.alt&&!m&&c.grounded&&(c.role==="stitch"||(i.pings.push({x:c.x,y:c.y+1.3,z:c.z,color:c.color,ttl:1.8}),ut(i,`${c.name}: Over here!`,null,"tide","tide_ping"))),c.kite=Sa(n,c)==="kite"&&!!p.power&&!c.grounded&&!(c.stun>0),c.kite&&c.x<-11.5&&(c.vx=Math.max(c.vx,7.2));let S=i.players.find(M=>M.role==="stitch");c.tow=c.role==="patch"&&!!(S!=null&&S.kite)&&!c.grounded&&Math.hypot(S.x-c.x,S.y-c.y,S.z-c.z)<5.5,c.tow&&(c.vx=S.vx+(S.x-1.3-c.x)*4,c.vy=S.vy+(S.y-1.2-c.y)*4,c.vz=S.vz+(S.z-c.z)*4);let v=c.y;if(c.x+=c.vx*e,c.z=kt(c.z+c.vz*e,-5.2,5.2),c.dashTimer<=0&&!c.tow&&(c.vy-=24*t.gravMul*e),c.kite&&c.vy<-1.3&&(c.vy=-1.3),c.kite||c.tow)for(let M of n.gusts||[])Math.hypot(c.x-M.x,c.z-M.z)<M.r&&c.y>M.y-2.5&&c.y<M.y+6.5&&(c.vy=Math.max(c.vy,5));for(let M of n.clouds||[])!M.gone&&Math.abs(c.x-M.x)<M.w/2&&Math.abs(c.z-M.z)<M.d/2&&Math.abs(c.y+.5-M.y)<M.h/2&&!(c.stun>0)&&(c.stun=.5,c.vy=-4,i.sparks.push({x:c.x,y:c.y+.6,z:c.z,color:"#68e8ff",ttl:.5}));c.y+=c.vy*e,c.grounded=!1;for(let M of n.crates)!M.broken&&M.id==="saltTut"&&Math.abs(c.x-M.x)<1.1&&c.y<4.8&&c.x<M.x&&(c.x=M.x-1.1);for(let M of n.walls||[]){if(!Db(M,c,n)||c.y>M.y+M.h||c.y+1.2<M.y)continue;let y=M.w/2+.3-Math.abs(c.x-M.x),w=M.d/2+.3-Math.abs(c.z-M.z);y>0&&w>0&&(y<w?(c.x+=Math.sign(c.x-M.x||-1)*y,c.vx=0):(c.z+=Math.sign(c.z-M.z||1)*w,c.vz=0))}let R=n.boss;if(R&&R.state!=="defeated"&&c.y<R.coreY-.3&&!(c.tiny&&n.windTimer>0)){let M=c.x-R.x,y=c.z-R.z,w=Math.hypot(M,y);if(w<1.3){let I=w>.01?1.3/w:0;c.x=R.x+(w>.01?M*I:1.3),c.z=R.z+y*I}}if(x){let M=c.role==="stitch"?-.8:.8;c.z=c.x>((d=x.lane0)!=null?d:x.x0)?M:c.z+(M-c.z)*Math.min(1,e*9)}if(f&&Math.abs(c.y-f.y)<.9){let M=c.x-f.x,y=c.z-f.z,w=Math.hypot(M,y);if(w<.6){let I=(.6-w)/2,P=w>.01?M/w:c.role==="stitch"?-1:1,U=w>.01?y/w:0;c.x+=P*I,c.z+=U*I}}for(let M of r){let y=M.y+M.h/2;Math.abs(c.x-M.x)<=M.w/2+.28&&Math.abs(c.z-M.z)<=M.d/2+.28&&c.vy<=0&&v>=y-.35&&c.y<=y&&(c.y=y,c.vy=0,c.grounded=!0,c.canDoubleJump=!0)}for(let M of n.gears||[]){let y=M.y+.22;if(Math.hypot(c.x-M.x,c.z-M.z)<=M.r+.25&&c.vy<=0&&v>=y-.38&&c.y<=y){c.y=y,c.vy=0,c.grounded=!0,c.canDoubleJump=!0;let I=c.x-M.x,P=c.z-M.z,U=M.speed*e;c.x=M.x+I*Math.cos(U)-P*Math.sin(U),c.z=kt(M.z+I*Math.sin(U)+P*Math.cos(U),-5.2,5.2)}}!c.grounded&&c.vy<-1&&f&&Math.hypot(c.x-f.x,c.z-f.z)<.75&&c.y>f.y+.5&&c.y<f.y+1.35&&(c.vy=10.4*1.28*t.springMul,c.canDoubleJump=!0,i.fx.spring++,i.sparks.push({x:c.x,y:c.y,z:c.z,color:"#68ffcf",ttl:.4}));for(let M of n.motes||[]){let y=i.synergy?2.2:1.35;!M.taken&&Math.hypot(c.x-M.x,c.z-M.z)<y&&Math.abs(c.y+.5-M.y)<1.6&&(M.taken=!0,c.stats.combos++,i.variant==="neon"&&(c.dashCd=0),i.fx.mote++,i.sparks.push({x:M.x,y:M.y,z:M.z,color:"#ffe875",ttl:.45}))}for(let M of n.enemies||[]){if(M.state==="ko"||M.state==="hidden")continue;let y=Math.hypot(c.x-M.x,c.z-M.z);if(y<1.05&&Math.abs(c.y-M.y)<1.25){let w=c.vy<-1.2&&v>M.y+.55;if(c.dashTimer>0)M.state==="stunned"||i.variant==="crafted"?(M.state="ko",M.timer=9,c.stats.combos+=2,i.fx.ko++):(M.state="stunned",M.timer=5,c.stats.combos++),i.sparks.push({x:M.x,y:M.y+.6,z:M.z,color:c.color,ttl:.55});else if(w)c.vy=10.4*1.18*t.springMul,c.canDoubleJump=!0,M.state==="stunned"||i.variant==="crafted"?(M.state="ko",M.timer=9,c.stats.combos+=2,i.fx.ko++):(M.state="stunned",M.timer=5,c.stats.combos++),i.fx.spring++,i.sparks.push({x:M.x,y:M.y+.6,z:M.z,color:"#68ffcf",ttl:.5});else if(M.state==="patrol"){let I=y>.05?(c.x-M.x)/y:-1,P=y>.05?(c.z-M.z)/y:0;c.vx=I*5.8,c.vz=P*5.8,c.vy=5.2,c.grounded=!1}}}for(let M of n.springs)Math.hypot(c.x-M.x,c.z-M.z)<M.r&&Math.abs(c.y-M.y)<.85&&c.vy<=1&&(c.vy=(M.power||14.8)*t.springMul,c.grounded=!1,c.canDoubleJump=!1,i.fx.spring++,i.sparks.push({x:M.x,y:M.y+.3,z:M.z,color:"#68f0ff",ttl:.45}));for(let M of n.switches)if(!M.triggered&&Math.hypot(c.x-M.x,c.z-M.z)<M.r&&Math.abs(c.y-M.y)<1.2){M.triggered=!0;let y=n.platforms.find(w=>w.id===M.opens);y&&(y.active=!0),ut(i,"Walkway lowered!","Tower bell rung! The walkway is down \u2014 let's unlock the Solar Sea-Gate together!","lumen","ch1_walkway")}let b=(n.noCheckpoint||[]).some(([M,y])=>c.x>M&&c.x<y)||f&&f.x<c.x-8;c.grounded&&c.y<1.5&&c.x>n.checkpoint.x+6&&!b&&(n.checkpoint={x:c.x,y:c.y+.5,z:kt(c.z,-1.8,1.8)}),c.y<-5.5&&(c.stats.falls++,c.x=n.checkpoint.x,c.y=n.checkpoint.y+1,c.z=kt((n.checkpoint.z||0)+(c.role==="stitch"?-.9:.9),-2.4,2.4),c.vx=c.vy=c.vz=0),c.prev={...p}}Xb(i,e),Gb(i),Wb(i),Vb(i,e);let h=n.boss;if(h&&!h.awake&&i.players.every(c=>c.x>-11&&c.grounded)&&(h.awake=!0,h.strikeTimer=2.5,ut(i,"Tempest-9!","We made it! Now for the storm machine!","lumen",null)),h&&h.awake&&h.state==="sweep"){let c=i.players.find(f=>f.role==="stitch");h.hp===2&&c.tiny&&n.windTimer>0&&Math.hypot(c.x-h.x,c.z-h.z)<1&&c.y<1?(c.tiny=!1,c.vz=6,c.vy=7,Pd(i)):h.hp===1&&Math.hypot(c.x-h.x,c.y+.5-h.coreY,c.z-h.z)<1.7&&Pd(i)}if(h&&h.awake&&h.state!=="defeated"){if(h.state==="sweep"){if(h.angle=Math.sin(i.time*(1.2+(3-h.hp)*.45))*.9,h.suctionActive=!0,h.strikeTimer-=e,h.strikeTimer<=0&&!h.big){h.strikeTimer=Math.max(1.8,3.4-(3-h.hp)*.65),h.strikeCount=(h.strikeCount||0)+1;let c=Math.floor(i.time)%2,f=i.players[c];h.strikeCount%3===0?(h.big={target:c,x:f.x,z:f.z,r:2.4,ttl:2.4},ut(i,`Big strike on ${f.role==="stitch"?"Lumen":"Tide"}!`,f.role==="stitch"?"Lumen, it's charging at you! Tide \u2014 bubble or beam, quick!":"It's aiming at Tide! Lumen, blind it \u2014 or Tide, bubble up!","boss",null)):h.hazards.push({x:kt(f.x,-8,8),z:kt(f.z,-1,4.5),r:1.5,ttl:1.35,struck:!1})}}else h.stateTimer-=e,h.stateTimer<=0&&(h.state="sweep",h.suctionActive=!0,i.nails=i.nails.filter(c=>c.targetId!=="boss-latch"));if(h.big){let c=h.big,f=i.players[c.target];c.ttl-=e,c.ttl>.8&&(c.x=f.x,c.z=f.z),c.ttl<=0&&(h.big=null,f.bubble>0?(i.sparks.push({x:f.x,y:f.y+.8,z:f.z,color:"#5ce8ff",ttl:.6}),ut(i,"Blocked!","The bubble held!","tide",null)):Math.hypot(f.x-c.x,f.z-c.z)<c.r&&f.y<1.6&&(f.stun=1.6,f.vy=7.5,f.vz=5.5,h.hp<h.maxHp&&h.state==="sweep"&&h.hp++,i.sparks.push({x:c.x,y:.4,z:c.z,color:"#ff466e",ttl:.7}),ut(i,"Direct hit!","HA! The storm feeds on your mistakes!","boss",null)))}for(let c=h.hazards.length-1;c>=0;c--){let f=h.hazards[c];if(f.ttl-=e,f.ttl<=.25&&!f.struck){f.struck=!0,i.sparks.push({x:f.x,y:.4,z:f.z,color:"#68e8ff",ttl:.4});for(let p of i.players)Math.hypot(p.x-f.x,p.z-f.z)<f.r&&p.y<1.2&&(p.vy=6.5,p.vz=4.5)}f.ttl<=0&&h.hazards.splice(c,1)}}i.chapter<3&&n.goal.unlocked&&i.players.every(f=>Math.hypot(f.x-n.goal.x,f.z-n.goal.z)<n.goal.r+1.5)&&(i.phase="chapterClear",i.phaseTime=2.6,ut(i,`Chapter ${i.chapter} Complete!`,i.chapter===1?"Star-Shard secured! Higher up the lighthouse we go!":"Two shards down \u2014 only Tempest-9 left at the Storm Crown!","lumen",i.chapter===1?"ch1_clear":"ch2_clear"))}function $c(i){return{kind:"coop",variant:i.variant||"coastal",synergy:!!i.synergy,phase:i.phase,paused:!!i.paused,time:i.time,chapter:i.chapter,chapterTitle:i.chapterTitle,story:i.story,speaker:i.speaker,voiceId:i.voiceId,event:i.event,call:i.call,objective:Lb(i),view:i.view||"diorama",viewAt:i.viewAt||0,viewDir:i.viewDir||0,friend:i.friend||null,friendUsed:!!i.friendUsed,friendEvent:i.friendEvent?{...i.friendEvent}:null,chase:i.level.chase?{active:i.level.chase.active,done:i.level.chase.done,waveX:i.level.chase.waveX,caught:i.level.chase.caught}:null,players:i.players.map(e=>({id:e.id,name:e.name,role:e.role,color:e.color,bot:e.bot,x:e.x,y:e.y,z:e.z,vx:e.vx,vy:e.vy,vz:e.vz,facing:e.facing,grounded:e.grounded,powerAnim:e.powerAnim,dashAnim:e.dashAnim||0,stats:{...e.stats},stun:e.stun||0,bubble:e.bubble||0,lantern:!!e.lantern,tiny:!!e.tiny,power:Sa(i.level,e),kite:!!e.kite,tow:!!e.tow})),level:{platforms:i.level.platforms.map(e=>({...e})),crystals:(i.level.crystals||[]).map(e=>({...e})),plates:i.level.plates.map(e=>({...e})),seesaws:i.level.seesaws.map(e=>({...e})),switches:i.level.switches.map(e=>({...e})),latches:i.level.latches.map(e=>({...e})),springs:i.level.springs.map(e=>({...e})),crates:i.level.crates.map(e=>({...e})),gears:(i.level.gears||[]).map(e=>({...e})),motes:(i.level.motes||[]).map(e=>({...e})),enemies:(i.level.enemies||[]).map(e=>({...e})),pegSockets:(i.level.pegSockets||[]).map(e=>({...e})),pegWall:i.level.pegWall?{...i.level.pegWall}:null,goal:{...i.level.goal},walls:(i.level.walls||[]).map(e=>({...e})),pumps:(i.level.pumps||[]).map(e=>({...e})),pool:i.level.pool?{...i.level.pool}:null,liftTimer:i.level.liftTimer||0,liftTime:i.level.liftTime||0,mirrorRig:i.level.mirrorRig?{...i.level.mirrorRig,mirrors:i.level.mirrorRig.mirrors.map(e=>({...e})),lock:{...i.level.mirrorRig.lock},storm:{...i.level.mirrorRig.storm}}:null,bells:(i.level.bells||[]).map(e=>({...e,lights:[...e.lights]})),lanternRadius:i.level.lanternRadius||0,keys:(i.level.keys||[]).map(e=>({...e})),pads:(i.level.pads||[]).map(e=>({...e,opens:[...e.opens]})),windTimer:i.level.windTimer||0,windTime:i.level.windTime||0,views:(i.level.views||[]).map(e=>({id:e.id,x0:e.x0,dir:e.dir||0})),clouds:(i.level.clouds||[]).map(e=>({...e})),cages:(i.level.cages||[]).map(e=>({...e})),gusts:(i.level.gusts||[]).map(e=>({...e})),boss:i.level.boss?{...i.level.boss,big:i.level.boss.big?{...i.level.boss.big}:null,hazards:i.level.boss.hazards.map(e=>({...e}))}:null},nails:i.nails.map(e=>({...e})),beams:i.beams.map(e=>({...e})),waves:i.waves.map(e=>({...e})),trails:(i.trails||[]).map(e=>({...e})),pings:i.pings.map(e=>({...e})),sparks:i.sparks.map(e=>({...e})),fx:{...i.fx}}}(function(i){if(i.document&&i.document.head){var e=i.document.createElement("style");e.textContent='[data-game-input],[data-game-input] *{-webkit-user-select:none!important;user-select:none!important;-webkit-touch-callout:none!important;-webkit-user-drag:none}[data-game-input] input,[data-game-input] textarea,[data-game-input] select,[data-game-input] [contenteditable="true"]{-webkit-user-select:text!important;user-select:text!important;-webkit-touch-callout:default!important}',i.document.head.appendChild(e)}function t(l,a){if(!l)return function(){};l.setAttribute("data-game-input","true");var h=l.ownerDocument||i.document,u=!1;function d(x){var m=x&&x.nodeType===3?x.parentElement:x;return!!(m&&m.closest&&m.closest('input,textarea,select,[contenteditable]:not([contenteditable="false"])'))}function c(){if(!u){var x=h.defaultView&&h.defaultView.getSelection?h.defaultView.getSelection():null;if(!(!x||x.isCollapsed||d(x.anchorNode)||d(x.focusNode))&&!(!l.contains(x.anchorNode)&&!l.contains(x.focusNode))){u=!0;try{x.removeAllRanges(),a()}finally{u=!1}}}}function f(x){d(x.target)||x.preventDefault()}for(var p=0;p<3;p++)l.addEventListener(["selectstart","dragstart","contextmenu"][p],f,!0);return l.addEventListener("pointerdown",c,!0),h.addEventListener("selectionchange",c),function(){for(var x=0;x<3;x++)l.removeEventListener(["selectstart","dragstart","contextmenu"][x],f,!0);l.removeEventListener("pointerdown",c,!0),h.removeEventListener("selectionchange",c),l.removeAttribute("data-game-input")}}function n(l){var a=Math.min(1,Math.abs(l));return a<=.06?0:Math.sign(l)*Math.pow((a-.06)/.94,1.2)}function s(l,a,h,u){var d=l-h.x,c=a-h.y,f=Math.hypot(d,c);if(f>u){var p=1-u/f;h.x+=d*p,h.y+=c*p,d*=u/f,c*=u/f,f=u}var x=n(f/u),m=f?x/f:0;return{dx:d,dy:c,x:d*m,y:c*m}}function r(l,a,h){var u=null,d=1/0;return l.forEach(function(c){if(!(c.disabled||c.hidden)){var f=c.getBoundingClientRect();if(!(!f.width||!f.height)){var p=Math.pow((a-f.left-f.width/2)/f.width,2)+Math.pow((h-f.top-f.height/2)/f.height,2);p<d&&(d=p,u=c)}}}),u}function o(l,a){if(!l)return function(){};var h=function(u){if(!(u.button!=null&&u.button!==0)&&!a.some(function(f){return f===u.target||f.contains(u.target)})){var d=r(a,u.clientX,u.clientY);if(d){u.preventDefault(),u.stopPropagation();var c;try{c=new PointerEvent("pointerdown",{bubbles:!0,cancelable:!0,pointerId:u.pointerId,pointerType:u.pointerType,isPrimary:u.isPrimary,clientX:u.clientX,clientY:u.clientY,button:u.button,buttons:u.buttons})}catch(f){c=new Event("pointerdown",{bubbles:!0,cancelable:!0}),["pointerId","pointerType","isPrimary","clientX","clientY","button","buttons"].forEach(function(p){Object.defineProperty(c,p,{value:u[p]})})}d.dispatchEvent(c)}}};return l.addEventListener("pointerdown",h),function(){l.removeEventListener("pointerdown",h)}}i.CPThumb={curve:n,sample:s,closest:r,fillActionGaps:o,protect:t}})(globalThis);function Km(i,{pauseButton:e=!1,onSwap:t=null,onVariant:n=null}={}){let s=re=>document.getElementById(re),r={x:0,z:0},o=new Set,l=new Set,a=[],h=[],u=!0,d="stitch",c=!1,f="coastal",p={" ":"jump",j:"power",k:"alt",shift:"dash"},x=(re,D,z,se)=>{re.addEventListener(D,z,se),h.push(()=>re.removeEventListener(D,z,se))};function m(){let re=Number(l.has("d")||l.has("arrowright"))-Number(l.has("a")||l.has("arrowleft")),D=Number(l.has("s")||l.has("arrowdown"))-Number(l.has("w")||l.has("arrowup"));!re&&!D&&(re=r.x,D=r.z);let z={t:"coop:input",x:u?re:0,z:u?D:0,jump:!1,power:!1,alt:!1,dash:!1};if(u){for(let se of["jump","power","alt"])z[se]=o.has(se);for(let[se,G]of Object.entries(p))l.has(se)&&(z[G]=!0)}return z}let g=(re=!1)=>{c||i(re?{...m(),reset:!0}:m())},T=0;function S(re,D,z,se){let G=null,ce=!1;function ae(){if(G===null)return!1;let Se=G;G=null,ce=!1,se();try{re.releasePointerCapture(Se)}catch(Y){}return!0}x(re,"pointerdown",Se=>{if(!(G!==null||!u||re.disabled)){Se.preventDefault(),G=Se.pointerId;try{re.setPointerCapture(G),ce=!0}catch(Y){}D(Se),T=performance.now(),g()}}),x(re,"pointermove",Se=>{if(Se.pointerId===G){if(Se.pointerType==="mouse"&&Se.buttons===0){ae()&&g();return}if(z){Se.preventDefault(),z(Se);let Y=performance.now();Y-T>=33&&(T=Y,g())}}});let we=Se=>{Se.pointerId===G&&ae()&&g()};for(let Se of["pointerup","pointercancel"])x(window,Se,we,!0);x(re,"lostpointercapture",we),a.push({release:ae,check(){G!==null&&ce&&re.hasPointerCapture&&!re.hasPointerCapture(G)&&ae()&&g()}})}let v=s("move"),R=v.querySelector(".stick-base"),b=v.querySelector(".stick-knob"),M={x:0,y:0},y=48;S(v,re=>{let D=v.getBoundingClientRect();M.x=re.clientX,M.y=re.clientY,y=Math.min(64,Math.max(44,D.width*.24)),r.x=r.z=0,R.style.left=M.x-D.left+"px",R.style.top=M.y-D.top+"px"},re=>{let D=globalThis.CPThumb.sample(re.clientX,re.clientY,M,y),z=v.getBoundingClientRect();r.x=D.x,r.z=D.y,R.style.left=M.x-z.left+"px",R.style.top=M.y-z.top+"px",b.style.transform=`translate(${D.dx}px,${D.dy}px)`},()=>{r.x=r.z=0,b.style.transform="",R.style.left="50%",R.style.top="50%"});for(let re of document.querySelectorAll("[data-action]")){let D=re.dataset.action;S(re,()=>{var z;o.add(D),re.classList.add("held");try{(z=navigator.vibrate)==null||z.call(navigator,8)}catch(se){}},null,()=>{o.delete(D),re.classList.remove("held")})}let I=globalThis.CPThumb.fillActionGaps(s("controls").querySelector(".actions"),[...document.querySelectorAll("[data-action]")]),P=()=>{a.forEach(re=>re.release()),o.clear(),r.x=r.z=0},U=(re=!0)=>{P(),l.clear();for(let D of document.querySelectorAll("[data-action]"))D.classList.remove("held");g(re)},q=globalThis.CPThumb.protect(s("controls"),()=>U(!0));for(let re of["blur","pagehide","resize","orientationchange"])x(window,re,()=>U(!0));for(let re of["touchend","touchcancel"])x(window,re,D=>{var z;(z=D.touches)!=null&&z.length||(P(),g(!1))},!0);x(document,"visibilitychange",()=>{document.hidden&&U(!0)});let ne=["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"," ","j","k","shift","v","tab","r"];function H(re,D){if(D&&re.repeat)return;let z=re.key.toLowerCase();if(!(!u||!ne.includes(z))){if(re.preventDefault(),z==="tab"){D&&t&&t();return}if(z==="v"){D&&n&&n();return}if(z==="r"){D&&U(!0);return}D?l.add(z):l.delete(z),g()}}x(window,"keydown",re=>H(re,!0)),x(window,"keyup",re=>H(re,!1));let j=setInterval(()=>{u&&!document.hidden&&(a.forEach(re=>re.check()),g())},100),J=s("controls").querySelector(".control-head"),le=document.createElement("button");le.type="button",le.textContent="Style: Coastal",le.hidden=!0;let ye=["coastal","neon","crafted"];le.onclick=()=>{let re=ye[(ye.indexOf(f)+1)%ye.length];i({t:"coop:variant",variant:re})},J.appendChild(le);let Me=document.createElement("button");Me.textContent="End",Me.hidden=!0,Me.onclick=()=>{U(!0),i({t:"coop:quit"})},J.appendChild(Me);let ve=e?document.createElement("button"):null;return ve&&(ve.type="button",ve.textContent="Pause",ve.onclick=()=>{U(!0),i({t:"game:pause",paused:!0})},J.appendChild(ve)),{reset:U,update(re,D){let z=re.players.find(ae=>ae.id===(D==null?void 0:D.id)),se=!!z&&!z.bot&&!re.paused;u&&!se&&U(!0),u=se,d=(z==null?void 0:z.role)||"stitch",f=re.variant||"coastal";let G={coastal:"Coastal",neon:"Neon",crafted:"Crafted"};le.textContent=`Style: ${G[f]||"Coastal"}`,le.hidden=!(D!=null&&D.isHost),Me.hidden=!(D!=null&&D.isHost),ve&&(ve.disabled=!u),s("controls").classList.toggle("spectator",!u);let ce=d==="stitch";s("identity").textContent=z?ce?`${z.name} \xB7 LUMEN (SUN-BEAM)`:`${z.name} \xB7 TIDE (TIDAL BELL)`:"SPECTATING \xB7 2 PLAYERS MAX",s("roleHint").textContent=ce?"BEAM CRYSTALS/ENEMIES \xB7 MOVE+DASH":"WAVE ICE/ENEMIES \xB7 MOVE+DASH",s("power").textContent=ce?"BEAM":"WAVE",s("power").classList.toggle("patch",!ce),s("alt").textContent=ce?"DASH / RECALL":"DASH / PING"},stop(){c||(U(!0),c=!0,q(),I(),clearInterval(j),h.forEach(re=>re()),le.remove(),Me.remove(),ve==null||ve.remove())}}}function Jm({voiceUrl:i=null}={}){let e=null,t=null,n=null,s=null,r=null,o=null,l=null,a=null,h=null,u=null,d=null,c=null,f=!1,p=null,x="explore",m=0,g=new Map,T=new Map,S=null,v=0,R=0,b=null,M=null,y=new Map,w=.3,I=3,P=8,U=(Y,me)=>/_(intro|clear|victory)$/.test(Y||"")?3:me==="boss"?2:1;function q(Y,me,W){var $;if(!e||!me)return;let B=e.currentTime,Q=U(Y,W);if(!(B-(($=y.get(Y))!=null?$:-99)<P)){if(B>=v||Q>R){H(Y,me,W,Q);return}(!b||Q>=b.prio)&&(b={id:Y,buf:me,speaker:W,prio:Q,at:B}),M&&clearTimeout(M),M=setTimeout(ne,Math.max(50,(v+w-B)*1e3))}}function ne(){M=null;let Y=b;b=null,!(!Y||!e||e.currentTime-Y.at>I)&&q(Y.id,Y.buf,Y.speaker)}function H(Y,me,W,B){y.set(Y,e.currentTime),R=B,v=e.currentTime+me.duration,b&&b.prio<=B&&(b=null),we(me,W)}let j=null,J=[293.66,369.99,440,587.33,554.37,440,369.99,440,329.63,440,523.25,659.25,587.33,493.88,440,369.99],le=[[146.83,220,293.66,369.99],[110,164.81,220,277.18],[123.47,185,246.94,293.66],[98,146.83,196,246.94]],ye=[220,261.63,293.66,329.63,311.13,293.66,261.63,196],Me=[110,110,130.81,146.83,110,98,110,82.41];function ve(Y,me=1.65,W=2.6){let B=Y.sampleRate,Q=Math.floor(B*me),$=Y.createBuffer(2,Q,B);for(let he=0;he<2;he++){let ge=$.getChannelData(he);for(let xe=0;xe<Q;xe++){let Fe=Math.pow(1-xe/Q,W);ge[xe]=(Math.random()*2-1)*Fe}}return $}function re(){if(!e||!h||u)return;let Y=e.createBufferSource();Y.buffer=h,Y.loop=!0;let me=e.createBiquadFilter();me.type="lowpass",me.frequency.value=340,me.Q.value=.8;let W=e.createOscillator();W.type="sine",W.frequency.value=.14;let B=e.createGain();B.gain.value=170,W.connect(B).connect(me.frequency),Y.connect(me).connect(l),Y.start(),W.start(),u=Y,d=me,c=W}function D(){if(!e){let Y=window.AudioContext||window.webkitAudioContext;if(!Y)return!1;e=new Y,n=e.createDynamicsCompressor(),n.threshold.value=-14,n.knee.value=18,n.ratio.value=4,n.attack.value=.006,n.release.value=.18,t=e.createGain(),t.gain.value=.82,n.connect(t).connect(e.destination),s=e.createGain(),s.gain.value=.52,s.connect(n),r=e.createGain(),r.gain.value=.78,r.connect(n),o=e.createGain(),o.gain.value=1.15,o.connect(n),l=e.createGain(),l.gain.value=.065,l.connect(n);let me=e.createConvolver();me.buffer=ve(e,1.55,2.5),a=e.createGain(),a.gain.value=.24,a.connect(me).connect(n);let W=Math.floor(e.sampleRate*3);h=e.createBuffer(1,W,e.sampleRate);let B=h.getChannelData(0),Q=0,$=0,he=0;for(let ge=0;ge<W;ge++){let xe=Math.random()*2-1;Q=.997*Q+xe*.029,$=.985*$+xe*.032,he=.95*he+xe*.048,B[ge]=Math.max(-1,Math.min(1,(Q+$+he+xe*.18)*1.4))}re()}return e.state==="suspended"&&e.resume().catch(()=>{}),!0}function z(Y,me,{type:W="triangle",vol:B=.15,endFreq:Q=null,delay:$=0,bus:he=r,reverb:ge=0,cutoff:xe=0,attack:Fe=.014}={}){if(!f||!e||e.state!=="running")return;let Ve=e.currentTime+$,Be=e.createOscillator(),E=e.createGain();Be.type=W,Be.frequency.setValueAtTime(Y,Ve),Q&&Be.frequency.exponentialRampToValueAtTime(Math.max(30,Q),Ve+me),E.gain.setValueAtTime(1e-4,Ve),E.gain.linearRampToValueAtTime(B,Ve+Fe),E.gain.exponentialRampToValueAtTime(1e-4,Ve+me);let X=Be;if(xe>0){let ee=e.createBiquadFilter();ee.type="lowpass",ee.frequency.setValueAtTime(xe,Ve),X.connect(ee),X=ee}if(X.connect(E),E.connect(he||r),ge>0&&a){let ee=e.createGain();ee.gain.value=ge,E.connect(ee).connect(a)}Be.start(Ve),Be.stop(Ve+me+.03)}function se(Y=.14,me=.12,W=1200,B=0,Q=r,$=1){if(!f||!e||!h||e.state!=="running")return;let he=e.currentTime+B,ge=e.createBufferSource();ge.buffer=h;let xe=e.createBiquadFilter();xe.type="bandpass",xe.frequency.value=W,xe.Q.value=$;let Fe=e.createGain();Fe.gain.setValueAtTime(me,he),Fe.gain.exponentialRampToValueAtTime(1e-4,he+Y),ge.connect(xe).connect(Fe).connect(Q||r),ge.start(he,Math.random()*1.5,Y+.02)}function G(Y){if(!e||!s)return;let me=e.currentTime;s.gain.cancelScheduledValues(me),s.gain.setValueAtTime(s.gain.value,me),s.gain.linearRampToValueAtTime(.22,me+.08),j&&clearTimeout(j),j=setTimeout(()=>{if(!e||!s)return;let W=e.currentTime;s.gain.cancelScheduledValues(W),s.gain.setValueAtTime(s.gain.value,W),s.gain.linearRampToValueAtTime(.52,W+.45)},Math.max(200,Math.round(Y*1e3)))}async function ce(Y){if(!i||!Y||!e)return null;if(g.has(Y))return g.get(Y);if(T.has(Y))return T.get(Y);let me=fetch(i(Y)).then(W=>W.ok?W.arrayBuffer():null).then(W=>W&&e?e.decodeAudioData(W.slice(0)):null).then(W=>(T.delete(Y),W&&g.set(Y,W),W)).catch(()=>(T.delete(Y),null));return T.set(Y,me),me}function ae(Y=[]){if(!(!i||!e))for(let me of Y)ce(me)}function we(Y,me){if(!f||!e||e.state!=="running"||!Y)return;let W=e.currentTime;if(S){try{S.gain.gain.cancelScheduledValues(W),S.gain.gain.setValueAtTime(S.gain.gain.value,W),S.gain.gain.linearRampToValueAtTime(1e-4,W+.04),S.src.stop(W+.05)}catch($){}S=null}let B=e.createBufferSource();B.buffer=Y;let Q=e.createGain();if(Q.gain.setValueAtTime(.001,W),Q.gain.linearRampToValueAtTime(1,W+.025),me==="boss"){let $=e.createBiquadFilter();$.type="lowshelf",$.frequency.value=180,$.gain.value=6.5;let he=e.createDelay(.4);he.delayTime.value=.095;let ge=e.createGain();if(ge.gain.value=.32,B.connect($).connect(Q),Q.connect(o),Q.connect(he).connect(ge).connect(o),a){let xe=e.createGain();xe.gain.value=.55,Q.connect(xe).connect(a)}}else{let $=e.createBiquadFilter();if($.type="peaking",$.frequency.value=2800,$.gain.value=2.5,$.Q.value=1,B.connect($).connect(Q),Q.connect(o),a){let he=e.createGain();he.gain.value=.14,Q.connect(he).connect(a)}}S={src:B,gain:Q},B.onended=()=>{(S==null?void 0:S.src)===B&&(S=null)},G(Y.duration),B.start(W)}function Se(){if(p&&(clearInterval(p),p=null),!f||document.hidden)return;p=setInterval(()=>{if(!(!f||!e||e.state!=="running"||document.hidden||x==="victory")){if(d&&d.frequency.setTargetAtTime(x==="boss"?620:320,e.currentTime,.5),l&&l.gain.setTargetAtTime(x==="boss"?.11:.065,e.currentTime,.5),x==="boss"){let me=ye[m%ye.length];if(z(me,.17,{type:"sawtooth",vol:.065,endFreq:me*.99,bus:s,cutoff:1450,reverb:.3}),m%2===0){let W=Me[(m>>1)%Me.length];z(W,.34,{type:"sawtooth",vol:.1,bus:s,cutoff:420}),z(W*.5,.32,{type:"sine",vol:.12,bus:s}),z(95,.11,{type:"sine",vol:.14,endFreq:38,bus:s})}m%4===2&&se(.08,.07,1900,0,s,1.4)}else{let me=J[m%J.length];if(z(me,.38,{type:"triangle",vol:.085,bus:s,cutoff:2600,reverb:.45,attack:.008}),z(me*2,.22,{type:"sine",vol:.025,bus:s,reverb:.5,attack:.006}),m%8===0){let W=le[(m>>3)%le.length];for(let B of W)z(B,2.25,{type:"sawtooth",vol:.024,bus:s,cutoff:760,reverb:.4,attack:.28});z(W[0]*.5,1.1,{type:"sine",vol:.11,bus:s,attack:.04})}m%4===2&&se(.055,.022,3800,0,s,1.8)}m++}},x==="boss"?190:285)}return document.addEventListener("visibilitychange",()=>{document.hidden?(p&&(clearInterval(p),p=null),e&&e.state==="running"&&e.suspend().catch(()=>{})):f&&(e&&e.state==="suspended"&&e.resume().catch(()=>{}),Se())}),{unlock(){return D()?(f=!0,t&&t.gain.setTargetAtTime(.82,e.currentTime,.05),ae(["ch1_intro","ch1_bridge","ch1_salt","ch1_launch"]),Se(),!0):!1},setEnabled(Y){f=!!Y,f?D()&&(t&&t.gain.setTargetAtTime(.82,e.currentTime,.05),Se()):(p&&(clearInterval(p),p=null),t&&e&&t.gain.setTargetAtTime(1e-4,e.currentTime,.05))},isEnabled(){return f},setMode(Y){x!==Y&&(x=Y,Y==="boss"&&ae(["ch3_intro","ch3_blind","ch3_hit1","ch3_hit2","ch3_victory"]),f&&Se())},preloadChapter(Y){Y===1?ae(["ch1_intro","ch1_bridge","ch1_salt","ch1_launch","ch1_walkway","ch1_lock_charged","ch1_gate_open"]):Y===2?ae(["ch2_intro","ch2_prism","ch2_ice","ch2_clear"]):Y===3&&ae(["ch3_intro","ch3_blind","ch3_hit1","ch3_hit2","ch3_victory"])},speak(Y,me="lumen"){if(!(!f||!e)){if(Y&&i){let W=g.get(Y);if(W){q(Y,W,me);return}ce(Y).then(B=>{B&&q(Y,B,me)});return}e.currentTime>=v&&this.voice(me)}},voice(Y){!f||!e||(Y==="lumen"?(z(680,.07,{type:"sine",vol:.09,endFreq:920,reverb:.25}),z(880,.09,{type:"triangle",vol:.07,endFreq:1080,delay:.06,reverb:.25})):Y==="tide"?(z(340,.08,{type:"triangle",vol:.1,endFreq:440,reverb:.25}),z(420,.11,{type:"sine",vol:.09,endFreq:370,delay:.07,reverb:.25})):Y==="boss"&&(z(110,.22,{type:"sawtooth",vol:.13,endFreq:75,cutoff:450,reverb:.45}),se(.18,.08,420,.02)))},play(Y){if(!(!f||!e))if(Y==="jump")z(280,.13,{type:"sine",vol:.14,endFreq:590,reverb:.15}),se(.07,.04,1800);else if(Y==="land")z(125,.08,{type:"sine",vol:.11,endFreq:52}),se(.05,.045,520);else if(Y==="beam")z(660,.18,{type:"triangle",vol:.15,endFreq:1320,reverb:.45}),z(990,.22,{type:"sine",vol:.11,endFreq:1760,delay:.02,reverb:.5}),se(.1,.045,3200);else if(Y==="recall")z(980,.18,{type:"sine",vol:.12,endFreq:420,reverb:.35}),z(660,.16,{type:"triangle",vol:.08,endFreq:330,delay:.04,reverb:.35});else if(Y==="wave")z(246.94,.48,{type:"sine",vol:.18,endFreq:244,reverb:.55,attack:.005}),z(592.6,.32,{type:"triangle",vol:.09,reverb:.5,attack:.005}),z(960,.2,{type:"sine",vol:.05,reverb:.5,attack:.005}),z(110,.22,{type:"sine",vol:.16,endFreq:52}),se(.22,.09,1100,.02);else if(Y==="ping")z(880,.12,{type:"sine",vol:.12,reverb:.35}),z(1174.66,.18,{type:"sine",vol:.11,delay:.09,reverb:.4});else if(Y==="spring")z(210,.24,{type:"sine",vol:.17,endFreq:860,reverb:.3}),z(420,.2,{type:"triangle",vol:.1,endFreq:1120,delay:.04,reverb:.35}),se(.18,.08,1500);else if(Y==="switch")z(440,.14,{type:"triangle",vol:.15,reverb:.35}),z(659.25,.18,{type:"triangle",vol:.15,delay:.08,reverb:.4}),z(880,.26,{type:"sine",vol:.14,delay:.16,reverb:.45});else if(Y==="shatter")se(.26,.16,3200,0,r,.7),[1568,1318.5,1046.5,880].forEach((me,W)=>z(me,.16,{type:"triangle",vol:.11,delay:W*.032,reverb:.45}));else if(Y==="blind")z(523.25,.2,{type:"sawtooth",vol:.13,endFreq:1046.5,cutoff:2400,reverb:.4}),z(783.99,.28,{type:"triangle",vol:.14,delay:.08,reverb:.45});else if(Y==="bossHit")z(150,.36,{type:"sawtooth",vol:.2,endFreq:44,cutoff:650,reverb:.4}),se(.3,.18,850),z(587.33,.26,{type:"triangle",vol:.13,delay:.1,reverb:.45});else if(Y==="dash")z(340,.14,{type:"triangle",vol:.14,endFreq:920,reverb:.25,attack:.005}),se(.13,.09,2400,0,r,1.2);else if(Y==="mote")z(1046.5,.14,{type:"sine",vol:.12,endFreq:1318.5,reverb:.45,attack:.005}),z(1567.98,.18,{type:"triangle",vol:.09,delay:.05,reverb:.5,attack:.005});else if(Y==="ko")z(190,.22,{type:"sawtooth",vol:.17,endFreq:65,cutoff:800,reverb:.3}),z(587.33,.18,{type:"triangle",vol:.13,delay:.05,reverb:.4}),z(880,.22,{type:"sine",vol:.12,delay:.1,reverb:.45}),se(.16,.12,1600);else if(Y==="whoosh"){if(h&&e&&e.state==="running"){let me=e.currentTime,W=e.createBufferSource();W.buffer=h;let B=e.createBiquadFilter();B.type="bandpass",B.Q.value=.9,B.frequency.setValueAtTime(260,me),B.frequency.exponentialRampToValueAtTime(1500,me+.8),B.frequency.exponentialRampToValueAtTime(500,me+1.6);let Q=e.createGain();if(Q.gain.setValueAtTime(1e-4,me),Q.gain.linearRampToValueAtTime(.09,me+.7),Q.gain.exponentialRampToValueAtTime(1e-4,me+1.7),W.connect(B).connect(Q).connect(r),a){let $=e.createGain();$.gain.value=.4,Q.connect($).connect(a)}W.start(me,Math.random(),1.8)}[1318.5,1760].forEach((me,W)=>z(me,.9,{type:"sine",vol:.025,delay:.55+W*.12,reverb:.7,attack:.2}))}else Y==="impact"?(z(70,.3,{type:"sine",vol:.22,endFreq:38}),se(.08,.1,2400)):Y==="thunder"?(z(95,.42,{type:"sawtooth",vol:.18,endFreq:34,cutoff:380,reverb:.5}),se(.36,.16,680,.01,r,.6)):Y==="victory"&&([587.33,739.99,880,1174.66,1479.98].forEach((me,W)=>z(me,.55,{type:"triangle",vol:.16,delay:W*.11,reverb:.6})),z(293.66,1.2,{type:"sawtooth",vol:.09,cutoff:900,delay:.22,reverb:.55}))}}}var Kr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Nn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Yb=new fi(-1,1,1,-1,0,1),zd=class extends bt{constructor(){super(),this.setAttribute("position",new st([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new st([0,2,0,0,2,0],2))}},Zb=new zd,ds=class{constructor(e){this._mesh=new N(Zb,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Yb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Jr=class extends Nn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Nt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ei.clone(e.uniforms),this.material=new Nt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ds(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var wa=class extends Nn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,l;this.inverse?(o=0,l=1):(o=1,l=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(l),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},jc=class extends Nn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Qc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new pe);this._width=n.width,this._height=n.height,t=new Qt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:dn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Jr(Kr),this.copyPass.material.blending=Gn,this.timer=new oa}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let l=this.renderer.getContext(),a=this.renderer.state.buffers.stencil;a.setFunc(l.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),a.setFunc(l.EQUAL,1,4294967295)}this.swapBuffers()}wa!==void 0&&(o instanceof wa?n=!0:o instanceof jc&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new pe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var eh=class extends Nn{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Re}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var $m={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Re(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var $r=class i extends Nn{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new pe(e.x,e.y):new pe(256,256),this.clearColor=new Re(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Qt(r,o,{type:dn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new Qt(r,o,{type:dn});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let c=new Qt(r,o,{type:dn});c.texture.name="UnrealBloomPass.v"+u,c.texture.generateMipmaps=!1,this.renderTargetsVertical.push(c),r=Math.round(r/2),o=Math.round(o/2)}let l=$m;this.highPassUniforms=ei.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Nt({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.separableBlurMaterials=[];let a=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(a[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new pe(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ei.clone(Kr.uniforms),this.blendMaterial=new Nt({uniforms:this.copyUniforms,vertexShader:Kr.vertexShader,fragmentShader:Kr.fragmentShader,premultipliedAlpha:!0,blending:bn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Re,this._oldClearAlpha=1,this._basic=new je,this._fsQuad=new ds(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new pe(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let l=this.renderTargetBright;for(let a=0;a<this.nMips;a++)this._fsQuad.material=this.separableBlurMaterials[a],this.separableBlurMaterials[a].uniforms.colorTexture.value=l.texture,this.separableBlurMaterials[a].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[a]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[a].uniforms.colorTexture.value=this.renderTargetsHorizontal[a].texture,this.separableBlurMaterials[a].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[a]),e.clear(),this._fsQuad.render(e),l=this.renderTargetsVertical[a];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let s=0;s<e;s++)t.push(.39894*Math.exp(-.5*s*s/(n*n))/n);return new Nt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new pe(.5,.5)},direction:{value:new pe(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Nt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};$r.BlurDirectionX=new pe(1,0);$r.BlurDirectionY=new pe(0,1);var Aa={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var th=class extends Nn{constructor(){super(),this.isOutputPass=!0,this.uniforms=ei.clone(Aa.uniforms),this.material=new Fr({name:Aa.name,uniforms:this.uniforms,vertexShader:Aa.vertexShader,fragmentShader:Aa.fragmentShader}),this._fsQuad=new ds(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ft.getTransfer(this._outputColorSpace)===Mt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===aa?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===la?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ca?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ws?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ua?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===da?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ha&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Un=-.75,Fd={color:"#f2b9a0",near:55,far:230},Kb=new L(.55,.16,-.82).normalize();function Jb(i){let e=new Uint8Array(i.length*4);i.forEach((n,s)=>e.set([n,n,n,255],s*4));let t=new Qi(e,i.length,1);return t.minFilter=t.magFilter=Gt,t.needsUpdate=!0,t}var $b=Jb([95,170,235,255]),Qr=new Map;function nt(i){let e="t"+i;return Qr.has(e)||Qr.set(e,new Bs({color:i,gradientMap:$b})),Qr.get(e)}function We(i,e=.8,t={}){let n="s"+i+e+JSON.stringify(t);return Qr.has(n)||Qr.set(n,new at({color:i,roughness:e,...t})),Qr.get(n)}function zn(i,e=2){return new at({color:i,emissive:i,emissiveIntensity:e,roughness:.3})}var jb=new je({color:"#2a1d36",side:rn});function an(i,e=.05){i.geometry.computeBoundingSphere();let t=new N(i.geometry,jb);return t.scale.setScalar(1+e/Math.max(.15,i.geometry.boundingSphere.radius)),t.userData.outline=!0,i.add(t),i}function zt(i,e=!0){return i.traverse(t=>{t.isMesh&&!t.userData.outline&&!t.material.transparent&&(t.castShadow=e,t.receiveShadow=!0)}),i}function nh(i){let e=i%2147483646||7;return()=>(e=e*16807%2147483647)/2147483647}function Od(i){let e=7;for(let t of String(i))e=(e*31+t.charCodeAt(0))%1e5;return e+1}function Qb(){let i=new Nt({side:rn,depthWrite:!1,fog:!1,uniforms:{top:{value:new Re("#3a5fae")},mid:{value:new Re("#f0a6a0")},hor:{value:new Re("#ffd9a0")},sunDir:{value:Kb}},vertexShader:`varying vec3 vP;
void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`uniform vec3 top,mid,hor,sunDir; varying vec3 vP;
void main(){ float h = vP.y; vec3 c = mix(hor, mid, smoothstep(0.0,0.18,h)); c = mix(c, top, smoothstep(0.15,0.65,h));
  float s = max(dot(vP,sunDir),0.); c += vec3(1.,.75,.45)*pow(s,28.)*0.9 + vec3(1.,.9,.7)*pow(s,900.)*6.;
  c = mix(c, vec3(.42,.66,.86), smoothstep(0.0,-0.2,h)); gl_FragColor = vec4(c,1.); }`}),e=new N(new tt(300,32,16),i);return e.renderOrder=-10,e}var Ra=12;function eE(){let i=Array.from({length:Ra},()=>new Tt(9999,9999,0,0)),e=new Nt({fog:!0,uniforms:ei.merge([De.fog,{t:{value:0},sunDir:{value:new L(.55,.3,-.82).normalize()},isles:{value:i}}]),vertexShader:`varying vec3 vW;
#include <fog_pars_vertex>
void main(){ vec4 w = modelMatrix*vec4(position,1.); vW = w.xyz; vec4 mvPosition = viewMatrix*w; gl_Position = projectionMatrix*mvPosition;
#include <fog_vertex>
}`,fragmentShader:`uniform float t; uniform vec3 sunDir; uniform vec4 isles[${Ra}]; varying vec3 vW;
#include <fog_pars_fragment>
float h(vec2 p){ return sin(p.x*.35+t*1.1)*.5+sin(p.y*.42-t*.9)*.5+sin((p.x+p.y)*.9+t*1.7)*.25; }
void main(){
  float d = 1e3;
  for(int i=0;i<${Ra};i++){ vec2 q = abs(vW.xz-isles[i].xy)-isles[i].zw+1.5; d = min(d, length(max(q,0.))+min(max(q.x,q.y),0.)-1.5); }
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
}`}),t=new is(600,600,1,1);t.rotateX(-Math.PI/2);let n=new N(t,e);return n.position.y=Un,n.userData.setIsles=s=>{let r=0;for(let o of s){if(r>=Ra)break;o.kind==="light"||o.kind==="float"||o.kind==="bump"||o.kind==="cog"||o.dark||o.y>1.2||i[r++].set(o.x,o.z,o.w/2+.4,o.d/2+.4)}for(;r<Ra;r++)i[r].set(9999,9999,0,0)},n}function Bd(i,e,t,n,s,r=2.4,o=-.55,l=1/0){let a=[],h=Math.min(60,Math.round((n+s)*1.3)),u=new Re;for(let c=0;c<h;c++){let f=i()<.75,p=f?.45+i()*.45:.9+i()*1.1,x=new Fs(p,0),m=(i()-.5)*n,g=(i()-.5)*s;f&&(i()<.7?g=Math.sign(g||1)*s/2*(.95+i()*.12):m=Math.sign(m||1)*(n/2-p*.9));let T=.75+i()*.6;x.scale(1,T,1),x.rotateY(i()*6);let S=Math.min((f?o:o-.35)-i()*r*.35,l-p*T);x.translate(e+m,S,t+g),u.setHSL(.055+i()*.04,.24+i()*.08,.3+i()*.08);let v=new Float32Array(x.attributes.position.count*3);for(let R=0;R<x.attributes.position.count;R++){let b=x.attributes.position.getY(R)>o-.35?1.15:.95;v.set([u.r*b,u.g*b,u.b*b],R*3)}x.setAttribute("color",new Ot(v,3)),x.deleteAttribute("uv"),a.push(x.index?x.toNonIndexed():x)}let d=new N(Qu(a),We("#ffffff",.9,{flatShading:!0,vertexColors:!0}));return d.castShadow=d.receiveShadow=!0,d}var tE=2.6;function nE(i,e,t){let n=[],s=e.y-e.h/2-.3,r=2.2;for(let a of t)if(!(a===e||a.kind==="light")&&Math.abs(a.x-e.x)<(a.w+e.w)/2+1&&Math.abs(a.z-e.z)<(a.d+e.d)/2+1){let h=a.y+a.h/2;h<s&&(r=Math.min(r,s-h-tE))}r=Math.max(0,r);let o=Math.round((e.w+e.d)*1.1);for(let a=0;a<o;a++){let h=i(),u=Math.min(.6+i()*.6,.35+r*.5),d=new Fs(u,0),c=1-h*.8;d.scale(1,Math.min(1,(.25+r)/(2*u)),1),d.translate((i()-.5)*e.w*c,-h*r*.7,(i()-.5)*e.d*c),d.deleteAttribute("uv"),n.push(d.index?d.toNonIndexed():d)}let l=new N(Qu(n),We("#a8968a",.9,{flatShading:!0}));return l.position.set(e.x,e.y-e.h/2-.3,e.z),l.castShadow=l.receiveShadow=!0,l}function jm(i,e=3.4,t=.2){let n=new Ee,s=6,r=0,o=0;for(let l=0;l<s;l++){let a=new N(new Ge(.16-l*.012,.2-l*.012,e/s+.05,8),nt(l%2?"#9c6b3f":"#b07d4c"));r+=t*.18*l,o+=e/s,a.position.set(r,o-e/s/2,0),a.rotation.z=-t*.3,n.add(a)}for(let l=0;l<7;l++){let a=new N(new en(.32,2.1,4,1),nt(l%2?"#3fae5a":"#5cc96a"));a.scale.z=.25,a.geometry.translate(0,1.05,0),a.position.set(r,o,0),a.rotation.set(0,l/7*Math.PI*2+i(),1.25+l%2*.25),n.add(a)}return zt(n)}function iE(i){let e=new Ee,t=new N(new Ge(.05,.05,1.6,6),We("#3e3346"));t.position.y=.8,e.add(t);let n=new N(new tt(.2,12,8),zn("#ffcf6a",3));if(n.position.y=1.7,e.add(n),i){let s=new Hs("#ffb050",5,5,2);s.position.y=1.7,e.add(s)}return zt(e)}function sE(i){let e=new Ee;e.add(Bd(i,0,0,10,10,4,.2));for(let l=0;l<6;l++){let a=new N(new Ge(2.2-l*.18,2.4-l*.18,3,20),nt(l%2?"#f6f0e6":"#e0504a"));a.position.y=1.5+l*3,e.add(a)}let t=new N(new Ge(1.9,1.9,.4,20),We("#3e3346"));t.position.y=18.2,e.add(t);let n=new N(new tt(1.1,16,12),zn("#fff1b0",4));n.position.y=19.5,e.add(n);let s=new N(new en(1.7,2,20),nt("#3e3346"));s.position.y=21.3,e.add(s);let r=new Ee;r.position.y=19.5,e.add(r);let o=new N(new en(5,40,24,1,!0),new je({color:"#fff0c0",transparent:!0,opacity:.05,blending:bn,depthWrite:!1,side:Bt}));return o.geometry.translate(0,-20,0),o.rotation.z=Math.PI/2-.08,r.add(o),e.userData.pivot=r,e}function rE(i,e){let t=new $o({color:"#fff3ea",emissive:"#f7b89c",emissiveIntensity:.25,fog:!1}),n=new Ee;for(let s=0;s<6;s++){let r=new N(new tt(1,10,8),t);r.position.set((s-2.5)*1.3,Math.sin(s)*.4,i()*.6),r.scale.setScalar(1+i()*.9),n.add(r)}return n.scale.setScalar(e),n}var oE=new L(0,1,0);function Qm(i){let e=nh(11),t=new Ee;t.add(Qb());let n=eE();t.add(n);let s=sE(e);s.position.set(-24,Un+.1,-96),s.scale.setScalar(.62),t.add(s);for(let[R,b,M]of[[-45,-70,1.6],[70,-80,2],[-80,-40,1.2],[8,-95,1.4],[40,-60,1]]){let y=Bd(e,0,0,8,8,3,.2);y.position.set(R,Un,b),y.scale.setScalar(M),y.castShadow=!1,t.add(y);let w=jm(e,5,.2);w.position.set(R+2,Un+.6,b),w.scale.setScalar(M),t.add(w)}for(let[R,b,M,y]of[[-60,38,-150,4],[40,48,-170,5],[110,30,-130,3.5],[-120,26,-120,3]]){let w=rE(e,y);w.position.set(R,b,M),t.add(w)}let r=70,o=34,l=null;if(typeof document!="undefined"){let R=document.createElement("canvas");R.width=R.height=64;let b=R.getContext("2d");for(let M=0;M<14;M++){let y=32+(Math.random()-.5)*30,w=32+(Math.random()-.5)*12,I=5+Math.random()*9,P=b.createRadialGradient(y,w,0,y,w,I);P.addColorStop(0,"rgba(255,255,255,0.8)"),P.addColorStop(1,"rgba(255,255,255,0)"),b.fillStyle=P,b.fillRect(0,0,64,64)}l=new Ai(R)}let a=new Ns(new is(2,2),new je({color:"#eaf9ff",map:l,transparent:!0,opacity:.38,depthWrite:!1,fog:!0}),r);a.frustumCulled=!1,a.renderOrder=1;let h=Array.from({length:r},()=>({x:e()*o*2,z:e()*o*2,ph:e(),sp:.12+e()*.1,w:.35+e()*.6,a:(e()-.5)*.5}));t.add(a);let u=new Bs({color:"#dfe6ee",side:Bt}),d=Array.from({length:5},(R,b)=>{let M=new Ee,y=new bt;y.setAttribute("position",new st([0,0,.18,0,0,-.18,1.1,.05,0],3)),y.computeVertexNormals();let w=new N(y,u),I=new N(y,u);I.scale.x=-1;let P=new N(new ns(.1,.35,3,6),u);return P.rotation.x=Math.PI/2,M.add(w,I,P),M.scale.setScalar(.6),M.userData={L:w,R:I,r:12+e()*12,h:11+e()*6,sp:(.08+e()*.06)*(b%2?1:-1),ph:e()*6.28},t.add(M),M}),c={x:0,z:0},f=new rt,p=new un,x=new L,m=new L,g=new un().setFromAxisAngle(new L(1,0,0),-Math.PI/2);i.add(t),i.background=null,i.fog=new Io(Fd.color,Fd.near,Fd.far);let T=new ta("#ffe9cf","#3a7fa0",.9),S=new rs("#ffd7a0",3.2);S.castShadow=!0,S.shadow.mapSize.set(2048,2048),S.shadow.bias=-4e-4,S.shadow.normalBias=.03,Object.assign(S.shadow.camera,{left:-20,right:20,top:16,bottom:-16,near:1,far:90});let v=new rs("#8ec8ff",1.1);return v.position.set(26,10,-18),i.add(T,S,S.target,v),{ocean:n,sun:S,setIsles:n.userData.setIsles,follow(R,b){S.target.position.set(R,0,b),S.position.set(R-16,26,b+18),c.x=R,c.z=b},update(R){n.material.uniforms.t.value=R,s.userData.pivot.rotation.y=R*.35;let b=o*2;h.forEach((M,y)=>{let w=c.x+((M.x-c.x)%b+b)%b-o,I=c.z+((M.z-c.z)%b+b)%b-o,P=(R*M.sp+M.ph)%1,U=Math.sin(P*Math.PI)*M.w;m.set(w+P*.8,Un+.04,I),x.set(U*1.6,U*.7,1),p.setFromAxisAngle(oE,M.a).multiply(g),a.setMatrixAt(y,f.compose(m,p,x))}),a.instanceMatrix.needsUpdate=!0,d.forEach(M=>{let y=M.userData,w=y.ph+R*y.sp*6;M.position.set(c.x+Math.cos(w)*y.r,y.h+Math.sin(R*.7+y.ph)*.6,c.z-6+Math.sin(w)*y.r*.6),M.rotation.y=-w+(y.sp>0?0:Math.PI),M.rotation.z=(y.sp>0?-1:1)*.25;let I=Math.sin(R*7+y.ph)*.5;y.L.rotation.z=I,y.R.rotation.z=-I})}}}var aE=["#c78a4e","#b87a42","#d49a5a"],jr=new Map;function lE(i,e){let t=Math.round(i)+"x"+Math.round(e);if(jr.has(t))return jr.get(t);if(!jr.has("tex")&&typeof document!="undefined"){let o=document.createElement("canvas");o.width=o.height=256;let l=o.getContext("2d"),a=l.createLinearGradient(0,0,256,256);a.addColorStop(0,"#d9a548"),a.addColorStop(.5,"#c8913a"),a.addColorStop(1,"#d6a04a"),l.fillStyle=a,l.fillRect(0,0,256,256);for(let u=0;u<900;u++){l.strokeStyle=`rgba(${Math.random()<.5?"255,230,170":"120,70,20"},${.04+Math.random()*.05})`;let d=Math.random()*256;l.beginPath(),l.moveTo(0,d),l.lineTo(256,d+(Math.random()-.5)*4),l.stroke()}l.strokeStyle="rgba(110,64,20,0.35)",l.lineWidth=3,l.strokeRect(1.5,1.5,253,253),l.strokeStyle="rgba(110,64,20,0.22)",l.lineWidth=2;for(let u of[34,58,62])l.beginPath(),l.arc(128,128,u,0,Math.PI*2),l.stroke();for(let u=0;u<12;u++){let d=u/12*Math.PI*2;l.beginPath(),l.moveTo(128+Math.cos(d)*62,128+Math.sin(d)*62),l.lineTo(128+Math.cos(d)*74,128+Math.sin(d)*74),l.stroke()}l.fillStyle="rgba(110,64,20,0.3)";for(let[u,d]of[[14,14],[242,14],[14,242],[242,242]])l.beginPath(),l.arc(u,d,5,0,7),l.fill();let h=new Ai(o);h.colorSpace=Ft,h.wrapS=h.wrapT=ai,h.anisotropy=4,jr.set("tex",h)}let n=jr.get("tex"),s=null;n&&(s=n.clone(),s.needsUpdate=!0,s.repeat.set(Math.max(1,Math.round(i/3)),Math.max(1,Math.round(e/3))));let r=new at({color:s?"#ffffff":"#c99438",roughness:.45,metalness:.35,map:s});return jr.set(t,r),r}function e0(i,e=[]){if(i.kind==="float")return hE(i);if(i.kind==="bump")return dE(i);if(i.kind==="cog")return fE(i);if(i.dark)return uE(i);let t=nh(Od(i.id)),n=new Ee,s=i.y+i.h/2,r=i.y<1.2;if(i.kind==="light"){let l=Math.max(3,Math.floor(i.w/.8)),a=new at({color:"#ffe7a0",emissive:"#ffb84a",emissiveIntensity:.4,transparent:!0,opacity:.85,roughness:.2});for(let h=0;h<l;h++){let u=new N(new pt(i.w/l-.1,.14,i.d-.6),a);u.position.set(i.x-i.w/2+(h+.5)*i.w/l,s-.07,i.z),u.userData.y0=s-.07,n.add(u)}return n.userData.planks=n.children.slice(),n}r?n.add(Bd(t,i.x,i.z,i.w,i.d,2.4,Math.min(s-.75,Un+.15),s-.3)):n.add(nE(t,i,e));let o=new N(new pt(i.w+.5,.35,i.d+.5),nt("#7cc865"));if(o.position.set(i.x,s-.25,i.z),n.add(o),r){let l=new N(new pt(i.w+.2,Math.max(.1,s-.4-Un),i.d+.2),We("#9a8476",.9));l.position.set(i.x,(s-.4+Un)/2,i.z),n.add(l)}if(i.kind==="wood"){let l=Math.max(2,Math.floor(i.w/.62));for(let h=0;h<l;h++){let u=new N(new pt(i.w/l-.06,.16,i.d-.3),We(aE[h%3],.7));u.position.set(i.x-i.w/2+(h+.5)*(i.w/l),s-.08+(t()-.5)*.02,i.z),n.add(u)}for(let h of[-1,1]){let u=new N(new pt(i.w,.22,.26),We("#8a5a33"));u.position.set(i.x,s-.1,i.z+h*(i.d/2-.1)),n.add(u)}let a=Math.floor(i.w/2.4);for(let h=0;h<=a;h++){let u=i.x-i.w/2+.2+h*(i.w-.4)/Math.max(1,a),d=new N(new Ge(.13,.16,.8,8),We("#7a4c2b",.85));d.position.set(u,s+.1,i.z-i.d/2-.22),n.add(d)}}else if(i.kind==="metal"){let l=new N(new pt(i.w-.5,.2,i.d-.5),lE(i.w-.5,i.d-.5));l.position.set(i.x,s-.1,i.z),n.add(l);let a=We("#6e4a26",.55,{metalness:.45});for(let p of[-1,1]){let x=new N(new pt(i.w,.26,.3),a);x.position.set(i.x,s-.12,i.z+p*(i.d/2-.15)),n.add(x)}for(let p of[-1,1]){let x=new N(new pt(.3,.26,i.d-.6),a);x.position.set(i.x+p*(i.w/2-.15),s-.12,i.z),n.add(x)}let h=We("#d9b35a",.35,{metalness:.6}),u=new tt(.08,8,6),d=Math.max(2,Math.round(i.w/1.4));for(let p=0;p<=d;p++)for(let x of[-1,1]){let m=new N(u,h);m.position.set(i.x-i.w/2+.15+p*(i.w-.3)/d,s+.02,i.z+x*(i.d/2-.15)),n.add(m)}let c=[],f=Math.min(3,Math.floor(i.w*i.d/40));for(let p=0;p<f;p++){let x=.7+t()*.5,m=new N(new Ge(x,x,.06,14),We("#b8862f",.4,{metalness:.55}));m.position.set(i.x+(t()-.5)*(i.w-3),s+.005,i.z+(t()-.5)*(i.d-3));for(let T=0;T<10;T++){let S=new N(new pt(.2,.06,.22),m.material),v=T/10*Math.PI*2;S.position.set(Math.cos(v)*(x+.08),0,Math.sin(v)*(x+.08)),S.rotation.y=-v,m.add(S)}let g=new N(new Ge(x*.3,x*.3,.09,10),a);m.add(g),m.userData.spin=(p%2?-1:1)*.25,n.add(m),c.push(m)}n.userData.spins=c}else{let l=Math.max(1,Math.round(i.w/1.6)),a=Math.max(1,Math.round(i.d/1.6));for(let h=0;h<l;h++)for(let u=0;u<a;u++){let d=new N(new pt(i.w/l-.08,.18,i.d/a-.08),We(t()<.5?"#cbbca8":"#bfae98",.85));d.position.set(i.x-i.w/2+(h+.5)*i.w/l,s-.09+t()*.02,i.z-i.d/2+(u+.5)*i.d/a),n.add(d)}}for(let l=0;l<Math.min(40,i.w*2);l++){let a=t()<.5?-1:1,h=t()<.5,u=h?i.x+(t()-.5)*i.w:i.x+a*(i.w/2+.1),d=h?i.z+a*(i.d/2+.12):i.z+(t()-.5)*i.d,c=new N(new en(.12,.45,5),nt(t()<.5?"#6cbf55":"#8fd66e"));if(c.position.set(u,s+.05,d),c.rotation.z=(t()-.5)*.6,n.add(c),t()<.3){let f=new N(new tt(.09,6,4),nt(["#ff8fb1","#fff27a","#ffffff"][l%3]));f.position.set(u+.1,s+.2,d),n.add(f)}}if(r&&i.w>=6&&i.d>=6){let l=i.z-i.d/2-.85,a=u=>!e.some(d=>d!==i&&Math.abs(d.x-u)<d.w/2+.9&&Math.abs(d.z-l)<d.d/2+.9),h=[[i.x-i.w/2+.8,"palm"],[i.x+i.w/2-.8,"lantern"]];for(let[u,d]of h){if(!a(u))continue;let c=new N(new Ge(.75,1,s-Un+.1,8),We("#8f7464",.9,{flatShading:!0}));c.position.set(u,(s+Un)/2-.1,l),n.add(c);let f=new N(new Ge(.8,.8,.25,8),nt("#7cc865"));f.position.set(u,s-.1,l),n.add(f);let p=d==="palm"?jm(t,2.8+t()*1,(t()-.5)*.6):iE(!0);p.position.set(u,s,l),n.add(p)}}return zt(n)}function t0(i){let e=new Ee;e.position.set(i.x,i.y,i.z);let t=new N(new Ge(i.r,i.r,.35,24),We("#e0aa48",.45,{metalness:.3}));e.add(t);let n=12;for(let o=0;o<n;o++){let l=new N(new pt(.4,.33,.45),We("#c99438",.45,{metalness:.3})),a=o/n*Math.PI*2;l.position.set(Math.cos(a)*(i.r+.15),0,Math.sin(a)*(i.r+.15)),l.rotation.y=-a,e.add(l)}let s=new N(new Ge(.5,.5,.45,12),We("#7a4c2b"));e.add(s);let r=new N(new Ge(.25,.25,Math.max(.2,i.y-Un+.5),8),We("#6b5a4a"));return r.position.y=-(i.y-Un)/2,e.add(r),zt(e)}function eo(i,e,t,n=1){let s=new Ee,r=new N(new tt(.11*n,12,10),new je({color:"#ffffff"}));r.scale.set(.85,1.15,.6),s.add(r);let o=new N(new tt(.075*n,10,8),new je({color:"#1d1530"}));o.position.set(0,-.01,.045*n),o.scale.set(.8,1.1,.5),s.add(o);let l=new N(new tt(.025*n,6,4),new je({color:"#ffffff"}));return l.position.set(.025*n,.04*n,.08*n),s.add(l),s.position.set(i,e,t),s}function n0(i,e,t,n){let s=new je({color:n});for(let r of[-1,1]){let o=new N(new Hn(.06,12),s);o.position.set(r*.25,e,t),o.rotation.y=r*.5,i.add(o)}}function i0(){let i=new Ee,e=new Ee;i.add(e);let t=an(new N(new tt(.42,20,16),nt("#ffb83a")));t.scale.set(1,1.05,.95),t.position.y=.55,e.add(t);let n=new N(new tt(.3,16,12),nt("#fff0c8"));n.scale.set(1,1,.5),n.position.set(0,.48,.24),e.add(n);let s=an(new N(new tt(.44,24,18),nt("#ffe7b0")));s.position.y=1.22,e.add(s),s.add(eo(-.15,.04,.37),eo(.15,.04,.37)),n0(s,-.1,.37,"#ff9a7a");let r=new Ee;r.position.y=1.62,e.add(r);let o=zn("#ffcf3a",1.6);for(let f=0;f<7;f++){let p=new N(new en(.075,.32,6),o),x=(f-3)*.33;p.position.set(Math.sin(x)*.3,Math.cos(x)*.1+.08-.1,-.05),p.rotation.z=-x,r.add(p)}let l=an(new N(new Pt(.33,.08,8,20),nt("#e8442f")));l.rotation.x=Math.PI/2,l.position.y=.86,e.add(l);let a=new N(new pt(.16,.42,.06),nt("#e8442f"));a.position.set(.18,.68,-.34),a.rotation.set(.5,0,-.3),e.add(a);let h=[];for(let f of[-1,1]){let p=new Ee;p.position.set(f*.36,.74,.05),p.rotation.z=p.userData.z0=f*.6,e.add(p);let x=an(new N(new ns(.09,.28,4,8),nt("#ffb83a")));x.position.y=-.17,p.add(x),h.push(p)}let u=new N(new Ge(.035,.035,1.1,6),We("#6b4a2e"));u.position.set(.58,.75,.18),u.rotation.z=-.25,e.add(u);let d=new N(new Ci(.17,1),zn("#fff0a0",2.5));d.position.set(.72,1.32,.18),e.add(d);let c=[];for(let f of[-1,1]){let p=an(new N(new tt(.15,10,8),nt("#8a4a24")));p.scale.set(1,.6,1.3),p.position.set(f*.18,.08,.05),p.userData.base=p.position.clone(),e.add(p),c.push(p)}return i.userData={body:e,orb:d,crown:r,head:s,arms:h,feet:c,color:"#ffc94a"},zt(i)}function s0(){let i=new Ee,e=new Ee;i.add(e);let t=[];for(let c=0;c<=12;c++){let f=c/12;t.push(new pe(.5*Math.pow(1-f,.55)*(1+.15*Math.sin(f*3))+.02,f*1.2))}let n=an(new N(new Jo(t,24),nt("#2fb6d6")),.04);n.position.y=.05,e.add(n);let s=new N(new Pt(.5,.06,8,24),nt("#e6fbff"));s.rotation.x=Math.PI/2,s.position.y=.1,e.add(s);let r=an(new N(new tt(.4,24,18),nt("#d8f6ff")));r.position.y=1.18,e.add(r),r.add(eo(-.14,.02,.34),eo(.14,.02,.34)),n0(r,-.11,.33,"#ff9fb4");let o=an(new N(new tt(.47,24,16,0,Math.PI*2,0,Math.PI*.62),nt("#1f93c0")),.04);o.position.y=1.2,o.rotation.x=-.35,e.add(o);let l=an(new N(new Pt(.18,.07,8,16,Math.PI*1.5),nt("#e6fbff")));l.position.set(0,1.72,-.12),l.rotation.set(0,Math.PI/2,.6),e.add(l);let a=[];for(let c of[-1,1]){let f=new Ee;f.position.set(c*.33,.74,.08),f.rotation.z=f.userData.z0=c*.7,e.add(f);let p=an(new N(new ns(.085,.26,4,8),nt("#2fb6d6")));p.position.y=-.16,f.add(p),a.push(f)}let h=[];for(let c of[-1,1]){let f=an(new N(new tt(.13,10,8),nt("#1d6f8f")));f.scale.set(1,.6,1.3),f.position.set(c*.17,.07,.12),f.userData.base=f.position.clone(),e.add(f),h.push(f)}let u=new N(new Ge(.08,.2,.26,14),new at({color:"#ffd25a",roughness:.35,metalness:.3,emissive:"#5fe6ff",emissiveIntensity:.4}));u.position.set(-.64,.48,.22),e.add(u);let d=new N(new en(.1,.22,8),nt("#ff9fb4"));return d.position.set(.2,1.45,.3),d.rotation.z=-.6,e.add(d),i.userData={body:e,bell:u,head:r,arms:a,feet:h,cloak:n,color:"#5fe6ff"},zt(i)}function r0(i){let e=new Ee,t=new Ee;t.rotation.y=Math.PI/2,e.add(t);let n=i.shield==="tide"?"#2fb6d6":"#f0a030",s=an(new N(new tt(.55,16,10,0,Math.PI*2,0,Math.PI/2),nt(n)));s.scale.y=.8,s.position.y=.35,t.add(s);let r=new N(new Ge(.5,.45,.2,16),nt("#e8603a"));r.position.y=.3,t.add(r);let o=new N(new Pt(.16,.04,6,12),We("#e2b04a",.4,{metalness:.3}));o.position.set(0,.85,-.1),t.add(o);for(let l of[-1,1]){let a=an(new N(new tt(.2,10,8),nt("#ff7a4a")));a.scale.set(1,.7,1.3),a.position.set(l*.6,.35,.35),t.add(a)}t.add(eo(-.16,.6,.38,1.1),eo(.16,.6,.38,1.1));for(let l=0;l<6;l++){let a=new N(new Ge(.03,.03,.45,4),We("#5a3a3a")),h=l<3?-1:1;a.position.set(h*.45,.15,-.2+l%3*.2),a.rotation.z=h*.9,t.add(a)}return e.scale.setScalar(1.15),e.userData.spinPart=o,zt(e)}function o0(i){let e=new N(new Pn(.55,.72,32),new je({color:i,transparent:!0,opacity:.75,depthWrite:!1}));return e.rotation.x=-Math.PI/2,e}var cE={uniforms:{tDiffuse:{value:null}},vertexShader:`varying vec2 vUv;
void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`uniform sampler2D tDiffuse; varying vec2 vUv;
void main(){ vec4 c = texture2D(tDiffuse,vUv);
  float v = smoothstep(1.05, .35, length(vUv-.5)*1.25); c.rgb *= mix(.74,1.,v);
  c.rgb *= vec3(1.025,1.0,.975); gl_FragColor = c; }`};function a0(i,e,t,{quality:n}={}){i.toneMapping=Ws,i.toneMappingExposure=1.05,i.shadowMap.enabled=!0,i.shadowMap.type=Vs;let s=new Qc(i);s.addPass(new eh(e,t));let r=new $r(new pe(640,360),.4,.45,1);s.addPass(r),s.addPass(new th),s.addPass(new Jr(cE));let o=n==="low"?0:n==="med"?1:2,l=!!n,a=0,h=0,u=0,d=()=>{i.shadowMap.enabled=o>=1,e.traverse(c=>{c.material&&c.isMesh&&(c.material.needsUpdate=!0)})};return o<2&&d(),{get level(){return o},setSize(c,f){s.setSize(c,f),r.resolution.set(Math.max(1,c/2),Math.max(1,f/2))},render(c,f){!l&&o>0&&(u||(u=f),a++,c>1/45&&h++,f-u>3e3&&(a>30&&h/a>.5&&(o--,d()),a=0,h=0,u=f)),o>=2?s.render(c):i.render(e,t)}}}function l0(){let i=new Ee,e="#55638a",t="#e2b04a",n=an(new N(new Ge(1.25,1.45,.7,20),nt("#3e4868")),.06);n.position.y=.35,i.add(n);let s=an(new N(new tt(1.15,24,18),nt(e)),.06);s.scale.set(1,.95,.9),s.position.y=1.35,i.add(s);let r=new N(new Pt(1.08,.12,8,28),nt(t));r.rotation.x=Math.PI/2,r.position.y=1.1,i.add(r);let o=new N(new tt(.62,18,14),nt("#2a2f48"));o.scale.set(1.2,.7,.5),o.position.set(0,1.55,.78),i.add(o);let l=zn("#ff4da6",3);for(let d of[-1,1]){let c=new N(new tt(.14,12,8),l);c.scale.set(1.3,.7,.6),c.position.set(d*.28,1.6,1.02),i.add(c)}for(let d of[-1,1]){let c=an(new N(new ns(.28,.8,6,10),nt(e)),.05);c.position.set(d*1.35,1.15,.15),c.rotation.z=d*.5,i.add(c);let f=an(new N(new tt(.36,12,10),nt(t)),.05);f.position.set(d*1.7,.6,.35),i.add(f);let p=new N(new Ge(.05,.05,1.2,6),We("#c9c2b0",.5));p.position.set(d*.75,2.5,-.2),p.rotation.z=-d*.35,i.add(p);let x=new N(new tt(.11,8,6),zn("#a8f6ff",3));x.position.set(d*.97,3.05,-.2),i.add(x)}let a=new N(new Pt(.85,.16,6,14),nt(t));a.position.set(0,1.5,-1.05),i.add(a);let h=new N(new tt(.42,18,14),zn("#ff4da6",3.5));h.position.set(0,2.25,0),i.add(h);let u=nt("#c8cfe6");for(let d=0;d<6;d++){let c=d/6*Math.PI*2,f=new N(new tt(.38+d%2*.12,10,8),u);f.position.set(Math.cos(c)*.75,2.55+d%2*.12,Math.sin(c)*.6),i.add(f)}return i.userData={gear:a,core:h},zt(i)}function c0(i,e=0){let t=nh(Od("wall")),n=new Ee,s=i.xMax-i.xMin+1.2,r=i.yMax+.6,o=r-(e-.1),l=(i.xMin+i.xMax)/2,a=r-o/2,h=i.z-.35,u=Math.max(2,Math.round(o/.7)),d=1.2;for(let c=0;c<u;c++){let f=c%2?d/2:0;for(let p=-s/2-f;p<s/2;p+=d){let x=Math.max(-s/2,p),m=Math.min(s/2,p+d);if(m-x<.2)continue;let g=new N(new pt(m-x-.06,o/u-.06,.45),We(["#b5a593","#a8988a","#c2b3a0"][Math.floor(t()*3)],.9));g.position.set(l+(x+m)/2,a-o/2+(c+.5)*o/u,h),n.add(g)}}for(let c=0;c<5;c++){let f=new N(new tt(.25,6,4),nt("#5cb85a"));f.scale.set(1.4,.6,.6),f.position.set(l+(t()-.5)*s,a+o/2-t()*.6,h+.2),n.add(f)}return zt(n)}var xi=2.6;function h0(i,e){let t=new Ee;t.position.set(i.x,e,i.z);let n=i.d>=i.w?"z":"x",s=Math.max(i.w,i.d),r=Math.min(i.w,i.d),o=(u,d,c,f,p=0,x=0,m=0)=>{let g=new N(n==="z"?new pt(u,d,c):new pt(c,d,u),f);return g.position.set(n==="z"?p:m,x,n==="z"?m:p),t.add(g),g},l=(u,d,c=.18)=>{for(let f of[-1,1]){let p=new N(new Ge(c,c*1.15,u,8),d);p.position.set(n==="z"?0:f*s/2,u/2,n==="z"?f*s/2:0),t.add(p)}};if(t.userData.kind=i.kind,i.kind==="rail"){let u=We("#8a5a33"),d=Math.max(2,Math.round(s/1.6));for(let c=0;c<=d;c++){let f=new N(new Ge(.1,.12,1.1,6),u),p=-s/2+c*s/d;f.position.set(n==="z"?0:p,.55,n==="z"?p:0),t.add(f)}return o(.12,.12,s,u,0,1.05),o(.1,.1,s,u,0,.6),zt(t)}if(i.kind==="gate"){l(xi-.2,We("#b7aa9a",.85),.28);for(let f of[-1,1]){let p=new N(new tt(.3,10,8),We("#d9a441",.45,{metalness:.3}));p.position.set(n==="z"?0:f*s/2,xi-.05,n==="z"?f*s/2:0),t.add(p)}let u=new Ee;t.add(u);let d=We("#d9a441",.45,{metalness:.3}),c=Math.max(3,Math.round(s/.55));for(let f=1;f<c;f++){let p=new N(new Ge(.07,.07,xi,6),d),x=-s/2+f*s/c;p.position.set(n==="z"?0:x,xi/2,n==="z"?x:0),u.add(p)}for(let f of[.5,xi-.3]){let p=new N(n==="z"?new pt(.16,.16,s):new pt(s,.16,.16),d);p.position.y=f,u.add(p)}return t.userData.slide=u,zt(t)}if(i.kind==="sunGate"||i.kind==="tideGate"){let u=i.kind==="sunGate"?"#ffc94a":"#5fe6ff";l(xi,nt(i.kind==="sunGate"?"#f0a030":"#2fb6d6"),.16);let d=o(.06,xi-.2,s-.3,new at({color:u,emissive:u,emissiveIntensity:.9,transparent:!0,opacity:.38,depthWrite:!1,side:Bt}),0,xi/2),c=new N(i.kind==="sunGate"?new yn(.32):new Pt(.26,.08,8,16),zn(u,2.2));return c.position.set(0,xi+.35,0),t.add(c),t.userData.curtain=d,t.userData.sigil=c,t}if(i.kind==="clock"||i.kind==="maze"){let u=i.kind==="clock",d=u?3.4:1.5,c=u?We("#d9c7a3",.85):We("#c99438",.5,{metalness:.3}),f=i.hole?[i.hole[0]-i.z,i.hole[1]-i.z]:null,p=(m,g,T,S)=>{g-m<.02||o(r+(u?.2:.1),S-T,g-m,c,0,(T+S)/2,(m+g)/2)};f?(p(-s/2,f[0],0,d),p(f[1],s/2,0,d),p(f[0],f[1],.75,d)):p(-s/2,s/2,0,d);let x=We(u?"#8a5a33":"#7a4c2b");if(o(r+.3,.16,s,x,0,d+.08),f){let m=new N(new Pt(Math.max(.3,(f[1]-f[0])/2),.07,6,14,Math.PI),We("#7a4c2b"));if(n==="z"?(m.rotation.y=Math.PI/2,m.position.set(r/2+.12,.72-.35,(f[0]+f[1])/2)):m.position.set((f[0]+f[1])/2,.37,r/2+.12),t.add(m),i.jam){let g=new N(new Ge(.42,.42,.22,10),We("#e0aa48",.45,{metalness:.3}));g.rotation.z=Math.PI/2,g.position.set(n==="z"?0:(f[0]+f[1])/2,.4,n==="z"?(f[0]+f[1])/2:0),t.add(g),t.userData.jamGear=g}}if(u){let m=new N(new Hn(1.1,32),We("#fff6e0",.6));m.rotation.y=Math.PI/2,m.position.set(-r/2-.12,2.15,1.7),t.add(m);let g=new N(new Pt(1.1,.09,8,32),We("#d9a441",.45,{metalness:.3}));g.rotation.y=Math.PI/2,g.position.copy(m.position),t.add(g);let T=new N(new pt(.05,.85,.09),We("#2a2440"));T.position.set(m.position.x-.04,2.15,1.7),t.add(T),t.userData.hand=T}return zt(t)}if(i.kind==="turn"){let u=new N(new Ge(.3,.35,1.7,10),We("#7a4c2b"));u.position.y=.85,t.add(u);let d=new Ee;t.add(d);let c=new N(new pt(.35,1.1,s),We("#c99438",.5,{metalness:.3}));c.position.y=.75,d.add(c);for(let f of[-1,1]){let p=new N(new tt(.22,10,8),nt("#5fe6ff"));p.position.set(0,.75,f*s/2),d.add(p)}return t.userData.bar=d,zt(t)}if(i.kind==="rock"){let u=nh(Od(i.id||"rock")),d=We("#8d8478",.95),c=We("#6c645b",.95),f=4;for(let x=0;x<f;x++){let m=.75-x*.12,g=new N(new Fs(m,0),x%2?c:d);g.position.set((u()-.5)*.3,.55+x*.75,(u()-.5)*.6),g.scale.set(1.1,.9,1.5-x*.12),g.rotation.set(u()*3,u()*3,u()*3),t.add(g)}let p=new N(new yn(.18,0),zn("#ffd452",1.6));return p.position.set(-.6,1.4,.5),t.add(p),zt(t)}if(i.kind==="ice"){let u=new at({color:"#c8f6ff",emissive:"#3ac8ff",emissiveIntensity:.3,transparent:!0,opacity:.85,roughness:.1,flatShading:!0}),d=Math.max(2,Math.round(s/1.1));for(let c=0;c<d;c++){let f=new N(new Ci(.75,0),u),p=-s/2+(c+.5)*s/d;f.scale.set(.7,1.7+c%2*.35,.9),f.position.set(n==="z"?0:p,1.1,n==="z"?p:0),f.rotation.y=c,t.add(f)}return t}l(xi,We("#4a4060",.8),.2);let a=new at({color:"#2b2340",emissive:"#4a2c9a",emissiveIntensity:.25,transparent:!0,opacity:.8,roughness:1,depthWrite:!1}),h=[];for(let u=0;u<9;u++){let d=new N(new tt(.42+u%3*.1,10,8),a),c=-s/2+.4+u*.37%1*(s-.8);d.position.set(n==="z"?0:c,.4+u%4*.6,n==="z"?c:0),t.add(d),h.push(d)}for(let u of[-.25,.25]){let d=new N(new tt(.08,8,6),zn("#c8a0ff",3));d.position.set(n==="z"?.5:u,1.6,n==="z"?u:.5),t.add(d)}return t.userData.puffs=h,t}function hE(i){let e=new Ee,t=i.y+i.h/2,n=new N(new pt(i.w,.9,i.d),We("#c48a4b"));n.position.set(i.x,t-.45,i.z),e.add(n);for(let r of[t-.14,t-.8]){let o=new N(new pt(i.w+.04,.1,i.d+.04),We("#7a4c2b"));o.position.set(i.x,r,i.z),e.add(o)}for(let r of[-1,1]){let o=new N(new pt(.12,.85,i.d+.04),We("#8a5a33"));o.position.set(i.x+r*(i.w/2-.06),t-.45,i.z),e.add(o)}let s=new N(new Pt(.28,.09,8,16),nt("#e0504a"));return s.position.set(i.x,t-.45,i.z+i.d/2+.05),e.add(s),zt(e)}function uE(i){let e=new Ee,t=new at({color:"#cfc6ff",emissive:"#7a5cff",emissiveIntensity:.25,transparent:!0,opacity:.25,roughness:.6,depthWrite:!1}),n=new N(new pt(i.w,i.h,i.d),t);n.position.set(i.x,i.y,i.z),e.add(n);let s=new N(new Pn(.3,.42,6),new je({color:"#ffd452",transparent:!0,opacity:.4,depthWrite:!1}));return s.rotation.x=-Math.PI/2,s.position.set(i.x,i.y+i.h/2+.02,i.z),e.add(s),e.userData={mat:t,rune:s,slab:n},e}function u0(i,e){let t=new Ee;t.position.set(i.x,e,i.z);let n=new N(new Ge(.55,.65,.3,12),We("#b7aa9a",.85));n.position.y=.15,t.add(n);let s=new N(new Ge(.35,.35,1.1,12),We("#d9a441",.45,{metalness:.3}));s.position.y=.85,t.add(s);let r=new N(new Pt(.36,.06,6,14),We("#e0504a",.6));r.position.set(0,1.55,0),r.rotation.x=Math.PI/2,t.add(r);let o=new N(new Ge(.08,.1,.7,8),We("#c99438",.45));o.position.set(.45,1.05,0),o.rotation.z=Math.PI/2,t.add(o);let l=new N(new tt(.16,12,8),zn("#5fe6ff",1));return l.position.y=1.55,t.add(l),t.userData={wheel:r,gem:l},zt(t)}function d0(i,e){let t=new Ee;t.position.set(i.x,e,i.z);let n=We("#7a4c2b");for(let l of[-1,1]){let a=new N(new Ge(.08,.1,1.9,6),n);a.position.set(l*.55,.95,0),t.add(a)}let s=new N(new pt(1.3,.12,.14),n);s.position.y=1.9,t.add(s);let r=new Ee;r.position.y=1.85,t.add(r);let o=new N(new Ge(.18,.42,.6,16,1,!0),new at({color:"#e2b04a",roughness:.35,metalness:.3,emissive:"#ffb000",emissiveIntensity:0,side:Bt}));return o.position.y=-.32,r.add(o),t.userData={pivot:r,bell:o},zt(t)}var kd=i=>i===0?Math.PI/4:-Math.PI/4;function f0(i,e,t){let n=new Ee;n.position.set(i.x,t,i.z);let s=new N(new Ge(.55,.65,.3,14),We("#d9a441",.45,{metalness:.3}));s.position.y=.15,n.add(s);let r=new Ee;r.position.y=.3,n.add(r);let o=new N(new pt(1.3,1.7,.14),We("#7a4c2b"));o.position.y=e-t-.3,r.add(o);let l=new N(new pt(1.1,1.5,.16),new at({color:"#e8f8ff",roughness:.05,metalness:.6,emissive:"#9fdcff",emissiveIntensity:.25}));return l.position.copy(o.position),r.add(l),r.rotation.y=kd(i.o),n.userData={turn:r},zt(n)}function Hd(i,e,t,n){let s=new Ee;s.position.set(i.x,t,i.z);let r=new N(new Ge(.4,.55,e-t-.4,10),We(n?"#6a6080":"#b7aa9a",.85));r.position.y=(e-t-.4)/2,s.add(r);let o=new N(new yn(.45,0),new at({color:n?"#c8a0ff":"#fff3b0",emissive:n?"#8a3cff":"#ffb000",emissiveIntensity:.6,roughness:.2}));return o.scale.y=1.4,o.position.y=e-t,s.add(o),s.userData={gem:o},zt(s)}function p0(i,e){let t=new Ee;t.position.set(i.padX,e+.04,i.padZ);let n=new N(new Ge(.85,.95,.12,24),We("#d9a441",.4,{metalness:.3}));t.add(n);let s=new N(new Pn(.35,.6,24),new je({color:"#ffd452",transparent:!0,opacity:.85}));s.rotation.x=-Math.PI/2,s.position.y=.07,t.add(s);for(let r=0;r<8;r++){let o=new N(new en(.08,.3,4),nt("#ffcf3a")),l=r/8*Math.PI*2;o.position.set(Math.cos(l)*.75,.1,Math.sin(l)*.75),o.rotation.set(Math.PI/2,0,-l+Math.PI/2),t.add(o)}return t}function m0(){let i=new Ee,e=new N(new Pn(.85,1,40),new je({color:"#ff4da6",transparent:!0,opacity:.85,depthWrite:!1,side:Bt}));e.rotation.x=-Math.PI/2,i.add(e);let t=new N(new Hn(1,40),new je({color:"#ff4da6",transparent:!0,opacity:.25,depthWrite:!1}));t.rotation.x=-Math.PI/2,t.position.y=.01,i.add(t);let n=new N(new en(.3,.6,4),zn("#ff4da6",2));return n.rotation.x=Math.PI,n.position.y=3.2,i.add(n),i.userData={ring:e,fill:t,arrow:n},i.visible=!1,i}function dE(i){let e=new Ee,t=i.y+i.h/2,n=new tt(1,32,14,0,Math.PI*2,0,Math.PI/2),s=[],r=new Re("#1f8fb0"),o=new Re("#c8f6ff"),l=n.attributes.position;for(let x=0;x<l.count;x++){let m=Math.pow(l.getY(x),1.6),g=r.clone().lerp(o,m);s.push(g.r,g.g,g.b)}n.setAttribute("color",new st(s,3));let a=new N(n,new at({vertexColors:!0,emissive:"#0f5f80",emissiveIntensity:.25,transparent:!0,opacity:.9,roughness:.12,metalness:.05})),h=i.w/2,u=i.d/2+.3;a.scale.set(h,1,u),a.position.set(i.x,t-1,i.z),e.add(a);let d=new N(new Hn(1,28),new je({color:"#ffffff",transparent:!0,opacity:.45,depthWrite:!1}));d.rotation.x=-Math.PI/2,d.scale.set(h*.55,u*.6,1),d.position.set(i.x,t+.01,i.z),e.add(d);let c=new N(new Pt(1,.09,6,40),new je({color:"#f2fdff",transparent:!0,opacity:.85}));c.rotation.x=Math.PI/2,c.scale.set(h*.97,u*.97,1),c.position.set(i.x,Un+.05,i.z),e.add(c);let f=[],p=new je({color:"#ffffff",transparent:!0,opacity:.8});for(let x=0;x<6;x++){let m=new N(new tt(.09,6,4),p),g=x/6*Math.PI*2;m.position.set(i.x+Math.cos(g)*h*.4,t,i.z+Math.sin(g)*u*.4),e.add(m),f.push(m)}return e.userData={body:a,cap:d,foam:c,spray:f,sx:h,sz:u},e}function g0(i=34){let e=new Ee,t=new Ur;t.moveTo(-9,-2),t.bezierCurveTo(-5,-1,-4,3.5,-1.6,5.2),t.bezierCurveTo(-.4,6,1.4,5.6,1.8,4.4),t.bezierCurveTo(1.9,3.8,1.2,3.6,.7,3.9),t.bezierCurveTo(.2,3.2,.6,1.2,1.6,-2),t.lineTo(-9,-2);let n=new Ko(t,{depth:i,bevelEnabled:!1,curveSegments:18});n.translate(0,0,-i/2);let s=n.attributes.position,r=new Float32Array(s.count*3),o=new Re("#0f5c86"),l=new Re("#5fe6e0"),a=new Re;for(let c=0;c<s.count;c++)a.copy(o).lerp(l,cs.clamp((s.getY(c)+2)/7,0,1)),r.set([a.r,a.g,a.b],c*3);n.setAttribute("color",new Ot(r,3));let h=new N(n,new at({vertexColors:!0,roughness:.25,emissive:"#0b4a66",emissiveIntensity:.25,transparent:!0,opacity:.93}));h.castShadow=!0,e.add(h);let u=new at({color:"#ffffff",emissive:"#cdf6ff",emissiveIntensity:.5,roughness:.6}),d=[];for(let c=0;c<28;c++){let f=-i/2+(c+.5)*i/28,p=new N(new Ci(.55+c%3*.12,0),u);p.position.set(1.4,4.6,f),e.add(p),d.push(p);let x=new N(new Ci(.7,0),u);x.position.set(1.8,-.5,f+.4),x.scale.y=.5,e.add(x),d.push(x)}return e.userData={foam:d},e}function fE(i){let e=new Ee,t=i.y+i.h/2,n=Math.min(i.w,3)/2,s=new Ee;s.position.set(i.x,t-.18,i.z),e.add(s);let r=new N(new Ge(n,n,.36,24),We("#e0aa48",.45,{metalness:.3}));s.add(r);for(let l=0;l<10;l++){let a=new N(new pt(.38,.34,.42),We("#c99438",.45,{metalness:.3})),h=l/10*Math.PI*2;a.position.set(Math.cos(h)*(n+.14),0,Math.sin(h)*(n+.14)),a.rotation.y=-h,s.add(a)}let o=new N(new Ge(.35,.35,.42,10),We("#7a4c2b"));return s.add(o),e.userData={spin:s,top:t},zt(e)}function x0(i){let e=new Ee;e.position.set(i.x,i.y,i.z);let t=We("#d9a441",.4,{metalness:.3}),n=new N(new Ge(.5,.6,.3,12),We("#7a4c2b"));n.position.y=.15,e.add(n);let s=new Ee;s.position.y=1.2,e.add(s);let r=new N(new Ge(.1,.1,1.2,8),t);r.position.y=-.4,s.add(r);for(let o of[-1,1]){let l=new N(new Pt(.42,.11,8,18),t);l.position.set(o*.5,.35,0),s.add(l)}return e.userData={turn:s},zt(e)}function y0(i){let e=new Ee;e.position.set(i.x,i.y,i.z);let t=new N(new Ge(i.r+.12,i.r+.2,.12,24),We("#7a4c2b"));t.position.y=.04,e.add(t);let n=new N(new Ge(i.r,i.r,.14,24),We("#d9a441",.4,{metalness:.3}));n.position.y=.12,e.add(n);let s=new N(new Pn(i.r*.55,i.r*.75,24),new je({color:"#ffd452",transparent:!0,opacity:.5}));return s.rotation.x=-Math.PI/2,s.position.y=.2,e.add(s),e.userData={top:n,ring:s},zt(e)}function _0(i){let e=new Ee;e.position.set(i.x,i.y,i.z);let t=new at({color:"#4a4766",roughness:1,emissive:"#2a2040",emissiveIntensity:.3,flatShading:!0}),n=[[0,0,0,1.3],[-1.1,-.2,.3,.95],[1.1,-.1,-.2,1],[.3,.7,.2,.9],[-.4,-.5,-.8,.8],[.5,-.4,.9,.85]];for(let[r,o,l,a]of n){let h=new N(new Ci(a,1),t);h.position.set(r,o,l),e.add(h)}let s=new N(new Ge(.06,.02,2.2,5),new je({color:new Re("#fff6a0").multiplyScalar(2.5),toneMapped:!1}));s.position.set(.3,-1.9,.2),s.rotation.z=.25,s.visible=!1,e.add(s);for(let r of[-.35,.35]){let o=new N(new tt(.11,8,6),zn("#ff4da6",2.5));o.position.set(r,.05,1.25),e.add(o)}return e.userData={bolt:s},e}function v0(){let i=new Ee,e=new Ee;e.position.y=2.55,e.rotation.x=-1.1,i.add(e);let t=1.25,n=1,s=1.6,r=.22,o=(S,v,R,b)=>{let M=new bt;M.setAttribute("position",new st([...S,...v,...R],3)),M.computeVertexNormals();let y=new N(M,new Bs({color:b,side:Bt}));return e.add(y),y},l=[0,n,0],a=[0,-s,0],h=[-t,0,0],u=[t,0,0],d=[0,0,-r];o(l,h,d,"#ffcf4a"),o(l,d,u,"#e8442f"),o(h,a,d,"#e8442f"),o(d,a,u,"#ffcf4a");let c=new zs(new bt().setFromPoints([l,h,h,a,a,u,u,l].map(S=>new L(...S))),new ts({color:"#5a3418"}));e.add(c);let f=We("#7a4c2b"),p=new N(new Ge(.03,.03,n+s,5),f);p.position.set(0,(n-s)/2,-r*.5),e.add(p);let x=new N(new Ge(.03,.03,t*2,5),f);x.rotation.z=Math.PI/2,x.position.z=-r*.5,e.add(x);for(let S of[-.5,.5]){let v=new N(new Ge(.012,.012,1.5,4),We("#e8d3a0"));v.position.set(S*.6,1.75,.15),v.rotation.z=-S*.55,i.add(v)}let m=new Ee;m.position.set(0,-s,0),e.add(m);let g=[],T=m;for(let S=0;S<6;S++){let v=new Ee;v.position.y=S?-.32:0,T.add(v);let R=new N(new Ge(.01,.01,.32,3),We("#e8d3a0"));R.position.y=-.16,v.add(R);let b=new N(new en(.09,.22,3),nt(S%2?"#ffcf4a":"#e8442f"));b.rotation.z=Math.PI/2,b.position.y=-.3,v.add(b);let M=b.clone();M.rotation.z=-Math.PI/2,v.add(M),g.push(v),T=v}return i.userData={sail:e,tail:g},i.visible=!1,i}function M0(){let i=new Ee,e=new N(new Ge(1,1,1,20,1,!0),new je({color:"#9cf6ff",transparent:!0,opacity:.18,blending:bn,depthWrite:!1,side:Bt}));e.position.y=.5,i.add(e);let t=[];for(let n=0;n<4;n++){let s=new N(new Pt(1,.05,6,24),new je({color:"#e8fdff",transparent:!0,opacity:.7,blending:bn,depthWrite:!1}));s.rotation.x=Math.PI/2,i.add(s),t.push(s)}return i.userData={tube:e,rings:t},i.visible=!1,i}function Gd(){let i=new Ee,e=new N(new tt(.5,16,10,0,Math.PI*2,0,Math.PI/2),nt("#4fae5c"));e.scale.set(1,.7,1.15),i.add(e);let t=new N(new Pt(.5,.06,6,20),nt("#d9c27a"));t.rotation.x=Math.PI/2,t.scale.set(1,1.15,1),i.add(t);for(let r=0;r<5;r++){let o=new N(new Hn(.12,6),nt("#3a8a48")),l=r/5*Math.PI*2;o.position.set(Math.cos(l)*.25,.3,Math.sin(l)*.28),o.lookAt(o.position.clone().multiplyScalar(3)),i.add(o)}let n=new N(new tt(.2,12,10),nt("#8fd18a"));n.position.set(.62,.12,0),i.add(n);for(let r of[-.08,.08]){let o=new N(new tt(.035,6,4),new je({color:"#1d1530"}));o.position.set(.78,.18,r),i.add(o)}let s=[];for(let[r,o]of[[.3,.5],[.3,-.5],[-.35,.45],[-.35,-.45]]){let l=new N(new tt(.16,8,6),nt("#8fd18a"));l.scale.set(1.4,.35,.7),l.position.set(r,.02,o),i.add(l),s.push(l)}return i.userData={flips:s},zt(i)}function Vd(){let i=new Ee,e=new N(new tt(.3,14,10),nt("#ffffff"));e.scale.set(1.5,.9,.9),i.add(e);let t=new N(new tt(.2,12,10),nt("#ffffff"));t.position.set(.45,.22,0),i.add(t);let n=new N(new en(.07,.28,6),nt("#ffb52e"));n.rotation.z=-Math.PI/2,n.position.set(.72,.2,0),i.add(n);for(let o of[-.09,.09]){let l=new N(new tt(.035,6,4),new je({color:"#1d1530"}));l.position.set(.58,.3,o),i.add(l)}let s=new N(new en(.14,.3,4),nt("#9aa3b5"));s.rotation.z=Math.PI/2,s.position.set(-.55,.05,0),i.add(s);let r=[];for(let o of[-1,1]){let l=new Ee;l.position.set(0,.12,o*.2);let a=new N(new pt(.4,.04,.75),nt("#c8ced8"));a.position.z=o*.38,l.add(a);let h=new N(new pt(.25,.045,.2),nt("#3a3f4a"));h.position.z=o*.72,l.add(h),i.add(l),r.push([l,o])}return i.userData={wings:r},zt(i)}function b0(i){let e=new Ee;e.position.y=i;let t=We("#8a5a33"),n=We("#d9a441",.45,{metalness:.3}),s=new N(new Ge(.62,.68,.14,16),t);s.position.y=.07,e.add(s);let r=new Ee;e.add(r);for(let h=0;h<10;h++){if(h===0||h===1)continue;let u=h/10*Math.PI*2,d=new N(new Ge(.03,.03,1.1,5),n);d.position.set(Math.cos(u)*.58,.68,Math.sin(u)*.58),r.add(d)}let o=new N(new tt(.6,16,8,0,Math.PI*2,0,Math.PI/2),n);o.position.y=1.22,o.scale.y=.5,e.add(o);let l=new N(new Pt(.1,.03,6,12),n);l.position.y=1.6,e.add(l);let a=new Ee;a.position.set(Math.cos(0)*.58,0,Math.sin(0)*.58),e.add(a);for(let h of[0,.63]){let u=new N(new Ge(.03,.03,1.1,5),n);u.position.set(Math.cos(h)*.58-.58,.68,Math.sin(h)*.58),a.add(u)}return e.userData={door:a,bars:r},zt(e)}var yt=i=>document.getElementById(i),yh=new URLSearchParams(location.search),lo=yh.get("mode")==="tv";document.body.className=lo?"tv":"solo";var k0="coastal",E0=Number(yh.get("ch")),hh=[1,2,3].includes(E0)?E0:1,T0=(window.__COOP_REF__||"").trim(),H0=/^[0-9a-f]{7,40}$/.test(T0)?`?ref=${T0}`:"",pE=i=>`/game-assets/public/coop-assets/${i}${H0}`,mE=i=>`/game-assets/public/coop-audio/${i}.mp3${H0}`,Et=Jm({voiceUrl:mE}),Da=-1;function df(){if(Et.unlock()){let i=yt("sound");i&&(i.textContent="\u{1F50A}",i.setAttribute("aria-pressed","true")),Et.preloadChapter((ue==null?void 0:ue.chapter)||1),ue!=null&&ue.voiceId&&Da!==ue.event&&(Da=ue.event,Et.speak(ue.voiceId,ue.speaker))}}window.CPCoopSound=df;yt("sound")&&(yt("sound").onclick=()=>{Et.isEnabled()?(Et.setEnabled(!1),yt("sound").textContent="\u{1F507}",yt("sound").setAttribute("aria-pressed","false")):df()});var Vt=new Po,yi=new $t(40,16/9,.3,400),so=new Wc({antialias:!0,powerPreference:"high-performance"});yt("world").appendChild(so.domElement);var sf=Qm(Vt),rf=a0(so,Vt,yi,{quality:yh.get("quality")||""}),wt={stone:new at({color:"#b7aa9a",roughness:.85}),ruler:new at({color:"#f2c144",roughness:.38}),metal:new at({color:"#8a9ab0",roughness:.5,metalness:.3}),brass:new at({color:"#e6b842",roughness:.4,metalness:.3}),brassOn:new at({color:"#6effb0",emissive:"#22aa66",emissiveIntensity:.9}),spring:new at({color:"#5ce8ff",emissive:"#1e90b8",emissiveIntensity:.65,roughness:.25}),glass:new at({color:"#c8f6ff",emissive:"#3ac8ff",emissiveIntensity:.35,transparent:!0,opacity:.82,roughness:.1,flatShading:!0}),fuse:new at({color:"#ffd94a",emissive:"#ff9d00",emissiveIntensity:1.2}),crystalOff:new at({color:"#ffd452",emissive:"#e69500",emissiveIntensity:.9,roughness:.2}),crystalOn:new at({color:"#fff3b0",emissive:"#ffc23a",emissiveIntensity:3.2,roughness:.2}),mote:new at({color:"#fff08a",emissive:"#ffbb22",emissiveIntensity:2.2,roughness:.15}),peg:new at({color:"#46586e",roughness:.75}),socket:new je({color:"#ffd452",transparent:!0,opacity:.88}),goalLock:new at({color:"#b39a7a",roughness:.6}),goalOpen:new at({color:"#b8fff0",emissive:"#2fe0b0",emissiveIntensity:3}),latch:new at({color:"#e08e36",emissive:"#7a4200",emissiveIntensity:.32,roughness:.4}),latchPin:new at({color:"#68e8ff",emissive:"#1a9ab8",emissiveIntensity:.95}),latchDone:new at({color:"#52e088",emissive:"#18964c",emissiveIntensity:.9}),suction:new je({color:"#5ce8ff",transparent:!0,opacity:.24,side:Bt,depthWrite:!1}),shadow:new je({color:"#060c14",transparent:!0,opacity:.36,depthWrite:!1})},gE=new Hn(.48,16);function of(i=1){let e=new N(gE,wt.shadow);return e.rotation.x=-Math.PI/2,e.scale.setScalar(i),Vt.add(e),e}var xE=[of(1),of(1)],af=of(3.1);af.visible=!1;var yE=new Yc,ys=[new Ee,new Ee],Na=[new Ee,new Ee],mh=[i0(),s0()];mh.forEach((i,e)=>{i.scale.setScalar(1.3),Na[e].add(i)});var Wd=mh.map(i=>{let e=o0(i.userData.color);return Vt.add(e),e});ys[0].add(Na[0]);ys[1].add(Na[1]);Vt.add(ys[0],ys[1]);var ih=[0,1].map(i=>{let e=new N(new tt(1.15,32,20),new Nt({transparent:!0,depthWrite:!1,blending:bn,uniforms:{uA:{value:1}},vertexShader:"varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }",fragmentShader:"uniform float uA; varying vec3 vN; varying vec3 vV; void main(){ float f = pow(1.0 - abs(dot(vN, vV)), 2.2); vec3 c = mix(vec3(0.35,0.9,1.0), vec3(1.0,0.85,1.0), smoothstep(0.6,1.0,f)); gl_FragColor = vec4(c * (0.08 + f * 1.4) * uA, 1.0); }"}));return e.position.y=.95,e.visible=!1,ys[i].add(e),e}),sh=[0,1].map(i=>{let e=new Ee;e.position.y=2.55;for(let t=0;t<3;t++){let n=new N(new yn(.24,0),new je({color:new Re("#ffe875").multiplyScalar(2.2),toneMapped:!1}));n.scale.set(1,1,.45);let s=t/3*Math.PI*2;n.position.set(Math.cos(s)*.62,0,Math.sin(s)*.62),e.add(n)}return e.visible=!1,ys[i].add(e),e}),_E=(()=>{let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,214,120,0.75)"),t.addColorStop(.6,"rgba(255,170,60,0.35)"),t.addColorStop(.93,"rgba(255,150,40,0.18)"),t.addColorStop(1,"rgba(255,150,40,0)"),e.fillStyle=t,e.fillRect(0,0,128,128);let n=new Ai(i);return n.colorSpace=Ft,n})(),Qs=new N(new Hn(1,48),new je({map:_E,transparent:!0,opacity:.8,blending:bn,depthWrite:!1}));Qs.rotation.x=-Math.PI/2;Qs.visible=!1;Vt.add(Qs);var ff=new N(new Pn(.975,1,64),new je({color:"#ffc860",transparent:!0,opacity:.35,blending:bn,depthWrite:!1}));ff.rotation.x=-Math.PI/2;Qs.add(ff);ff.position.z=.001;var uh=m0();Vt.add(uh);var js=g0();js.visible=!1;Vt.add(js);var S0=0,rh=0,w0=!1,Xd=[1,1],fs=[0,1].map(()=>({phase:0,walk:0,sq:1,sqV:0,leanX:0,leanZ:0,lastYaw:0,lastVy:0,wasUp:!1})),dh=v0();ys[0].add(dh);var ro=new N(new Ge(.035,.035,1,5),new at({color:"#e8d3a0"}));ro.visible=!1;Vt.add(ro);var A0=Array.from({length:6},()=>{let i=M0();return Vt.add(i),i}),R0=0,er={turtle:Gd(),gull:Vd()};Vt.add(er.turtle,er.gull);er.turtle.visible=er.gull.visible=!1;var fh=null,La=null,ps="diorama",vE="diorama",qd=-1e9,Ca=0,xw=new L,Js=new L,yw=new L,$s=new L,ME={diorama:40,orbit:40,side:34,top:36,tiny:50,chase:48},bE=1.7,Wn={look:new L,off:new Gs,fov:40},oh=new L,Ia=new L,EE=new L,TE=new L,Yd=new L,Zd=new L,ah=new L,lh=new Gs,ch=new Gs,to=40,Kd=!1,no=0;function C0(i,e,t,n,s){let r=Math.exp(-n*s);Jd.subVectors(i,t),$d.copy(e).addScaledVector(Jd,n).multiplyScalar(s),e.addScaledVector($d,-n).multiplyScalar(r),i.copy(t).add(Jd.add($d).multiplyScalar(r))}var Jd=new L,$d=new L;function SE(){let i=document.getElementById("cine");i&&(i.classList.remove("on"),i.offsetWidth,i.classList.add("on"))}var tr=new Ee,G0=new Ee,gh=l0();gh.scale.setScalar(.95);G0.add(gh);tr.add(G0);var Ua=new N(new en(2.2,7.2,16,1,!0),wt.suction);Ua.rotation.x=-Math.PI/2;Ua.position.set(0,.9,5.2);tr.add(Ua);tr.visible=!1;Vt.add(tr);var lf=[0,1].map(()=>{let i=new Ee;return i.add(new N(new yn(.34),wt.crystalOff)),i.visible=!1,Vt.add(i),i}),wE=new Ge(.09,.14,1,8),AE=new Ge(.3,.36,1,12,1,!0),I0=Array.from({length:8},()=>{let i=new N(wE,new je({color:new Re("#fff6c8").multiplyScalar(3),transparent:!0,opacity:.95,toneMapped:!1})),e=new N(AE,new je({color:"#ffb02e",transparent:!0,opacity:.4,blending:bn,depthWrite:!1}));return i.add(e),i.visible=!1,Vt.add(i),i}),gs=new N(new Ge(.045,.045,1,6),new je({color:"#68ffcf",transparent:!0,opacity:.55}));gs.visible=!1;Vt.add(gs);var RE=new Pt(1,.09,8,24),P0=Array.from({length:4},()=>{let i=new N(RE,new je({color:new Re("#9ff4ff").multiplyScalar(2),transparent:!0,opacity:.85,toneMapped:!1}));return i.rotation.x=Math.PI/2,i.visible=!1,Vt.add(i),i}),CE=new tt(.24,8,6),L0=Array.from({length:12},()=>{let i=new N(CE,new je({color:"#ffe875",transparent:!0,opacity:.65}));return i.visible=!1,Vt.add(i),i}),IE=new Pn(.78,1,20),PE=new Ge(.18,.28,11,8),D0=Array.from({length:4},()=>{let i=new Ee,e=new N(IE,new je({color:"#ff4da6",transparent:!0,opacity:.78,side:Bt}));e.rotation.x=-Math.PI/2,e.position.y=.08;let t=new N(PE,new je({color:"#a8f6ff",transparent:!0,opacity:.92}));return t.position.y=5.5,t.visible=!1,i.add(e,t),i.userData={ring:e,bolt:t,wasStruck:!1},i.visible=!1,Vt.add(i),i}),LE=new yn(.09,0),xh=7,DE=Array.from({length:xh},(i,e)=>{let t=e/xh*Math.PI*2;return new L(Math.cos(t),.6+e%3*.35,Math.sin(t)).normalize()}),N0=Array.from({length:12},()=>{let i=new Ee,e=new je({color:"#ffd36b",toneMapped:!1});for(let t=0;t<xh;t++)i.add(new N(LE,e));return i.userData.mat=e,i.visible=!1,Vt.add(i),i}),NE=new Re,UE=new tt(.16,8,6),zE=new je({color:"#f6e6d0",transparent:!0,opacity:.7,depthWrite:!1}),cf=Array.from({length:12},()=>{let i=new N(UE,zE.clone());return i.visible=!1,i.userData={life:0,vx:0,vz:0},Vt.add(i),i}),jd=0;function FE(i,e,t){for(let n=0;n<6;n++){let s=cf[jd];jd=(jd+1)%cf.length;let r=n/6*Math.PI*2;s.position.set(i,e+.1,t),s.userData.life=1,s.userData.vx=Math.cos(r)*1.6,s.userData.vz=Math.sin(r)*1.6,s.visible=!0}}var pn=0,OE=new Pt(.45,.06,8,16),U0=Array.from({length:4},()=>{let i=new N(OE,new je({color:"#2cc4d6"}));return i.rotation.x=Math.PI/2,i.visible=!1,Vt.add(i),i}),BE={sun:"#ffd452",wave:"#5ce8ff",go:"#8affd8",shrink:"#ffd452",key:"#5ce8ff",kite:"#ffd452",gust:"#5ce8ff"},V0={};for(let i of["sun","wave","go","shrink","key","kite","gust"]){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d"),n=BE[i];if(t.translate(64,64),t.fillStyle="rgba(26,22,48,0.72)",t.beginPath(),t.arc(0,0,58,0,Math.PI*2),t.fill(),t.lineWidth=6,t.strokeStyle=n,t.stroke(),t.fillStyle=n,t.strokeStyle=n,t.lineCap="round",i==="sun"){t.beginPath(),t.arc(0,0,17,0,Math.PI*2),t.fill(),t.lineWidth=7;for(let r=0;r<8;r++){let o=r*Math.PI/4;t.beginPath(),t.moveTo(Math.cos(o)*27,Math.sin(o)*27),t.lineTo(Math.cos(o)*40,Math.sin(o)*40),t.stroke()}}else if(i==="wave"){t.beginPath(),t.moveTo(-13,8),t.quadraticCurveTo(-13,-16,0,-16),t.quadraticCurveTo(13,-16,13,8),t.lineTo(17,12),t.lineTo(-17,12),t.closePath(),t.fill(),t.beginPath(),t.arc(0,15,4,0,Math.PI*2),t.fill(),t.lineWidth=5;for(let r of[26,37])for(let o of[-1,1])t.beginPath(),t.arc(0,0,r,o<0?Math.PI*.75:-Math.PI*.25,o<0?Math.PI*1.25:Math.PI*.25),t.stroke()}else if(i==="shrink")t.beginPath(),t.arc(-16,6,15,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(22,14,7,0,Math.PI*2),t.fill(),t.lineWidth=5,t.beginPath(),t.moveTo(-2,-18),t.quadraticCurveTo(14,-24,20,-6),t.stroke(),t.beginPath(),t.moveTo(20,-6),t.lineTo(12,-10),t.moveTo(20,-6),t.lineTo(23,-15),t.stroke();else if(i==="kite")t.beginPath(),t.moveTo(0,-30),t.lineTo(20,-4),t.lineTo(0,14),t.lineTo(-20,-4),t.closePath(),t.fill(),t.lineWidth=4,t.beginPath(),t.moveTo(0,14),t.quadraticCurveTo(-10,24,4,32),t.stroke();else if(i==="gust"){t.lineWidth=7,t.lineJoin="round";for(let r of[-16,0,16])t.beginPath(),t.moveTo(r-8,8-Math.abs(r)*.3),t.lineTo(r,-6-Math.abs(r)*.3),t.lineTo(r+8,8-Math.abs(r)*.3),t.stroke(),t.beginPath(),t.moveTo(r,-4),t.lineTo(r,26),t.stroke()}else if(i==="key"){t.lineWidth=7;for(let r of[-14,14])t.beginPath(),t.arc(r,-14,11,0,Math.PI*2),t.stroke();t.fillRect(-4,-8,8,38),t.fillRect(4,18,10,6),t.fillRect(4,8,7,5)}else{t.lineWidth=9,t.lineJoin="round";for(let r of[-16,6])t.beginPath(),t.moveTo(-18,r),t.lineTo(0,r+16),t.lineTo(18,r),t.stroke()}let s=new Ai(e);s.colorSpace=Ft,V0[i]=s}function Hi(i,e=.8){let t=new No(new Cr({map:V0[i],transparent:!0,depthWrite:!1,toneMapped:!1}));return t.scale.setScalar(e),t.renderOrder=5,t}var kE={CHOOSE:["sun","wave"],BEAM:["sun"],TOUCH:["sun"],WAVE:["wave"],GO:["go"],HOLD:["sun","wave"],SAVE:["sun","wave"]},ms={sun:Hi("sun",1.1),wave:Hi("wave",1.1),go:Hi("go",1.1),shrink:Hi("shrink",1.1),key:Hi("key",1.1),kite:Hi("kite",1.1),gust:Hi("gust",1.1)},oo=new Ee,W0=new je({color:"#ffd452",transparent:!0,opacity:.92}),za=new N(new en(.32,.65,6),W0);za.rotation.x=Math.PI;za.position.y=1.6;var X0=new je({color:"#ffd452",transparent:!0,opacity:.58,side:Bt}),_h=new N(new Pn(.55,.78,20),X0);_h.rotation.x=-Math.PI/2;_h.position.y=-.35;oo.add(za,_h,ms.sun,ms.wave,ms.go,ms.shrink,ms.key,ms.kite,ms.gust);oo.visible=!1;Vt.add(oo);function HE(i,e){yE.load(pE(i),t=>e(t.scene),void 0,()=>{})}HE("prism-prop.glb",i=>{for(let e of lf)e.clear(),e.add(i.clone())});var _t=new Ee;Vt.add(_t);var q0=-1,Y0="",Ce={platforms:new Map,crystals:new Map,plates:new Map,seesaws:new Map,switches:new Map,latches:new Map,crates:new Map,gears:[],motes:[],enemies:[],sockets:[],goal:null,walls:[],pumps:[],bells:[],mirrors:[],lock:null,storm:null,glyphs:[],keys:[],pads:[],clouds:[],cages:[]};function GE(i,e,t){var o,l;q0=e,Y0=t,sf.setIsles(i.platforms),_t.traverse(a=>{a.isMesh&&a.geometry&&a.geometry.dispose()}),_t.clear();for(let a of[Ce.platforms,Ce.crystals,Ce.plates,Ce.seesaws,Ce.switches,Ce.latches,Ce.crates])a.clear();Ce.gears.length=0,Ce.motes.length=0,Ce.enemies.length=0,Ce.sockets.length=0,Ce.walls.length=0,Ce.pumps.length=0,Ce.bells.length=0,Ce.mirrors.length=0,Ce.lock=Ce.storm=null,Ce.glyphs.length=0,Ce.keys.length=0,Ce.pads.length=0,Ce.clouds.length=0,Ce.cages.length=0,fh=(l=(o=ue==null?void 0:ue.friendEvent)==null?void 0:o.at)!=null?l:null,La=null;for(let a of i.platforms){let h=e0(a,i.platforms);_t.add(h),Ce.platforms.set(a.id,h)}for(let a of i.gears||[]){let h=t0(a);_t.add(h),Ce.gears.push(h)}for(let a of i.motes||[]){let h=new N(new yn(.28,0),wt.mote);h.position.set(a.x,a.y,a.z),_t.add(h),Ce.motes.push(h)}for(let a of i.enemies||[]){let h=r0(a);h.position.set(a.x,a.y,a.z);let u=new N(new Pt(.38,.045,6,14),new je({color:"#ffe875"}));u.rotation.x=Math.PI/2,u.position.y=1.25,u.visible=!1,h.add(u),h.userData.stunRing=u,_t.add(h),Ce.enemies.push(h)}for(let a of i.crystals||[]){let h=new Ee;h.position.set(a.x,a.y,a.z);let u=xs(i,a.x,a.y,a.z)-.03,d=Math.max(.3,a.y-.5-u),c=new N(new Ge(.45,.6,d,10),wt.stone);c.position.y=u+d/2-a.y;let f=new N(new Pt(.5,.06,6,20),wt.brass);f.rotation.x=Math.PI/2,f.position.y=u+d-a.y,h.add(f);let p=new N(new yn(.54),wt.crystalOff);h.add(c,p),h.userData.gem=p,_t.add(h),Ce.crystals.set(a.id,h)}for(let a of i.seesaws||[]){let h=new Ee;h.position.set(a.x,a.y,a.z);let u=new N(new en(.45,.5,4),wt.metal);u.position.y=-.1,h.add(u);let d=new N(new pt(a.w,.18,1.45),wt.ruler);h.add(d),_t.add(h),Ce.seesaws.set(a.id,d)}for(let a of i.switches||[]){let h=new N(new Ge(.55,.65,.35,14),wt.brass);h.position.set(a.x,a.y,a.z),_t.add(h),Ce.switches.set(a.id,h)}for(let a of i.latches||[]){let h=new N(new pt(.68,1.5,1.3),wt.latch);h.position.set(a.x,a.y,a.z),_t.add(h),Ce.latches.set(a.id,h);let u=xs(i,a.x,a.y,a.z)-.03,d=a.y+1.3-u;for(let c of[-1,1]){let f=new N(new pt(.5,d,.5),wt.stone);f.position.set(a.x,u+d/2,a.z+c*1),_t.add(f);let p=new N(new tt(.3,10,8),wt.brass);p.position.set(a.x,u+d+.15,a.z+c*1),_t.add(p)}}for(let a of i.springs||[]){let h=new N(new Ge(a.r*.85,a.r*.95,.3,14),wt.spring);h.position.set(a.x,a.y,a.z),_t.add(h)}for(let a of i.crates||[]){let h=new Ee;if(h.position.set(a.x,a.y,a.z),a.id==="saltTut")for(let u of[-2.4,-.8,.8,2.4]){let d=new N(new Ge(.58,.72,2.1,7),wt.glass);d.position.set(0,.25,u);let c=new N(new yn(.32),wt.fuse);c.position.set(0,.25,u),h.add(d,c)}else{let u=new N(new Ge(.75,.85,1.35,8),wt.glass),d=new N(new yn(.36),wt.fuse);h.add(u,d)}_t.add(h),Ce.crates.set(a.id,h)}if(i.pegWall){let a=i.pegWall,h=a.xMax-a.xMin+1.2,u=a.yMax-a.yMin+1.2;_t.add(c0(a,xs(i,(a.xMin+a.xMax)/2,a.yMin,a.z+.5)-.03))}for(let a of i.pegSockets||[]){let h=new N(new Pt(.46,.07,8,18),wt.socket);h.position.set(a.x,a.y,a.z+.12),_t.add(h),Ce.sockets.push(h)}let n=(a,h,u)=>xs(i,a,h,u)-.03;for(let a of i.walls||[]){if(a.kind==="cages"){let u=new Ee;_t.add(u),Ce.walls.push(u);continue}let h=h0(a,n(a.x,a.y+.3,a.z));_t.add(h),Ce.walls.push(h)}if(i.pool){let a=i.pool,h=new at({color:"#7a4c2b",roughness:.9}),u=Math.round(a.w/1.75);for(let d of[-1,1])for(let c=0;c<=u;c++){let f=new N(new Ge(.16,.2,1.6,7),h);f.position.set(a.x-a.w/2+c*a.w/u,-.5,a.z+d*(a.d/2+.15)),f.castShadow=!0,_t.add(f)}for(let d of[-1,1]){let c=new N(new Ge(.04,.04,a.w,5),new at({color:"#e8d3a0"}));c.rotation.z=Math.PI/2,c.position.set(a.x,.15,a.z+d*(a.d/2+.15)),_t.add(c)}}for(let a of i.pumps||[]){let h=u0(a,n(a.x,a.y+.3,a.z));_t.add(h),Ce.pumps.push(h)}for(let a of i.bells||[]){let h=-2.5;for(let d of i.platforms){let c=d.y+d.h/2;c<=a.y+.35&&Math.abs(a.x-d.x)<=d.w/2&&Math.abs(a.z-d.z)<=d.d/2&&c>h&&(h=c)}let u=d0(a,h);u.userData.pivot.position.y=Math.max(1.85,a.y-h+.3),_t.add(u),Ce.bells.push(u)}let s=i.mirrorRig;if(s){let a=n(s.padX,s.y,s.padZ);_t.add(p0(s,a));for(let h of s.mirrors){let u=f0(h,s.y,n(h.x,s.y,h.z));_t.add(u),Ce.mirrors.push(u)}Ce.lock=Hd(s.lock,s.y,n(s.lock.x,s.y,s.lock.z),!1),_t.add(Ce.lock),Ce.storm=Hd(s.storm,s.y,n(s.storm.x,s.y,s.storm.z),!0),_t.add(Ce.storm)}for(let a of i.cages||[]){let h=n(a.x,.6,a.z),u=b0(h);u.position.x=a.x,u.position.z=a.z,u.rotation.y=-Math.PI/2+(a.z<0?.5:-.5);let d=a.id==="turtle"?Gd():Vd();d.scale.setScalar(.75),d.position.y=.2+(a.id==="gull"?.25:0),d.rotation.y=Math.PI/2,u.add(d),_t.add(u),Ce.cages.push({g:u,pet:d,id:a.id,x:a.x,z:a.z,y0:u.position.y,sweep:0});let c=Hi(a.by==="stitch"?"sun":"wave",.62);c.position.set(a.x,h+2.3,a.z),c.userData.y0=h+2.3,c.userData.done=()=>!!ue.friend,_t.add(c),Ce.glyphs.push(c)}for(let a of i.clouds||[]){let h=_0(a);_t.add(h),Ce.clouds.push(h)}for(let a of i.keys||[]){let h=x0(a);_t.add(h),Ce.keys.push(h)}for(let a of i.pads||[]){let h=y0(a);_t.add(h),Ce.pads.push(h)}let r=(a,h,u,d,c)=>{let f=Hi(a,.62);f.position.set(h,u,d),f.userData.y0=u,f.userData.done=c,_t.add(f),Ce.glyphs.push(f)};if((i.walls||[]).forEach((a,h)=>{a.breakBy&&r(a.breakBy==="patch"?"wave":"sun",a.x,n(a.x,a.y+.3,a.z)+3,a.z,u=>u.walls[h].open)}),(i.pumps||[]).forEach(a=>r("wave",a.x,n(a.x,a.y+.3,a.z)+2.4,a.z,null)),(i.bells||[]).forEach((a,h)=>r("wave",a.x,a.y+1,a.z,u=>u.bells[h].rung)),s&&(s.mirrors.forEach(a=>r("wave",a.x,s.y+1.3,a.z,h=>h.mirrorRig.lock.lit)),r("sun",s.padX,n(s.padX,s.y,s.padZ)+1.6,s.padZ,a=>a.mirrorRig.lock.lit)),(i.keys||[]).forEach(a=>r("key",a.x,a.y+2.6,a.z,null)),(i.crystals||[]).forEach((a,h)=>r("sun",a.x,a.y+1.3,a.z,u=>u.crystals[h].charged)),(i.crates||[]).forEach((a,h)=>r("wave",a.x,a.y+1.6,a.z,u=>u.crates[h].broken)),i.goal){let a=new N(new Pt(1.25,.16,10,22),wt.goalLock);a.position.set(i.goal.x,i.goal.y+1.25,i.goal.z),_t.add(a),Ce.goal=a}}function VE(i,e){if(!e)return i;if(e.compact){if(!(i!=null&&i.level)||i.chapter!==e.chapter)return i}else return e;if(i.variant=e.variant||i.variant||"coastal",i.synergy=!!e.synergy,i.phase=e.phase,i.paused=e.paused,i.event=e.event,i.call=e.call,i.story=e.story,i.speaker=e.speaker,i.voiceId=e.voiceId,i.objective=e.objective,i.nails=e.nails,i.beams=e.beams,i.waves=e.waves,i.trails=e.trails,i.pings=e.pings,i.sparks=e.sparks,e.fx&&(i.fx=e.fx),e.players&&i.players)for(let m=0;m<e.players.length;m++)i.players[m]&&Object.assign(i.players[m],e.players[m]);let t=new Set(e.activePlats||[]);for(let m of i.level.platforms)m.active=t.has(m.id);let n=i.level.crystals||[];if(e.crystals)for(let m=0;m<n.length;m++)n[m].charged=!!e.crystals[m];let s=i.level.seesaws||[];if(e.seesaws)for(let m=0;m<s.length;m++)s[m].tilt=e.seesaws[m];let r=i.level.switches||[];if(e.switches)for(let m=0;m<r.length;m++)r[m].triggered=!!e.switches[m];let o=i.level.latches||[];if(e.latches)for(let m=0;m<o.length;m++){let g=e.latches[m];g&&(o[m].pinned=!!g[0],o[m].locked=!!g[1],o[m].phase=g[2])}let l=i.level.crates||[];if(e.crates)for(let m=0;m<l.length;m++)l[m].broken=!!e.crates[m];let a=i.level.gears||[];if(e.gears)for(let m=0;m<a.length;m++)a[m].angle=e.gears[m];let h=i.level.motes||[];if(e.motes)for(let m=0;m<h.length;m++)h[m].taken=!!e.motes[m];let u=i.level.enemies||[];if(e.enemies)for(let m=0;m<u.length;m++){let g=e.enemies[m];g&&(u[m].x=g[0],u[m].y=g[1],u[m].z=g[2],u[m].facing=g[3],u[m].state=g[4])}let d=i.level.walls||[];if(e.walls)for(let m=0;m<d.length;m++)d[m].open=!!e.walls[m];e.liftTimer!=null&&(i.level.liftTimer=e.liftTimer);let c=i.level.mirrorRig;if(c&&e.mirrors)for(let m=0;m<c.mirrors.length;m++)c.mirrors[m].o=e.mirrors[m];c&&e.mirrorLock&&(c.lock.lit=!!e.mirrorLock[0],c.storm.tripped=!!e.mirrorLock[1]);let f=i.level.bells||[];if(e.bells)for(let m=0;m<f.length;m++)f[m].rung=!!e.bells[m];e.wind!=null&&(i.level.windTimer=e.wind);let p=i.level.clouds||[];if(e.clouds)for(let m=0;m<p.length;m++)p[m].gone=!!e.clouds[m];e.gusts&&(i.level.gusts=e.gusts),e.glideFails!=null&&i.level.glide&&(i.level.glide.fails=e.glideFails);let x=i.level.pads||[];if(e.pads)for(let m=0;m<x.length;m++)x[m].done=!!e.pads[m];return i.friend=e.friend,i.friendUsed=e.friendUsed,i.friendEvent=e.friendEvent,i.view=e.view,i.viewAt=e.viewAt,i.viewDir=e.viewDir,i.chase=e.chase,i.level.goal&&(i.level.goal.unlocked=!!e.goalOpen),e.boss&&i.level.boss&&Object.assign(i.level.boss,e.boss),i}var ao=0,Z0=lo,Sn=Ld([{id:"solo-lumen",name:"Lumen"}],hh,k0),ue=$c(Sn),hf=-1;function WE(){Wm(Sn,"coastal"),ue.variant="coastal"}var XE=()=>{};function K0(){ao=1-ao;for(let i=0;i<2;i++)Sn.players[i].bot=i!==ao,Sn.players[i].input=zi(),Sn.players[i].lastInput=-100;ph==null||ph.reset(!0)}var ph=lo?null:Km(i=>{if(i.t==="coop:quit"){location.href="/";return}if(i.t==="coop:variant")return;let e=Sn.players[ao];e&&Xm(Sn,e.id,i)},{onSwap:K0,onVariant:XE}),uf=!1;if(lo)window.addEventListener("message",i=>{var e;i.source!==parent||i.origin!==location.origin||((e=i.data)==null?void 0:e.t)==="coop:state"&&i.data.g&&(ue=VE(ue,i.data.g))}),parent.postMessage({t:"coop:ready"},location.origin);else{for(let e of document.querySelectorAll("[data-ch]"))e.classList.toggle("on",Number(e.dataset.ch)===hh),e.onclick=()=>{hh=Number(e.dataset.ch);for(let t of document.querySelectorAll("[data-ch]"))t.classList.toggle("on",t===e)};WE();let i=()=>{Sn=Ld([{id:"solo-lumen",name:"Lumen"}],hh,k0),ao=0,Sn.players[0].bot=!1,Sn.players[1].bot=!0,ue=$c(Sn),Da=-1,hf=-1,df(),Z0=!0,uf=!1,yt("help").style.display="none"};yt("begin").textContent="Start Adventure",yt("begin").onclick=i,(window.__COOP_AUTOSTART__||yh.get("autostart")==="1")&&(window.__COOP_AUTOSTART__=!1,i()),yt("swap").onclick=K0,yt("exit").onclick=()=>{location.href="/"}}function J0(){let i=yt("world").clientWidth,e=yt("world").clientHeight;!i||!e||(so.setPixelRatio(Math.min(window.devicePixelRatio||1,1.25)),so.setSize(i,e,!1),rf.setSize(i*so.getPixelRatio(),e*so.getPixelRatio()),yi.aspect=i/e,yi.updateProjectionMatrix())}new ResizeObserver(J0).observe(yt("world"));J0();var z0=performance.now(),Qd=0,F0=[!1,!1],O0=[!0,!0],ef=[0,0],dt=[new L(-11.5,.6,-1.3),new L(-11.5,.6,1.3)],io=[0,0],tf=0,Pa=new L(-8,6,12),Fi=new L(-9,1.5,0),_w=new L,vw=new L,Oi=new L,Bi=new L,ki=new L,nf=new L(0,1,0);function B0(i,e,t){let n=(e-i+Math.PI)%(Math.PI*2)-Math.PI;return n<-Math.PI&&(n+=Math.PI*2),i+n*t}var qE={lumen:"LUMEN",tide:"TIDE",boss:"TEMPEST-9"},YE={lumen:"#ffd452",tide:"#5ce8ff",both:"#68ffcf"},mn={chapter:"",call:"",story:"",speaker:"",objLabel:"",objWho:"",variant:""},Tn={beam:0,wave:0,spring:0,dash:0,mote:0,ko:0};function xs(i,e,t,n){let s=-2.5;if(!(i!=null&&i.platforms))return s;for(let r of i.platforms){if(r.active===!1)continue;let o=r.y+r.h/2;o<=t+.35&&Math.abs(e-r.x)<=r.w/2+.35&&Math.abs(n-r.z)<=r.d/2+.35&&o>s&&(s=o)}for(let r of i.gears||[]){let o=r.y+.22;o<=t+.35&&Math.hypot(e-r.x,n-r.z)<=r.r+.25&&o>s&&(s=o)}return s+.03}function $0(i){var v,R,b,M,y,w,I,P,U,q,ne,H,j,J,le,ye,Me,ve,re;let e=Math.min(.1,(i-z0)/1e3);if(no>0&&(no-=e,e*=.06),z0=i,!lo&&Z0){Qd+=e;let D=0;for(;Qd>=1/60&&D++<6;)Zm(Sn,1/60),Qd-=1/60;ue=$c(Sn);let z=Sn.players[ao];if(ph.update(ue,{id:z.id,isHost:!1}),ue.phase==="victory"&&!uf){uf=!0;let se=yt("help");if(se){se.querySelector("strong").textContent="Starlight Beacon Restored!";let G=ue.players.reduce((ce,ae)=>{var we;return ce+(((we=ae.stats)==null?void 0:we.combos)||0)},0);se.querySelector("span").innerHTML=`You calmed <b>Tempest-9</b> in <b>${Math.round(ue.time||0)}s</b> with <b>${G}</b> co-op combos! Play again or pick a chapter:`,yt("begin").textContent="Play Again",se.style.display="flex"}}}let t="coastal";ue.level&&(q0!==ue.chapter||Y0!==t)&&(GE(ue.level,ue.chapter,t),Et.preloadChapter(ue.chapter)),sf.update(i/1e3);let n=ue.chapterTitle||"Lumen & Tide";mn.chapter!==n&&(mn.chapter=n,yt("chapterLabel").textContent=n,mn.chapterAt=i),yt("hud").classList.toggle("quiet",i-(mn.chapterAt||0)>3500);let s=ue.call||"";mn.call!==s&&(mn.call=s,yt("call").textContent=s);let r=ue.story||"";yt("storyText")&&mn.story!==r&&(mn.story=r,yt("storyText").textContent=r);let o=ue.speaker||"lumen";yt("speakerTag")&&mn.speaker!==o&&(mn.speaker=o,yt("speakerTag").textContent=qE[o]||"LUMEN",yt("speakerTag").className=o);let l=ue.objective;if(yt("objPill")){let D=(l==null?void 0:l.label)||"",z=(l==null?void 0:l.who)||"both";(mn.objLabel!==D||mn.objWho!==z)&&(mn.objLabel=D,mn.objWho=z,D?(yt("objPill").textContent=D,yt("objPill").className=z,yt("objPill").style.display=""):yt("objPill").style.display="none")}let a=((v=ue.level)==null?void 0:v.motes)||[],h=`${a.filter(D=>D.taken).length} / ${a.length}`;if(yt("moteCount")&&mn.motes!==h&&(mn.motes=h,yt("moteCount").querySelector("b").textContent=h),l&&ue.phase!=="victory"){oo.visible=!0,oo.position.set(l.x,l.y,l.z),za.position.y=1.55+Math.sin(i*.006)*.24,za.rotation.y=i*.0028,_h.scale.setScalar(.85+Math.sin(i*.007)*.2);let D=YE[l.who]||"#68ffcf";W0.color.set(D),X0.color.set(D);let z=ce=>{var ae;return(ae=ue.players[ce])==null?void 0:ae.power},se=(kE[l.action]||[]).map(ce=>ce==="sun"?{shrink:"shrink",kite:"kite"}[z(0)]||ce:ce==="wave"&&{windup:"key",gust:"gust"}[z(1)]||ce),G=1.1*(1+Math.max(0,Math.sin(i*.008))*.12);["sun","wave","go","shrink","key","kite","gust"].forEach(ce=>{let ae=ms[ce],we=se.indexOf(ce);ae.visible=we>=0,we>=0&&(ae.position.set(se.length>1?we?.65:-.65:0,2.25+Math.sin(i*.006)*.2,0),ae.scale.setScalar(G))})}else oo.visible=!1;if(Et.setMode(ue.phase==="victory"?"victory":ue.chapter===3?"boss":"explore"),ue.fx&&(ue.fx.beam>Tn.beam&&Et.play("beam"),ue.fx.wave>Tn.wave&&Et.play("wave"),ue.fx.spring>Tn.spring&&Et.play("spring"),(ue.fx.dash||0)>Tn.dash&&Et.play("dash"),(ue.fx.mote||0)>Tn.mote&&Et.play("mote"),(ue.fx.gust||0)>(Tn.gust||0)&&Et.play("dash"),Tn.gust=ue.fx.gust||0,(ue.fx.ko||0)>Tn.ko&&(Et.play("ko"),pn=Math.max(pn,.18),no=.07),Tn.beam=ue.fx.beam,Tn.wave=ue.fx.wave,Tn.spring=ue.fx.spring,Tn.dash=ue.fx.dash||0,Tn.mote=ue.fx.mote||0,Tn.ko=ue.fx.ko||0),ue.event!==hf){hf=ue.event,Et.isEnabled()&&Da!==ue.event&&(Da=ue.event,Et.speak(ue.voiceId,ue.speaker));let D=ue.call||"";/restored|victory/i.test(D)?Et.play("victory"):/core struck/i.test(D)?(Et.play("bossHit"),Et.play("impact"),pn=.45,no=.11):/blinded/i.test(D)?Et.play("blind"):/shattered/i.test(D)?Et.play("shatter"):/recalled/i.test(D)?Et.play("recall"):/geyser/i.test(D)?Et.play("spring"):/raised|lowered|recovered|complete|sun-bridge/i.test(D)?Et.play("switch"):/over here/i.test(D)&&Et.play("ping")}if(ue.level){for(let E of ue.level.platforms){let X=Ce.platforms.get(E.id);if(!X)continue;if(X.userData.spins)for(let _ of X.userData.spins)_.rotation.y+=e*_.userData.spin;let ee=E.active!==!1;if(E.kind==="cog"){let _=X.userData;_.k=((R=_.k)!=null?R:0)+((ee?1:0)-((b=_.k)!=null?b:0))*(1-Math.exp(-8*e)),_.spin.position.y=_.top-.18-(1-_.k)*.9,_.spin.rotation.y+=e*2.2*_.k;continue}if(E.kind==="bump"){let _=X.userData;_.k=((M=_.k)!=null?M:0)+((ee?1:0)-((y=_.k)!=null?y:0))*(1-Math.exp(-9*e)),_.body.position.y=E.y+E.h/2-1-(1-_.k)*1.2+Math.sin(i*.006)*.04,_.cap.visible=_.k>.6,_.cap.position.y=E.y+E.h/2+.01+Math.sin(i*.006)*.04,_.body.scale.x=_.sx*(1+Math.sin(i*.004+E.x)*.03),_.body.scale.z=_.sz*(1+Math.cos(i*.0047+E.x)*.03),_.foam&&(_.foam.rotation.z=i*6e-4,_.foam.scale.setScalar(1+Math.sin(i*.005)*.04),_.foam.visible=_.k>.5),_.spray&&_.spray.forEach((F,V)=>{let ie=(i*.0012+V*.37)%1;F.position.y=_.cap.position.y+.05+Math.sin(ie*Math.PI)*.35,F.scale.setScalar((1-ie)*.9+.1),F.visible=_.k>.6});continue}if(E.kind==="float"){let _=X.userData.rise=((w=X.userData.rise)!=null?w:0)+((ee?1:0)-((I=X.userData.rise)!=null?I:0))*(1-Math.exp(-6*e));X.position.y=(1-_)*-.85+Math.sin(i*.003+E.x)*.05,X.rotation.z=Math.sin(i*.002+E.x)*.03*(1-_*.5);continue}if(E.dark){let _=X.userData;_.k=((P=_.k)!=null?P:0)+((ee?1:0)-((U=_.k)!=null?U:0))*(1-Math.exp(-8*e)),_.mat.opacity=.22+_.k*.73,_.mat.emissiveIntensity=.25+_.k*.6+(E.lit?.3:0),_.mat.depthWrite=_.k>.6,_.rune.material.opacity=E.lit?.95:.3+_.k*.5;continue}ee&&!X.visible&&(X.userData.onAt=i),X.visible=ee;let A=X.userData.planks;if(A&&ee){let _=(i-(X.userData.onAt||0))/1e3;for(let F=0;F<A.length;F++){let V=kt((_-F*.06)/.35,0,1),ie=1-Math.pow(1-V,3);A[F].scale.set(1,1,Math.max(.001,ie)),A[F].position.y=A[F].userData.y0-(1-ie)*.6+Math.sin(i*.002+F*.6)*.02}}}let D=ue.level.gears||[];for(let E=0;E<Ce.gears.length;E++)D[E]&&(Ce.gears[E].rotation.y=-D[E].angle);let z=ue.level.motes||[];for(let E=0;E<Ce.motes.length;E++){let X=Ce.motes[E],ee=z[E];X&&ee&&(X.visible=!ee.taken,X.rotation.y=i*.003+E,X.position.y=ee.y+Math.sin(i*.004+E)*.16)}let se=ue.level.enemies||[];for(let E=0;E<Ce.enemies.length;E++){let X=Ce.enemies[E],ee=se[E];if(!(!X||!ee)&&(X.visible=ee.state!=="ko"&&ee.state!=="hidden",X.visible)){let A=ee.state==="patrol"?Math.abs(Math.sin(i*.014+E))*.09:0;X.position.set(ee.x,ee.y+A,ee.z),X.rotation.y=-ee.facing,X.rotation.z=ee.state==="stunned"?Math.PI:Math.sin(i*.014+E)*.08,X.userData.spinPart&&(X.userData.spinPart.rotation.y=i*(ee.state==="stunned"?.002:.012)),X.userData.stunRing&&(X.userData.stunRing.visible=ee.state==="stunned",X.userData.stunRing.rotation.z=i*.01)}}for(let E of ue.level.crystals||[]){let X=Ce.crystals.get(E.id);X&&X.userData.gem&&(X.userData.gem.material=E.charged?wt.crystalOn:wt.crystalOff,X.userData.gem.rotation.y=i*.0022,X.userData.gem.position.y=Math.sin(i*.004)*.1)}for(let E of ue.level.seesaws||[]){let X=Ce.seesaws.get(E.id);X&&(X.rotation.z=E.tilt*.34)}for(let E of ue.level.switches||[]){let X=Ce.switches.get(E.id);X&&(X.material=E.triggered?wt.brassOn:wt.brass)}for(let E of ue.level.latches||[]){let X=Ce.latches.get(E.id);X&&(X.position.y=E.y+(E.pinned||E.locked?0:Math.sin(E.phase)*.45),X.material=E.locked?wt.latchDone:E.pinned?wt.latchPin:wt.latch)}for(let E of ue.level.crates||[]){let X=Ce.crates.get(E.id);X&&(X.visible=!E.broken)}for(let E of Ce.glyphs){let X=E.userData.done?!!E.userData.done(ue.level):!1,ee=l&&ue.phase!=="victory"&&Math.hypot(E.position.x-l.x,E.position.z-l.z)<1.6;E.visible=!X&&!ee,X||(E.position.y=E.userData.y0+Math.sin(i*.003+E.userData.y0*3)*.08)}let G=ue.chase;if(rh+=((G&&G.active?1:0)-rh)*(1-Math.exp(-3*e)),js.visible=rh>.02,js.visible&&(js.position.set(G?G.waveX:js.position.x,-.75-(1-rh)*6,0),js.userData.foam.forEach((E,X)=>{E.rotation.set(i*.002+X,i*.003,0),E.position.y+=Math.sin(i*.01+X)*.01})),G&&G.caught>S0){pn=Math.max(pn,.6),no=.09,Et.play("wave");let E=yt("flash");E&&(E.classList.remove("on"),E.offsetWidth,E.classList.add("on"))}S0=G?G.caught:0,G&&G.active&&!w0&&(Et.play("thunder"),pn=Math.max(pn,.35)),w0=!!(G&&G.active);let ce=ue.level.walls||[];for(let E=0;E<Ce.walls.length;E++){let X=Ce.walls[E],ee=ce[E],A=X.userData;if(ee){if(A.slide?(A.slide.position.y+=((ee.open?-2.7:0)-A.slide.position.y)*(1-Math.exp(-5*e)),A.slide.visible=A.slide.position.y>-2.6):(ee.kind==="ice"||ee.kind==="dark"||ee.kind==="rock")&&(A.gone=((q=A.gone)!=null?q:0)+((ee.open?1:0)-((ne=A.gone)!=null?ne:0))*(1-Math.exp(-7*e)),X.visible=A.gone<.97,X.scale.set(1,Math.max(.01,1-A.gone),1),A.puffs&&A.puffs.forEach((_,F)=>{_.position.y+=Math.sin(i*.002+F)*.002,_.scale.setScalar(1+Math.sin(i*.003+F*1.3)*.08+A.gone)})),A.bar&&(A.bar.rotation.y+=((ee.open?Math.PI/2:0)-A.bar.rotation.y)*(1-Math.exp(-6*e))),ee.kind==="clock"&&(A.gone=((H=A.gone)!=null?H:0)+((ee.open?1:0)-((j=A.gone)!=null?j:0))*(1-Math.exp(-4*e)),X.position.y=((J=A.y0)!=null?J:A.y0=X.position.y)-A.gone*3.6,X.visible=A.gone<.98),A.hand&&(A.hand.rotation.x=i*8e-4),A.jamGear&&(A.jamGear.visible=!(ue.friend==="gull"&&ue.friendUsed)),A.jamGear){let _=(ue.level.windTimer||0)>0;A.jamGear.position.y+=((_?1.3:.4)-A.jamGear.position.y)*(1-Math.exp(-8*e)),A.jamGear.rotation.x+=_?e*6:0}A.curtain&&(A.curtain.material.opacity=.3+Math.sin(i*.004+E)*.1,A.sigil.rotation.y=i*.002)}}let ae=ue.level.windTimer||0;(ue.level.clouds||[]).forEach((E,X)=>{var _,F;let ee=Ce.clouds[X];if(!ee)return;let A=ee.userData;A.k=((_=A.k)!=null?_:1)+((E.gone?0:1)-((F=A.k)!=null?F:1))*(1-Math.exp(-5*e)),ee.visible=A.k>.03,ee.scale.setScalar(A.k),ee.position.y=E.y+Math.sin(i*.0012+X)*.25,A.bolt.visible=!E.gone&&Math.sin(i*.004+X*2.1)>.93});let we=ue.level.gusts||[];for(let E=0;E<A0.length;E++){let X=A0[E],ee=we[E];if(X.visible=!!ee,!ee)continue;let A=xs(ue.level,ee.x,ee.y+1,ee.z),_=Math.max(A,ee.y-3),F=7;X.position.set(ee.x,_,ee.z),X.userData.tube.scale.set(ee.r,F,ee.r),X.userData.tube.position.y=F/2,X.userData.tube.material.opacity=.18*Math.min(1,ee.ttl/.3),X.userData.rings.forEach((V,ie)=>{let be=(i*.0012+ie/4)%1;V.position.y=be*F,V.scale.setScalar(ee.r*(.7+be*.4)),V.material.opacity=.7*(1-be)*Math.min(1,ee.ttl/.3)})}let Se=((le=ue.level.glide)==null?void 0:le.fails)||0;if(Se>R0){pn=Math.max(pn,.6),no=.09,Et.play("wave");let E=yt("flash");E&&(E.classList.remove("on"),E.offsetWidth,E.classList.add("on"))}R0=Se;let Y=ue.chase;for(let E of Ce.cages){let X=ue.friend===E.id,ee=ue.friend&&!X;E.g.userData.door.rotation.y+=((X?-1.7:0)-E.g.userData.door.rotation.y)*(1-Math.exp(-6*e)),X&&(E.pet.visible=!1),ue.friend||(E.pet.rotation.z=Math.sin(i*.006+E.x)*.08,E.id==="gull"&&E.pet.userData.wings.forEach(([A,_])=>{A.rotation.x=_*Math.sin(i*.02)*.4})),ee&&Y&&Y.waveX>E.x-1.5&&(E.sweep=Math.min(1,E.sweep+e*.9)),E.sweep>0&&(E.g.position.set(E.x+E.sweep*6,E.y0+Math.sin(E.sweep*Math.PI)*1.2-E.sweep*E.sweep*3,E.z+E.sweep*2.5),E.g.rotation.z=-E.sweep*4,E.g.visible=E.sweep<.98)}let me=ue.friendEvent;me&&me.at!==fh&&(fh!==void 0&&(La={...me,t0:i}),fh=me.at);for(let E of["turtle","gull"])er[E].visible=!1;let W=La,B=W?er[W.who]:null;if(W&&B){let E=(i-W.t0)/1e3,X=W.kind==="freed"?2:3;if(E>X)La=null;else{B.visible=!0,B.scale.setScalar(1);let ee=()=>{var A;return(A=B.userData.wings)==null?void 0:A.forEach(([_,F])=>{_.rotation.x=F*Math.sin(i*.03)*.7})};if(W.kind==="freed")if(W.who==="gull")B.position.set(W.x+E*3,W.y+.3+E*E*2.5,W.z+E*1.5),B.rotation.set(0,-.4,.3),ee();else{let A=Math.min(1,E/1.2);B.position.set(W.x+A*.6,W.y-.6+Math.sin(A*Math.PI)*1-(E>1.2?(E-1.2)*2.5:0),W.z+A*3),B.rotation.set(0,-Math.PI/2,0)}else if(W.kind==="peck"){let A=Math.min(1,E/.9),_=Math.max(0,E-2.1);B.position.set(W.x-5*(1-A)-.6+_*4,W.y+4*(1-A)*(1-A)+_*_*5,W.z+2*(1-A)),B.rotation.set(0,0,E>.9&&E<2.1?-.4+Math.abs(Math.sin((E-.9)*8))*.5:.2),(E<.9||E>2.1)&&ee()}else if(W.kind==="catch"){let A=Math.min(1,E/.5),_=Math.max(0,E-2.2);B.scale.setScalar(2.8),B.position.set(W.x+2.5+Math.min(E,1.2)*5,-1.7+A*1.05-_*1.5,W.z),B.rotation.set(0,-Math.PI/2,Math.sin(E*3)*.05)}}}if(ue.phase==="victory"&&ue.friend&&!La){let E=er[ue.friend],X=ue.players[0];if(E.visible=!0,E.scale.setScalar(1),ue.friend==="gull"){let ee=i*.0015;E.position.set(X.x+Math.cos(ee)*2.2,X.y+3.2+Math.sin(i*.003)*.3,X.z+Math.sin(ee)*2.2),E.rotation.set(0,-ee-Math.PI/2+Math.PI,.35),E.userData.wings.forEach(([A,_])=>{A.rotation.x=_*Math.sin(i*.02)*.5})}else E.position.set(X.x+1.6,xs(ue.level,X.x+1.6,X.y+1,X.z+.8)+.05+Math.abs(Math.sin(i*.006))*.25,X.z+.8),E.rotation.set(0,-.6,0)}for(let E of Ce.keys)E.userData.turn.rotation.y+=e*(ae>0?5:.3);(ue.level.pads||[]).forEach((E,X)=>{var A;let ee=(A=Ce.pads[X])==null?void 0:A.userData;ee&&(ee.top.position.y+=((E.done?.04:.12)-ee.top.position.y)*(1-Math.exp(-10*e)),ee.ring.material.opacity=E.done?.95:.35+Math.sin(i*.005+X)*.15,ee.ring.material.color.set(E.done?"#8affd8":"#ffd452"))});let Q=ue.level.liftTimer||0;for(let E of Ce.pumps)E.userData.wheel.rotation.z+=e*(Q>0?9:.4),E.userData.gem.material.emissiveIntensity=Q>0?3+Math.sin(i*.02):1;let $=ue.level.bells||[];for(let E=0;E<Ce.bells.length;E++){let X=Ce.bells[E].userData,ee=$[E];if(!ee)continue;ee.rung&&!X.rungAt&&(X.rungAt=i),ee.rung||(X.rungAt=0);let A=X.rungAt?(i-X.rungAt)/1e3:99;X.pivot.rotation.z=Math.sin(A*14)*.5*Math.exp(-A*1.4)+Math.sin(i*.0015+E)*.04,X.bell.material.emissiveIntensity=ee.rung?.9+Math.sin(i*.004)*.2:0}let he=ue.level.mirrorRig;if(he){for(let ee=0;ee<Ce.mirrors.length;ee++){let A=Ce.mirrors[ee].userData.turn,_=kd(he.mirrors[ee].o);A.rotation.y+=(_-A.rotation.y)*(1-Math.exp(-10*e))}let E=Ce.lock.userData.gem,X=Ce.storm.userData.gem;E.rotation.y=i*.0015,X.rotation.y=-i*.0015,E.material.emissiveIntensity=he.lock.lit?3:.6,X.material.emissiveIntensity=he.storm.tripped?2+Math.sin(i*.015)*1:.6,X.material.emissive.set(he.storm.tripped?"#ff2e6e":"#8a3cff")}let ge=.9+Math.sin(i*.006)*.16;for(let E of Ce.sockets)E.scale.setScalar(ge);Ce.goal&&ue.level.goal&&(Ce.goal.material=ue.level.goal.unlocked?wt.goalOpen:wt.goalLock,Ce.goal.rotation.y=i*.0014);let xe=ue.level.boss,Fe=!!xe&&xe.state!=="defeated";if(tr.visible=Fe,af.visible=Fe,yt("bossBar").hidden=!xe,xe){yt("bossFill").style.width=`${Math.round(xe.hp/xe.maxHp*100)}%`,tf=B0(tf,xe.angle,1-Math.exp(-14*e)),tr.position.set(xe.x,xe.y+(xe.state==="hurt"?Math.sin(i*.04)*.18:0),xe.z),tr.rotation.y=tf,gh.userData.gear.rotation.z=i*.002;let E=gh.userData.core;(Me=(ye=E.userData).y0)!=null||(ye.y0=E.position.y),E.position.y+=(E.userData.y0+(((ve=xe.coreY)!=null?ve:2.35)-2.35)/.95-E.position.y)*(1-Math.exp(-4*e)),E.scale.setScalar((xe.awake===!1?.6:1)*(1+Math.sin(i*.012)*.12)),af.position.set(xe.x,.06,xe.z),Ua.visible=!!xe.suctionActive&&xe.state==="sweep",Ua.rotation.z=i*.008}let Ve=(xe==null?void 0:xe.hazards)||[];for(let E=0;E<D0.length;E++){let X=D0[E],ee=Ve[E];if(X.visible=!!ee,ee){X.position.set(ee.x,.05,ee.z);let A=1-Math.max(0,ee.ttl/1.35);X.userData.ring.scale.setScalar(ee.r*(.55+A*.45)),X.userData.ring.material.color.set(ee.struck?"#a8f6ff":"#ff4da6"),ee.struck&&!X.userData.wasStruck&&(Et.play("thunder"),pn=Math.max(pn,.25)),X.userData.wasStruck=!!ee.struck,X.userData.bolt.visible=!!ee.struck}else X.userData.wasStruck=!1}let Be=xe==null?void 0:xe.big;if(uh.visible=!!Be,Be){let E=Be.ttl<.8,X=uh.userData;uh.position.set(Be.x,xs(ue.level,Be.x,3,Be.z)+.04,Be.z);let ee=1+Math.sin(i*(E?.06:.012))*.06;X.ring.scale.setScalar(Be.r*ee),X.fill.scale.setScalar(Be.r*(E?1:.6));let A=E?"#ffffff":"#ff4da6";X.ring.material.color.set(A),X.fill.material.opacity=E?.45:.22,X.arrow.position.y=3.2+Math.sin(i*.01)*.25}}let u=lo?1-Math.exp(-18*e):1;for(let D=0;D<2;D++){let z=ue.players[D],se=ys[D],G=Na[D],ce=xE[D];if(!z)continue;z.vy>7.5&&!F0[D]&&Et.play("jump"),F0[D]=z.vy>7.5,z.grounded&&!O0[D]&&(Et.play("land"),ef[D]=.18,FE(z.x,z.y,z.z),fs[D].sqV-=kt(2.5+Math.abs(fs[D].lastVy)*.45,2.5,7.5)),z.vy>7.5&&!fs[D].wasUp&&(fs[D].sqV+=5.5),fs[D].wasUp=z.vy>7.5,fs[D].lastVy=z.vy||0,O0[D]=!!z.grounded,ef[D]=Math.max(0,ef[D]-e);let ae=z.x-dt[D].x,we=z.y-dt[D].y,Se=z.z-dt[D].z;ae*ae+we*we+Se*Se>16?dt[D].set(z.x,z.y,z.z):(dt[D].x+=ae*u,dt[D].y+=we*u,dt[D].z+=Se*u);let Y=-z.facing+Math.PI/2;io[D]=B0(io[D],Y,u);let me=Math.hypot(z.vx,z.vz),W=fs[D],B=mh[D].userData;W.walk+=((z.grounded?kt(me/5,0,1):0)-W.walk)*(1-Math.exp(-10*e)),W.phase+=me*e*2.4;let Q=Math.sin(W.phase),$=W.walk,he=Math.abs(Math.cos(W.phase))*.08*$;se.position.set(dt[D].x,dt[D].y+he,dt[D].z),se.rotation.y=io[D],B.feet&&B.feet.forEach((A,_)=>{let F=W.phase+_*Math.PI,V=A.userData.base;A.position.set(V.x,V.y+Math.max(0,Math.sin(F))*.12*$+(z.grounded?0:.06),V.z+Math.cos(F)*.17*$)}),B.arms&&B.arms.forEach((A,_)=>{let F=z.grounded?0:kt((z.vy||0)*.08,-.5,.9);A.rotation.x=(_?-1:1)*Q*.7*$-F*.4,A.rotation.z=A.userData.z0*(1+Math.max(0,F)*1.4+(z.powerAnim>0?1.2:0))}),B.cloak&&(B.cloak.rotation.x=-.1*$+Math.sin(W.phase*2)*.03*$);let ge=1;(z.dashAnim||0)>.02?ge=.86:z.grounded||(ge=1+kt((z.vy||0)*.022,-.08,.2)),W.sqV+=((ge-W.sq)*220-W.sqV*13)*e,W.sq=kt(W.sq+W.sqV*e,.62,1.4);let xe=1/Math.sqrt(W.sq);G.scale.set(xe,W.sq,(z.dashAnim||0)>.02?1.3:xe);let Fe=e>0?Math.atan2(Math.sin(io[D]-W.lastYaw),Math.cos(io[D]-W.lastYaw))/e:0;W.lastYaw=io[D];let Ve=(z.dashAnim||0)>.02?.3:z.powerAnim>0?Math.sin(z.powerAnim*18)*.35:kt(me*.03,0,.22);W.leanX+=(Ve-W.leanX)*(1-Math.exp(-12*e)),W.leanZ+=(kt(-Fe*me*.012,-.22,.22)-W.leanZ)*(1-Math.exp(-8*e)),se.rotation.x=W.leanX;let Be=z.tiny?.35:1;if(Xd[D]+=(Be-Xd[D])*(1-Math.exp(-12*e)),Na[D].scale.multiplyScalar(Xd[D]),D===0&&(dh.visible=!!z.kite,z.kite)){dh.rotation.z=Math.sin(i*.003)*.12;let A=dh.userData;A.sail.rotation.x=-1.1+Math.sin(i*.0045)*.06,A.tail.forEach((_,F)=>{_.rotation.x=Math.sin(i*.009-F*.8)*.35+.15,_.rotation.z=Math.sin(i*.006-F*.6)*.25})}let E=mh[D].userData,X=z.grounded&&me<.4?Math.sin(i*.004+D*1.7):0;E.body.scale.set(1+X*.025,1-X*.03,1+X*.025),E.head.rotation.z=Math.sin(i*.0013+D)*.08,E.orb&&(E.orb.material.emissiveIntensity=z.powerAnim>0?6:2.5+Math.sin(i*.006)*.5),E.crown&&(E.crown.rotation.z=Math.sin(i*.002)*.06),E.bell&&(E.bell.rotation.z=z.powerAnim>0?Math.sin(i*.05)*.6:Math.sin(i*.003)*.1);let ee=xs(ue.level,dt[D].x,dt[D].y,dt[D].z);if(ce.visible=ee>-2&&rf.level===0,Wd[D].position.set(dt[D].x,ee+.02,dt[D].z),Wd[D].visible=ee>-2,Wd[D].material.opacity=.5+Math.sin(i*.004+D)*.2,ce.position.set(dt[D].x,ee,dt[D].z),ce.scale.setScalar(Math.max(.42,1-Math.max(0,dt[D].y-ee)*.1)),ih[D].visible=(z.bubble||0)>0,ih[D].visible&&(ih[D].scale.setScalar(1+Math.sin(i*.008)*.04),ih[D].material.uniforms.uA.value=z.bubble<.6?Math.sin(i*.04)>0?1:.3:1),sh[D].visible=(z.stun||0)>0,sh[D].visible?(sh[D].rotation.y=i*.008,sh[D].position.y=2.55+Math.sin(i*.01)*.08,se.rotation.z=Math.sin(i*.012)*.12):se.rotation.z=fs[D].leanZ,D===0&&(Qs.visible=!!z.lantern,z.lantern)){let A=ue.level.lanternRadius||4.8;Qs.position.set(dt[0].x,ee+.05,dt[0].z),Qs.scale.setScalar(A*(1+Math.sin(i*.005)*.02))}}let d=((re=ue.players[1])==null?void 0:re.tow)&&ue.players[0];if(ro.visible=!!d,d){Oi.set(dt[0].x,dt[0].y+1.5,dt[0].z),Bi.set(dt[1].x,dt[1].y+1.3,dt[1].z),ki.subVectors(Bi,Oi);let D=Math.max(.1,ki.length());ro.position.addVectors(Oi,Bi).multiplyScalar(.5),ro.scale.set(1,D,1),ro.quaternion.setFromUnitVectors(nf,ki.normalize())}if(ue.synergy&&ue.players[0]&&ue.players[1]){gs.visible=!0,Oi.set(dt[0].x,dt[0].y+.55,dt[0].z),Bi.set(dt[1].x,dt[1].y+.55,dt[1].z),ki.subVectors(Bi,Oi);let D=Math.max(.1,ki.length());gs.position.addVectors(Oi,Bi).multiplyScalar(.5),gs.scale.set(1,D,1),gs.quaternion.setFromUnitVectors(nf,ki.normalize()),gs.material.opacity=.38+Math.sin(i*.01)*.16}else gs.visible=!1;let c=ue.nails||[];for(let D=0;D<lf.length;D++){let z=lf[D],se=c[D];z.visible=!!se,se&&(z.position.set(se.x,se.y,se.z),z.rotation.y=i*.0025)}let f=ue.beams||[];for(let D=0;D<I0.length;D++){let z=I0[D],se=f[D];if(z.visible=!!se,se){Oi.set(se.x0,se.y0,se.z0),Bi.set(se.x1,se.y1,se.z1),ki.subVectors(Bi,Oi);let G=Math.max(.1,ki.length());z.position.addVectors(Oi,Bi).multiplyScalar(.5),z.scale.set(1,G,1),z.quaternion.setFromUnitVectors(nf,ki.normalize()),z.material.opacity=Math.min(.95,se.ttl/.42*.95)}}let p=ue.waves||[];for(let D=0;D<P0.length;D++){let z=P0[D],se=p[D];z.visible=!!se,se&&(z.position.set(se.x,se.y,se.z),z.scale.setScalar(Math.max(.3,se.r)),z.material.opacity=Math.min(.85,se.ttl/.42*.85))}let x=ue.trails||[];for(let D=0;D<L0.length;D++){let z=L0[D],se=x[D];z.visible=!!se,se&&(z.position.set(se.x,se.y,se.z),z.scale.setScalar(Math.max(.15,se.ttl/.24*.95)),z.material.color.set(se.color||"#ffe875"))}let m=ue.sparks||[];for(let D=0;D<N0.length;D++){let z=N0[D],se=m[D];if(z.visible=!!se,se){let G=kt(1-se.ttl/.6,0,1);z.position.set(se.x,se.y,se.z);for(let ce=0;ce<xh;ce++){let ae=z.children[ce],we=DE[ce];ae.position.set(we.x*G*1.5,we.y*G*1.3-G*G*.7,we.z*G*1.5),ae.scale.setScalar(1.6*(1-G)+.2),ae.rotation.set(G*6+ce,G*4,0)}z.userData.mat.color.copy(NE.set(se.color)).multiplyScalar(2.5)}}for(let D of cf)if(D.visible){if(D.userData.life-=e*2.4,D.userData.life<=0){D.visible=!1;continue}D.position.x+=D.userData.vx*e,D.position.z+=D.userData.vz*e,D.position.y+=e*.5,D.scale.setScalar(1+(1-D.userData.life)*1.6),D.material.opacity=.7*D.userData.life}let g=ue.pings||[];for(let D=0;D<U0.length;D++){let z=U0[D],se=g[D];z.visible=!!se,se&&(z.position.set(se.x,se.y+Math.sin(i*.01)*.2,se.z),z.material.color.set(se.color))}let T=ue.players[0],S=ue.players[1];if(T&&S){let D=(dt[0].x+dt[1].x)/2,z=Math.max(.8,(dt[0].y+dt[1].y)/2+1),se=(dt[0].z+dt[1].z)/2,G=Math.hypot(dt[0].x-dt[1].x,dt[0].z-dt[1].z),ce=Math.max(14,Math.min(25,12+G*.85))+(ue.chapter===3?4:0),ae=ue.view||"diorama";if(ae!==ps&&(vE=ps,ps=ae,qd=i,Ca=ue.viewDir||0,Wn.look.copy(Fi),Wn.off.setFromVector3(ah.subVectors(Pa,Fi)),Wn.fov=to,Kd?(SE(),Et.play("whoosh")):qd=-1e9),((B,Q,$)=>{if(B==="chase"){let he=Math.cos(Ca),ge=Math.sin(Ca),xe=Math.max(9,Math.min(14,8+G*.6));Q.set(D-he*xe-ge*2.4,z+5.8,se-ge*xe+he*2.4+1.5),$.set(D+he*8,z-1.6,se+ge*8);return}if(B==="orbit"){let he=Math.sin(i*22e-5)*.44;$.set(D+.6,z+.3,se-.8);let ge=ce*.12,xe=ce*.92+.8;Q.set($.x+ge*Math.cos(he)+xe*Math.sin(he),z+ce*.45,$.z-ge*Math.sin(he)+xe*Math.cos(he));return}if(B==="top"){let he=Math.max(20,Math.min(30,18+G*.5));Q.set(D,z+he,se+he*.22),$.set(D,z,se-.4);return}if(B==="tiny"){let he=Math.max(8,Math.min(15,6.5+G*.7));Q.set(D+.8,z+he*.38,se+he),$.set(D+.4,z+.4,se-.4);return}if(B==="side"){let he=Math.cos(Ca),ge=Math.sin(Ca),xe=-ge,Fe=he,Ve=Math.max(10,Math.min(16,9+G*.6)),Be=3;Q.set(D+he*Be+xe*Ve,z+5,se+ge*Be+Fe*Ve),$.set(D+he*Be,z+.4,se+ge*Be)}else Q.set(D+ce*.12,z+ce*.45,se+ce*.92),$.set(D+.6,z+.3,se-.8)})(ps,Js,$s),ps!=="side"&&ps!=="chase"){let B=((T.vx||0)+(S.vx||0))/2,Q=((T.vz||0)+(S.vz||0))/2,$=ps==="top"?.25:.32;Zd.set(kt(B*$,-2.2,2.2),0,kt(Q*$,-1.6,1.6))}else Zd.set(0,0,0);Yd.lerp(Zd,1-Math.exp(-2.2*e)),Js.add(Yd),$s.add(Yd);let Se=ME[ps]||40,Y=Math.tan(cs.degToRad(20))/Math.tan(cs.degToRad(Se/2));ah.subVectors(Js,$s).multiplyScalar(Y),Js.copy($s).add(ah),Kd||(oh.copy(Js),Ia.copy($s),Pa.copy(Js),Fi.copy($s),to=Se,Kd=!0),C0(oh,EE,Js,3.8,e),C0(Ia,TE,$s,3.8,e);let me=kt((i-qd)/(bE*1e3),0,1),W=me<.5?4*me*me*me:1-Math.pow(-2*me+2,3)/2;if(W<1){ch.setFromVector3(ah.subVectors(oh,Ia)),Fi.lerpVectors(Wn.look,Ia,W);let B=ch.theta-Wn.off.theta;B=Math.atan2(Math.sin(B),Math.cos(B)),lh.theta=Wn.off.theta+B*W,lh.phi=Wn.off.phi+(ch.phi-Wn.off.phi)*W,lh.radius=(Wn.off.radius+(ch.radius-Wn.off.radius)*W)*(1+.16*Math.sin(Math.PI*W)),Pa.setFromSpherical(lh).add(Fi),to=Wn.fov+(Se-Wn.fov)*W+3*Math.sin(Math.PI*W)}else Pa.copy(oh),Fi.copy(Ia),to=Se;if(Math.abs(yi.fov-to)>.01&&(yi.fov=to,yi.updateProjectionMatrix()),yi.position.copy(Pa),pn>0){pn=Math.max(0,pn-e);let B=pn*pn*1.6;yi.position.x+=Math.sin(i*.09)*B,yi.position.y+=Math.sin(i*.11+1)*B}yi.lookAt(Fi),sf.follow(Fi.x,Fi.z)}rf.render(e,i),requestAnimationFrame($0)}requestAnimationFrame($0);})();
