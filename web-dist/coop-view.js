(()=>{var $f=0,Qh=1,jf=2;var Ps=1,Qf=2,Rr=3,Yn=0,sn=1,kt=2,kn=0,xs=1,Mn=2,eu=3,tu=4,ep=5;var qi=100,tp=101,np=102,ip=103,sp=104,rp=200,op=201,ap=202,lp=203,rl=204,ol=205,cp=206,hp=207,up=208,dp=209,fp=210,pp=211,mp=212,gp=213,xp=214,al=0,ll=1,cl=2,ys=3,hl=4,ul=5,dl=6,fl=7,Bl=0,yp=1,_p=2,Kn=0,Ko=1,Jo=2,$o=3,Ls=4,jo=5,Qo=6,ea=7,zh="attached",vp="detached",nu=300,Qi=301,Ds=302,kl=303,Hl=304,ta=306,Yi=1e3,On=1001,hr=1002,Bt=1003,Gl=1004;var Ns=1005;var Yt=1006,Cr=1007;var Jn=1008;var bn=1009,iu=1010,su=1011,Ir=1012,Vl=1013,$n=1014,Ln=1015,hn=1016,Wl=1017,Xl=1018,Pr=1020,ru=35902,ou=35899,au=1021,lu=1022,Dn=1023,oi=1026,es=1027,ql=1028,Yl=1029,ts=1030,Zl=1031;var Kl=1033,na=33776,ia=33777,sa=33778,ra=33779,Jl=35840,$l=35841,jl=35842,Ql=35843,ec=36196,tc=37492,nc=37496,ic=37488,sc=37489,oa=37490,rc=37491,oc=37808,ac=37809,lc=37810,cc=37811,hc=37812,uc=37813,dc=37814,fc=37815,pc=37816,mc=37817,gc=37818,xc=37819,yc=37820,_c=37821,vc=36492,Mc=36494,bc=36495,Ec=36283,Sc=36284,aa=36285,Tc=36286;var _s=2300,vs=2301,sl=2302,Fh=2303,Oh=2400,Bh=2401,kh=2402,Mp=2500;var cu=0,la=1,Lr=2,bp=3200;var Dr=0,Ep=1,Pi="",Wt="srgb",gn="srgb-linear",ho="linear",Mt="srgb";var ps=7680;var Hh=519,Sp=512,Tp=513,wp=514,wc=515,Ap=516,Rp=517,Ac=518,Cp=519,pl=35044;var hu="300 es",qn=2e3,ur=2001;function Y0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Z0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function dr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ip(){let i=dr("canvas");return i.style.display="block",i}var af={},fr=null;function uo(...i){let e="THREE."+i.shift();fr?fr("log",e,...i):console.log(e,...i)}function Pp(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ye(...i){i=Pp(i);let e="THREE."+i.shift();if(fr)fr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Qe(...i){i=Pp(i);let e="THREE."+i.shift();if(fr)fr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function gs(...i){let e=i.join(" ");e in af||(af[e]=!0,Ye(...i))}function Lp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Dp={[al]:ll,[cl]:dl,[hl]:fl,[ys]:ul,[ll]:al,[dl]:cl,[fl]:hl,[ul]:ys},ai=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],lf=1234567,oo=Math.PI/180,Ms=180/Math.PI;function Bn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]+"-"+ln[e&255]+ln[e>>8&255]+"-"+ln[e>>16&15|64]+ln[e>>24&255]+"-"+ln[t&63|128]+ln[t>>8&255]+"-"+ln[t>>16&255]+ln[t>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function ft(i,e,t){return Math.max(e,Math.min(t,i))}function uu(i,e){return(i%e+e)%e}function K0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function J0(i,e,t){return i!==e?(t-i)/(e-i):0}function ao(i,e,t){return(1-t)*i+t*e}function $0(i,e,t,n){return ao(i,e,1-Math.exp(-t*n))}function j0(i,e=1){return e-Math.abs(uu(i,e*2)-e)}function Q0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function eg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function tg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function ng(i,e){return i+Math.random()*(e-i)}function ig(i){return i*(.5-Math.random())}function sg(i){i!==void 0&&(lf=i);let e=lf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function rg(i){return i*oo}function og(i){return i*Ms}function ag(i){return(i&i-1)===0&&i!==0}function lg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function cg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function hg(i,e,t,n,s){let r=Math.cos,o=Math.sin,l=r(t/2),a=o(t/2),h=r((e+n)/2),u=o((e+n)/2),d=r((e-n)/2),c=o((e-n)/2),f=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(l*u,a*d,a*c,l*h);break;case"YZY":i.set(a*c,l*u,a*d,l*h);break;case"ZXZ":i.set(a*d,a*c,l*u,l*h);break;case"XZX":i.set(l*u,a*m,a*f,l*h);break;case"YXY":i.set(a*f,l*u,a*m,l*h);break;case"ZYZ":i.set(a*m,a*f,l*u,l*h);break;default:Ye("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Xn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function St(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var ca={DEG2RAD:oo,RAD2DEG:Ms,generateUUID:Bn,clamp:ft,euclideanModulo:uu,mapLinear:K0,inverseLerp:J0,lerp:ao,damp:$0,pingpong:j0,smoothstep:Q0,smootherstep:eg,randInt:tg,randFloat:ng,randFloatSpread:ig,seededRandom:sg,degToRad:rg,radToDeg:og,isPowerOfTwo:ag,ceilPowerOfTwo:lg,floorPowerOfTwo:cg,setQuaternionFromProperEuler:hg,normalize:St,denormalize:Xn},xu=class xu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};xu.prototype.isVector2=!0;var pe=xu,Rn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,l){let a=n[s+0],h=n[s+1],u=n[s+2],d=n[s+3],c=r[o+0],f=r[o+1],m=r[o+2],y=r[o+3];if(d!==y||a!==c||h!==f||u!==m){let p=a*c+h*f+u*m+d*y;p<0&&(c=-c,f=-f,m=-m,y=-y,p=-p);let g=1-l;if(p<.9995){let S=Math.acos(p),T=Math.sin(S);g=Math.sin(g*S)/T,l=Math.sin(l*S)/T,a=a*g+c*l,h=h*g+f*l,u=u*g+m*l,d=d*g+y*l}else{a=a*g+c*l,h=h*g+f*l,u=u*g+m*l,d=d*g+y*l;let S=1/Math.sqrt(a*a+h*h+u*u+d*d);a*=S,h*=S,u*=S,d*=S}}e[t]=a,e[t+1]=h,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let l=n[s],a=n[s+1],h=n[s+2],u=n[s+3],d=r[o],c=r[o+1],f=r[o+2],m=r[o+3];return e[t]=l*m+u*d+a*f-h*c,e[t+1]=a*m+u*c+h*d-l*f,e[t+2]=h*m+u*f+l*c-a*d,e[t+3]=u*m-l*d-a*c-h*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,l=Math.cos,a=Math.sin,h=l(n/2),u=l(s/2),d=l(r/2),c=a(n/2),f=a(s/2),m=a(r/2);switch(o){case"XYZ":this._x=c*u*d+h*f*m,this._y=h*f*d-c*u*m,this._z=h*u*m+c*f*d,this._w=h*u*d-c*f*m;break;case"YXZ":this._x=c*u*d+h*f*m,this._y=h*f*d-c*u*m,this._z=h*u*m-c*f*d,this._w=h*u*d+c*f*m;break;case"ZXY":this._x=c*u*d-h*f*m,this._y=h*f*d+c*u*m,this._z=h*u*m+c*f*d,this._w=h*u*d-c*f*m;break;case"ZYX":this._x=c*u*d-h*f*m,this._y=h*f*d+c*u*m,this._z=h*u*m-c*f*d,this._w=h*u*d+c*f*m;break;case"YZX":this._x=c*u*d+h*f*m,this._y=h*f*d+c*u*m,this._z=h*u*m-c*f*d,this._w=h*u*d-c*f*m;break;case"XZY":this._x=c*u*d-h*f*m,this._y=h*f*d-c*u*m,this._z=h*u*m+c*f*d,this._w=h*u*d+c*f*m;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],l=t[5],a=t[9],h=t[2],u=t[6],d=t[10],c=n+l+d;if(c>0){let f=.5/Math.sqrt(c+1);this._w=.25/f,this._x=(u-a)*f,this._y=(r-h)*f,this._z=(o-s)*f}else if(n>l&&n>d){let f=2*Math.sqrt(1+n-l-d);this._w=(u-a)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+h)/f}else if(l>d){let f=2*Math.sqrt(1+l-n-d);this._w=(r-h)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(a+u)/f}else{let f=2*Math.sqrt(1+d-n-l);this._w=(o-s)/f,this._x=(r+h)/f,this._y=(a+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,l=t._x,a=t._y,h=t._z,u=t._w;return this._x=n*u+o*l+s*h-r*a,this._y=s*u+o*a+r*l-n*h,this._z=r*u+o*h+n*a-s*l,this._w=o*u-n*l-s*a-r*h,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,l=this.dot(e);l<0&&(n=-n,s=-s,r=-r,o=-o,l=-l);let a=1-t;if(l<.9995){let h=Math.acos(l),u=Math.sin(h);a=Math.sin(a*h)/u,t=Math.sin(t*h)/u,this._x=this._x*a+n*t,this._y=this._y*a+s*t,this._z=this._z*a+r*t,this._w=this._w*a+o*t,this._onChangeCallback()}else this._x=this._x*a+n*t,this._y=this._y*a+s*t,this._z=this._z*a+r*t,this._w=this._w*a+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},yu=class yu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,l=e.z,a=e.w,h=2*(o*s-l*n),u=2*(l*t-r*s),d=2*(r*n-o*t);return this.x=t+a*h+o*d-l*u,this.y=n+a*u+l*h-r*d,this.z=s+a*d+r*u-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,l=t.y,a=t.z;return this.x=s*a-r*l,this.y=r*o-n*a,this.z=n*l-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return oh.copy(this).projectOnVector(e),this.sub(oh)}reflect(e){return this.sub(oh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};yu.prototype.isVector3=!0;var L=yu,oh=new L,cf=new Rn,_u=class _u{constructor(e,t,n,s,r,o,l,a,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,l,a,h)}set(e,t,n,s,r,o,l,a,h){let u=this.elements;return u[0]=e,u[1]=s,u[2]=l,u[3]=t,u[4]=r,u[5]=a,u[6]=n,u[7]=o,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],l=n[3],a=n[6],h=n[1],u=n[4],d=n[7],c=n[2],f=n[5],m=n[8],y=s[0],p=s[3],g=s[6],S=s[1],T=s[4],v=s[7],C=s[2],b=s[5],M=s[8];return r[0]=o*y+l*S+a*C,r[3]=o*p+l*T+a*b,r[6]=o*g+l*v+a*M,r[1]=h*y+u*S+d*C,r[4]=h*p+u*T+d*b,r[7]=h*g+u*v+d*M,r[2]=c*y+f*S+m*C,r[5]=c*p+f*T+m*b,r[8]=c*g+f*v+m*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],h=e[7],u=e[8];return t*o*u-t*l*h-n*r*u+n*l*a+s*r*h-s*o*a}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],h=e[7],u=e[8],d=u*o-l*h,c=l*a-u*r,f=h*r-o*a,m=t*d+n*c+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=d*y,e[1]=(s*h-u*n)*y,e[2]=(l*n-s*o)*y,e[3]=c*y,e[4]=(u*t-s*a)*y,e[5]=(s*r-l*t)*y,e[6]=f*y,e[7]=(n*a-h*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,l){let a=Math.cos(r),h=Math.sin(r);return this.set(n*a,n*h,-n*(a*o+h*l)+o+e,-s*h,s*a,-s*(-h*o+a*l)+l+t,0,0,1),this}scale(e,t){return gs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ah.makeScale(e,t)),this}rotate(e){return gs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ah.makeRotation(-e)),this}translate(e,t){return gs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ah.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};_u.prototype.isMatrix3=!0;var rt=_u,ah=new rt,hf=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uf=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ug(){let i={enabled:!0,workingColorSpace:gn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Mt&&(s.r=Ei(s.r),s.g=Ei(s.g),s.b=Ei(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Mt&&(s.r=cr(s.r),s.g=cr(s.g),s.b=cr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Pi?ho:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return gs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return gs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[gn]:{primaries:e,whitePoint:n,transfer:ho,toXYZ:hf,fromXYZ:uf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Wt},outputColorSpaceConfig:{drawingBufferColorSpace:Wt}},[Wt]:{primaries:e,whitePoint:n,transfer:Mt,toXYZ:hf,fromXYZ:uf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Wt}}}),i}var dt=ug();function Ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function cr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Xs,ml=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Xs===void 0&&(Xs=dr("canvas")),Xs.width=e.width,Xs.height=e.height;let s=Xs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Xs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=dr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ei(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ei(t[n]/255)*255):t[n]=Ei(t[n]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},dg=0,pr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=Bn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(lh(s[o].image)):r.push(lh(s[o]))}else r=lh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function lh(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?ml.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}var fg=0,ch=new L,$t=class i extends ai{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=On,s=On,r=Yt,o=Jn,l=Dn,a=bn,h=i.DEFAULT_ANISOTROPY,u=Pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fg++}),this.uuid=Bn(),this.name="",this.source=new pr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=l,this.internalFormat=null,this.type=a,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(ch).x}get height(){return this.source.getSize(ch).y}get depth(){return this.source.getSize(ch).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==nu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Yi:e.x=e.x-Math.floor(e.x);break;case On:e.x=e.x<0?0:1;break;case hr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Yi:e.y=e.y-Math.floor(e.y);break;case On:e.y=e.y<0?0:1;break;case hr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};$t.DEFAULT_IMAGE=null;$t.DEFAULT_MAPPING=nu;$t.DEFAULT_ANISOTROPY=1;var vu=class vu{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,a=e.elements,h=a[0],u=a[4],d=a[8],c=a[1],f=a[5],m=a[9],y=a[2],p=a[6],g=a[10];if(Math.abs(u-c)<.01&&Math.abs(d-y)<.01&&Math.abs(m-p)<.01){if(Math.abs(u+c)<.1&&Math.abs(d+y)<.1&&Math.abs(m+p)<.1&&Math.abs(h+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(h+1)/2,v=(f+1)/2,C=(g+1)/2,b=(u+c)/4,M=(d+y)/4,x=(m+p)/4;return T>v&&T>C?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=b/n,r=M/n):v>C?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=b/s,r=x/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=M/r,s=x/r),this.set(n,s,r,t),this}let S=Math.sqrt((p-m)*(p-m)+(d-y)*(d-y)+(c-u)*(c-u));return Math.abs(S)<.001&&(S=1),this.x=(p-m)/S,this.y=(d-y)/S,this.z=(c-u)/S,this.w=Math.acos((h+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};vu.prototype.isVector4=!0;var bt=vu,gl=class extends ai{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:n.depth},r=new $t(s),o=n.count;for(let l=0;l<o;l++)this.textures[l]=r.clone(),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Yt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new pr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},jt=class extends gl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},fo=class extends $t{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var xl=class extends $t{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ol=class Ol{constructor(e,t,n,s,r,o,l,a,h,u,d,c,f,m,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,l,a,h,u,d,c,f,m,y,p)}set(e,t,n,s,r,o,l,a,h,u,d,c,f,m,y,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=l,g[13]=a,g[2]=h,g[6]=u,g[10]=d,g[14]=c,g[3]=f,g[7]=m,g[11]=y,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ol().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/qs.setFromMatrixColumn(e,0).length(),r=1/qs.setFromMatrixColumn(e,1).length(),o=1/qs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),l=Math.sin(n),a=Math.cos(s),h=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let c=o*u,f=o*d,m=l*u,y=l*d;t[0]=a*u,t[4]=-a*d,t[8]=h,t[1]=f+m*h,t[5]=c-y*h,t[9]=-l*a,t[2]=y-c*h,t[6]=m+f*h,t[10]=o*a}else if(e.order==="YXZ"){let c=a*u,f=a*d,m=h*u,y=h*d;t[0]=c+y*l,t[4]=m*l-f,t[8]=o*h,t[1]=o*d,t[5]=o*u,t[9]=-l,t[2]=f*l-m,t[6]=y+c*l,t[10]=o*a}else if(e.order==="ZXY"){let c=a*u,f=a*d,m=h*u,y=h*d;t[0]=c-y*l,t[4]=-o*d,t[8]=m+f*l,t[1]=f+m*l,t[5]=o*u,t[9]=y-c*l,t[2]=-o*h,t[6]=l,t[10]=o*a}else if(e.order==="ZYX"){let c=o*u,f=o*d,m=l*u,y=l*d;t[0]=a*u,t[4]=m*h-f,t[8]=c*h+y,t[1]=a*d,t[5]=y*h+c,t[9]=f*h-m,t[2]=-h,t[6]=l*a,t[10]=o*a}else if(e.order==="YZX"){let c=o*a,f=o*h,m=l*a,y=l*h;t[0]=a*u,t[4]=y-c*d,t[8]=m*d+f,t[1]=d,t[5]=o*u,t[9]=-l*u,t[2]=-h*u,t[6]=f*d+m,t[10]=c-y*d}else if(e.order==="XZY"){let c=o*a,f=o*h,m=l*a,y=l*h;t[0]=a*u,t[4]=-d,t[8]=h*u,t[1]=c*d+y,t[5]=o*u,t[9]=f*d-m,t[2]=m*d-f,t[6]=l*u,t[10]=y*d+c}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(pg,e,mg)}lookAt(e,t,n){let s=this.elements;return wn.subVectors(e,t),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),ki.crossVectors(n,wn),ki.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),ki.crossVectors(n,wn)),ki.normalize(),Aa.crossVectors(wn,ki),s[0]=ki.x,s[4]=Aa.x,s[8]=wn.x,s[1]=ki.y,s[5]=Aa.y,s[9]=wn.y,s[2]=ki.z,s[6]=Aa.z,s[10]=wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],l=n[4],a=n[8],h=n[12],u=n[1],d=n[5],c=n[9],f=n[13],m=n[2],y=n[6],p=n[10],g=n[14],S=n[3],T=n[7],v=n[11],C=n[15],b=s[0],M=s[4],x=s[8],A=s[12],I=s[1],P=s[5],U=s[9],W=s[13],ee=s[2],k=s[6],J=s[10],Z=s[14],le=s[3],ge=s[7],Me=s[11],_e=s[15];return r[0]=o*b+l*I+a*ee+h*le,r[4]=o*M+l*P+a*k+h*ge,r[8]=o*x+l*U+a*J+h*Me,r[12]=o*A+l*W+a*Z+h*_e,r[1]=u*b+d*I+c*ee+f*le,r[5]=u*M+d*P+c*k+f*ge,r[9]=u*x+d*U+c*J+f*Me,r[13]=u*A+d*W+c*Z+f*_e,r[2]=m*b+y*I+p*ee+g*le,r[6]=m*M+y*P+p*k+g*ge,r[10]=m*x+y*U+p*J+g*Me,r[14]=m*A+y*W+p*Z+g*_e,r[3]=S*b+T*I+v*ee+C*le,r[7]=S*M+T*P+v*k+C*ge,r[11]=S*x+T*U+v*J+C*Me,r[15]=S*A+T*W+v*Z+C*_e,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],l=e[5],a=e[9],h=e[13],u=e[2],d=e[6],c=e[10],f=e[14],m=e[3],y=e[7],p=e[11],g=e[15],S=a*f-h*c,T=l*f-h*d,v=l*c-a*d,C=o*f-h*u,b=o*c-a*u,M=o*d-l*u;return t*(y*S-p*T+g*v)-n*(m*S-p*C+g*b)+s*(m*T-y*C+g*M)-r*(m*v-y*b+p*M)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],l=e[9],a=e[2],h=e[6],u=e[10];return t*(o*u-l*h)-n*(r*u-l*a)+s*(r*h-o*a)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],h=e[7],u=e[8],d=e[9],c=e[10],f=e[11],m=e[12],y=e[13],p=e[14],g=e[15],S=t*l-n*o,T=t*a-s*o,v=t*h-r*o,C=n*a-s*l,b=n*h-r*l,M=s*h-r*a,x=u*y-d*m,A=u*p-c*m,I=u*g-f*m,P=d*p-c*y,U=d*g-f*y,W=c*g-f*p,ee=S*W-T*U+v*P+C*I-b*A+M*x;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/ee;return e[0]=(l*W-a*U+h*P)*k,e[1]=(s*U-n*W-r*P)*k,e[2]=(y*M-p*b+g*C)*k,e[3]=(c*b-d*M-f*C)*k,e[4]=(a*I-o*W-h*A)*k,e[5]=(t*W-s*I+r*A)*k,e[6]=(p*v-m*M-g*T)*k,e[7]=(u*M-c*v+f*T)*k,e[8]=(o*U-l*I+h*x)*k,e[9]=(n*I-t*U-r*x)*k,e[10]=(m*b-y*v+g*S)*k,e[11]=(d*v-u*b-f*S)*k,e[12]=(l*A-o*P-a*x)*k,e[13]=(t*P-n*A+s*x)*k,e[14]=(y*T-m*C-p*S)*k,e[15]=(u*C-d*T+c*S)*k,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,l=e.y,a=e.z,h=r*o,u=r*l;return this.set(h*o+n,h*l-s*a,h*a+s*l,0,h*l+s*a,u*l+n,u*a-s*o,0,h*a-s*l,u*a+s*o,r*a*a+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,l=t._z,a=t._w,h=r+r,u=o+o,d=l+l,c=r*h,f=r*u,m=r*d,y=o*u,p=o*d,g=l*d,S=a*h,T=a*u,v=a*d,C=n.x,b=n.y,M=n.z;return s[0]=(1-(y+g))*C,s[1]=(f+v)*C,s[2]=(m-T)*C,s[3]=0,s[4]=(f-v)*b,s[5]=(1-(c+g))*b,s[6]=(p+S)*b,s[7]=0,s[8]=(m+T)*M,s[9]=(p-S)*M,s[10]=(1-(c+y))*M,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=qs.set(s[0],s[1],s[2]).length(),l=qs.set(s[4],s[5],s[6]).length(),a=qs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Gn.copy(this);let h=1/o,u=1/l,d=1/a;return Gn.elements[0]*=h,Gn.elements[1]*=h,Gn.elements[2]*=h,Gn.elements[4]*=u,Gn.elements[5]*=u,Gn.elements[6]*=u,Gn.elements[8]*=d,Gn.elements[9]*=d,Gn.elements[10]*=d,t.setFromRotationMatrix(Gn),n.x=o,n.y=l,n.z=a,this}makePerspective(e,t,n,s,r,o,l=qn,a=!1){let h=this.elements,u=2*r/(t-e),d=2*r/(n-s),c=(t+e)/(t-e),f=(n+s)/(n-s),m,y;if(a)m=r/(o-r),y=o*r/(o-r);else if(l===qn)m=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(l===ur)m=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return h[0]=u,h[4]=0,h[8]=c,h[12]=0,h[1]=0,h[5]=d,h[9]=f,h[13]=0,h[2]=0,h[6]=0,h[10]=m,h[14]=y,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,n,s,r,o,l=qn,a=!1){let h=this.elements,u=2/(t-e),d=2/(n-s),c=-(t+e)/(t-e),f=-(n+s)/(n-s),m,y;if(a)m=1/(o-r),y=o/(o-r);else if(l===qn)m=-2/(o-r),y=-(o+r)/(o-r);else if(l===ur)m=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return h[0]=u,h[4]=0,h[8]=0,h[12]=c,h[1]=0,h[5]=d,h[9]=0,h[13]=f,h[2]=0,h[6]=0,h[10]=m,h[14]=y,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Ol.prototype.isMatrix4=!0;var ot=Ol,qs=new L,Gn=new ot,pg=new L(0,0,0),mg=new L(1,1,1),ki=new L,Aa=new L,wn=new L,df=new ot,ff=new Rn,li=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],l=s[8],a=s[1],h=s[5],u=s[9],d=s[2],c=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(c,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,f),this._z=Math.atan2(a,h)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ft(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-ft(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(c,f),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(l,f));break;case"XZY":this._z=Math.asin(-ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(c,h),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return df.makeRotationFromQuaternion(e),this.setFromRotationMatrix(df,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ff.setFromEuler(this),this.setFromQuaternion(ff,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};li.DEFAULT_ORDER="XYZ";var po=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},gg=0,pf=new L,Ys=new Rn,gi=new ot,Ra=new L,Zr=new L,xg=new L,yg=new Rn,mf=new L(1,0,0),gf=new L(0,1,0),xf=new L(0,0,1),yf={type:"added"},_g={type:"removed"},Zs={type:"childadded",child:null},hh={type:"childremoved",child:null},Ut=class i extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gg++}),this.uuid=Bn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new li,n=new Rn,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ot},normalMatrix:{value:new rt}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new po,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ys.setFromAxisAngle(e,t),this.quaternion.multiply(Ys),this}rotateOnWorldAxis(e,t){return Ys.setFromAxisAngle(e,t),this.quaternion.premultiply(Ys),this}rotateX(e){return this.rotateOnAxis(mf,e)}rotateY(e){return this.rotateOnAxis(gf,e)}rotateZ(e){return this.rotateOnAxis(xf,e)}translateOnAxis(e,t){return pf.copy(e).applyQuaternion(this.quaternion),this.position.add(pf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(mf,e)}translateY(e){return this.translateOnAxis(gf,e)}translateZ(e){return this.translateOnAxis(xf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ra.copy(e):Ra.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(Zr,Ra,this.up):gi.lookAt(Ra,Zr,this.up),this.quaternion.setFromRotationMatrix(gi),s&&(gi.extractRotation(s.matrixWorld),Ys.setFromRotationMatrix(gi),this.quaternion.premultiply(Ys.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yf),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_g),hh.child=e,this.dispatchEvent(hh),hh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yf),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,e,xg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,yg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let h=0,u=a.length;h<u;h++){let d=a[h];r(e.shapes,d)}else r(e.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,h=this.material.length;a<h;a++)l.push(r(e.materials,this.material[a]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];s.animations.push(r(e.animations,a))}}if(t){let l=o(e.geometries),a=o(e.materials),h=o(e.textures),u=o(e.images),d=o(e.shapes),c=o(e.skeletons),f=o(e.animations),m=o(e.nodes);l.length>0&&(n.geometries=l),a.length>0&&(n.materials=a),h.length>0&&(n.textures=h),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),c.length>0&&(n.skeletons=c),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(l){let a=[];for(let h in l){let u=l[h];delete u.metadata,a.push(u)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Ut.DEFAULT_UP=new L(0,1,0);Ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var De=class extends Ut{constructor(){super(),this.isGroup=!0,this.type="Group"}},vg={type:"move"},mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new De,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new De,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new De,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,l=this._targetRay,a=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){o=!0;for(let y of e.hand.values()){let p=t.getJointPose(y,n),g=this._getHandJoint(h,y);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let u=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],c=u.position.distanceTo(d.position),f=.02,m=.005;h.inputState.pinching&&c>f+m?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&c<=f-m&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(vg)))}return l!==null&&(l.visible=s!==null),a!==null&&(a.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new De;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Np={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hi={h:0,s:0,l:0},Ca={h:0,s:0,l:0};function uh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Pe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=dt.workingColorSpace){if(e=uu(e,1),t=ft(t,0,1),n=ft(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=uh(o,r,e+1/3),this.g=uh(o,r,e),this.b=uh(o,r,e-1/3)}return dt.colorSpaceToWorking(this,s),this}setStyle(e,t=Wt){function n(r){r!==void 0&&parseFloat(r)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wt){let n=Np[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ei(e.r),this.g=Ei(e.g),this.b=Ei(e.b),this}copyLinearToSRGB(e){return this.r=cr(e.r),this.g=cr(e.g),this.b=cr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wt){return dt.workingToColorSpace(cn.copy(this),e),Math.round(ft(cn.r*255,0,255))*65536+Math.round(ft(cn.g*255,0,255))*256+Math.round(ft(cn.b*255,0,255))}getHexString(e=Wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(cn.copy(this),t);let n=cn.r,s=cn.g,r=cn.b,o=Math.max(n,s,r),l=Math.min(n,s,r),a,h,u=(l+o)/2;if(l===o)a=0,h=0;else{let d=o-l;switch(h=u<=.5?d/(o+l):d/(2-o-l),o){case n:a=(s-r)/d+(s<r?6:0);break;case s:a=(r-n)/d+2;break;case r:a=(n-s)/d+4;break}a/=6}return e.h=a,e.s=h,e.l=u,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(cn.copy(this),t),e.r=cn.r,e.g=cn.g,e.b=cn.b,e}getStyle(e=Wt){dt.workingToColorSpace(cn.copy(this),e);let t=cn.r,n=cn.g,s=cn.b;return e!==Wt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Hi),this.setHSL(Hi.h+e,Hi.s+t,Hi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Hi),e.getHSL(Ca);let n=ao(Hi.h,Ca.h,t),s=ao(Hi.s,Ca.s,t),r=ao(Hi.l,Ca.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new Pe;Pe.NAMES=Np;var mo=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Pe(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},go=class extends Ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new li,this.environmentIntensity=1,this.environmentRotation=new li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Vn=new L,xi=new L,dh=new L,yi=new L,Ks=new L,Js=new L,_f=new L,fh=new L,ph=new L,mh=new L,gh=new bt,xh=new bt,yh=new bt,bi=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Vn.subVectors(e,t),s.cross(Vn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Vn.subVectors(s,t),xi.subVectors(n,t),dh.subVectors(e,t);let o=Vn.dot(Vn),l=Vn.dot(xi),a=Vn.dot(dh),h=xi.dot(xi),u=xi.dot(dh),d=o*h-l*l;if(d===0)return r.set(0,0,0),null;let c=1/d,f=(h*a-l*u)*c,m=(o*u-l*a)*c;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(e,t,n,s,r,o,l,a){return this.getBarycoord(e,t,n,s,yi)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,yi.x),a.addScaledVector(o,yi.y),a.addScaledVector(l,yi.z),a)}static getInterpolatedAttribute(e,t,n,s,r,o){return gh.setScalar(0),xh.setScalar(0),yh.setScalar(0),gh.fromBufferAttribute(e,t),xh.fromBufferAttribute(e,n),yh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(gh,r.x),o.addScaledVector(xh,r.y),o.addScaledVector(yh,r.z),o}static isFrontFacing(e,t,n,s){return Vn.subVectors(n,t),xi.subVectors(e,t),Vn.cross(xi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),Vn.cross(xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,l;Ks.subVectors(s,n),Js.subVectors(r,n),fh.subVectors(e,n);let a=Ks.dot(fh),h=Js.dot(fh);if(a<=0&&h<=0)return t.copy(n);ph.subVectors(e,s);let u=Ks.dot(ph),d=Js.dot(ph);if(u>=0&&d<=u)return t.copy(s);let c=a*d-u*h;if(c<=0&&a>=0&&u<=0)return o=a/(a-u),t.copy(n).addScaledVector(Ks,o);mh.subVectors(e,r);let f=Ks.dot(mh),m=Js.dot(mh);if(m>=0&&f<=m)return t.copy(r);let y=f*h-a*m;if(y<=0&&h>=0&&m<=0)return l=h/(h-m),t.copy(n).addScaledVector(Js,l);let p=u*m-f*d;if(p<=0&&d-u>=0&&f-m>=0)return _f.subVectors(r,s),l=(d-u)/(d-u+(f-m)),t.copy(s).addScaledVector(_f,l);let g=1/(p+y+c);return o=y*g,l=c*g,t.copy(n).addScaledVector(Ks,o).addScaledVector(Js,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Cn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,l=r.count;o<l;o++)e.isMesh===!0?e.getVertexPosition(o,Wn):Wn.fromBufferAttribute(r,o),Wn.applyMatrix4(e.matrixWorld),this.expandByPoint(Wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ia.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ia.copy(n.boundingBox)),Ia.applyMatrix4(e.matrixWorld),this.union(Ia)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Wn),Wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Kr),Pa.subVectors(this.max,Kr),$s.subVectors(e.a,Kr),js.subVectors(e.b,Kr),Qs.subVectors(e.c,Kr),Gi.subVectors(js,$s),Vi.subVectors(Qs,js),hs.subVectors($s,Qs);let t=[0,-Gi.z,Gi.y,0,-Vi.z,Vi.y,0,-hs.z,hs.y,Gi.z,0,-Gi.x,Vi.z,0,-Vi.x,hs.z,0,-hs.x,-Gi.y,Gi.x,0,-Vi.y,Vi.x,0,-hs.y,hs.x,0];return!_h(t,$s,js,Qs,Pa)||(t=[1,0,0,0,1,0,0,0,1],!_h(t,$s,js,Qs,Pa))?!1:(La.crossVectors(Gi,Vi),t=[La.x,La.y,La.z],_h(t,$s,js,Qs,Pa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},_i=[new L,new L,new L,new L,new L,new L,new L,new L],Wn=new L,Ia=new Cn,$s=new L,js=new L,Qs=new L,Gi=new L,Vi=new L,hs=new L,Kr=new L,Pa=new L,La=new L,us=new L;function _h(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){us.fromArray(i,r);let l=s.x*Math.abs(us.x)+s.y*Math.abs(us.y)+s.z*Math.abs(us.z),a=e.dot(us),h=t.dot(us),u=n.dot(us);if(Math.max(-Math.max(a,h,u),Math.min(a,h,u))>l)return!1}return!0}var Kt=new L,Da=new pe,Mg=0,Ft=class extends ai{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=pl,this.updateRanges=[],this.gpuType=Ln,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Da.fromBufferAttribute(this,t),Da.applyMatrix3(e),this.setXY(t,Da.x,Da.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Xn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=St(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Xn(t,this.array)),t}setX(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Xn(t,this.array)),t}setY(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Xn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Xn(t,this.array)),t}setW(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array),r=St(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==pl&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}};var xo=class extends Ft{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var yo=class extends Ft{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var at=class extends Ft{constructor(e,t,n){super(new Float32Array(e),t,n)}},bg=new Cn,Jr=new L,vh=new L,yn=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):bg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Jr.subVectors(e,this.center);let t=Jr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Jr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Jr.copy(e.center).add(vh)),this.expandByPoint(Jr.copy(e.center).sub(vh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Eg=0,Fn=new ot,Mh=new Ut,er=new L,An=new Cn,$r=new Cn,nn=new L,At=class i extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Eg++}),this.uuid=Bn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Y0(e)?yo:xo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new rt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Fn.makeRotationFromQuaternion(e),this.applyMatrix4(Fn),this}rotateX(e){return Fn.makeRotationX(e),this.applyMatrix4(Fn),this}rotateY(e){return Fn.makeRotationY(e),this.applyMatrix4(Fn),this}rotateZ(e){return Fn.makeRotationZ(e),this.applyMatrix4(Fn),this}translate(e,t,n){return Fn.makeTranslation(e,t,n),this.applyMatrix4(Fn),this}scale(e,t,n){return Fn.makeScale(e,t,n),this.applyMatrix4(Fn),this}lookAt(e){return Mh.lookAt(e),Mh.updateMatrix(),this.applyMatrix4(Mh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(er).negate(),this.translate(er.x,er.y,er.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new at(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];An.setFromBufferAttribute(r),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(An.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let l=t[r];$r.setFromBufferAttribute(l),this.morphTargetsRelative?(nn.addVectors(An.min,$r.min),An.expandByPoint(nn),nn.addVectors(An.max,$r.max),An.expandByPoint(nn)):(An.expandByPoint($r.min),An.expandByPoint($r.max))}An.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)nn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(nn));if(t)for(let r=0,o=t.length;r<o;r++){let l=t[r],a=this.morphTargetsRelative;for(let h=0,u=l.count;h<u;h++)nn.fromBufferAttribute(l,h),a&&(er.fromBufferAttribute(e,h),nn.add(er)),s=Math.max(s,n.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ft(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let l=[],a=[];for(let x=0;x<n.count;x++)l[x]=new L,a[x]=new L;let h=new L,u=new L,d=new L,c=new pe,f=new pe,m=new pe,y=new L,p=new L;function g(x,A,I){h.fromBufferAttribute(n,x),u.fromBufferAttribute(n,A),d.fromBufferAttribute(n,I),c.fromBufferAttribute(r,x),f.fromBufferAttribute(r,A),m.fromBufferAttribute(r,I),u.sub(h),d.sub(h),f.sub(c),m.sub(c);let P=1/(f.x*m.y-m.x*f.y);isFinite(P)&&(y.copy(u).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(P),p.copy(d).multiplyScalar(f.x).addScaledVector(u,-m.x).multiplyScalar(P),l[x].add(y),l[A].add(y),l[I].add(y),a[x].add(p),a[A].add(p),a[I].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let x=0,A=S.length;x<A;++x){let I=S[x],P=I.start,U=I.count;for(let W=P,ee=P+U;W<ee;W+=3)g(e.getX(W+0),e.getX(W+1),e.getX(W+2))}let T=new L,v=new L,C=new L,b=new L;function M(x){C.fromBufferAttribute(s,x),b.copy(C);let A=l[x];T.copy(A),T.sub(C.multiplyScalar(C.dot(A))).normalize(),v.crossVectors(b,A);let P=v.dot(a[x])<0?-1:1;o.setXYZW(x,T.x,T.y,T.z,P)}for(let x=0,A=S.length;x<A;++x){let I=S[x],P=I.start,U=I.count;for(let W=P,ee=P+U;W<ee;W+=3)M(e.getX(W+0)),M(e.getX(W+1)),M(e.getX(W+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ft(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let c=0,f=n.count;c<f;c++)n.setXYZ(c,0,0,0);let s=new L,r=new L,o=new L,l=new L,a=new L,h=new L,u=new L,d=new L;if(e)for(let c=0,f=e.count;c<f;c+=3){let m=e.getX(c+0),y=e.getX(c+1),p=e.getX(c+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,p),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),l.fromBufferAttribute(n,m),a.fromBufferAttribute(n,y),h.fromBufferAttribute(n,p),l.add(u),a.add(u),h.add(u),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(y,a.x,a.y,a.z),n.setXYZ(p,h.x,h.y,h.z)}else for(let c=0,f=t.count;c<f;c+=3)s.fromBufferAttribute(t,c+0),r.fromBufferAttribute(t,c+1),o.fromBufferAttribute(t,c+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),n.setXYZ(c+0,u.x,u.y,u.z),n.setXYZ(c+1,u.x,u.y,u.z),n.setXYZ(c+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)nn.fromBufferAttribute(e,t),nn.normalize(),e.setXYZ(t,nn.x,nn.y,nn.z)}toNonIndexed(){function e(l,a){let h=l.array,u=l.itemSize,d=l.normalized,c=new h.constructor(a.length*u),f=0,m=0;for(let y=0,p=a.length;y<p;y++){l.isInterleavedBufferAttribute?f=a[y]*l.data.stride+l.offset:f=a[y]*u;for(let g=0;g<u;g++)c[m++]=h[f++]}return new Ft(c,u,d)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let a=s[l],h=e(a,n);t.setAttribute(l,h)}let r=this.morphAttributes;for(let l in r){let a=[],h=r[l];for(let u=0,d=h.length;u<d;u++){let c=h[u],f=e(c,n);a.push(f)}t.morphAttributes[l]=a}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,a=o.length;l<a;l++){let h=o[l];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let h in a)a[h]!==void 0&&(e[h]=a[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let a in n){let h=n[a];e.data.attributes[a]=h.toJSON(e.data)}let s={},r=!1;for(let a in this.morphAttributes){let h=this.morphAttributes[a],u=[];for(let d=0,c=h.length;d<c;d++){let f=h[d];u.push(f.toJSON(e.data))}u.length>0&&(s[a]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(t))}let r=e.morphAttributes;for(let h in r){let u=[],d=r[h];for(let c=0,f=d.length;c<f;c++)u.push(d[c].clone(t));this.morphAttributes[h]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let h=0,u=o.length;h<u;h++){let d=o[h];this.addGroup(d.start,d.count,d.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},bs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=pl,this.updateRanges=[],this.version=0,this.uuid=Bn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},mn=new L,Zi=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Xn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=St(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Xn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Xn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Xn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Xn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array),r=St(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){uo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ft(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){uo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Sg=0,rn=class extends ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sg++}),this.uuid=Bn(),this.name="",this.type="Material",this.blending=xs,this.side=Yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rl,this.blendDst=ol,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ps,this.stencilZFail=ps,this.stencilZPass=ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==xs&&(n.blending=this.blending),this.side!==Yn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==rl&&(n.blendSrc=this.blendSrc),this.blendDst!==ol&&(n.blendDst=this.blendDst),this.blendEquation!==qi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ys&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Hh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ps&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ps&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ps&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let l in r){let a=r[l];delete a.metadata,o.push(a)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Pe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new pe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pe().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},gr=class extends rn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},tr,jr=new L,nr=new L,ir=new L,sr=new pe,Qr=new pe,Up=new ot,Na=new L,eo=new L,Ua=new L,vf=new pe,bh=new pe,Mf=new pe,_o=class extends Ut{constructor(e=new gr){if(super(),this.isSprite=!0,this.type="Sprite",tr===void 0){tr=new At;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new bs(t,5);tr.setIndex([0,1,2,0,2,3]),tr.setAttribute("position",new Zi(n,3,0,!1)),tr.setAttribute("uv",new Zi(n,2,3,!1))}this.geometry=tr,this.material=e,this.center=new pe(.5,.5),this.count=1}raycast(e,t){e.camera===null&&Qe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),nr.setFromMatrixScale(this.matrixWorld),Up.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ir.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&nr.multiplyScalar(-ir.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;za(Na.set(-.5,-.5,0),ir,o,nr,s,r),za(eo.set(.5,-.5,0),ir,o,nr,s,r),za(Ua.set(.5,.5,0),ir,o,nr,s,r),vf.set(0,0),bh.set(1,0),Mf.set(1,1);let l=e.ray.intersectTriangle(Na,eo,Ua,!1,jr);if(l===null&&(za(eo.set(-.5,.5,0),ir,o,nr,s,r),bh.set(0,1),l=e.ray.intersectTriangle(Na,Ua,eo,!1,jr),l===null))return;let a=e.ray.origin.distanceTo(jr);a<e.near||a>e.far||t.push({distance:a,point:jr.clone(),uv:bi.getInterpolation(jr,Na,eo,Ua,vf,bh,Mf,new pe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function za(i,e,t,n,s,r){sr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Qr.x=r*sr.x-s*sr.y,Qr.y=s*sr.x+r*sr.y):Qr.copy(sr),i.copy(e),i.x+=Qr.x,i.y+=Qr.y,i.applyMatrix4(Up)}var vi=new L,Eh=new L,Fa=new L,Wi=new L,Sh=new L,Oa=new L,Th=new L,Es=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vi.copy(this.origin).addScaledVector(this.direction,t),vi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Eh.copy(e).add(t).multiplyScalar(.5),Fa.copy(t).sub(e).normalize(),Wi.copy(this.origin).sub(Eh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Fa),l=Wi.dot(this.direction),a=-Wi.dot(Fa),h=Wi.lengthSq(),u=Math.abs(1-o*o),d,c,f,m;if(u>0)if(d=o*a-l,c=o*l-a,m=r*u,d>=0)if(c>=-m)if(c<=m){let y=1/u;d*=y,c*=y,f=d*(d+o*c+2*l)+c*(o*d+c+2*a)+h}else c=r,d=Math.max(0,-(o*c+l)),f=-d*d+c*(c+2*a)+h;else c=-r,d=Math.max(0,-(o*c+l)),f=-d*d+c*(c+2*a)+h;else c<=-m?(d=Math.max(0,-(-o*r+l)),c=d>0?-r:Math.min(Math.max(-r,-a),r),f=-d*d+c*(c+2*a)+h):c<=m?(d=0,c=Math.min(Math.max(-r,-a),r),f=c*(c+2*a)+h):(d=Math.max(0,-(o*r+l)),c=d>0?r:Math.min(Math.max(-r,-a),r),f=-d*d+c*(c+2*a)+h);else c=o>0?-r:r,d=Math.max(0,-(o*c+l)),f=-d*d+c*(c+2*a)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Eh).addScaledVector(Fa,c),f}intersectSphere(e,t){vi.subVectors(e.center,this.origin);let n=vi.dot(this.direction),s=vi.dot(vi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=n-o,a=n+o;return a<0?null:l<0?this.at(a,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,l,a,h=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,c=this.origin;return h>=0?(n=(e.min.x-c.x)*h,s=(e.max.x-c.x)*h):(n=(e.max.x-c.x)*h,s=(e.min.x-c.x)*h),u>=0?(r=(e.min.y-c.y)*u,o=(e.max.y-c.y)*u):(r=(e.max.y-c.y)*u,o=(e.min.y-c.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(l=(e.min.z-c.z)*d,a=(e.max.z-c.z)*d):(l=(e.max.z-c.z)*d,a=(e.min.z-c.z)*d),n>a||l>s)||((l>n||n!==n)&&(n=l),(a<s||s!==s)&&(s=a),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,vi)!==null}intersectTriangle(e,t,n,s,r){Sh.subVectors(t,e),Oa.subVectors(n,e),Th.crossVectors(Sh,Oa);let o=this.direction.dot(Th),l;if(o>0){if(s)return null;l=1}else if(o<0)l=-1,o=-o;else return null;Wi.subVectors(this.origin,e);let a=l*this.direction.dot(Oa.crossVectors(Wi,Oa));if(a<0)return null;let h=l*this.direction.dot(Sh.cross(Wi));if(h<0||a+h>o)return null;let u=-l*Wi.dot(Th);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},et=class extends rn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=Bl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},bf=new ot,ds=new Es,Ba=new yn,Ef=new L,ka=new L,Ha=new L,Ga=new L,wh=new L,Va=new L,Sf=new L,Wa=new L,N=class extends Ut{constructor(e=new At,t=new et){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(r&&l){Va.set(0,0,0);for(let a=0,h=r.length;a<h;a++){let u=l[a],d=r[a];u!==0&&(wh.fromBufferAttribute(d,e),o?Va.addScaledVector(wh,u):Va.addScaledVector(wh.sub(t),u))}t.add(Va)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ba.copy(n.boundingSphere),Ba.applyMatrix4(r),ds.copy(e.ray).recast(e.near),!(Ba.containsPoint(ds.origin)===!1&&(ds.intersectSphere(Ba,Ef)===null||ds.origin.distanceToSquared(Ef)>(e.far-e.near)**2))&&(bf.copy(r).invert(),ds.copy(e.ray).applyMatrix4(bf),!(n.boundingBox!==null&&ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ds)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,l=r.index,a=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,c=r.groups,f=r.drawRange;if(l!==null)if(Array.isArray(o))for(let m=0,y=c.length;m<y;m++){let p=c[m],g=o[p.materialIndex],S=Math.max(p.start,f.start),T=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let v=S,C=T;v<C;v+=3){let b=l.getX(v),M=l.getX(v+1),x=l.getX(v+2);s=Xa(this,g,e,n,h,u,d,b,M,x),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let p=m,g=y;p<g;p+=3){let S=l.getX(p),T=l.getX(p+1),v=l.getX(p+2);s=Xa(this,o,e,n,h,u,d,S,T,v),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(a!==void 0)if(Array.isArray(o))for(let m=0,y=c.length;m<y;m++){let p=c[m],g=o[p.materialIndex],S=Math.max(p.start,f.start),T=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let v=S,C=T;v<C;v+=3){let b=v,M=v+1,x=v+2;s=Xa(this,g,e,n,h,u,d,b,M,x),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let p=m,g=y;p<g;p+=3){let S=p,T=p+1,v=p+2;s=Xa(this,o,e,n,h,u,d,S,T,v),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Tg(i,e,t,n,s,r,o,l){let a;if(e.side===sn?a=n.intersectTriangle(o,r,s,!0,l):a=n.intersectTriangle(s,r,o,e.side===Yn,l),a===null)return null;Wa.copy(l),Wa.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(Wa);return h<t.near||h>t.far?null:{distance:h,point:Wa.clone(),object:i}}function Xa(i,e,t,n,s,r,o,l,a,h){i.getVertexPosition(l,ka),i.getVertexPosition(a,Ha),i.getVertexPosition(h,Ga);let u=Tg(i,e,t,n,ka,Ha,Ga,Sf);if(u){let d=new L;bi.getBarycoord(Sf,ka,Ha,Ga,d),s&&(u.uv=bi.getInterpolatedAttribute(s,l,a,h,d,new pe)),r&&(u.uv1=bi.getInterpolatedAttribute(r,l,a,h,d,new pe)),o&&(u.normal=bi.getInterpolatedAttribute(o,l,a,h,d,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let c={a:l,b:a,c:h,normal:new L,materialIndex:0};bi.getNormal(ka,Ha,Ga,c.normal),u.face=c,u.barycoord=d}return u}var to=new bt,Tf=new bt,wf=new bt,wg=new bt,Af=new ot,qa=new L,Ah=new yn,Rf=new ot,Rh=new Es,vo=class extends N{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=zh,this.bindMatrix=new ot,this.bindMatrixInverse=new ot,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Cn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,qa),this.boundingBox.expandByPoint(qa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new yn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,qa),this.boundingSphere.expandByPoint(qa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ah.copy(this.boundingSphere),Ah.applyMatrix4(s),e.ray.intersectsSphere(Ah)!==!1&&(Rf.copy(s).invert(),Rh.copy(e.ray).applyMatrix4(Rf),!(this.boundingBox!==null&&Rh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Rh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new bt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===zh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===vp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ye("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Tf.fromBufferAttribute(s.attributes.skinIndex,e),wf.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(to.copy(t),t.set(0,0,0,0)):(to.set(...t,1),t.set(0,0,0)),to.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=wf.getComponent(r);if(o!==0){let l=Tf.getComponent(r);Af.multiplyMatrices(n.bones[l].matrixWorld,n.boneInverses[l]),t.addScaledVector(wg.copy(to).applyMatrix4(Af),o)}}return t.isVector4&&(t.w=to.w),t.applyMatrix4(this.bindMatrixInverse)}},xr=class extends Ut{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ki=class extends $t{constructor(e=null,t=1,n=1,s,r,o,l,a,h=Bt,u=Bt,d,c){super(null,o,l,a,h,u,s,r,d,c),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Cf=new ot,Ag=new ot,Mo=class i{constructor(e=[],t=[]){this.uuid=Bn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ye("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ot)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ot;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let l=e[r]?e[r].matrixWorld:Ag;Cf.multiplyMatrices(l,t[r]),Cf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ki(t,e,e,Dn,Ln);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(Ye("Skeleton: No bone found with UUID:",r),o=new xr),this.bones.push(o),this.boneInverses.push(new ot().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let l=n[s];e.boneInverses.push(l.toArray())}return e}},Ji=class extends Ft{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},rr=new ot,If=new ot,Ya=[],Pf=new Cn,Rg=new ot,no=new N,io=new yn,bo=class extends N{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ji(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Rg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Cn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rr),Pf.copy(e.boundingBox).applyMatrix4(rr),this.boundingBox.union(Pf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new yn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rr),io.copy(e.boundingSphere).applyMatrix4(rr),this.boundingSphere.union(io)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let l=0;l<n.length;l++)n[l]=s[o+l]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(no.geometry=this.geometry,no.material=this.material,no.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),io.copy(this.boundingSphere),io.applyMatrix4(n),e.ray.intersectsSphere(io)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,rr),If.multiplyMatrices(n,rr),no.matrixWorld=If,no.raycast(e,Ya);for(let o=0,l=Ya.length;o<l;o++){let a=Ya[o];a.instanceId=r,a.object=this,t.push(a)}Ya.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ji(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ki(new Float32Array(s*this.count),s,this.count,ql,Ln));let r=this.morphTexture.source.data.data,o=0;for(let h=0;h<n.length;h++)o+=n[h];let l=this.geometry.morphTargetsRelative?1:1-o,a=s*e;return r[a]=l,r.set(n,a+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ch=new L,Cg=new L,Ig=new rt,si=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ch.subVectors(n,t).cross(Cg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Ch),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ig.getNormalMatrix(e),s=this.coplanarPoint(Ch).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},fs=new yn,Pg=new pe(.5,.5),Za=new L,yr=class{constructor(e=new si,t=new si,n=new si,s=new si,r=new si,o=new si){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=qn,n=!1){let s=this.planes,r=e.elements,o=r[0],l=r[1],a=r[2],h=r[3],u=r[4],d=r[5],c=r[6],f=r[7],m=r[8],y=r[9],p=r[10],g=r[11],S=r[12],T=r[13],v=r[14],C=r[15];if(s[0].setComponents(h-o,f-u,g-m,C-S).normalize(),s[1].setComponents(h+o,f+u,g+m,C+S).normalize(),s[2].setComponents(h+l,f+d,g+y,C+T).normalize(),s[3].setComponents(h-l,f-d,g-y,C-T).normalize(),n)s[4].setComponents(a,c,p,v).normalize(),s[5].setComponents(h-a,f-c,g-p,C-v).normalize();else if(s[4].setComponents(h-a,f-c,g-p,C-v).normalize(),t===qn)s[5].setComponents(h+a,f+c,g+p,C+v).normalize();else if(t===ur)s[5].setComponents(a,c,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(e){fs.center.set(0,0,0);let t=Pg.distanceTo(e.center);return fs.radius=.7071067811865476+t,fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Za.x=s.normal.x>0?e.max.x:e.min.x,Za.y=s.normal.y>0?e.max.y:e.min.y,Za.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Za)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var _r=class extends rn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},yl=new L,_l=new L,Lf=new ot,so=new Es,Ka=new yn,Ih=new L,Df=new L,Ss=class extends Ut{constructor(e=new At,t=new _r){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)yl.fromBufferAttribute(t,s-1),_l.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=yl.distanceTo(_l);e.setAttribute("lineDistance",new at(n,1))}else Ye("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ka.copy(n.boundingSphere),Ka.applyMatrix4(s),Ka.radius+=r,e.ray.intersectsSphere(Ka)===!1)return;Lf.copy(s).invert(),so.copy(e.ray).applyMatrix4(Lf);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),a=l*l,h=this.isLineSegments?2:1,u=n.index,c=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let y=f,p=m-1;y<p;y+=h){let g=u.getX(y),S=u.getX(y+1),T=Ja(this,e,so,a,g,S,y);T&&t.push(T)}if(this.isLineLoop){let y=u.getX(m-1),p=u.getX(f),g=Ja(this,e,so,a,y,p,m-1);g&&t.push(g)}}else{let f=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let y=f,p=m-1;y<p;y+=h){let g=Ja(this,e,so,a,y,y+1,y);g&&t.push(g)}if(this.isLineLoop){let y=Ja(this,e,so,a,m-1,f,m-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Ja(i,e,t,n,s,r,o){let l=i.geometry.attributes.position;if(yl.fromBufferAttribute(l,s),_l.fromBufferAttribute(l,r),t.distanceSqToSegment(yl,_l,Ih,Df)>n)return;Ih.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(Ih);if(!(h<e.near||h>e.far))return{distance:h,point:Df.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Nf=new L,Uf=new L,Eo=class extends Ss{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Nf.fromBufferAttribute(t,s),Uf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Nf.distanceTo(Uf);e.setAttribute("lineDistance",new at(n,1))}else Ye("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},So=class extends Ss{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},vr=class extends rn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},zf=new ot,Gh=new Es,$a=new yn,ja=new L,To=class extends Ut{constructor(e=new At,t=new vr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$a.copy(n.boundingSphere),$a.applyMatrix4(s),$a.radius+=r,e.ray.intersectsSphere($a)===!1)return;zf.copy(s).invert(),Gh.copy(e.ray).applyMatrix4(zf);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),a=l*l,h=n.index,d=n.attributes.position;if(h!==null){let c=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let m=c,y=f;m<y;m++){let p=h.getX(m);ja.fromBufferAttribute(d,p),Ff(ja,p,a,s,e,t,this)}}else{let c=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let m=c,y=f;m<y;m++)ja.fromBufferAttribute(d,m),Ff(ja,m,a,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Ff(i,e,t,n,s,r,o){let l=Gh.distanceSqToPoint(i);if(l<t){let a=new L;Gh.closestPointToPoint(i,a),a.applyMatrix4(n);let h=s.ray.origin.distanceTo(a);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(l),point:a,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var wo=class extends $t{constructor(e=[],t=Qi,n,s,r,o,l,a,h,u){super(e,t,n,s,r,o,l,a,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Mr=class extends $t{constructor(e,t,n,s,r,o,l,a,h){super(e,t,n,s,r,o,l,a,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Si=class extends $t{constructor(e,t,n=$n,s,r,o,l=Bt,a=Bt,h,u=oi,d=1){if(u!==oi&&u!==es)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let c={width:e,height:t,depth:d};super(c,s,r,o,l,a,u,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new pr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},vl=class extends Si{constructor(e,t=$n,n=Qi,s,r,o=Bt,l=Bt,a,h=oi){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,l,a,h),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ao=class extends $t{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},gt=class i extends At{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let a=[],h=[],u=[],d=[],c=0,f=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(a),this.setAttribute("position",new at(h,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(d,2));function m(y,p,g,S,T,v,C,b,M,x,A){let I=v/M,P=C/x,U=v/2,W=C/2,ee=b/2,k=M+1,J=x+1,Z=0,le=0,ge=new L;for(let Me=0;Me<J;Me++){let _e=Me*P-W;for(let re=0;re<k;re++){let D=re*I-U;ge[y]=D*S,ge[p]=_e*T,ge[g]=ee,h.push(ge.x,ge.y,ge.z),ge[y]=0,ge[p]=0,ge[g]=b>0?1:-1,u.push(ge.x,ge.y,ge.z),d.push(re/M),d.push(1-Me/x),Z+=1}}for(let Me=0;Me<x;Me++)for(let _e=0;_e<M;_e++){let re=c+_e+k*Me,D=c+_e+k*(Me+1),z=c+(_e+1)+k*(Me+1),te=c+(_e+1)+k*Me;a.push(re,D,te),a.push(D,z,te),le+=6}l.addGroup(f,le,A),f+=le,c+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Ts=class i extends At{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],l=[],a=[],h=[],u=t/2,d=Math.PI/2*e,c=t,f=2*d+c,m=n*2+r,y=s+1,p=new L,g=new L;for(let S=0;S<=m;S++){let T=0,v=0,C=0,b=0;if(S<=n){let A=S/n,I=A*Math.PI/2;v=-u-e*Math.cos(I),C=e*Math.sin(I),b=-e*Math.cos(I),T=A*d}else if(S<=n+r){let A=(S-n)/r;v=-u+A*t,C=e,b=0,T=d+A*c}else{let A=(S-n-r)/n,I=A*Math.PI/2;v=u+e*Math.sin(I),C=e*Math.cos(I),b=e*Math.sin(I),T=d+c+A*d}let M=Math.max(0,Math.min(1,T/f)),x=0;S===0?x=.5/s:S===m&&(x=-.5/s);for(let A=0;A<=s;A++){let I=A/s,P=I*Math.PI*2,U=Math.sin(P),W=Math.cos(P);g.x=-C*W,g.y=v,g.z=C*U,l.push(g.x,g.y,g.z),p.set(-C*W,b,C*U),p.normalize(),a.push(p.x,p.y,p.z),h.push(I+x,M)}if(S>0){let A=(S-1)*y;for(let I=0;I<s;I++){let P=A+I,U=A+I+1,W=S*y+I,ee=S*y+I+1;o.push(P,U,W),o.push(U,ee,W)}}}this.setIndex(o),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(a,3)),this.setAttribute("uv",new at(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Zn=class i extends At{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],l=[],a=[],h=new L,u=new pe;o.push(0,0,0),l.push(0,0,1),a.push(.5,.5);for(let d=0,c=3;d<=t;d++,c+=3){let f=n+d/t*s;h.x=e*Math.cos(f),h.y=e*Math.sin(f),o.push(h.x,h.y,h.z),l.push(0,0,1),u.x=(o[c]/e+1)/2,u.y=(o[c+1]/e+1)/2,a.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new at(o,3)),this.setAttribute("normal",new at(l,3)),this.setAttribute("uv",new at(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},We=class i extends At{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,l=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:l,thetaLength:a};let h=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],c=[],f=[],m=0,y=[],p=n/2,g=0;S(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new at(d,3)),this.setAttribute("normal",new at(c,3)),this.setAttribute("uv",new at(f,2));function S(){let v=new L,C=new L,b=0,M=(t-e)/n;for(let x=0;x<=r;x++){let A=[],I=x/r,P=I*(t-e)+e;for(let U=0;U<=s;U++){let W=U/s,ee=W*a+l,k=Math.sin(ee),J=Math.cos(ee);C.x=P*k,C.y=-I*n+p,C.z=P*J,d.push(C.x,C.y,C.z),v.set(k,M,J).normalize(),c.push(v.x,v.y,v.z),f.push(W,1-I),A.push(m++)}y.push(A)}for(let x=0;x<s;x++)for(let A=0;A<r;A++){let I=y[A][x],P=y[A+1][x],U=y[A+1][x+1],W=y[A][x+1];(e>0||A!==0)&&(u.push(I,P,W),b+=3),(t>0||A!==r-1)&&(u.push(P,U,W),b+=3)}h.addGroup(g,b,0),g+=b}function T(v){let C=m,b=new pe,M=new L,x=0,A=v===!0?e:t,I=v===!0?1:-1;for(let U=1;U<=s;U++)d.push(0,p*I,0),c.push(0,I,0),f.push(.5,.5),m++;let P=m;for(let U=0;U<=s;U++){let ee=U/s*a+l,k=Math.cos(ee),J=Math.sin(ee);M.x=A*J,M.y=p*I,M.z=A*k,d.push(M.x,M.y,M.z),c.push(0,I,0),b.x=k*.5+.5,b.y=J*.5*I+.5,f.push(b.x,b.y),m++}for(let U=0;U<s;U++){let W=C+U,ee=P+U;v===!0?u.push(ee,ee+1,W):u.push(ee+1,ee,W),x+=3}h.addGroup(g,x,v===!0?1:2),g+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Qt=class i extends We{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,l=Math.PI*2){super(0,e,t,n,s,r,o,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},br=class i extends At{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];l(s),h(n),u(),this.setAttribute("position",new at(r,3)),this.setAttribute("normal",new at(r.slice(),3)),this.setAttribute("uv",new at(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(S){let T=new L,v=new L,C=new L;for(let b=0;b<t.length;b+=3)f(t[b+0],T),f(t[b+1],v),f(t[b+2],C),a(T,v,C,S)}function a(S,T,v,C){let b=C+1,M=[];for(let x=0;x<=b;x++){M[x]=[];let A=S.clone().lerp(v,x/b),I=T.clone().lerp(v,x/b),P=b-x;for(let U=0;U<=P;U++)U===0&&x===b?M[x][U]=A:M[x][U]=A.clone().lerp(I,U/P)}for(let x=0;x<b;x++)for(let A=0;A<2*(b-x)-1;A++){let I=Math.floor(A/2);A%2===0?(c(M[x][I+1]),c(M[x+1][I]),c(M[x][I])):(c(M[x][I+1]),c(M[x+1][I+1]),c(M[x+1][I]))}}function h(S){let T=new L;for(let v=0;v<r.length;v+=3)T.x=r[v+0],T.y=r[v+1],T.z=r[v+2],T.normalize().multiplyScalar(S),r[v+0]=T.x,r[v+1]=T.y,r[v+2]=T.z}function u(){let S=new L;for(let T=0;T<r.length;T+=3){S.x=r[T+0],S.y=r[T+1],S.z=r[T+2];let v=p(S)/2/Math.PI+.5,C=g(S)/Math.PI+.5;o.push(v,1-C)}m(),d()}function d(){for(let S=0;S<o.length;S+=6){let T=o[S+0],v=o[S+2],C=o[S+4],b=Math.max(T,v,C),M=Math.min(T,v,C);b>.9&&M<.1&&(T<.2&&(o[S+0]+=1),v<.2&&(o[S+2]+=1),C<.2&&(o[S+4]+=1))}}function c(S){r.push(S.x,S.y,S.z)}function f(S,T){let v=S*3;T.x=e[v+0],T.y=e[v+1],T.z=e[v+2]}function m(){let S=new L,T=new L,v=new L,C=new L,b=new pe,M=new pe,x=new pe;for(let A=0,I=0;A<r.length;A+=9,I+=6){S.set(r[A+0],r[A+1],r[A+2]),T.set(r[A+3],r[A+4],r[A+5]),v.set(r[A+6],r[A+7],r[A+8]),b.set(o[I+0],o[I+1]),M.set(o[I+2],o[I+3]),x.set(o[I+4],o[I+5]),C.copy(S).add(T).add(v).divideScalar(3);let P=p(C);y(b,I+0,S,P),y(M,I+2,T,P),y(x,I+4,v,P)}}function y(S,T,v,C){C<0&&S.x===1&&(o[T]=S.x-1),v.x===0&&v.z===0&&(o[T]=C/2/Math.PI+.5)}function p(S){return Math.atan2(S.z,-S.x)}function g(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},ws=class i extends br{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var In=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ye("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let l=0,a=r-1,h;for(;l<=a;)if(s=Math.floor(l+(a-l)/2),h=n[s]-o,h<0)l=s+1;else if(h>0)a=s-1;else{a=s;break}if(s=a,n[s]===o)return s/(r-1);let u=n[s],c=n[s+1]-u,f=(o-u)/c;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),l=this.getPoint(r),a=t||(o.isVector2?new pe:new L);return a.copy(l).sub(o).normalize(),a}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,s=[],r=[],o=[],l=new L,a=new ot;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new L)}r[0]=new L,o[0]=new L;let h=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),c=Math.abs(s[0].z);u<=h&&(h=u,n.set(1,0,0)),d<=h&&(h=d,n.set(0,1,0)),c<=h&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),l.crossVectors(s[f-1],s[f]),l.length()>Number.EPSILON){l.normalize();let m=Math.acos(ft(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(a.makeRotationAxis(l,m))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(ft(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(l.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(a.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Er=class extends In{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,l=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=l,this.aRotation=a}getPoint(e,t=new pe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+e*r,a=this.aX+this.xRadius*Math.cos(l),h=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),c=a-this.aX,f=h-this.aY;a=c*u-f*d+this.aX,h=c*d+f*u+this.aY}return n.set(a,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ml=class extends Er{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function du(){let i=0,e=0,t=0,n=0;function s(r,o,l,a){i=r,e=l,t=-3*r+3*o-2*l-a,n=2*r-2*o+l+a}return{initCatmullRom:function(r,o,l,a,h){s(o,l,h*(l-r),h*(a-o))},initNonuniformCatmullRom:function(r,o,l,a,h,u,d){let c=(o-r)/h-(l-r)/(h+u)+(l-o)/u,f=(l-o)/u-(a-o)/(u+d)+(a-l)/d;c*=u,f*=u,s(o,l,c,f)},calc:function(r){let o=r*r,l=o*r;return i+e*r+t*o+n*l}}}var Of=new L,Bf=new L,Ph=new du,Lh=new du,Dh=new du,bl=class extends In{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,l=Math.floor(o),a=o-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:a===0&&l===r-1&&(l=r-2,a=1);let h,u;this.closed||l>0?h=s[(l-1)%r]:(Bf.subVectors(s[0],s[1]).add(s[0]),h=Bf);let d=s[l%r],c=s[(l+1)%r];if(this.closed||l+2<r?u=s[(l+2)%r]:(Of.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Of),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(h.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(c),f),p=Math.pow(c.distanceToSquared(u),f);y<1e-4&&(y=1),m<1e-4&&(m=y),p<1e-4&&(p=y),Ph.initNonuniformCatmullRom(h.x,d.x,c.x,u.x,m,y,p),Lh.initNonuniformCatmullRom(h.y,d.y,c.y,u.y,m,y,p),Dh.initNonuniformCatmullRom(h.z,d.z,c.z,u.z,m,y,p)}else this.curveType==="catmullrom"&&(Ph.initCatmullRom(h.x,d.x,c.x,u.x,this.tension),Lh.initCatmullRom(h.y,d.y,c.y,u.y,this.tension),Dh.initCatmullRom(h.z,d.z,c.z,u.z,this.tension));return n.set(Ph.calc(a),Lh.calc(a),Dh.calc(a)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function kf(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,l=i*i,a=i*l;return(2*t-2*n+r+o)*a+(-3*t+3*n-2*r-o)*l+r*i+t}function Lg(i,e){let t=1-i;return t*t*e}function Dg(i,e){return 2*(1-i)*i*e}function Ng(i,e){return i*i*e}function lo(i,e,t,n){return Lg(i,e)+Dg(i,t)+Ng(i,n)}function Ug(i,e){let t=1-i;return t*t*t*e}function zg(i,e){let t=1-i;return 3*t*t*i*e}function Fg(i,e){return 3*(1-i)*i*i*e}function Og(i,e){return i*i*i*e}function co(i,e,t,n,s){return Ug(i,e)+zg(i,t)+Fg(i,n)+Og(i,s)}var Ro=class extends In{constructor(e=new pe,t=new pe,n=new pe,s=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new pe){let n=t,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(co(e,s.x,r.x,o.x,l.x),co(e,s.y,r.y,o.y,l.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},El=class extends In{constructor(e=new L,t=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(co(e,s.x,r.x,o.x,l.x),co(e,s.y,r.y,o.y,l.y),co(e,s.z,r.z,o.z,l.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Co=class extends In{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sl=class extends In{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Io=class extends In{constructor(e=new pe,t=new pe,n=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new pe){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(lo(e,s.x,r.x,o.x),lo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tl=class extends In{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(lo(e,s.x,r.x,o.x),lo(e,s.y,r.y,o.y),lo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Po=class extends In{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),l=r-o,a=s[o===0?o:o-1],h=s[o],u=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(kf(l,a.x,h.x,u.x,d.x),kf(l,a.y,h.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new pe().fromArray(s))}return this}},Vh=Object.freeze({__proto__:null,ArcCurve:Ml,CatmullRomCurve3:bl,CubicBezierCurve:Ro,CubicBezierCurve3:El,EllipseCurve:Er,LineCurve:Co,LineCurve3:Sl,QuadraticBezierCurve:Io,QuadraticBezierCurve3:Tl,SplineCurve:Po}),wl=class extends In{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,l=this.curves[r],a=l.getLength(),h=a===0?0:1-o/a;return l.getPointAt(h,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],l=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,a=o.getPoints(l);for(let h=0;h<a.length;h++){let u=a[h];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Vh[s.type]().fromJSON(s))}return this}},Lo=class extends wl{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Co(this.currentPoint.clone(),new pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Io(this.currentPoint.clone(),new pe(e,t),new pe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let l=new Ro(this.currentPoint.clone(),new pe(e,t),new pe(n,s),new pe(r,o));return this.curves.push(l),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Po(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let l=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(e+l,t+a,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,l,a){let h=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+h,t+u,n,s,r,o,l,a),this}absellipse(e,t,n,s,r,o,l,a){let h=new Er(e,t,n,s,r,o,l,a);if(this.curves.length>0){let d=h.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(h);let u=h.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Sr=class extends Lo{constructor(e){super(e),this.uuid=Bn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Lo().fromJSON(s))}return this}};function Bg(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=zp(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let l,a,h;if(n&&(r=Wg(i,e,r,t)),i.length>80*t){l=i[0],a=i[1];let u=l,d=a;for(let c=t;c<s;c+=t){let f=i[c],m=i[c+1];f<l&&(l=f),m<a&&(a=m),f>u&&(u=f),m>d&&(d=m)}h=Math.max(u-l,d-a),h=h!==0?32767/h:0}return Do(r,o,t,l,a,h,0),o}function zp(i,e,t,n,s){let r;if(s===tx(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Hf(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Hf(o/n|0,i[o],i[o+1],r);return r&&Tr(r,r.next)&&(Uo(r),r=r.next),r}function As(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Tr(t,t.next)||Ot(t.prev,t,t.next)===0)){if(Uo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Do(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Kg(i,n,s,r);let l=i;for(;i.prev!==i.next;){let a=i.prev,h=i.next;if(r?Hg(i,n,s,r):kg(i)){e.push(a.i,i.i,h.i),Uo(i),i=h.next,l=h.next;continue}if(i=h,i===l){o?o===1?(i=Gg(As(i),e),Do(i,e,t,n,s,r,2)):o===2&&Vg(i,e,t,n,s,r):Do(As(i),e,t,n,s,r,1);break}}}function kg(i){let e=i.prev,t=i,n=i.next;if(Ot(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,l=e.y,a=t.y,h=n.y,u=Math.min(s,r,o),d=Math.min(l,a,h),c=Math.max(s,r,o),f=Math.max(l,a,h),m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=c&&m.y>=d&&m.y<=f&&ro(s,l,r,a,o,h,m.x,m.y)&&Ot(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Hg(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Ot(s,r,o)>=0)return!1;let l=s.x,a=r.x,h=o.x,u=s.y,d=r.y,c=o.y,f=Math.min(l,a,h),m=Math.min(u,d,c),y=Math.max(l,a,h),p=Math.max(u,d,c),g=Wh(f,m,e,t,n),S=Wh(y,p,e,t,n),T=i.prevZ,v=i.nextZ;for(;T&&T.z>=g&&v&&v.z<=S;){if(T.x>=f&&T.x<=y&&T.y>=m&&T.y<=p&&T!==s&&T!==o&&ro(l,u,a,d,h,c,T.x,T.y)&&Ot(T.prev,T,T.next)>=0||(T=T.prevZ,v.x>=f&&v.x<=y&&v.y>=m&&v.y<=p&&v!==s&&v!==o&&ro(l,u,a,d,h,c,v.x,v.y)&&Ot(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;T&&T.z>=g;){if(T.x>=f&&T.x<=y&&T.y>=m&&T.y<=p&&T!==s&&T!==o&&ro(l,u,a,d,h,c,T.x,T.y)&&Ot(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;v&&v.z<=S;){if(v.x>=f&&v.x<=y&&v.y>=m&&v.y<=p&&v!==s&&v!==o&&ro(l,u,a,d,h,c,v.x,v.y)&&Ot(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Gg(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Tr(n,s)&&Op(n,t,t.next,s)&&No(n,s)&&No(s,n)&&(e.push(n.i,t.i,s.i),Uo(t),Uo(t.next),t=i=s),t=t.next}while(t!==i);return As(t)}function Vg(i,e,t,n,s,r){let o=i;do{let l=o.next.next;for(;l!==o.prev;){if(o.i!==l.i&&jg(o,l)){let a=Bp(o,l);o=As(o,o.next),a=As(a,a.next),Do(o,e,t,n,s,r,0),Do(a,e,t,n,s,r,0);return}l=l.next}o=o.next}while(o!==i)}function Wg(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let l=e[r]*n,a=r<o-1?e[r+1]*n:i.length,h=zp(i,l,a,n,!1);h===h.next&&(h.steiner=!0),s.push($g(h))}s.sort(Xg);for(let r=0;r<s.length;r++)t=qg(s[r],t);return t}function Xg(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function qg(i,e){let t=Yg(i,e);if(!t)return e;let n=Bp(t,i);return As(n,n.next),As(t,t.next)}function Yg(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Tr(i,t))return t;do{if(Tr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,o=t.x<t.next.x?t:t.next,d===n))return o}t=t.next}while(t!==e);if(!o)return null;let l=o,a=o.x,h=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=a&&n!==t.x&&Fp(s<h?n:r,s,a,h,s<h?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);No(t,i)&&(d<u||d===u&&(t.x>o.x||t.x===o.x&&Zg(o,t)))&&(o=t,u=d)}t=t.next}while(t!==l);return o}function Zg(i,e){return Ot(i.prev,i,e.prev)<0&&Ot(e.next,i,i.next)<0}function Kg(i,e,t,n){let s=i;do s.z===0&&(s.z=Wh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Jg(s)}function Jg(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,l=0;for(let h=0;h<t&&(l++,o=o.nextZ,!!o);h++);let a=t;for(;l>0||a>0&&o;)l!==0&&(a===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,l--):(s=o,o=o.nextZ,a--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Wh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function $g(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Fp(i,e,t,n,s,r,o,l){return(s-o)*(e-l)>=(i-o)*(r-l)&&(i-o)*(n-l)>=(t-o)*(e-l)&&(t-o)*(r-l)>=(s-o)*(n-l)}function ro(i,e,t,n,s,r,o,l){return!(i===o&&e===l)&&Fp(i,e,t,n,s,r,o,l)}function jg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Qg(i,e)&&(No(i,e)&&No(e,i)&&ex(i,e)&&(Ot(i.prev,i,e.prev)||Ot(i,e.prev,e))||Tr(i,e)&&Ot(i.prev,i,i.next)>0&&Ot(e.prev,e,e.next)>0)}function Ot(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Tr(i,e){return i.x===e.x&&i.y===e.y}function Op(i,e,t,n){let s=el(Ot(i,e,t)),r=el(Ot(i,e,n)),o=el(Ot(t,n,i)),l=el(Ot(t,n,e));return!!(s!==r&&o!==l||s===0&&Qa(i,t,e)||r===0&&Qa(i,n,e)||o===0&&Qa(t,i,n)||l===0&&Qa(t,e,n))}function Qa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function el(i){return i>0?1:i<0?-1:0}function Qg(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Op(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function No(i,e){return Ot(i.prev,i,i.next)<0?Ot(i,e,i.next)>=0&&Ot(i,i.prev,e)>=0:Ot(i,e,i.prev)<0||Ot(i,i.next,e)<0}function ex(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Bp(i,e){let t=Xh(i.i,i.x,i.y),n=Xh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Hf(i,e,t,n){let s=Xh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Uo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Xh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function tx(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var qh=class{static triangulate(e,t,n=2){return Bg(e,t,n)}},ms=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Gf(e),Vf(n,e);let o=e.length;t.forEach(Gf);for(let a=0;a<t.length;a++)s.push(o),o+=t[a].length,Vf(n,t[a]);let l=qh.triangulate(n,s);for(let a=0;a<l.length;a+=3)r.push(l.slice(a,a+3));return r}};function Gf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Vf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var zo=class i extends At{constructor(e=new Sr([new pe(.5,.5),new pe(-.5,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let l=0,a=e.length;l<a;l++){let h=e[l];o(h)}this.setAttribute("position",new at(s,3)),this.setAttribute("uv",new at(r,2)),this.computeVertexNormals();function o(l){let a=[],h=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,c=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:nx,T,v=!1,C,b,M,x;if(g){T=g.getSpacedPoints(u),v=!0,c=!1;let G=g.isCatmullRomCurve3?g.closed:!1;C=g.computeFrenetFrames(u,G),b=new L,M=new L,x=new L}c||(p=0,f=0,m=0,y=0);let A=l.extractPoints(h),I=A.shape,P=A.holes;if(!ms.isClockWise(I)){I=I.reverse();for(let G=0,$=P.length;G<$;G++){let j=P[G];ms.isClockWise(j)&&(P[G]=j.reverse())}}function W(G){let j=10000000000000001e-36,de=G[0];for(let me=1;me<=G.length;me++){let ye=me%G.length,Oe=G[ye],He=Oe.x-de.x,Ge=Oe.y-de.y,E=He*He+Ge*Ge,K=Math.max(Math.abs(Oe.x),Math.abs(Oe.y),Math.abs(de.x),Math.abs(de.y)),ne=j*K*K;if(E<=ne){G.splice(ye,1),me--;continue}de=Oe}}W(I),P.forEach(W);let ee=P.length,k=I;for(let G=0;G<ee;G++){let $=P[G];I=I.concat($)}function J(G,$,j){return $||Qe("ExtrudeGeometry: vec does not exist"),G.clone().addScaledVector($,j)}let Z=I.length;function le(G,$,j){let de,me,ye,Oe=G.x-$.x,He=G.y-$.y,Ge=j.x-G.x,E=j.y-G.y,K=Oe*Oe+He*He,ne=Oe*E-He*Ge;if(Math.abs(ne)>Number.EPSILON){let w=Math.sqrt(K),_=Math.sqrt(Ge*Ge+E*E),F=$.x-He/w,V=$.y+Oe/w,ie=j.x-E/_,be=j.y+Ge/_,Se=((ie-F)*E-(be-V)*Ge)/(Oe*E-He*Ge);de=F+Oe*Se-G.x,me=V+He*Se-G.y;let oe=de*de+me*me;if(oe<=2)return new pe(de,me);ye=Math.sqrt(oe/2)}else{let w=!1;Oe>Number.EPSILON?Ge>Number.EPSILON&&(w=!0):Oe<-Number.EPSILON?Ge<-Number.EPSILON&&(w=!0):Math.sign(He)===Math.sign(E)&&(w=!0),w?(de=-He,me=Oe,ye=Math.sqrt(K)):(de=Oe,me=He,ye=Math.sqrt(K/2))}return new pe(de/ye,me/ye)}let ge=[];for(let G=0,$=k.length,j=$-1,de=G+1;G<$;G++,j++,de++)j===$&&(j=0),de===$&&(de=0),ge[G]=le(k[G],k[j],k[de]);let Me=[],_e,re=ge.concat();for(let G=0,$=ee;G<$;G++){let j=P[G];_e=[];for(let de=0,me=j.length,ye=me-1,Oe=de+1;de<me;de++,ye++,Oe++)ye===me&&(ye=0),Oe===me&&(Oe=0),_e[de]=le(j[de],j[ye],j[Oe]);Me.push(_e),re=re.concat(_e)}let D;if(p===0)D=ms.triangulateShape(k,P);else{let G=[],$=[];for(let j=0;j<p;j++){let de=j/p,me=f*Math.cos(de*Math.PI/2),ye=m*Math.sin(de*Math.PI/2)+y;for(let Oe=0,He=k.length;Oe<He;Oe++){let Ge=J(k[Oe],ge[Oe],ye);Ee(Ge.x,Ge.y,-me),de===0&&G.push(Ge)}for(let Oe=0,He=ee;Oe<He;Oe++){let Ge=P[Oe];_e=Me[Oe];let E=[];for(let K=0,ne=Ge.length;K<ne;K++){let w=J(Ge[K],_e[K],ye);Ee(w.x,w.y,-me),de===0&&E.push(w)}de===0&&$.push(E)}}D=ms.triangulateShape(G,$)}let z=D.length,te=m+y;for(let G=0;G<Z;G++){let $=c?J(I[G],re[G],te):I[G];v?(M.copy(C.normals[0]).multiplyScalar($.x),b.copy(C.binormals[0]).multiplyScalar($.y),x.copy(T[0]).add(M).add(b),Ee(x.x,x.y,x.z)):Ee($.x,$.y,0)}for(let G=1;G<=u;G++)for(let $=0;$<Z;$++){let j=c?J(I[$],re[$],te):I[$];v?(M.copy(C.normals[G]).multiplyScalar(j.x),b.copy(C.binormals[G]).multiplyScalar(j.y),x.copy(T[G]).add(M).add(b),Ee(x.x,x.y,x.z)):Ee(j.x,j.y,d/u*G)}for(let G=p-1;G>=0;G--){let $=G/p,j=f*Math.cos($*Math.PI/2),de=m*Math.sin($*Math.PI/2)+y;for(let me=0,ye=k.length;me<ye;me++){let Oe=J(k[me],ge[me],de);Ee(Oe.x,Oe.y,d+j)}for(let me=0,ye=P.length;me<ye;me++){let Oe=P[me];_e=Me[me];for(let He=0,Ge=Oe.length;He<Ge;He++){let E=J(Oe[He],_e[He],de);v?Ee(E.x,E.y+T[u-1].y,T[u-1].x+j):Ee(E.x,E.y,d+j)}}}H(),ce();function H(){let G=s.length/3;if(c){let $=0,j=Z*$;for(let de=0;de<z;de++){let me=D[de];Te(me[2]+j,me[1]+j,me[0]+j)}$=u+p*2,j=Z*$;for(let de=0;de<z;de++){let me=D[de];Te(me[0]+j,me[1]+j,me[2]+j)}}else{for(let $=0;$<z;$++){let j=D[$];Te(j[2],j[1],j[0])}for(let $=0;$<z;$++){let j=D[$];Te(j[0]+Z*u,j[1]+Z*u,j[2]+Z*u)}}n.addGroup(G,s.length/3-G,0)}function ce(){let G=s.length/3,$=0;ae(k,$),$+=k.length;for(let j=0,de=P.length;j<de;j++){let me=P[j];ae(me,$),$+=me.length}n.addGroup(G,s.length/3-G,1)}function ae(G,$){let j=G.length;for(;--j>=0;){let de=j,me=j-1;me<0&&(me=G.length-1);for(let ye=0,Oe=u+p*2;ye<Oe;ye++){let He=Z*ye,Ge=Z*(ye+1),E=$+de+He,K=$+me+He,ne=$+me+Ge,w=$+de+Ge;X(E,K,ne,w)}}}function Ee(G,$,j){a.push(G),a.push($),a.push(j)}function Te(G,$,j){ve(G),ve($),ve(j);let de=s.length/3,me=S.generateTopUV(n,s,de-3,de-2,de-1);se(me[0]),se(me[1]),se(me[2])}function X(G,$,j,de){ve(G),ve($),ve(de),ve($),ve(j),ve(de);let me=s.length/3,ye=S.generateSideWallUV(n,s,me-6,me-3,me-2,me-1);se(ye[0]),se(ye[1]),se(ye[3]),se(ye[1]),se(ye[2]),se(ye[3])}function ve(G){s.push(a[G*3+0]),s.push(a[G*3+1]),s.push(a[G*3+2])}function se(G){r.push(G.x),r.push(G.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return ix(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let l=t[e.shapes[r]];n.push(l)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Vh[s.type]().fromJSON(s)),new i(n,e.options)}},nx={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],l=e[n*3],a=e[n*3+1],h=e[s*3],u=e[s*3+1];return[new pe(r,o),new pe(l,a),new pe(h,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],l=e[t*3+1],a=e[t*3+2],h=e[n*3],u=e[n*3+1],d=e[n*3+2],c=e[s*3],f=e[s*3+1],m=e[s*3+2],y=e[r*3],p=e[r*3+1],g=e[r*3+2];return Math.abs(l-u)<Math.abs(o-h)?[new pe(o,1-a),new pe(h,1-d),new pe(c,1-m),new pe(y,1-g)]:[new pe(l,1-a),new pe(u,1-d),new pe(f,1-m),new pe(p,1-g)]}};function ix(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ti=class i extends br{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Fo=class i extends At{constructor(e=[new pe(0,-.5),new pe(.5,0),new pe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ft(s,0,Math.PI*2);let r=[],o=[],l=[],a=[],h=[],u=1/t,d=new L,c=new pe,f=new L,m=new L,y=new L,p=0,g=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:p=e[S+1].x-e[S].x,g=e[S+1].y-e[S].y,f.x=g*1,f.y=-p,f.z=g*0,y.copy(f),f.normalize(),a.push(f.x,f.y,f.z);break;case e.length-1:a.push(y.x,y.y,y.z);break;default:p=e[S+1].x-e[S].x,g=e[S+1].y-e[S].y,f.x=g*1,f.y=-p,f.z=g*0,m.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),a.push(f.x,f.y,f.z),y.copy(m)}for(let S=0;S<=t;S++){let T=n+S*u*s,v=Math.sin(T),C=Math.cos(T);for(let b=0;b<=e.length-1;b++){d.x=e[b].x*v,d.y=e[b].y,d.z=e[b].x*C,o.push(d.x,d.y,d.z),c.x=S/t,c.y=b/(e.length-1),l.push(c.x,c.y);let M=a[3*b+0]*v,x=a[3*b+1],A=a[3*b+0]*C;h.push(M,x,A)}}for(let S=0;S<t;S++)for(let T=0;T<e.length-1;T++){let v=T+S*e.length,C=v,b=v+e.length,M=v+e.length+1,x=v+1;r.push(C,b,x),r.push(M,x,b)}this.setIndex(r),this.setAttribute("position",new at(o,3)),this.setAttribute("uv",new at(l,2)),this.setAttribute("normal",new at(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},xn=class i extends br{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Rs=class i extends At{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,l=Math.floor(n),a=Math.floor(s),h=l+1,u=a+1,d=e/l,c=t/a,f=[],m=[],y=[],p=[];for(let g=0;g<u;g++){let S=g*c-o;for(let T=0;T<h;T++){let v=T*d-r;m.push(v,-S,0),y.push(0,0,1),p.push(T/l),p.push(1-g/a)}}for(let g=0;g<a;g++)for(let S=0;S<l;S++){let T=S+h*g,v=S+h*(g+1),C=S+1+h*(g+1),b=S+1+h*g;f.push(T,v,b),f.push(v,C,b)}this.setIndex(f),this.setAttribute("position",new at(m,3)),this.setAttribute("normal",new at(y,3)),this.setAttribute("uv",new at(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Pn=class i extends At{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let l=[],a=[],h=[],u=[],d=e,c=(t-e)/s,f=new L,m=new pe;for(let y=0;y<=s;y++){for(let p=0;p<=n;p++){let g=r+p/n*o;f.x=d*Math.cos(g),f.y=d*Math.sin(g),a.push(f.x,f.y,f.z),h.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,u.push(m.x,m.y)}d+=c}for(let y=0;y<s;y++){let p=y*(n+1);for(let g=0;g<n;g++){let S=g+p,T=S,v=S+n+1,C=S+n+2,b=S+1;l.push(T,v,b),l.push(v,C,b)}}this.setIndex(l),this.setAttribute("position",new at(a,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var it=class i extends At{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let a=Math.min(o+l,Math.PI),h=0,u=[],d=new L,c=new L,f=[],m=[],y=[],p=[];for(let g=0;g<=n;g++){let S=[],T=g/n,v=o+T*l,C=e*Math.cos(v),b=Math.sqrt(e*e-C*C),M=0;g===0&&o===0?M=.5/t:g===n&&a===Math.PI&&(M=-.5/t);for(let x=0;x<=t;x++){let A=x/t,I=s+A*r;d.x=-b*Math.cos(I),d.y=C,d.z=b*Math.sin(I),m.push(d.x,d.y,d.z),c.copy(d).normalize(),y.push(c.x,c.y,c.z),p.push(A+M,1-T),S.push(h++)}u.push(S)}for(let g=0;g<n;g++)for(let S=0;S<t;S++){let T=u[g][S+1],v=u[g][S],C=u[g+1][S],b=u[g+1][S+1];(g!==0||o>0)&&f.push(T,v,b),(g!==n-1||a<Math.PI)&&f.push(v,C,b)}this.setIndex(f),this.setAttribute("position",new at(m,3)),this.setAttribute("normal",new at(y,3)),this.setAttribute("uv",new at(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Dt=class i extends At{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let a=[],h=[],u=[],d=[],c=new L,f=new L,m=new L;for(let y=0;y<=n;y++){let p=o+y/n*l;for(let g=0;g<=s;g++){let S=g/s*r;f.x=(e+t*Math.cos(p))*Math.cos(S),f.y=(e+t*Math.cos(p))*Math.sin(S),f.z=t*Math.sin(p),h.push(f.x,f.y,f.z),c.x=e*Math.cos(S),c.y=e*Math.sin(S),m.subVectors(f,c).normalize(),u.push(m.x,m.y,m.z),d.push(g/s),d.push(y/n)}}for(let y=1;y<=n;y++)for(let p=1;p<=s;p++){let g=(s+1)*y+p-1,S=(s+1)*(y-1)+p-1,T=(s+1)*(y-1)+p,v=(s+1)*y+p;a.push(g,S,v),a.push(S,T,v)}this.setIndex(a),this.setAttribute("position",new at(h,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};function Us(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Wf(s))s.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Wf(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function un(i){let e={};for(let t=0;t<i.length;t++){let n=Us(i[t]);for(let s in n)e[s]=n[s]}return e}function Wf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function sx(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function fu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var jn={clone:Us,merge:un},rx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ox=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nt=class extends rn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rx,this.fragmentShader=ox,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Us(e.uniforms),this.uniformsGroups=sx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Pe().setHex(s.value);break;case"v2":this.uniforms[n].value=new pe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new bt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new rt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ot().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},wr=class extends Nt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},st=class extends rn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dr,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_n=class extends st{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ft(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Oo=class extends rn{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Pe(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dr,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Bo=class extends rn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dr,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=Bl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Al=class extends rn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Rl=class extends rn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function tl(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ax(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Xf(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let l=t[r]*e;for(let a=0;a!==e;++a)s[o++]=i[l+a]}return s}function lx(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var ci=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let a=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let l=n+o>>>1;e<t[l]?o=l:n=l+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Cl=class extends ci{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oh,endingEnd:Oh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,l=s[r],a=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case Bh:r=e,l=2*t-n;break;case kh:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=n}if(a===void 0)switch(this.getSettings_().endingEnd){case Bh:o=e,a=2*n-t;break;case kh:o=1,a=n+s[1]-s[0];break;default:o=e-1,a=t}let h=(n-t)*.5,u=this.valueSize;this._weightPrev=h/(t-l),this._weightNext=h/(a-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,h=a-l,u=this._offsetPrev,d=this._offsetNext,c=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),y=m*m,p=y*m,g=-c*p+2*c*y-c*m,S=(1+c)*p+(-1.5-2*c)*y+(-.5+c)*m+1,T=(-1-f)*p+(1.5+f)*y+.5*m,v=f*p-f*y;for(let C=0;C!==l;++C)r[C]=g*o[u+C]+S*o[h+C]+T*o[a+C]+v*o[d+C];return r}},Il=class extends ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,h=a-l,u=(n-t)/(s-t),d=1-u;for(let c=0;c!==l;++c)r[c]=o[h+c]*d+o[a+c]*u;return r}},Pl=class extends ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ll=class extends ci{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,h=a-l,u=this.inTangents,d=this.outTangents;if(!u||!d){let m=(n-t)/(s-t),y=1-m;for(let p=0;p!==l;++p)r[p]=o[h+p]*y+o[a+p]*m;return r}let c=l*2,f=e-1;for(let m=0;m!==l;++m){let y=o[h+m],p=o[a+m],g=f*c+m*2,S=d[g],T=d[g+1],v=e*c+m*2,C=u[v],b=u[v+1],M=(n-t)/(s-t),x,A,I,P,U;for(let W=0;W<8;W++){x=M*M,A=x*M,I=1-M,P=I*I,U=P*I;let k=U*t+3*P*M*S+3*I*x*C+A*s-n;if(Math.abs(k)<1e-10)break;let J=3*P*(S-t)+6*I*M*(C-S)+3*x*(s-C);if(Math.abs(J)<1e-10)break;M=M-k/J,M=Math.max(0,Math.min(1,M))}r[m]=U*y+3*P*M*T+3*I*x*b+A*p}return r}},vn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=tl(t,this.TimeBufferType),this.values=tl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:tl(e.times,Array),values:tl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Il(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ll(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case _s:t=this.InterpolantFactoryMethodDiscrete;break;case vs:t=this.InterpolantFactoryMethodLinear;break;case sl:t=this.InterpolantFactoryMethodSmooth;break;case Fh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ye("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _s;case this.InterpolantFactoryMethodLinear:return vs;case this.InterpolantFactoryMethodSmooth:return sl;case this.InterpolantFactoryMethodBezier:return Fh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let l=0;l!==r;l++){let a=n[l];if(typeof a=="number"&&isNaN(a)){Qe("KeyframeTrack: Time is not a valid number.",this,l,a),e=!1;break}if(o!==null&&o>a){Qe("KeyframeTrack: Out of order keys.",this,l,a,o),e=!1;break}o=a}if(s!==void 0&&Z0(s))for(let l=0,a=s.length;l!==a;++l){let h=s[l];if(isNaN(h)){Qe("KeyframeTrack: Value is not a valid number.",this,l,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===sl,r=e.length-1,o=1;for(let l=1;l<r;++l){let a=!1,h=e[l],u=e[l+1];if(h!==u&&(l!==1||h!==e[0]))if(s)a=!0;else{let d=l*n,c=d-n,f=d+n;for(let m=0;m!==n;++m){let y=t[d+m];if(y!==t[c+m]||y!==t[f+m]){a=!0;break}}}if(a){if(l!==o){e[o]=e[l];let d=l*n,c=o*n;for(let f=0;f!==n;++f)t[c+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let l=r*n,a=o*n,h=0;h!==n;++h)t[a+h]=t[l+h];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};vn.prototype.ValueTypeName="";vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=vs;var wi=class extends vn{constructor(e,t,n){super(e,t,n)}};wi.prototype.ValueTypeName="bool";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=_s;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var ko=class extends vn{constructor(e,t,n,s){super(e,t,n,s)}};ko.prototype.ValueTypeName="color";var Ai=class extends vn{constructor(e,t,n,s){super(e,t,n,s)}};Ai.prototype.ValueTypeName="number";var Dl=class extends ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=(n-t)/(s-t),h=e*l;for(let u=h+l;h!==u;h+=4)Rn.slerpFlat(r,0,o,h-l,o,h,a);return r}},Ri=class extends vn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Dl(this.times,this.values,this.getValueSize(),e)}};Ri.prototype.ValueTypeName="quaternion";Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Ci=class extends vn{constructor(e,t,n){super(e,t,n)}};Ci.prototype.ValueTypeName="string";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=_s;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var $i=class extends vn{constructor(e,t,n,s){super(e,t,n,s)}};$i.prototype.ValueTypeName="vector";var Ho=class{constructor(e="",t=-1,n=[],s=Mp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Bn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,l=n.length;o!==l;++o)t.push(hx(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(vn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let l=0;l<r;l++){let a=[],h=[];a.push((l+r-1)%r,l,(l+1)%r),h.push(0,1,0);let u=ax(a);a=Xf(a,1,u),h=Xf(h,1,u),!s&&a[0]===0&&(a.push(r),h.push(h[0])),o.push(new Ai(".morphTargetInfluences["+t[l].name+"]",a,h).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let l=0,a=e.length;l<a;l++){let h=e[l],u=h.name.match(r);if(u&&u.length>1){let d=u[1],c=s[d];c||(s[d]=c=[]),c.push(h)}}let o=[];for(let l in s)o.push(this.CreateFromMorphTargetSequence(l,s[l],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function cx(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ai;case"vector":case"vector2":case"vector3":case"vector4":return $i;case"color":return ko;case"quaternion":return Ri;case"bool":case"boolean":return wi;case"string":return Ci}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function hx(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=cx(i.type);if(i.times===void 0){let t=[],n=[];lx(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var ri={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(qf(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!qf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function qf(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch(e){return!1}}var Nl=class{constructor(e,t,n){let s=this,r=!1,o=0,l=0,a,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){l++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,l),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),a?a(u):u},this.setURLModifier=function(u){return a=u,this},this.addHandler=function(u,d){return h.push(u,d),this},this.removeHandler=function(u){let d=h.indexOf(u);return d!==-1&&h.splice(d,2),this},this.getHandler=function(u){for(let d=0,c=h.length;d<c;d+=2){let f=h[d],m=h[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},kp=new Nl,hi=class{constructor(e){this.manager=e!==void 0?e:kp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};hi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Mi={},Yh=class extends Error{constructor(e,t){super(e),this.response=t}},Ar=class extends hi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ri.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Mi[e]!==void 0){Mi[e].push({onLoad:t,onProgress:n,onError:s});return}Mi[e]=[],Mi[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),l=this.mimeType,a=this.responseType;fetch(o).then(h=>{if(h.status===200||h.status===0){if(h.status===0&&Ye("FileLoader: HTTP Status 0 received."),typeof ReadableStream=="undefined"||h.body===void 0||h.body.getReader===void 0)return h;let u=Mi[e],d=h.body.getReader(),c=h.headers.get("X-File-Size")||h.headers.get("Content-Length"),f=c?parseInt(c):0,m=f!==0,y=0,p=new ReadableStream({start(g){S();function S(){d.read().then(({done:T,value:v})=>{if(T)g.close();else{y+=v.byteLength;let C=new ProgressEvent("progress",{lengthComputable:m,loaded:y,total:f});for(let b=0,M=u.length;b<M;b++){let x=u[b];x.onProgress&&x.onProgress(C)}g.enqueue(v),S()}},T=>{g.error(T)})}}});return new Response(p)}else throw new Yh(`fetch for "${h.url}" responded with ${h.status}: ${h.statusText}`,h)}).then(h=>{switch(a){case"arraybuffer":return h.arrayBuffer();case"blob":return h.blob();case"document":return h.text().then(u=>new DOMParser().parseFromString(u,l));case"json":return h.json();default:if(l==="")return h.text();{let d=/charset="?([^;"\s]*)"?/i.exec(l),c=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(c);return h.arrayBuffer().then(m=>f.decode(m))}}}).then(h=>{ri.add(`file:${e}`,h);let u=Mi[e];delete Mi[e];for(let d=0,c=u.length;d<c;d++){let f=u[d];f.onLoad&&f.onLoad(h)}}).catch(h=>{let u=Mi[e];if(u===void 0)throw this.manager.itemError(e),h;delete Mi[e];for(let d=0,c=u.length;d<c;d++){let f=u[d];f.onError&&f.onError(h)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var or=new WeakMap,Ul=class extends hi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ri.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let d=or.get(o);d===void 0&&(d=[],or.set(o,d)),d.push({onLoad:t,onError:s})}return o}let l=dr("img");function a(){u(),t&&t(this);let d=or.get(this)||[];for(let c=0;c<d.length;c++){let f=d[c];f.onLoad&&f.onLoad(this)}or.delete(this),r.manager.itemEnd(e)}function h(d){u(),s&&s(d),ri.remove(`image:${e}`);let c=or.get(this)||[];for(let f=0;f<c.length;f++){let m=c[f];m.onError&&m.onError(d)}or.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){l.removeEventListener("load",a,!1),l.removeEventListener("error",h,!1)}return l.addEventListener("load",a,!1),l.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),ri.add(`image:${e}`,l),r.manager.itemStart(e),l.src=e,l}};var Go=class extends hi{constructor(e){super(e)}load(e,t,n,s){let r=new $t,o=new Ul(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(l){r.image=l,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Cs=class extends Ut{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Vo=class extends Cs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Nh=new ot,Yf=new L,Zf=new L,Wo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.mapType=bn,this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yr,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Yf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Yf),Zf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Zf),t.updateMatrixWorld(),Nh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nh,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===ur||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Nh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},nl=new L,il=new Rn,ii=new L,Xo=class extends Ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(nl,il,ii),ii.x===1&&ii.y===1&&ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nl,il,ii.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(nl,il,ii),ii.x===1&&ii.y===1&&ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nl,il,ii.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Xi=new L,Kf=new pe,Jf=new pe,Jt=class extends Xo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ms*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(oo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ms*2*Math.atan(Math.tan(oo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xi.x,Xi.y).multiplyScalar(-e/Xi.z),Xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xi.x,Xi.y).multiplyScalar(-e/Xi.z)}getViewSize(e,t){return this.getViewBounds(e,Kf,Jf),t.subVectors(Jf,Kf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(oo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/a,t-=o.offsetY*n/h,s*=o.width/a,n*=o.height/h}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Zh=class extends Wo{constructor(){super(new Jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ms*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},qo=class extends Cs{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Zh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Kh=class extends Wo{constructor(){super(new Jt(90,1,.5,500)),this.isPointLightShadow=!0}},Is=class extends Cs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Kh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ui=class extends Xo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,l=s+t,a=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,l-=u*this.view.offsetY,a=l-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Jh=class extends Wo{constructor(){super(new ui(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ji=class extends Cs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.shadow=new Jh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ii=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Uh=new WeakMap,Yo=class extends hi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap=="undefined"&&Ye("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch=="undefined"&&Ye("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ri.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(h=>{Uh.has(o)===!0?(s&&s(Uh.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(h),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let l={};l.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",l.headers=this.requestHeader,l.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let a=fetch(e,l).then(function(h){return h.blob()}).then(function(h){return createImageBitmap(h,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(h){ri.add(`image-bitmap:${e}`,h),t&&t(h),r.manager.itemEnd(e)}).catch(function(h){s&&s(h),Uh.set(a,h),ri.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ri.add(`image-bitmap:${e}`,a),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ar=-90,lr=1,zl=class extends Ut{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Jt(ar,lr,e,t);s.layers=this.layers,this.add(s);let r=new Jt(ar,lr,e,t);r.layers=this.layers,this.add(r);let o=new Jt(ar,lr,e,t);o.layers=this.layers,this.add(o);let l=new Jt(ar,lr,e,t);l.layers=this.layers,this.add(l);let a=new Jt(ar,lr,e,t);a.layers=this.layers,this.add(a);let h=new Jt(ar,lr,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,l,a]=t;for(let h of t)this.remove(h);if(e===qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===ur)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,a,h,u]=this.children,d=e.getRenderTarget(),c=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,c,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Fl=class extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Zo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=ux.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function ux(){this._document.hidden===!1&&this.reset()}var pu="\\[\\]\\.:\\/",dx=new RegExp("["+pu+"]","g"),mu="[^"+pu+"]",fx="[^"+pu.replace("\\.","")+"]",px=/((?:WC+[\/:])*)/.source.replace("WC",mu),mx=/(WCOD+)?/.source.replace("WCOD",fx),gx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mu),xx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mu),yx=new RegExp("^"+px+mx+gx+xx+"$"),_x=["material","materials","bones","map"],$h=class{constructor(e,t,n){let s=n||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},It=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(dx,"")}static parseTrackName(e){let t=yx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);_x.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===t||l.uuid===t)return l;let a=n(l.children);if(a)return a}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===h){h=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let o=e[s];if(o===void 0){let h=t.nodeName;Qe("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=$h;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var RE=new Float32Array(1);var Mu=class Mu{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Mu.prototype.isMatrix2=!0;var jh=Mu;function gu(i,e,t,n){let s=vx(n);switch(t){case au:return i*e;case ql:return i*e/s.components*s.byteLength;case Yl:return i*e/s.components*s.byteLength;case ts:return i*e*2/s.components*s.byteLength;case Zl:return i*e*2/s.components*s.byteLength;case lu:return i*e*3/s.components*s.byteLength;case Dn:return i*e*4/s.components*s.byteLength;case Kl:return i*e*4/s.components*s.byteLength;case na:case ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case sa:case ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $l:case Ql:return Math.max(i,16)*Math.max(e,8)/4;case Jl:case jl:return Math.max(i,8)*Math.max(e,8)/2;case ec:case tc:case ic:case sc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case nc:case oa:case rc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case oc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ac:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case lc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case cc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case hc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case uc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case dc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case fc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case pc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case mc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case gc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case xc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case yc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case _c:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case vc:case Mc:case bc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ec:case Sc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case aa:case Tc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function vx(i){switch(i){case bn:case iu:return{byteLength:1,components:1};case Ir:case su:case hn:return{byteLength:2,components:1};case Wl:case Xl:return{byteLength:2,components:4};case $n:case Vl:case Ln:return{byteLength:4,components:1};case ru:case ou:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"185"}}));typeof window!="undefined"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="185");function cm(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function bx(i){let e=new WeakMap;function t(l,a){let h=l.array,u=l.usage,d=h.byteLength,c=i.createBuffer();i.bindBuffer(a,c),i.bufferData(a,h,u),l.onUploadCallback();let f;if(h instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array!="undefined"&&h instanceof Float16Array)f=i.HALF_FLOAT;else if(h instanceof Uint16Array)l.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=i.SHORT;else if(h instanceof Uint32Array)f=i.UNSIGNED_INT;else if(h instanceof Int32Array)f=i.INT;else if(h instanceof Int8Array)f=i.BYTE;else if(h instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:c,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,a,h){let u=a.array,d=a.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort((f,m)=>f.start-m.start);let c=0;for(let f=1;f<d.length;f++){let m=d[c],y=d[f];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++c,d[c]=y)}d.length=c+1;for(let f=0,m=d.length;f<m;f++){let y=d[f];i.bufferSubData(h,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}a.clearUpdateRanges()}a.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let a=e.get(l);a&&(i.deleteBuffer(a.buffer),e.delete(l))}function o(l,a){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,a));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,a),h.version=l.version}}return{get:s,remove:r,update:o}}var Ex=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sx=`#ifdef USE_ALPHAHASH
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
#endif`,Tx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ax=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cx=`#ifdef USE_AOMAP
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
#endif`,Ix=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Px=`#ifdef USE_BATCHING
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
#endif`,Lx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ux=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zx=`#ifdef USE_IRIDESCENCE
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
#endif`,Fx=`#ifdef USE_BUMPMAP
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
#endif`,Ox=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Vx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,qx=`#define PI 3.141592653589793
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
} // validated`,Yx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Zx=`vec3 transformedNormal = objectNormal;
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
#endif`,Kx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$x=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qx="gl_FragColor = linearToOutputTexel( gl_FragColor );",ey=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ty=`#ifdef USE_ENVMAP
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
#endif`,ny=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,iy=`#ifdef USE_ENVMAP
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
#endif`,sy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ry=`#ifdef USE_ENVMAP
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
#endif`,oy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ay=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ly=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hy=`#ifdef USE_GRADIENTMAP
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
}`,uy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,py=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,my=`#ifdef USE_ENVMAP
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
#endif`,gy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_y=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vy=`PhysicalMaterial material;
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
#endif`,My=`uniform sampler2D dfgLUT;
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
}`,by=`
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
#endif`,Ey=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sy=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ty=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,wy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ay=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ry=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Iy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Py=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ly=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dy=`#if defined( USE_POINTS_UV )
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
#endif`,Ny=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Uy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Oy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,By=`#ifdef USE_MORPHTARGETS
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
#endif`,ky=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qy=`#ifdef USE_NORMALMAP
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
#endif`,Yy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ky=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$y=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,e_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,t_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,n_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,i_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,s_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,r_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,o_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,l_=`float getShadowMask() {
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
}`,c_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,h_=`#ifdef USE_SKINNING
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
#endif`,u_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,d_=`#ifdef USE_SKINNING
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
#endif`,f_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,p_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,m_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,g_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,x_=`#ifdef USE_TRANSMISSION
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
#endif`,y_=`#ifdef USE_TRANSMISSION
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
#endif`,__=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,E_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,S_=`uniform sampler2D t2D;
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
}`,T_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,A_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C_=`#include <common>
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
}`,I_=`#if DEPTH_PACKING == 3200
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
}`,P_=`#define DISTANCE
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
}`,L_=`#define DISTANCE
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
}`,D_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,N_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U_=`uniform float scale;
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
}`,z_=`uniform vec3 diffuse;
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
}`,F_=`#include <common>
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
}`,O_=`uniform vec3 diffuse;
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
}`,B_=`#define LAMBERT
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
}`,k_=`#define LAMBERT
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
}`,H_=`#define MATCAP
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
}`,G_=`#define MATCAP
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
}`,V_=`#define NORMAL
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
}`,W_=`#define NORMAL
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
}`,X_=`#define PHONG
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
}`,q_=`#define PHONG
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
}`,Y_=`#define STANDARD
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
}`,Z_=`#define STANDARD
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
}`,K_=`#define TOON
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
}`,J_=`#define TOON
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
}`,$_=`uniform float size;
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
}`,j_=`uniform vec3 diffuse;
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
}`,Q_=`#include <common>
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
}`,ev=`uniform vec3 color;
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
}`,tv=`uniform float rotation;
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
}`,nv=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:Ex,alphahash_pars_fragment:Sx,alphamap_fragment:Tx,alphamap_pars_fragment:wx,alphatest_fragment:Ax,alphatest_pars_fragment:Rx,aomap_fragment:Cx,aomap_pars_fragment:Ix,batching_pars_vertex:Px,batching_vertex:Lx,begin_vertex:Dx,beginnormal_vertex:Nx,bsdfs:Ux,iridescence_fragment:zx,bumpmap_pars_fragment:Fx,clipping_planes_fragment:Ox,clipping_planes_pars_fragment:Bx,clipping_planes_pars_vertex:kx,clipping_planes_vertex:Hx,color_fragment:Gx,color_pars_fragment:Vx,color_pars_vertex:Wx,color_vertex:Xx,common:qx,cube_uv_reflection_fragment:Yx,defaultnormal_vertex:Zx,displacementmap_pars_vertex:Kx,displacementmap_vertex:Jx,emissivemap_fragment:$x,emissivemap_pars_fragment:jx,colorspace_fragment:Qx,colorspace_pars_fragment:ey,envmap_fragment:ty,envmap_common_pars_fragment:ny,envmap_pars_fragment:iy,envmap_pars_vertex:sy,envmap_physical_pars_fragment:my,envmap_vertex:ry,fog_vertex:oy,fog_pars_vertex:ay,fog_fragment:ly,fog_pars_fragment:cy,gradientmap_pars_fragment:hy,lightmap_pars_fragment:uy,lights_lambert_fragment:dy,lights_lambert_pars_fragment:fy,lights_pars_begin:py,lights_toon_fragment:gy,lights_toon_pars_fragment:xy,lights_phong_fragment:yy,lights_phong_pars_fragment:_y,lights_physical_fragment:vy,lights_physical_pars_fragment:My,lights_fragment_begin:by,lights_fragment_maps:Ey,lights_fragment_end:Sy,lightprobes_pars_fragment:Ty,logdepthbuf_fragment:wy,logdepthbuf_pars_fragment:Ay,logdepthbuf_pars_vertex:Ry,logdepthbuf_vertex:Cy,map_fragment:Iy,map_pars_fragment:Py,map_particle_fragment:Ly,map_particle_pars_fragment:Dy,metalnessmap_fragment:Ny,metalnessmap_pars_fragment:Uy,morphinstance_vertex:zy,morphcolor_vertex:Fy,morphnormal_vertex:Oy,morphtarget_pars_vertex:By,morphtarget_vertex:ky,normal_fragment_begin:Hy,normal_fragment_maps:Gy,normal_pars_fragment:Vy,normal_pars_vertex:Wy,normal_vertex:Xy,normalmap_pars_fragment:qy,clearcoat_normal_fragment_begin:Yy,clearcoat_normal_fragment_maps:Zy,clearcoat_pars_fragment:Ky,iridescence_pars_fragment:Jy,opaque_fragment:$y,packing:jy,premultiplied_alpha_fragment:Qy,project_vertex:e_,dithering_fragment:t_,dithering_pars_fragment:n_,roughnessmap_fragment:i_,roughnessmap_pars_fragment:s_,shadowmap_pars_fragment:r_,shadowmap_pars_vertex:o_,shadowmap_vertex:a_,shadowmask_pars_fragment:l_,skinbase_vertex:c_,skinning_pars_vertex:h_,skinning_vertex:u_,skinnormal_vertex:d_,specularmap_fragment:f_,specularmap_pars_fragment:p_,tonemapping_fragment:m_,tonemapping_pars_fragment:g_,transmission_fragment:x_,transmission_pars_fragment:y_,uv_pars_fragment:__,uv_pars_vertex:v_,uv_vertex:M_,worldpos_vertex:b_,background_vert:E_,background_frag:S_,backgroundCube_vert:T_,backgroundCube_frag:w_,cube_vert:A_,cube_frag:R_,depth_vert:C_,depth_frag:I_,distance_vert:P_,distance_frag:L_,equirect_vert:D_,equirect_frag:N_,linedashed_vert:U_,linedashed_frag:z_,meshbasic_vert:F_,meshbasic_frag:O_,meshlambert_vert:B_,meshlambert_frag:k_,meshmatcap_vert:H_,meshmatcap_frag:G_,meshnormal_vert:V_,meshnormal_frag:W_,meshphong_vert:X_,meshphong_frag:q_,meshphysical_vert:Y_,meshphysical_frag:Z_,meshtoon_vert:K_,meshtoon_frag:J_,points_vert:$_,points_frag:j_,shadow_vert:Q_,shadow_frag:ev,sprite_vert:tv,sprite_frag:nv},Le={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new L},probesMax:{value:new L},probesResolution:{value:new L}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},fi={basic:{uniforms:un([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:un([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Pe(0)},envMapIntensity:{value:1}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:un([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:un([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:un([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new Pe(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:un([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:un([Le.points,Le.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:un([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:un([Le.common,Le.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:un([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:un([Le.sprite,Le.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distance:{uniforms:un([Le.common,Le.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distance_vert,fragmentShader:pt.distance_frag},shadow:{uniforms:un([Le.lights,Le.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};fi.physical={uniforms:un([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};var Rc={r:0,b:0,g:0},iv=new ot,hm=new rt;hm.set(-1,0,0,0,1,0,0,0,1);function sv(i,e,t,n,s,r){let o=new Pe(0),l=s===!0?0:1,a,h,u=null,d=0,c=null;function f(S){let T=S.isScene===!0?S.background:null;if(T&&T.isTexture){let v=S.backgroundBlurriness>0;T=e.get(T,v)}return T}function m(S){let T=!1,v=f(S);v===null?p(o,l):v&&v.isColor&&(p(v,1),T=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?t.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(S,T){let v=f(T);v&&(v.isCubeTexture||v.mapping===ta)?(h===void 0&&(h=new N(new gt(1,1,1),new Nt({name:"BackgroundCubeMaterial",uniforms:Us(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,b,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=v,h.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(iv.makeRotationFromEuler(T.backgroundRotation)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(hm),h.material.toneMapped=dt.getTransfer(v.colorSpace)!==Mt,(u!==v||d!==v.version||c!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,c=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(a===void 0&&(a=new N(new Rs(2,2),new Nt({name:"BackgroundMaterial",uniforms:Us(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=v,a.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,a.material.toneMapped=dt.getTransfer(v.colorSpace)!==Mt,v.matrixAutoUpdate===!0&&v.updateMatrix(),a.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||c!==i.toneMapping)&&(a.material.needsUpdate=!0,u=v,d=v.version,c=i.toneMapping),a.layers.enableAll(),S.unshift(a,a.geometry,a.material,0,0,null))}function p(S,T){S.getRGB(Rc,fu(i)),t.buffers.color.setClear(Rc.r,Rc.g,Rc.b,T,r)}function g(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,T=1){o.set(S),l=T,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(o,l)},render:m,addToRenderList:y,dispose:g}}function rv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=c(null),r=s,o=!1;function l(P,U,W,ee,k){let J=!1,Z=d(P,ee,W,U);r!==Z&&(r=Z,h(r.object)),J=f(P,ee,W,k),J&&m(P,ee,W,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,v(P,U,W,ee),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function a(){return i.createVertexArray()}function h(P){return i.bindVertexArray(P)}function u(P){return i.deleteVertexArray(P)}function d(P,U,W,ee){let k=ee.wireframe===!0,J=n[U.id];J===void 0&&(J={},n[U.id]=J);let Z=P.isInstancedMesh===!0?P.id:0,le=J[Z];le===void 0&&(le={},J[Z]=le);let ge=le[W.id];ge===void 0&&(ge={},le[W.id]=ge);let Me=ge[k];return Me===void 0&&(Me=c(a()),ge[k]=Me),Me}function c(P){let U=[],W=[],ee=[];for(let k=0;k<t;k++)U[k]=0,W[k]=0,ee[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:W,attributeDivisors:ee,object:P,attributes:{},index:null}}function f(P,U,W,ee){let k=r.attributes,J=U.attributes,Z=0,le=W.getAttributes();for(let ge in le)if(le[ge].location>=0){let _e=k[ge],re=J[ge];if(re===void 0&&(ge==="instanceMatrix"&&P.instanceMatrix&&(re=P.instanceMatrix),ge==="instanceColor"&&P.instanceColor&&(re=P.instanceColor)),_e===void 0||_e.attribute!==re||re&&_e.data!==re.data)return!0;Z++}return r.attributesNum!==Z||r.index!==ee}function m(P,U,W,ee){let k={},J=U.attributes,Z=0,le=W.getAttributes();for(let ge in le)if(le[ge].location>=0){let _e=J[ge];_e===void 0&&(ge==="instanceMatrix"&&P.instanceMatrix&&(_e=P.instanceMatrix),ge==="instanceColor"&&P.instanceColor&&(_e=P.instanceColor));let re={};re.attribute=_e,_e&&_e.data&&(re.data=_e.data),k[ge]=re,Z++}r.attributes=k,r.attributesNum=Z,r.index=ee}function y(){let P=r.newAttributes;for(let U=0,W=P.length;U<W;U++)P[U]=0}function p(P){g(P,0)}function g(P,U){let W=r.newAttributes,ee=r.enabledAttributes,k=r.attributeDivisors;W[P]=1,ee[P]===0&&(i.enableVertexAttribArray(P),ee[P]=1),k[P]!==U&&(i.vertexAttribDivisor(P,U),k[P]=U)}function S(){let P=r.newAttributes,U=r.enabledAttributes;for(let W=0,ee=U.length;W<ee;W++)U[W]!==P[W]&&(i.disableVertexAttribArray(W),U[W]=0)}function T(P,U,W,ee,k,J,Z){Z===!0?i.vertexAttribIPointer(P,U,W,k,J):i.vertexAttribPointer(P,U,W,ee,k,J)}function v(P,U,W,ee){y();let k=ee.attributes,J=W.getAttributes(),Z=U.defaultAttributeValues;for(let le in J){let ge=J[le];if(ge.location>=0){let Me=k[le];if(Me===void 0&&(le==="instanceMatrix"&&P.instanceMatrix&&(Me=P.instanceMatrix),le==="instanceColor"&&P.instanceColor&&(Me=P.instanceColor)),Me!==void 0){let _e=Me.normalized,re=Me.itemSize,D=e.get(Me);if(D===void 0)continue;let z=D.buffer,te=D.type,H=D.bytesPerElement,ce=te===i.INT||te===i.UNSIGNED_INT||Me.gpuType===Vl;if(Me.isInterleavedBufferAttribute){let ae=Me.data,Ee=ae.stride,Te=Me.offset;if(ae.isInstancedInterleavedBuffer){for(let X=0;X<ge.locationSize;X++)g(ge.location+X,ae.meshPerAttribute);P.isInstancedMesh!==!0&&ee._maxInstanceCount===void 0&&(ee._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let X=0;X<ge.locationSize;X++)p(ge.location+X);i.bindBuffer(i.ARRAY_BUFFER,z);for(let X=0;X<ge.locationSize;X++)T(ge.location+X,re/ge.locationSize,te,_e,Ee*H,(Te+re/ge.locationSize*X)*H,ce)}else{if(Me.isInstancedBufferAttribute){for(let ae=0;ae<ge.locationSize;ae++)g(ge.location+ae,Me.meshPerAttribute);P.isInstancedMesh!==!0&&ee._maxInstanceCount===void 0&&(ee._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let ae=0;ae<ge.locationSize;ae++)p(ge.location+ae);i.bindBuffer(i.ARRAY_BUFFER,z);for(let ae=0;ae<ge.locationSize;ae++)T(ge.location+ae,re/ge.locationSize,te,_e,re*H,re/ge.locationSize*ae*H,ce)}}else if(Z!==void 0){let _e=Z[le];if(_e!==void 0)switch(_e.length){case 2:i.vertexAttrib2fv(ge.location,_e);break;case 3:i.vertexAttrib3fv(ge.location,_e);break;case 4:i.vertexAttrib4fv(ge.location,_e);break;default:i.vertexAttrib1fv(ge.location,_e)}}}}S()}function C(){A();for(let P in n){let U=n[P];for(let W in U){let ee=U[W];for(let k in ee){let J=ee[k];for(let Z in J)u(J[Z].object),delete J[Z];delete ee[k]}}delete n[P]}}function b(P){if(n[P.id]===void 0)return;let U=n[P.id];for(let W in U){let ee=U[W];for(let k in ee){let J=ee[k];for(let Z in J)u(J[Z].object),delete J[Z];delete ee[k]}}delete n[P.id]}function M(P){for(let U in n){let W=n[U];for(let ee in W){let k=W[ee];if(k[P.id]===void 0)continue;let J=k[P.id];for(let Z in J)u(J[Z].object),delete J[Z];delete k[P.id]}}}function x(P){for(let U in n){let W=n[U],ee=P.isInstancedMesh===!0?P.id:0,k=W[ee];if(k!==void 0){for(let J in k){let Z=k[J];for(let le in Z)u(Z[le].object),delete Z[le];delete k[J]}delete W[ee],Object.keys(W).length===0&&delete n[U]}}}function A(){I(),o=!0,r!==s&&(r=s,h(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:A,resetDefaultState:I,dispose:C,releaseStatesOfGeometry:b,releaseStatesOfObject:x,releaseStatesOfProgram:M,initAttributes:y,enableAttribute:p,disableUnusedAttributes:S}}function ov(i,e,t){let n;function s(a){n=a}function r(a,h){i.drawArrays(n,a,h),t.update(h,n,1)}function o(a,h,u){u!==0&&(i.drawArraysInstanced(n,a,h,u),t.update(h,n,u))}function l(a,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,h,0,u);let c=0;for(let f=0;f<u;f++)c+=h[f];t.update(c,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function av(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let M=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(M){return!(M!==Dn&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(M){let x=M===hn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==bn&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&M!==Ln&&!x)}function a(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",u=a(h);u!==h&&(Ye("WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let d=t.logarithmicDepthBuffer===!0,c=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&c===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:l,precision:h,logarithmicDepthBuffer:d,reversedDepthBuffer:c,maxTextures:f,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:S,maxVaryings:T,maxFragmentUniforms:v,maxSamples:C,samples:b}}function lv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new si,l=new rt,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(d,c){let f=d.length!==0||c||n!==0||s;return s=c,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,c){t=u(d,c,0)},this.setState=function(d,c,f){let m=d.clippingPlanes,y=d.clipIntersection,p=d.clipShadows,g=i.get(d);if(!s||m===null||m.length===0||r&&!p)r?u(null):h();else{let S=r?0:n,T=S*4,v=g.clippingState||null;a.value=v,v=u(m,c,T,f);for(let C=0;C!==T;++C)v[C]=t[C];g.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=S}};function h(){a.value!==t&&(a.value=t,a.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,c,f,m){let y=d!==null?d.length:0,p=null;if(y!==0){if(p=a.value,m!==!0||p===null){let g=f+y*4,S=c.matrixWorldInverse;l.getNormalMatrix(S),(p===null||p.length<g)&&(p=new Float32Array(g));for(let T=0,v=f;T!==y;++T,v+=4)o.copy(d[T]).applyMatrix4(S,l),o.normal.toArray(p,v),p[v+3]=o.constant}a.value=p,a.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,p}}var ns=4,Hp=[.125,.215,.35,.446,.526,.582],zs=20,cv=256,ha=new ui,Gp=new Pe,bu=null,Eu=0,Su=0,Tu=!1,hv=new L,Ic=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:l=hv}=r;bu=this._renderer.getRenderTarget(),Eu=this._renderer.getActiveCubeFace(),Su=this._renderer.getActiveMipmapLevel(),Tu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,n,s,a,l),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(bu,Eu,Su),this._renderer.xr.enabled=Tu,e.scissorTest=!1,Nr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Qi||e.mapping===Ds?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),bu=this._renderer.getRenderTarget(),Eu=this._renderer.getActiveCubeFace(),Su=this._renderer.getActiveMipmapLevel(),Tu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Yt,minFilter:Yt,generateMipmaps:!1,type:hn,format:Dn,colorSpace:gn,depthBuffer:!1},s=Vp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vp(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=uv(r)),this._blurMaterial=fv(r,e,t),this._ggxMaterial=dv(r,e,t)}return s}_compileMaterial(e){let t=new N(new At,e);this._renderer.compile(t,ha)}_sceneToCubeUV(e,t,n,s,r){let a=new Jt(90,1,t,n),h=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,c=d.autoClear,f=d.toneMapping;d.getClearColor(Gp),d.toneMapping=Kn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new N(new gt,new et({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1})));let y=this._backgroundBox,p=y.material,g=!1,S=e.background;S?S.isColor&&(p.color.copy(S),e.background=null,g=!0):(p.color.copy(Gp),g=!0);for(let T=0;T<6;T++){let v=T%3;v===0?(a.up.set(0,h[T],0),a.position.set(r.x,r.y,r.z),a.lookAt(r.x+u[T],r.y,r.z)):v===1?(a.up.set(0,0,h[T]),a.position.set(r.x,r.y,r.z),a.lookAt(r.x,r.y+u[T],r.z)):(a.up.set(0,h[T],0),a.position.set(r.x,r.y,r.z),a.lookAt(r.x,r.y,r.z+u[T]));let C=this._cubeSize;Nr(s,v*C,T>2?C:0,C,C),d.setRenderTarget(s),g&&d.render(y,a),d.render(e,a)}d.toneMapping=f,d.autoClear=c,e.background=S}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Qi||e.mapping===Ds;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let l=r.uniforms;l.envMap.value=e;let a=this._cubeSize;Nr(t,0,0,3*a,2*a),n.setRenderTarget(t),n.render(o,ha)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,l=this._lodMeshes[n];l.material=o;let a=o.uniforms,h=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),d=Math.sqrt(h*h-u*u),c=0+h*1.25,f=d*c,{_lodMax:m}=this,y=this._sizeLods[n],p=3*y*(n>m-ns?n-m+ns:0),g=4*(this._cubeSize-y);a.envMap.value=e.texture,a.roughness.value=f,a.mipInt.value=m-t,Nr(r,p,g,3*y,2*y),s.setRenderTarget(r),s.render(l,ha),a.envMap.value=r.texture,a.roughness.value=0,a.mipInt.value=m-n,Nr(e,p,g,3*y,2*y),s.setRenderTarget(e),s.render(l,ha)}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,l){let a=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&Qe("blur direction must be either latitudinal or longitudinal!");let u=3,d=this._lodMeshes[s];d.material=h;let c=h.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*zs-1),y=r/m,p=isFinite(r)?1+Math.floor(u*y):zs;p>zs&&Ye(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${zs}`);let g=[],S=0;for(let M=0;M<zs;++M){let x=M/y,A=Math.exp(-x*x/2);g.push(A),M===0?S+=A:M<p&&(S+=2*A)}for(let M=0;M<g.length;M++)g[M]=g[M]/S;c.envMap.value=e.texture,c.samples.value=p,c.weights.value=g,c.latitudinal.value=o==="latitudinal",l&&(c.poleAxis.value=l);let{_lodMax:T}=this;c.dTheta.value=m,c.mipInt.value=T-n;let v=this._sizeLods[s],C=3*v*(s>T-ns?s-T+ns:0),b=4*(this._cubeSize-v);Nr(t,C,b,3*v,2*v),a.setRenderTarget(t),a.render(d,ha)}};function uv(i){let e=[],t=[],n=[],s=i,r=i-ns+1+Hp.length;for(let o=0;o<r;o++){let l=Math.pow(2,s);e.push(l);let a=1/l;o>i-ns?a=Hp[o-i+ns-1]:o===0&&(a=0),t.push(a);let h=1/(l-2),u=-h,d=1+h,c=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,m=6,y=3,p=2,g=1,S=new Float32Array(y*m*f),T=new Float32Array(p*m*f),v=new Float32Array(g*m*f);for(let b=0;b<f;b++){let M=b%3*2/3-1,x=b>2?0:-1,A=[M,x,0,M+2/3,x,0,M+2/3,x+1,0,M,x,0,M+2/3,x+1,0,M,x+1,0];S.set(A,y*m*b),T.set(c,p*m*b);let I=[b,b,b,b,b,b];v.set(I,g*m*b)}let C=new At;C.setAttribute("position",new Ft(S,y)),C.setAttribute("uv",new Ft(T,p)),C.setAttribute("faceIndex",new Ft(v,g)),n.push(new N(C,null)),s>ns&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Vp(i,e,t){let n=new jt(i,e,t);return n.texture.mapping=ta,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Nr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function dv(i,e,t){return new Nt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:cv,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Dc(),fragmentShader:`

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
		`,blending:kn,depthTest:!1,depthWrite:!1})}function fv(i,e,t){let n=new Float32Array(zs),s=new L(0,1,0);return new Nt({name:"SphericalGaussianBlur",defines:{n:zs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Dc(),fragmentShader:`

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
		`,blending:kn,depthTest:!1,depthWrite:!1})}function Wp(){return new Nt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dc(),fragmentShader:`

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
		`,blending:kn,depthTest:!1,depthWrite:!1})}function Xp(){return new Nt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:kn,depthTest:!1,depthWrite:!1})}function Dc(){return`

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
	`}var Pc=class extends jt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new wo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new gt(5,5,5),r=new Nt({name:"CubemapFromEquirect",uniforms:Us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:kn});r.uniforms.tEquirect.value=t;let o=new N(s,r),l=t.minFilter;return t.minFilter===Jn&&(t.minFilter=Yt),new zl(1,10,this).update(e,o),t.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}};function pv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(c,f=!1){return c==null?null:f?o(c):r(c)}function r(c){if(c&&c.isTexture){let f=c.mapping;if(f===kl||f===Hl)if(e.has(c)){let m=e.get(c).texture;return l(m,c.mapping)}else{let m=c.image;if(m&&m.height>0){let y=new Pc(m.height);return y.fromEquirectangularTexture(i,c),e.set(c,y),c.addEventListener("dispose",h),l(y.texture,c.mapping)}else return null}}return c}function o(c){if(c&&c.isTexture){let f=c.mapping,m=f===kl||f===Hl,y=f===Qi||f===Ds;if(m||y){let p=t.get(c),g=p!==void 0?p.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==g)return n===null&&(n=new Ic(i)),p=m?n.fromEquirectangular(c,p):n.fromCubemap(c,p),p.texture.pmremVersion=c.pmremVersion,t.set(c,p),p.texture;if(p!==void 0)return p.texture;{let S=c.image;return m&&S&&S.height>0||y&&S&&a(S)?(n===null&&(n=new Ic(i)),p=m?n.fromEquirectangular(c):n.fromCubemap(c),p.texture.pmremVersion=c.pmremVersion,t.set(c,p),c.addEventListener("dispose",u),p.texture):null}}}return c}function l(c,f){return f===kl?c.mapping=Qi:f===Hl&&(c.mapping=Ds),c}function a(c){let f=0,m=6;for(let y=0;y<m;y++)c[y]!==void 0&&f++;return f===m}function h(c){let f=c.target;f.removeEventListener("dispose",h);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(c){let f=c.target;f.removeEventListener("dispose",u);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function mv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&gs("WebGLRenderer: "+n+" extension not supported."),s}}}function gv(i,e,t,n){let s={},r=new WeakMap;function o(d){let c=d.target;c.index!==null&&e.remove(c.index);for(let m in c.attributes)e.remove(c.attributes[m]);c.removeEventListener("dispose",o),delete s[c.id];let f=r.get(c);f&&(e.remove(f),r.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function l(d,c){return s[c.id]===!0||(c.addEventListener("dispose",o),s[c.id]=!0,t.memory.geometries++),c}function a(d){let c=d.attributes;for(let f in c)e.update(c[f],i.ARRAY_BUFFER)}function h(d){let c=[],f=d.index,m=d.attributes.position,y=0;if(m===void 0)return;if(f!==null){let S=f.array;y=f.version;for(let T=0,v=S.length;T<v;T+=3){let C=S[T+0],b=S[T+1],M=S[T+2];c.push(C,b,b,M,M,C)}}else{let S=m.array;y=m.version;for(let T=0,v=S.length/3-1;T<v;T+=3){let C=T+0,b=T+1,M=T+2;c.push(C,b,b,M,M,C)}}let p=new(m.count>=65535?yo:xo)(c,1);p.version=y;let g=r.get(d);g&&e.remove(g),r.set(d,p)}function u(d){let c=r.get(d);if(c){let f=d.index;f!==null&&c.version<f.version&&h(d)}else h(d);return r.get(d)}return{get:l,update:a,getWireframeAttribute:u}}function xv(i,e,t){let n;function s(d){n=d}let r,o;function l(d){r=d.type,o=d.bytesPerElement}function a(d,c){i.drawElements(n,c,r,d*o),t.update(c,n,1)}function h(d,c,f){f!==0&&(i.drawElementsInstanced(n,c,r,d*o,f),t.update(c,n,f))}function u(d,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,c,0,r,d,0,f);let y=0;for(let p=0;p<f;p++)y+=c[p];t.update(y,n,1)}this.setMode=s,this.setIndex=l,this.render=a,this.renderInstances=h,this.renderMultiDraw=u}function yv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,l){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:Qe("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function _v(i,e,t){let n=new WeakMap,s=new bt;function r(o,l,a){let h=o.morphTargetInfluences,u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,d=u!==void 0?u.length:0,c=n.get(l);if(c===void 0||c.count!==d){let A=function(){M.dispose(),n.delete(l),l.removeEventListener("dispose",A)};c!==void 0&&c.texture.dispose();let f=l.morphAttributes.position!==void 0,m=l.morphAttributes.normal!==void 0,y=l.morphAttributes.color!==void 0,p=l.morphAttributes.position||[],g=l.morphAttributes.normal||[],S=l.morphAttributes.color||[],T=0;f===!0&&(T=1),m===!0&&(T=2),y===!0&&(T=3);let v=l.attributes.position.count*T,C=1;v>e.maxTextureSize&&(C=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let b=new Float32Array(v*C*4*d),M=new fo(b,v,C,d);M.type=Ln,M.needsUpdate=!0;let x=T*4;for(let I=0;I<d;I++){let P=p[I],U=g[I],W=S[I],ee=v*C*4*I;for(let k=0;k<P.count;k++){let J=k*x;f===!0&&(s.fromBufferAttribute(P,k),b[ee+J+0]=s.x,b[ee+J+1]=s.y,b[ee+J+2]=s.z,b[ee+J+3]=0),m===!0&&(s.fromBufferAttribute(U,k),b[ee+J+4]=s.x,b[ee+J+5]=s.y,b[ee+J+6]=s.z,b[ee+J+7]=0),y===!0&&(s.fromBufferAttribute(W,k),b[ee+J+8]=s.x,b[ee+J+9]=s.y,b[ee+J+10]=s.z,b[ee+J+11]=W.itemSize===4?s.w:1)}}c={count:d,texture:M,size:new pe(v,C)},n.set(l,c),l.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let y=0;y<h.length;y++)f+=h[y];let m=l.morphTargetsRelative?1:1-f;a.getUniforms().setValue(i,"morphTargetBaseInfluence",m),a.getUniforms().setValue(i,"morphTargetInfluences",h)}a.getUniforms().setValue(i,"morphTargetsTexture",c.texture,t),a.getUniforms().setValue(i,"morphTargetsTextureSize",c.size)}return{update:r}}function vv(i,e,t,n,s){let r=new WeakMap;function o(h){let u=s.render.frame,d=h.geometry,c=e.get(h,d);if(r.get(c)!==u&&(e.update(c),r.set(c,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",a)===!1&&h.addEventListener("dispose",a),r.get(h)!==u&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,u))),h.isSkinnedMesh){let f=h.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return c}function l(){r=new WeakMap}function a(h){let u=h.target;u.removeEventListener("dispose",a),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:l}}var Mv={[Ko]:"LINEAR_TONE_MAPPING",[Jo]:"REINHARD_TONE_MAPPING",[$o]:"CINEON_TONE_MAPPING",[Ls]:"ACES_FILMIC_TONE_MAPPING",[Qo]:"AGX_TONE_MAPPING",[ea]:"NEUTRAL_TONE_MAPPING",[jo]:"CUSTOM_TONE_MAPPING"};function bv(i,e,t,n,s,r){let o=new jt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,depthTexture:s?new Si(e,t):void 0}),l=new jt(e,t,{type:hn,depthBuffer:!1,stencilBuffer:!1}),a=new At;a.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),a.setAttribute("uv",new at([0,2,0,0,2,0],2));let h=new wr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new N(a,h),d=new ui(-1,1,1,-1,0,1),c=null,f=null,m=!1,y,p=null,g=[],S=!1;this.setSize=function(T,v){o.setSize(T,v),l.setSize(T,v);for(let C=0;C<g.length;C++){let b=g[C];b.setSize&&b.setSize(T,v)}},this.setEffects=function(T){g=T,S=g.length>0&&g[0].isRenderPass===!0;let v=o.width,C=o.height;for(let b=0;b<g.length;b++){let M=g[b];M.setSize&&M.setSize(v,C)}},this.begin=function(T,v){if(m||T.toneMapping===Kn&&g.length===0)return!1;if(p=v,v!==null){let C=v.width,b=v.height;(o.width!==C||o.height!==b)&&this.setSize(C,b)}return S===!1&&T.setRenderTarget(o),y=T.toneMapping,T.toneMapping=Kn,!0},this.hasRenderPass=function(){return S},this.end=function(T,v){T.toneMapping=y,m=!0;let C=o,b=l;for(let M=0;M<g.length;M++){let x=g[M];if(x.enabled!==!1&&(x.render(T,b,C,v),x.needsSwap!==!1)){let A=C;C=b,b=A}}if(c!==T.outputColorSpace||f!==T.toneMapping){c=T.outputColorSpace,f=T.toneMapping,h.defines={},dt.getTransfer(c)===Mt&&(h.defines.SRGB_TRANSFER="");let M=Mv[f];M&&(h.defines[M]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=C.texture,T.setRenderTarget(p),T.render(u,d),p=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.depthTexture&&o.depthTexture.dispose(),o.dispose(),l.dispose(),a.dispose(),h.dispose()}}var um=new $t,Ru=new Si(1,1),dm=new fo,fm=new xl,pm=new wo,qp=[],Yp=[],Zp=new Float32Array(16),Kp=new Float32Array(9),Jp=new Float32Array(4);function zr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=qp[s];if(r===void 0&&(r=new Float32Array(s),qp[s]=r),e!==0){n.toArray(r,0);for(let o=1,l=0;o!==e;++o)l+=t,i[o].toArray(r,l)}return r}function en(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function tn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Nc(i,e){let t=Yp[e];t===void 0&&(t=new Int32Array(e),Yp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ev(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Sv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2fv(this.addr,e),tn(t,e)}}function Tv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(en(t,e))return;i.uniform3fv(this.addr,e),tn(t,e)}}function wv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4fv(this.addr,e),tn(t,e)}}function Av(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;Jp.set(n),i.uniformMatrix2fv(this.addr,!1,Jp),tn(t,n)}}function Rv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;Kp.set(n),i.uniformMatrix3fv(this.addr,!1,Kp),tn(t,n)}}function Cv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;Zp.set(n),i.uniformMatrix4fv(this.addr,!1,Zp),tn(t,n)}}function Iv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Pv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2iv(this.addr,e),tn(t,e)}}function Lv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;i.uniform3iv(this.addr,e),tn(t,e)}}function Dv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4iv(this.addr,e),tn(t,e)}}function Nv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Uv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2uiv(this.addr,e),tn(t,e)}}function zv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;i.uniform3uiv(this.addr,e),tn(t,e)}}function Fv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4uiv(this.addr,e),tn(t,e)}}function Ov(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ru.compareFunction=t.isReversedDepthBuffer()?Ac:wc,r=Ru):r=um,t.setTexture2D(e||r,s)}function Bv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||fm,s)}function kv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||pm,s)}function Hv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||dm,s)}function Gv(i){switch(i){case 5126:return Ev;case 35664:return Sv;case 35665:return Tv;case 35666:return wv;case 35674:return Av;case 35675:return Rv;case 35676:return Cv;case 5124:case 35670:return Iv;case 35667:case 35671:return Pv;case 35668:case 35672:return Lv;case 35669:case 35673:return Dv;case 5125:return Nv;case 36294:return Uv;case 36295:return zv;case 36296:return Fv;case 35678:case 36198:case 36298:case 36306:case 35682:return Ov;case 35679:case 36299:case 36307:return Bv;case 35680:case 36300:case 36308:case 36293:return kv;case 36289:case 36303:case 36311:case 36292:return Hv}}function Vv(i,e){i.uniform1fv(this.addr,e)}function Wv(i,e){let t=zr(e,this.size,2);i.uniform2fv(this.addr,t)}function Xv(i,e){let t=zr(e,this.size,3);i.uniform3fv(this.addr,t)}function qv(i,e){let t=zr(e,this.size,4);i.uniform4fv(this.addr,t)}function Yv(i,e){let t=zr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Zv(i,e){let t=zr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Kv(i,e){let t=zr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Jv(i,e){i.uniform1iv(this.addr,e)}function $v(i,e){i.uniform2iv(this.addr,e)}function jv(i,e){i.uniform3iv(this.addr,e)}function Qv(i,e){i.uniform4iv(this.addr,e)}function eM(i,e){i.uniform1uiv(this.addr,e)}function tM(i,e){i.uniform2uiv(this.addr,e)}function nM(i,e){i.uniform3uiv(this.addr,e)}function iM(i,e){i.uniform4uiv(this.addr,e)}function sM(i,e,t){let n=this.cache,s=e.length,r=Nc(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Ru:o=um;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||o,r[l])}function rM(i,e,t){let n=this.cache,s=e.length,r=Nc(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||fm,r[o])}function oM(i,e,t){let n=this.cache,s=e.length,r=Nc(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||pm,r[o])}function aM(i,e,t){let n=this.cache,s=e.length,r=Nc(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||dm,r[o])}function lM(i){switch(i){case 5126:return Vv;case 35664:return Wv;case 35665:return Xv;case 35666:return qv;case 35674:return Yv;case 35675:return Zv;case 35676:return Kv;case 5124:case 35670:return Jv;case 35667:case 35671:return $v;case 35668:case 35672:return jv;case 35669:case 35673:return Qv;case 5125:return eM;case 36294:return tM;case 36295:return nM;case 36296:return iM;case 35678:case 36198:case 36298:case 36306:case 35682:return sM;case 35679:case 36299:case 36307:return rM;case 35680:case 36300:case 36308:case 36293:return oM;case 36289:case 36303:case 36311:case 36292:return aM}}var Cu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Gv(t.type)}},Iu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=lM(t.type)}},Pu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(e,t[l.id],n)}}},wu=/(\w+)(\])?(\[|\.)?/g;function $p(i,e){i.seq.push(e),i.map[e.id]=e}function cM(i,e,t){let n=i.name,s=n.length;for(wu.lastIndex=0;;){let r=wu.exec(n),o=wu.lastIndex,l=r[1],a=r[2]==="]",h=r[3];if(a&&(l=l|0),h===void 0||h==="["&&o+2===s){$p(t,h===void 0?new Cu(l,i,e):new Iu(l,i,e));break}else{let d=t.map[l];d===void 0&&(d=new Pu(l),$p(t,d)),t=d}}}var Ur=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let l=e.getActiveUniform(t,o),a=e.getUniformLocation(t,l.name);cM(l,a,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let l=t[r],a=n[l.id];a.needsUpdate!==!1&&l.setValue(e,a.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function jp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var hM=37297,uM=0;function dM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let l=o+1;n.push(`${l===e?">":" "} ${l}: ${t[o]}`)}return n.join(`
`)}var Qp=new rt;function fM(i){dt._getMatrix(Qp,dt.workingColorSpace,i);let e=`mat3( ${Qp.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(i)){case ho:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function em(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+dM(i.getShaderSource(e),l)}else return r}function pM(i,e){let t=fM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var mM={[Ko]:"Linear",[Jo]:"Reinhard",[$o]:"Cineon",[Ls]:"ACESFilmic",[Qo]:"AgX",[ea]:"Neutral",[jo]:"Custom"};function gM(i,e){let t=mM[e];return t===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Cc=new L;function xM(){dt.getLuminanceCoefficients(Cc);let i=Cc.x.toFixed(4),e=Cc.y.toFixed(4),t=Cc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(da).join(`
`)}function _M(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function vM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:l}}return t}function da(i){return i!==""}function tm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function nm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var MM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lu(i){return i.replace(MM,EM)}var bM=new Map;function EM(i,e){let t=pt[e];if(t===void 0){let n=bM.get(e);if(n!==void 0)t=pt[n],Ye('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Lu(t)}var SM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function im(i){return i.replace(SM,TM)}function TM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function sm(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var wM={[Ps]:"SHADOWMAP_TYPE_PCF",[Rr]:"SHADOWMAP_TYPE_VSM"};function AM(i){return wM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var RM={[Qi]:"ENVMAP_TYPE_CUBE",[Ds]:"ENVMAP_TYPE_CUBE",[ta]:"ENVMAP_TYPE_CUBE_UV"};function CM(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":RM[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var IM={[Ds]:"ENVMAP_MODE_REFRACTION"};function PM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":IM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var LM={[Bl]:"ENVMAP_BLENDING_MULTIPLY",[yp]:"ENVMAP_BLENDING_MIX",[_p]:"ENVMAP_BLENDING_ADD"};function DM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":LM[i.combine]||"ENVMAP_BLENDING_NONE"}function NM(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function UM(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,l=t.fragmentShader,a=AM(t),h=CM(t),u=PM(t),d=DM(t),c=NM(t),f=yM(t),m=_M(r),y=s.createProgram(),p,g,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(da).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(da).join(`
`),g.length>0&&(g+=`
`)):(p=[sm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(da).join(`
`),g=[sm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",c?"#define CUBEUV_TEXEL_WIDTH "+c.texelWidth:"",c?"#define CUBEUV_TEXEL_HEIGHT "+c.texelHeight:"",c?"#define CUBEUV_MAX_MIP "+c.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Kn?"#define TONE_MAPPING":"",t.toneMapping!==Kn?pt.tonemapping_pars_fragment:"",t.toneMapping!==Kn?gM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,pM("linearToOutputTexel",t.outputColorSpace),xM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(da).join(`
`)),o=Lu(o),o=tm(o,t),o=nm(o,t),l=Lu(l),l=tm(l,t),l=nm(l,t),o=im(o),l=im(l),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",t.glslVersion===hu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let T=S+p+o,v=S+g+l,C=jp(s,s.VERTEX_SHADER,T),b=jp(s,s.FRAGMENT_SHADER,v);s.attachShader(y,C),s.attachShader(y,b),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function M(P){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(y)||"",W=s.getShaderInfoLog(C)||"",ee=s.getShaderInfoLog(b)||"",k=U.trim(),J=W.trim(),Z=ee.trim(),le=!0,ge=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(le=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,C,b);else{let Me=em(s,C,"vertex"),_e=em(s,b,"fragment");Qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+k+`
`+Me+`
`+_e)}else k!==""?Ye("WebGLProgram: Program Info Log:",k):(J===""||Z==="")&&(ge=!1);ge&&(P.diagnostics={runnable:le,programLog:k,vertexShader:{log:J,prefix:p},fragmentShader:{log:Z,prefix:g}})}s.deleteShader(C),s.deleteShader(b),x=new Ur(s,y),A=vM(s,y)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let A;this.getAttributes=function(){return A===void 0&&M(this),A};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(y,hM)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=uM++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=C,this.fragmentShader=b,this}var zM=0,Du=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Nu(e),t.set(e,n)),n}},Nu=class{constructor(e){this.id=zM++,this.code=e,this.usedTimes=0}};function FM(i){return i===ts||i===oa||i===aa}function OM(i,e,t,n,s,r){let o=new po,l=new Du,a=new Set,h=[],u=new Map,d=n.logarithmicDepthBuffer,c=n.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(x){return a.add(x),x===0?"uv":`uv${x}`}function y(x,A,I,P,U,W){let ee=P.fog,k=U.geometry,J=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,Z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,le=e.get(x.envMap||J,Z),ge=le&&le.mapping===ta?le.image.height:null,Me=f[x.type];x.precision!==null&&(c=n.getMaxPrecision(x.precision),c!==x.precision&&Ye("WebGLProgram.getParameters:",x.precision,"not supported, using",c,"instead."));let _e=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,re=_e!==void 0?_e.length:0,D=0;k.morphAttributes.position!==void 0&&(D=1),k.morphAttributes.normal!==void 0&&(D=2),k.morphAttributes.color!==void 0&&(D=3);let z,te,H,ce;if(Me){let Ve=fi[Me];z=Ve.vertexShader,te=Ve.fragmentShader}else{z=x.vertexShader,te=x.fragmentShader;let Ve=l.getVertexShaderStage(x),Gt=l.getFragmentShaderStage(x);l.update(x,Ve,Gt),H=Ve.id,ce=Gt.id}let ae=i.getRenderTarget(),Ee=i.state.buffers.depth.getReversed(),Te=U.isInstancedMesh===!0,X=U.isBatchedMesh===!0,ve=!!x.map,se=!!x.matcap,G=!!le,$=!!x.aoMap,j=!!x.lightMap,de=!!x.bumpMap&&x.wireframe===!1,me=!!x.normalMap,ye=!!x.displacementMap,Oe=!!x.emissiveMap,He=!!x.metalnessMap,Ge=!!x.roughnessMap,E=x.anisotropy>0,K=x.clearcoat>0,ne=x.dispersion>0,w=x.iridescence>0,_=x.sheen>0,F=x.transmission>0,V=E&&!!x.anisotropyMap,ie=K&&!!x.clearcoatMap,be=K&&!!x.clearcoatNormalMap,Se=K&&!!x.clearcoatRoughnessMap,oe=w&&!!x.iridescenceMap,fe=w&&!!x.iridescenceThicknessMap,Re=_&&!!x.sheenColorMap,Ke=_&&!!x.sheenRoughnessMap,Ne=!!x.specularMap,Ce=!!x.specularColorMap,je=!!x.specularIntensityMap,tt=F&&!!x.transmissionMap,lt=F&&!!x.thicknessMap,O=!!x.gradientMap,we=!!x.alphaMap,ue=x.alphaTest>0,Ie=!!x.alphaHash,Fe=!!x.extensions,xe=Kn;x.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(xe=i.toneMapping);let Ze={shaderID:Me,shaderType:x.type,shaderName:x.name,vertexShader:z,fragmentShader:te,defines:x.defines,customVertexShaderID:H,customFragmentShaderID:ce,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:c,batching:X,batchingColor:X&&U._colorsTexture!==null,instancing:Te,instancingColor:Te&&U.instanceColor!==null,instancingMorph:Te&&U.morphTexture!==null,outputColorSpace:ae===null?i.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ve,matcap:se,envMap:G,envMapMode:G&&le.mapping,envMapCubeUVHeight:ge,aoMap:$,lightMap:j,bumpMap:de,normalMap:me,displacementMap:ye,emissiveMap:Oe,normalMapObjectSpace:me&&x.normalMapType===Ep,normalMapTangentSpace:me&&x.normalMapType===Dr,packedNormalMap:me&&x.normalMapType===Dr&&FM(x.normalMap.format),metalnessMap:He,roughnessMap:Ge,anisotropy:E,anisotropyMap:V,clearcoat:K,clearcoatMap:ie,clearcoatNormalMap:be,clearcoatRoughnessMap:Se,dispersion:ne,iridescence:w,iridescenceMap:oe,iridescenceThicknessMap:fe,sheen:_,sheenColorMap:Re,sheenRoughnessMap:Ke,specularMap:Ne,specularColorMap:Ce,specularIntensityMap:je,transmission:F,transmissionMap:tt,thicknessMap:lt,gradientMap:O,opaque:x.transparent===!1&&x.blending===xs&&x.alphaToCoverage===!1,alphaMap:we,alphaTest:ue,alphaHash:Ie,combine:x.combine,mapUv:ve&&m(x.map.channel),aoMapUv:$&&m(x.aoMap.channel),lightMapUv:j&&m(x.lightMap.channel),bumpMapUv:de&&m(x.bumpMap.channel),normalMapUv:me&&m(x.normalMap.channel),displacementMapUv:ye&&m(x.displacementMap.channel),emissiveMapUv:Oe&&m(x.emissiveMap.channel),metalnessMapUv:He&&m(x.metalnessMap.channel),roughnessMapUv:Ge&&m(x.roughnessMap.channel),anisotropyMapUv:V&&m(x.anisotropyMap.channel),clearcoatMapUv:ie&&m(x.clearcoatMap.channel),clearcoatNormalMapUv:be&&m(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&m(x.clearcoatRoughnessMap.channel),iridescenceMapUv:oe&&m(x.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&m(x.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&m(x.sheenColorMap.channel),sheenRoughnessMapUv:Ke&&m(x.sheenRoughnessMap.channel),specularMapUv:Ne&&m(x.specularMap.channel),specularColorMapUv:Ce&&m(x.specularColorMap.channel),specularIntensityMapUv:je&&m(x.specularIntensityMap.channel),transmissionMapUv:tt&&m(x.transmissionMap.channel),thicknessMapUv:lt&&m(x.thicknessMap.channel),alphaMapUv:we&&m(x.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(me||E),vertexNormals:!!k.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!k.attributes.uv&&(ve||we),fog:!!ee,useFog:x.fog===!0,fogExp2:!!ee&&ee.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||k.attributes.normal===void 0&&me===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Ee,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:D,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:W.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:xe,decodeVideoTexture:ve&&x.map.isVideoTexture===!0&&dt.getTransfer(x.map.colorSpace)===Mt,decodeVideoTextureEmissive:Oe&&x.emissiveMap.isVideoTexture===!0&&dt.getTransfer(x.emissiveMap.colorSpace)===Mt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===kt,flipSided:x.side===sn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Fe&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&x.extensions.multiDraw===!0||X)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ze.vertexUv1s=a.has(1),Ze.vertexUv2s=a.has(2),Ze.vertexUv3s=a.has(3),a.clear(),Ze}function p(x){let A=[];if(x.shaderID?A.push(x.shaderID):(A.push(x.customVertexShaderID),A.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)A.push(I),A.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(g(A,x),S(A,x),A.push(i.outputColorSpace)),A.push(x.customProgramCacheKey),A.join()}function g(x,A){x.push(A.precision),x.push(A.outputColorSpace),x.push(A.envMapMode),x.push(A.envMapCubeUVHeight),x.push(A.mapUv),x.push(A.alphaMapUv),x.push(A.lightMapUv),x.push(A.aoMapUv),x.push(A.bumpMapUv),x.push(A.normalMapUv),x.push(A.displacementMapUv),x.push(A.emissiveMapUv),x.push(A.metalnessMapUv),x.push(A.roughnessMapUv),x.push(A.anisotropyMapUv),x.push(A.clearcoatMapUv),x.push(A.clearcoatNormalMapUv),x.push(A.clearcoatRoughnessMapUv),x.push(A.iridescenceMapUv),x.push(A.iridescenceThicknessMapUv),x.push(A.sheenColorMapUv),x.push(A.sheenRoughnessMapUv),x.push(A.specularMapUv),x.push(A.specularColorMapUv),x.push(A.specularIntensityMapUv),x.push(A.transmissionMapUv),x.push(A.thicknessMapUv),x.push(A.combine),x.push(A.fogExp2),x.push(A.sizeAttenuation),x.push(A.morphTargetsCount),x.push(A.morphAttributeCount),x.push(A.numDirLights),x.push(A.numPointLights),x.push(A.numSpotLights),x.push(A.numSpotLightMaps),x.push(A.numHemiLights),x.push(A.numRectAreaLights),x.push(A.numDirLightShadows),x.push(A.numPointLightShadows),x.push(A.numSpotLightShadows),x.push(A.numSpotLightShadowsWithMaps),x.push(A.numLightProbes),x.push(A.shadowMapType),x.push(A.toneMapping),x.push(A.numClippingPlanes),x.push(A.numClipIntersection),x.push(A.depthPacking)}function S(x,A){o.disableAll(),A.instancing&&o.enable(0),A.instancingColor&&o.enable(1),A.instancingMorph&&o.enable(2),A.matcap&&o.enable(3),A.envMap&&o.enable(4),A.normalMapObjectSpace&&o.enable(5),A.normalMapTangentSpace&&o.enable(6),A.clearcoat&&o.enable(7),A.iridescence&&o.enable(8),A.alphaTest&&o.enable(9),A.vertexColors&&o.enable(10),A.vertexAlphas&&o.enable(11),A.vertexUv1s&&o.enable(12),A.vertexUv2s&&o.enable(13),A.vertexUv3s&&o.enable(14),A.vertexTangents&&o.enable(15),A.anisotropy&&o.enable(16),A.alphaHash&&o.enable(17),A.batching&&o.enable(18),A.dispersion&&o.enable(19),A.batchingColor&&o.enable(20),A.gradientMap&&o.enable(21),A.packedNormalMap&&o.enable(22),A.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reversedDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),A.numLightProbeGrids>0&&o.enable(22),A.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function T(x){let A=f[x.type],I;if(A){let P=fi[A];I=jn.clone(P.uniforms)}else I=x.uniforms;return I}function v(x,A){let I=u.get(A);return I!==void 0?++I.usedTimes:(I=new UM(i,A,x,s),h.push(I),u.set(A,I)),I}function C(x){if(--x.usedTimes===0){let A=h.indexOf(x);h[A]=h[h.length-1],h.pop(),u.delete(x.cacheKey),x.destroy()}}function b(x){l.remove(x)}function M(){l.dispose()}return{getParameters:y,getProgramCacheKey:p,getUniforms:T,acquireProgram:v,releaseProgram:C,releaseShaderCache:b,programs:h,dispose:M}}function BM(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function s(o,l,a){i.get(o)[l]=a}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function kM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function rm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function om(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(c){let f=0;return c.isInstancedMesh&&(f+=2),c.isSkinnedMesh&&(f+=1),f}function l(c,f,m,y,p,g){let S=i[e];return S===void 0?(S={id:c.id,object:c,geometry:f,material:m,materialVariant:o(c),groupOrder:y,renderOrder:c.renderOrder,z:p,group:g},i[e]=S):(S.id=c.id,S.object=c,S.geometry=f,S.material=m,S.materialVariant=o(c),S.groupOrder=y,S.renderOrder=c.renderOrder,S.z=p,S.group=g),e++,S}function a(c,f,m,y,p,g){let S=l(c,f,m,y,p,g);m.transmission>0?n.push(S):m.transparent===!0?s.push(S):t.push(S)}function h(c,f,m,y,p,g){let S=l(c,f,m,y,p,g);m.transmission>0?n.unshift(S):m.transparent===!0?s.unshift(S):t.unshift(S)}function u(c,f,m){t.length>1&&t.sort(c||kM),n.length>1&&n.sort(f||rm),s.length>1&&s.sort(f||rm),m&&(t.reverse(),n.reverse(),s.reverse())}function d(){for(let c=e,f=i.length;c<f;c++){let m=i[c];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:h,finish:d,sort:u}}function HM(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new om,i.set(n,[o])):s>=r.length?(o=new om,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function GM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Pe};break;case"SpotLight":t={position:new L,direction:new L,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":t={color:new Pe,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function VM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var WM=0;function XM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function qM(i){let e=new GM,t=VM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new L);let s=new L,r=new ot,o=new ot;function l(h){let u=0,d=0,c=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let f=0,m=0,y=0,p=0,g=0,S=0,T=0,v=0,C=0,b=0,M=0;h.sort(XM);for(let A=0,I=h.length;A<I;A++){let P=h[A],U=P.color,W=P.intensity,ee=P.distance,k=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===ts?k=P.shadow.map.texture:k=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=U.r*W,d+=U.g*W,c+=U.b*W;else if(P.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(P.sh.coefficients[J],W);M++}else if(P.isDirectionalLight){let J=e.get(P);if(J.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Z=P.shadow,le=t.get(P);le.shadowIntensity=Z.intensity,le.shadowBias=Z.bias,le.shadowNormalBias=Z.normalBias,le.shadowRadius=Z.radius,le.shadowMapSize=Z.mapSize,n.directionalShadow[f]=le,n.directionalShadowMap[f]=k,n.directionalShadowMatrix[f]=P.shadow.matrix,S++}n.directional[f]=J,f++}else if(P.isSpotLight){let J=e.get(P);J.position.setFromMatrixPosition(P.matrixWorld),J.color.copy(U).multiplyScalar(W),J.distance=ee,J.coneCos=Math.cos(P.angle),J.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),J.decay=P.decay,n.spot[y]=J;let Z=P.shadow;if(P.map&&(n.spotLightMap[C]=P.map,C++,Z.updateMatrices(P),P.castShadow&&b++),n.spotLightMatrix[y]=Z.matrix,P.castShadow){let le=t.get(P);le.shadowIntensity=Z.intensity,le.shadowBias=Z.bias,le.shadowNormalBias=Z.normalBias,le.shadowRadius=Z.radius,le.shadowMapSize=Z.mapSize,n.spotShadow[y]=le,n.spotShadowMap[y]=k,v++}y++}else if(P.isRectAreaLight){let J=e.get(P);J.color.copy(U).multiplyScalar(W),J.halfWidth.set(P.width*.5,0,0),J.halfHeight.set(0,P.height*.5,0),n.rectArea[p]=J,p++}else if(P.isPointLight){let J=e.get(P);if(J.color.copy(P.color).multiplyScalar(P.intensity),J.distance=P.distance,J.decay=P.decay,P.castShadow){let Z=P.shadow,le=t.get(P);le.shadowIntensity=Z.intensity,le.shadowBias=Z.bias,le.shadowNormalBias=Z.normalBias,le.shadowRadius=Z.radius,le.shadowMapSize=Z.mapSize,le.shadowCameraNear=Z.camera.near,le.shadowCameraFar=Z.camera.far,n.pointShadow[m]=le,n.pointShadowMap[m]=k,n.pointShadowMatrix[m]=P.shadow.matrix,T++}n.point[m]=J,m++}else if(P.isHemisphereLight){let J=e.get(P);J.skyColor.copy(P.color).multiplyScalar(W),J.groundColor.copy(P.groundColor).multiplyScalar(W),n.hemi[g]=J,g++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Le.LTC_FLOAT_1,n.rectAreaLTC2=Le.LTC_FLOAT_2):(n.rectAreaLTC1=Le.LTC_HALF_1,n.rectAreaLTC2=Le.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=c;let x=n.hash;(x.directionalLength!==f||x.pointLength!==m||x.spotLength!==y||x.rectAreaLength!==p||x.hemiLength!==g||x.numDirectionalShadows!==S||x.numPointShadows!==T||x.numSpotShadows!==v||x.numSpotMaps!==C||x.numLightProbes!==M)&&(n.directional.length=f,n.spot.length=y,n.rectArea.length=p,n.point.length=m,n.hemi.length=g,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=v+C-b,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=M,x.directionalLength=f,x.pointLength=m,x.spotLength=y,x.rectAreaLength=p,x.hemiLength=g,x.numDirectionalShadows=S,x.numPointShadows=T,x.numSpotShadows=v,x.numSpotMaps=C,x.numLightProbes=M,n.version=WM++)}function a(h,u){let d=0,c=0,f=0,m=0,y=0,p=u.matrixWorldInverse;for(let g=0,S=h.length;g<S;g++){let T=h[g];if(T.isDirectionalLight){let v=n.directional[d];v.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),d++}else if(T.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(T.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),f++}else if(T.isRectAreaLight){let v=n.rectArea[m];v.position.setFromMatrixPosition(T.matrixWorld),v.position.applyMatrix4(p),o.identity(),r.copy(T.matrixWorld),r.premultiply(p),o.extractRotation(r),v.halfWidth.set(T.width*.5,0,0),v.halfHeight.set(0,T.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(T.isPointLight){let v=n.point[c];v.position.setFromMatrixPosition(T.matrixWorld),v.position.applyMatrix4(p),c++}else if(T.isHemisphereLight){let v=n.hemi[y];v.direction.setFromMatrixPosition(T.matrixWorld),v.direction.transformDirection(p),y++}}}return{setup:l,setupView:a,state:n}}function am(i){let e=new qM(i),t=[],n=[],s=[];function r(c){d.camera=c,t.length=0,n.length=0,s.length=0}function o(c){t.push(c)}function l(c){n.push(c)}function a(c){s.push(c)}function h(){e.setup(t)}function u(c){e.setupView(t,c)}let d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:h,setupLightsView:u,pushLight:o,pushShadow:l,pushLightProbeGrid:a}}function YM(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),l;return o===void 0?(l=new am(i),e.set(s,[l])):r>=o.length?(l=new am(i),o.push(l)):l=o[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var ZM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,KM=`uniform sampler2D shadow_pass;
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
}`,JM=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],$M=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],lm=new ot,ua=new L,Au=new L;function jM(i,e,t){let n=new yr,s=new pe,r=new pe,o=new bt,l=new Al,a=new Rl,h={},u=t.maxTextureSize,d={[Yn]:sn,[sn]:Yn,[kt]:kt},c=new Nt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:ZM,fragmentShader:KM}),f=c.clone();f.defines.HORIZONTAL_PASS=1;let m=new At;m.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new N(m,c),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ps;let g=this.type;this.render=function(b,M,x){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===Qf&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Ps);let A=i.getRenderTarget(),I=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),U=i.state;U.setBlending(kn),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let W=g!==this.type;W&&M.traverse(function(ee){ee.material&&(Array.isArray(ee.material)?ee.material.forEach(k=>k.needsUpdate=!0):ee.material.needsUpdate=!0)});for(let ee=0,k=b.length;ee<k;ee++){let J=b[ee],Z=J.shadow;if(Z===void 0){Ye("WebGLShadowMap:",J,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let le=Z.getFrameExtents();s.multiply(le),r.copy(Z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/le.x),s.x=r.x*le.x,Z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/le.y),s.y=r.y*le.y,Z.mapSize.y=r.y));let ge=i.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=ge,Z.map===null||W===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===Rr){if(J.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new jt(s.x,s.y,{format:ts,type:hn,minFilter:Yt,magFilter:Yt,generateMipmaps:!1}),Z.map.texture.name=J.name+".shadowMap",Z.map.depthTexture=new Si(s.x,s.y,Ln),Z.map.depthTexture.name=J.name+".shadowMapDepth",Z.map.depthTexture.format=oi,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=Bt,Z.map.depthTexture.magFilter=Bt}else J.isPointLight?(Z.map=new Pc(s.x),Z.map.depthTexture=new vl(s.x,$n)):(Z.map=new jt(s.x,s.y),Z.map.depthTexture=new Si(s.x,s.y,$n)),Z.map.depthTexture.name=J.name+".shadowMap",Z.map.depthTexture.format=oi,this.type===Ps?(Z.map.depthTexture.compareFunction=ge?Ac:wc,Z.map.depthTexture.minFilter=Yt,Z.map.depthTexture.magFilter=Yt):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=Bt,Z.map.depthTexture.magFilter=Bt);Z.camera.updateProjectionMatrix()}let Me=Z.map.isWebGLCubeRenderTarget?6:1;for(let _e=0;_e<Me;_e++){if(Z.map.isWebGLCubeRenderTarget)i.setRenderTarget(Z.map,_e),i.clear();else{_e===0&&(i.setRenderTarget(Z.map),i.clear());let re=Z.getViewport(_e);o.set(r.x*re.x,r.y*re.y,r.x*re.z,r.y*re.w),U.viewport(o)}if(J.isPointLight){let re=Z.camera,D=Z.matrix,z=J.distance||re.far;z!==re.far&&(re.far=z,re.updateProjectionMatrix()),ua.setFromMatrixPosition(J.matrixWorld),re.position.copy(ua),Au.copy(re.position),Au.add(JM[_e]),re.up.copy($M[_e]),re.lookAt(Au),re.updateMatrixWorld(),D.makeTranslation(-ua.x,-ua.y,-ua.z),lm.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(lm,re.coordinateSystem,re.reversedDepth)}else Z.updateMatrices(J);n=Z.getFrustum(),v(M,x,Z.camera,J,this.type)}Z.isPointLightShadow!==!0&&this.type===Rr&&S(Z,x),Z.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(A,I,P)};function S(b,M){let x=e.update(y);c.defines.VSM_SAMPLES!==b.blurSamples&&(c.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,c.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new jt(s.x,s.y,{format:ts,type:hn})),c.uniforms.shadow_pass.value=b.map.depthTexture,c.uniforms.resolution.value=b.mapSize,c.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(M,null,x,c,y,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(M,null,x,f,y,null)}function T(b,M,x,A){let I=null,P=x.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)I=P;else if(I=x.isPointLight===!0?a:l,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let U=I.uuid,W=M.uuid,ee=h[U];ee===void 0&&(ee={},h[U]=ee);let k=ee[W];k===void 0&&(k=I.clone(),ee[W]=k,M.addEventListener("dispose",C)),I=k}if(I.visible=M.visible,I.wireframe=M.wireframe,A===Rr?I.side=M.shadowSide!==null?M.shadowSide:M.side:I.side=M.shadowSide!==null?M.shadowSide:d[M.side],I.alphaMap=M.alphaMap,I.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,I.map=M.map,I.clipShadows=M.clipShadows,I.clippingPlanes=M.clippingPlanes,I.clipIntersection=M.clipIntersection,I.displacementMap=M.displacementMap,I.displacementScale=M.displacementScale,I.displacementBias=M.displacementBias,I.wireframeLinewidth=M.wireframeLinewidth,I.linewidth=M.linewidth,x.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let U=i.properties.get(I);U.light=x}return I}function v(b,M,x,A,I){if(b.visible===!1)return;if(b.layers.test(M.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&I===Rr)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,b.matrixWorld);let W=e.update(b),ee=b.material;if(Array.isArray(ee)){let k=W.groups;for(let J=0,Z=k.length;J<Z;J++){let le=k[J],ge=ee[le.materialIndex];if(ge&&ge.visible){let Me=T(b,ge,A,I);b.onBeforeShadow(i,b,M,x,W,Me,le),i.renderBufferDirect(x,null,W,Me,b,le),b.onAfterShadow(i,b,M,x,W,Me,le)}}}else if(ee.visible){let k=T(b,ee,A,I);b.onBeforeShadow(i,b,M,x,W,k,null),i.renderBufferDirect(x,null,W,k,b,null),b.onAfterShadow(i,b,M,x,W,k,null)}}let U=b.children;for(let W=0,ee=U.length;W<ee;W++)v(U[W],M,x,A,I)}function C(b){b.target.removeEventListener("dispose",C);for(let x in h){let A=h[x],I=b.target.uuid;I in A&&(A[I].dispose(),delete A[I])}}}function QM(i,e){function t(){let O=!1,we=new bt,ue=null,Ie=new bt(0,0,0,0);return{setMask:function(Fe){ue!==Fe&&!O&&(i.colorMask(Fe,Fe,Fe,Fe),ue=Fe)},setLocked:function(Fe){O=Fe},setClear:function(Fe,xe,Ze,Ve,Gt){Gt===!0&&(Fe*=Ve,xe*=Ve,Ze*=Ve),we.set(Fe,xe,Ze,Ve),Ie.equals(we)===!1&&(i.clearColor(Fe,xe,Ze,Ve),Ie.copy(we))},reset:function(){O=!1,ue=null,Ie.set(-1,0,0,0)}}}function n(){let O=!1,we=!1,ue=null,Ie=null,Fe=null;return{setReversed:function(xe){if(we!==xe){let Ze=e.get("EXT_clip_control");xe?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT),we=xe;let Ve=Fe;Fe=null,this.setClear(Ve)}},getReversed:function(){return we},setTest:function(xe){xe?ae(i.DEPTH_TEST):Ee(i.DEPTH_TEST)},setMask:function(xe){ue!==xe&&!O&&(i.depthMask(xe),ue=xe)},setFunc:function(xe){if(we&&(xe=Dp[xe]),Ie!==xe){switch(xe){case al:i.depthFunc(i.NEVER);break;case ll:i.depthFunc(i.ALWAYS);break;case cl:i.depthFunc(i.LESS);break;case ys:i.depthFunc(i.LEQUAL);break;case hl:i.depthFunc(i.EQUAL);break;case ul:i.depthFunc(i.GEQUAL);break;case dl:i.depthFunc(i.GREATER);break;case fl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ie=xe}},setLocked:function(xe){O=xe},setClear:function(xe){Fe!==xe&&(Fe=xe,we&&(xe=1-xe),i.clearDepth(xe))},reset:function(){O=!1,ue=null,Ie=null,Fe=null,we=!1}}}function s(){let O=!1,we=null,ue=null,Ie=null,Fe=null,xe=null,Ze=null,Ve=null,Gt=null;return{setTest:function(Pt){O||(Pt?ae(i.STENCIL_TEST):Ee(i.STENCIL_TEST))},setMask:function(Pt){we!==Pt&&!O&&(i.stencilMask(Pt),we=Pt)},setFunc:function(Pt,ei,ti){(ue!==Pt||Ie!==ei||Fe!==ti)&&(i.stencilFunc(Pt,ei,ti),ue=Pt,Ie=ei,Fe=ti)},setOp:function(Pt,ei,ti){(xe!==Pt||Ze!==ei||Ve!==ti)&&(i.stencilOp(Pt,ei,ti),xe=Pt,Ze=ei,Ve=ti)},setLocked:function(Pt){O=Pt},setClear:function(Pt){Gt!==Pt&&(i.clearStencil(Pt),Gt=Pt)},reset:function(){O=!1,we=null,ue=null,Ie=null,Fe=null,xe=null,Ze=null,Ve=null,Gt=null}}}let r=new t,o=new n,l=new s,a=new WeakMap,h=new WeakMap,u={},d={},c={},f=new WeakMap,m=[],y=null,p=!1,g=null,S=null,T=null,v=null,C=null,b=null,M=null,x=new Pe(0,0,0),A=0,I=!1,P=null,U=null,W=null,ee=null,k=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,le=0,ge=i.getParameter(i.VERSION);ge.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(ge)[1]),Z=le>=1):ge.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(ge)[1]),Z=le>=2);let Me=null,_e={},re=i.getParameter(i.SCISSOR_BOX),D=i.getParameter(i.VIEWPORT),z=new bt().fromArray(re),te=new bt().fromArray(D);function H(O,we,ue,Ie){let Fe=new Uint8Array(4),xe=i.createTexture();i.bindTexture(O,xe),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ze=0;Ze<ue;Ze++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(we,0,i.RGBA,1,1,Ie,0,i.RGBA,i.UNSIGNED_BYTE,Fe):i.texImage2D(we+Ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Fe);return xe}let ce={};ce[i.TEXTURE_2D]=H(i.TEXTURE_2D,i.TEXTURE_2D,1),ce[i.TEXTURE_CUBE_MAP]=H(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[i.TEXTURE_2D_ARRAY]=H(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ce[i.TEXTURE_3D]=H(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),ae(i.DEPTH_TEST),o.setFunc(ys),de(!1),me(Qh),ae(i.CULL_FACE),$(kn);function ae(O){u[O]!==!0&&(i.enable(O),u[O]=!0)}function Ee(O){u[O]!==!1&&(i.disable(O),u[O]=!1)}function Te(O,we){return c[O]!==we?(i.bindFramebuffer(O,we),c[O]=we,O===i.DRAW_FRAMEBUFFER&&(c[i.FRAMEBUFFER]=we),O===i.FRAMEBUFFER&&(c[i.DRAW_FRAMEBUFFER]=we),!0):!1}function X(O,we){let ue=m,Ie=!1;if(O){ue=f.get(we),ue===void 0&&(ue=[],f.set(we,ue));let Fe=O.textures;if(ue.length!==Fe.length||ue[0]!==i.COLOR_ATTACHMENT0){for(let xe=0,Ze=Fe.length;xe<Ze;xe++)ue[xe]=i.COLOR_ATTACHMENT0+xe;ue.length=Fe.length,Ie=!0}}else ue[0]!==i.BACK&&(ue[0]=i.BACK,Ie=!0);Ie&&i.drawBuffers(ue)}function ve(O){return y!==O?(i.useProgram(O),y=O,!0):!1}let se={[qi]:i.FUNC_ADD,[tp]:i.FUNC_SUBTRACT,[np]:i.FUNC_REVERSE_SUBTRACT};se[ip]=i.MIN,se[sp]=i.MAX;let G={[rp]:i.ZERO,[op]:i.ONE,[ap]:i.SRC_COLOR,[rl]:i.SRC_ALPHA,[fp]:i.SRC_ALPHA_SATURATE,[up]:i.DST_COLOR,[cp]:i.DST_ALPHA,[lp]:i.ONE_MINUS_SRC_COLOR,[ol]:i.ONE_MINUS_SRC_ALPHA,[dp]:i.ONE_MINUS_DST_COLOR,[hp]:i.ONE_MINUS_DST_ALPHA,[pp]:i.CONSTANT_COLOR,[mp]:i.ONE_MINUS_CONSTANT_COLOR,[gp]:i.CONSTANT_ALPHA,[xp]:i.ONE_MINUS_CONSTANT_ALPHA};function $(O,we,ue,Ie,Fe,xe,Ze,Ve,Gt,Pt){if(O===kn){p===!0&&(Ee(i.BLEND),p=!1);return}if(p===!1&&(ae(i.BLEND),p=!0),O!==ep){if(O!==g||Pt!==I){if((S!==qi||C!==qi)&&(i.blendEquation(i.FUNC_ADD),S=qi,C=qi),Pt)switch(O){case xs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mn:i.blendFunc(i.ONE,i.ONE);break;case eu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Qe("WebGLState: Invalid blending: ",O);break}else switch(O){case xs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case eu:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tu:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",O);break}T=null,v=null,b=null,M=null,x.set(0,0,0),A=0,g=O,I=Pt}return}Fe=Fe||we,xe=xe||ue,Ze=Ze||Ie,(we!==S||Fe!==C)&&(i.blendEquationSeparate(se[we],se[Fe]),S=we,C=Fe),(ue!==T||Ie!==v||xe!==b||Ze!==M)&&(i.blendFuncSeparate(G[ue],G[Ie],G[xe],G[Ze]),T=ue,v=Ie,b=xe,M=Ze),(Ve.equals(x)===!1||Gt!==A)&&(i.blendColor(Ve.r,Ve.g,Ve.b,Gt),x.copy(Ve),A=Gt),g=O,I=!1}function j(O,we){O.side===kt?Ee(i.CULL_FACE):ae(i.CULL_FACE);let ue=O.side===sn;we&&(ue=!ue),de(ue),O.blending===xs&&O.transparent===!1?$(kn):$(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let Ie=O.stencilWrite;l.setTest(Ie),Ie&&(l.setMask(O.stencilWriteMask),l.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),l.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Oe(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ae(i.SAMPLE_ALPHA_TO_COVERAGE):Ee(i.SAMPLE_ALPHA_TO_COVERAGE)}function de(O){P!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),P=O)}function me(O){O!==$f?(ae(i.CULL_FACE),O!==U&&(O===Qh?i.cullFace(i.BACK):O===jf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ee(i.CULL_FACE),U=O}function ye(O){O!==W&&(Z&&i.lineWidth(O),W=O)}function Oe(O,we,ue){O?(ae(i.POLYGON_OFFSET_FILL),(ee!==we||k!==ue)&&(ee=we,k=ue,o.getReversed()&&(we=-we),i.polygonOffset(we,ue))):Ee(i.POLYGON_OFFSET_FILL)}function He(O){O?ae(i.SCISSOR_TEST):Ee(i.SCISSOR_TEST)}function Ge(O){O===void 0&&(O=i.TEXTURE0+J-1),Me!==O&&(i.activeTexture(O),Me=O)}function E(O,we,ue){ue===void 0&&(Me===null?ue=i.TEXTURE0+J-1:ue=Me);let Ie=_e[ue];Ie===void 0&&(Ie={type:void 0,texture:void 0},_e[ue]=Ie),(Ie.type!==O||Ie.texture!==we)&&(Me!==ue&&(i.activeTexture(ue),Me=ue),i.bindTexture(O,we||ce[O]),Ie.type=O,Ie.texture=we)}function K(){let O=_e[Me];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function ne(){try{i.compressedTexImage2D(...arguments)}catch(O){Qe("WebGLState:",O)}}function w(){try{i.compressedTexImage3D(...arguments)}catch(O){Qe("WebGLState:",O)}}function _(){try{i.texSubImage2D(...arguments)}catch(O){Qe("WebGLState:",O)}}function F(){try{i.texSubImage3D(...arguments)}catch(O){Qe("WebGLState:",O)}}function V(){try{i.compressedTexSubImage2D(...arguments)}catch(O){Qe("WebGLState:",O)}}function ie(){try{i.compressedTexSubImage3D(...arguments)}catch(O){Qe("WebGLState:",O)}}function be(){try{i.texStorage2D(...arguments)}catch(O){Qe("WebGLState:",O)}}function Se(){try{i.texStorage3D(...arguments)}catch(O){Qe("WebGLState:",O)}}function oe(){try{i.texImage2D(...arguments)}catch(O){Qe("WebGLState:",O)}}function fe(){try{i.texImage3D(...arguments)}catch(O){Qe("WebGLState:",O)}}function Re(O){return d[O]!==void 0?d[O]:i.getParameter(O)}function Ke(O,we){d[O]!==we&&(i.pixelStorei(O,we),d[O]=we)}function Ne(O){z.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),z.copy(O))}function Ce(O){te.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),te.copy(O))}function je(O,we){let ue=h.get(we);ue===void 0&&(ue=new WeakMap,h.set(we,ue));let Ie=ue.get(O);Ie===void 0&&(Ie=i.getUniformBlockIndex(we,O.name),ue.set(O,Ie))}function tt(O,we){let Ie=h.get(we).get(O);a.get(we)!==Ie&&(i.uniformBlockBinding(we,Ie,O.__bindingPointIndex),a.set(we,Ie))}function lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},Me=null,_e={},c={},f=new WeakMap,m=[],y=null,p=!1,g=null,S=null,T=null,v=null,C=null,b=null,M=null,x=new Pe(0,0,0),A=0,I=!1,P=null,U=null,W=null,ee=null,k=null,z.set(0,0,i.canvas.width,i.canvas.height),te.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:ae,disable:Ee,bindFramebuffer:Te,drawBuffers:X,useProgram:ve,setBlending:$,setMaterial:j,setFlipSided:de,setCullFace:me,setLineWidth:ye,setPolygonOffset:Oe,setScissorTest:He,activeTexture:Ge,bindTexture:E,unbindTexture:K,compressedTexImage2D:ne,compressedTexImage3D:w,texImage2D:oe,texImage3D:fe,pixelStorei:Ke,getParameter:Re,updateUBOMapping:je,uniformBlockBinding:tt,texStorage2D:be,texStorage3D:Se,texSubImage2D:_,texSubImage3D:F,compressedTexSubImage2D:V,compressedTexSubImage3D:ie,scissor:Ne,viewport:Ce,reset:lt}}function eb(i,e,t,n,s,r,o){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new pe,u=new WeakMap,d=new Set,c,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(w){}function y(w,_){return m?new OffscreenCanvas(w,_):dr("canvas")}function p(w,_,F){let V=1,ie=ne(w);if((ie.width>F||ie.height>F)&&(V=F/Math.max(ie.width,ie.height)),V<1)if(typeof HTMLImageElement!="undefined"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&w instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&w instanceof ImageBitmap||typeof VideoFrame!="undefined"&&w instanceof VideoFrame){let be=Math.floor(V*ie.width),Se=Math.floor(V*ie.height);c===void 0&&(c=y(be,Se));let oe=_?y(be,Se):c;return oe.width=be,oe.height=Se,oe.getContext("2d").drawImage(w,0,0,be,Se),Ye("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+be+"x"+Se+")."),oe}else return"data"in w&&Ye("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),w;return w}function g(w){return w.generateMipmaps}function S(w){i.generateMipmap(w)}function T(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(w,_,F,V,ie,be=!1){if(w!==null){if(i[w]!==void 0)return i[w];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Se;V&&(Se=e.get("EXT_texture_norm16"),Se||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let oe=_;if(_===i.RED&&(F===i.FLOAT&&(oe=i.R32F),F===i.HALF_FLOAT&&(oe=i.R16F),F===i.UNSIGNED_BYTE&&(oe=i.R8),F===i.UNSIGNED_SHORT&&Se&&(oe=Se.R16_EXT),F===i.SHORT&&Se&&(oe=Se.R16_SNORM_EXT)),_===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(oe=i.R8UI),F===i.UNSIGNED_SHORT&&(oe=i.R16UI),F===i.UNSIGNED_INT&&(oe=i.R32UI),F===i.BYTE&&(oe=i.R8I),F===i.SHORT&&(oe=i.R16I),F===i.INT&&(oe=i.R32I)),_===i.RG&&(F===i.FLOAT&&(oe=i.RG32F),F===i.HALF_FLOAT&&(oe=i.RG16F),F===i.UNSIGNED_BYTE&&(oe=i.RG8),F===i.UNSIGNED_SHORT&&Se&&(oe=Se.RG16_EXT),F===i.SHORT&&Se&&(oe=Se.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(oe=i.RG8UI),F===i.UNSIGNED_SHORT&&(oe=i.RG16UI),F===i.UNSIGNED_INT&&(oe=i.RG32UI),F===i.BYTE&&(oe=i.RG8I),F===i.SHORT&&(oe=i.RG16I),F===i.INT&&(oe=i.RG32I)),_===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(oe=i.RGB8UI),F===i.UNSIGNED_SHORT&&(oe=i.RGB16UI),F===i.UNSIGNED_INT&&(oe=i.RGB32UI),F===i.BYTE&&(oe=i.RGB8I),F===i.SHORT&&(oe=i.RGB16I),F===i.INT&&(oe=i.RGB32I)),_===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(oe=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(oe=i.RGBA16UI),F===i.UNSIGNED_INT&&(oe=i.RGBA32UI),F===i.BYTE&&(oe=i.RGBA8I),F===i.SHORT&&(oe=i.RGBA16I),F===i.INT&&(oe=i.RGBA32I)),_===i.RGB&&(F===i.UNSIGNED_SHORT&&Se&&(oe=Se.RGB16_EXT),F===i.SHORT&&Se&&(oe=Se.RGB16_SNORM_EXT),F===i.UNSIGNED_INT_5_9_9_9_REV&&(oe=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(oe=i.R11F_G11F_B10F)),_===i.RGBA){let fe=be?ho:dt.getTransfer(ie);F===i.FLOAT&&(oe=i.RGBA32F),F===i.HALF_FLOAT&&(oe=i.RGBA16F),F===i.UNSIGNED_BYTE&&(oe=fe===Mt?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT&&Se&&(oe=Se.RGBA16_EXT),F===i.SHORT&&Se&&(oe=Se.RGBA16_SNORM_EXT),F===i.UNSIGNED_SHORT_4_4_4_4&&(oe=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(oe=i.RGB5_A1)}return(oe===i.R16F||oe===i.R32F||oe===i.RG16F||oe===i.RG32F||oe===i.RGBA16F||oe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function C(w,_){let F;return w?_===null||_===$n||_===Pr?F=i.DEPTH24_STENCIL8:_===Ln?F=i.DEPTH32F_STENCIL8:_===Ir&&(F=i.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===$n||_===Pr?F=i.DEPTH_COMPONENT24:_===Ln?F=i.DEPTH_COMPONENT32F:_===Ir&&(F=i.DEPTH_COMPONENT16),F}function b(w,_){return g(w)===!0||w.isFramebufferTexture&&w.minFilter!==Bt&&w.minFilter!==Yt?Math.log2(Math.max(_.width,_.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?_.mipmaps.length:1}function M(w){let _=w.target;_.removeEventListener("dispose",M),A(_),_.isVideoTexture&&u.delete(_),_.isHTMLTexture&&d.delete(_)}function x(w){let _=w.target;_.removeEventListener("dispose",x),P(_)}function A(w){let _=n.get(w);if(_.__webglInit===void 0)return;let F=w.source,V=f.get(F);if(V){let ie=V[_.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&I(w),Object.keys(V).length===0&&f.delete(F)}n.remove(w)}function I(w){let _=n.get(w);i.deleteTexture(_.__webglTexture);let F=w.source,V=f.get(F);delete V[_.__cacheKey],o.memory.textures--}function P(w){let _=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(_.__webglFramebuffer[V]))for(let ie=0;ie<_.__webglFramebuffer[V].length;ie++)i.deleteFramebuffer(_.__webglFramebuffer[V][ie]);else i.deleteFramebuffer(_.__webglFramebuffer[V]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[V])}else{if(Array.isArray(_.__webglFramebuffer))for(let V=0;V<_.__webglFramebuffer.length;V++)i.deleteFramebuffer(_.__webglFramebuffer[V]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let V=0;V<_.__webglColorRenderbuffer.length;V++)_.__webglColorRenderbuffer[V]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[V]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let F=w.textures;for(let V=0,ie=F.length;V<ie;V++){let be=n.get(F[V]);be.__webglTexture&&(i.deleteTexture(be.__webglTexture),o.memory.textures--),n.remove(F[V])}n.remove(w)}let U=0;function W(){U=0}function ee(){return U}function k(w){U=w}function J(){let w=U;return w>=s.maxTextures&&Ye("WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),U+=1,w}function Z(w){let _=[];return _.push(w.wrapS),_.push(w.wrapT),_.push(w.wrapR||0),_.push(w.magFilter),_.push(w.minFilter),_.push(w.anisotropy),_.push(w.internalFormat),_.push(w.format),_.push(w.type),_.push(w.generateMipmaps),_.push(w.premultiplyAlpha),_.push(w.flipY),_.push(w.unpackAlignment),_.push(w.colorSpace),_.join()}function le(w,_){let F=n.get(w);if(w.isVideoTexture&&E(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&F.__version!==w.version){let V=w.image;if(V===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{Ee(F,w,_);return}}else w.isExternalTexture&&(F.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+_)}function ge(w,_){let F=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&F.__version!==w.version){Ee(F,w,_);return}else w.isExternalTexture&&(F.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+_)}function Me(w,_){let F=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&F.__version!==w.version){Ee(F,w,_);return}t.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+_)}function _e(w,_){let F=n.get(w);if(w.isCubeDepthTexture!==!0&&w.version>0&&F.__version!==w.version){Te(F,w,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+_)}let re={[Yi]:i.REPEAT,[On]:i.CLAMP_TO_EDGE,[hr]:i.MIRRORED_REPEAT},D={[Bt]:i.NEAREST,[Gl]:i.NEAREST_MIPMAP_NEAREST,[Ns]:i.NEAREST_MIPMAP_LINEAR,[Yt]:i.LINEAR,[Cr]:i.LINEAR_MIPMAP_NEAREST,[Jn]:i.LINEAR_MIPMAP_LINEAR},z={[Sp]:i.NEVER,[Cp]:i.ALWAYS,[Tp]:i.LESS,[wc]:i.LEQUAL,[wp]:i.EQUAL,[Ac]:i.GEQUAL,[Ap]:i.GREATER,[Rp]:i.NOTEQUAL};function te(w,_){if(_.type===Ln&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===Yt||_.magFilter===Cr||_.magFilter===Ns||_.magFilter===Jn||_.minFilter===Yt||_.minFilter===Cr||_.minFilter===Ns||_.minFilter===Jn)&&Ye("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,re[_.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,re[_.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,re[_.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,D[_.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,D[_.minFilter]),_.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,z[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Bt||_.minFilter!==Ns&&_.minFilter!==Jn||_.type===Ln&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function H(w,_){let F=!1;w.__webglInit===void 0&&(w.__webglInit=!0,_.addEventListener("dispose",M));let V=_.source,ie=f.get(V);ie===void 0&&(ie={},f.set(V,ie));let be=Z(_);if(be!==w.__cacheKey){ie[be]===void 0&&(ie[be]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,F=!0),ie[be].usedTimes++;let Se=ie[w.__cacheKey];Se!==void 0&&(ie[w.__cacheKey].usedTimes--,Se.usedTimes===0&&I(_)),w.__cacheKey=be,w.__webglTexture=ie[be].texture}return F}function ce(w,_,F){return Math.floor(Math.floor(w/F)/_)}function ae(w,_,F,V){let be=w.updateRanges;if(be.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,F,V,_.data);else{be.sort((Ke,Ne)=>Ke.start-Ne.start);let Se=0;for(let Ke=1;Ke<be.length;Ke++){let Ne=be[Se],Ce=be[Ke],je=Ne.start+Ne.count,tt=ce(Ce.start,_.width,4),lt=ce(Ne.start,_.width,4);Ce.start<=je+1&&tt===lt&&ce(Ce.start+Ce.count-1,_.width,4)===tt?Ne.count=Math.max(Ne.count,Ce.start+Ce.count-Ne.start):(++Se,be[Se]=Ce)}be.length=Se+1;let oe=t.getParameter(i.UNPACK_ROW_LENGTH),fe=t.getParameter(i.UNPACK_SKIP_PIXELS),Re=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let Ke=0,Ne=be.length;Ke<Ne;Ke++){let Ce=be[Ke],je=Math.floor(Ce.start/4),tt=Math.ceil(Ce.count/4),lt=je%_.width,O=Math.floor(je/_.width),we=tt,ue=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,lt),t.pixelStorei(i.UNPACK_SKIP_ROWS,O),t.texSubImage2D(i.TEXTURE_2D,0,lt,O,we,ue,F,V,_.data)}w.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,oe),t.pixelStorei(i.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Re)}}function Ee(w,_,F){let V=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(V=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(V=i.TEXTURE_3D);let ie=H(w,_),be=_.source;t.bindTexture(V,w.__webglTexture,i.TEXTURE0+F);let Se=n.get(be);if(be.version!==Se.__version||ie===!0){if(t.activeTexture(i.TEXTURE0+F),(typeof ImageBitmap!="undefined"&&_.image instanceof ImageBitmap)===!1){let ue=dt.getPrimaries(dt.workingColorSpace),Ie=_.colorSpace===Pi?null:dt.getPrimaries(_.colorSpace),Fe=_.colorSpace===Pi||ue===Ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe)}t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let fe=p(_.image,!1,s.maxTextureSize);fe=K(_,fe);let Re=r.convert(_.format,_.colorSpace),Ke=r.convert(_.type),Ne=v(_.internalFormat,Re,Ke,_.normalized,_.colorSpace,_.isVideoTexture);te(V,_);let Ce,je=_.mipmaps,tt=_.isVideoTexture!==!0,lt=Se.__version===void 0||ie===!0,O=be.dataReady,we=b(_,fe);if(_.isDepthTexture)Ne=C(_.format===es,_.type),lt&&(tt?t.texStorage2D(i.TEXTURE_2D,1,Ne,fe.width,fe.height):t.texImage2D(i.TEXTURE_2D,0,Ne,fe.width,fe.height,0,Re,Ke,null));else if(_.isDataTexture)if(je.length>0){tt&&lt&&t.texStorage2D(i.TEXTURE_2D,we,Ne,je[0].width,je[0].height);for(let ue=0,Ie=je.length;ue<Ie;ue++)Ce=je[ue],tt?O&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,Ce.width,Ce.height,Re,Ke,Ce.data):t.texImage2D(i.TEXTURE_2D,ue,Ne,Ce.width,Ce.height,0,Re,Ke,Ce.data);_.generateMipmaps=!1}else tt?(lt&&t.texStorage2D(i.TEXTURE_2D,we,Ne,fe.width,fe.height),O&&ae(_,fe,Re,Ke)):t.texImage2D(i.TEXTURE_2D,0,Ne,fe.width,fe.height,0,Re,Ke,fe.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){tt&&lt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,Ne,je[0].width,je[0].height,fe.depth);for(let ue=0,Ie=je.length;ue<Ie;ue++)if(Ce=je[ue],_.format!==Dn)if(Re!==null)if(tt){if(O)if(_.layerUpdates.size>0){let Fe=gu(Ce.width,Ce.height,_.format,_.type);for(let xe of _.layerUpdates){let Ze=Ce.data.subarray(xe*Fe/Ce.data.BYTES_PER_ELEMENT,(xe+1)*Fe/Ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,xe,Ce.width,Ce.height,1,Re,Ze)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,Ce.width,Ce.height,fe.depth,Re,Ce.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ue,Ne,Ce.width,Ce.height,fe.depth,0,Ce.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else tt?O&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,Ce.width,Ce.height,fe.depth,Re,Ke,Ce.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ue,Ne,Ce.width,Ce.height,fe.depth,0,Re,Ke,Ce.data)}else{tt&&lt&&t.texStorage2D(i.TEXTURE_2D,we,Ne,je[0].width,je[0].height);for(let ue=0,Ie=je.length;ue<Ie;ue++)Ce=je[ue],_.format!==Dn?Re!==null?tt?O&&t.compressedTexSubImage2D(i.TEXTURE_2D,ue,0,0,Ce.width,Ce.height,Re,Ce.data):t.compressedTexImage2D(i.TEXTURE_2D,ue,Ne,Ce.width,Ce.height,0,Ce.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):tt?O&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,Ce.width,Ce.height,Re,Ke,Ce.data):t.texImage2D(i.TEXTURE_2D,ue,Ne,Ce.width,Ce.height,0,Re,Ke,Ce.data)}else if(_.isDataArrayTexture)if(tt){if(lt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,Ne,fe.width,fe.height,fe.depth),O)if(_.layerUpdates.size>0){let ue=gu(fe.width,fe.height,_.format,_.type);for(let Ie of _.layerUpdates){let Fe=fe.data.subarray(Ie*ue/fe.data.BYTES_PER_ELEMENT,(Ie+1)*ue/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ie,fe.width,fe.height,1,Re,Ke,Fe)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,Re,Ke,fe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ne,fe.width,fe.height,fe.depth,0,Re,Ke,fe.data);else if(_.isData3DTexture)tt?(lt&&t.texStorage3D(i.TEXTURE_3D,we,Ne,fe.width,fe.height,fe.depth),O&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,Re,Ke,fe.data)):t.texImage3D(i.TEXTURE_3D,0,Ne,fe.width,fe.height,fe.depth,0,Re,Ke,fe.data);else if(_.isFramebufferTexture){if(lt)if(tt)t.texStorage2D(i.TEXTURE_2D,we,Ne,fe.width,fe.height);else{let ue=fe.width,Ie=fe.height;for(let Fe=0;Fe<we;Fe++)t.texImage2D(i.TEXTURE_2D,Fe,Ne,ue,Ie,0,Re,Ke,null),ue>>=1,Ie>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in i){let ue=i.canvas;if(ue.hasAttribute("layoutsubtree")||ue.setAttribute("layoutsubtree","true"),fe.parentNode!==ue){ue.appendChild(fe),d.add(_),ue.onpaint=Ie=>{let Fe=Ie.changedElements;for(let xe of d)Fe.includes(xe.image)&&(xe.needsUpdate=!0)},ue.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,fe);else{let Fe=i.RGBA,xe=i.RGBA,Ze=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Fe,xe,Ze,fe)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(je.length>0){if(tt&&lt){let ue=ne(je[0]);t.texStorage2D(i.TEXTURE_2D,we,Ne,ue.width,ue.height)}for(let ue=0,Ie=je.length;ue<Ie;ue++)Ce=je[ue],tt?O&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,Re,Ke,Ce):t.texImage2D(i.TEXTURE_2D,ue,Ne,Re,Ke,Ce);_.generateMipmaps=!1}else if(tt){if(lt){let ue=ne(fe);t.texStorage2D(i.TEXTURE_2D,we,Ne,ue.width,ue.height)}O&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Re,Ke,fe)}else t.texImage2D(i.TEXTURE_2D,0,Ne,Re,Ke,fe);g(_)&&S(V),Se.__version=be.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function Te(w,_,F){if(_.image.length!==6)return;let V=H(w,_),ie=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+F);let be=n.get(ie);if(ie.version!==be.__version||V===!0){t.activeTexture(i.TEXTURE0+F);let Se=dt.getPrimaries(dt.workingColorSpace),oe=_.colorSpace===Pi?null:dt.getPrimaries(_.colorSpace),fe=_.colorSpace===Pi||Se===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let Re=_.isCompressedTexture||_.image[0].isCompressedTexture,Ke=_.image[0]&&_.image[0].isDataTexture,Ne=[];for(let xe=0;xe<6;xe++)!Re&&!Ke?Ne[xe]=p(_.image[xe],!0,s.maxCubemapSize):Ne[xe]=Ke?_.image[xe].image:_.image[xe],Ne[xe]=K(_,Ne[xe]);let Ce=Ne[0],je=r.convert(_.format,_.colorSpace),tt=r.convert(_.type),lt=v(_.internalFormat,je,tt,_.normalized,_.colorSpace),O=_.isVideoTexture!==!0,we=be.__version===void 0||V===!0,ue=ie.dataReady,Ie=b(_,Ce);te(i.TEXTURE_CUBE_MAP,_);let Fe;if(Re){O&&we&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,lt,Ce.width,Ce.height);for(let xe=0;xe<6;xe++){Fe=Ne[xe].mipmaps;for(let Ze=0;Ze<Fe.length;Ze++){let Ve=Fe[Ze];_.format!==Dn?je!==null?O?ue&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ze,0,0,Ve.width,Ve.height,je,Ve.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ze,lt,Ve.width,Ve.height,0,Ve.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ze,0,0,Ve.width,Ve.height,je,tt,Ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ze,lt,Ve.width,Ve.height,0,je,tt,Ve.data)}}}else{if(Fe=_.mipmaps,O&&we){Fe.length>0&&Ie++;let xe=ne(Ne[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,lt,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(Ke){O?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Ne[xe].width,Ne[xe].height,je,tt,Ne[xe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,lt,Ne[xe].width,Ne[xe].height,0,je,tt,Ne[xe].data);for(let Ze=0;Ze<Fe.length;Ze++){let Gt=Fe[Ze].image[xe].image;O?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ze+1,0,0,Gt.width,Gt.height,je,tt,Gt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ze+1,lt,Gt.width,Gt.height,0,je,tt,Gt.data)}}else{O?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,je,tt,Ne[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,lt,je,tt,Ne[xe]);for(let Ze=0;Ze<Fe.length;Ze++){let Ve=Fe[Ze];O?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ze+1,0,0,je,tt,Ve.image[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ze+1,lt,je,tt,Ve.image[xe])}}}g(_)&&S(i.TEXTURE_CUBE_MAP),be.__version=ie.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function X(w,_,F,V,ie,be){let Se=r.convert(F.format,F.colorSpace),oe=r.convert(F.type),fe=v(F.internalFormat,Se,oe,F.normalized,F.colorSpace),Re=n.get(_),Ke=n.get(F);if(Ke.__renderTarget=_,!Re.__hasExternalTextures){let Ne=Math.max(1,_.width>>be),Ce=Math.max(1,_.height>>be);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?t.texImage3D(ie,be,fe,Ne,Ce,_.depth,0,Se,oe,null):t.texImage2D(ie,be,fe,Ne,Ce,0,Se,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),Ge(_)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,V,ie,Ke.__webglTexture,0,He(_)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,V,ie,Ke.__webglTexture,be),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(w,_,F){if(i.bindRenderbuffer(i.RENDERBUFFER,w),_.depthBuffer){let V=_.depthTexture,ie=V&&V.isDepthTexture?V.type:null,be=C(_.stencilBuffer,ie),Se=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ge(_)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,He(_),be,_.width,_.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,He(_),be,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,be,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,w)}else{let V=_.textures;for(let ie=0;ie<V.length;ie++){let be=V[ie],Se=r.convert(be.format,be.colorSpace),oe=r.convert(be.type),fe=v(be.internalFormat,Se,oe,be.normalized,be.colorSpace);Ge(_)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,He(_),fe,_.width,_.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,He(_),fe,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,fe,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function se(w,_,F){let V=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=n.get(_.depthTexture);if(ie.__renderTarget=_,(!ie.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),V){if(ie.__webglInit===void 0&&(ie.__webglInit=!0,_.depthTexture.addEventListener("dispose",M)),ie.__webglTexture===void 0){ie.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture),te(i.TEXTURE_CUBE_MAP,_.depthTexture);let Re=r.convert(_.depthTexture.format),Ke=r.convert(_.depthTexture.type),Ne;_.depthTexture.format===oi?Ne=i.DEPTH_COMPONENT24:_.depthTexture.format===es&&(Ne=i.DEPTH24_STENCIL8);for(let Ce=0;Ce<6;Ce++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Ne,_.width,_.height,0,Re,Ke,null)}}else le(_.depthTexture,0);let be=ie.__webglTexture,Se=He(_),oe=V?i.TEXTURE_CUBE_MAP_POSITIVE_X+F:i.TEXTURE_2D,fe=_.depthTexture.format===es?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===oi)Ge(_)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,oe,be,0,Se):i.framebufferTexture2D(i.FRAMEBUFFER,fe,oe,be,0);else if(_.depthTexture.format===es)Ge(_)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,oe,be,0,Se):i.framebufferTexture2D(i.FRAMEBUFFER,fe,oe,be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function G(w){let _=n.get(w),F=w.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==w.depthTexture){let V=w.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),V){let ie=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,V.removeEventListener("dispose",ie)};V.addEventListener("dispose",ie),_.__depthDisposeCallback=ie}_.__boundDepthTexture=V}if(w.depthTexture&&!_.__autoAllocateDepthBuffer)if(F)for(let V=0;V<6;V++)se(_.__webglFramebuffer[V],w,V);else{let V=w.texture.mipmaps;V&&V.length>0?se(_.__webglFramebuffer[0],w,0):se(_.__webglFramebuffer,w,0)}else if(F){_.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[V]),_.__webglDepthbuffer[V]===void 0)_.__webglDepthbuffer[V]=i.createRenderbuffer(),ve(_.__webglDepthbuffer[V],w,!1);else{let ie=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=_.__webglDepthbuffer[V];i.bindRenderbuffer(i.RENDERBUFFER,be),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,be)}}else{let V=w.texture.mipmaps;if(V&&V.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),ve(_.__webglDepthbuffer,w,!1);else{let ie=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,be),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,be)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function $(w,_,F){let V=n.get(w);_!==void 0&&X(V.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&G(w)}function j(w){let _=w.texture,F=n.get(w),V=n.get(_);w.addEventListener("dispose",x);let ie=w.textures,be=w.isWebGLCubeRenderTarget===!0,Se=ie.length>1;if(Se||(V.__webglTexture===void 0&&(V.__webglTexture=i.createTexture()),V.__version=_.version,o.memory.textures++),be){F.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(_.mipmaps&&_.mipmaps.length>0){F.__webglFramebuffer[oe]=[];for(let fe=0;fe<_.mipmaps.length;fe++)F.__webglFramebuffer[oe][fe]=i.createFramebuffer()}else F.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){F.__webglFramebuffer=[];for(let oe=0;oe<_.mipmaps.length;oe++)F.__webglFramebuffer[oe]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(Se)for(let oe=0,fe=ie.length;oe<fe;oe++){let Re=n.get(ie[oe]);Re.__webglTexture===void 0&&(Re.__webglTexture=i.createTexture(),o.memory.textures++)}if(w.samples>0&&Ge(w)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let oe=0;oe<ie.length;oe++){let fe=ie[oe];F.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[oe]);let Re=r.convert(fe.format,fe.colorSpace),Ke=r.convert(fe.type),Ne=v(fe.internalFormat,Re,Ke,fe.normalized,fe.colorSpace,w.isXRRenderTarget===!0),Ce=He(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce,Ne,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,F.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),ve(F.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(be){t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture),te(i.TEXTURE_CUBE_MAP,_);for(let oe=0;oe<6;oe++)if(_.mipmaps&&_.mipmaps.length>0)for(let fe=0;fe<_.mipmaps.length;fe++)X(F.__webglFramebuffer[oe][fe],w,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,fe);else X(F.__webglFramebuffer[oe],w,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);g(_)&&S(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){for(let oe=0,fe=ie.length;oe<fe;oe++){let Re=ie[oe],Ke=n.get(Re),Ne=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(Ne=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ne,Ke.__webglTexture),te(Ne,Re),X(F.__webglFramebuffer,w,Re,i.COLOR_ATTACHMENT0+oe,Ne,0),g(Re)&&S(Ne)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(oe=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,V.__webglTexture),te(oe,_),_.mipmaps&&_.mipmaps.length>0)for(let fe=0;fe<_.mipmaps.length;fe++)X(F.__webglFramebuffer[fe],w,_,i.COLOR_ATTACHMENT0,oe,fe);else X(F.__webglFramebuffer,w,_,i.COLOR_ATTACHMENT0,oe,0);g(_)&&S(oe),t.unbindTexture()}w.depthBuffer&&G(w)}function de(w){let _=w.textures;for(let F=0,V=_.length;F<V;F++){let ie=_[F];if(g(ie)){let be=T(w),Se=n.get(ie).__webglTexture;t.bindTexture(be,Se),S(be),t.unbindTexture()}}}let me=[],ye=[];function Oe(w){if(w.samples>0){if(Ge(w)===!1){let _=w.textures,F=w.width,V=w.height,ie=i.COLOR_BUFFER_BIT,be=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=n.get(w),oe=_.length>1;if(oe)for(let Re=0;Re<_.length;Re++)t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer);let fe=w.texture.mipmaps;fe&&fe.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let Re=0;Re<_.length;Re++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Se.__webglColorRenderbuffer[Re]);let Ke=n.get(_[Re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ke,0)}i.blitFramebuffer(0,0,F,V,0,0,F,V,ie,i.NEAREST),a===!0&&(me.length=0,ye.length=0,me.push(i.COLOR_ATTACHMENT0+Re),w.depthBuffer&&w.resolveDepthBuffer===!1&&(me.push(be),ye.push(be),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ye)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,me))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let Re=0;Re<_.length;Re++){t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,Se.__webglColorRenderbuffer[Re]);let Ke=n.get(_[Re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,Ke,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&a){let _=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function He(w){return Math.min(s.maxSamples,w.samples)}function Ge(w){let _=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function E(w){let _=o.render.frame;u.get(w)!==_&&(u.set(w,_),w.update())}function K(w,_){let F=w.colorSpace,V=w.format,ie=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||F!==gn&&F!==Pi&&(dt.getTransfer(F)===Mt?(V!==Dn||ie!==bn)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",F)),_}function ne(w){return typeof HTMLImageElement!="undefined"&&w instanceof HTMLImageElement?(h.width=w.naturalWidth||w.width,h.height=w.naturalHeight||w.height):typeof VideoFrame!="undefined"&&w instanceof VideoFrame?(h.width=w.displayWidth,h.height=w.displayHeight):(h.width=w.width,h.height=w.height),h}this.allocateTextureUnit=J,this.resetTextureUnits=W,this.getTextureUnits=ee,this.setTextureUnits=k,this.setTexture2D=le,this.setTexture2DArray=ge,this.setTexture3D=Me,this.setTextureCube=_e,this.rebindTextures=$,this.setupRenderTarget=j,this.updateRenderTargetMipmap=de,this.updateMultisampleRenderTarget=Oe,this.setupDepthRenderbuffer=G,this.setupFrameBufferTexture=X,this.useMultisampledRTT=Ge,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function tb(i,e){function t(n,s=Pi){let r,o=dt.getTransfer(s);if(n===bn)return i.UNSIGNED_BYTE;if(n===Wl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ru)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ou)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===iu)return i.BYTE;if(n===su)return i.SHORT;if(n===Ir)return i.UNSIGNED_SHORT;if(n===Vl)return i.INT;if(n===$n)return i.UNSIGNED_INT;if(n===Ln)return i.FLOAT;if(n===hn)return i.HALF_FLOAT;if(n===au)return i.ALPHA;if(n===lu)return i.RGB;if(n===Dn)return i.RGBA;if(n===oi)return i.DEPTH_COMPONENT;if(n===es)return i.DEPTH_STENCIL;if(n===ql)return i.RED;if(n===Yl)return i.RED_INTEGER;if(n===ts)return i.RG;if(n===Zl)return i.RG_INTEGER;if(n===Kl)return i.RGBA_INTEGER;if(n===na||n===ia||n===sa||n===ra)if(o===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Jl||n===$l||n===jl||n===Ql)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Jl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$l)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===jl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ql)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ec||n===tc||n===nc||n===ic||n===sc||n===oa||n===rc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ec||n===tc)return o===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===nc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ic)return r.COMPRESSED_R11_EAC;if(n===sc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===oa)return r.COMPRESSED_RG11_EAC;if(n===rc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===oc||n===ac||n===lc||n===cc||n===hc||n===uc||n===dc||n===fc||n===pc||n===mc||n===gc||n===xc||n===yc||n===_c)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===oc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ac)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===lc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===cc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===hc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===uc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===dc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===mc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===gc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_c)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vc||n===Mc||n===bc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===vc)return o===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Mc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===bc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ec||n===Sc||n===aa||n===Tc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ec)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Sc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===aa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Tc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Pr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var nb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ib=`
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

}`,Uu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ao(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Nt({vertexShader:nb,fragmentShader:ib,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new N(new Rs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zu=class extends ai{constructor(e,t){super();let n=this,s=null,r=1,o=null,l="local-floor",a=1,h=null,u=null,d=null,c=null,f=null,m=null,y=typeof XRWebGLBinding!="undefined",p=new Uu,g={},S=t.getContextAttributes(),T=null,v=null,C=[],b=[],M=new pe,x=null,A=new Jt;A.viewport=new bt;let I=new Jt;I.viewport=new bt;let P=[A,I],U=new Fl,W=null,ee=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let ce=C[H];return ce===void 0&&(ce=new mr,C[H]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(H){let ce=C[H];return ce===void 0&&(ce=new mr,C[H]=ce),ce.getGripSpace()},this.getHand=function(H){let ce=C[H];return ce===void 0&&(ce=new mr,C[H]=ce),ce.getHandSpace()};function k(H){let ce=b.indexOf(H.inputSource);if(ce===-1)return;let ae=C[ce];ae!==void 0&&(ae.update(H.inputSource,H.frame,h||o),ae.dispatchEvent({type:H.type,data:H.inputSource}))}function J(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",Z);for(let H=0;H<C.length;H++){let ce=b[H];ce!==null&&(b[H]=null,C[H].disconnect(ce))}W=null,ee=null,p.reset();for(let H in g)delete g[H];e.setRenderTarget(T),f=null,c=null,d=null,s=null,v=null,te.stop(),n.isPresenting=!1,e.setPixelRatio(x),e.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){l=H,n.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(H){h=H},this.getBaseLayer=function(){return c!==null?c:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",J),s.addEventListener("inputsourceschange",Z),S.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(M),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,Ee=null,Te=null;S.depth&&(Te=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=S.stencil?es:oi,Ee=S.stencil?Pr:$n);let X={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:r};d=this.getBinding(),c=d.createProjectionLayer(X),s.updateRenderState({layers:[c]}),e.setPixelRatio(1),e.setSize(c.textureWidth,c.textureHeight,!1),v=new jt(c.textureWidth,c.textureHeight,{format:Dn,type:bn,depthTexture:new Si(c.textureWidth,c.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1})}else{let ae={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ae),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new jt(f.framebufferWidth,f.framebufferHeight,{format:Dn,type:bn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(a),h=null,o=await s.requestReferenceSpace(l),te.setContext(s),te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Z(H){for(let ce=0;ce<H.removed.length;ce++){let ae=H.removed[ce],Ee=b.indexOf(ae);Ee>=0&&(b[Ee]=null,C[Ee].disconnect(ae))}for(let ce=0;ce<H.added.length;ce++){let ae=H.added[ce],Ee=b.indexOf(ae);if(Ee===-1){for(let X=0;X<C.length;X++)if(X>=b.length){b.push(ae),Ee=X;break}else if(b[X]===null){b[X]=ae,Ee=X;break}if(Ee===-1)break}let Te=C[Ee];Te&&Te.connect(ae)}}let le=new L,ge=new L;function Me(H,ce,ae){le.setFromMatrixPosition(ce.matrixWorld),ge.setFromMatrixPosition(ae.matrixWorld);let Ee=le.distanceTo(ge),Te=ce.projectionMatrix.elements,X=ae.projectionMatrix.elements,ve=Te[14]/(Te[10]-1),se=Te[14]/(Te[10]+1),G=(Te[9]+1)/Te[5],$=(Te[9]-1)/Te[5],j=(Te[8]-1)/Te[0],de=(X[8]+1)/X[0],me=ve*j,ye=ve*de,Oe=Ee/(-j+de),He=Oe*-j;if(ce.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(He),H.translateZ(Oe),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),Te[10]===-1)H.projectionMatrix.copy(ce.projectionMatrix),H.projectionMatrixInverse.copy(ce.projectionMatrixInverse);else{let Ge=ve+Oe,E=se+Oe,K=me-He,ne=ye+(Ee-He),w=G*se/E*Ge,_=$*se/E*Ge;H.projectionMatrix.makePerspective(K,ne,w,_,Ge,E),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function _e(H,ce){ce===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(ce.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let ce=H.near,ae=H.far;p.texture!==null&&(p.depthNear>0&&(ce=p.depthNear),p.depthFar>0&&(ae=p.depthFar)),U.near=I.near=A.near=ce,U.far=I.far=A.far=ae,(W!==U.near||ee!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),W=U.near,ee=U.far),U.layers.mask=H.layers.mask|6,A.layers.mask=U.layers.mask&-5,I.layers.mask=U.layers.mask&-3;let Ee=H.parent,Te=U.cameras;_e(U,Ee);for(let X=0;X<Te.length;X++)_e(Te[X],Ee);Te.length===2?Me(U,A,I):U.projectionMatrix.copy(A.projectionMatrix),re(H,U,Ee)};function re(H,ce,ae){ae===null?H.matrix.copy(ce.matrixWorld):(H.matrix.copy(ae.matrixWorld),H.matrix.invert(),H.matrix.multiply(ce.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(ce.projectionMatrix),H.projectionMatrixInverse.copy(ce.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Ms*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(c===null&&f===null))return a},this.setFoveation=function(H){a=H,c!==null&&(c.fixedFoveation=H),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=H)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(U)},this.getCameraTexture=function(H){return g[H]};let D=null;function z(H,ce){if(u=ce.getViewerPose(h||o),m=ce,u!==null){let ae=u.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let Ee=!1;ae.length!==U.cameras.length&&(U.cameras.length=0,Ee=!0);for(let se=0;se<ae.length;se++){let G=ae[se],$=null;if(f!==null)$=f.getViewport(G);else{let de=d.getViewSubImage(c,G);$=de.viewport,se===0&&(e.setRenderTargetTextures(v,de.colorTexture,de.depthStencilTexture),e.setRenderTarget(v))}let j=P[se];j===void 0&&(j=new Jt,j.layers.enable(se),j.viewport=new bt,P[se]=j),j.matrix.fromArray(G.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(G.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set($.x,$.y,$.width,$.height),se===0&&(U.matrix.copy(j.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ee===!0&&U.cameras.push(j)}let Te=s.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let se=d.getDepthInformation(ae[0]);se&&se.isValid&&se.texture&&p.init(se,s.renderState)}if(Te&&Te.includes("camera-access")&&y){e.state.unbindTexture(),d=n.getBinding();for(let se=0;se<ae.length;se++){let G=ae[se].camera;if(G){let $=g[G];$||($=new Ao,g[G]=$);let j=d.getCameraImage(G);$.sourceTexture=j}}}}for(let ae=0;ae<C.length;ae++){let Ee=b[ae],Te=C[ae];Ee!==null&&Te!==void 0&&Te.update(Ee,ce,h||o)}D&&D(H,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),m=null}let te=new cm;te.setAnimationLoop(z),this.setAnimationLoop=function(H){D=H},this.dispose=function(){}}},sb=new ot,mm=new rt;mm.set(-1,0,0,0,1,0,0,0,1);function rb(i,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,fu(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,S,T,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),d(p,g)):g.isMeshPhongMaterial?(r(p,g),u(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),c(p,g),g.isMeshPhysicalMaterial&&f(p,g,v)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),y(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&l(p,g)):g.isPointsMaterial?a(p,g,S,T):g.isSpriteMaterial?h(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===sn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===sn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let S=e.get(g),T=S.envMap,v=S.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(sb.makeRotationFromEuler(v)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(mm),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function l(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function a(p,g,S,T){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*S,p.scale.value=T*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function u(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function d(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function c(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,S){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===sn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function y(p,g){let S=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ob(i,e,t,n){let s={},r={},o=[],l=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function a(v,C){let b=C.program;n.uniformBlockBinding(v,b)}function h(v,C){let b=s[v.id];b===void 0&&(p(v),b=u(v),s[v.id]=b,v.addEventListener("dispose",S));let M=C.program;n.updateUBOMapping(v,M);let x=e.render.frame;r[v.id]!==x&&(c(v),r[v.id]=x)}function u(v){let C=d();v.__bindingPointIndex=C;let b=i.createBuffer(),M=v.__size,x=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,M,x),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,C,b),b}function d(){for(let v=0;v<l;v++)if(o.indexOf(v)===-1)return o.push(v),v;return Qe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function c(v){let C=s[v.id],b=v.uniforms,M=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let x=0,A=b.length;x<A;x++){let I=b[x];if(Array.isArray(I))for(let P=0,U=I.length;P<U;P++)f(I[P],x,P,M);else f(I,x,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(v,C,b,M){if(y(v,C,b,M)===!0){let x=v.__offset,A=v.value;if(Array.isArray(A)){let I=0;for(let P=0;P<A.length;P++){let U=A[P],W=g(U);m(U,v.__data,I),typeof U!="number"&&typeof U!="boolean"&&!U.isMatrix3&&!ArrayBuffer.isView(U)&&(I+=W.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(A,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,x,v.__data)}}function m(v,C,b){typeof v=="number"||typeof v=="boolean"?C[0]=v:v.isMatrix3?(C[0]=v.elements[0],C[1]=v.elements[1],C[2]=v.elements[2],C[3]=0,C[4]=v.elements[3],C[5]=v.elements[4],C[6]=v.elements[5],C[7]=0,C[8]=v.elements[6],C[9]=v.elements[7],C[10]=v.elements[8],C[11]=0):ArrayBuffer.isView(v)?C.set(new v.constructor(v.buffer,v.byteOffset,C.length)):v.toArray(C,b)}function y(v,C,b,M){let x=v.value,A=C+"_"+b;if(M[A]===void 0)return typeof x=="number"||typeof x=="boolean"?M[A]=x:ArrayBuffer.isView(x)?M[A]=x.slice():M[A]=x.clone(),!0;{let I=M[A];if(typeof x=="number"||typeof x=="boolean"){if(I!==x)return M[A]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(I.equals(x)===!1)return I.copy(x),!0}}return!1}function p(v){let C=v.uniforms,b=0,M=16;for(let A=0,I=C.length;A<I;A++){let P=Array.isArray(C[A])?C[A]:[C[A]];for(let U=0,W=P.length;U<W;U++){let ee=P[U],k=Array.isArray(ee.value)?ee.value:[ee.value];for(let J=0,Z=k.length;J<Z;J++){let le=k[J],ge=g(le),Me=b%M,_e=Me%ge.boundary,re=Me+_e;b+=_e,re!==0&&M-re<ge.storage&&(b+=M-re),ee.__data=new Float32Array(ge.storage/Float32Array.BYTES_PER_ELEMENT),ee.__offset=b,b+=ge.storage}}}let x=b%M;return x>0&&(b+=M-x),v.__size=b,v.__cache={},this}function g(v){let C={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(C.boundary=4,C.storage=4):v.isVector2?(C.boundary=8,C.storage=8):v.isVector3||v.isColor?(C.boundary=16,C.storage=12):v.isVector4?(C.boundary=16,C.storage=16):v.isMatrix3?(C.boundary=48,C.storage=48):v.isMatrix4?(C.boundary=64,C.storage=64):v.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(C.boundary=16,C.storage=v.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",v),C}function S(v){let C=v.target;C.removeEventListener("dispose",S);let b=o.indexOf(C.__bindingPointIndex);o.splice(b,1),i.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function T(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:a,update:h,dispose:T}}var ab=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),di=null;function lb(){return di===null&&(di=new Ki(ab,16,16,ts,hn),di.name="DFG_LUT",di.minFilter=Yt,di.magFilter=Yt,di.wrapS=On,di.wrapT=On,di.generateMipmaps=!1,di.needsUpdate=!0),di}var Lc=class{constructor(e={}){let{canvas:t=Ip(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:c=!1,outputBufferType:f=bn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let y=f,p=new Set([Kl,Zl,Yl]),g=new Set([bn,$n,Ir,Pr,Wl,Xl]),S=new Uint32Array(4),T=new Int32Array(4),v=new L,C=null,b=null,M=[],x=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,P=!1,U=null,W=null,ee=null,k=null;this._outputColorSpace=Wt;let J=0,Z=0,le=null,ge=-1,Me=null,_e=new bt,re=new bt,D=null,z=new Pe(0),te=0,H=t.width,ce=t.height,ae=1,Ee=null,Te=null,X=new bt(0,0,H,ce),ve=new bt(0,0,H,ce),se=!1,G=new yr,$=!1,j=!1,de=new ot,me=new L,ye=new bt,Oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},He=!1;function Ge(){return le===null?ae:1}let E=n;function K(R,B){return t.getContext(R,B)}try{let R={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"185"}`),t.addEventListener("webglcontextlost",Gt,!1),t.addEventListener("webglcontextrestored",Pt,!1),t.addEventListener("webglcontextcreationerror",ei,!1),E===null){let B="webgl2";if(E=K(B,R),E===null)throw K(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(R){throw Qe("WebGLRenderer: "+R.message),R}let ne,w,_,F,V,ie,be,Se,oe,fe,Re,Ke,Ne,Ce,je,tt,lt,O,we,ue,Ie,Fe,xe;function Ze(){ne=new mv(E),ne.init(),Ie=new tb(E,ne),w=new av(E,ne,e,Ie),_=new QM(E,ne),w.reversedDepthBuffer&&c&&_.buffers.depth.setReversed(!0),W=E.createFramebuffer(),ee=E.createFramebuffer(),k=E.createFramebuffer(),F=new yv(E),V=new BM,ie=new eb(E,ne,_,V,w,Ie,F),be=new pv(I),Se=new bx(E),Fe=new rv(E,Se),oe=new gv(E,Se,F,Fe),fe=new vv(E,oe,Se,Fe,F),O=new _v(E,w,ie),je=new lv(V),Re=new OM(I,be,ne,w,Fe,je),Ke=new rb(I,V),Ne=new HM,Ce=new YM(ne),lt=new sv(I,be,_,fe,m,a),tt=new jM(I,fe,w),xe=new ob(E,F,w,_),we=new ov(E,ne,F),ue=new xv(E,ne,F),F.programs=Re.programs,I.capabilities=w,I.extensions=ne,I.properties=V,I.renderLists=Ne,I.shadowMap=tt,I.state=_,I.info=F}Ze(),y!==bn&&(A=new bv(y,t.width,t.height,l,s,r));let Ve=new zu(I,E);this.xr=Ve,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){let R=ne.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ne.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(R){R!==void 0&&(ae=R,this.setSize(H,ce,!1))},this.getSize=function(R){return R.set(H,ce)},this.setSize=function(R,B,Q=!0){if(Ve.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}H=R,ce=B,t.width=Math.floor(R*ae),t.height=Math.floor(B*ae),Q===!0&&(t.style.width=R+"px",t.style.height=B+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,R,B)},this.getDrawingBufferSize=function(R){return R.set(H*ae,ce*ae).floor()},this.setDrawingBufferSize=function(R,B,Q){H=R,ce=B,ae=Q,t.width=Math.floor(R*Q),t.height=Math.floor(B*Q),this.setViewport(0,0,R,B)},this.setEffects=function(R){if(y===bn){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let B=0;B<R.length;B++)if(R[B].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(_e)},this.getViewport=function(R){return R.copy(X)},this.setViewport=function(R,B,Q,q){R.isVector4?X.set(R.x,R.y,R.z,R.w):X.set(R,B,Q,q),_.viewport(_e.copy(X).multiplyScalar(ae).round())},this.getScissor=function(R){return R.copy(ve)},this.setScissor=function(R,B,Q,q){R.isVector4?ve.set(R.x,R.y,R.z,R.w):ve.set(R,B,Q,q),_.scissor(re.copy(ve).multiplyScalar(ae).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(R){_.setScissorTest(se=R)},this.setOpaqueSort=function(R){Ee=R},this.setTransparentSort=function(R){Te=R},this.getClearColor=function(R){return R.copy(lt.getClearColor())},this.setClearColor=function(){lt.setClearColor(...arguments)},this.getClearAlpha=function(){return lt.getClearAlpha()},this.setClearAlpha=function(){lt.setClearAlpha(...arguments)},this.clear=function(R=!0,B=!0,Q=!0){let q=0;if(R){let Y=!1;if(le!==null){let ze=le.texture.format;Y=p.has(ze)}if(Y){let ze=le.texture.type,ke=g.has(ze),Ue=lt.getClearColor(),qe=lt.getClearAlpha(),Je=Ue.r,ct=Ue.g,mt=Ue.b;ke?(S[0]=Je,S[1]=ct,S[2]=mt,S[3]=qe,E.clearBufferuiv(E.COLOR,0,S)):(T[0]=Je,T[1]=ct,T[2]=mt,T[3]=qe,E.clearBufferiv(E.COLOR,0,T))}else q|=E.COLOR_BUFFER_BIT}B&&(q|=E.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(q|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&E.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),U=R},this.dispose=function(){t.removeEventListener("webglcontextlost",Gt,!1),t.removeEventListener("webglcontextrestored",Pt,!1),t.removeEventListener("webglcontextcreationerror",ei,!1),lt.dispose(),Ne.dispose(),Ce.dispose(),V.dispose(),be.dispose(),fe.dispose(),Fe.dispose(),xe.dispose(),Re.dispose(),Ve.dispose(),Ve.removeEventListener("sessionstart",jd),Ve.removeEventListener("sessionend",Qd),cs.stop()};function Gt(R){R.preventDefault(),uo("WebGLRenderer: Context Lost."),P=!0}function Pt(){uo("WebGLRenderer: Context Restored."),P=!1;let R=F.autoReset,B=tt.enabled,Q=tt.autoUpdate,q=tt.needsUpdate,Y=tt.type;Ze(),F.autoReset=R,tt.enabled=B,tt.autoUpdate=Q,tt.needsUpdate=q,tt.type=Y}function ei(R){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ti(R){let B=R.target;B.removeEventListener("dispose",ti),k0(B)}function k0(R){H0(R),V.remove(R)}function H0(R){let B=V.get(R).programs;B!==void 0&&(B.forEach(function(Q){Re.releaseProgram(Q)}),R.isShaderMaterial&&Re.releaseShaderCache(R))}this.renderBufferDirect=function(R,B,Q,q,Y,ze){B===null&&(B=Oe);let ke=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Ue=W0(R,B,Q,q,Y);_.setMaterial(q,ke);let qe=Q.index,Je=1;if(q.wireframe===!0){if(qe=oe.getWireframeAttribute(Q),qe===void 0)return;Je=2}let ct=Q.drawRange,mt=Q.attributes.position,$e=ct.start*Je,wt=(ct.start+ct.count)*Je;ze!==null&&($e=Math.max($e,ze.start*Je),wt=Math.min(wt,(ze.start+ze.count)*Je)),qe!==null?($e=Math.max($e,0),wt=Math.min(wt,qe.count)):mt!=null&&($e=Math.max($e,0),wt=Math.min(wt,mt.count));let Xt=wt-$e;if(Xt<0||Xt===1/0)return;Fe.setup(Y,q,Ue,Q,qe);let Vt,Rt=we;if(qe!==null&&(Vt=Se.get(qe),Rt=ue,Rt.setIndex(Vt)),Y.isMesh)q.wireframe===!0?(_.setLineWidth(q.wireframeLinewidth*Ge()),Rt.setMode(E.LINES)):Rt.setMode(E.TRIANGLES);else if(Y.isLine){let an=q.linewidth;an===void 0&&(an=1),_.setLineWidth(an*Ge()),Y.isLineSegments?Rt.setMode(E.LINES):Y.isLineLoop?Rt.setMode(E.LINE_LOOP):Rt.setMode(E.LINE_STRIP)}else Y.isPoints?Rt.setMode(E.POINTS):Y.isSprite&&Rt.setMode(E.TRIANGLES);if(Y.isBatchedMesh)if(ne.get("WEBGL_multi_draw"))Rt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let an=Y._multiDrawStarts,Be=Y._multiDrawCounts,Tn=Y._multiDrawCount,vt=qe?Se.get(qe).bytesPerElement:1,zn=V.get(q).currentProgram.getUniforms();for(let ni=0;ni<Tn;ni++)zn.setValue(E,"_gl_DrawID",ni),Rt.render(an[ni]/vt,Be[ni])}else if(Y.isInstancedMesh)Rt.renderInstances($e,Xt,Y.count);else if(Q.isInstancedBufferGeometry){let an=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Be=Math.min(Q.instanceCount,an);Rt.renderInstances($e,Xt,Be)}else Rt.render($e,Xt)};function $d(R,B,Q){R.transparent===!0&&R.side===kt&&R.forceSinglePass===!1?(R.side=sn,R.needsUpdate=!0,wa(R,B,Q),R.side=Yn,R.needsUpdate=!0,wa(R,B,Q),R.side=kt):wa(R,B,Q)}this.compile=function(R,B,Q=null){Q===null&&(Q=R),b=Ce.get(Q),b.init(B),x.push(b),Q.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(b.pushLight(Y),Y.castShadow&&b.pushShadow(Y))}),R!==Q&&R.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(b.pushLight(Y),Y.castShadow&&b.pushShadow(Y))}),b.setupLights();let q=new Set;return R.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let ze=Y.material;if(ze)if(Array.isArray(ze))for(let ke=0;ke<ze.length;ke++){let Ue=ze[ke];$d(Ue,Q,Y),q.add(Ue)}else $d(ze,Q,Y),q.add(ze)}),b=x.pop(),q},this.compileAsync=function(R,B,Q=null){let q=this.compile(R,B,Q);return new Promise(Y=>{function ze(){if(q.forEach(function(ke){V.get(ke).currentProgram.isReady()&&q.delete(ke)}),q.size===0){Y(R);return}setTimeout(ze,10)}ne.get("KHR_parallel_shader_compile")!==null?ze():setTimeout(ze,10)})};let sh=null;function G0(R){sh&&sh(R)}function jd(){cs.stop()}function Qd(){cs.start()}let cs=new cm;cs.setAnimationLoop(G0),typeof self!="undefined"&&cs.setContext(self),this.setAnimationLoop=function(R){sh=R,Ve.setAnimationLoop(R),R===null?cs.stop():cs.start()},Ve.addEventListener("sessionstart",jd),Ve.addEventListener("sessionend",Qd),this.render=function(R,B){if(B!==void 0&&B.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;U!==null&&U.renderStart(R,B);let Q=Ve.enabled===!0&&Ve.isPresenting===!0,q=A!==null&&(le===null||Q)&&A.begin(I,le);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Ve.enabled===!0&&Ve.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(Ve.cameraAutoUpdate===!0&&Ve.updateCamera(B),B=Ve.getCamera()),R.isScene===!0&&R.onBeforeRender(I,R,B,le),b=Ce.get(R,x.length),b.init(B),b.state.textureUnits=ie.getTextureUnits(),x.push(b),de.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),G.setFromProjectionMatrix(de,qn,B.reversedDepth),j=this.localClippingEnabled,$=je.init(this.clippingPlanes,j),C=Ne.get(R,M.length),C.init(),M.push(C),Ve.enabled===!0&&Ve.isPresenting===!0){let ke=I.xr.getDepthSensingMesh();ke!==null&&rh(ke,B,-1/0,I.sortObjects)}rh(R,B,0,I.sortObjects),C.finish(),I.sortObjects===!0&&C.sort(Ee,Te,B.reversedDepth),He=Ve.enabled===!1||Ve.isPresenting===!1||Ve.hasDepthSensing()===!1,He&&lt.addToRenderList(C,R),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),$===!0&&je.beginShadows();let Y=b.state.shadowsArray;if(tt.render(Y,R,B),$===!0&&je.endShadows(),(q&&A.hasRenderPass())===!1){let ke=C.opaque,Ue=C.transmissive;if(b.setupLights(),B.isArrayCamera){let qe=B.cameras;if(Ue.length>0)for(let Je=0,ct=qe.length;Je<ct;Je++){let mt=qe[Je];tf(ke,Ue,R,mt)}He&&lt.render(R);for(let Je=0,ct=qe.length;Je<ct;Je++){let mt=qe[Je];ef(C,R,mt,mt.viewport)}}else Ue.length>0&&tf(ke,Ue,R,B),He&&lt.render(R),ef(C,R,B)}le!==null&&Z===0&&(ie.updateMultisampleRenderTarget(le),ie.updateRenderTargetMipmap(le)),q&&A.end(I),R.isScene===!0&&R.onAfterRender(I,R,B),Fe.resetDefaultState(),ge=-1,Me=null,x.pop(),x.length>0?(b=x[x.length-1],ie.setTextureUnits(b.state.textureUnits),$===!0&&je.setGlobalState(I.clippingPlanes,b.state.camera)):b=null,M.pop(),M.length>0?C=M[M.length-1]:C=null,U!==null&&U.renderEnd()};function rh(R,B,Q,q){if(R.visible===!1)return;if(R.layers.test(B.layers)){if(R.isGroup)Q=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(B);else if(R.isLightProbeGrid)b.pushLightProbeGrid(R);else if(R.isLight)b.pushLight(R),R.castShadow&&b.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||G.intersectsSprite(R)){q&&ye.setFromMatrixPosition(R.matrixWorld).applyMatrix4(de);let ke=fe.update(R),Ue=R.material;Ue.visible&&C.push(R,ke,Ue,Q,ye.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||G.intersectsObject(R))){let ke=fe.update(R),Ue=R.material;if(q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ye.copy(R.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),ye.copy(ke.boundingSphere.center)),ye.applyMatrix4(R.matrixWorld).applyMatrix4(de)),Array.isArray(Ue)){let qe=ke.groups;for(let Je=0,ct=qe.length;Je<ct;Je++){let mt=qe[Je],$e=Ue[mt.materialIndex];$e&&$e.visible&&C.push(R,ke,$e,Q,ye.z,mt)}}else Ue.visible&&C.push(R,ke,Ue,Q,ye.z,null)}}let ze=R.children;for(let ke=0,Ue=ze.length;ke<Ue;ke++)rh(ze[ke],B,Q,q)}function ef(R,B,Q,q){let{opaque:Y,transmissive:ze,transparent:ke}=R;b.setupLightsView(Q),$===!0&&je.setGlobalState(I.clippingPlanes,Q),q&&_.viewport(_e.copy(q)),Y.length>0&&Ta(Y,B,Q),ze.length>0&&Ta(ze,B,Q),ke.length>0&&Ta(ke,B,Q),_.buffers.depth.setTest(!0),_.buffers.depth.setMask(!0),_.buffers.color.setMask(!0),_.setPolygonOffset(!1)}function tf(R,B,Q,q){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[q.id]===void 0){let $e=ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[q.id]=new jt(1,1,{generateMipmaps:!0,type:$e?hn:bn,minFilter:Jn,samples:Math.max(4,w.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace})}let ze=b.state.transmissionRenderTarget[q.id],ke=q.viewport||_e;ze.setSize(ke.z*I.transmissionResolutionScale,ke.w*I.transmissionResolutionScale);let Ue=I.getRenderTarget(),qe=I.getActiveCubeFace(),Je=I.getActiveMipmapLevel();I.setRenderTarget(ze),I.getClearColor(z),te=I.getClearAlpha(),te<1&&I.setClearColor(16777215,.5),I.clear(),He&&lt.render(Q);let ct=I.toneMapping;I.toneMapping=Kn;let mt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),b.setupLightsView(q),$===!0&&je.setGlobalState(I.clippingPlanes,q),Ta(R,Q,q),ie.updateMultisampleRenderTarget(ze),ie.updateRenderTargetMipmap(ze),ne.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let wt=0,Xt=B.length;wt<Xt;wt++){let Vt=B[wt],{object:Rt,geometry:an,material:Be,group:Tn}=Vt;if(Be.side===kt&&Rt.layers.test(q.layers)){let vt=Be.side;Be.side=sn,Be.needsUpdate=!0,nf(Rt,Q,q,an,Be,Tn),Be.side=vt,Be.needsUpdate=!0,$e=!0}}$e===!0&&(ie.updateMultisampleRenderTarget(ze),ie.updateRenderTargetMipmap(ze))}I.setRenderTarget(Ue,qe,Je),I.setClearColor(z,te),mt!==void 0&&(q.viewport=mt),I.toneMapping=ct}function Ta(R,B,Q){let q=B.isScene===!0?B.overrideMaterial:null;for(let Y=0,ze=R.length;Y<ze;Y++){let ke=R[Y],{object:Ue,geometry:qe,group:Je}=ke,ct=ke.material;ct.allowOverride===!0&&q!==null&&(ct=q),Ue.layers.test(Q.layers)&&nf(Ue,B,Q,qe,ct,Je)}}function nf(R,B,Q,q,Y,ze){R.onBeforeRender(I,B,Q,q,Y,ze),R.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Y.onBeforeRender(I,B,Q,q,R,ze),Y.transparent===!0&&Y.side===kt&&Y.forceSinglePass===!1?(Y.side=sn,Y.needsUpdate=!0,I.renderBufferDirect(Q,B,q,Y,R,ze),Y.side=Yn,Y.needsUpdate=!0,I.renderBufferDirect(Q,B,q,Y,R,ze),Y.side=kt):I.renderBufferDirect(Q,B,q,Y,R,ze),R.onAfterRender(I,B,Q,q,Y,ze)}function wa(R,B,Q){B.isScene!==!0&&(B=Oe);let q=V.get(R),Y=b.state.lights,ze=b.state.shadowsArray,ke=Y.state.version,Ue=Re.getParameters(R,Y.state,ze,B,Q,b.state.lightProbeGridArray),qe=Re.getProgramCacheKey(Ue),Je=q.programs;q.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?B.environment:null,q.fog=B.fog;let ct=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;q.envMap=be.get(R.envMap||q.environment,ct),q.envMapRotation=q.environment!==null&&R.envMap===null?B.environmentRotation:R.envMapRotation,Je===void 0&&(R.addEventListener("dispose",ti),Je=new Map,q.programs=Je);let mt=Je.get(qe);if(mt!==void 0){if(q.currentProgram===mt&&q.lightsStateVersion===ke)return rf(R,Ue),mt}else Ue.uniforms=Re.getUniforms(R),U!==null&&R.isNodeMaterial&&U.build(R,Q,Ue),R.onBeforeCompile(Ue,I),mt=Re.acquireProgram(Ue,qe),Je.set(qe,mt),q.uniforms=Ue.uniforms;let $e=q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&($e.clippingPlanes=je.uniform),rf(R,Ue),q.needsLights=q0(R),q.lightsStateVersion=ke,q.needsLights&&($e.ambientLightColor.value=Y.state.ambient,$e.lightProbe.value=Y.state.probe,$e.directionalLights.value=Y.state.directional,$e.directionalLightShadows.value=Y.state.directionalShadow,$e.spotLights.value=Y.state.spot,$e.spotLightShadows.value=Y.state.spotShadow,$e.rectAreaLights.value=Y.state.rectArea,$e.ltc_1.value=Y.state.rectAreaLTC1,$e.ltc_2.value=Y.state.rectAreaLTC2,$e.pointLights.value=Y.state.point,$e.pointLightShadows.value=Y.state.pointShadow,$e.hemisphereLights.value=Y.state.hemi,$e.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,$e.spotLightMatrix.value=Y.state.spotLightMatrix,$e.spotLightMap.value=Y.state.spotLightMap,$e.pointShadowMatrix.value=Y.state.pointShadowMatrix),q.lightProbeGrid=b.state.lightProbeGridArray.length>0,q.currentProgram=mt,q.uniformsList=null,mt}function sf(R){if(R.uniformsList===null){let B=R.currentProgram.getUniforms();R.uniformsList=Ur.seqWithValue(B.seq,R.uniforms)}return R.uniformsList}function rf(R,B){let Q=V.get(R);Q.outputColorSpace=B.outputColorSpace,Q.batching=B.batching,Q.batchingColor=B.batchingColor,Q.instancing=B.instancing,Q.instancingColor=B.instancingColor,Q.instancingMorph=B.instancingMorph,Q.skinning=B.skinning,Q.morphTargets=B.morphTargets,Q.morphNormals=B.morphNormals,Q.morphColors=B.morphColors,Q.morphTargetsCount=B.morphTargetsCount,Q.numClippingPlanes=B.numClippingPlanes,Q.numIntersection=B.numClipIntersection,Q.vertexAlphas=B.vertexAlphas,Q.vertexTangents=B.vertexTangents,Q.toneMapping=B.toneMapping}function V0(R,B){if(R.length===0)return null;if(R.length===1)return R[0].texture!==null?R[0]:null;v.setFromMatrixPosition(B.matrixWorld);for(let Q=0,q=R.length;Q<q;Q++){let Y=R[Q];if(Y.texture!==null&&Y.boundingBox.containsPoint(v))return Y}return null}function W0(R,B,Q,q,Y){B.isScene!==!0&&(B=Oe),ie.resetTextureUnits();let ze=B.fog,ke=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?B.environment:null,Ue=le===null?I.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:dt.workingColorSpace,qe=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Je=be.get(q.envMap||ke,qe),ct=q.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,mt=!!Q.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),$e=!!Q.morphAttributes.position,wt=!!Q.morphAttributes.normal,Xt=!!Q.morphAttributes.color,Vt=Kn;q.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(Vt=I.toneMapping);let Rt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,an=Rt!==void 0?Rt.length:0,Be=V.get(q),Tn=b.state.lights;if($===!0&&(j===!0||R!==Me)){let Lt=R===Me&&q.id===ge;je.setState(q,R,Lt)}let vt=!1;q.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==Tn.state.version||Be.outputColorSpace!==Ue||Y.isBatchedMesh&&Be.batching===!1||!Y.isBatchedMesh&&Be.batching===!0||Y.isBatchedMesh&&Be.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Be.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Be.instancing===!1||!Y.isInstancedMesh&&Be.instancing===!0||Y.isSkinnedMesh&&Be.skinning===!1||!Y.isSkinnedMesh&&Be.skinning===!0||Y.isInstancedMesh&&Be.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Be.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Be.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Be.instancingMorph===!1&&Y.morphTexture!==null||Be.envMap!==Je||q.fog===!0&&Be.fog!==ze||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==je.numPlanes||Be.numIntersection!==je.numIntersection)||Be.vertexAlphas!==ct||Be.vertexTangents!==mt||Be.morphTargets!==$e||Be.morphNormals!==wt||Be.morphColors!==Xt||Be.toneMapping!==Vt||Be.morphTargetsCount!==an||!!Be.lightProbeGrid!=b.state.lightProbeGridArray.length>0)&&(vt=!0):(vt=!0,Be.__version=q.version);let zn=Be.currentProgram;vt===!0&&(zn=wa(q,B,Y),U&&q.isNodeMaterial&&U.onUpdateProgram(q,zn,Be));let ni=!1,Fi=!1,Vs=!1,Ct=zn.getUniforms(),qt=Be.uniforms;if(_.useProgram(zn.program)&&(ni=!0,Fi=!0,Vs=!0),q.id!==ge&&(ge=q.id,Fi=!0),Be.needsLights){let Lt=V0(b.state.lightProbeGridArray,Y);Be.lightProbeGrid!==Lt&&(Be.lightProbeGrid=Lt,Fi=!0)}if(ni||Me!==R){_.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ct.setValue(E,"projectionMatrix",R.projectionMatrix),Ct.setValue(E,"viewMatrix",R.matrixWorldInverse);let Bi=Ct.map.cameraPosition;Bi!==void 0&&Bi.setValue(E,me.setFromMatrixPosition(R.matrixWorld)),w.logarithmicDepthBuffer&&Ct.setValue(E,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Ct.setValue(E,"isOrthographic",R.isOrthographicCamera===!0),Me!==R&&(Me=R,Fi=!0,Vs=!0)}if(Be.needsLights&&(Tn.state.directionalShadowMap.length>0&&Ct.setValue(E,"directionalShadowMap",Tn.state.directionalShadowMap,ie),Tn.state.spotShadowMap.length>0&&Ct.setValue(E,"spotShadowMap",Tn.state.spotShadowMap,ie),Tn.state.pointShadowMap.length>0&&Ct.setValue(E,"pointShadowMap",Tn.state.pointShadowMap,ie)),Y.isSkinnedMesh){Ct.setOptional(E,Y,"bindMatrix"),Ct.setOptional(E,Y,"bindMatrixInverse");let Lt=Y.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),Ct.setValue(E,"boneTexture",Lt.boneTexture,ie))}Y.isBatchedMesh&&(Ct.setOptional(E,Y,"batchingTexture"),Ct.setValue(E,"batchingTexture",Y._matricesTexture,ie),Ct.setOptional(E,Y,"batchingIdTexture"),Ct.setValue(E,"batchingIdTexture",Y._indirectTexture,ie),Ct.setOptional(E,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Ct.setValue(E,"batchingColorTexture",Y._colorsTexture,ie));let Oi=Q.morphAttributes;if((Oi.position!==void 0||Oi.normal!==void 0||Oi.color!==void 0)&&O.update(Y,Q,zn),(Fi||Be.receiveShadow!==Y.receiveShadow)&&(Be.receiveShadow=Y.receiveShadow,Ct.setValue(E,"receiveShadow",Y.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&B.environment!==null&&(qt.envMapIntensity.value=B.environmentIntensity),qt.dfgLUT!==void 0&&(qt.dfgLUT.value=lb()),Fi){if(Ct.setValue(E,"toneMappingExposure",I.toneMappingExposure),Be.needsLights&&X0(qt,Vs),ze&&q.fog===!0&&Ke.refreshFogUniforms(qt,ze),Ke.refreshMaterialUniforms(qt,q,ae,ce,b.state.transmissionRenderTarget[R.id]),Be.needsLights&&Be.lightProbeGrid){let Lt=Be.lightProbeGrid;qt.probesSH.value=Lt.texture,qt.probesMin.value.copy(Lt.boundingBox.min),qt.probesMax.value.copy(Lt.boundingBox.max),qt.probesResolution.value.copy(Lt.resolution)}Ur.upload(E,sf(Be),qt,ie)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ur.upload(E,sf(Be),qt,ie),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Ct.setValue(E,"center",Y.center),Ct.setValue(E,"modelViewMatrix",Y.modelViewMatrix),Ct.setValue(E,"normalMatrix",Y.normalMatrix),Ct.setValue(E,"modelMatrix",Y.matrixWorld),q.uniformsGroups!==void 0){let Lt=q.uniformsGroups;for(let Bi=0,Ws=Lt.length;Bi<Ws;Bi++){let of=Lt[Bi];xe.update(of,zn),xe.bind(of,zn)}}return zn}function X0(R,B){R.ambientLightColor.needsUpdate=B,R.lightProbe.needsUpdate=B,R.directionalLights.needsUpdate=B,R.directionalLightShadows.needsUpdate=B,R.pointLights.needsUpdate=B,R.pointLightShadows.needsUpdate=B,R.spotLights.needsUpdate=B,R.spotLightShadows.needsUpdate=B,R.rectAreaLights.needsUpdate=B,R.hemisphereLights.needsUpdate=B}function q0(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return le},this.setRenderTargetTextures=function(R,B,Q){let q=V.get(R);q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),V.get(R.texture).__webglTexture=B,V.get(R.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:Q,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,B){let Q=V.get(R);Q.__webglFramebuffer=B,Q.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(R,B=0,Q=0){le=R,J=B,Z=Q;let q=null,Y=!1,ze=!1;if(R){let Ue=V.get(R);if(Ue.__useDefaultFramebuffer!==void 0){_.bindFramebuffer(E.FRAMEBUFFER,Ue.__webglFramebuffer),_e.copy(R.viewport),re.copy(R.scissor),D=R.scissorTest,_.viewport(_e),_.scissor(re),_.setScissorTest(D),ge=-1;return}else if(Ue.__webglFramebuffer===void 0)ie.setupRenderTarget(R);else if(Ue.__hasExternalTextures)ie.rebindTextures(R,V.get(R.texture).__webglTexture,V.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ct=R.depthTexture;if(Ue.__boundDepthTexture!==ct){if(ct!==null&&V.has(ct)&&(R.width!==ct.image.width||R.height!==ct.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ie.setupDepthRenderbuffer(R)}}let qe=R.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(ze=!0);let Je=V.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Je[B])?q=Je[B][Q]:q=Je[B],Y=!0):R.samples>0&&ie.useMultisampledRTT(R)===!1?q=V.get(R).__webglMultisampledFramebuffer:Array.isArray(Je)?q=Je[Q]:q=Je,_e.copy(R.viewport),re.copy(R.scissor),D=R.scissorTest}else _e.copy(X).multiplyScalar(ae).floor(),re.copy(ve).multiplyScalar(ae).floor(),D=se;if(Q!==0&&(q=W),_.bindFramebuffer(E.FRAMEBUFFER,q)&&_.drawBuffers(R,q),_.viewport(_e),_.scissor(re),_.setScissorTest(D),Y){let Ue=V.get(R.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ue.__webglTexture,Q)}else if(ze){let Ue=B;for(let qe=0;qe<R.textures.length;qe++){let Je=V.get(R.textures[qe]);E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0+qe,Je.__webglTexture,Q,Ue)}}else if(R!==null&&Q!==0){let Ue=V.get(R.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Ue.__webglTexture,Q)}ge=-1},this.readRenderTargetPixels=function(R,B,Q,q,Y,ze,ke,Ue=0){if(!(R&&R.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=V.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ke!==void 0&&(qe=qe[ke]),qe){_.bindFramebuffer(E.FRAMEBUFFER,qe);try{let Je=R.textures[Ue],ct=Je.format,mt=Je.type;if(R.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+Ue),!w.textureFormatReadable(ct)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!w.textureTypeReadable(mt)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=R.width-q&&Q>=0&&Q<=R.height-Y&&E.readPixels(B,Q,q,Y,Ie.convert(ct),Ie.convert(mt),ze)}finally{let Je=le!==null?V.get(le).__webglFramebuffer:null;_.bindFramebuffer(E.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(R,B,Q,q,Y,ze,ke,Ue=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qe=V.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ke!==void 0&&(qe=qe[ke]),qe)if(B>=0&&B<=R.width-q&&Q>=0&&Q<=R.height-Y){_.bindFramebuffer(E.FRAMEBUFFER,qe);let Je=R.textures[Ue],ct=Je.format,mt=Je.type;if(R.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+Ue),!w.textureFormatReadable(ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!w.textureTypeReadable(mt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $e=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,$e),E.bufferData(E.PIXEL_PACK_BUFFER,ze.byteLength,E.STREAM_READ),E.readPixels(B,Q,q,Y,Ie.convert(ct),Ie.convert(mt),0);let wt=le!==null?V.get(le).__webglFramebuffer:null;_.bindFramebuffer(E.FRAMEBUFFER,wt);let Xt=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await Lp(E,Xt,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,$e),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,ze),E.deleteBuffer($e),E.deleteSync(Xt),ze}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,B=null,Q=0){let q=Math.pow(2,-Q),Y=Math.floor(R.image.width*q),ze=Math.floor(R.image.height*q),ke=B!==null?B.x:0,Ue=B!==null?B.y:0;ie.setTexture2D(R,0),E.copyTexSubImage2D(E.TEXTURE_2D,Q,0,0,ke,Ue,Y,ze),_.unbindTexture()},this.copyTextureToTexture=function(R,B,Q=null,q=null,Y=0,ze=0){let ke,Ue,qe,Je,ct,mt,$e,wt,Xt,Vt=R.isCompressedTexture?R.mipmaps[ze]:R.image;if(Q!==null)ke=Q.max.x-Q.min.x,Ue=Q.max.y-Q.min.y,qe=Q.isBox3?Q.max.z-Q.min.z:1,Je=Q.min.x,ct=Q.min.y,mt=Q.isBox3?Q.min.z:0;else{let qt=Math.pow(2,-Y);ke=Math.floor(Vt.width*qt),Ue=Math.floor(Vt.height*qt),R.isDataArrayTexture?qe=Vt.depth:R.isData3DTexture?qe=Math.floor(Vt.depth*qt):qe=1,Je=0,ct=0,mt=0}q!==null?($e=q.x,wt=q.y,Xt=q.z):($e=0,wt=0,Xt=0);let Rt=Ie.convert(B.format),an=Ie.convert(B.type),Be;B.isData3DTexture?(ie.setTexture3D(B,0),Be=E.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(ie.setTexture2DArray(B,0),Be=E.TEXTURE_2D_ARRAY):(ie.setTexture2D(B,0),Be=E.TEXTURE_2D),_.activeTexture(E.TEXTURE0),_.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,B.flipY),_.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),_.pixelStorei(E.UNPACK_ALIGNMENT,B.unpackAlignment);let Tn=_.getParameter(E.UNPACK_ROW_LENGTH),vt=_.getParameter(E.UNPACK_IMAGE_HEIGHT),zn=_.getParameter(E.UNPACK_SKIP_PIXELS),ni=_.getParameter(E.UNPACK_SKIP_ROWS),Fi=_.getParameter(E.UNPACK_SKIP_IMAGES);_.pixelStorei(E.UNPACK_ROW_LENGTH,Vt.width),_.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Vt.height),_.pixelStorei(E.UNPACK_SKIP_PIXELS,Je),_.pixelStorei(E.UNPACK_SKIP_ROWS,ct),_.pixelStorei(E.UNPACK_SKIP_IMAGES,mt);let Vs=R.isDataArrayTexture||R.isData3DTexture,Ct=B.isDataArrayTexture||B.isData3DTexture;if(R.isDepthTexture){let qt=V.get(R),Oi=V.get(B),Lt=V.get(qt.__renderTarget),Bi=V.get(Oi.__renderTarget);_.bindFramebuffer(E.READ_FRAMEBUFFER,Lt.__webglFramebuffer),_.bindFramebuffer(E.DRAW_FRAMEBUFFER,Bi.__webglFramebuffer);for(let Ws=0;Ws<qe;Ws++)Vs&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,V.get(R).__webglTexture,Y,mt+Ws),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,V.get(B).__webglTexture,ze,Xt+Ws)),E.blitFramebuffer(Je,ct,ke,Ue,$e,wt,ke,Ue,E.DEPTH_BUFFER_BIT,E.NEAREST);_.bindFramebuffer(E.READ_FRAMEBUFFER,null),_.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(Y!==0||R.isRenderTargetTexture||V.has(R)){let qt=V.get(R),Oi=V.get(B);_.bindFramebuffer(E.READ_FRAMEBUFFER,ee),_.bindFramebuffer(E.DRAW_FRAMEBUFFER,k);for(let Lt=0;Lt<qe;Lt++)Vs?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,qt.__webglTexture,Y,mt+Lt):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,qt.__webglTexture,Y),Ct?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Oi.__webglTexture,ze,Xt+Lt):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Oi.__webglTexture,ze),Y!==0?E.blitFramebuffer(Je,ct,ke,Ue,$e,wt,ke,Ue,E.COLOR_BUFFER_BIT,E.NEAREST):Ct?E.copyTexSubImage3D(Be,ze,$e,wt,Xt+Lt,Je,ct,ke,Ue):E.copyTexSubImage2D(Be,ze,$e,wt,Je,ct,ke,Ue);_.bindFramebuffer(E.READ_FRAMEBUFFER,null),_.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else Ct?R.isDataTexture||R.isData3DTexture?E.texSubImage3D(Be,ze,$e,wt,Xt,ke,Ue,qe,Rt,an,Vt.data):B.isCompressedArrayTexture?E.compressedTexSubImage3D(Be,ze,$e,wt,Xt,ke,Ue,qe,Rt,Vt.data):E.texSubImage3D(Be,ze,$e,wt,Xt,ke,Ue,qe,Rt,an,Vt):R.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,ze,$e,wt,ke,Ue,Rt,an,Vt.data):R.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,ze,$e,wt,Vt.width,Vt.height,Rt,Vt.data):E.texSubImage2D(E.TEXTURE_2D,ze,$e,wt,ke,Ue,Rt,an,Vt);_.pixelStorei(E.UNPACK_ROW_LENGTH,Tn),_.pixelStorei(E.UNPACK_IMAGE_HEIGHT,vt),_.pixelStorei(E.UNPACK_SKIP_PIXELS,zn),_.pixelStorei(E.UNPACK_SKIP_ROWS,ni),_.pixelStorei(E.UNPACK_SKIP_IMAGES,Fi),ze===0&&B.generateMipmaps&&E.generateMipmap(Be),_.unbindTexture()},this.initRenderTarget=function(R){V.get(R).__webglFramebuffer===void 0&&ie.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ie.setTextureCube(R,0):R.isData3DTexture?ie.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ie.setTexture2DArray(R,0):ie.setTexture2D(R,0),_.unbindTexture()},this.resetState=function(){J=0,Z=0,le=null,_.reset(),Fe.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};function Fu(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},l=i[0].morphTargetsRelative,a=new At,h=0;for(let u=0;u<i.length;++u){let d=i[u],c=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),c++}if(c!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(l!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(e){let f;if(t)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;a.addGroup(h,f,u),h+=f}}if(t){let u=0,d=[];for(let c=0;c<i.length;++c){let f=i[c].index;for(let m=0;m<f.count;++m)d.push(f.getX(m)+u);u+=i[c].attributes.position.count}a.setIndex(d)}for(let u in r){let d=xm(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;a.setAttribute(u,d)}for(let u in o){let d=o[u][0].length;if(d!==0){a.morphAttributes=a.morphAttributes||{},a.morphAttributes[u]=[];for(let c=0;c<d;++c){let f=[];for(let y=0;y<o[u].length;++y)f.push(o[u][y][c]);let m=xm(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;a.morphAttributes[u].push(m)}}}return a}function xm(i){let e,t,n,s=-1,r=0;for(let h=0;h<i.length;++h){let u=i[h];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),l=new Ft(o,t,n),a=0;for(let h=0;h<i.length;++h){let u=i[h];if(u.isInterleavedBufferAttribute){let d=a/t;for(let c=0,f=u.count;c<f;c++)for(let m=0;m<t;m++){let y=u.getComponent(c,m);l.setComponent(c+d,m,y)}}else o.set(u.array,a);a+=u.count*t}return s!==void 0&&(l.gpuType=s),l}function Ou(i,e){if(e===cu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Lr||e===la){let t=i.getIndex();if(t===null){let o=[],l=i.getAttribute("position");if(l!==void 0){for(let a=0;a<l.count;a++)o.push(a);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Lr)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function ym(i){let e=new Map,t=new Map,n=i.clone();return _m(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),l=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=l.map(function(a){return t.get(a)}),r.bind(r.skeleton,r.bindMatrix)}),n}function _m(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)_m(i.children[n],e.children[n],t)}var Uc=class extends hi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Xu(t)}),this.register(function(t){return new qu(t)}),this.register(function(t){return new td(t)}),this.register(function(t){return new nd(t)}),this.register(function(t){return new id(t)}),this.register(function(t){return new Zu(t)}),this.register(function(t){return new Ku(t)}),this.register(function(t){return new Ju(t)}),this.register(function(t){return new $u(t)}),this.register(function(t){return new Wu(t)}),this.register(function(t){return new ju(t)}),this.register(function(t){return new Yu(t)}),this.register(function(t){return new ed(t)}),this.register(function(t){return new Qu(t)}),this.register(function(t){return new Gu(t)}),this.register(function(t){return new zc(t,xt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new zc(t,xt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new sd(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let h=Ii.extractUrlBase(e);o=Ii.resolveURL(h,this.path)}else o=Ii.extractUrlBase(e);this.manager.itemStart(e);let l=function(h){s?s(h):console.error(h),r.manager.itemError(e),r.manager.itemEnd(e)},a=new Ar(this.manager);a.setPath(this.path),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(h){try{r.parse(h,o,function(u){t(u),r.manager.itemEnd(e)},l)}catch(u){l(u)}},n,l)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},l={},a=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(a.decode(new Uint8Array(e,0,4))===Sm){try{o[xt.KHR_BINARY_GLTF]=new rd(e)}catch(d){s&&s(d);return}r=JSON.parse(o[xt.KHR_BINARY_GLTF].content)}else r=JSON.parse(a.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let h=new dd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});h.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let d=this.pluginCallbacks[u](h);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),l[d.name]=d,o[d.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let d=r.extensionsUsed[u],c=r.extensionsRequired||[];switch(d){case xt.KHR_MATERIALS_UNLIT:o[d]=new Vu;break;case xt.KHR_DRACO_MESH_COMPRESSION:o[d]=new od(r,this.dracoLoader);break;case xt.KHR_TEXTURE_TRANSFORM:o[d]=new ad;break;case xt.KHR_MESH_QUANTIZATION:o[d]=new ld;break;default:c.indexOf(d)>=0&&l[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}h.setExtensions(o),h.setPlugins(l),h.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function cb(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Zt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var xt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Gu=class{constructor(e){this.parser=e,this.name=xt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,a=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],h,u=new Pe(16777215);a.color!==void 0&&u.setRGB(a.color[0],a.color[1],a.color[2],gn);let d=a.range!==void 0?a.range:0;switch(a.type){case"directional":h=new ji(u),h.target.position.set(0,0,-1),h.add(h.target);break;case"point":h=new Is(u),h.distance=d;break;case"spot":h=new qo(u),h.distance=d,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle!==void 0?a.spot.innerConeAngle:0,a.spot.outerConeAngle=a.spot.outerConeAngle!==void 0?a.spot.outerConeAngle:Math.PI/4,h.angle=a.spot.outerConeAngle,h.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,h.target.position.set(0,0,-1),h.add(h.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+a.type)}return h.position.set(0,0,0),pi(h,a),a.intensity!==void 0&&(h.intensity=a.intensity),h.name=t.createUniqueName(a.name||"light_"+e),s=Promise.resolve(h),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],l=(r.extensions&&r.extensions[this.name]||{}).light;return l===void 0?null:this._loadLight(l).then(function(a){return n._getNodeRef(t.cache,l,a)})}},Vu=class{constructor(){this.name=xt.KHR_MATERIALS_UNLIT}getMaterialType(){return et}extendParams(e,t,n){let s=[];e.color=new Pe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],gn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Wt))}return Promise.all(s)}},Wu=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Xu=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new pe(r,r)}return Promise.all(s)}},qu=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Yu=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Zu=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Pe(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],gn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Wt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Ku=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Ju=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Pe().setRGB(r[0],r[1],r[2],gn),Promise.all(s)}},$u=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_IOR}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},ju=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Pe().setRGB(r[0],r[1],r[2],gn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Wt)),Promise.all(s)}},Qu=class{constructor(e){this.parser=e,this.name=xt.EXT_MATERIALS_BUMP}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},ed=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},td=class{constructor(e){this.parser=e,this.name=xt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},nd=class{constructor(e){this.parser=e,this.name=xt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],l=s.images[o.source],a=n.textureLoader;if(l.uri){let h=n.options.manager.getHandler(l.uri);h!==null&&(a=h)}return n.loadTextureImage(e,o.source,a)}},id=class{constructor(e){this.parser=e,this.name=xt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],l=s.images[o.source],a=n.textureLoader;if(l.uri){let h=n.options.manager.getHandler(l.uri);h!==null&&(a=h)}return n.loadTextureImage(e,o.source,a)}},zc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(l){let a=s.byteOffset||0,h=s.byteLength||0,u=s.count,d=s.byteStride,c=new Uint8Array(l,a,h);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,d,c,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*d);return o.decodeGltfBuffer(new Uint8Array(f),u,d,c,s.mode,s.filter),f})})}else return null}},sd=class{constructor(e){this.name=xt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let h of s.primitives)if(h.mode!==Hn.TRIANGLES&&h.mode!==Hn.TRIANGLE_STRIP&&h.mode!==Hn.TRIANGLE_FAN&&h.mode!==void 0)return null;let o=n.extensions[this.name].attributes,l=[],a={};for(let h in o)l.push(this.parser.getDependency("accessor",o[h]).then(u=>(a[h]=u,a[h])));return l.length<1?null:(l.push(this.parser.createNodeMesh(e)),Promise.all(l).then(h=>{let u=h.pop(),d=u.isGroup?u.children:[u],c=h[0].count,f=[];for(let m of d){let y=new ot,p=new L,g=new Rn,S=new L(1,1,1),T=new bo(m.geometry,m.material,c);for(let v=0;v<c;v++)a.TRANSLATION&&p.fromBufferAttribute(a.TRANSLATION,v),a.ROTATION&&g.fromBufferAttribute(a.ROTATION,v),a.SCALE&&S.fromBufferAttribute(a.SCALE,v),T.setMatrixAt(v,y.compose(p,g,S));for(let v in a)if(v==="_COLOR_0"){let C=a[v];T.instanceColor=new Ji(C.array,C.itemSize,C.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&m.geometry.setAttribute(v,a[v]);Ut.prototype.copy.call(T,m),this.parser.assignFinalMaterial(T),f.push(T)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},Sm="glTF",fa=12,vm={JSON:1313821514,BIN:5130562},rd=class{constructor(e){this.name=xt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,fa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Sm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-fa,r=new DataView(e,fa),o=0;for(;o<s;){let l=r.getUint32(o,!0);o+=4;let a=r.getUint32(o,!0);if(o+=4,a===vm.JSON){let h=new Uint8Array(e,fa+o,l);this.content=n.decode(h)}else if(a===vm.BIN){let h=fa+o;this.body=e.slice(h,h+l)}o+=l}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},od=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=xt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,l={},a={},h={};for(let u in o){let d=hd[u]||u.toLowerCase();l[d]=o[u]}for(let u in e.attributes){let d=hd[u]||u.toLowerCase();if(o[u]!==void 0){let c=n.accessors[e.attributes[u]],f=Fr[c.componentType];h[d]=f.name,a[d]=c.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(d,c){s.decodeDracoFile(u,function(f){for(let m in f.attributes){let y=f.attributes[m],p=a[m];p!==void 0&&(y.normalized=p)}d(f)},l,h,gn,c)})})}},ad=class{constructor(){this.name=xt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},ld=class{constructor(){this.name=xt.KHR_MESH_QUANTIZATION}},Fc=class extends ci{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=l*2,h=l*3,u=s-t,d=(n-t)/u,c=d*d,f=c*d,m=e*h,y=m-h,p=-2*f+3*c,g=f-c,S=1-p,T=g-c+d;for(let v=0;v!==l;v++){let C=o[y+v+l],b=o[y+v+a]*u,M=o[m+v+l],x=o[m+v]*u;r[v]=S*C+T*b+p*M+g*x}return r}},hb=new Rn,cd=class extends Fc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return hb.fromArray(r).normalize().toArray(r),r}},Hn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Fr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Mm={9728:Bt,9729:Yt,9984:Gl,9985:Cr,9986:Ns,9987:Jn},bm={33071:On,33648:hr,10497:Yi},Bu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},hd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},is={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},ub={CUBICSPLINE:void 0,LINEAR:vs,STEP:_s},ku={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function db(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new st({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Yn})),i.DefaultMaterial}function Fs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function pi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function fb(i,e,t){let n=!1,s=!1,r=!1;for(let h=0,u=e.length;h<u;h++){let d=e[h];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(s=!0),d.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],l=[],a=[];for(let h=0,u=e.length;h<u;h++){let d=e[h];if(n){let c=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):i.attributes.position;o.push(c)}if(s){let c=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):i.attributes.normal;l.push(c)}if(r){let c=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):i.attributes.color;a.push(c)}}return Promise.all([Promise.all(o),Promise.all(l),Promise.all(a)]).then(function(h){let u=h[0],d=h[1],c=h[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=d),r&&(i.morphAttributes.color=c),i.morphTargetsRelative=!0,i})}function pb(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function mb(i){let e,t=i.extensions&&i.extensions[xt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Hu(t.attributes):e=i.indices+":"+Hu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Hu(i.targets[n]);return e}function Hu(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function ud(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function gb(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var xb=new ot,dd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new cb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator!="undefined"&&typeof navigator.userAgent!="undefined"){let l=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(l)===!0;let a=l.match(/Version\/(\d+)/);s=n&&a?parseInt(a[1],10):-1,r=l.indexOf("Firefox")>-1,o=r?l.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap=="undefined"||n&&s<17||r&&o<98?this.textureLoader=new Go(this.options.manager):this.textureLoader=new Yo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ar(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let l={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Fs(r,l,s),pi(l,s),Promise.all(n._invokeAll(function(a){return a.afterRoot&&a.afterRoot(l)})).then(function(){for(let a of l.scenes)a.updateMatrixWorld();e(l)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let l=0,a=o.length;l<a;l++)e[o[l]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,l)=>{let a=this.associations.get(o);a!=null&&this.associations.set(l,a);for(let[h,u]of o.children.entries())r(u,l.children[h])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[xt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Ii.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Bu[s.type],l=Fr[s.componentType],a=s.normalized===!0,h=new l(s.count*o);return Promise.resolve(new Ft(h,o,a))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let l=o[0],a=Bu[s.type],h=Fr[s.componentType],u=h.BYTES_PER_ELEMENT,d=u*a,c=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,y,p;if(f&&f!==d){let g=Math.floor(c/f),S="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,T=t.cache.get(S);T||(y=new h(l,g*f,s.count*f/u),T=new bs(y,f/u),t.cache.add(S,T)),p=new Zi(T,a,c%f/u,m)}else l===null?y=new h(s.count*a):y=new h(l,c,s.count*a),p=new Ft(y,a,m);if(s.sparse!==void 0){let g=Bu.SCALAR,S=Fr[s.sparse.indices.componentType],T=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,C=new S(o[1],T,s.sparse.count*g),b=new h(o[2],v,s.sparse.count*a);l!==null&&(p=new Ft(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let M=0,x=C.length;M<x;M++){let A=C[M];if(p.setX(A,b[M*a]),a>=2&&p.setY(A,b[M*a+1]),a>=3&&p.setZ(A,b[M*a+2]),a>=4&&p.setW(A,b[M*a+3]),a>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=m}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],l=this.textureLoader;if(o.uri){let a=n.manager.getHandler(o.uri);a!==null&&(l=a)}return this.loadTextureImage(e,r,l)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],l=r.images[t],a=(l.uri||l.bufferView)+":"+o.sampler;if(this.textureCache[a])return this.textureCache[a];let h=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||l.name||"",u.name===""&&typeof l.uri=="string"&&l.uri.startsWith("data:image/")===!1&&(u.name=l.uri);let c=(r.samplers||{})[o.sampler]||{};return u.magFilter=Mm[c.magFilter]||Yt,u.minFilter=Mm[c.minFilter]||Jn,u.wrapS=bm[c.wrapS]||Yi,u.wrapT=bm[c.wrapT]||Yi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Bt&&u.minFilter!==Yt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[a]=h,h}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let o=s.images[e],l=self.URL||self.webkitURL,a=o.uri||"",h=!1;if(o.bufferView!==void 0)a=n.getDependency("bufferView",o.bufferView).then(function(d){h=!0;let c=new Blob([d],{type:o.mimeType});return a=l.createObjectURL(c),a});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(a).then(function(d){return new Promise(function(c,f){let m=c;t.isImageBitmapLoader===!0&&(m=function(y){let p=new $t(y);p.needsUpdate=!0,c(p)}),t.load(Ii.resolveURL(d,r.path),m,void 0,f)})}).then(function(d){return h===!0&&l.revokeObjectURL(a),pi(d,o),d.userData.mimeType=o.mimeType||gb(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",a),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[xt.KHR_TEXTURE_TRANSFORM]){let l=n.extensions!==void 0?n.extensions[xt.KHR_TEXTURE_TRANSFORM]:void 0;if(l){let a=r.associations.get(o);o=r.extensions[xt.KHR_TEXTURE_TRANSFORM].extendTexture(o,l),r.associations.set(o,a)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let l="PointsMaterial:"+n.uuid,a=this.cache.get(l);a||(a=new vr,rn.prototype.copy.call(a,n),a.color.copy(n.color),a.map=n.map,a.sizeAttenuation=!1,this.cache.add(l,a)),n=a}else if(e.isLine){let l="LineBasicMaterial:"+n.uuid,a=this.cache.get(l);a||(a=new _r,rn.prototype.copy.call(a,n),a.color.copy(n.color),a.map=n.map,this.cache.add(l,a)),n=a}if(s||r||o){let l="ClonedMaterial:"+n.uuid+":";s&&(l+="derivative-tangents:"),r&&(l+="vertex-colors:"),o&&(l+="flat-shading:");let a=this.cache.get(l);a||(a=n.clone(),r&&(a.vertexColors=!0),o&&(a.flatShading=!0),s&&(a.normalScale&&(a.normalScale.y*=-1),a.clearcoatNormalScale&&(a.clearcoatNormalScale.y*=-1)),this.cache.add(l,a),this.associations.set(a,this.associations.get(n))),n=a}e.material=n}getMaterialType(){return st}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,l={},a=r.extensions||{},h=[];if(a[xt.KHR_MATERIALS_UNLIT]){let d=s[xt.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),h.push(d.extendParams(l,r,t))}else{let d=r.pbrMetallicRoughness||{};if(l.color=new Pe(1,1,1),l.opacity=1,Array.isArray(d.baseColorFactor)){let c=d.baseColorFactor;l.color.setRGB(c[0],c[1],c[2],gn),l.opacity=c[3]}d.baseColorTexture!==void 0&&h.push(t.assignTexture(l,"map",d.baseColorTexture,Wt)),l.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,l.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(h.push(t.assignTexture(l,"metalnessMap",d.metallicRoughnessTexture)),h.push(t.assignTexture(l,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(c){return c.getMaterialType&&c.getMaterialType(e)}),h.push(Promise.all(this._invokeAll(function(c){return c.extendMaterialParams&&c.extendMaterialParams(e,l)})))}r.doubleSided===!0&&(l.side=kt);let u=r.alphaMode||ku.OPAQUE;if(u===ku.BLEND?(l.transparent=!0,l.depthWrite=!1):(l.transparent=!1,u===ku.MASK&&(l.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==et&&(h.push(t.assignTexture(l,"normalMap",r.normalTexture)),l.normalScale=new pe(1,1),r.normalTexture.scale!==void 0)){let d=r.normalTexture.scale;l.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&o!==et&&(h.push(t.assignTexture(l,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(l.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==et){let d=r.emissiveFactor;l.emissive=new Pe().setRGB(d[0],d[1],d[2],gn)}return r.emissiveTexture!==void 0&&o!==et&&h.push(t.assignTexture(l,"emissiveMap",r.emissiveTexture,Wt)),Promise.all(h).then(function(){let d=new o(l);return r.name&&(d.name=r.name),pi(d,r),t.associations.set(d,{materials:e}),r.extensions&&Fs(s,d,r),d})}createUniqueName(e){let t=It.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(l){return n[xt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(l,t).then(function(a){return Em(a,l,t)})}let o=[];for(let l=0,a=e.length;l<a;l++){let h=e[l],u=mb(h),d=s[u];if(d)o.push(d.promise);else{let c;h.extensions&&h.extensions[xt.KHR_DRACO_MESH_COMPRESSION]?c=r(h):c=Em(new At,h,t),s[u]={primitive:h,promise:c},o.push(c)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,l=[];for(let a=0,h=o.length;a<h;a++){let u=o[a].material===void 0?db(this.cache):this.getDependency("material",o[a].material);l.push(u)}return l.push(t.loadGeometries(o)),Promise.all(l).then(function(a){let h=a.slice(0,a.length-1),u=a[a.length-1],d=[];for(let f=0,m=u.length;f<m;f++){let y=u[f],p=o[f],g,S=h[f];if(p.mode===Hn.TRIANGLES||p.mode===Hn.TRIANGLE_STRIP||p.mode===Hn.TRIANGLE_FAN||p.mode===void 0)g=r.isSkinnedMesh===!0?new vo(y,S):new N(y,S),g.isSkinnedMesh===!0&&g.normalizeSkinWeights(),p.mode===Hn.TRIANGLE_STRIP?g.geometry=Ou(g.geometry,la):p.mode===Hn.TRIANGLE_FAN&&(g.geometry=Ou(g.geometry,Lr));else if(p.mode===Hn.LINES)g=new Eo(y,S);else if(p.mode===Hn.LINE_STRIP)g=new Ss(y,S);else if(p.mode===Hn.LINE_LOOP)g=new So(y,S);else if(p.mode===Hn.POINTS)g=new To(y,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(g.geometry.morphAttributes).length>0&&pb(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),pi(g,r),p.extensions&&Fs(s,g,p),t.assignFinalMaterial(g),d.push(g)}for(let f=0,m=d.length;f<m;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return r.extensions&&Fs(s,d[0],r),d[0];let c=new De;r.extensions&&Fs(s,c,r),t.associations.set(c,{meshes:e});for(let f=0,m=d.length;f<m;f++)c.add(d[f]);return c})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Jt(ca.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new ui(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),pi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,l=[],a=[];for(let h=0,u=o.length;h<u;h++){let d=o[h];if(d){l.push(d);let c=new ot;r!==null&&c.fromArray(r.array,h*16),a.push(c)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[h])}return new Mo(l,a)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],l=[],a=[],h=[],u=[];for(let d=0,c=s.channels.length;d<c;d++){let f=s.channels[d],m=s.samplers[f.sampler],y=f.target,p=y.node,g=s.parameters!==void 0?s.parameters[m.input]:m.input,S=s.parameters!==void 0?s.parameters[m.output]:m.output;y.node!==void 0&&(o.push(this.getDependency("node",p)),l.push(this.getDependency("accessor",g)),a.push(this.getDependency("accessor",S)),h.push(m),u.push(y))}return Promise.all([Promise.all(o),Promise.all(l),Promise.all(a),Promise.all(h),Promise.all(u)]).then(function(d){let c=d[0],f=d[1],m=d[2],y=d[3],p=d[4],g=[];for(let T=0,v=c.length;T<v;T++){let C=c[T],b=f[T],M=m[T],x=y[T],A=p[T];if(C===void 0)continue;C.updateMatrix&&C.updateMatrix();let I=n._createAnimationTracks(C,b,M,x,A);if(I)for(let P=0;P<I.length;P++)g.push(I[P])}let S=new Ho(r,void 0,g);return pi(S,s),S})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(l){if(l.isMesh)for(let a=0,h=s.weights.length;a<h;a++)l.morphTargetInfluences[a]=s.weights[a]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],l=s.children||[];for(let h=0,u=l.length;h<u;h++)o.push(n.getDependency("node",l[h]));let a=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),a]).then(function(h){let u=h[0],d=h[1],c=h[2];c!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(c,xb)});for(let f=0,m=d.length;f<m;f++)u.add(d[f]);if(u.userData.pivot!==void 0&&d.length>0){let f=u.userData.pivot,m=d[0];u.pivot=new L().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],m.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",l=[],a=s._invokeOne(function(h){return h.createNodeMesh&&h.createNodeMesh(e)});return a&&l.push(a),r.camera!==void 0&&l.push(s.getDependency("camera",r.camera).then(function(h){return s._getNodeRef(s.cameraCache,r.camera,h)})),s._invokeAll(function(h){return h.createNodeAttachment&&h.createNodeAttachment(e)}).forEach(function(h){l.push(h)}),this.nodeCache[e]=Promise.all(l).then(function(h){let u;if(r.isBone===!0?u=new xr:h.length>1?u=new De:h.length===1?u=h[0]:u=new Ut,u!==h[0])for(let d=0,c=h.length;d<c;d++)u.add(h[d]);if(r.name&&(u.userData.name=r.name,u.name=o),pi(u,r),r.extensions&&Fs(n,u,r),r.matrix!==void 0){let d=new ot;d.fromArray(r.matrix),u.applyMatrix4(d)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let d=s.associations.get(u);s.associations.set(u,{...d})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new De;n.name&&(r.name=s.createUniqueName(n.name)),pi(r,n),n.extensions&&Fs(t,r,n);let o=n.nodes||[],l=[];for(let a=0,h=o.length;a<h;a++)l.push(s.getDependency("node",o[a]));return Promise.all(l).then(function(a){for(let u=0,d=a.length;u<d;u++){let c=a[u];c.parent!==null?r.add(ym(c)):r.add(c)}let h=u=>{let d=new Map;for(let[c,f]of s.associations)(c instanceof rn||c instanceof $t)&&d.set(c,f);return u.traverse(c=>{let f=s.associations.get(c);f!=null&&d.set(c,f)}),d};return s.associations=h(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],l=e.name?e.name:e.uuid,a=[];function h(f){f.morphTargetInfluences&&a.push(f.name?f.name:f.uuid)}is[r.path]===is.weights?(h(e),e.isGroup&&e.children.forEach(h)):a.push(l);let u;switch(is[r.path]){case is.weights:u=Ai;break;case is.rotation:u=Ri;break;case is.translation:case is.scale:u=$i;break;default:n.itemSize===1?u=Ai:u=$i;break}let d=s.interpolation!==void 0?ub[s.interpolation]:vs,c=this._getArrayFromAccessor(n);for(let f=0,m=a.length;f<m;f++){let y=new u(a[f]+"."+is[r.path],t.array,c,d);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),o.push(y)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=ud(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Ri?cd:Fc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function yb(i,e,t){let n=e.attributes,s=new Cn;if(n.POSITION!==void 0){let l=t.json.accessors[n.POSITION],a=l.min,h=l.max;if(a!==void 0&&h!==void 0){if(s.set(new L(a[0],a[1],a[2]),new L(h[0],h[1],h[2])),l.normalized){let u=ud(Fr[l.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let l=new L,a=new L;for(let h=0,u=r.length;h<u;h++){let d=r[h];if(d.POSITION!==void 0){let c=t.json.accessors[d.POSITION],f=c.min,m=c.max;if(f!==void 0&&m!==void 0){if(a.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),a.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),a.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),c.normalized){let y=ud(Fr[c.componentType]);a.multiplyScalar(y)}l.max(a)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(l)}i.boundingBox=s;let o=new yn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Em(i,e,t){let n=e.attributes,s=[];function r(o,l){return t.getDependency("accessor",o).then(function(a){i.setAttribute(l,a)})}for(let o in n){let l=hd[o]||o.toLowerCase();l in i.attributes||s.push(r(n[o],l))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(l){i.setIndex(l)});s.push(o)}return dt.workingColorSpace!==gn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${dt.workingColorSpace}" not supported.`),pi(i,e),yb(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?fb(i,e.targets,t):i})}var on=(i,e,t)=>Math.max(e,Math.min(t,i)),Tm=i=>typeof i=="number"&&Number.isFinite(i)?on(i,-1,1):0,Oc={coastal:{id:"coastal",name:"Coastal Diorama",speedMul:1,gravMul:1,springMul:1},neon:{id:"neon",name:"Split-Synth Neon",speedMul:1.15,gravMul:.9,springMul:1.05},crafted:{id:"crafted",name:"Crafted Storybook",speedMul:1.04,gravMul:.96,springMul:1.14}};function Li(i={}){let e=Tm(i.x),t=Tm(i.z),n=Math.hypot(e,t);return n>1&&(e/=n,t/=n),{x:e,z:t,jump:i.jump===!0,power:i.power===!0,alt:i.alt===!0,dash:i.dash===!0}}var wm={1:{title:"Ch. 1 \xB7 Awakening at the Pier",intro:"The Starlight Beacon shattered! Let's test our powers \u2014 I'll aim my Sun-Beam at that golden crystal!",speaker:"lumen",voiceId:"ch1_intro"},2:{title:"Ch. 2 \xB7 The Crystal Spiral",intro:"Tempest-9 froze the spiral stairs! Plant Light-Prisms in those glowing wall sockets, Lumen!",speaker:"tide",voiceId:"ch2_intro"},3:{title:"Ch. 3 \xB7 The Storm Crown (Tempest-9)",intro:"THE SKY BELONGS TO THE STORM! You tiny sparks will never relight this tower!",speaker:"boss",voiceId:"ch3_intro"}};function Am(i){return i===1?{spawn:[{x:-11.5,y:.6,z:-1.3},{x:-11.5,y:.6,z:1.3}],checkpoint:{x:-11.5,y:.6,z:0},platforms:[{id:"start",x:-10,y:-.5,z:0,w:6.4,h:1,d:7.4,kind:"wood"},{id:"bridge0",x:-3.8,y:-.21,z:0,w:6.2,h:.42,d:4.4,kind:"light",active:!1},{id:"mid",x:5.2,y:-.5,z:0,w:12.2,h:1,d:7.6,kind:"wood"},{id:"towerShelf",x:10.8,y:3.6,z:-1.4,w:5.8,h:.7,d:4.4,kind:"stone"},{id:"ramp1",x:14,y:-.21,z:0,w:5.8,h:.42,d:4.4,kind:"light",active:!1},{id:"gateDeck",x:23,y:-.5,z:0,w:12.5,h:1,d:7.6,kind:"wood"},{id:"float1",x:30.8,y:-.21,z:0,w:1.8,h:.42,d:3,kind:"float",active:!1},{id:"float2",x:33.4,y:-.21,z:0,w:1.8,h:.42,d:3,kind:"float",active:!1},{id:"float3",x:36,y:-.21,z:0,w:1.8,h:.42,d:3,kind:"float",active:!1},{id:"float4",x:38.6,y:-.21,z:0,w:1.8,h:.42,d:3,kind:"float",active:!1},{id:"float5",x:41.2,y:-.21,z:0,w:1.8,h:.42,d:3,kind:"float",active:!1},{id:"farPier",x:45.25,y:-.5,z:0,w:4,h:1,d:7.6,kind:"wood"},{id:"laneDeck",x:56,y:-.5,z:0,w:17.5,h:1,d:7.6,kind:"wood"},{id:"exitDeck",x:69.4,y:-.5,z:0,w:9.3,h:1,d:7.6,kind:"wood"},{id:"run1",x:80.025,y:-.5,z:0,w:11.95,h:1,d:2.6,kind:"stone"},{id:"bump1",x:94,y:-.21,z:0,w:6,h:.42,d:2.6,kind:"bump",active:!1,timer:0,gap:[86,102]},{id:"run2",x:108.5,y:-.5,z:0,w:13,h:1,d:2.6,kind:"stone"},{id:"bump2",x:123,y:-.21,z:0,w:6,h:.42,d:2.6,kind:"bump",active:!1,timer:0,gap:[115,131]},{id:"run3",x:137.5,y:-.5,z:0,w:13,h:1,d:2.6,kind:"stone"}],pool:{x:36.25,z:0,w:14,d:7.6,y:-.6},liftTimer:0,liftTime:4.5,pumps:[{id:"pumpA",x:28.3,y:0,z:2.8},{id:"pumpB",x:44.2,y:0,z:2.8}],walls:[{id:"seaGate",x:27.7,y:0,z:0,w:.6,h:8,d:7.6,kind:"gate",open:!1},{id:"divider",x:56,y:0,z:0,w:17.5,h:8,d:.4,kind:"rail"},{id:"sunEntry",x:47.6,y:0,z:-2,w:.4,h:8,d:3.6,kind:"sunGate",only:"stitch"},{id:"tideEntry",x:47.6,y:0,z:2,w:.4,h:8,d:3.6,kind:"tideGate",only:"patch"},{id:"ice1",x:50,y:0,z:-2,w:.6,h:8,d:3.6,kind:"ice",breakBy:"patch",open:!1},{id:"dark1",x:54,y:0,z:2,w:.6,h:8,d:3.6,kind:"dark",breakBy:"stitch",open:!1},{id:"ice2",x:58,y:0,z:-2,w:.6,h:8,d:3.6,kind:"ice",breakBy:"patch",open:!1},{id:"dark2",x:62,y:0,z:2,w:.6,h:8,d:3.6,kind:"dark",breakBy:"stitch",open:!1},{id:"chaseGate",x:74.3,y:0,z:0,w:.5,h:8,d:7.6,kind:"gate",open:!1},{id:"cages",x:78,y:0,z:0,w:1.2,h:6,d:2.6,kind:"cages",open:!1},{id:"rock1",x:83,y:0,z:0,w:1.1,h:6,d:2.6,kind:"rock",breakBy:"stitch",open:!1},{id:"rock2",x:107,y:0,z:0,w:1.1,h:6,d:2.6,kind:"rock",breakBy:"stitch",open:!1},{id:"rock3",x:112,y:0,z:0,w:1.1,h:6,d:2.6,kind:"rock",breakBy:"stitch",open:!1},{id:"rock4",x:135,y:0,z:0,w:1.1,h:6,d:2.6,kind:"rock",breakBy:"stitch",open:!1}],goalNeeds:["ice1","dark1","ice2","dark2"],goalOpens:"chaseGate",cages:[{id:"turtle",x:78,z:-.6,by:"stitch"},{id:"gull",x:78,z:.6,by:"patch"}],noCheckpoint:[[29,44],[47,65],[73,150]],views:[{id:"side",x0:74.6,lane0:74.05,dir:0}],chase:{trigger:75.6,startWave:68,speed:4.6,waveX:68,active:!1,done:!1,caught:0,restarts:[{x:76.5,wave:66},{x:104,wave:93.5},{x:133,wave:122.5}],endX:139},crystals:[{id:"sunTut",x:-7.2,y:1.35,z:-1.4,r:1.2,charged:!1,opens:"bridge0",label:"LUMEN: TAP BEAM"}],plates:[],seesaws:[{id:"s1",x:6.2,y:.25,z:-1.4,w:4.8,tilt:0,cooldown:0}],switches:[{id:"bell1",x:12.2,y:4.2,z:-1.4,r:1.2,triggered:!1,opens:"ramp1",label:"RING TOWER BELL"}],latches:[{id:"gate1",x:20.4,y:1.65,z:0,r:1.3,pinned:!1,locked:!1,phase:0,opens:"seaGate"}],springs:[{id:"sp1",x:10.2,y:.1,z:2.2,r:1,power:13.4}],crates:[{id:"saltTut",x:1.4,y:.85,z:0,r:1.35,broken:!1,opens:null,label:"TIDE: TAP WAVE"}],gears:[{id:"g1a",x:-3.8,y:-.35,z:-3.4,r:1.85,speed:.85,angle:0},{id:"g1b",x:14,y:-.35,z:-3.4,r:1.95,speed:-.95,angle:.8}],motes:[{id:"m1",x:-5.2,y:1.1,z:0,taken:!1},{id:"m2",x:-2.4,y:1.1,z:0,taken:!1},{id:"m3",x:8.8,y:3.8,z:-1.4,taken:!1},{id:"m4",x:14,y:1.3,z:0,taken:!1}],enemies:[{id:"crab1",x:3.6,y:0,z:2.2,minX:2.3,maxX:5,vx:1.65,facing:0,state:"patrol",timer:0,shield:"lumen"},{id:"crab1b",x:23.2,y:0,z:2.2,minX:21.8,maxX:24.8,vx:-1.8,facing:Math.PI,state:"patrol",timer:0,shield:"tide"}],pegSockets:[],pegWall:null,goal:{x:141,y:.2,z:0,r:1.8,unlocked:!1},boss:null}:i===2?{spawn:[{x:-8,y:.6,z:-1.2},{x:-8,y:.6,z:1.2}],checkpoint:{x:-8,y:.6,z:0},platforms:[{id:"start",x:-6.5,y:-.5,z:0,w:6.8,h:1,d:7.2,kind:"wood"},{id:"pegBase",x:1.2,y:-.5,z:0,w:8.8,h:1,d:7.2,kind:"wood"},{id:"jarShelf",x:6.4,y:4.1,z:-1.8,w:6.4,h:.7,d:3.8,kind:"stone"},{id:"springIsle",x:12.2,y:.2,z:0,w:6,h:.8,d:6.4,kind:"metal"},{id:"bridge2",x:18.2,y:.39,z:0,w:6.2,h:.42,d:4.2,kind:"light",active:!1},{id:"liftDeck",x:25,y:.1,z:0,w:8,h:1,d:7.2,kind:"wood"},{id:"mirrorDeck",x:35.5,y:.1,z:0,w:13,h:1,d:8.4,kind:"stone"},{id:"darkBase",x:44.2,y:.1,z:0,w:4.4,h:1,d:6,kind:"stone"},{id:"s1",x:48,y:1.4,z:0,w:1.8,h:.4,d:2.4,kind:"dark",dark:!0,lit:!1,active:!1},{id:"s2",x:50.5,y:2.4,z:0,w:1.8,h:.4,d:2.4,kind:"dark",dark:!0,lit:!1,active:!1},{id:"s3",x:53,y:3.4,z:0,w:1.8,h:.4,d:2.4,kind:"dark",dark:!0,lit:!1,active:!1},{id:"s4",x:55.5,y:4.4,z:0,w:1.8,h:.4,d:2.4,kind:"dark",dark:!0,lit:!1,active:!1},{id:"beaconTop",x:61.5,y:5.1,z:0,w:9,h:1,d:6,kind:"stone"},{id:"hallOut",x:68.25,y:5.1,z:0,w:4.5,h:1,d:8,kind:"metal"},{id:"cog1",x:72.42,y:5.3,z:0,w:3.84,h:.6,d:2.4,kind:"cog",active:!1},{id:"cog2",x:76.25,y:5.3,z:0,w:3.84,h:.6,d:2.4,kind:"cog",active:!1},{id:"cog3",x:80.08,y:5.3,z:0,w:3.84,h:.6,d:2.4,kind:"cog",active:!1},{id:"clockBridge",x:76.25,y:5.39,z:0,w:11.5,h:.42,d:3.6,kind:"light",active:!1},{id:"hallIn",x:84,y:5.1,z:0,w:4,h:1,d:8,kind:"metal"},{id:"mazeFloor",x:98,y:5.1,z:0,w:24,h:1,d:14,kind:"metal"}],views:[{id:"tiny",x0:66.5,dir:0,powers:{stitch:"shrink",patch:"windup"}},{id:"top",x0:88,dir:0}],cps:[{x:67.5,y:6.1,z:0},{x:84.5,y:6.1,z:0},{x:89,y:6.1,z:0},{x:96,y:6.1,z:0},{x:104,y:6.1,z:0}],keys:[{id:"key1",x:68.5,y:5.6,z:3},{id:"key2",x:99.5,y:5.6,z:-5.5}],windTimer:0,windTime:5,pads:[{id:"pad1",x:84,y:5.6,z:0,r:1,done:!1,opens:["clockWall","clockBridge"]},{id:"pad2",x:96.5,y:5.6,z:-4.5,r:1,done:!1,opens:["tt1"]},{id:"pad3",x:104.5,y:5.6,z:4,r:1,done:!1,opens:["tt2"]}],walls:[{id:"relayGate",x:29.4,y:.6,z:0,w:.6,h:8,d:8.4,kind:"gate",open:!1},{id:"mirrorExit",x:41.7,y:.6,z:0,w:.6,h:8,d:8.4,kind:"gate",open:!1},{id:"clockWall",x:70.5,y:5.6,z:0,w:.5,h:8,d:8,kind:"clock",open:!1,hole:[-.8,.8]},{id:"wA1",x:94,y:5.6,z:-4.25,w:.5,h:8,d:5.5,kind:"maze",hole:[-5.5,-4.5]},{id:"wA2",x:94,y:5.6,z:4.25,w:.5,h:8,d:5.5,kind:"maze"},{id:"tt1",x:94,y:5.6,z:0,w:.5,h:8,d:3,kind:"turn",open:!1},{id:"wB1",x:102,y:5.6,z:-2.25,w:.5,h:8,d:9.5,kind:"maze",hole:[-5.5,-4.5],jam:!0},{id:"wB2",x:102,y:5.6,z:6.25,w:.5,h:8,d:1.5,kind:"maze"},{id:"tt2",x:102,y:5.6,z:4,w:.5,h:8,d:3,kind:"turn",open:!1}],mirrorRig:{padX:30.6,padZ:0,y:1.6,mirrors:[{id:"mA",x:33,z:0,o:1},{id:"mB",x:33,z:-3,o:1},{id:"mC",x:33,z:3,o:1}],lock:{x:39.5,z:-3,lit:!1,opens:"mirrorExit"},storm:{x:39.5,z:3,tripped:!1,spawns:"stormCrab"}},lanternRadius:4.8,bells:[{id:"bell1",x:50.5,y:3.4,z:-1,rung:!1,lights:["s1","s2"]},{id:"bell2",x:55.5,y:5.4,z:-1,rung:!1,lights:["s3","s4"]}],goalNeeds:["bell2"],crystals:[],plates:[],seesaws:[],switches:[],latches:[{id:"relay2",x:23,y:1.85,z:-1.2,r:1.3,pinned:!1,locked:!1,phase:0,opens:"relayGate"}],springs:[{id:"sp2a",x:4.8,y:.1,z:1.5,r:1.1,power:13.4}],crates:[{id:"fuseJar",x:7.4,y:4.95,z:-1.8,r:1.2,broken:!1,opens:"bridge2",label:"TIDE: SHATTER ICE"}],gears:[{id:"g2a",x:7.5,y:.25,z:1.5,r:1.9,speed:.95,angle:0},{id:"g2b",x:18.2,y:.25,z:-3.2,r:1.85,speed:-1.05,angle:1.1}],motes:[{id:"m2a",x:.6,y:2.6,z:-2.5,taken:!1},{id:"m2b",x:2.7,y:4,z:-2.5,taken:!1},{id:"m2c",x:7.5,y:2.8,z:1.5,taken:!1},{id:"m2d",x:18.2,y:1.6,z:0,taken:!1}],enemies:[{id:"crab2a",x:2.2,y:0,z:1.8,minX:-.8,maxX:3.6,vx:1.75,facing:0,state:"patrol",timer:0,shield:"lumen"},{id:"crab2b",x:12.2,y:.6,z:-1.6,minX:10.4,maxX:14,vx:-1.85,facing:Math.PI,state:"patrol",timer:0,shield:"tide"},{id:"stormCrab",x:37,y:.6,z:1.6,minX:34.6,maxX:40.4,vx:2.1,facing:0,state:"hidden",timer:0,shield:"lumen"}],pegSockets:[{x:.6,y:1.85,z:-2.65},{x:2.7,y:3.25,z:-2.65}],pegWall:{xMin:-2,xMax:5.2,yMin:.8,yMax:4.4,z:-3.2},goal:{x:107.5,y:5.8,z:0,r:1.8,unlocked:!1},boss:null}:{spawn:[{x:-81,y:8.65,z:-1},{x:-82.6,y:8.65,z:1}],checkpoint:{x:-81.8,y:8.65,z:0},platforms:[{id:"cliff",x:-83,y:8.1,z:0,w:10,h:1,d:6,kind:"stone"},{id:"arena",x:0,y:-.5,z:.5,w:22.4,h:1,d:12.8,kind:"stone"}],views:[{id:"chase",x0:-1e3,dir:0,powers:{stitch:"kite",patch:"gust"}},{id:"orbit",x0:-11,dir:0,powers:{stitch:"beam",patch:"wave"}}],clouds:[{id:"cl1",x:-62,y:6,z:0,w:3,h:3,d:3.4,gone:!1},{id:"cl2",x:-45,y:4.5,z:-1.4,w:3,h:3,d:3.4,gone:!1},{id:"cl3",x:-30,y:3.5,z:1.4,w:3,h:3,d:3.4,gone:!1}],gusts:[],glide:{edge:-78,landX:-11.2,fails:0},keys:[{id:"bossKey",x:0,y:0,z:4.6}],windTimer:0,windTime:5,crystals:[],plates:[],seesaws:[],switches:[],latches:[],springs:[{id:"spBossL",x:-4.4,y:.1,z:.6,r:1.1,power:14},{id:"spBossR",x:4.4,y:.1,z:.6,r:1.1,power:14}],crates:[],gears:[{id:"g3L",x:-8.6,y:-.1,z:-2,r:2.1,speed:1.35,angle:0},{id:"g3R",x:8.6,y:-.1,z:-2,r:2.1,speed:-1.35,angle:.5}],motes:[{id:"m3a",x:-4.4,y:3.2,z:.6,taken:!1},{id:"m3b",x:4.4,y:3.2,z:.6,taken:!1}],enemies:[{id:"crab3L",x:-6.2,y:0,z:3.2,minX:-8.2,maxX:-3.2,vx:1.9,facing:0,state:"patrol",timer:0,shield:"lumen"},{id:"crab3R",x:6.2,y:0,z:3.2,minX:3.2,maxX:8.2,vx:-1.9,facing:Math.PI,state:"patrol",timer:0,shield:"tide"}],pegSockets:[],pegWall:null,goal:{x:0,y:.2,z:-3.8,r:2,unlocked:!1},boss:{x:0,y:0,z:-2.6,hp:3,maxHp:3,awake:!1,phasePowers:{3:{stitch:"beam",patch:"wave"},2:{stitch:"shrink",patch:"windup"},1:{stitch:"kite",patch:"gust"}},angle:0,state:"sweep",stateTimer:0,suctionActive:!0,latchX:0,latchY:1.25,latchZ:-.7,coreY:2.35,strikeTimer:3.6,strikeCount:0,big:null,hazards:[]}}}function gd(i=[],e=1,t="coastal"){let n=[1,2,3].includes(Number(e))?Number(e):1,s=Oc[t]?t:"coastal",r=Am(n),o=[0,1].map(a=>{var h,u;return{id:((h=i[a])==null?void 0:h.id)||(a===0?"bot-lumen":"bot-tide"),name:((u=i[a])==null?void 0:u.name)||(a===0?"Lumen":"Tide"),role:a===0?"stitch":"patch",color:a===0?"#F5B841":"#2CC4D6",bot:!i[a],x:r.spawn[a].x,y:r.spawn[a].y,z:r.spawn[a].z,vx:0,vy:0,vz:0,facing:0,grounded:!1,coyote:0,jumpBuf:0,canDoubleJump:!0,powerCd:0,powerAnim:0,dashCd:0,dashTimer:0,dashAnim:0,dashDx:1,dashDz:0,recallHold:0,stun:0,bubble:0,lantern:!1,lanternHold:0,input:Li(),prev:Li(),lastInput:-100,stats:{nails:0,smashes:0,combos:0,falls:0}}}),l=wm[n];return{kind:"coop",variant:s,phase:"playing",view:"diorama",viewAt:0,viewDir:0,friend:null,friendUsed:!1,friendEvent:null,paused:!1,time:0,phaseTime:0,chapter:n,chapterTitle:l.title,story:l.intro,speaker:l.speaker,voiceId:l.voiceId,event:1,call:l.title,synergy:!1,level:r,players:o,nails:[],nextNailId:1,beams:[],waves:[],trails:[],pings:[],sparks:[],fx:{beam:0,wave:0,spring:0,dash:0,mote:0,ko:0}}}function Rm(i,e){Oc[e]&&(i.variant=e,i.event++)}function ht(i,e,t,n="lumen",s=null){i.event++,i.call=e,t&&(i.story=t),i.speaker=n,i.voiceId=s}function _b(i,e){let t=Am(e);i.chapter=e,i.level=t,i.nails=[],i.beams=[],i.waves=[],i.trails=[],i.pings=[],i.sparks=[],i.phase="playing",i.phaseTime=0,i.view="diorama",i.viewAt=Math.round((i.time||0)*100)/100,i.viewDir=0;let n=wm[e];i.chapterTitle=n.title,ht(i,n.title,n.intro,n.speaker,n.voiceId);for(let s=0;s<2;s++){let r=i.players[s];r.x=t.spawn[s].x,r.y=t.spawn[s].y,r.z=t.spawn[s].z,r.vx=r.vy=r.vz=0,r.grounded=!1,r.powerAnim=0,r.dashTimer=0,r.dashAnim=0,r.stun=0,r.bubble=0,r.lantern=!1,r.lanternHold=0,r.botClimb=null,r.tiny=!1,r.kite=!1,r.tow=!1}}function Cm(i,e,t){if(i.paused)return;let n=i.players.find(r=>r.id===e);if(!n||n.bot)return;if((t==null?void 0:t.reset)===!0){n.input=Li(),n.prev=Li(),n.vx=n.vz=0,n.jumpBuf=0,n.lastInput=i.time;return}let s=Li(t);s.jump&&!n.input.jump&&(n.jumpBuf=.14),n.input=s,n.lastInput=i.time}function vb(i){var n,s,r,o;let e=i.level;if(i.phase==="victory")return null;if(i.chapter===1){let l=e.crystals[0];if(l&&!l.charged)return{x:l.x,y:l.y+1,z:l.z,who:"lumen",action:"BEAM",label:"1. LUMEN: TAP BEAM"};let a=e.crates[0];if(a&&!a.broken)return{x:a.x,y:a.y+1.2,z:a.z,who:"tide",action:"WAVE",label:"2. TIDE: TAP WAVE"};if(!e.switches[0].triggered){if(i.players[0].y>3)return{x:e.switches[0].x,y:e.switches[0].y+1.1,z:e.switches[0].z,who:"lumen",action:"TOUCH",label:"LUMEN: RING TOWER BELL"};let g=e.seesaws[0];return Math.abs(i.players[0].x-(g.x+1.4))<2.2?{x:g.x-1.4,y:g.y+1,z:g.z,who:"tide",action:"WAVE",label:"TIDE: TAP WAVE TO LAUNCH!"}:{x:g.x+1.4,y:g.y+1,z:g.z,who:"lumen",action:"STAND",label:"LUMEN: STAND ON SEESAW"}}let h=e.latches[0];if(!h.pinned)return{x:h.x,y:h.y+1.2,z:h.z,who:"lumen",action:"BEAM",label:"LUMEN: BEAM THE LOCK"};if(!h.locked)return{x:h.x,y:h.y+1.2,z:h.z,who:"tide",action:"WAVE",label:"TIDE: WAVE THE LOCK!"};let u=i.players[0],d=i.players[1];if(Math.min(u.x,d.x)<43.3){if(e.liftTimer>0)return{x:45.25,y:1.4,z:0,who:"both",action:"GO",label:"CRATES UP \u2014 CROSS NOW!"};let p=d.x>43.3?e.pumps[1]:e.pumps[0];return{x:p.x,y:1.6,z:p.z,who:"tide",action:"WAVE",label:"TIDE: WAVE THE PUMP WHEN LUMEN IS READY"}}let c=e.walls.find(p=>p.breakBy&&!p.open);if(c)return{x:c.x,y:2.2,z:c.z,who:c.breakBy==="patch"?"tide":"lumen",action:c.breakBy==="patch"?"WAVE":"BEAM",label:c.breakBy==="patch"?"TIDE: SMASH LUMEN'S ICE":"LUMEN: BURN TIDE'S DARK DOOR"};let f=e.walls.find(p=>p.kind==="cages"&&!p.open);if((n=e.chase)!=null&&n.active&&f)return{x:f.x,y:2.4,z:0,who:"both",action:"CHOOSE",label:"FREE ONE: LUMEN BEAM = TURTLE \xB7 TIDE WAVE = GULL"};let m=e.walls.find(p=>p.kind==="rock"&&!p.open&&p.x>Math.min(u.x,d.x)-1),y=e.platforms.find(p=>p.kind==="bump"&&p.gap[1]>Math.min(u.x,d.x));return(s=e.chase)!=null&&s.active&&y&&(!m||y.gap[0]<m.x)&&!y.active?{x:y.x,y:1.2,z:0,who:"tide",action:"WAVE",label:"TIDE: WAVE A WATER BUMP"}:(r=e.chase)!=null&&r.active&&m?{x:m.x,y:2.4,z:0,who:"lumen",action:"BEAM",label:"LUMEN: BEAM THE ROCK"}:{x:e.goal.x,y:e.goal.y+2.2,z:e.goal.z,who:"both",action:"GO",label:(o=e.chase)!=null&&o.active?"RUN!":"BOTH: ENTER PORTAL"}}if(i.chapter===2){let l=e.crates[0];if(l&&!l.broken){let m=i.nails.filter(y=>{var p;return(p=y.targetId)==null?void 0:p.startsWith("peg-")}).length;if(m<2){let y=e.pegSockets[m]||e.pegSockets[0];return{x:y.x,y:y.y+.9,z:y.z,who:"lumen",action:"BEAM",label:`LUMEN: BEAM SOCKET (${m+1}/2)`}}return{x:l.x,y:l.y+1.2,z:l.z,who:"tide",action:"WAVE",label:"TIDE: CLIMB PRISMS & WAVE ICE!"}}let a=e.latches[0];if(!a.pinned)return{x:a.x,y:a.y+1.2,z:a.z,who:"lumen",action:"BEAM",label:"LUMEN: BEAM THE RELAY"};if(!a.locked)return{x:a.x,y:a.y+1.2,z:a.z,who:"tide",action:"WAVE",label:"TIDE: WAVE THE RELAY!"};let h=e.mirrorRig;if(h&&!h.lock.lit)return _d(h).hit==="lock"?{x:h.padX,y:1.8,z:h.padZ,who:"lumen",action:"BEAM",label:"LUMEN: BEAM FROM THE SUN-PAD"}:{x:33,y:2.6,z:0,who:"tide",action:"WAVE",label:"TIDE: TURN MIRRORS TO AIM THE BEAM"};let u=(e.bells||[]).find(m=>!m.rung);if(u)return{x:u.x,y:u.y+.8,z:u.z,who:"both",action:"HOLD",label:"LUMEN: HOLD BEAM FOR LIGHT \xB7 TIDE: CLIMB & RING"};let d=e.pads||[],c=i.players.find(m=>m.role==="stitch"),f=(e.windTimer||0)>0;if(d.length&&Math.max(...i.players.map(m=>m.x))>62){let m=d.find(y=>!y.done);if(m){let y=m.id==="pad2"?null:m.id==="pad1"?e.keys[0]:e.keys[1];if(m.id!=="pad1"||c.x>66)return c.tiny?y&&!f?{x:y.x,y:y.y+1.4,z:y.z,who:"tide",action:"WAVE",label:"TIDE: WIND THE KEY"}:{x:m.x,y:m.y+1.2,z:m.z,who:"lumen",action:"GO",label:"LUMEN: STAND ON THE PAD"}:{x:c.x,y:c.y+2,z:c.z,who:"lumen",action:"BEAM",label:"LUMEN: SHRINK"}}}return{x:e.goal.x,y:e.goal.y+2.2,z:e.goal.z,who:"both",action:"GO",label:d.length?"BOTH: REACH THE CLOCK HEART":"BOTH: REACH THE BEACON"}}let t=e.boss;if(t&&t.state!=="defeated"){if(t.big){let l=i.players[t.big.target];return{x:l.x,y:l.y+2,z:l.z,who:"both",action:"SAVE",label:l.role==="stitch"?"SAVE LUMEN: TIDE BUBBLE OR LUMEN BEAM!":"SAVE TIDE: LUMEN BEAM OR TIDE BUBBLE!"}}return t.state==="jammed"?{x:t.x,y:t.coreY+1.2,z:t.z,who:"tide",action:"WAVE",label:"TIDE: JUMP & WAVE THE CORE!"}:t.state==="hurt"?{x:t.x,y:t.coreY+1.2,z:t.z,who:"both",action:"WAIT",label:"TEMPEST-9 STUNNED \u2014 GET READY!"}:{x:t.latchX,y:t.latchY+1.1,z:t.latchZ,who:"lumen",action:"BEAM",label:"LUMEN: BEAM STORM-SHIELD!"}}return null}var Mb=(i,e,t)=>!i.open&&i.only!==e.role&&!(i.hole&&e.tiny&&e.z>i.hole[0]&&e.z<i.hole[1]&&(!i.jam||((t==null?void 0:t.windTimer)||0)>0));function xd(i,e,t){let n=Math.max(0,Math.abs(e-i.x)-i.w/2),s=Math.max(0,Math.abs(t-i.z)-i.d/2);return Math.hypot(n,s)}function yd(i,e){let t=(i.level.walls||[]).find(n=>n.id===e);return t&&(t.open=!0),t}function pd(i){let e=i.level;if(!e.goalNeeds||e.goal.unlocked)return;let t=n=>{var s,r;return((s=(e.walls||[]).find(o=>o.id===n))==null?void 0:s.open)||((r=(e.bells||[]).find(o=>o.id===n))==null?void 0:r.rung)};e.goalNeeds.every(t)&&(e.goal.unlocked=!0,e.goalOpens&&yd(i,e.goalOpens))}function _d(i){let e=i.padX,t=i.padZ,n=1,s=0,r=[];for(let o=0;o<8;o++){let l=null,a=40;for(let d of i.mirrors){let c=n?(d.x-e)/n:(d.z-t)/s,f=Math.abs(n?d.z-t:d.x-e);c>.05&&f<.4&&c<a&&(l={kind:"mirror",m:d},a=c)}for(let[d,c]of[["lock",i.lock],["storm",i.storm]]){let f=n?(c.x-e)/n:(c.z-t)/s,m=Math.abs(n?c.z-t:c.x-e);f>.05&&m<.6&&f<a&&(l={kind:d},a=f)}let h=e+n*a,u=t+s*a;if(r.push({x0:e,z0:t,x1:h,z1:u}),!l||l.kind!=="mirror")return{segs:r,hit:l?l.kind:null};e=h,t=u,[n,s]=l.m.o===0?[-s,-n]:[s,n]}return{segs:r,hit:null}}function bb(i,e){var u;if(e.powerCd>0)return;let t=(u=i.level.boss)!=null&&u.big?"beam":pa(i.level,e);if(t==="kite")return;if(t==="shrink"){e.powerCd=.4,e.powerAnim=.3,e.tiny=!e.tiny,i.sparks.push({x:e.x,y:e.y+.5,z:e.z,color:"#ffe875",ttl:.5}),e.tiny&&ht(i,"Tiny!","I can fit through there now!","lumen",null);return}e.powerCd=.34,e.powerAnim=.34,e.stats.nails++;let n=i.level,s=e.x+Math.cos(e.facing)*5,r=e.y+.7,o=e.z+Math.sin(e.facing)*5,l=null,a=n.boss;if(a&&a.big&&Math.hypot(a.x-e.x,a.z-e.z)<9){let d=i.players[a.big.target];i.beams.push({x0:e.x,y0:e.y+.72,z0:e.z,x1:a.x,y1:a.coreY,z1:a.z,ttl:.42}),i.sparks.push({x:a.big.x,y:.4,z:a.big.z,color:"#ffe875",ttl:.6}),a.big=null,e.powerCd=2.5,e.stats.combos++,i.fx.beam++,ht(i,"Strike blinded!",d===e?"Not today, Tempest!":"I've got you, Tide! My beam needs a moment now.","lumen",null);return}let h=n.mirrorRig;if(h&&Math.hypot(h.padX-e.x,h.padZ-e.z)<1.8){let{segs:d,hit:c}=_d(h);for(let m of d)i.beams.push({x0:m.x0,y0:h.y,z0:m.z0,x1:m.x1,y1:h.y,z1:m.z1,ttl:.7});let f=d[d.length-1];if(i.sparks.push({x:f.x1,y:h.y,z:f.z1,color:c==="storm"?"#ff466e":"#ffe875",ttl:.6}),i.fx.beam++,c==="lock"&&!h.lock.lit)h.lock.lit=!0,yd(i,h.lock.opens),e.stats.combos++,ht(i,"Mirror lock lit!","The mirrors sent my light right into the lock! Door's open!","lumen",null);else if(c==="storm"&&!h.storm.tripped){h.storm.tripped=!0;let m=(n.enemies||[]).find(y=>y.id===h.storm.spawns);m&&(m.state="patrol"),ht(i,"Storm crystal hit!","Oops, that was the storm crystal! Turn a different mirror, Tide!","lumen",null)}else c||ht(i,"Beam went nowhere","Tide, turn the mirrors so my beam reaches the lock!","lumen",null);return}if(!Im(i,"turtle",e)){for(let d of n.walls||[])if(!d.open&&d.breakBy==="stitch"&&xd(d,e.x,e.z)<3.2){d.open=!0,e.stats.combos++,i.beams.push({x0:e.x,y0:e.y+.72,z0:e.z,x1:d.x,y1:1.2,z1:on(e.z,d.z-d.d/2,d.z+d.d/2),ttl:.42}),i.sparks.push({x:d.x,y:1.2,z:d.z,color:"#ffe875",ttl:.6}),i.fx.beam++,d.kind==="rock"?ht(i,"Rock blasted!","Rock gone! Keep running!","lumen",null):ht(i,"Dark door burned!","Your path's clear, Tide! Now get that ice for me!","lumen",null),pd(i);return}for(let d of n.crystals||[])if(!d.charged&&Math.hypot(d.x-e.x,d.z-e.z)<8){d.charged=!0,s=d.x,r=d.y,o=d.z,l=d.id;let c=n.platforms.find(f=>f.id===d.opens);c&&(c.active=!0),e.stats.combos++,ht(i,"Sun-Bridge lit!","Whoa, my Sun-Beam lit the bridge! Tide, smash that salt wall ahead with your Tidal Bell!","lumen","ch1_bridge");break}if(!l){for(let d of n.latches)if(!d.locked&&Math.hypot(d.x-e.x,d.z-e.z)<8){s=d.x,r=d.y,o=d.z,l=d.id,d.pinned=!0,ht(i,"Solar lock charged!","Solar Lock charged! Tide, ring your Tidal Bell right next to it!","lumen","ch1_lock_charged");break}}if(!l&&n.boss&&n.boss.awake&&n.boss.state==="sweep"){let d=n.boss,c=d.latchX-e.x,f=d.latchZ-e.z,m=Math.abs(Math.atan2(Math.sin(Math.atan2(f,c)-e.facing),Math.cos(Math.atan2(f,c)-e.facing)));Math.hypot(c,f)<5.5&&m<.9&&(s=d.latchX,r=d.latchY,o=d.latchZ,l="boss-latch",d.state="jammed",d.stateTimer=5.5,d.suctionActive=!1,e.stats.combos++,ht(i,"Storm-shield blinded!","Storm-shield blinded! Tide, bounce off a geyser and Wave that glowing pink core!","lumen","ch3_blind"))}if(!l&&n.pegWall){let d=n.pegWall;if(e.x>=d.xMin-2.5&&e.x<=d.xMax+2.5&&Math.abs(e.z-d.z)<7){let c=i.nails.filter(m=>{var y;return(y=m.targetId)==null?void 0:y.startsWith("peg-")}).length%2,f=n.pegSockets[c]||{x:.6+c*2.1,y:1.85+c*1.4,z:-2.65};s=f.x,r=f.y,o=f.z,l="peg-"+c,i.nails=i.nails.filter(m=>m.targetId!==l),ht(i,"Light-Prism ledge placed!","Light-Prism locked in! Hop right across my ledges, Tide!","lumen","ch2_prism")}}if(!l){for(let d of n.enemies||[])if(d.state==="patrol"&&Math.hypot(d.x-e.x,d.z-e.z)<7.2){if(i.variant==="neon"&&d.shield==="tide")continue;s=d.x,r=d.y+.55,o=d.z,l=d.id,d.state="stunned",d.timer=5.5,i.variant==="neon"&&(e.dashCd=0),e.stats.combos++,i.sparks.push({x:d.x,y:d.y+.6,z:d.z,color:"#ffe875",ttl:.55});break}}if(!(l!=null&&l.startsWith("peg-"))){let d=i.nails.filter(c=>{var f;return!((f=c.targetId)!=null&&f.startsWith("peg-"))});d.length>=2&&(i.nails=i.nails.filter(c=>c!==d[0]))}i.nails.push({id:i.nextNailId++,x:s,y:r,z:o,pinned:!0,driven:!1,targetId:l,age:0}),i.beams.push({x0:e.x,y0:e.y+.72,z0:e.z,x1:s,y1:r,z1:o,ttl:.42}),i.sparks.push({x:s,y:r,z:o,color:"#ffe875",ttl:.45}),i.fx.beam++}}function Eb(i,e){var l;if(e.powerCd>0)return;let t=(l=i.level.boss)!=null&&l.big?"wave":pa(i.level,e);if(t==="gust"){e.powerCd=1.3,e.powerAnim=.4;let a=Math.cos(e.facing),h=Math.sin(e.facing),u=i.players.find(c=>c.role==="stitch"),d=e.tow?{x:u.x,y:e.y-.5,z:u.z,r:2,ttl:.6,vx:u.vx,vz:u.vz}:{x:e.x+a*1.4,y:e.y,z:e.z+h*1.4,r:2.4,ttl:1.2,vx:0,vz:0};i.level.gusts.push(d),i.fx.gust=(i.fx.gust||0)+1;for(let c of i.level.clouds||[])!c.gone&&c.x-e.x>-1.5&&c.x-e.x<9&&Math.abs(c.z-e.z)<3.5&&Math.abs(c.y-e.y)<4.5&&(c.gone=!0,e.stats.combos++,i.sparks.push({x:c.x,y:c.y,z:c.z,color:"#9cf6ff",ttl:.7}));return}if(t==="windup"){e.powerCd=.4,e.powerAnim=.36;let a=(i.level.keys||[]).find(h=>Math.hypot(h.x-e.x,h.z-e.z)<2.2);a&&(i.level.windTimer<=0&&(e.stats.combos++,ht(i,"Wound up!","Gears are turning, go!","tide",null)),i.level.windTimer=i.level.windTime||5,i.fx.wave++,i.sparks.push({x:a.x,y:a.y+.8,z:a.z,color:"#5ce8ff",ttl:.6}));return}e.powerCd=.4,e.powerAnim=.36,e.stats.smashes++,i.fx.wave++,i.waves.push({x:e.x,y:e.y+.25,z:e.z,r:.4,maxR:3.4,ttl:.42}),i.sparks.push({x:e.x,y:e.y+.3,z:e.z,color:"#5ce8ff",ttl:.45});let n=i.level,s=i.players[0],r=n.boss;if(r&&r.big){let a=i.players[r.big.target];if(a===e||Math.hypot(a.x-e.x,a.z-e.z)<3.2){a.bubble=2.8,e.powerCd=2.5,e.stats.combos++,i.sparks.push({x:a.x,y:a.y+.8,z:a.z,color:"#5ce8ff",ttl:.7}),ht(i,"Bubble shield!",a===e?"Bubble up! Can't touch me!":"Bubble's on you, Lumen! I'll catch the next core.","tide",null);return}}for(let a of n.pumps||[])Math.hypot(a.x-e.x,a.z-e.z)<2.2&&(n.liftTimer=n.liftTime||4.5,e.stats.combos++,ht(i,"Crates up!","Crates are up! Go go go!","tide",null));if(Im(i,"gull",e))return;for(let a of n.platforms)a.kind==="bump"&&e.x>a.gap[0]-3.5&&e.x<a.gap[1]+.5&&Math.abs(e.z)<2&&(a.timer<=0&&(e.stats.combos++,ht(i,"Water bump!","Hop on, quick!","tide",null)),a.timer=n.bumpTime||3.2,i.sparks.push({x:a.x,y:.4,z:a.z,color:"#9cf6ff",ttl:.6}));if(n.mirrorRig){let a=null,h=2;for(let u of n.mirrorRig.mirrors){let d=Math.hypot(u.x-e.x,u.z-e.z);d<h&&(h=d,a=u)}a&&(a.o=1-a.o,e.stats.combos++,i.sparks.push({x:a.x,y:1.6,z:a.z,color:"#9cf6ff",ttl:.45}))}for(let a of n.walls||[])!a.open&&a.breakBy==="patch"&&xd(a,e.x,e.z)<2.2&&(a.open=!0,e.stats.combos++,i.sparks.push({x:a.x,y:1,z:a.z,color:"#9cf6ff",ttl:.6}),ht(i,"Ice smashed!","Ice is gone, Lumen! Now light up my dark door!","tide",null),pd(i));for(let a of n.bells||[])if(!a.rung&&Math.hypot(a.x-e.x,a.z-e.z)<2.4&&Math.abs(a.y-(e.y+.8))<1.6){a.rung=!0;for(let h of a.lights){let u=n.platforms.find(d=>d.id===h);u&&(u.lit=!0)}e.stats.combos++,i.sparks.push({x:a.x,y:a.y,z:a.z,color:"#ffe875",ttl:.7}),ht(i,"Lantern rest lit!",a.id==="bell1"?"Bell rung! Those steps stay lit now. Come up, Lumen!":"Last bell! The way to the beacon is lit!","tide",null),pd(i)}for(let a of n.seesaws)a.cooldown<=0&&Math.abs(e.x-(a.x-1.4))<2.4&&Math.abs(e.z-a.z)<2.2&&(a.tilt=1,a.cooldown=.75,Math.abs(s.x-(a.x+1.4))<2.6&&Math.abs(s.z-a.z)<2.4?(s.vy=15.4,s.vx=5.6,s.grounded=!1,e.stats.combos++,s.stats.combos++,ht(i,"Geyser launch!","Up you go, Lumen! Ring that Bell-Tower switch!","tide","ch1_launch")):ht(i,"Geyser rung!","Stand on the far end of the seesaw, Lumen, and I'll launch you!","tide","ch1_seesaw_miss"));for(let a of n.latches)if(a.pinned&&!a.locked&&Math.hypot(a.x-e.x,a.z-e.z)<3.8){a.locked=!0,a.opens?yd(i,a.opens):n.goal.unlocked=!0,e.stats.combos++,s.stats.combos++;for(let h of i.nails)h.targetId===a.id&&(h.driven=!0);a.opens==="seaGate"?ht(i,"Sea-Gate open!","Gate's open! The tide pool's next \u2014 I'll work the pump!","tide",null):a.opens==="relayGate"?ht(i,"Relay open!","Relay's lit! Mirrors ahead \u2014 you aim, I'll turn them!","tide",null):ht(i,"Star-Shard recovered!","Gate unlocked! Race you into the portal!","tide","ch1_gate_open")}for(let a of n.crates)if(!a.broken&&Math.hypot(a.x-e.x,a.z-e.z)<3&&Math.abs(a.y-e.y)<2.4){if(a.broken=!0,a.opens){let h=n.platforms.find(u=>u.id===a.opens);h&&(h.active=!0),ht(i,"Storm-Ice shattered!","Storm-Ice shattered! The crystal bridge is back \u2014 onward to the relay!","tide","ch2_ice")}else ht(i,"Salt Crystal shattered!","Haha! My Tidal Bell smashed right through it! Hop onto the seesaw tip, Lumen!","tide","ch1_salt");e.stats.combos++,i.sparks.push({x:a.x,y:a.y,z:a.z,color:"#9cf6ff",ttl:.6})}let o=n.boss;o&&o.state==="jammed"&&Math.hypot(o.x-e.x,o.z-e.z)<3.8&&e.y>.65&&(e.vy=8.8,e.vz=5.2,md(i)),Sb(i,e)}function md(i){let e=i.level,t=e.boss,[n,s]=[i.players.find(r=>r.role==="stitch"),i.players.find(r=>r.role==="patch")];t.hp=Math.max(0,t.hp-1),s.stats.combos++,n.stats.combos++,i.nails=i.nails.filter(r=>r.targetId!=="boss-latch"),i.sparks.push({x:t.x,y:t.coreY,z:t.z,color:"#ff4da6",ttl:.8}),t.hp===1&&(t.coreY=5),t.hp<=0?(t.state="defeated",t.suctionActive=!1,t.hazards=[],e.goal.unlocked=!0,i.phase="victory",i.phaseTime=0,ht(i,"Lighthouse Beacon Restored!","Tempest-9 is calmed! The Starlight Beacon shines across the sea again!","lumen","ch3_victory")):(t.state="hurt",t.stateTimer=1.9,ht(i,`Thunder Core struck! (${t.hp} left)`,t.hp===2?"Splashdown! Two more hits to calm the storm!":"Bullseye! One last wave and the lighthouse is ours!","tide",t.hp===2?"ch3_hit1":"ch3_hit2"))}function Sb(i,e){let t=i.level,n=i.players[0];for(let s of t.enemies||[])s.state!=="ko"&&s.state!=="hidden"&&Math.hypot(s.x-e.x,s.z-e.z)<3.4&&(s.state==="stunned"||i.variant==="neon"&&s.shield==="tide"?(s.state="ko",s.timer=9,e.stats.combos+=2,n.stats.combos++,i.variant==="neon"&&(e.dashCd=0),i.fx.ko++,i.sparks.push({x:s.x,y:s.y+.7,z:s.z,color:"#5ce8ff",ttl:.7})):s.state==="patrol"&&(s.state="stunned",s.timer=4.5))}function Tb(i,e){let t=i.players.find(v=>v!==e),n=i.level,s=t.x+(e.role==="stitch"?-1.4:1.4),r=t.z,o=!1,l=!1,a=null,h=!1;if(i.chapter===1){let v=n.crystals[0],C=n.crates[0];if(v&&!v.charged)e.role==="stitch"?(s=v.x-1.5,r=v.z,Math.hypot(e.x-v.x,e.z-v.z)<6.5&&(l=!0)):(s=-8.5,r=1.4);else if(C&&!C.broken)e.role==="patch"?(s=C.x-1.2,r=C.z,Math.hypot(e.x-C.x,e.z-C.z)<2.6&&(l=!0)):(s=-.5,r=-1.2);else if(n.switches[0].triggered)if(n.latches[0].locked)if(Math.min(e.x,t.x)<43.3)if(n.liftTimer>.6||n.liftTimer>0&&e.x>29.2)r=0,s=Math.abs(e.z)>.7&&(e.x<29.4||e.x>43&&e.x<44.4)?e.x<36?28.9:43.6:(e.x<36,45.4),t.x<29&&e.x>43.3&&(s=45.4);else if(e.role==="stitch")s=e.x>43.3?45.4:28.7,r=0;else{let x=e.x>43.3?n.pumps[1]:n.pumps[0],A=Math.abs(t.x-28.7)<.8&&t.grounded;e.x>43.3&&t.x>43.3?(s=45.4,r=.6):(s=x.x,r=x.z,Math.hypot(e.x-x.x,e.z-x.z)<1.2&&(A||e.x>43.3||t.x>43.3)&&(l=!0)),e.x>43.3&&t.x<43.3&&n.liftTimer<=0&&(s=n.pumps[1].x,r=n.pumps[1].z,Math.hypot(e.x-s,e.z-r)<1.2&&(l=!0))}else if(n.goal.unlocked)n.chase&&!n.chase.done&&Math.min(e.x,t.x)>73?{gx:s,gz:r,wantJump:o,wantPower:l}=Rb(n,e,t):(s=n.goal.x,r=n.goal.z);else{let b=e.role==="stitch"?-1:1,M=n.walls.filter(P=>P.breakBy&&Math.sign(P.z)===b&&!P.open),x=n.walls.filter(P=>P.breakBy&&Math.sign(P.z)===-b&&!P.open),A=M.length?Math.min(...M.map(P=>P.x)):64.5,I=x.find(P=>P.x<A);r=b*.6,I?(s=I.x,Math.abs(e.x-I.x)<1&&Math.abs(e.z-r)<.5&&(l=!0)):s=A-.9,e.x<47&&Math.abs(e.z-r)>.4&&(s=46.4)}else{let b=n.latches[0];s=b.x-1.8,r=b.z,e.role==="stitch"&&!b.pinned&&Math.abs(e.x-b.x)<6&&(l=!0),e.role==="patch"&&b.pinned&&Math.abs(e.x-b.x)<3&&(l=!0)}else{let b=n.seesaws[0];e.role==="stitch"?e.y>3?(s=n.switches[0].x,r=n.switches[0].z):(s=b.x+1.4,r=b.z):(s=b.x-1.4,r=b.z,Math.abs(t.x-(b.x+1.4))<2.4&&Math.abs(e.x-s)<1.5&&(l=!0))}}else if(i.chapter===2){let v=n.crates[0],C=i.nails.filter(b=>{var M;return(M=b.targetId)==null?void 0:M.startsWith("peg-")});if(v&&!v.broken){if(e.role==="stitch")s=1.4,r=-1.4,C.length<2&&Math.abs(e.x-s)<2.4&&(l=!0);else if(C.length>=2){let[b,M]=C[0].y<=C[1].y?C:[C[1],C[0]];if(e.y<1.5)s=b.x,r=b.z,o=e.grounded?Math.hypot(e.x-s,e.z-r)<.5:e.vy<0&&e.y<b.y-.1;else if(e.y<3){s=M.x,r=M.z;let x=e.grounded&&Math.abs(e.y-b.y)<.2;x&&e.botClimb!=="up"&&(e.botClimb="onLo"),!e.grounded&&e.botClimb!=="up"||x&&Math.hypot(e.x-b.x,e.z-b.z)>=.3?(s=b.x,r=b.z):x?(o=!0,e.botClimb="up"):!e.grounded&&e.vy<0&&e.y<M.y-.1?o=!0:e.grounded&&(e.botClimb=null)}else e.y<4?(s=v.x-1.6,r=v.z,o=e.grounded||e.vy<0):(s=v.x-.8,r=v.z,Math.hypot(e.x-v.x,e.z-v.z)<2.2&&(l=!0))}}else if(n.latches[0].locked){if(n.mirrorRig&&!n.mirrorRig.lock.lit){let b=n.mirrorRig,M=_d(b).hit==="lock";if(e.role==="stitch")s=b.padX,r=b.padZ,M&&Math.hypot(e.x-s,e.z-r)<.6&&(l=!0);else{let x=M?null:b.mirrors.slice(0,2).find(A=>A.o!==0);x?(s=x.x-1.2,r=x.z,Math.hypot(e.x-s,e.z-r)<.4&&(l=!0)):(s=b.padX+1,r=1.4)}}else if((n.bells||[]).some(b=>!b.rung)){let b=n.platforms.filter(P=>P.dark),M=n.bells.find(P=>!P.rung),x=P=>P.y+P.h/2,A=b.filter(P=>P.lit),I=A.length?A[A.length-1]:{x:44.2,y:.1,h:1,w:4.4};if(e.role==="stitch"){let P=I.x+I.w/2-.25;if(Math.abs(e.y-x(I))>.3){let U=fd(e,b.filter(W=>W.lit),I);s=U.gx,r=0,o=U.jump}else s=P,r=0,Math.abs(e.x-P)<.35&&e.grounded&&(h=!0)}else{let P=b.find(W=>W.id===M.lights[M.lights.length-1]),U=t.lantern||P.lit;if(Math.abs(e.y-x(P))<.3&&e.grounded)s=M.x,r=P.z,Math.hypot(e.x-M.x,e.z-M.z)<2.2&&(l=!0);else if(!U&&e.y<x(I)+.3)s=I.x+Math.min(.3,I.w/2-.4),r=.8;else{let W=fd(e,b.filter(ee=>ee.active),P);s=W.gx,r=0,o=W.jump}}}else if(s=n.goal.x,r=n.goal.z,n.keys&&e.y>4.8&&e.x>57)({gx:s,gz:r,wantJump:o,wantPower:l}=wb(n,e,t));else if(e.y<5&&e.x>44){let b=n.platforms.filter(A=>A.dark&&A.active),M=n.platforms.find(A=>A.id==="beaconTop"),x=fd(e,b,M);s=x.gx>57?n.goal.x:x.gx,r=0,o=x.jump}}else{let b=n.latches[0];e.x<9&&e.y<2?(s=n.springs[0].x,r=n.springs[0].z):(s=b.x-1.6,r=b.z,e.role==="stitch"&&!b.pinned&&Math.abs(e.x-b.x)<6&&(l=!0),e.role==="patch"&&b.pinned&&Math.abs(e.x-b.x)<3&&(l=!0))}}else if(i.chapter===3&&n.glide&&Math.min(e.x,t.x)<-11)({gx:s,gz:r,wantJump:o,wantPower:l,holdPower:h}=Ab(n,e,t));else if(i.chapter===3&&n.boss&&n.boss.awake&&!n.boss.big&&n.boss.hp<3&&n.boss.state==="sweep"){let v=n.boss,C=n.windTimer||0;if(v.hp===2)if(e.role==="stitch")s=v.x+.4,r=v.z+3.2,!e.tiny&&e.grounded?l=!0:e.tiny&&C>1&&(s=v.x,r=v.z);else{let b=n.keys[0];s=b.x,r=b.z-.6,Math.hypot(e.x-s,e.z-r)<.8&&t.tiny&&Math.hypot(t.x-v.x,t.z-v.z)<4.2&&C<=.3&&(l=!0)}else{let b=v.x,M=v.z+1.5;e.role==="patch"?(s=b,r=M+1.4,a={x:b,z:v.z},Math.hypot(e.x-s,e.z-r)<.5&&!t.grounded&&t.y>.8&&(l=!0)):(s=b,r=M,Math.hypot(e.x-s,e.z-r)<.6&&e.grounded&&t.powerCd<=0&&Math.hypot(t.x-b,t.z-(M+1.4))<.7&&(o=!0),e.grounded||(h=!0,r=v.z+.4))}}else if(i.chapter===3&&n.boss&&n.boss.big){let v=n.boss,C=i.players[v.big.target];e.role==="stitch"?(C===e||t.bubble<=0)&&(s=e.x,r=e.z,Math.hypot(e.x-v.x,e.z-v.z)<8.5&&e.powerCd<=0?l=!0:(s=v.x-4,r=v.z+4)):C!==e?(s=C.x+1,r=C.z,Math.hypot(e.x-C.x,e.z-C.z)<2.6&&(t.bot?t.powerCd>.5:v.big.ttl<1.3)&&(l=!0)):(s=e.x,r=e.z)}else if(i.chapter===3&&n.boss){let v=n.boss;e.role==="stitch"?(s=-3.8,r=2.4,v.state==="sweep"&&(s=v.latchX-2.6,r=v.latchZ+2.6,a={x:v.latchX,z:v.latchZ},Math.hypot(e.x-s,e.z-r)<.6&&(l=!0))):v.state==="jammed"?(s=v.x,r=v.z+1.4,Math.hypot(e.x-v.x,e.z-v.z)<3.2&&(e.y<1?o=!0:l=!0)):(s=4.2,r=2.5)}let u=s-e.x,d=r-e.z,c=Math.hypot(u,d),f=e.grounded?0:.3,m=u-e.vx*f,y=d-e.vz*f,p=Math.hypot(m,y),g=c>.35||!e.grounded?on(m/Math.max(1,p),-1,1):0,S=c>.35||!e.grounded?on(y/Math.max(1,p),-1,1):0;if(a&&c<=.35){let v=Math.atan2(a.z-e.z,a.x-e.x);g=Math.cos(v)*.2,S=Math.sin(v)*.2}let T=o||c>1.2&&Math.abs(u)>.5&&Math.abs(e.vx)<.05&&e.grounded;return{x:g,z:S,jump:T&&!e.prev.jump&&(e.grounded||e.coyote>0||e.canDoubleJump&&e.vy<1.5),power:h||l&&!e.prev.power,alt:!1}}function wb(i,e,t){let n={gx:i.goal.x,gz:0,wantJump:!1,wantPower:!1},s=u=>i.pads.find(d=>d.id===u),r=u=>i.walls.find(d=>d.id===u),o=e.role==="stitch",l=(u,d,c=.4)=>Math.hypot(e.x-u,e.z-d)<c,a=i.windTimer||0,h=()=>{let u=i.platforms.find(d=>d.active!==!1&&Math.abs(e.x-d.x)<d.w/2&&Math.abs(e.z-d.z)<d.d/2&&Math.abs(e.y-(d.y+d.h/2))<.2);return!!u&&e.grounded&&e.x>u.x+u.w/2-.45&&u.id!=="mazeFloor"&&u.id!=="beaconTop"};if(!s("pad1").done)return o?e.x<70?(n.gx=69.7,n.gz=0,l(69.7,0,.6)&&!e.tiny&&(n.wantPower=!0),e.tiny&&a>3.2&&(n.gx=84)):(n.gx=84,n.gz=0,e.x<82.5&&a<=.4&&(n.gx=Math.min(e.x,70.2)),n.wantJump=h()):(n.gx=68.5,n.gz=2.4,l(68.5,2.4,.8)&&t.tiny&&t.x>69.2&&t.x<70.4&&a<=.3&&(n.wantPower=!0)),n;if(e.x<88.5)return n.gx=e.x<70.8&&Math.abs(e.z)>.6?70:90,n.gz=0,n;if(!r("tt1").open){if(o){if(!e.tiny)return n.gx=e.x,n.gz=e.z,n.wantPower=!0,n;e.x<93.4?(n.gx=93.2,n.gz=-5,l(93.2,-5,.35)&&(n.gx=96.5)):(n.gx=96.5,n.gz=-4.5)}else n.gx=92,n.gz=0;return n}return r("tt2").open?e.x<102.8?(n.gx=e.x<101.2&&Math.abs(e.z-4)>.6?100.8:103.6,n.gz=4,n):(n.gx=i.goal.x,n.gz=0,n):(o?e.x<101.4?(n.gx=101.2,n.gz=-5,l(101.2,-5,.35)&&a>.8&&(n.gx=104)):(n.gx=104.5,n.gz=4):(n.gx=99.5,n.gz=-4.6,e.x<95&&(n.gz=0),l(99.5,-4.6,.9)&&Math.hypot(t.x-101.2,t.z+5)<1.2&&t.tiny&&a<=.3&&(n.wantPower=!0)),n)}function Ab(i,e,t){let n={gx:-6,gz:0,wantJump:!1,wantPower:!1,holdPower:!1},s=i.glide,r=e.role==="stitch"?e:t,o=e.role==="stitch"?t:e;if(e.grounded&&e.x<s.edge+.5)return e.role==="stitch"?(n.gx=s.edge+2,n.gz=0,e.x>s.edge-.7&&Math.abs(o.x-e.x)<2.6&&(n.wantJump=!0),e.x>s.edge-1.5&&Math.abs(o.x-e.x)>2.6&&(n.gx=e.x)):(n.gx=s.edge+2,n.gz=0,!r.grounded&&r.x>s.edge-.5&&e.x>s.edge-.8&&(n.wantJump=!0),r.grounded&&e.x>r.x-1.2&&(n.gx=r.x-1.4)),n;if(e.grounded)return n;let a=(i.clouds||[]).find(h=>!h.gone&&h.x-e.x>-1&&h.x-e.x<9&&Math.abs(h.y-e.y)<h.h/2+1.6);if(e.role==="stitch")n.holdPower=!0,n.gz=a?a.z+(a.z<=0?1:-1)*(a.d/2+1.3):0,n.gx=e.x+6;else{let h=(s.landX-r.x)/7.2*1.3+1.2;o.tow&&r.x<s.landX-2&&(r.y<h||a&&Math.abs(a.z-r.z)<a.d/2+.8)&&(n.wantPower=!0),n.gx=r.x-1.3,n.gz=r.z}return n}function Rb(i,e,t){let n=Math.min(e.x,t.x),s=i.walls.find(u=>(u.kind==="rock"||u.kind==="cages")&&!u.open&&u.x>n-1),r=i.platforms.find(u=>u.kind==="bump"&&u.gap[1]>e.x-.3),o={gx:i.goal.x,gz:0,wantJump:!1,wantPower:!1};if(s&&(!r||s.x<r.gap[0]))return o.gx=s.x-(e.role==="stitch"?2.2:1.2),e.role==="stitch"&&Math.abs(e.x-o.gx)<1&&(o.wantPower=!0),o;if(!r)return o;let[l,a]=r.gap,h=r.w/2;return e.x<l?(o.gx=l-(e.role==="stitch"?2.2:3),e.role==="patch"&&r.timer<.6&&e.x>l-3.5&&t.x>l-3&&t.grounded&&(o.wantPower=!0),r.timer>.9&&(o.gx=r.x,e.grounded&&e.x>l-.45&&(o.wantJump=!0))):e.x<r.x+h+.2&&e.y>-.4?(o.gx=a+1.5,e.grounded&&e.x>r.x+h-.7&&(o.wantJump=!0)):(o.gx=a+1.5,!e.grounded&&e.vy<0&&e.y<.2&&(o.wantJump=!0)),o}function fd(i,e,t){let n=l=>l.y+l.h/2,s=[...e,t].filter(l=>n(l)>i.y+.3).sort((l,a)=>n(l)-n(a))[0]||t,r=Math.abs(i.x-s.x)<s.w/2+1.9,o=i.grounded&&r||!i.grounded&&i.vy<0&&i.y<n(s)-.1&&r;return{gx:s.x,jump:o}}function pa(i,e){var s,r;let t=e.role==="stitch"?"beam":"wave";for(let o of i.views||[])o.powers&&e.x>o.x0-.5&&(t=o.powers[e.role]||t);let n=i.boss;return n&&n.awake&&n.state!=="defeated"&&e.x>-12&&(t=((r=(s=n.phasePowers)==null?void 0:s[n.hp])==null?void 0:r[e.role])||t),t}function Cb(i,e){let t=(i.views||[]).find(n=>n.id==="side");return t&&e.x>t.x0-2.6?t:null}function Ib(i){let e=i.level.views||[],t="diorama",n=0;for(let s of e)i.players.every(r=>r.x>s.x0)&&(t=s.id,n=s.dir||0);if(t==="diorama"&&i.view!=="diorama"){let s=e.find(r=>r.id===i.view);s&&i.players.some(r=>r.x>s.x0-1)&&(t=i.view,n=i.viewDir)}t!==i.view&&(i.view=t,i.viewDir=n,i.viewAt=Math.round(i.time*100)/100)}function Pb(i,e){let t=i.level,n=t.glide;for(let s=(t.gusts||[]).length-1;s>=0;s--){let r=t.gusts[s];r.ttl-=e,r.x+=(r.vx||0)*e,r.z+=(r.vz||0)*e,r.ttl<=0&&t.gusts.splice(s,1)}if(n&&i.players.some(s=>s.x<n.landX-.3&&s.y<-3)){if(i.friend==="turtle"&&!i.friendUsed){let s=i.players.find(r=>r.role==="stitch");Pm(i,"catch",s.x,-1,s.z);for(let r of i.players)r.y=Math.max(r.y,-1),r.vy=13,r.stun=0,r.vx=Math.max(r.vx,6);ht(i,"The turtle!","Our turtle caught us! Up we go!","tide",null);return}n.fails++;for(let s of i.players){let r=t.spawn[s.role==="stitch"?0:1];s.x=r.x,s.y=r.y,s.z=r.z,s.vx=s.vy=s.vz=0,s.stun=0,s.stats.falls++}for(let s of t.clouds||[])s.gone=!1;t.gusts.length=0,ht(i,"Into the sea!","Hold on tight, Tide. Again!","lumen",null)}}function Im(i,e,t){let n=i.level,s=(n.walls||[]).find(r=>r.id==="cages");return!s||s.open||i.friend||xd(s,t.x,t.z)>(t.role==="stitch"?3.2:2.6)?!1:(i.friend=e,i.friendUsed=!1,s.open=!0,t.stats.combos++,i.friendEvent={kind:"freed",who:e,x:s.x,y:1,z:e==="turtle"?-.6:.6,at:Math.round(i.time*100)/100},i.sparks.push({x:s.x,y:1,z:0,color:e==="turtle"?"#7be39a":"#ffd86b",ttl:.9}),ht(i,e==="turtle"?"Turtle freed!":"Gull freed!",e==="turtle"?"Go on, little one!":"Fly, gull! Fly!",t.role==="stitch"?"lumen":"tide",null),!0)}function Pm(i,e,t,n,s){i.friendUsed=!0,i.friendEvent={kind:e,who:i.friend,x:t,y:n,z:s,at:Math.round(i.time*100)/100},i.sparks.push({x:t,y:n,z:s,color:i.friend==="turtle"?"#7be39a":"#ffd86b",ttl:.9})}function Lb(i){let e=i.level;for(let t of e.pads||[])if(!t.done&&i.players.some(n=>n.grounded&&Math.hypot(n.x-t.x,n.z-t.z)<t.r&&Math.abs(n.y-t.y)<.6)){t.done=!0;for(let n of t.opens){let s=(e.walls||[]).find(o=>o.id===n);s&&(s.open=!0,s.kind==="turn"&&(s.turned=!0));let r=e.platforms.find(o=>o.id===n);r&&(r.active=!0)}i.sparks.push({x:t.x,y:t.y+.4,z:t.z,color:"#ffe875",ttl:.7}),ht(i,"Click!",t.id==="pad1"?"Door open, come on in!":"That turned it! Your way is open!","lumen",null)}if(i.friend==="gull"&&!i.friendUsed){let t=i.players.find(n=>n.role==="stitch");for(let n of e.walls||[])n.jam&&t.tiny&&Math.abs(t.x-n.x)<1.6&&t.z>n.hole[0]-.6&&t.z<n.hole[1]+.6&&(n.jam=!1,Pm(i,"peck",n.x,n.y+1,(n.hole[0]+n.hole[1])/2),ht(i,"The gull!","Our gull! It pecked the gears loose!","lumen",null))}for(let t of e.cps||[])t.x>e.checkpoint.x&&i.players.some(n=>n.grounded&&n.x>t.x&&Math.abs(n.y-t.y)<1.2)&&(e.checkpoint={...t});for(let t of i.players)t.tiny&&pa(e,t)!=="shrink"&&(t.tiny=!1)}function Db(i,e){let t=i.level,n=t.chase;if(!n||n.done)return;if(!n.active){t.goal.unlocked&&i.players.some(l=>l.x>n.trigger)&&(n.active=!0,n.waveX=n.startWave,ht(i,"Storm wave!","Wave! Run, Tide!","lumen",null));return}if(i.players.every(l=>l.x>n.endX)){n.done=!0,n.active=!1;return}if(n.waveX+=n.speed*e,!i.players.some(l=>l.x<n.waveX+.4||l.y<-3))return;let r=Math.min(...i.players.map(l=>l.x)),o=[...n.restarts].reverse().find(l=>r>l.x-.5)||n.restarts[0];n.waveX=o.wave,n.caught++;for(let l of i.players)l.x=o.x+(l.role==="stitch"?.6:-.6),l.y=.6,l.z=l.role==="stitch"?-.5:.5,l.vx=l.vy=l.vz=0,l.dashTimer=0,l.stats.falls++;for(let l of t.platforms)l.kind==="bump"&&(l.timer=0,l.active=!1);t.checkpoint={x:o.x,y:.6,z:0},i.sparks.push({x:o.x,y:1,z:0,color:"#9cf6ff",ttl:.8}),ht(i,"Wave got us!","Again! Stay together!","tide",null)}function Nb(i){var t;let e=[];for(let n of i.level.platforms)n.active!==!1&&e.push({x:n.x,y:n.y,z:n.z,w:n.w,h:n.h,d:n.d});for(let n of i.nails)n.pinned&&((t=n.targetId)!=null&&t.startsWith("peg-"))&&e.push({x:n.x,y:n.y-.12,z:n.z,w:1.75,h:.24,d:1.45});return e}function Lm(i,e=1/60){var u,d;if(i.paused)return;e=on(e,0,1/30),i.time+=e;let t=Oc[i.variant]||Oc.coastal;for(let c of[i.beams,i.waves,i.trails,i.pings,i.sparks])for(let f=c.length-1;f>=0;f--)c[f].ttl-=e,c[f].maxR&&(c[f].r=c[f].maxR*(1-Math.max(0,c[f].ttl)/.42)),c[f].ttl<=0&&c.splice(f,1);if(i.phase==="chapterClear"){i.phaseTime-=e,i.phaseTime<=0&&_b(i,i.chapter+1);return}if(i.phase==="victory"){i.phaseTime+=e;return}let n=i.level;n.liftTimer>0&&(n.liftTimer=Math.max(0,n.liftTimer-e)),n.windTimer>0&&(n.windTimer=Math.max(0,n.windTimer-e));let s=i.players.find(c=>c.role==="stitch");for(let c of n.platforms)c.kind==="float"&&(c.active=n.liftTimer>0),c.kind==="bump"&&(c.timer=Math.max(0,c.timer-e),c.active=c.timer>0),c.kind==="cog"&&(c.active=(n.windTimer||0)>0),c.dark&&(c.active=!!c.lit||!!(s!=null&&s.lantern)&&Math.hypot(c.x-s.x,c.z-s.z)<(n.lanternRadius||4.2));let r=Nb(i);for(let c of n.gears||[])c.angle+=c.speed*e;for(let c of n.latches)!c.pinned&&!c.locked&&(c.phase+=e*2.2);for(let c of n.seesaws)c.cooldown=Math.max(0,c.cooldown-e),c.tilt*=Math.exp(-6*e);let o=i.players[0],l=i.players[1];i.synergy=Math.hypot(o.x-l.x,o.z-l.z)<4.2&&Math.abs(o.y-l.y)<2.5;let a=6.6*t.speedMul*(i.synergy?1.12:1);for(let c of n.enemies||[])c.state==="patrol"?(c.x+=c.vx*e,c.x>=c.maxX&&(c.x=c.maxX,c.vx=-Math.abs(c.vx)),c.x<=c.minX&&(c.x=c.minX,c.vx=Math.abs(c.vx)),c.facing=c.vx>=0?0:Math.PI):c.state==="stunned"?(c.timer-=e,c.timer<=0&&(c.state="patrol")):c.state==="ko"&&(c.timer-=e,c.timer<=0&&(c.state="patrol",c.x=(c.minX+c.maxX)/2));for(let c of i.players){let f=i.players.find(M=>M!==c),m=c.bot?Tb(i,c):i.time-c.lastInput>.7?Li():c.input;if(c.stun=Math.max(0,(c.stun||0)-e),c.bubble=Math.max(0,(c.bubble||0)-e),c.stun>0&&(m=Li()),i.view==="chase"&&!c.bot){let M=Math.cos(i.viewDir||0),x=Math.sin(i.viewDir||0);m={...m,x:-m.z*M-m.x*x,z:-m.z*x+m.x*M}}let y=Cb(n,c);y&&(m={...m,z:0}),c.role==="stitch"&&((u=n.bells)!=null&&u.length)?(c.lanternHold=m.power&&c.grounded?c.lanternHold+e:m.power&&c.lantern?c.lanternHold:0,c.lantern=c.lanternHold>.3):(c.lantern=!1,c.lanternHold=0),c.powerCd=Math.max(0,c.powerCd-e),c.powerAnim=Math.max(0,c.powerAnim-e),c.dashCd=Math.max(0,(c.dashCd||0)-e),c.dashAnim=Math.max(0,(c.dashAnim||0)-e),c.coyote=c.grounded?.12:Math.max(0,c.coyote-e),c.jumpBuf=Math.max(0,c.jumpBuf-e),c.bot&&m.jump&&!c.prev.jump&&(c.jumpBuf=.14);let p=Math.hypot(m.x,m.z)>.15;if(p&&(c.facing=Math.atan2(m.z,m.x)),!c.lantern&&(m.dash&&!c.prev.dash||m.alt&&!c.prev.alt&&(p||!c.grounded))&&c.dashCd<=0&&(c.dashCd=.52,c.dashTimer=.17,c.dashAnim=.26,c.dashDx=Math.cos(c.facing),c.dashDz=Math.sin(c.facing),c.vy=Math.max(c.vy,1.5),i.fx.dash++,i.variant==="neon"&&i.synergy&&(c.vy=7.5,c.dashTimer=.22)),c.dashTimer>0)c.dashTimer-=e,c.vx=c.dashDx*15.8*t.speedMul,c.vz=c.dashDz*15.8*t.speedMul,i.trails.push({x:c.x,y:c.y+.45,z:c.z,color:c.color,ttl:.24});else{let M=1-Math.exp((c.grounded?-16:-4.5)*e),x=c.lantern?a*.45:c.tiny?a*.85:a;c.vx+=(m.x*x-c.vx)*M,c.vz+=(m.z*x-c.vz)*M}let S=n.boss;if(S&&S.awake&&S.suctionActive&&S.state==="sweep"&&c.dashTimer<=0){let M=S.x-c.x,x=S.z-c.z,A=Math.hypot(M,x);if(A>1.6&&A<11){let I=(1.4+(3-S.hp)*.55)*e;c.vx+=M/A*I*2.2,c.vz+=x/A*I*2.2}}if(c.lantern&&(c.jumpBuf=0),c.jumpBuf>0&&(c.coyote>0||c.canDoubleJump)){let M=c.coyote<=0;M&&(c.canDoubleJump=!1),c.vy=M?Math.max(c.vy,7):10.4,c.grounded=!1,c.coyote=0,c.jumpBuf=0}if(m.power&&!c.prev.power&&(c.role==="stitch"?bb(i,c):Eb(i,c)),c.role==="stitch"){let M=m.alt&&!p&&c.grounded,x=c.recallHold;if(c.recallHold=M?c.recallHold+e:0,M&&x<.6&&c.recallHold>=.6&&i.nails.length){let A=I=>i.players.some(P=>P!==c&&P.grounded&&Math.abs(P.x-I.x)<1.2&&Math.abs(P.z-I.z)<1&&Math.abs(P.y-I.y)<.3);i.nails=i.nails.filter(A),ht(i,"Prisms recalled!","Light-Prisms recalled!","lumen","ch2_recall")}}m.alt&&!c.prev.alt&&!p&&c.grounded&&(c.role==="stitch"||(i.pings.push({x:c.x,y:c.y+1.3,z:c.z,color:c.color,ttl:1.8}),ht(i,`${c.name}: Over here!`,null,"tide","tide_ping"))),c.kite=pa(n,c)==="kite"&&!!m.power&&!c.grounded&&!(c.stun>0),c.kite&&c.x<-11.5&&(c.vx=Math.max(c.vx,7.2));let T=i.players.find(M=>M.role==="stitch");c.tow=c.role==="patch"&&!!(T!=null&&T.kite)&&!c.grounded&&Math.hypot(T.x-c.x,T.y-c.y,T.z-c.z)<5.5,c.tow&&(c.vx=T.vx+(T.x-1.3-c.x)*4,c.vy=T.vy+(T.y-1.2-c.y)*4,c.vz=T.vz+(T.z-c.z)*4);let v=c.y;if(c.x+=c.vx*e,c.z=on(c.z+c.vz*e,-5.2,5.2),c.dashTimer<=0&&!c.tow&&(c.vy-=24*t.gravMul*e),c.kite&&c.vy<-1.3&&(c.vy=-1.3),c.kite||c.tow)for(let M of n.gusts||[])Math.hypot(c.x-M.x,c.z-M.z)<M.r&&c.y>M.y-2.5&&c.y<M.y+6.5&&(c.vy=Math.max(c.vy,5));for(let M of n.clouds||[])!M.gone&&Math.abs(c.x-M.x)<M.w/2&&Math.abs(c.z-M.z)<M.d/2&&Math.abs(c.y+.5-M.y)<M.h/2&&!(c.stun>0)&&(c.stun=.5,c.vy=-4,i.sparks.push({x:c.x,y:c.y+.6,z:c.z,color:"#68e8ff",ttl:.5}));c.y+=c.vy*e,c.grounded=!1;for(let M of n.crates)!M.broken&&M.id==="saltTut"&&Math.abs(c.x-M.x)<1.1&&c.y<4.8&&c.x<M.x&&(c.x=M.x-1.1);for(let M of n.walls||[]){if(!Mb(M,c,n)||c.y>M.y+M.h||c.y+1.2<M.y)continue;let x=M.w/2+.3-Math.abs(c.x-M.x),A=M.d/2+.3-Math.abs(c.z-M.z);x>0&&A>0&&(x<A?(c.x+=Math.sign(c.x-M.x||-1)*x,c.vx=0):(c.z+=Math.sign(c.z-M.z||1)*A,c.vz=0))}let C=n.boss;if(C&&C.state!=="defeated"&&c.y<C.coreY-.3&&!(c.tiny&&n.windTimer>0)){let M=c.x-C.x,x=c.z-C.z,A=Math.hypot(M,x);if(A<1.3){let I=A>.01?1.3/A:0;c.x=C.x+(A>.01?M*I:1.3),c.z=C.z+x*I}}if(y){let M=c.role==="stitch"?-.5:.5;c.z=c.x>((d=y.lane0)!=null?d:y.x0)?M:c.z+(M-c.z)*Math.min(1,e*9)}if(f&&Math.abs(c.y-f.y)<.9){let M=c.x-f.x,x=c.z-f.z,A=Math.hypot(M,x);if(A<.6){let I=(.6-A)/2,P=A>.01?M/A:c.role==="stitch"?-1:1,U=A>.01?x/A:0;c.x+=P*I,c.z+=U*I}}for(let M of r){let x=M.y+M.h/2;Math.abs(c.x-M.x)<=M.w/2+.28&&Math.abs(c.z-M.z)<=M.d/2+.28&&c.vy<=0&&v>=x-.35&&c.y<=x&&(c.y=x,c.vy=0,c.grounded=!0,c.canDoubleJump=!0)}for(let M of n.gears||[]){let x=M.y+.22;if(Math.hypot(c.x-M.x,c.z-M.z)<=M.r+.25&&c.vy<=0&&v>=x-.38&&c.y<=x){c.y=x,c.vy=0,c.grounded=!0,c.canDoubleJump=!0;let I=c.x-M.x,P=c.z-M.z,U=M.speed*e;c.x=M.x+I*Math.cos(U)-P*Math.sin(U),c.z=on(M.z+I*Math.sin(U)+P*Math.cos(U),-5.2,5.2)}}!c.grounded&&c.vy<-1&&f&&Math.hypot(c.x-f.x,c.z-f.z)<.75&&c.y>f.y+.5&&c.y<f.y+1.35&&(c.vy=10.4*1.28*t.springMul,c.canDoubleJump=!0,i.fx.spring++,i.sparks.push({x:c.x,y:c.y,z:c.z,color:"#68ffcf",ttl:.4}));for(let M of n.motes||[]){let x=i.synergy?2.2:1.35;!M.taken&&Math.hypot(c.x-M.x,c.z-M.z)<x&&Math.abs(c.y+.5-M.y)<1.6&&(M.taken=!0,c.stats.combos++,i.variant==="neon"&&(c.dashCd=0),i.fx.mote++,i.sparks.push({x:M.x,y:M.y,z:M.z,color:"#ffe875",ttl:.45}))}for(let M of n.enemies||[]){if(M.state==="ko"||M.state==="hidden")continue;let x=Math.hypot(c.x-M.x,c.z-M.z);if(x<1.05&&Math.abs(c.y-M.y)<1.25){let A=c.vy<-1.2&&v>M.y+.55;if(c.dashTimer>0)M.state==="stunned"||i.variant==="crafted"?(M.state="ko",M.timer=9,c.stats.combos+=2,i.fx.ko++):(M.state="stunned",M.timer=5,c.stats.combos++),i.sparks.push({x:M.x,y:M.y+.6,z:M.z,color:c.color,ttl:.55});else if(A)c.vy=10.4*1.18*t.springMul,c.canDoubleJump=!0,M.state==="stunned"||i.variant==="crafted"?(M.state="ko",M.timer=9,c.stats.combos+=2,i.fx.ko++):(M.state="stunned",M.timer=5,c.stats.combos++),i.fx.spring++,i.sparks.push({x:M.x,y:M.y+.6,z:M.z,color:"#68ffcf",ttl:.5});else if(M.state==="patrol"){let I=x>.05?(c.x-M.x)/x:-1,P=x>.05?(c.z-M.z)/x:0;c.vx=I*5.8,c.vz=P*5.8,c.vy=5.2,c.grounded=!1}}}for(let M of n.springs)Math.hypot(c.x-M.x,c.z-M.z)<M.r&&Math.abs(c.y-M.y)<.85&&c.vy<=1&&(c.vy=(M.power||14.8)*t.springMul,c.grounded=!1,c.canDoubleJump=!1,i.fx.spring++,i.sparks.push({x:M.x,y:M.y+.3,z:M.z,color:"#68f0ff",ttl:.45}));for(let M of n.switches)if(!M.triggered&&Math.hypot(c.x-M.x,c.z-M.z)<M.r&&Math.abs(c.y-M.y)<1.2){M.triggered=!0;let x=n.platforms.find(A=>A.id===M.opens);x&&(x.active=!0),ht(i,"Walkway lowered!","Tower bell rung! The walkway is down \u2014 let's unlock the Solar Sea-Gate together!","lumen","ch1_walkway")}let b=(n.noCheckpoint||[]).some(([M,x])=>c.x>M&&c.x<x)||f&&f.x<c.x-8;c.grounded&&c.y<1.5&&c.x>n.checkpoint.x+6&&!b&&(n.checkpoint={x:c.x,y:c.y+.5,z:on(c.z,-1.8,1.8)}),c.y<-5.5&&(c.stats.falls++,c.x=n.checkpoint.x,c.y=n.checkpoint.y+1,c.z=on((n.checkpoint.z||0)+(c.role==="stitch"?-.9:.9),-2.4,2.4),c.vx=c.vy=c.vz=0),c.prev={...m}}Db(i,e),Ib(i),Lb(i),Pb(i,e);let h=n.boss;if(h&&!h.awake&&i.players.every(c=>c.x>-11&&c.grounded)&&(h.awake=!0,h.strikeTimer=2.5,ht(i,"Tempest-9!","We made it! Now for the storm machine!","lumen",null)),h&&h.awake&&h.state==="sweep"){let c=i.players.find(f=>f.role==="stitch");h.hp===2&&c.tiny&&n.windTimer>0&&Math.hypot(c.x-h.x,c.z-h.z)<1&&c.y<1?(c.tiny=!1,c.vz=6,c.vy=7,md(i)):h.hp===1&&Math.hypot(c.x-h.x,c.y+.5-h.coreY,c.z-h.z)<1.7&&md(i)}if(h&&h.awake&&h.state!=="defeated"){if(h.state==="sweep"){if(h.angle=Math.sin(i.time*(1.2+(3-h.hp)*.45))*.9,h.suctionActive=!0,h.strikeTimer-=e,h.strikeTimer<=0&&!h.big){h.strikeTimer=Math.max(1.8,3.4-(3-h.hp)*.65),h.strikeCount=(h.strikeCount||0)+1;let c=Math.floor(i.time)%2,f=i.players[c];h.strikeCount%3===0?(h.big={target:c,x:f.x,z:f.z,r:2.4,ttl:2.4},ht(i,`Big strike on ${f.role==="stitch"?"Lumen":"Tide"}!`,f.role==="stitch"?"Lumen, it's charging at you! Tide \u2014 bubble or beam, quick!":"It's aiming at Tide! Lumen, blind it \u2014 or Tide, bubble up!","boss",null)):h.hazards.push({x:on(f.x,-8,8),z:on(f.z,-1,4.5),r:1.5,ttl:1.35,struck:!1})}}else h.stateTimer-=e,h.stateTimer<=0&&(h.state="sweep",h.suctionActive=!0,i.nails=i.nails.filter(c=>c.targetId!=="boss-latch"));if(h.big){let c=h.big,f=i.players[c.target];c.ttl-=e,c.ttl>.8&&(c.x=f.x,c.z=f.z),c.ttl<=0&&(h.big=null,f.bubble>0?(i.sparks.push({x:f.x,y:f.y+.8,z:f.z,color:"#5ce8ff",ttl:.6}),ht(i,"Blocked!","The bubble held!","tide",null)):Math.hypot(f.x-c.x,f.z-c.z)<c.r&&f.y<1.6&&(f.stun=1.6,f.vy=7.5,f.vz=5.5,h.hp<h.maxHp&&h.state==="sweep"&&h.hp++,i.sparks.push({x:c.x,y:.4,z:c.z,color:"#ff466e",ttl:.7}),ht(i,"Direct hit!","HA! The storm feeds on your mistakes!","boss",null)))}for(let c=h.hazards.length-1;c>=0;c--){let f=h.hazards[c];if(f.ttl-=e,f.ttl<=.25&&!f.struck){f.struck=!0,i.sparks.push({x:f.x,y:.4,z:f.z,color:"#68e8ff",ttl:.4});for(let m of i.players)Math.hypot(m.x-f.x,m.z-f.z)<f.r&&m.y<1.2&&(m.vy=6.5,m.vz=4.5)}f.ttl<=0&&h.hazards.splice(c,1)}}i.chapter<3&&n.goal.unlocked&&i.players.every(f=>Math.hypot(f.x-n.goal.x,f.z-n.goal.z)<n.goal.r+1.5)&&(i.phase="chapterClear",i.phaseTime=2.6,ht(i,`Chapter ${i.chapter} Complete!`,i.chapter===1?"Star-Shard secured! Higher up the lighthouse we go!":"Two shards down \u2014 only Tempest-9 left at the Storm Crown!","lumen",i.chapter===1?"ch1_clear":"ch2_clear"))}function Bc(i){return{kind:"coop",variant:i.variant||"coastal",synergy:!!i.synergy,phase:i.phase,paused:!!i.paused,time:i.time,chapter:i.chapter,chapterTitle:i.chapterTitle,story:i.story,speaker:i.speaker,voiceId:i.voiceId,event:i.event,call:i.call,objective:vb(i),view:i.view||"diorama",viewAt:i.viewAt||0,viewDir:i.viewDir||0,friend:i.friend||null,friendUsed:!!i.friendUsed,friendEvent:i.friendEvent?{...i.friendEvent}:null,chase:i.level.chase?{active:i.level.chase.active,done:i.level.chase.done,waveX:i.level.chase.waveX,caught:i.level.chase.caught}:null,players:i.players.map(e=>({id:e.id,name:e.name,role:e.role,color:e.color,bot:e.bot,x:e.x,y:e.y,z:e.z,vx:e.vx,vy:e.vy,vz:e.vz,facing:e.facing,grounded:e.grounded,powerAnim:e.powerAnim,dashAnim:e.dashAnim||0,stats:{...e.stats},stun:e.stun||0,bubble:e.bubble||0,lantern:!!e.lantern,tiny:!!e.tiny,power:pa(i.level,e),kite:!!e.kite,tow:!!e.tow})),level:{platforms:i.level.platforms.map(e=>({...e})),crystals:(i.level.crystals||[]).map(e=>({...e})),plates:i.level.plates.map(e=>({...e})),seesaws:i.level.seesaws.map(e=>({...e})),switches:i.level.switches.map(e=>({...e})),latches:i.level.latches.map(e=>({...e})),springs:i.level.springs.map(e=>({...e})),crates:i.level.crates.map(e=>({...e})),gears:(i.level.gears||[]).map(e=>({...e})),motes:(i.level.motes||[]).map(e=>({...e})),enemies:(i.level.enemies||[]).map(e=>({...e})),pegSockets:(i.level.pegSockets||[]).map(e=>({...e})),pegWall:i.level.pegWall?{...i.level.pegWall}:null,goal:{...i.level.goal},walls:(i.level.walls||[]).map(e=>({...e})),pumps:(i.level.pumps||[]).map(e=>({...e})),pool:i.level.pool?{...i.level.pool}:null,liftTimer:i.level.liftTimer||0,liftTime:i.level.liftTime||0,mirrorRig:i.level.mirrorRig?{...i.level.mirrorRig,mirrors:i.level.mirrorRig.mirrors.map(e=>({...e})),lock:{...i.level.mirrorRig.lock},storm:{...i.level.mirrorRig.storm}}:null,bells:(i.level.bells||[]).map(e=>({...e,lights:[...e.lights]})),lanternRadius:i.level.lanternRadius||0,keys:(i.level.keys||[]).map(e=>({...e})),pads:(i.level.pads||[]).map(e=>({...e,opens:[...e.opens]})),windTimer:i.level.windTimer||0,windTime:i.level.windTime||0,views:(i.level.views||[]).map(e=>({id:e.id,x0:e.x0,dir:e.dir||0})),clouds:(i.level.clouds||[]).map(e=>({...e})),cages:(i.level.cages||[]).map(e=>({...e})),gusts:(i.level.gusts||[]).map(e=>({...e})),boss:i.level.boss?{...i.level.boss,big:i.level.boss.big?{...i.level.boss.big}:null,hazards:i.level.boss.hazards.map(e=>({...e}))}:null},nails:i.nails.map(e=>({...e})),beams:i.beams.map(e=>({...e})),waves:i.waves.map(e=>({...e})),trails:(i.trails||[]).map(e=>({...e})),pings:i.pings.map(e=>({...e})),sparks:i.sparks.map(e=>({...e})),fx:{...i.fx}}}(function(i){if(i.document&&i.document.head){var e=i.document.createElement("style");e.textContent='[data-game-input],[data-game-input] *{-webkit-user-select:none!important;user-select:none!important;-webkit-touch-callout:none!important;-webkit-user-drag:none}[data-game-input] input,[data-game-input] textarea,[data-game-input] select,[data-game-input] [contenteditable="true"]{-webkit-user-select:text!important;user-select:text!important;-webkit-touch-callout:default!important}',i.document.head.appendChild(e)}function t(l,a){if(!l)return function(){};l.setAttribute("data-game-input","true");var h=l.ownerDocument||i.document,u=!1;function d(y){var p=y&&y.nodeType===3?y.parentElement:y;return!!(p&&p.closest&&p.closest('input,textarea,select,[contenteditable]:not([contenteditable="false"])'))}function c(){if(!u){var y=h.defaultView&&h.defaultView.getSelection?h.defaultView.getSelection():null;if(!(!y||y.isCollapsed||d(y.anchorNode)||d(y.focusNode))&&!(!l.contains(y.anchorNode)&&!l.contains(y.focusNode))){u=!0;try{y.removeAllRanges(),a()}finally{u=!1}}}}function f(y){d(y.target)||y.preventDefault()}for(var m=0;m<3;m++)l.addEventListener(["selectstart","dragstart","contextmenu"][m],f,!0);return l.addEventListener("pointerdown",c,!0),h.addEventListener("selectionchange",c),function(){for(var y=0;y<3;y++)l.removeEventListener(["selectstart","dragstart","contextmenu"][y],f,!0);l.removeEventListener("pointerdown",c,!0),h.removeEventListener("selectionchange",c),l.removeAttribute("data-game-input")}}function n(l){var a=Math.min(1,Math.abs(l));return a<=.06?0:Math.sign(l)*Math.pow((a-.06)/.94,1.2)}function s(l,a,h,u){var d=l-h.x,c=a-h.y,f=Math.hypot(d,c);if(f>u){var m=1-u/f;h.x+=d*m,h.y+=c*m,d*=u/f,c*=u/f,f=u}var y=n(f/u),p=f?y/f:0;return{dx:d,dy:c,x:d*p,y:c*p}}function r(l,a,h){var u=null,d=1/0;return l.forEach(function(c){if(!(c.disabled||c.hidden)){var f=c.getBoundingClientRect();if(!(!f.width||!f.height)){var m=Math.pow((a-f.left-f.width/2)/f.width,2)+Math.pow((h-f.top-f.height/2)/f.height,2);m<d&&(d=m,u=c)}}}),u}function o(l,a){if(!l)return function(){};var h=function(u){if(!(u.button!=null&&u.button!==0)&&!a.some(function(f){return f===u.target||f.contains(u.target)})){var d=r(a,u.clientX,u.clientY);if(d){u.preventDefault(),u.stopPropagation();var c;try{c=new PointerEvent("pointerdown",{bubbles:!0,cancelable:!0,pointerId:u.pointerId,pointerType:u.pointerType,isPrimary:u.isPrimary,clientX:u.clientX,clientY:u.clientY,button:u.button,buttons:u.buttons})}catch(f){c=new Event("pointerdown",{bubbles:!0,cancelable:!0}),["pointerId","pointerType","isPrimary","clientX","clientY","button","buttons"].forEach(function(m){Object.defineProperty(c,m,{value:u[m]})})}d.dispatchEvent(c)}}};return l.addEventListener("pointerdown",h),function(){l.removeEventListener("pointerdown",h)}}i.CPThumb={curve:n,sample:s,closest:r,fillActionGaps:o,protect:t}})(globalThis);function Dm(i,{pauseButton:e=!1,onSwap:t=null,onVariant:n=null}={}){let s=re=>document.getElementById(re),r={x:0,z:0},o=new Set,l=new Set,a=[],h=[],u=!0,d="stitch",c=!1,f="coastal",m={" ":"jump",j:"power",k:"alt",shift:"dash"},y=(re,D,z,te)=>{re.addEventListener(D,z,te),h.push(()=>re.removeEventListener(D,z,te))};function p(){let re=Number(l.has("d")||l.has("arrowright"))-Number(l.has("a")||l.has("arrowleft")),D=Number(l.has("s")||l.has("arrowdown"))-Number(l.has("w")||l.has("arrowup"));!re&&!D&&(re=r.x,D=r.z);let z={t:"coop:input",x:u?re:0,z:u?D:0,jump:!1,power:!1,alt:!1,dash:!1};if(u){for(let te of["jump","power","alt"])z[te]=o.has(te);for(let[te,H]of Object.entries(m))l.has(te)&&(z[H]=!0)}return z}let g=(re=!1)=>{c||i(re?{...p(),reset:!0}:p())},S=0;function T(re,D,z,te){let H=null,ce=!1;function ae(){if(H===null)return!1;let Te=H;H=null,ce=!1,te();try{re.releasePointerCapture(Te)}catch(X){}return!0}y(re,"pointerdown",Te=>{if(!(H!==null||!u||re.disabled)){Te.preventDefault(),H=Te.pointerId;try{re.setPointerCapture(H),ce=!0}catch(X){}D(Te),S=performance.now(),g()}}),y(re,"pointermove",Te=>{if(Te.pointerId===H){if(Te.pointerType==="mouse"&&Te.buttons===0){ae()&&g();return}if(z){Te.preventDefault(),z(Te);let X=performance.now();X-S>=33&&(S=X,g())}}});let Ee=Te=>{Te.pointerId===H&&ae()&&g()};for(let Te of["pointerup","pointercancel"])y(window,Te,Ee,!0);y(re,"lostpointercapture",Ee),a.push({release:ae,check(){H!==null&&ce&&re.hasPointerCapture&&!re.hasPointerCapture(H)&&ae()&&g()}})}let v=s("move"),C=v.querySelector(".stick-base"),b=v.querySelector(".stick-knob"),M={x:0,y:0},x=48;T(v,re=>{let D=v.getBoundingClientRect();M.x=re.clientX,M.y=re.clientY,x=Math.min(64,Math.max(44,D.width*.24)),r.x=r.z=0,C.style.left=M.x-D.left+"px",C.style.top=M.y-D.top+"px"},re=>{let D=globalThis.CPThumb.sample(re.clientX,re.clientY,M,x),z=v.getBoundingClientRect();r.x=D.x,r.z=D.y,C.style.left=M.x-z.left+"px",C.style.top=M.y-z.top+"px",b.style.transform=`translate(${D.dx}px,${D.dy}px)`},()=>{r.x=r.z=0,b.style.transform="",C.style.left="50%",C.style.top="50%"});for(let re of document.querySelectorAll("[data-action]")){let D=re.dataset.action;T(re,()=>{var z;o.add(D),re.classList.add("held");try{(z=navigator.vibrate)==null||z.call(navigator,8)}catch(te){}},null,()=>{o.delete(D),re.classList.remove("held")})}let I=globalThis.CPThumb.fillActionGaps(s("controls").querySelector(".actions"),[...document.querySelectorAll("[data-action]")]),P=()=>{a.forEach(re=>re.release()),o.clear(),r.x=r.z=0},U=(re=!0)=>{P(),l.clear();for(let D of document.querySelectorAll("[data-action]"))D.classList.remove("held");g(re)},W=globalThis.CPThumb.protect(s("controls"),()=>U(!0));for(let re of["blur","pagehide","resize","orientationchange"])y(window,re,()=>U(!0));for(let re of["touchend","touchcancel"])y(window,re,D=>{var z;(z=D.touches)!=null&&z.length||(P(),g(!1))},!0);y(document,"visibilitychange",()=>{document.hidden&&U(!0)});let ee=["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"," ","j","k","shift","v","tab","r"];function k(re,D){if(D&&re.repeat)return;let z=re.key.toLowerCase();if(!(!u||!ee.includes(z))){if(re.preventDefault(),z==="tab"){D&&t&&t();return}if(z==="v"){D&&n&&n();return}if(z==="r"){D&&U(!0);return}D?l.add(z):l.delete(z),g()}}y(window,"keydown",re=>k(re,!0)),y(window,"keyup",re=>k(re,!1));let J=setInterval(()=>{u&&!document.hidden&&(a.forEach(re=>re.check()),g())},100),Z=s("controls").querySelector(".control-head"),le=document.createElement("button");le.type="button",le.textContent="Style: Coastal",le.hidden=!0;let ge=["coastal","neon","crafted"];le.onclick=()=>{let re=ge[(ge.indexOf(f)+1)%ge.length];i({t:"coop:variant",variant:re})},Z.appendChild(le);let Me=document.createElement("button");Me.textContent="End",Me.hidden=!0,Me.onclick=()=>{U(!0),i({t:"coop:quit"})},Z.appendChild(Me);let _e=e?document.createElement("button"):null;return _e&&(_e.type="button",_e.textContent="Pause",_e.onclick=()=>{U(!0),i({t:"game:pause",paused:!0})},Z.appendChild(_e)),{reset:U,update(re,D){let z=re.players.find(ae=>ae.id===(D==null?void 0:D.id)),te=!!z&&!z.bot&&!re.paused;u&&!te&&U(!0),u=te,d=(z==null?void 0:z.role)||"stitch",f=re.variant||"coastal";let H={coastal:"Coastal",neon:"Neon",crafted:"Crafted"};le.textContent=`Style: ${H[f]||"Coastal"}`,le.hidden=!(D!=null&&D.isHost),Me.hidden=!(D!=null&&D.isHost),_e&&(_e.disabled=!u),s("controls").classList.toggle("spectator",!u);let ce=d==="stitch";s("identity").textContent=z?ce?`${z.name} \xB7 LUMEN (SUN-BEAM)`:`${z.name} \xB7 TIDE (TIDAL BELL)`:"SPECTATING \xB7 2 PLAYERS MAX",s("roleHint").textContent=ce?"BEAM CRYSTALS/ENEMIES \xB7 MOVE+DASH":"WAVE ICE/ENEMIES \xB7 MOVE+DASH",s("power").textContent=ce?"BEAM":"WAVE",s("power").classList.toggle("patch",!ce),s("alt").textContent=ce?"DASH / RECALL":"DASH / PING"},stop(){c||(U(!0),c=!0,W(),I(),clearInterval(J),h.forEach(re=>re()),le.remove(),Me.remove(),_e==null||_e.remove())}}}function Nm({voiceUrl:i=null}={}){let e=null,t=null,n=null,s=null,r=null,o=null,l=null,a=null,h=null,u=null,d=null,c=null,f=!1,m=null,y="explore",p=0,g=new Map,S=new Map,T=null,v=0,C=0,b=null,M=null,x=new Map,A=.3,I=3,P=8,U=(X,ve)=>/_(intro|clear|victory)$/.test(X||"")?3:ve==="boss"?2:1;function W(X,ve,se){var j;if(!e||!ve)return;let G=e.currentTime,$=U(X,se);if(!(G-((j=x.get(X))!=null?j:-99)<P)){if(G>=v||$>C){k(X,ve,se,$);return}(!b||$>=b.prio)&&(b={id:X,buf:ve,speaker:se,prio:$,at:G}),M&&clearTimeout(M),M=setTimeout(ee,Math.max(50,(v+A-G)*1e3))}}function ee(){M=null;let X=b;b=null,!(!X||!e||e.currentTime-X.at>I)&&W(X.id,X.buf,X.speaker)}function k(X,ve,se,G){x.set(X,e.currentTime),C=G,v=e.currentTime+ve.duration,b&&b.prio<=G&&(b=null),Ee(ve,se)}let J=null,Z=[293.66,369.99,440,587.33,554.37,440,369.99,440,329.63,440,523.25,659.25,587.33,493.88,440,369.99],le=[[146.83,220,293.66,369.99],[110,164.81,220,277.18],[123.47,185,246.94,293.66],[98,146.83,196,246.94]],ge=[220,261.63,293.66,329.63,311.13,293.66,261.63,196],Me=[110,110,130.81,146.83,110,98,110,82.41];function _e(X,ve=1.65,se=2.6){let G=X.sampleRate,$=Math.floor(G*ve),j=X.createBuffer(2,$,G);for(let de=0;de<2;de++){let me=j.getChannelData(de);for(let ye=0;ye<$;ye++){let Oe=Math.pow(1-ye/$,se);me[ye]=(Math.random()*2-1)*Oe}}return j}function re(){if(!e||!h||u)return;let X=e.createBufferSource();X.buffer=h,X.loop=!0;let ve=e.createBiquadFilter();ve.type="lowpass",ve.frequency.value=340,ve.Q.value=.8;let se=e.createOscillator();se.type="sine",se.frequency.value=.14;let G=e.createGain();G.gain.value=170,se.connect(G).connect(ve.frequency),X.connect(ve).connect(l),X.start(),se.start(),u=X,d=ve,c=se}function D(){if(!e){let X=window.AudioContext||window.webkitAudioContext;if(!X)return!1;e=new X,n=e.createDynamicsCompressor(),n.threshold.value=-14,n.knee.value=18,n.ratio.value=4,n.attack.value=.006,n.release.value=.18,t=e.createGain(),t.gain.value=.82,n.connect(t).connect(e.destination),s=e.createGain(),s.gain.value=.52,s.connect(n),r=e.createGain(),r.gain.value=.78,r.connect(n),o=e.createGain(),o.gain.value=1.15,o.connect(n),l=e.createGain(),l.gain.value=.065,l.connect(n);let ve=e.createConvolver();ve.buffer=_e(e,1.55,2.5),a=e.createGain(),a.gain.value=.24,a.connect(ve).connect(n);let se=Math.floor(e.sampleRate*3);h=e.createBuffer(1,se,e.sampleRate);let G=h.getChannelData(0),$=0,j=0,de=0;for(let me=0;me<se;me++){let ye=Math.random()*2-1;$=.997*$+ye*.029,j=.985*j+ye*.032,de=.95*de+ye*.048,G[me]=Math.max(-1,Math.min(1,($+j+de+ye*.18)*1.4))}re()}return e.state==="suspended"&&e.resume().catch(()=>{}),!0}function z(X,ve,{type:se="triangle",vol:G=.15,endFreq:$=null,delay:j=0,bus:de=r,reverb:me=0,cutoff:ye=0,attack:Oe=.014}={}){if(!f||!e||e.state!=="running")return;let He=e.currentTime+j,Ge=e.createOscillator(),E=e.createGain();Ge.type=se,Ge.frequency.setValueAtTime(X,He),$&&Ge.frequency.exponentialRampToValueAtTime(Math.max(30,$),He+ve),E.gain.setValueAtTime(1e-4,He),E.gain.linearRampToValueAtTime(G,He+Oe),E.gain.exponentialRampToValueAtTime(1e-4,He+ve);let K=Ge;if(ye>0){let ne=e.createBiquadFilter();ne.type="lowpass",ne.frequency.setValueAtTime(ye,He),K.connect(ne),K=ne}if(K.connect(E),E.connect(de||r),me>0&&a){let ne=e.createGain();ne.gain.value=me,E.connect(ne).connect(a)}Ge.start(He),Ge.stop(He+ve+.03)}function te(X=.14,ve=.12,se=1200,G=0,$=r,j=1){if(!f||!e||!h||e.state!=="running")return;let de=e.currentTime+G,me=e.createBufferSource();me.buffer=h;let ye=e.createBiquadFilter();ye.type="bandpass",ye.frequency.value=se,ye.Q.value=j;let Oe=e.createGain();Oe.gain.setValueAtTime(ve,de),Oe.gain.exponentialRampToValueAtTime(1e-4,de+X),me.connect(ye).connect(Oe).connect($||r),me.start(de,Math.random()*1.5,X+.02)}function H(X){if(!e||!s)return;let ve=e.currentTime;s.gain.cancelScheduledValues(ve),s.gain.setValueAtTime(s.gain.value,ve),s.gain.linearRampToValueAtTime(.22,ve+.08),J&&clearTimeout(J),J=setTimeout(()=>{if(!e||!s)return;let se=e.currentTime;s.gain.cancelScheduledValues(se),s.gain.setValueAtTime(s.gain.value,se),s.gain.linearRampToValueAtTime(.52,se+.45)},Math.max(200,Math.round(X*1e3)))}async function ce(X){if(!i||!X||!e)return null;if(g.has(X))return g.get(X);if(S.has(X))return S.get(X);let ve=fetch(i(X)).then(se=>se.ok?se.arrayBuffer():null).then(se=>se&&e?e.decodeAudioData(se.slice(0)):null).then(se=>(S.delete(X),se&&g.set(X,se),se)).catch(()=>(S.delete(X),null));return S.set(X,ve),ve}function ae(X=[]){if(!(!i||!e))for(let ve of X)ce(ve)}function Ee(X,ve){if(!f||!e||e.state!=="running"||!X)return;let se=e.currentTime;if(T){try{T.gain.gain.cancelScheduledValues(se),T.gain.gain.setValueAtTime(T.gain.gain.value,se),T.gain.gain.linearRampToValueAtTime(1e-4,se+.04),T.src.stop(se+.05)}catch(j){}T=null}let G=e.createBufferSource();G.buffer=X;let $=e.createGain();if($.gain.setValueAtTime(.001,se),$.gain.linearRampToValueAtTime(1,se+.025),ve==="boss"){let j=e.createBiquadFilter();j.type="lowshelf",j.frequency.value=180,j.gain.value=6.5;let de=e.createDelay(.4);de.delayTime.value=.095;let me=e.createGain();if(me.gain.value=.32,G.connect(j).connect($),$.connect(o),$.connect(de).connect(me).connect(o),a){let ye=e.createGain();ye.gain.value=.55,$.connect(ye).connect(a)}}else{let j=e.createBiquadFilter();if(j.type="peaking",j.frequency.value=2800,j.gain.value=2.5,j.Q.value=1,G.connect(j).connect($),$.connect(o),a){let de=e.createGain();de.gain.value=.14,$.connect(de).connect(a)}}T={src:G,gain:$},G.onended=()=>{(T==null?void 0:T.src)===G&&(T=null)},H(X.duration),G.start(se)}function Te(){if(m&&(clearInterval(m),m=null),!f||document.hidden)return;m=setInterval(()=>{if(!(!f||!e||e.state!=="running"||document.hidden||y==="victory")){if(d&&d.frequency.setTargetAtTime(y==="boss"?620:320,e.currentTime,.5),l&&l.gain.setTargetAtTime(y==="boss"?.11:.065,e.currentTime,.5),y==="boss"){let ve=ge[p%ge.length];if(z(ve,.17,{type:"sawtooth",vol:.065,endFreq:ve*.99,bus:s,cutoff:1450,reverb:.3}),p%2===0){let se=Me[(p>>1)%Me.length];z(se,.34,{type:"sawtooth",vol:.1,bus:s,cutoff:420}),z(se*.5,.32,{type:"sine",vol:.12,bus:s}),z(95,.11,{type:"sine",vol:.14,endFreq:38,bus:s})}p%4===2&&te(.08,.07,1900,0,s,1.4)}else{let ve=Z[p%Z.length];if(z(ve,.38,{type:"triangle",vol:.085,bus:s,cutoff:2600,reverb:.45,attack:.008}),z(ve*2,.22,{type:"sine",vol:.025,bus:s,reverb:.5,attack:.006}),p%8===0){let se=le[(p>>3)%le.length];for(let G of se)z(G,2.25,{type:"sawtooth",vol:.024,bus:s,cutoff:760,reverb:.4,attack:.28});z(se[0]*.5,1.1,{type:"sine",vol:.11,bus:s,attack:.04})}p%4===2&&te(.055,.022,3800,0,s,1.8)}p++}},y==="boss"?190:285)}return document.addEventListener("visibilitychange",()=>{document.hidden?(m&&(clearInterval(m),m=null),e&&e.state==="running"&&e.suspend().catch(()=>{})):f&&(e&&e.state==="suspended"&&e.resume().catch(()=>{}),Te())}),{unlock(){return D()?(f=!0,t&&t.gain.setTargetAtTime(.82,e.currentTime,.05),ae(["ch1_intro","ch1_bridge","ch1_salt","ch1_launch"]),Te(),!0):!1},setEnabled(X){f=!!X,f?D()&&(t&&t.gain.setTargetAtTime(.82,e.currentTime,.05),Te()):(m&&(clearInterval(m),m=null),t&&e&&t.gain.setTargetAtTime(1e-4,e.currentTime,.05))},isEnabled(){return f},setMode(X){y!==X&&(y=X,X==="boss"&&ae(["ch3_intro","ch3_blind","ch3_hit1","ch3_hit2","ch3_victory"]),f&&Te())},preloadChapter(X){X===1?ae(["ch1_intro","ch1_bridge","ch1_salt","ch1_launch","ch1_walkway","ch1_lock_charged","ch1_gate_open"]):X===2?ae(["ch2_intro","ch2_prism","ch2_ice","ch2_clear"]):X===3&&ae(["ch3_intro","ch3_blind","ch3_hit1","ch3_hit2","ch3_victory"])},speak(X,ve="lumen"){if(!(!f||!e)){if(X&&i){let se=g.get(X);if(se){W(X,se,ve);return}ce(X).then(G=>{G&&W(X,G,ve)});return}e.currentTime>=v&&this.voice(ve)}},voice(X){!f||!e||(X==="lumen"?(z(680,.07,{type:"sine",vol:.09,endFreq:920,reverb:.25}),z(880,.09,{type:"triangle",vol:.07,endFreq:1080,delay:.06,reverb:.25})):X==="tide"?(z(340,.08,{type:"triangle",vol:.1,endFreq:440,reverb:.25}),z(420,.11,{type:"sine",vol:.09,endFreq:370,delay:.07,reverb:.25})):X==="boss"&&(z(110,.22,{type:"sawtooth",vol:.13,endFreq:75,cutoff:450,reverb:.45}),te(.18,.08,420,.02)))},play(X){!f||!e||(X==="jump"?(z(280,.13,{type:"sine",vol:.14,endFreq:590,reverb:.15}),te(.07,.04,1800)):X==="land"?(z(125,.08,{type:"sine",vol:.11,endFreq:52}),te(.05,.045,520)):X==="beam"?(z(660,.18,{type:"triangle",vol:.15,endFreq:1320,reverb:.45}),z(990,.22,{type:"sine",vol:.11,endFreq:1760,delay:.02,reverb:.5}),te(.1,.045,3200)):X==="recall"?(z(980,.18,{type:"sine",vol:.12,endFreq:420,reverb:.35}),z(660,.16,{type:"triangle",vol:.08,endFreq:330,delay:.04,reverb:.35})):X==="wave"?(z(246.94,.48,{type:"sine",vol:.18,endFreq:244,reverb:.55,attack:.005}),z(592.6,.32,{type:"triangle",vol:.09,reverb:.5,attack:.005}),z(960,.2,{type:"sine",vol:.05,reverb:.5,attack:.005}),z(110,.22,{type:"sine",vol:.16,endFreq:52}),te(.22,.09,1100,.02)):X==="ping"?(z(880,.12,{type:"sine",vol:.12,reverb:.35}),z(1174.66,.18,{type:"sine",vol:.11,delay:.09,reverb:.4})):X==="spring"?(z(210,.24,{type:"sine",vol:.17,endFreq:860,reverb:.3}),z(420,.2,{type:"triangle",vol:.1,endFreq:1120,delay:.04,reverb:.35}),te(.18,.08,1500)):X==="switch"?(z(440,.14,{type:"triangle",vol:.15,reverb:.35}),z(659.25,.18,{type:"triangle",vol:.15,delay:.08,reverb:.4}),z(880,.26,{type:"sine",vol:.14,delay:.16,reverb:.45})):X==="shatter"?(te(.26,.16,3200,0,r,.7),[1568,1318.5,1046.5,880].forEach((ve,se)=>z(ve,.16,{type:"triangle",vol:.11,delay:se*.032,reverb:.45}))):X==="blind"?(z(523.25,.2,{type:"sawtooth",vol:.13,endFreq:1046.5,cutoff:2400,reverb:.4}),z(783.99,.28,{type:"triangle",vol:.14,delay:.08,reverb:.45})):X==="bossHit"?(z(150,.36,{type:"sawtooth",vol:.2,endFreq:44,cutoff:650,reverb:.4}),te(.3,.18,850),z(587.33,.26,{type:"triangle",vol:.13,delay:.1,reverb:.45})):X==="dash"?(z(340,.14,{type:"triangle",vol:.14,endFreq:920,reverb:.25,attack:.005}),te(.13,.09,2400,0,r,1.2)):X==="mote"?(z(1046.5,.14,{type:"sine",vol:.12,endFreq:1318.5,reverb:.45,attack:.005}),z(1567.98,.18,{type:"triangle",vol:.09,delay:.05,reverb:.5,attack:.005})):X==="ko"?(z(190,.22,{type:"sawtooth",vol:.17,endFreq:65,cutoff:800,reverb:.3}),z(587.33,.18,{type:"triangle",vol:.13,delay:.05,reverb:.4}),z(880,.22,{type:"sine",vol:.12,delay:.1,reverb:.45}),te(.16,.12,1600)):X==="thunder"?(z(95,.42,{type:"sawtooth",vol:.18,endFreq:34,cutoff:380,reverb:.5}),te(.36,.16,680,.01,r,.6)):X==="victory"&&([587.33,739.99,880,1174.66,1479.98].forEach((ve,se)=>z(ve,.55,{type:"triangle",vol:.16,delay:se*.11,reverb:.6})),z(293.66,1.2,{type:"sawtooth",vol:.09,cutoff:900,delay:.22,reverb:.55})))}}}var Or={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Nn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Ub=new ui(-1,1,1,-1,0,1),vd=class extends At{constructor(){super(),this.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new at([0,2,0,0,2,0],2))}},zb=new vd,ss=class{constructor(e){this._mesh=new N(zb,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Ub)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Br=class extends Nn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Nt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=jn.clone(e.uniforms),this.material=new Nt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ss(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ma=class extends Nn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,l;this.inverse?(o=0,l=1):(o=1,l=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(l),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},kc=class extends Nn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Hc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new pe);this._width=n.width,this._height=n.height,t=new jt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:hn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Br(Or),this.copyPass.material.blending=kn,this.timer=new Zo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let l=this.renderer.getContext(),a=this.renderer.state.buffers.stencil;a.setFunc(l.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),a.setFunc(l.EQUAL,1,4294967295)}this.swapBuffers()}ma!==void 0&&(o instanceof ma?n=!0:o instanceof kc&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new pe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Gc=class extends Nn{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Pe}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var Um={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Pe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var kr=class i extends Nn{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new pe(e.x,e.y):new pe(256,256),this.clearColor=new Pe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new jt(r,o,{type:hn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new jt(r,o,{type:hn});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let c=new jt(r,o,{type:hn});c.texture.name="UnrealBloomPass.v"+u,c.texture.generateMipmaps=!1,this.renderTargetsVertical.push(c),r=Math.round(r/2),o=Math.round(o/2)}let l=Um;this.highPassUniforms=jn.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Nt({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.separableBlurMaterials=[];let a=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(a[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new pe(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=jn.clone(Or.uniforms),this.blendMaterial=new Nt({uniforms:this.copyUniforms,vertexShader:Or.vertexShader,fragmentShader:Or.fragmentShader,premultipliedAlpha:!0,blending:Mn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Pe,this._oldClearAlpha=1,this._basic=new et,this._fsQuad=new ss(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new pe(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let l=this.renderTargetBright;for(let a=0;a<this.nMips;a++)this._fsQuad.material=this.separableBlurMaterials[a],this.separableBlurMaterials[a].uniforms.colorTexture.value=l.texture,this.separableBlurMaterials[a].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[a]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[a].uniforms.colorTexture.value=this.renderTargetsHorizontal[a].texture,this.separableBlurMaterials[a].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[a]),e.clear(),this._fsQuad.render(e),l=this.renderTargetsVertical[a];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let s=0;s<e;s++)t.push(.39894*Math.exp(-.5*s*s/(n*n))/n);return new Nt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new pe(.5,.5)},direction:{value:new pe(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`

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

				}`})}};kr.BlurDirectionX=new pe(1,0);kr.BlurDirectionY=new pe(0,1);var ga={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Vc=class extends Nn{constructor(){super(),this.isOutputPass=!0,this.uniforms=jn.clone(ga.uniforms),this.material=new wr({name:ga.name,uniforms:this.uniforms,vertexShader:ga.vertexShader,fragmentShader:ga.fragmentShader}),this._fsQuad=new ss(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},dt.getTransfer(this._outputColorSpace)===Mt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ko?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Jo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===$o?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ls?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Qo?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ea?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===jo&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Qn=-.75,Md={color:"#f2b9a0",near:55,far:230},Fb=new L(.55,.16,-.82).normalize();function Ob(i){let e=new Uint8Array(i.length*4);i.forEach((n,s)=>e.set([n,n,n,255],s*4));let t=new Ki(e,i.length,1);return t.minFilter=t.magFilter=Bt,t.needsUpdate=!0,t}var Bb=Ob([95,170,235,255]),Hr=new Map;function nt(i){let e="t"+i;return Hr.has(e)||Hr.set(e,new Oo({color:i,gradientMap:Bb})),Hr.get(e)}function Xe(i,e=.8,t={}){let n="s"+i+e+JSON.stringify(t);return Hr.has(n)||Hr.set(n,new st({color:i,roughness:e,...t})),Hr.get(n)}function Un(i,e=2){return new st({color:i,emissive:i,emissiveIntensity:e,roughness:.3})}var kb=new et({color:"#2a1d36",side:sn});function dn(i,e=.05){i.geometry.computeBoundingSphere();let t=new N(i.geometry,kb);return t.scale.setScalar(1+e/Math.max(.15,i.geometry.boundingSphere.radius)),t.userData.outline=!0,i.add(t),i}function zt(i,e=!0){return i.traverse(t=>{t.isMesh&&!t.userData.outline&&!t.material.transparent&&(t.castShadow=e,t.receiveShadow=!0)}),i}function Wc(i){let e=i%2147483646||7;return()=>(e=e*16807%2147483647)/2147483647}function bd(i){let e=7;for(let t of String(i))e=(e*31+t.charCodeAt(0))%1e5;return e+1}function Hb(){let i=new Nt({side:sn,depthWrite:!1,fog:!1,uniforms:{top:{value:new Pe("#3a5fae")},mid:{value:new Pe("#f0a6a0")},hor:{value:new Pe("#ffd9a0")},sunDir:{value:Fb}},vertexShader:`varying vec3 vP;
void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`uniform vec3 top,mid,hor,sunDir; varying vec3 vP;
void main(){ float h = vP.y; vec3 c = mix(hor, mid, smoothstep(0.0,0.18,h)); c = mix(c, top, smoothstep(0.15,0.65,h));
  float s = max(dot(vP,sunDir),0.); c += vec3(1.,.75,.45)*pow(s,28.)*0.9 + vec3(1.,.9,.7)*pow(s,900.)*6.;
  c = mix(c, vec3(.42,.66,.86), smoothstep(0.0,-0.2,h)); gl_FragColor = vec4(c,1.); }`}),e=new N(new it(300,32,16),i);return e.renderOrder=-10,e}var xa=12;function Gb(){let i=Array.from({length:xa},()=>new bt(9999,9999,0,0)),e=new Nt({fog:!0,uniforms:jn.merge([Le.fog,{t:{value:0},sunDir:{value:new L(.55,.3,-.82).normalize()},isles:{value:i}}]),vertexShader:`varying vec3 vW;
#include <fog_pars_vertex>
void main(){ vec4 w = modelMatrix*vec4(position,1.); vW = w.xyz; vec4 mvPosition = viewMatrix*w; gl_Position = projectionMatrix*mvPosition;
#include <fog_vertex>
}`,fragmentShader:`uniform float t; uniform vec3 sunDir; uniform vec4 isles[${xa}]; varying vec3 vW;
#include <fog_pars_fragment>
float h(vec2 p){ return sin(p.x*.35+t*1.1)*.5+sin(p.y*.42-t*.9)*.5+sin((p.x+p.y)*.9+t*1.7)*.25; }
void main(){
  float d = 1e3;
  for(int i=0;i<${xa};i++){ vec2 q = abs(vW.xz-isles[i].xy)-isles[i].zw+1.5; d = min(d, length(max(q,0.))+min(max(q.x,q.y),0.)-1.5); }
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
}`}),t=new Rs(600,600,1,1);t.rotateX(-Math.PI/2);let n=new N(t,e);return n.position.y=Qn,n.userData.setIsles=s=>{let r=0;for(let o of s){if(r>=xa)break;o.kind==="light"||o.kind==="float"||o.kind==="bump"||o.kind==="cog"||o.dark||o.y>1.2||i[r++].set(o.x,o.z,o.w/2+.4,o.d/2+.4)}for(;r<xa;r++)i[r].set(9999,9999,0,0)},n}function Ed(i,e,t,n,s,r=2.4,o=-.55,l=1/0){let a=[],h=Math.min(60,Math.round((n+s)*1.3)),u=new Pe;for(let c=0;c<h;c++){let f=i()<.75,m=f?.45+i()*.45:.9+i()*1.1,y=new ws(m,0),p=(i()-.5)*n,g=(i()-.5)*s;f&&(i()<.7?g=Math.sign(g||1)*s/2*(.95+i()*.12):p=Math.sign(p||1)*(n/2-m*.9));let S=.75+i()*.6;y.scale(1,S,1),y.rotateY(i()*6);let T=Math.min((f?o:o-.35)-i()*r*.35,l-m*S);y.translate(e+p,T,t+g),u.setHSL(.055+i()*.04,.24+i()*.08,.3+i()*.08);let v=new Float32Array(y.attributes.position.count*3);for(let C=0;C<y.attributes.position.count;C++){let b=y.attributes.position.getY(C)>o-.35?1.15:.95;v.set([u.r*b,u.g*b,u.b*b],C*3)}y.setAttribute("color",new Ft(v,3)),y.deleteAttribute("uv"),a.push(y.index?y.toNonIndexed():y)}let d=new N(Fu(a),Xe("#ffffff",.9,{flatShading:!0,vertexColors:!0}));return d.castShadow=d.receiveShadow=!0,d}var Vb=2.6;function Wb(i,e,t){let n=[],s=e.y-e.h/2-.3,r=2.2;for(let a of t)if(!(a===e||a.kind==="light")&&Math.abs(a.x-e.x)<(a.w+e.w)/2+1&&Math.abs(a.z-e.z)<(a.d+e.d)/2+1){let h=a.y+a.h/2;h<s&&(r=Math.min(r,s-h-Vb))}r=Math.max(0,r);let o=Math.round((e.w+e.d)*1.1);for(let a=0;a<o;a++){let h=i(),u=Math.min(.6+i()*.6,.35+r*.5),d=new ws(u,0),c=1-h*.8;d.scale(1,Math.min(1,(.25+r)/(2*u)),1),d.translate((i()-.5)*e.w*c,-h*r*.7,(i()-.5)*e.d*c),d.deleteAttribute("uv"),n.push(d.index?d.toNonIndexed():d)}let l=new N(Fu(n),Xe("#a8968a",.9,{flatShading:!0}));return l.position.set(e.x,e.y-e.h/2-.3,e.z),l.castShadow=l.receiveShadow=!0,l}function zm(i,e=3.4,t=.2){let n=new De,s=6,r=0,o=0;for(let l=0;l<s;l++){let a=new N(new We(.16-l*.012,.2-l*.012,e/s+.05,8),nt(l%2?"#9c6b3f":"#b07d4c"));r+=t*.18*l,o+=e/s,a.position.set(r,o-e/s/2,0),a.rotation.z=-t*.3,n.add(a)}for(let l=0;l<7;l++){let a=new N(new Qt(.32,2.1,4,1),nt(l%2?"#3fae5a":"#5cc96a"));a.scale.z=.25,a.geometry.translate(0,1.05,0),a.position.set(r,o,0),a.rotation.set(0,l/7*Math.PI*2+i(),1.25+l%2*.25),n.add(a)}return zt(n)}function Xb(i){let e=new De,t=new N(new We(.05,.05,1.6,6),Xe("#3e3346"));t.position.y=.8,e.add(t);let n=new N(new it(.2,12,8),Un("#ffcf6a",3));if(n.position.y=1.7,e.add(n),i){let s=new Is("#ffb050",5,5,2);s.position.y=1.7,e.add(s)}return zt(e)}function qb(i){let e=new De;e.add(Ed(i,0,0,10,10,4,.2));for(let l=0;l<6;l++){let a=new N(new We(2.2-l*.18,2.4-l*.18,3,20),nt(l%2?"#f6f0e6":"#e0504a"));a.position.y=1.5+l*3,e.add(a)}let t=new N(new We(1.9,1.9,.4,20),Xe("#3e3346"));t.position.y=18.2,e.add(t);let n=new N(new it(1.1,16,12),Un("#fff1b0",4));n.position.y=19.5,e.add(n);let s=new N(new Qt(1.7,2,20),nt("#3e3346"));s.position.y=21.3,e.add(s);let r=new De;r.position.y=19.5,e.add(r);let o=new N(new Qt(5,40,24,1,!0),new et({color:"#fff0c0",transparent:!0,opacity:.05,blending:Mn,depthWrite:!1,side:kt}));return o.geometry.translate(0,-20,0),o.rotation.z=Math.PI/2-.08,r.add(o),e.userData.pivot=r,e}function Yb(i,e){let t=new Bo({color:"#fff3ea",emissive:"#f7b89c",emissiveIntensity:.25,fog:!1}),n=new De;for(let s=0;s<6;s++){let r=new N(new it(1,10,8),t);r.position.set((s-2.5)*1.3,Math.sin(s)*.4,i()*.6),r.scale.setScalar(1+i()*.9),n.add(r)}return n.scale.setScalar(e),n}function Fm(i){let e=Wc(11),t=new De;t.add(Hb());let n=Gb();t.add(n);let s=qb(e);s.position.set(-24,Qn+.1,-96),s.scale.setScalar(.62),t.add(s);for(let[a,h,u]of[[-45,-70,1.6],[70,-80,2],[-80,-40,1.2],[8,-95,1.4],[40,-60,1]]){let d=Ed(e,0,0,8,8,3,.2);d.position.set(a,Qn,h),d.scale.setScalar(u),d.castShadow=!1,t.add(d);let c=zm(e,5,.2);c.position.set(a+2,Qn+.6,h),c.scale.setScalar(u),t.add(c)}for(let[a,h,u,d]of[[-60,38,-150,4],[40,48,-170,5],[110,30,-130,3.5],[-120,26,-120,3]]){let c=Yb(e,d);c.position.set(a,h,u),t.add(c)}i.add(t),i.background=null,i.fog=new mo(Md.color,Md.near,Md.far);let r=new Vo("#ffe9cf","#3a7fa0",.9),o=new ji("#ffd7a0",3.2);o.castShadow=!0,o.shadow.mapSize.set(2048,2048),o.shadow.bias=-4e-4,o.shadow.normalBias=.03,Object.assign(o.shadow.camera,{left:-20,right:20,top:16,bottom:-16,near:1,far:90});let l=new ji("#8ec8ff",1.1);return l.position.set(26,10,-18),i.add(r,o,o.target,l),{ocean:n,sun:o,setIsles:n.userData.setIsles,follow(a,h){o.target.position.set(a,0,h),o.position.set(a-16,26,h+18)},update(a){n.material.uniforms.t.value=a,s.userData.pivot.rotation.y=a*.35}}}var Zb=["#c78a4e","#b87a42","#d49a5a"];function Om(i,e=[]){if(i.kind==="float")return Jb(i);if(i.kind==="bump")return jb(i);if(i.kind==="cog")return Qb(i);if(i.dark)return $b(i);let t=Wc(bd(i.id)),n=new De,s=i.y+i.h/2,r=i.y<1.2;if(i.kind==="light"){let l=Math.max(3,Math.floor(i.w/.8)),a=new st({color:"#ffe7a0",emissive:"#ffb84a",emissiveIntensity:.4,transparent:!0,opacity:.85,roughness:.2});for(let h=0;h<l;h++){let u=new N(new gt(i.w/l-.1,.14,i.d-.6),a);u.position.set(i.x-i.w/2+(h+.5)*i.w/l,s-.07,i.z),u.userData.y0=s-.07,n.add(u)}return n.userData.planks=n.children.slice(),n}r?n.add(Ed(t,i.x,i.z,i.w,i.d,2.4,Math.min(s-.75,Qn+.15),s-.3)):n.add(Wb(t,i,e));let o=new N(new gt(i.w+.5,.35,i.d+.5),nt("#7cc865"));if(o.position.set(i.x,s-.25,i.z),n.add(o),r){let l=new N(new gt(i.w+.2,Math.max(.1,s-.4-Qn),i.d+.2),Xe("#9a8476",.9));l.position.set(i.x,(s-.4+Qn)/2,i.z),n.add(l)}if(i.kind==="wood"){let l=Math.max(2,Math.floor(i.w/.62));for(let h=0;h<l;h++){let u=new N(new gt(i.w/l-.06,.16,i.d-.3),Xe(Zb[h%3],.7));u.position.set(i.x-i.w/2+(h+.5)*(i.w/l),s-.08+(t()-.5)*.02,i.z),n.add(u)}for(let h of[-1,1]){let u=new N(new gt(i.w,.22,.26),Xe("#8a5a33"));u.position.set(i.x,s-.1,i.z+h*(i.d/2-.1)),n.add(u)}let a=Math.floor(i.w/2.4);for(let h=0;h<=a;h++){let u=i.x-i.w/2+.2+h*(i.w-.4)/Math.max(1,a),d=new N(new We(.13,.16,.8,8),Xe("#7a4c2b",.85));d.position.set(u,s+.1,i.z-i.d/2-.22),n.add(d)}}else if(i.kind==="metal"){let l=new N(new gt(i.w-.1,.2,i.d-.1),Xe("#c99438",.45,{metalness:.3}));l.position.set(i.x,s-.1,i.z),n.add(l);for(let[a,h]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let u=new N(new it(.14,8,6),Xe("#7a5a2a",.5,{metalness:.3}));u.position.set(i.x+a*(i.w/2-.35),s,i.z+h*(i.d/2-.35)),n.add(u)}}else{let l=Math.max(1,Math.round(i.w/1.6)),a=Math.max(1,Math.round(i.d/1.6));for(let h=0;h<l;h++)for(let u=0;u<a;u++){let d=new N(new gt(i.w/l-.08,.18,i.d/a-.08),Xe(t()<.5?"#cbbca8":"#bfae98",.85));d.position.set(i.x-i.w/2+(h+.5)*i.w/l,s-.09+t()*.02,i.z-i.d/2+(u+.5)*i.d/a),n.add(d)}}for(let l=0;l<Math.min(40,i.w*2);l++){let a=t()<.5?-1:1,h=t()<.5,u=h?i.x+(t()-.5)*i.w:i.x+a*(i.w/2+.1),d=h?i.z+a*(i.d/2+.12):i.z+(t()-.5)*i.d,c=new N(new Qt(.12,.45,5),nt(t()<.5?"#6cbf55":"#8fd66e"));if(c.position.set(u,s+.05,d),c.rotation.z=(t()-.5)*.6,n.add(c),t()<.3){let f=new N(new it(.09,6,4),nt(["#ff8fb1","#fff27a","#ffffff"][l%3]));f.position.set(u+.1,s+.2,d),n.add(f)}}if(r&&i.w>=6&&i.d>=6){let l=i.z-i.d/2-.85,a=u=>!e.some(d=>d!==i&&Math.abs(d.x-u)<d.w/2+.9&&Math.abs(d.z-l)<d.d/2+.9),h=[[i.x-i.w/2+.8,"palm"],[i.x+i.w/2-.8,"lantern"]];for(let[u,d]of h){if(!a(u))continue;let c=new N(new We(.75,1,s-Qn+.1,8),Xe("#8f7464",.9,{flatShading:!0}));c.position.set(u,(s+Qn)/2-.1,l),n.add(c);let f=new N(new We(.8,.8,.25,8),nt("#7cc865"));f.position.set(u,s-.1,l),n.add(f);let m=d==="palm"?zm(t,2.8+t()*1,(t()-.5)*.6):Xb(!0);m.position.set(u,s,l),n.add(m)}}return zt(n)}function Bm(i){let e=new De;e.position.set(i.x,i.y,i.z);let t=new N(new We(i.r,i.r,.35,24),Xe("#e0aa48",.45,{metalness:.3}));e.add(t);let n=12;for(let o=0;o<n;o++){let l=new N(new gt(.4,.33,.45),Xe("#c99438",.45,{metalness:.3})),a=o/n*Math.PI*2;l.position.set(Math.cos(a)*(i.r+.15),0,Math.sin(a)*(i.r+.15)),l.rotation.y=-a,e.add(l)}let s=new N(new We(.5,.5,.45,12),Xe("#7a4c2b"));e.add(s);let r=new N(new We(.25,.25,Math.max(.2,i.y-Qn+.5),8),Xe("#6b5a4a"));return r.position.y=-(i.y-Qn)/2,e.add(r),zt(e)}function Gr(i,e,t,n=1){let s=new De,r=new N(new it(.11*n,12,10),new et({color:"#ffffff"}));r.scale.set(.85,1.15,.6),s.add(r);let o=new N(new it(.075*n,10,8),new et({color:"#1d1530"}));o.position.set(0,-.01,.045*n),o.scale.set(.8,1.1,.5),s.add(o);let l=new N(new it(.025*n,6,4),new et({color:"#ffffff"}));return l.position.set(.025*n,.04*n,.08*n),s.add(l),s.position.set(i,e,t),s}function km(i,e,t,n){let s=new et({color:n});for(let r of[-1,1]){let o=new N(new Zn(.06,12),s);o.position.set(r*.25,e,t),o.rotation.y=r*.5,i.add(o)}}function Hm(){let i=new De,e=new De;i.add(e);let t=dn(new N(new it(.42,20,16),nt("#ffb83a")));t.scale.set(1,1.05,.95),t.position.y=.55,e.add(t);let n=new N(new it(.3,16,12),nt("#fff0c8"));n.scale.set(1,1,.5),n.position.set(0,.48,.24),e.add(n);let s=dn(new N(new it(.44,24,18),nt("#ffe7b0")));s.position.y=1.22,e.add(s),s.add(Gr(-.15,.04,.37),Gr(.15,.04,.37)),km(s,-.1,.37,"#ff9a7a");let r=new De;r.position.y=1.62,e.add(r);let o=Un("#ffcf3a",1.6);for(let d=0;d<7;d++){let c=new N(new Qt(.075,.32,6),o),f=(d-3)*.33;c.position.set(Math.sin(f)*.3,Math.cos(f)*.1+.08-.1,-.05),c.rotation.z=-f,r.add(c)}let l=dn(new N(new Dt(.33,.08,8,20),nt("#e8442f")));l.rotation.x=Math.PI/2,l.position.y=.86,e.add(l);let a=new N(new gt(.16,.42,.06),nt("#e8442f"));a.position.set(.18,.68,-.34),a.rotation.set(.5,0,-.3),e.add(a);for(let d of[-1,1]){let c=dn(new N(new Ts(.09,.28,4,8),nt("#ffb83a")));c.position.set(d*.44,.6,.05),c.rotation.z=d*.6,e.add(c)}let h=new N(new We(.035,.035,1.1,6),Xe("#6b4a2e"));h.position.set(.58,.75,.18),h.rotation.z=-.25,e.add(h);let u=new N(new Ti(.17,1),Un("#fff0a0",2.5));u.position.set(.72,1.32,.18),e.add(u);for(let d of[-1,1]){let c=dn(new N(new it(.15,10,8),nt("#8a4a24")));c.scale.set(1,.6,1.3),c.position.set(d*.18,.08,.05),e.add(c)}return i.userData={body:e,orb:u,crown:r,head:s,color:"#ffc94a"},zt(i)}function Gm(){let i=new De,e=new De;i.add(e);let t=[];for(let u=0;u<=12;u++){let d=u/12;t.push(new pe(.5*Math.pow(1-d,.55)*(1+.15*Math.sin(d*3))+.02,d*1.2))}let n=dn(new N(new Fo(t,24),nt("#2fb6d6")),.04);n.position.y=.05,e.add(n);let s=new N(new Dt(.5,.06,8,24),nt("#e6fbff"));s.rotation.x=Math.PI/2,s.position.y=.1,e.add(s);let r=dn(new N(new it(.4,24,18),nt("#d8f6ff")));r.position.y=1.18,e.add(r),r.add(Gr(-.14,.02,.34),Gr(.14,.02,.34)),km(r,-.11,.33,"#ff9fb4");let o=dn(new N(new it(.47,24,16,0,Math.PI*2,0,Math.PI*.62),nt("#1f93c0")),.04);o.position.y=1.2,o.rotation.x=-.35,e.add(o);let l=dn(new N(new Dt(.18,.07,8,16,Math.PI*1.5),nt("#e6fbff")));l.position.set(0,1.72,-.12),l.rotation.set(0,Math.PI/2,.6),e.add(l);for(let u of[-1,1]){let d=dn(new N(new Ts(.085,.26,4,8),nt("#2fb6d6")));d.position.set(u*.42,.62,.08),d.rotation.z=u*.7,e.add(d)}let a=new N(new We(.08,.2,.26,14),new st({color:"#ffd25a",roughness:.35,metalness:.3,emissive:"#5fe6ff",emissiveIntensity:.4}));a.position.set(-.64,.48,.22),e.add(a);let h=new N(new Qt(.1,.22,8),nt("#ff9fb4"));return h.position.set(.2,1.45,.3),h.rotation.z=-.6,e.add(h),i.userData={body:e,bell:a,head:r,color:"#5fe6ff"},zt(i)}function Vm(i){let e=new De,t=new De;t.rotation.y=Math.PI/2,e.add(t);let n=i.shield==="tide"?"#2fb6d6":"#f0a030",s=dn(new N(new it(.55,16,10,0,Math.PI*2,0,Math.PI/2),nt(n)));s.scale.y=.8,s.position.y=.35,t.add(s);let r=new N(new We(.5,.45,.2,16),nt("#e8603a"));r.position.y=.3,t.add(r);let o=new N(new Dt(.16,.04,6,12),Xe("#e2b04a",.4,{metalness:.3}));o.position.set(0,.85,-.1),t.add(o);for(let l of[-1,1]){let a=dn(new N(new it(.2,10,8),nt("#ff7a4a")));a.scale.set(1,.7,1.3),a.position.set(l*.6,.35,.35),t.add(a)}t.add(Gr(-.16,.6,.38,1.1),Gr(.16,.6,.38,1.1));for(let l=0;l<6;l++){let a=new N(new We(.03,.03,.45,4),Xe("#5a3a3a")),h=l<3?-1:1;a.position.set(h*.45,.15,-.2+l%3*.2),a.rotation.z=h*.9,t.add(a)}return e.scale.setScalar(1.15),e.userData.spinPart=o,zt(e)}function Wm(i){let e=new N(new Pn(.55,.72,32),new et({color:i,transparent:!0,opacity:.75,depthWrite:!1}));return e.rotation.x=-Math.PI/2,e}var Kb={uniforms:{tDiffuse:{value:null}},vertexShader:`varying vec2 vUv;
void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`uniform sampler2D tDiffuse; varying vec2 vUv;
void main(){ vec4 c = texture2D(tDiffuse,vUv);
  float v = smoothstep(1.05, .35, length(vUv-.5)*1.25); c.rgb *= mix(.74,1.,v);
  c.rgb *= vec3(1.025,1.0,.975); gl_FragColor = c; }`};function Xm(i,e,t,{quality:n}={}){i.toneMapping=Ls,i.toneMappingExposure=1.05,i.shadowMap.enabled=!0,i.shadowMap.type=Ps;let s=new Hc(i);s.addPass(new Gc(e,t));let r=new kr(new pe(640,360),.4,.45,1);s.addPass(r),s.addPass(new Vc),s.addPass(new Br(Kb));let o=n==="low"?0:n==="med"?1:2,l=!!n,a=0,h=0,u=0,d=()=>{i.shadowMap.enabled=o>=1,e.traverse(c=>{c.material&&c.isMesh&&(c.material.needsUpdate=!0)})};return o<2&&d(),{get level(){return o},setSize(c,f){s.setSize(c,f),r.resolution.set(Math.max(1,c/2),Math.max(1,f/2))},render(c,f){!l&&o>0&&(u||(u=f),a++,c>1/45&&h++,f-u>3e3&&(a>30&&h/a>.5&&(o--,d()),a=0,h=0,u=f)),o>=2?s.render(c):i.render(e,t)}}}function qm(){let i=new De,e="#55638a",t="#e2b04a",n=dn(new N(new We(1.25,1.45,.7,20),nt("#3e4868")),.06);n.position.y=.35,i.add(n);let s=dn(new N(new it(1.15,24,18),nt(e)),.06);s.scale.set(1,.95,.9),s.position.y=1.35,i.add(s);let r=new N(new Dt(1.08,.12,8,28),nt(t));r.rotation.x=Math.PI/2,r.position.y=1.1,i.add(r);let o=new N(new it(.62,18,14),nt("#2a2f48"));o.scale.set(1.2,.7,.5),o.position.set(0,1.55,.78),i.add(o);let l=Un("#ff4da6",3);for(let d of[-1,1]){let c=new N(new it(.14,12,8),l);c.scale.set(1.3,.7,.6),c.position.set(d*.28,1.6,1.02),i.add(c)}for(let d of[-1,1]){let c=dn(new N(new Ts(.28,.8,6,10),nt(e)),.05);c.position.set(d*1.35,1.15,.15),c.rotation.z=d*.5,i.add(c);let f=dn(new N(new it(.36,12,10),nt(t)),.05);f.position.set(d*1.7,.6,.35),i.add(f);let m=new N(new We(.05,.05,1.2,6),Xe("#c9c2b0",.5));m.position.set(d*.75,2.5,-.2),m.rotation.z=-d*.35,i.add(m);let y=new N(new it(.11,8,6),Un("#a8f6ff",3));y.position.set(d*.97,3.05,-.2),i.add(y)}let a=new N(new Dt(.85,.16,6,14),nt(t));a.position.set(0,1.5,-1.05),i.add(a);let h=new N(new it(.42,18,14),Un("#ff4da6",3.5));h.position.set(0,2.25,0),i.add(h);let u=nt("#c8cfe6");for(let d=0;d<6;d++){let c=d/6*Math.PI*2,f=new N(new it(.38+d%2*.12,10,8),u);f.position.set(Math.cos(c)*.75,2.55+d%2*.12,Math.sin(c)*.6),i.add(f)}return i.userData={gear:a,core:h},zt(i)}function Ym(i,e=0){let t=Wc(bd("wall")),n=new De,s=i.xMax-i.xMin+1.2,r=i.yMax+.6,o=r-(e-.1),l=(i.xMin+i.xMax)/2,a=r-o/2,h=i.z-.35,u=Math.max(2,Math.round(o/.7)),d=1.2;for(let c=0;c<u;c++){let f=c%2?d/2:0;for(let m=-s/2-f;m<s/2;m+=d){let y=Math.max(-s/2,m),p=Math.min(s/2,m+d);if(p-y<.2)continue;let g=new N(new gt(p-y-.06,o/u-.06,.45),Xe(["#b5a593","#a8988a","#c2b3a0"][Math.floor(t()*3)],.9));g.position.set(l+(y+p)/2,a-o/2+(c+.5)*o/u,h),n.add(g)}}for(let c=0;c<5;c++){let f=new N(new it(.25,6,4),nt("#5cb85a"));f.scale.set(1.4,.6,.6),f.position.set(l+(t()-.5)*s,a+o/2-t()*.6,h+.2),n.add(f)}return zt(n)}var mi=2.6;function Zm(i,e){let t=new De;t.position.set(i.x,e,i.z);let n=i.d>=i.w?"z":"x",s=Math.max(i.w,i.d),r=Math.min(i.w,i.d),o=(u,d,c,f,m=0,y=0,p=0)=>{let g=new N(n==="z"?new gt(u,d,c):new gt(c,d,u),f);return g.position.set(n==="z"?m:p,y,n==="z"?p:m),t.add(g),g},l=(u,d,c=.18)=>{for(let f of[-1,1]){let m=new N(new We(c,c*1.15,u,8),d);m.position.set(n==="z"?0:f*s/2,u/2,n==="z"?f*s/2:0),t.add(m)}};if(t.userData.kind=i.kind,i.kind==="rail"){let u=Xe("#8a5a33"),d=Math.max(2,Math.round(s/1.6));for(let c=0;c<=d;c++){let f=new N(new We(.1,.12,1.1,6),u),m=-s/2+c*s/d;f.position.set(n==="z"?0:m,.55,n==="z"?m:0),t.add(f)}return o(.12,.12,s,u,0,1.05),o(.1,.1,s,u,0,.6),zt(t)}if(i.kind==="gate"){l(mi-.2,Xe("#b7aa9a",.85),.28);for(let f of[-1,1]){let m=new N(new it(.3,10,8),Xe("#d9a441",.45,{metalness:.3}));m.position.set(n==="z"?0:f*s/2,mi-.05,n==="z"?f*s/2:0),t.add(m)}let u=new De;t.add(u);let d=Xe("#d9a441",.45,{metalness:.3}),c=Math.max(3,Math.round(s/.55));for(let f=1;f<c;f++){let m=new N(new We(.07,.07,mi,6),d),y=-s/2+f*s/c;m.position.set(n==="z"?0:y,mi/2,n==="z"?y:0),u.add(m)}for(let f of[.5,mi-.3]){let m=new N(n==="z"?new gt(.16,.16,s):new gt(s,.16,.16),d);m.position.y=f,u.add(m)}return t.userData.slide=u,zt(t)}if(i.kind==="sunGate"||i.kind==="tideGate"){let u=i.kind==="sunGate"?"#ffc94a":"#5fe6ff";l(mi,nt(i.kind==="sunGate"?"#f0a030":"#2fb6d6"),.16);let d=o(.06,mi-.2,s-.3,new st({color:u,emissive:u,emissiveIntensity:.9,transparent:!0,opacity:.38,depthWrite:!1,side:kt}),0,mi/2),c=new N(i.kind==="sunGate"?new xn(.32):new Dt(.26,.08,8,16),Un(u,2.2));return c.position.set(0,mi+.35,0),t.add(c),t.userData.curtain=d,t.userData.sigil=c,t}if(i.kind==="clock"||i.kind==="maze"){let u=i.kind==="clock",d=u?3.4:1.5,c=u?Xe("#d9c7a3",.85):Xe("#c99438",.5,{metalness:.3}),f=i.hole?[i.hole[0]-i.z,i.hole[1]-i.z]:null,m=(p,g,S,T)=>{g-p<.02||o(r+(u?.2:.1),T-S,g-p,c,0,(S+T)/2,(p+g)/2)};f?(m(-s/2,f[0],0,d),m(f[1],s/2,0,d),m(f[0],f[1],.75,d)):m(-s/2,s/2,0,d);let y=Xe(u?"#8a5a33":"#7a4c2b");if(o(r+.3,.16,s,y,0,d+.08),f){let p=new N(new Dt(Math.max(.3,(f[1]-f[0])/2),.07,6,14,Math.PI),Xe("#7a4c2b"));if(n==="z"?(p.rotation.y=Math.PI/2,p.position.set(r/2+.12,.72-.35,(f[0]+f[1])/2)):p.position.set((f[0]+f[1])/2,.37,r/2+.12),t.add(p),i.jam){let g=new N(new We(.42,.42,.22,10),Xe("#e0aa48",.45,{metalness:.3}));g.rotation.z=Math.PI/2,g.position.set(n==="z"?0:(f[0]+f[1])/2,.4,n==="z"?(f[0]+f[1])/2:0),t.add(g),t.userData.jamGear=g}}if(u){let p=new N(new Zn(1.1,32),Xe("#fff6e0",.6));p.rotation.y=Math.PI/2,p.position.set(-r/2-.12,2.15,1.7),t.add(p);let g=new N(new Dt(1.1,.09,8,32),Xe("#d9a441",.45,{metalness:.3}));g.rotation.y=Math.PI/2,g.position.copy(p.position),t.add(g);let S=new N(new gt(.05,.85,.09),Xe("#2a2440"));S.position.set(p.position.x-.04,2.15,1.7),t.add(S),t.userData.hand=S}return zt(t)}if(i.kind==="turn"){let u=new N(new We(.3,.35,1.7,10),Xe("#7a4c2b"));u.position.y=.85,t.add(u);let d=new De;t.add(d);let c=new N(new gt(.35,1.1,s),Xe("#c99438",.5,{metalness:.3}));c.position.y=.75,d.add(c);for(let f of[-1,1]){let m=new N(new it(.22,10,8),nt("#5fe6ff"));m.position.set(0,.75,f*s/2),d.add(m)}return t.userData.bar=d,zt(t)}if(i.kind==="rock"){let u=Wc(bd(i.id||"rock")),d=Xe("#8d8478",.95),c=Xe("#6c645b",.95),f=4;for(let y=0;y<f;y++){let p=.75-y*.12,g=new N(new ws(p,0),y%2?c:d);g.position.set((u()-.5)*.3,.55+y*.75,(u()-.5)*.6),g.scale.set(1.1,.9,1.5-y*.12),g.rotation.set(u()*3,u()*3,u()*3),t.add(g)}let m=new N(new xn(.18,0),Un("#ffd452",1.6));return m.position.set(-.6,1.4,.5),t.add(m),zt(t)}if(i.kind==="ice"){let u=new st({color:"#c8f6ff",emissive:"#3ac8ff",emissiveIntensity:.3,transparent:!0,opacity:.85,roughness:.1,flatShading:!0}),d=Math.max(2,Math.round(s/1.1));for(let c=0;c<d;c++){let f=new N(new Ti(.75,0),u),m=-s/2+(c+.5)*s/d;f.scale.set(.7,1.7+c%2*.35,.9),f.position.set(n==="z"?0:m,1.1,n==="z"?m:0),f.rotation.y=c,t.add(f)}return t}l(mi,Xe("#4a4060",.8),.2);let a=new st({color:"#2b2340",emissive:"#4a2c9a",emissiveIntensity:.25,transparent:!0,opacity:.8,roughness:1,depthWrite:!1}),h=[];for(let u=0;u<9;u++){let d=new N(new it(.42+u%3*.1,10,8),a),c=-s/2+.4+u*.37%1*(s-.8);d.position.set(n==="z"?0:c,.4+u%4*.6,n==="z"?c:0),t.add(d),h.push(d)}for(let u of[-.25,.25]){let d=new N(new it(.08,8,6),Un("#c8a0ff",3));d.position.set(n==="z"?.5:u,1.6,n==="z"?u:.5),t.add(d)}return t.userData.puffs=h,t}function Jb(i){let e=new De,t=i.y+i.h/2,n=new N(new gt(i.w,.9,i.d),Xe("#c48a4b"));n.position.set(i.x,t-.45,i.z),e.add(n);for(let r of[t-.14,t-.8]){let o=new N(new gt(i.w+.04,.1,i.d+.04),Xe("#7a4c2b"));o.position.set(i.x,r,i.z),e.add(o)}for(let r of[-1,1]){let o=new N(new gt(.12,.85,i.d+.04),Xe("#8a5a33"));o.position.set(i.x+r*(i.w/2-.06),t-.45,i.z),e.add(o)}let s=new N(new Dt(.28,.09,8,16),nt("#e0504a"));return s.position.set(i.x,t-.45,i.z+i.d/2+.05),e.add(s),zt(e)}function $b(i){let e=new De,t=new st({color:"#cfc6ff",emissive:"#7a5cff",emissiveIntensity:.25,transparent:!0,opacity:.25,roughness:.6,depthWrite:!1}),n=new N(new gt(i.w,i.h,i.d),t);n.position.set(i.x,i.y,i.z),e.add(n);let s=new N(new Pn(.3,.42,6),new et({color:"#ffd452",transparent:!0,opacity:.4,depthWrite:!1}));return s.rotation.x=-Math.PI/2,s.position.set(i.x,i.y+i.h/2+.02,i.z),e.add(s),e.userData={mat:t,rune:s,slab:n},e}function Km(i,e){let t=new De;t.position.set(i.x,e,i.z);let n=new N(new We(.55,.65,.3,12),Xe("#b7aa9a",.85));n.position.y=.15,t.add(n);let s=new N(new We(.35,.35,1.1,12),Xe("#d9a441",.45,{metalness:.3}));s.position.y=.85,t.add(s);let r=new N(new Dt(.36,.06,6,14),Xe("#e0504a",.6));r.position.set(0,1.55,0),r.rotation.x=Math.PI/2,t.add(r);let o=new N(new We(.08,.1,.7,8),Xe("#c99438",.45));o.position.set(.45,1.05,0),o.rotation.z=Math.PI/2,t.add(o);let l=new N(new it(.16,12,8),Un("#5fe6ff",1));return l.position.y=1.55,t.add(l),t.userData={wheel:r,gem:l},zt(t)}function Jm(i,e){let t=new De;t.position.set(i.x,e,i.z);let n=Xe("#7a4c2b");for(let l of[-1,1]){let a=new N(new We(.08,.1,1.9,6),n);a.position.set(l*.55,.95,0),t.add(a)}let s=new N(new gt(1.3,.12,.14),n);s.position.y=1.9,t.add(s);let r=new De;r.position.y=1.85,t.add(r);let o=new N(new We(.18,.42,.6,16,1,!0),new st({color:"#e2b04a",roughness:.35,metalness:.3,emissive:"#ffb000",emissiveIntensity:0,side:kt}));return o.position.y=-.32,r.add(o),t.userData={pivot:r,bell:o},zt(t)}var Sd=i=>i===0?Math.PI/4:-Math.PI/4;function $m(i,e,t){let n=new De;n.position.set(i.x,t,i.z);let s=new N(new We(.55,.65,.3,14),Xe("#d9a441",.45,{metalness:.3}));s.position.y=.15,n.add(s);let r=new De;r.position.y=.3,n.add(r);let o=new N(new gt(1.3,1.7,.14),Xe("#7a4c2b"));o.position.y=e-t-.3,r.add(o);let l=new N(new gt(1.1,1.5,.16),new st({color:"#e8f8ff",roughness:.05,metalness:.6,emissive:"#9fdcff",emissiveIntensity:.25}));return l.position.copy(o.position),r.add(l),r.rotation.y=Sd(i.o),n.userData={turn:r},zt(n)}function Td(i,e,t,n){let s=new De;s.position.set(i.x,t,i.z);let r=new N(new We(.4,.55,e-t-.4,10),Xe(n?"#6a6080":"#b7aa9a",.85));r.position.y=(e-t-.4)/2,s.add(r);let o=new N(new xn(.45,0),new st({color:n?"#c8a0ff":"#fff3b0",emissive:n?"#8a3cff":"#ffb000",emissiveIntensity:.6,roughness:.2}));return o.scale.y=1.4,o.position.y=e-t,s.add(o),s.userData={gem:o},zt(s)}function jm(i,e){let t=new De;t.position.set(i.padX,e+.04,i.padZ);let n=new N(new We(.85,.95,.12,24),Xe("#d9a441",.4,{metalness:.3}));t.add(n);let s=new N(new Pn(.35,.6,24),new et({color:"#ffd452",transparent:!0,opacity:.85}));s.rotation.x=-Math.PI/2,s.position.y=.07,t.add(s);for(let r=0;r<8;r++){let o=new N(new Qt(.08,.3,4),nt("#ffcf3a")),l=r/8*Math.PI*2;o.position.set(Math.cos(l)*.75,.1,Math.sin(l)*.75),o.rotation.set(Math.PI/2,0,-l+Math.PI/2),t.add(o)}return t}function Qm(){let i=new De,e=new N(new Pn(.85,1,40),new et({color:"#ff4da6",transparent:!0,opacity:.85,depthWrite:!1,side:kt}));e.rotation.x=-Math.PI/2,i.add(e);let t=new N(new Zn(1,40),new et({color:"#ff4da6",transparent:!0,opacity:.25,depthWrite:!1}));t.rotation.x=-Math.PI/2,t.position.y=.01,i.add(t);let n=new N(new Qt(.3,.6,4),Un("#ff4da6",2));return n.rotation.x=Math.PI,n.position.y=3.2,i.add(n),i.userData={ring:e,fill:t,arrow:n},i.visible=!1,i}function jb(i){let e=new De,t=i.y+i.h/2,n=new it(1,24,12,0,Math.PI*2,0,Math.PI/2),s=new N(n,new st({color:"#5fd6e8",emissive:"#1f8fb0",emissiveIntensity:.35,transparent:!0,opacity:.82,roughness:.15}));s.scale.set(i.w/2,1,i.d/2+.3),s.position.set(i.x,t-1,i.z),e.add(s);let r=new N(new We(1,1,.06,28),new st({color:"#bdf3fb",emissive:"#5fd6e8",emissiveIntensity:.15,transparent:!0,opacity:.75}));return r.scale.set(i.w/2*.72,1,i.d/2*.8),r.position.set(i.x,t+.01,i.z),e.add(r),e.userData={body:s,cap:r},e}function e0(i=34){let e=new De,t=new Sr;t.moveTo(-9,-2),t.bezierCurveTo(-5,-1,-4,3.5,-1.6,5.2),t.bezierCurveTo(-.4,6,1.4,5.6,1.8,4.4),t.bezierCurveTo(1.9,3.8,1.2,3.6,.7,3.9),t.bezierCurveTo(.2,3.2,.6,1.2,1.6,-2),t.lineTo(-9,-2);let n=new zo(t,{depth:i,bevelEnabled:!1,curveSegments:18});n.translate(0,0,-i/2);let s=n.attributes.position,r=new Float32Array(s.count*3),o=new Pe("#0f5c86"),l=new Pe("#5fe6e0"),a=new Pe;for(let c=0;c<s.count;c++)a.copy(o).lerp(l,ca.clamp((s.getY(c)+2)/7,0,1)),r.set([a.r,a.g,a.b],c*3);n.setAttribute("color",new Ft(r,3));let h=new N(n,new st({vertexColors:!0,roughness:.25,emissive:"#0b4a66",emissiveIntensity:.25,transparent:!0,opacity:.93}));h.castShadow=!0,e.add(h);let u=new st({color:"#ffffff",emissive:"#cdf6ff",emissiveIntensity:.5,roughness:.6}),d=[];for(let c=0;c<28;c++){let f=-i/2+(c+.5)*i/28,m=new N(new Ti(.55+c%3*.12,0),u);m.position.set(1.4,4.6,f),e.add(m),d.push(m);let y=new N(new Ti(.7,0),u);y.position.set(1.8,-.5,f+.4),y.scale.y=.5,e.add(y),d.push(y)}return e.userData={foam:d},e}function Qb(i){let e=new De,t=i.y+i.h/2,n=Math.min(i.w,3)/2,s=new De;s.position.set(i.x,t-.18,i.z),e.add(s);let r=new N(new We(n,n,.36,24),Xe("#e0aa48",.45,{metalness:.3}));s.add(r);for(let l=0;l<10;l++){let a=new N(new gt(.38,.34,.42),Xe("#c99438",.45,{metalness:.3})),h=l/10*Math.PI*2;a.position.set(Math.cos(h)*(n+.14),0,Math.sin(h)*(n+.14)),a.rotation.y=-h,s.add(a)}let o=new N(new We(.35,.35,.42,10),Xe("#7a4c2b"));return s.add(o),e.userData={spin:s,top:t},zt(e)}function t0(i){let e=new De;e.position.set(i.x,i.y,i.z);let t=Xe("#d9a441",.4,{metalness:.3}),n=new N(new We(.5,.6,.3,12),Xe("#7a4c2b"));n.position.y=.15,e.add(n);let s=new De;s.position.y=1.2,e.add(s);let r=new N(new We(.1,.1,1.2,8),t);r.position.y=-.4,s.add(r);for(let o of[-1,1]){let l=new N(new Dt(.42,.11,8,18),t);l.position.set(o*.5,.35,0),s.add(l)}return e.userData={turn:s},zt(e)}function n0(i){let e=new De;e.position.set(i.x,i.y,i.z);let t=new N(new We(i.r+.12,i.r+.2,.12,24),Xe("#7a4c2b"));t.position.y=.04,e.add(t);let n=new N(new We(i.r,i.r,.14,24),Xe("#d9a441",.4,{metalness:.3}));n.position.y=.12,e.add(n);let s=new N(new Pn(i.r*.55,i.r*.75,24),new et({color:"#ffd452",transparent:!0,opacity:.5}));return s.rotation.x=-Math.PI/2,s.position.y=.2,e.add(s),e.userData={top:n,ring:s},zt(e)}function i0(i){let e=new De;e.position.set(i.x,i.y,i.z);let t=new st({color:"#4a4766",roughness:1,emissive:"#2a2040",emissiveIntensity:.3,flatShading:!0}),n=[[0,0,0,1.3],[-1.1,-.2,.3,.95],[1.1,-.1,-.2,1],[.3,.7,.2,.9],[-.4,-.5,-.8,.8],[.5,-.4,.9,.85]];for(let[r,o,l,a]of n){let h=new N(new Ti(a,1),t);h.position.set(r,o,l),e.add(h)}let s=new N(new We(.06,.02,2.2,5),new et({color:new Pe("#fff6a0").multiplyScalar(2.5),toneMapped:!1}));s.position.set(.3,-1.9,.2),s.rotation.z=.25,s.visible=!1,e.add(s);for(let r of[-.35,.35]){let o=new N(new it(.11,8,6),Un("#ff4da6",2.5));o.position.set(r,.05,1.25),e.add(o)}return e.userData={bolt:s},e}function s0(){let i=new De,e=new N(new Qt(1.15,.35,4,1),new st({color:"#ffcf4a",emissive:"#ff9f1a",emissiveIntensity:.25,roughness:.6,side:kt,flatShading:!0}));e.scale.set(1.35,1,1),e.rotation.x=-.25,e.position.y=2.5,i.add(e);let t=new N(new We(.03,.03,2.3,5),Xe("#7a4c2b"));t.rotation.z=Math.PI/2,t.position.y=2.25,i.add(t);for(let s of[-.9,.9]){let r=new N(new We(.015,.015,1.4,4),Xe("#e8d3a0"));r.position.set(s*.5,1.6,0),r.rotation.z=-s*.5,i.add(r)}let n=new N(new gt(.08,.02,1.2),nt("#e0504a"));return n.position.set(0,2.2,-1),i.add(n),i.visible=!1,i}function r0(){let i=new De,e=new N(new We(1,1,1,20,1,!0),new et({color:"#9cf6ff",transparent:!0,opacity:.18,blending:Mn,depthWrite:!1,side:kt}));e.position.y=.5,i.add(e);let t=[];for(let n=0;n<4;n++){let s=new N(new Dt(1,.05,6,24),new et({color:"#e8fdff",transparent:!0,opacity:.7,blending:Mn,depthWrite:!1}));s.rotation.x=Math.PI/2,i.add(s),t.push(s)}return i.userData={tube:e,rings:t},i.visible=!1,i}function wd(){let i=new De,e=new N(new it(.5,16,10,0,Math.PI*2,0,Math.PI/2),nt("#4fae5c"));e.scale.set(1,.7,1.15),i.add(e);let t=new N(new Dt(.5,.06,6,20),nt("#d9c27a"));t.rotation.x=Math.PI/2,t.scale.set(1,1.15,1),i.add(t);for(let r=0;r<5;r++){let o=new N(new Zn(.12,6),nt("#3a8a48")),l=r/5*Math.PI*2;o.position.set(Math.cos(l)*.25,.3,Math.sin(l)*.28),o.lookAt(o.position.clone().multiplyScalar(3)),i.add(o)}let n=new N(new it(.2,12,10),nt("#8fd18a"));n.position.set(.62,.12,0),i.add(n);for(let r of[-.08,.08]){let o=new N(new it(.035,6,4),new et({color:"#1d1530"}));o.position.set(.78,.18,r),i.add(o)}let s=[];for(let[r,o]of[[.3,.5],[.3,-.5],[-.35,.45],[-.35,-.45]]){let l=new N(new it(.16,8,6),nt("#8fd18a"));l.scale.set(1.4,.35,.7),l.position.set(r,.02,o),i.add(l),s.push(l)}return i.userData={flips:s},zt(i)}function Ad(){let i=new De,e=new N(new it(.3,14,10),nt("#ffffff"));e.scale.set(1.5,.9,.9),i.add(e);let t=new N(new it(.2,12,10),nt("#ffffff"));t.position.set(.45,.22,0),i.add(t);let n=new N(new Qt(.07,.28,6),nt("#ffb52e"));n.rotation.z=-Math.PI/2,n.position.set(.72,.2,0),i.add(n);for(let o of[-.09,.09]){let l=new N(new it(.035,6,4),new et({color:"#1d1530"}));l.position.set(.58,.3,o),i.add(l)}let s=new N(new Qt(.14,.3,4),nt("#9aa3b5"));s.rotation.z=Math.PI/2,s.position.set(-.55,.05,0),i.add(s);let r=[];for(let o of[-1,1]){let l=new De;l.position.set(0,.12,o*.2);let a=new N(new gt(.4,.04,.75),nt("#c8ced8"));a.position.z=o*.38,l.add(a);let h=new N(new gt(.25,.045,.2),nt("#3a3f4a"));h.position.z=o*.72,l.add(h),i.add(l),r.push([l,o])}return i.userData={wings:r},zt(i)}function o0(i){let e=new De;e.position.y=i;let t=Xe("#8a5a33"),n=Xe("#d9a441",.45,{metalness:.3}),s=new N(new We(.62,.68,.14,16),t);s.position.y=.07,e.add(s);let r=new De;e.add(r);for(let h=0;h<10;h++){if(h===0||h===1)continue;let u=h/10*Math.PI*2,d=new N(new We(.03,.03,1.1,5),n);d.position.set(Math.cos(u)*.58,.68,Math.sin(u)*.58),r.add(d)}let o=new N(new it(.6,16,8,0,Math.PI*2,0,Math.PI/2),n);o.position.y=1.22,o.scale.y=.5,e.add(o);let l=new N(new Dt(.1,.03,6,12),n);l.position.y=1.6,e.add(l);let a=new De;a.position.set(Math.cos(0)*.58,0,Math.sin(0)*.58),e.add(a);for(let h of[0,.63]){let u=new N(new We(.03,.03,1.1,5),n);u.position.set(Math.cos(h)*.58-.58,.68,Math.sin(h)*.58),a.add(u)}return e.userData={door:a,bars:r},zt(e)}var yt=i=>document.getElementById(i),nh=new URLSearchParams(location.search),Yr=nh.get("mode")==="tv";document.body.className=Yr?"tv":"solo";var R0="coastal",a0=Number(nh.get("ch")),Jc=[1,2,3].includes(a0)?a0:1,l0=(window.__COOP_REF__||"").trim(),C0=/^[0-9a-f]{7,40}$/.test(l0)?`?ref=${l0}`:"",eE=i=>`/game-assets/public/coop-assets/${i}${C0}`,tE=i=>`/game-assets/public/coop-audio/${i}.mp3${C0}`,Et=Nm({voiceUrl:tE}),Ma=-1;function Zd(){if(Et.unlock()){let i=yt("sound");i&&(i.textContent="\u{1F50A}",i.setAttribute("aria-pressed","true")),Et.preloadChapter((he==null?void 0:he.chapter)||1),he!=null&&he.voiceId&&Ma!==he.event&&(Ma=he.event,Et.speak(he.voiceId,he.speaker))}}window.CPCoopSound=Zd;yt("sound")&&(yt("sound").onclick=()=>{Et.isEnabled()?(Et.setEnabled(!1),yt("sound").textContent="\u{1F507}",yt("sound").setAttribute("aria-pressed","false")):Zd()});var Ht=new go,Bs=new Jt(40,16/9,.3,400),Vr=new Lc({antialias:!0,powerPreference:"high-performance"});yt("world").appendChild(Vr.domElement);var Bd=Fm(Ht),kd=Xm(Vr,Ht,Bs,{quality:nh.get("quality")||""}),Tt={stone:new st({color:"#b7aa9a",roughness:.85}),ruler:new st({color:"#f2c144",roughness:.38}),metal:new st({color:"#8a9ab0",roughness:.5,metalness:.3}),brass:new st({color:"#e6b842",roughness:.4,metalness:.3}),brassOn:new st({color:"#6effb0",emissive:"#22aa66",emissiveIntensity:.9}),spring:new st({color:"#5ce8ff",emissive:"#1e90b8",emissiveIntensity:.65,roughness:.25}),glass:new st({color:"#c8f6ff",emissive:"#3ac8ff",emissiveIntensity:.35,transparent:!0,opacity:.82,roughness:.1,flatShading:!0}),fuse:new st({color:"#ffd94a",emissive:"#ff9d00",emissiveIntensity:1.2}),crystalOff:new st({color:"#ffd452",emissive:"#e69500",emissiveIntensity:.9,roughness:.2}),crystalOn:new st({color:"#fff3b0",emissive:"#ffc23a",emissiveIntensity:3.2,roughness:.2}),mote:new st({color:"#fff08a",emissive:"#ffbb22",emissiveIntensity:2.2,roughness:.15}),peg:new st({color:"#46586e",roughness:.75}),socket:new et({color:"#ffd452",transparent:!0,opacity:.88}),goalLock:new st({color:"#b39a7a",roughness:.6}),goalOpen:new st({color:"#b8fff0",emissive:"#2fe0b0",emissiveIntensity:3}),latch:new st({color:"#e08e36",emissive:"#7a4200",emissiveIntensity:.32,roughness:.4}),latchPin:new st({color:"#68e8ff",emissive:"#1a9ab8",emissiveIntensity:.95}),latchDone:new st({color:"#52e088",emissive:"#18964c",emissiveIntensity:.9}),suction:new et({color:"#5ce8ff",transparent:!0,opacity:.24,side:kt,depthWrite:!1}),shadow:new et({color:"#060c14",transparent:!0,opacity:.36,depthWrite:!1})},nE=new Zn(.48,16);function Hd(i=1){let e=new N(nE,Tt.shadow);return e.rotation.x=-Math.PI/2,e.scale.setScalar(i),Ht.add(e),e}var iE=[Hd(1),Hd(1)],Gd=Hd(3.1);Gd.visible=!1;var sE=new Uc,ls=[new De,new De],ba=[new De,new De],Kd=[Hm(),Gm()];Kd.forEach((i,e)=>{i.scale.setScalar(1.3),ba[e].add(i)});var Rd=Kd.map(i=>{let e=Wm(i.userData.color);return Ht.add(e),e});ls[0].add(ba[0]);ls[1].add(ba[1]);Ht.add(ls[0],ls[1]);var Xc=[0,1].map(i=>{let e=new N(new it(1.15,32,20),new Nt({transparent:!0,depthWrite:!1,blending:Mn,uniforms:{uA:{value:1}},vertexShader:"varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }",fragmentShader:"uniform float uA; varying vec3 vN; varying vec3 vV; void main(){ float f = pow(1.0 - abs(dot(vN, vV)), 2.2); vec3 c = mix(vec3(0.35,0.9,1.0), vec3(1.0,0.85,1.0), smoothstep(0.6,1.0,f)); gl_FragColor = vec4(c * (0.08 + f * 1.4) * uA, 1.0); }"}));return e.position.y=.95,e.visible=!1,ls[i].add(e),e}),qc=[0,1].map(i=>{let e=new De;e.position.y=2.55;for(let t=0;t<3;t++){let n=new N(new xn(.24,0),new et({color:new Pe("#ffe875").multiplyScalar(2.2),toneMapped:!1}));n.scale.set(1,1,.45);let s=t/3*Math.PI*2;n.position.set(Math.cos(s)*.62,0,Math.sin(s)*.62),e.add(n)}return e.visible=!1,ls[i].add(e),e}),rE=(()=>{let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,214,120,0.75)"),t.addColorStop(.6,"rgba(255,170,60,0.35)"),t.addColorStop(.93,"rgba(255,150,40,0.18)"),t.addColorStop(1,"rgba(255,150,40,0)"),e.fillStyle=t,e.fillRect(0,0,128,128);let n=new Mr(i);return n.colorSpace=Wt,n})(),ks=new N(new Zn(1,48),new et({map:rE,transparent:!0,opacity:.8,blending:Mn,depthWrite:!1}));ks.rotation.x=-Math.PI/2;ks.visible=!1;Ht.add(ks);var Jd=new N(new Pn(.975,1,64),new et({color:"#ffc860",transparent:!0,opacity:.35,blending:Mn,depthWrite:!1}));Jd.rotation.x=-Math.PI/2;ks.add(Jd);Jd.position.z=.001;var $c=Qm();Ht.add($c);var Os=e0();Os.visible=!1;Ht.add(Os);var c0=0,Yc=0,h0=!1,Cd=[1,1],Vd=s0();ls[0].add(Vd);var Wr=new N(new We(.035,.035,1,5),new st({color:"#e8d3a0"}));Wr.visible=!1;Ht.add(Wr);var u0=Array.from({length:6},()=>{let i=r0();return Ht.add(i),i}),d0=0,Hs={turtle:wd(),gull:Ad()};Ht.add(Hs.turtle,Hs.gull);Hs.turtle.visible=Hs.gull.visible=!1;var jc=null,va=null,Zc="diorama",f0="diorama",p0=-1e9,ya=0,m0=new L,Id=new L,g0=new L,Pd=new L,Gs=new De,I0=new De,eh=qm();eh.scale.setScalar(.95);I0.add(eh);Gs.add(I0);var Ea=new N(new Qt(2.2,7.2,16,1,!0),Tt.suction);Ea.rotation.x=-Math.PI/2;Ea.position.set(0,.9,5.2);Gs.add(Ea);Gs.visible=!1;Ht.add(Gs);var Wd=[0,1].map(()=>{let i=new De;return i.add(new N(new xn(.34),Tt.crystalOff)),i.visible=!1,Ht.add(i),i}),oE=new We(.09,.14,1,8),aE=new We(.3,.36,1,12,1,!0),x0=Array.from({length:8},()=>{let i=new N(oE,new et({color:new Pe("#fff6c8").multiplyScalar(3),transparent:!0,opacity:.95,toneMapped:!1})),e=new N(aE,new et({color:"#ffb02e",transparent:!0,opacity:.4,blending:Mn,depthWrite:!1}));return i.add(e),i.visible=!1,Ht.add(i),i}),os=new N(new We(.045,.045,1,6),new et({color:"#68ffcf",transparent:!0,opacity:.55}));os.visible=!1;Ht.add(os);var lE=new Dt(1,.09,8,24),y0=Array.from({length:4},()=>{let i=new N(lE,new et({color:new Pe("#9ff4ff").multiplyScalar(2),transparent:!0,opacity:.85,toneMapped:!1}));return i.rotation.x=Math.PI/2,i.visible=!1,Ht.add(i),i}),cE=new it(.24,8,6),_0=Array.from({length:12},()=>{let i=new N(cE,new et({color:"#ffe875",transparent:!0,opacity:.65}));return i.visible=!1,Ht.add(i),i}),hE=new Pn(.78,1,20),uE=new We(.18,.28,11,8),v0=Array.from({length:4},()=>{let i=new De,e=new N(hE,new et({color:"#ff4da6",transparent:!0,opacity:.78,side:kt}));e.rotation.x=-Math.PI/2,e.position.y=.08;let t=new N(uE,new et({color:"#a8f6ff",transparent:!0,opacity:.92}));return t.position.y=5.5,t.visible=!1,i.add(e,t),i.userData={ring:e,bolt:t,wasStruck:!1},i.visible=!1,Ht.add(i),i}),dE=new xn(.09,0),th=7,fE=Array.from({length:th},(i,e)=>{let t=e/th*Math.PI*2;return new L(Math.cos(t),.6+e%3*.35,Math.sin(t)).normalize()}),M0=Array.from({length:12},()=>{let i=new De,e=new et({color:"#ffd36b",toneMapped:!1});for(let t=0;t<th;t++)i.add(new N(dE,e));return i.userData.mat=e,i.visible=!1,Ht.add(i),i}),pE=new Pe,mE=new it(.16,8,6),gE=new et({color:"#f6e6d0",transparent:!0,opacity:.7,depthWrite:!1}),Xd=Array.from({length:12},()=>{let i=new N(mE,gE.clone());return i.visible=!1,i.userData={life:0,vx:0,vz:0},Ht.add(i),i}),Ld=0;function xE(i,e,t){for(let n=0;n<6;n++){let s=Xd[Ld];Ld=(Ld+1)%Xd.length;let r=n/6*Math.PI*2;s.position.set(i,e+.1,t),s.userData.life=1,s.userData.vx=Math.cos(r)*1.6,s.userData.vz=Math.sin(r)*1.6,s.visible=!0}}var fn=0,yE=new Dt(.45,.06,8,16),b0=Array.from({length:4},()=>{let i=new N(yE,new et({color:"#2cc4d6"}));return i.rotation.x=Math.PI/2,i.visible=!1,Ht.add(i),i}),_E={sun:"#ffd452",wave:"#5ce8ff",go:"#8affd8",shrink:"#ffd452",key:"#5ce8ff",kite:"#ffd452",gust:"#5ce8ff"},P0={};for(let i of["sun","wave","go","shrink","key","kite","gust"]){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d"),n=_E[i];if(t.translate(64,64),t.fillStyle="rgba(26,22,48,0.72)",t.beginPath(),t.arc(0,0,58,0,Math.PI*2),t.fill(),t.lineWidth=6,t.strokeStyle=n,t.stroke(),t.fillStyle=n,t.strokeStyle=n,t.lineCap="round",i==="sun"){t.beginPath(),t.arc(0,0,17,0,Math.PI*2),t.fill(),t.lineWidth=7;for(let r=0;r<8;r++){let o=r*Math.PI/4;t.beginPath(),t.moveTo(Math.cos(o)*27,Math.sin(o)*27),t.lineTo(Math.cos(o)*40,Math.sin(o)*40),t.stroke()}}else if(i==="wave"){t.beginPath(),t.moveTo(-13,8),t.quadraticCurveTo(-13,-16,0,-16),t.quadraticCurveTo(13,-16,13,8),t.lineTo(17,12),t.lineTo(-17,12),t.closePath(),t.fill(),t.beginPath(),t.arc(0,15,4,0,Math.PI*2),t.fill(),t.lineWidth=5;for(let r of[26,37])for(let o of[-1,1])t.beginPath(),t.arc(0,0,r,o<0?Math.PI*.75:-Math.PI*.25,o<0?Math.PI*1.25:Math.PI*.25),t.stroke()}else if(i==="shrink")t.beginPath(),t.arc(-16,6,15,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(22,14,7,0,Math.PI*2),t.fill(),t.lineWidth=5,t.beginPath(),t.moveTo(-2,-18),t.quadraticCurveTo(14,-24,20,-6),t.stroke(),t.beginPath(),t.moveTo(20,-6),t.lineTo(12,-10),t.moveTo(20,-6),t.lineTo(23,-15),t.stroke();else if(i==="kite")t.beginPath(),t.moveTo(0,-30),t.lineTo(20,-4),t.lineTo(0,14),t.lineTo(-20,-4),t.closePath(),t.fill(),t.lineWidth=4,t.beginPath(),t.moveTo(0,14),t.quadraticCurveTo(-10,24,4,32),t.stroke();else if(i==="gust"){t.lineWidth=7,t.lineJoin="round";for(let r of[-16,0,16])t.beginPath(),t.moveTo(r-8,8-Math.abs(r)*.3),t.lineTo(r,-6-Math.abs(r)*.3),t.lineTo(r+8,8-Math.abs(r)*.3),t.stroke(),t.beginPath(),t.moveTo(r,-4),t.lineTo(r,26),t.stroke()}else if(i==="key"){t.lineWidth=7;for(let r of[-14,14])t.beginPath(),t.arc(r,-14,11,0,Math.PI*2),t.stroke();t.fillRect(-4,-8,8,38),t.fillRect(4,18,10,6),t.fillRect(4,8,7,5)}else{t.lineWidth=9,t.lineJoin="round";for(let r of[-16,6])t.beginPath(),t.moveTo(-18,r),t.lineTo(0,r+16),t.lineTo(18,r),t.stroke()}let s=new Mr(e);s.colorSpace=Wt,P0[i]=s}function zi(i,e=.8){let t=new _o(new gr({map:P0[i],transparent:!0,depthWrite:!1,toneMapped:!1}));return t.scale.setScalar(e),t.renderOrder=5,t}var vE={CHOOSE:["sun","wave"],BEAM:["sun"],TOUCH:["sun"],WAVE:["wave"],GO:["go"],HOLD:["sun","wave"],SAVE:["sun","wave"]},rs={sun:zi("sun",1.1),wave:zi("wave",1.1),go:zi("go",1.1),shrink:zi("shrink",1.1),key:zi("key",1.1),kite:zi("kite",1.1),gust:zi("gust",1.1)},Xr=new De,L0=new et({color:"#ffd452",transparent:!0,opacity:.92}),Sa=new N(new Qt(.32,.65,6),L0);Sa.rotation.x=Math.PI;Sa.position.y=1.6;var D0=new et({color:"#ffd452",transparent:!0,opacity:.58,side:kt}),ih=new N(new Pn(.55,.78,20),D0);ih.rotation.x=-Math.PI/2;ih.position.y=-.35;Xr.add(Sa,ih,rs.sun,rs.wave,rs.go,rs.shrink,rs.key,rs.kite,rs.gust);Xr.visible=!1;Ht.add(Xr);function ME(i,e){sE.load(eE(i),t=>e(t.scene),void 0,()=>{})}ME("prism-prop.glb",i=>{for(let e of Wd)e.clear(),e.add(i.clone())});var _t=new De;Ht.add(_t);var N0=-1,U0="",Ae={platforms:new Map,crystals:new Map,plates:new Map,seesaws:new Map,switches:new Map,latches:new Map,crates:new Map,gears:[],motes:[],enemies:[],sockets:[],goal:null,walls:[],pumps:[],bells:[],mirrors:[],lock:null,storm:null,glyphs:[],keys:[],pads:[],clouds:[],cages:[]};function bE(i,e,t){var o,l;N0=e,U0=t,Bd.setIsles(i.platforms),_t.traverse(a=>{a.isMesh&&a.geometry&&a.geometry.dispose()}),_t.clear();for(let a of[Ae.platforms,Ae.crystals,Ae.plates,Ae.seesaws,Ae.switches,Ae.latches,Ae.crates])a.clear();Ae.gears.length=0,Ae.motes.length=0,Ae.enemies.length=0,Ae.sockets.length=0,Ae.walls.length=0,Ae.pumps.length=0,Ae.bells.length=0,Ae.mirrors.length=0,Ae.lock=Ae.storm=null,Ae.glyphs.length=0,Ae.keys.length=0,Ae.pads.length=0,Ae.clouds.length=0,Ae.cages.length=0,jc=(l=(o=he==null?void 0:he.friendEvent)==null?void 0:o.at)!=null?l:null,va=null;for(let a of i.platforms){let h=Om(a,i.platforms);_t.add(h),Ae.platforms.set(a.id,h)}for(let a of i.gears||[]){let h=Bm(a);_t.add(h),Ae.gears.push(h)}for(let a of i.motes||[]){let h=new N(new xn(.28,0),Tt.mote);h.position.set(a.x,a.y,a.z),_t.add(h),Ae.motes.push(h)}for(let a of i.enemies||[]){let h=Vm(a);h.position.set(a.x,a.y,a.z);let u=new N(new Dt(.38,.045,6,14),new et({color:"#ffe875"}));u.rotation.x=Math.PI/2,u.position.y=1.25,u.visible=!1,h.add(u),h.userData.stunRing=u,_t.add(h),Ae.enemies.push(h)}for(let a of i.crystals||[]){let h=new De;h.position.set(a.x,a.y,a.z);let u=as(i,a.x,a.y,a.z)-.03,d=Math.max(.3,a.y-.5-u),c=new N(new We(.45,.6,d,10),Tt.stone);c.position.y=u+d/2-a.y;let f=new N(new Dt(.5,.06,6,20),Tt.brass);f.rotation.x=Math.PI/2,f.position.y=u+d-a.y,h.add(f);let m=new N(new xn(.54),Tt.crystalOff);h.add(c,m),h.userData.gem=m,_t.add(h),Ae.crystals.set(a.id,h)}for(let a of i.seesaws||[]){let h=new De;h.position.set(a.x,a.y,a.z);let u=new N(new Qt(.45,.5,4),Tt.metal);u.position.y=-.1,h.add(u);let d=new N(new gt(a.w,.18,1.45),Tt.ruler);h.add(d),_t.add(h),Ae.seesaws.set(a.id,d)}for(let a of i.switches||[]){let h=new N(new We(.55,.65,.35,14),Tt.brass);h.position.set(a.x,a.y,a.z),_t.add(h),Ae.switches.set(a.id,h)}for(let a of i.latches||[]){let h=new N(new gt(.68,1.5,1.3),Tt.latch);h.position.set(a.x,a.y,a.z),_t.add(h),Ae.latches.set(a.id,h);let u=as(i,a.x,a.y,a.z)-.03,d=a.y+1.3-u;for(let c of[-1,1]){let f=new N(new gt(.5,d,.5),Tt.stone);f.position.set(a.x,u+d/2,a.z+c*1),_t.add(f);let m=new N(new it(.3,10,8),Tt.brass);m.position.set(a.x,u+d+.15,a.z+c*1),_t.add(m)}}for(let a of i.springs||[]){let h=new N(new We(a.r*.85,a.r*.95,.3,14),Tt.spring);h.position.set(a.x,a.y,a.z),_t.add(h)}for(let a of i.crates||[]){let h=new De;if(h.position.set(a.x,a.y,a.z),a.id==="saltTut")for(let u of[-2.4,-.8,.8,2.4]){let d=new N(new We(.58,.72,2.1,7),Tt.glass);d.position.set(0,.25,u);let c=new N(new xn(.32),Tt.fuse);c.position.set(0,.25,u),h.add(d,c)}else{let u=new N(new We(.75,.85,1.35,8),Tt.glass),d=new N(new xn(.36),Tt.fuse);h.add(u,d)}_t.add(h),Ae.crates.set(a.id,h)}if(i.pegWall){let a=i.pegWall,h=a.xMax-a.xMin+1.2,u=a.yMax-a.yMin+1.2;_t.add(Ym(a,as(i,(a.xMin+a.xMax)/2,a.yMin,a.z+.5)-.03))}for(let a of i.pegSockets||[]){let h=new N(new Dt(.46,.07,8,18),Tt.socket);h.position.set(a.x,a.y,a.z+.12),_t.add(h),Ae.sockets.push(h)}let n=(a,h,u)=>as(i,a,h,u)-.03;for(let a of i.walls||[]){if(a.kind==="cages"){let u=new De;_t.add(u),Ae.walls.push(u);continue}let h=Zm(a,n(a.x,a.y+.3,a.z));_t.add(h),Ae.walls.push(h)}if(i.pool){let a=i.pool,h=new st({color:"#7a4c2b",roughness:.9}),u=Math.round(a.w/1.75);for(let d of[-1,1])for(let c=0;c<=u;c++){let f=new N(new We(.16,.2,1.6,7),h);f.position.set(a.x-a.w/2+c*a.w/u,-.5,a.z+d*(a.d/2+.15)),f.castShadow=!0,_t.add(f)}for(let d of[-1,1]){let c=new N(new We(.04,.04,a.w,5),new st({color:"#e8d3a0"}));c.rotation.z=Math.PI/2,c.position.set(a.x,.15,a.z+d*(a.d/2+.15)),_t.add(c)}}for(let a of i.pumps||[]){let h=Km(a,n(a.x,a.y+.3,a.z));_t.add(h),Ae.pumps.push(h)}for(let a of i.bells||[]){let h=-2.5;for(let d of i.platforms){let c=d.y+d.h/2;c<=a.y+.35&&Math.abs(a.x-d.x)<=d.w/2&&Math.abs(a.z-d.z)<=d.d/2&&c>h&&(h=c)}let u=Jm(a,h);u.userData.pivot.position.y=Math.max(1.85,a.y-h+.3),_t.add(u),Ae.bells.push(u)}let s=i.mirrorRig;if(s){let a=n(s.padX,s.y,s.padZ);_t.add(jm(s,a));for(let h of s.mirrors){let u=$m(h,s.y,n(h.x,s.y,h.z));_t.add(u),Ae.mirrors.push(u)}Ae.lock=Td(s.lock,s.y,n(s.lock.x,s.y,s.lock.z),!1),_t.add(Ae.lock),Ae.storm=Td(s.storm,s.y,n(s.storm.x,s.y,s.storm.z),!0),_t.add(Ae.storm)}for(let a of i.cages||[]){let h=n(a.x,.6,a.z),u=o0(h);u.position.x=a.x,u.position.z=a.z,u.rotation.y=-Math.PI/2+(a.z<0?.5:-.5);let d=a.id==="turtle"?wd():Ad();d.scale.setScalar(.75),d.position.y=.2+(a.id==="gull"?.25:0),d.rotation.y=Math.PI/2,u.add(d),_t.add(u),Ae.cages.push({g:u,pet:d,id:a.id,x:a.x,z:a.z,y0:u.position.y,sweep:0});let c=zi(a.by==="stitch"?"sun":"wave",.62);c.position.set(a.x,h+2.3,a.z),c.userData.y0=h+2.3,c.userData.done=()=>!!he.friend,_t.add(c),Ae.glyphs.push(c)}for(let a of i.clouds||[]){let h=i0(a);_t.add(h),Ae.clouds.push(h)}for(let a of i.keys||[]){let h=t0(a);_t.add(h),Ae.keys.push(h)}for(let a of i.pads||[]){let h=n0(a);_t.add(h),Ae.pads.push(h)}let r=(a,h,u,d,c)=>{let f=zi(a,.62);f.position.set(h,u,d),f.userData.y0=u,f.userData.done=c,_t.add(f),Ae.glyphs.push(f)};if((i.walls||[]).forEach((a,h)=>{a.breakBy&&r(a.breakBy==="patch"?"wave":"sun",a.x,n(a.x,a.y+.3,a.z)+3,a.z,u=>u.walls[h].open)}),(i.pumps||[]).forEach(a=>r("wave",a.x,n(a.x,a.y+.3,a.z)+2.4,a.z,null)),(i.bells||[]).forEach((a,h)=>r("wave",a.x,a.y+1,a.z,u=>u.bells[h].rung)),s&&(s.mirrors.forEach(a=>r("wave",a.x,s.y+1.3,a.z,h=>h.mirrorRig.lock.lit)),r("sun",s.padX,n(s.padX,s.y,s.padZ)+1.6,s.padZ,a=>a.mirrorRig.lock.lit)),(i.keys||[]).forEach(a=>r("key",a.x,a.y+2.6,a.z,null)),(i.crystals||[]).forEach((a,h)=>r("sun",a.x,a.y+1.3,a.z,u=>u.crystals[h].charged)),(i.crates||[]).forEach((a,h)=>r("wave",a.x,a.y+1.6,a.z,u=>u.crates[h].broken)),i.goal){let a=new N(new Dt(1.25,.16,10,22),Tt.goalLock);a.position.set(i.goal.x,i.goal.y+1.25,i.goal.z),_t.add(a),Ae.goal=a}}function EE(i,e){if(!e)return i;if(e.compact){if(!(i!=null&&i.level)||i.chapter!==e.chapter)return i}else return e;if(i.variant=e.variant||i.variant||"coastal",i.synergy=!!e.synergy,i.phase=e.phase,i.paused=e.paused,i.event=e.event,i.call=e.call,i.story=e.story,i.speaker=e.speaker,i.voiceId=e.voiceId,i.objective=e.objective,i.nails=e.nails,i.beams=e.beams,i.waves=e.waves,i.trails=e.trails,i.pings=e.pings,i.sparks=e.sparks,e.fx&&(i.fx=e.fx),e.players&&i.players)for(let p=0;p<e.players.length;p++)i.players[p]&&Object.assign(i.players[p],e.players[p]);let t=new Set(e.activePlats||[]);for(let p of i.level.platforms)p.active=t.has(p.id);let n=i.level.crystals||[];if(e.crystals)for(let p=0;p<n.length;p++)n[p].charged=!!e.crystals[p];let s=i.level.seesaws||[];if(e.seesaws)for(let p=0;p<s.length;p++)s[p].tilt=e.seesaws[p];let r=i.level.switches||[];if(e.switches)for(let p=0;p<r.length;p++)r[p].triggered=!!e.switches[p];let o=i.level.latches||[];if(e.latches)for(let p=0;p<o.length;p++){let g=e.latches[p];g&&(o[p].pinned=!!g[0],o[p].locked=!!g[1],o[p].phase=g[2])}let l=i.level.crates||[];if(e.crates)for(let p=0;p<l.length;p++)l[p].broken=!!e.crates[p];let a=i.level.gears||[];if(e.gears)for(let p=0;p<a.length;p++)a[p].angle=e.gears[p];let h=i.level.motes||[];if(e.motes)for(let p=0;p<h.length;p++)h[p].taken=!!e.motes[p];let u=i.level.enemies||[];if(e.enemies)for(let p=0;p<u.length;p++){let g=e.enemies[p];g&&(u[p].x=g[0],u[p].y=g[1],u[p].z=g[2],u[p].facing=g[3],u[p].state=g[4])}let d=i.level.walls||[];if(e.walls)for(let p=0;p<d.length;p++)d[p].open=!!e.walls[p];e.liftTimer!=null&&(i.level.liftTimer=e.liftTimer);let c=i.level.mirrorRig;if(c&&e.mirrors)for(let p=0;p<c.mirrors.length;p++)c.mirrors[p].o=e.mirrors[p];c&&e.mirrorLock&&(c.lock.lit=!!e.mirrorLock[0],c.storm.tripped=!!e.mirrorLock[1]);let f=i.level.bells||[];if(e.bells)for(let p=0;p<f.length;p++)f[p].rung=!!e.bells[p];e.wind!=null&&(i.level.windTimer=e.wind);let m=i.level.clouds||[];if(e.clouds)for(let p=0;p<m.length;p++)m[p].gone=!!e.clouds[p];e.gusts&&(i.level.gusts=e.gusts),e.glideFails!=null&&i.level.glide&&(i.level.glide.fails=e.glideFails);let y=i.level.pads||[];if(e.pads)for(let p=0;p<y.length;p++)y[p].done=!!e.pads[p];return i.friend=e.friend,i.friendUsed=e.friendUsed,i.friendEvent=e.friendEvent,i.view=e.view,i.viewAt=e.viewAt,i.viewDir=e.viewDir,i.chase=e.chase,i.level.goal&&(i.level.goal.unlocked=!!e.goalOpen),e.boss&&i.level.boss&&Object.assign(i.level.boss,e.boss),i}var qr=0,z0=Yr,Sn=gd([{id:"solo-lumen",name:"Lumen"}],Jc,R0),he=Bc(Sn),qd=-1;function SE(){Rm(Sn,"coastal"),he.variant="coastal"}var TE=()=>{};function F0(){qr=1-qr;for(let i=0;i<2;i++)Sn.players[i].bot=i!==qr,Sn.players[i].input=Li(),Sn.players[i].lastInput=-100;Qc==null||Qc.reset(!0)}var Qc=Yr?null:Dm(i=>{if(i.t==="coop:quit"){location.href="/";return}if(i.t==="coop:variant")return;let e=Sn.players[qr];e&&Cm(Sn,e.id,i)},{onSwap:F0,onVariant:TE}),Yd=!1;if(Yr)window.addEventListener("message",i=>{var e;i.source!==parent||i.origin!==location.origin||((e=i.data)==null?void 0:e.t)==="coop:state"&&i.data.g&&(he=EE(he,i.data.g))}),parent.postMessage({t:"coop:ready"},location.origin);else{for(let e of document.querySelectorAll("[data-ch]"))e.classList.toggle("on",Number(e.dataset.ch)===Jc),e.onclick=()=>{Jc=Number(e.dataset.ch);for(let t of document.querySelectorAll("[data-ch]"))t.classList.toggle("on",t===e)};SE();let i=()=>{Sn=gd([{id:"solo-lumen",name:"Lumen"}],Jc,R0),qr=0,Sn.players[0].bot=!1,Sn.players[1].bot=!0,he=Bc(Sn),Ma=-1,qd=-1,Zd(),z0=!0,Yd=!1,yt("help").style.display="none"};yt("begin").textContent="Start Adventure",yt("begin").onclick=i,(window.__COOP_AUTOSTART__||nh.get("autostart")==="1")&&(window.__COOP_AUTOSTART__=!1,i()),yt("swap").onclick=F0,yt("exit").onclick=()=>{location.href="/"}}function O0(){let i=yt("world").clientWidth,e=yt("world").clientHeight;!i||!e||(Vr.setPixelRatio(Math.min(window.devicePixelRatio||1,1.25)),Vr.setSize(i,e,!1),kd.setSize(i*Vr.getPixelRatio(),e*Vr.getPixelRatio()),Bs.aspect=i/e,Bs.updateProjectionMatrix())}new ResizeObserver(O0).observe(yt("world"));O0();var E0=performance.now(),Dd=0,S0=[!1,!1],T0=[!0,!0],_a=[0,0],ut=[new L(-11.5,.6,-1.3),new L(-11.5,.6,1.3)],Nd=[0,0],Ud=0,w0=new L(-8,6,12),Kc=new L(-9,1.5,0),zd=new L,Fd=new L,Di=new L,Ni=new L,Ui=new L,Od=new L(0,1,0);function A0(i,e,t){let n=(e-i+Math.PI)%(Math.PI*2)-Math.PI;return n<-Math.PI&&(n+=Math.PI*2),i+n*t}var wE={lumen:"LUMEN",tide:"TIDE",boss:"TEMPEST-9"},AE={lumen:"#ffd452",tide:"#5ce8ff",both:"#68ffcf"},pn={chapter:"",call:"",story:"",speaker:"",objLabel:"",objWho:"",variant:""},En={beam:0,wave:0,spring:0,dash:0,mote:0,ko:0};function as(i,e,t,n){let s=-2.5;if(!(i!=null&&i.platforms))return s;for(let r of i.platforms){if(r.active===!1)continue;let o=r.y+r.h/2;o<=t+.35&&Math.abs(e-r.x)<=r.w/2+.35&&Math.abs(n-r.z)<=r.d/2+.35&&o>s&&(s=o)}for(let r of i.gears||[]){let o=r.y+.22;o<=t+.35&&Math.hypot(e-r.x,n-r.z)<=r.r+.25&&o>s&&(s=o)}return s+.03}function B0(i){var v,C,b,M,x,A,I,P,U,W,ee,k,J,Z,le,ge,Me,_e,re;let e=Math.min(.1,(i-E0)/1e3);if(E0=i,!Yr&&z0){Dd+=e;let D=0;for(;Dd>=1/60&&D++<6;)Lm(Sn,1/60),Dd-=1/60;he=Bc(Sn);let z=Sn.players[qr];if(Qc.update(he,{id:z.id,isHost:!1}),he.phase==="victory"&&!Yd){Yd=!0;let te=yt("help");if(te){te.querySelector("strong").textContent="Starlight Beacon Restored!";let H=he.players.reduce((ce,ae)=>{var Ee;return ce+(((Ee=ae.stats)==null?void 0:Ee.combos)||0)},0);te.querySelector("span").innerHTML=`You calmed <b>Tempest-9</b> in <b>${Math.round(he.time||0)}s</b> with <b>${H}</b> co-op combos! Play again or pick a chapter:`,yt("begin").textContent="Play Again",te.style.display="flex"}}}let t="coastal";he.level&&(N0!==he.chapter||U0!==t)&&(bE(he.level,he.chapter,t),Et.preloadChapter(he.chapter)),Bd.update(i/1e3);let n=he.chapterTitle||"Lumen & Tide";pn.chapter!==n&&(pn.chapter=n,yt("chapterLabel").textContent=n,pn.chapterAt=i),yt("hud").classList.toggle("quiet",i-(pn.chapterAt||0)>3500);let s=he.call||"";pn.call!==s&&(pn.call=s,yt("call").textContent=s);let r=he.story||"";yt("storyText")&&pn.story!==r&&(pn.story=r,yt("storyText").textContent=r);let o=he.speaker||"lumen";yt("speakerTag")&&pn.speaker!==o&&(pn.speaker=o,yt("speakerTag").textContent=wE[o]||"LUMEN",yt("speakerTag").className=o);let l=he.objective;if(yt("objPill")){let D=(l==null?void 0:l.label)||"",z=(l==null?void 0:l.who)||"both";(pn.objLabel!==D||pn.objWho!==z)&&(pn.objLabel=D,pn.objWho=z,D?(yt("objPill").textContent=D,yt("objPill").className=z,yt("objPill").style.display=""):yt("objPill").style.display="none")}let a=((v=he.level)==null?void 0:v.motes)||[],h=`${a.filter(D=>D.taken).length} / ${a.length}`;if(yt("moteCount")&&pn.motes!==h&&(pn.motes=h,yt("moteCount").querySelector("b").textContent=h),l&&he.phase!=="victory"){Xr.visible=!0,Xr.position.set(l.x,l.y,l.z),Sa.position.y=1.55+Math.sin(i*.006)*.24,Sa.rotation.y=i*.0028,ih.scale.setScalar(.85+Math.sin(i*.007)*.2);let D=AE[l.who]||"#68ffcf";L0.color.set(D),D0.color.set(D);let z=ce=>{var ae;return(ae=he.players[ce])==null?void 0:ae.power},te=(vE[l.action]||[]).map(ce=>ce==="sun"?{shrink:"shrink",kite:"kite"}[z(0)]||ce:ce==="wave"&&{windup:"key",gust:"gust"}[z(1)]||ce),H=1.1*(1+Math.max(0,Math.sin(i*.008))*.12);["sun","wave","go","shrink","key","kite","gust"].forEach(ce=>{let ae=rs[ce],Ee=te.indexOf(ce);ae.visible=Ee>=0,Ee>=0&&(ae.position.set(te.length>1?Ee?.65:-.65:0,2.25+Math.sin(i*.006)*.2,0),ae.scale.setScalar(H))})}else Xr.visible=!1;if(Et.setMode(he.phase==="victory"?"victory":he.chapter===3?"boss":"explore"),he.fx&&(he.fx.beam>En.beam&&Et.play("beam"),he.fx.wave>En.wave&&Et.play("wave"),he.fx.spring>En.spring&&Et.play("spring"),(he.fx.dash||0)>En.dash&&Et.play("dash"),(he.fx.mote||0)>En.mote&&Et.play("mote"),(he.fx.gust||0)>(En.gust||0)&&Et.play("dash"),En.gust=he.fx.gust||0,(he.fx.ko||0)>En.ko&&(Et.play("ko"),fn=Math.max(fn,.18)),En.beam=he.fx.beam,En.wave=he.fx.wave,En.spring=he.fx.spring,En.dash=he.fx.dash||0,En.mote=he.fx.mote||0,En.ko=he.fx.ko||0),he.event!==qd){qd=he.event,Et.isEnabled()&&Ma!==he.event&&(Ma=he.event,Et.speak(he.voiceId,he.speaker));let D=he.call||"";/restored|victory/i.test(D)?Et.play("victory"):/core struck/i.test(D)?(Et.play("bossHit"),fn=.45):/blinded/i.test(D)?Et.play("blind"):/shattered/i.test(D)?Et.play("shatter"):/recalled/i.test(D)?Et.play("recall"):/geyser/i.test(D)?Et.play("spring"):/raised|lowered|recovered|complete|sun-bridge/i.test(D)?Et.play("switch"):/over here/i.test(D)&&Et.play("ping")}if(he.level){for(let E of he.level.platforms){let K=Ae.platforms.get(E.id);if(!K)continue;let ne=E.active!==!1;if(E.kind==="cog"){let _=K.userData;_.k=((C=_.k)!=null?C:0)+((ne?1:0)-((b=_.k)!=null?b:0))*(1-Math.exp(-8*e)),_.spin.position.y=_.top-.18-(1-_.k)*.9,_.spin.rotation.y+=e*2.2*_.k;continue}if(E.kind==="bump"){let _=K.userData;_.k=((M=_.k)!=null?M:0)+((ne?1:0)-((x=_.k)!=null?x:0))*(1-Math.exp(-9*e)),_.body.position.y=E.y+E.h/2-1-(1-_.k)*1.2+Math.sin(i*.006)*.04,_.cap.visible=_.k>.6,_.cap.position.y=E.y+E.h/2+.01+Math.sin(i*.006)*.04;continue}if(E.kind==="float"){let _=K.userData.rise=((A=K.userData.rise)!=null?A:0)+((ne?1:0)-((I=K.userData.rise)!=null?I:0))*(1-Math.exp(-6*e));K.position.y=(1-_)*-.85+Math.sin(i*.003+E.x)*.05,K.rotation.z=Math.sin(i*.002+E.x)*.03*(1-_*.5);continue}if(E.dark){let _=K.userData;_.k=((P=_.k)!=null?P:0)+((ne?1:0)-((U=_.k)!=null?U:0))*(1-Math.exp(-8*e)),_.mat.opacity=.22+_.k*.73,_.mat.emissiveIntensity=.25+_.k*.6+(E.lit?.3:0),_.mat.depthWrite=_.k>.6,_.rune.material.opacity=E.lit?.95:.3+_.k*.5;continue}ne&&!K.visible&&(K.userData.onAt=i),K.visible=ne;let w=K.userData.planks;if(w&&ne){let _=(i-(K.userData.onAt||0))/1e3;for(let F=0;F<w.length;F++){let V=on((_-F*.06)/.35,0,1),ie=1-Math.pow(1-V,3);w[F].scale.set(1,1,Math.max(.001,ie)),w[F].position.y=w[F].userData.y0-(1-ie)*.6+Math.sin(i*.002+F*.6)*.02}}}let D=he.level.gears||[];for(let E=0;E<Ae.gears.length;E++)D[E]&&(Ae.gears[E].rotation.y=-D[E].angle);let z=he.level.motes||[];for(let E=0;E<Ae.motes.length;E++){let K=Ae.motes[E],ne=z[E];K&&ne&&(K.visible=!ne.taken,K.rotation.y=i*.003+E,K.position.y=ne.y+Math.sin(i*.004+E)*.16)}let te=he.level.enemies||[];for(let E=0;E<Ae.enemies.length;E++){let K=Ae.enemies[E],ne=te[E];if(!(!K||!ne)&&(K.visible=ne.state!=="ko"&&ne.state!=="hidden",K.visible)){let w=ne.state==="patrol"?Math.abs(Math.sin(i*.014+E))*.09:0;K.position.set(ne.x,ne.y+w,ne.z),K.rotation.y=-ne.facing,K.rotation.z=ne.state==="stunned"?Math.PI:Math.sin(i*.014+E)*.08,K.userData.spinPart&&(K.userData.spinPart.rotation.y=i*(ne.state==="stunned"?.002:.012)),K.userData.stunRing&&(K.userData.stunRing.visible=ne.state==="stunned",K.userData.stunRing.rotation.z=i*.01)}}for(let E of he.level.crystals||[]){let K=Ae.crystals.get(E.id);K&&K.userData.gem&&(K.userData.gem.material=E.charged?Tt.crystalOn:Tt.crystalOff,K.userData.gem.rotation.y=i*.0022,K.userData.gem.position.y=Math.sin(i*.004)*.1)}for(let E of he.level.seesaws||[]){let K=Ae.seesaws.get(E.id);K&&(K.rotation.z=E.tilt*.34)}for(let E of he.level.switches||[]){let K=Ae.switches.get(E.id);K&&(K.material=E.triggered?Tt.brassOn:Tt.brass)}for(let E of he.level.latches||[]){let K=Ae.latches.get(E.id);K&&(K.position.y=E.y+(E.pinned||E.locked?0:Math.sin(E.phase)*.45),K.material=E.locked?Tt.latchDone:E.pinned?Tt.latchPin:Tt.latch)}for(let E of he.level.crates||[]){let K=Ae.crates.get(E.id);K&&(K.visible=!E.broken)}for(let E of Ae.glyphs){let K=E.userData.done?!!E.userData.done(he.level):!1,ne=l&&he.phase!=="victory"&&Math.hypot(E.position.x-l.x,E.position.z-l.z)<1.6;E.visible=!K&&!ne,K||(E.position.y=E.userData.y0+Math.sin(i*.003+E.userData.y0*3)*.08)}let H=he.chase;if(Yc+=((H&&H.active?1:0)-Yc)*(1-Math.exp(-3*e)),Os.visible=Yc>.02,Os.visible&&(Os.position.set(H?H.waveX:Os.position.x,-.75-(1-Yc)*6,0),Os.userData.foam.forEach((E,K)=>{E.rotation.set(i*.002+K,i*.003,0),E.position.y+=Math.sin(i*.01+K)*.01})),H&&H.caught>c0){fn=Math.max(fn,.6),Et.play("wave");let E=yt("flash");E&&(E.classList.remove("on"),E.offsetWidth,E.classList.add("on"))}c0=H?H.caught:0,H&&H.active&&!h0&&(Et.play("thunder"),fn=Math.max(fn,.35)),h0=!!(H&&H.active);let ce=he.level.walls||[];for(let E=0;E<Ae.walls.length;E++){let K=Ae.walls[E],ne=ce[E],w=K.userData;if(ne){if(w.slide?(w.slide.position.y+=((ne.open?-2.7:0)-w.slide.position.y)*(1-Math.exp(-5*e)),w.slide.visible=w.slide.position.y>-2.6):(ne.kind==="ice"||ne.kind==="dark"||ne.kind==="rock")&&(w.gone=((W=w.gone)!=null?W:0)+((ne.open?1:0)-((ee=w.gone)!=null?ee:0))*(1-Math.exp(-7*e)),K.visible=w.gone<.97,K.scale.set(1,Math.max(.01,1-w.gone),1),w.puffs&&w.puffs.forEach((_,F)=>{_.position.y+=Math.sin(i*.002+F)*.002,_.scale.setScalar(1+Math.sin(i*.003+F*1.3)*.08+w.gone)})),w.bar&&(w.bar.rotation.y+=((ne.open?Math.PI/2:0)-w.bar.rotation.y)*(1-Math.exp(-6*e))),ne.kind==="clock"&&(w.gone=((k=w.gone)!=null?k:0)+((ne.open?1:0)-((J=w.gone)!=null?J:0))*(1-Math.exp(-4*e)),K.position.y=((Z=w.y0)!=null?Z:w.y0=K.position.y)-w.gone*3.6,K.visible=w.gone<.98),w.hand&&(w.hand.rotation.x=i*8e-4),w.jamGear&&(w.jamGear.visible=!(he.friend==="gull"&&he.friendUsed)),w.jamGear){let _=(he.level.windTimer||0)>0;w.jamGear.position.y+=((_?1.3:.4)-w.jamGear.position.y)*(1-Math.exp(-8*e)),w.jamGear.rotation.x+=_?e*6:0}w.curtain&&(w.curtain.material.opacity=.3+Math.sin(i*.004+E)*.1,w.sigil.rotation.y=i*.002)}}let ae=he.level.windTimer||0;(he.level.clouds||[]).forEach((E,K)=>{var _,F;let ne=Ae.clouds[K];if(!ne)return;let w=ne.userData;w.k=((_=w.k)!=null?_:1)+((E.gone?0:1)-((F=w.k)!=null?F:1))*(1-Math.exp(-5*e)),ne.visible=w.k>.03,ne.scale.setScalar(w.k),ne.position.y=E.y+Math.sin(i*.0012+K)*.25,w.bolt.visible=!E.gone&&Math.sin(i*.004+K*2.1)>.93});let Ee=he.level.gusts||[];for(let E=0;E<u0.length;E++){let K=u0[E],ne=Ee[E];if(K.visible=!!ne,!ne)continue;let w=as(he.level,ne.x,ne.y+1,ne.z),_=Math.max(w,ne.y-3),F=7;K.position.set(ne.x,_,ne.z),K.userData.tube.scale.set(ne.r,F,ne.r),K.userData.tube.position.y=F/2,K.userData.tube.material.opacity=.18*Math.min(1,ne.ttl/.3),K.userData.rings.forEach((V,ie)=>{let be=(i*.0012+ie/4)%1;V.position.y=be*F,V.scale.setScalar(ne.r*(.7+be*.4)),V.material.opacity=.7*(1-be)*Math.min(1,ne.ttl/.3)})}let Te=((le=he.level.glide)==null?void 0:le.fails)||0;if(Te>d0){fn=Math.max(fn,.6),Et.play("wave");let E=yt("flash");E&&(E.classList.remove("on"),E.offsetWidth,E.classList.add("on"))}d0=Te;let X=he.chase;for(let E of Ae.cages){let K=he.friend===E.id,ne=he.friend&&!K;E.g.userData.door.rotation.y+=((K?-1.7:0)-E.g.userData.door.rotation.y)*(1-Math.exp(-6*e)),K&&(E.pet.visible=!1),he.friend||(E.pet.rotation.z=Math.sin(i*.006+E.x)*.08,E.id==="gull"&&E.pet.userData.wings.forEach(([w,_])=>{w.rotation.x=_*Math.sin(i*.02)*.4})),ne&&X&&X.waveX>E.x-1.5&&(E.sweep=Math.min(1,E.sweep+e*.9)),E.sweep>0&&(E.g.position.set(E.x+E.sweep*6,E.y0+Math.sin(E.sweep*Math.PI)*1.2-E.sweep*E.sweep*3,E.z+E.sweep*2.5),E.g.rotation.z=-E.sweep*4,E.g.visible=E.sweep<.98)}let ve=he.friendEvent;ve&&ve.at!==jc&&(jc!==void 0&&(va={...ve,t0:i}),jc=ve.at);for(let E of["turtle","gull"])Hs[E].visible=!1;let se=va,G=se?Hs[se.who]:null;if(se&&G){let E=(i-se.t0)/1e3,K=se.kind==="freed"?2:3;if(E>K)va=null;else{G.visible=!0,G.scale.setScalar(1);let ne=()=>{var w;return(w=G.userData.wings)==null?void 0:w.forEach(([_,F])=>{_.rotation.x=F*Math.sin(i*.03)*.7})};if(se.kind==="freed")if(se.who==="gull")G.position.set(se.x+E*3,se.y+.3+E*E*2.5,se.z+E*1.5),G.rotation.set(0,-.4,.3),ne();else{let w=Math.min(1,E/1.2);G.position.set(se.x+w*.6,se.y-.6+Math.sin(w*Math.PI)*1-(E>1.2?(E-1.2)*2.5:0),se.z+w*3),G.rotation.set(0,-Math.PI/2,0)}else if(se.kind==="peck"){let w=Math.min(1,E/.9),_=Math.max(0,E-2.1);G.position.set(se.x-5*(1-w)-.6+_*4,se.y+4*(1-w)*(1-w)+_*_*5,se.z+2*(1-w)),G.rotation.set(0,0,E>.9&&E<2.1?-.4+Math.abs(Math.sin((E-.9)*8))*.5:.2),(E<.9||E>2.1)&&ne()}else if(se.kind==="catch"){let w=Math.min(1,E/.5),_=Math.max(0,E-2.2);G.scale.setScalar(2.8),G.position.set(se.x+2.5+Math.min(E,1.2)*5,-1.7+w*1.05-_*1.5,se.z),G.rotation.set(0,-Math.PI/2,Math.sin(E*3)*.05)}}}if(he.phase==="victory"&&he.friend&&!va){let E=Hs[he.friend],K=he.players[0];if(E.visible=!0,E.scale.setScalar(1),he.friend==="gull"){let ne=i*.0015;E.position.set(K.x+Math.cos(ne)*2.2,K.y+3.2+Math.sin(i*.003)*.3,K.z+Math.sin(ne)*2.2),E.rotation.set(0,-ne-Math.PI/2+Math.PI,.35),E.userData.wings.forEach(([w,_])=>{w.rotation.x=_*Math.sin(i*.02)*.5})}else E.position.set(K.x+1.6,as(he.level,K.x+1.6,K.y+1,K.z+.8)+.05+Math.abs(Math.sin(i*.006))*.25,K.z+.8),E.rotation.set(0,-.6,0)}for(let E of Ae.keys)E.userData.turn.rotation.y+=e*(ae>0?5:.3);(he.level.pads||[]).forEach((E,K)=>{var w;let ne=(w=Ae.pads[K])==null?void 0:w.userData;ne&&(ne.top.position.y+=((E.done?.04:.12)-ne.top.position.y)*(1-Math.exp(-10*e)),ne.ring.material.opacity=E.done?.95:.35+Math.sin(i*.005+K)*.15,ne.ring.material.color.set(E.done?"#8affd8":"#ffd452"))});let $=he.level.liftTimer||0;for(let E of Ae.pumps)E.userData.wheel.rotation.z+=e*($>0?9:.4),E.userData.gem.material.emissiveIntensity=$>0?3+Math.sin(i*.02):1;let j=he.level.bells||[];for(let E=0;E<Ae.bells.length;E++){let K=Ae.bells[E].userData,ne=j[E];if(!ne)continue;ne.rung&&!K.rungAt&&(K.rungAt=i),ne.rung||(K.rungAt=0);let w=K.rungAt?(i-K.rungAt)/1e3:99;K.pivot.rotation.z=Math.sin(w*14)*.5*Math.exp(-w*1.4)+Math.sin(i*.0015+E)*.04,K.bell.material.emissiveIntensity=ne.rung?.9+Math.sin(i*.004)*.2:0}let de=he.level.mirrorRig;if(de){for(let ne=0;ne<Ae.mirrors.length;ne++){let w=Ae.mirrors[ne].userData.turn,_=Sd(de.mirrors[ne].o);w.rotation.y+=(_-w.rotation.y)*(1-Math.exp(-10*e))}let E=Ae.lock.userData.gem,K=Ae.storm.userData.gem;E.rotation.y=i*.0015,K.rotation.y=-i*.0015,E.material.emissiveIntensity=de.lock.lit?3:.6,K.material.emissiveIntensity=de.storm.tripped?2+Math.sin(i*.015)*1:.6,K.material.emissive.set(de.storm.tripped?"#ff2e6e":"#8a3cff")}let me=.9+Math.sin(i*.006)*.16;for(let E of Ae.sockets)E.scale.setScalar(me);Ae.goal&&he.level.goal&&(Ae.goal.material=he.level.goal.unlocked?Tt.goalOpen:Tt.goalLock,Ae.goal.rotation.y=i*.0014);let ye=he.level.boss,Oe=!!ye&&ye.state!=="defeated";if(Gs.visible=Oe,Gd.visible=Oe,yt("bossBar").hidden=!ye,ye){yt("bossFill").style.width=`${Math.round(ye.hp/ye.maxHp*100)}%`,Ud=A0(Ud,ye.angle,1-Math.exp(-14*e)),Gs.position.set(ye.x,ye.y+(ye.state==="hurt"?Math.sin(i*.04)*.18:0),ye.z),Gs.rotation.y=Ud,eh.userData.gear.rotation.z=i*.002;let E=eh.userData.core;(Me=(ge=E.userData).y0)!=null||(ge.y0=E.position.y),E.position.y+=(E.userData.y0+(((_e=ye.coreY)!=null?_e:2.35)-2.35)/.95-E.position.y)*(1-Math.exp(-4*e)),E.scale.setScalar((ye.awake===!1?.6:1)*(1+Math.sin(i*.012)*.12)),Gd.position.set(ye.x,.06,ye.z),Ea.visible=!!ye.suctionActive&&ye.state==="sweep",Ea.rotation.z=i*.008}let He=(ye==null?void 0:ye.hazards)||[];for(let E=0;E<v0.length;E++){let K=v0[E],ne=He[E];if(K.visible=!!ne,ne){K.position.set(ne.x,.05,ne.z);let w=1-Math.max(0,ne.ttl/1.35);K.userData.ring.scale.setScalar(ne.r*(.55+w*.45)),K.userData.ring.material.color.set(ne.struck?"#a8f6ff":"#ff4da6"),ne.struck&&!K.userData.wasStruck&&(Et.play("thunder"),fn=Math.max(fn,.25)),K.userData.wasStruck=!!ne.struck,K.userData.bolt.visible=!!ne.struck}else K.userData.wasStruck=!1}let Ge=ye==null?void 0:ye.big;if($c.visible=!!Ge,Ge){let E=Ge.ttl<.8,K=$c.userData;$c.position.set(Ge.x,as(he.level,Ge.x,3,Ge.z)+.04,Ge.z);let ne=1+Math.sin(i*(E?.06:.012))*.06;K.ring.scale.setScalar(Ge.r*ne),K.fill.scale.setScalar(Ge.r*(E?1:.6));let w=E?"#ffffff":"#ff4da6";K.ring.material.color.set(w),K.fill.material.opacity=E?.45:.22,K.arrow.position.y=3.2+Math.sin(i*.01)*.25}}let u=Yr?1-Math.exp(-18*e):1;for(let D=0;D<2;D++){let z=he.players[D],te=ls[D],H=ba[D],ce=iE[D];if(!z)continue;z.vy>7.5&&!S0[D]&&Et.play("jump"),S0[D]=z.vy>7.5,z.grounded&&!T0[D]&&(Et.play("land"),_a[D]=.18,xE(z.x,z.y,z.z)),T0[D]=!!z.grounded,_a[D]=Math.max(0,_a[D]-e);let ae=z.x-ut[D].x,Ee=z.y-ut[D].y,Te=z.z-ut[D].z;ae*ae+Ee*Ee+Te*Te>16?ut[D].set(z.x,z.y,z.z):(ut[D].x+=ae*u,ut[D].y+=Ee*u,ut[D].z+=Te*u);let X=-z.facing+Math.PI/2;Nd[D]=A0(Nd[D],X,u);let ve=Math.hypot(z.vx,z.vz),se=z.grounded&&ve>.4?Math.abs(Math.sin(i*.017))*.09:0;if(te.position.set(ut[D].x,ut[D].y+se,ut[D].z),te.rotation.y=Nd[D],(z.dashAnim||0)>.02)H.scale.set(.84,.84,1.32),te.rotation.x=.28;else if(_a[D]>0){let me=_a[D]/.18;H.scale.set(1+.2*me,1-.22*me,1+.2*me),te.rotation.x=0}else if(!z.grounded&&Math.abs(z.vy)>2){let me=Math.min(.22,Math.abs(z.vy)*.016);H.scale.set(1-me*.5,1+me,1-me*.5),te.rotation.x=on(ve*.03,0,.22)}else H.scale.set(1,1,1),te.rotation.x=z.powerAnim>0?Math.sin(z.powerAnim*18)*.35:on(ve*.028,0,.2);let G=z.tiny?.35:1;Cd[D]+=(G-Cd[D])*(1-Math.exp(-12*e)),ba[D].scale.multiplyScalar(Cd[D]),D===0&&(Vd.visible=!!z.kite,z.kite&&(Vd.rotation.z=Math.sin(i*.003)*.12));let $=Kd[D].userData,j=z.grounded&&ve<.4?Math.sin(i*.004+D*1.7):0;$.body.scale.set(1+j*.025,1-j*.03,1+j*.025),$.head.rotation.z=Math.sin(i*.0013+D)*.08,$.orb&&($.orb.material.emissiveIntensity=z.powerAnim>0?6:2.5+Math.sin(i*.006)*.5),$.crown&&($.crown.rotation.z=Math.sin(i*.002)*.06),$.bell&&($.bell.rotation.z=z.powerAnim>0?Math.sin(i*.05)*.6:Math.sin(i*.003)*.1);let de=as(he.level,ut[D].x,ut[D].y,ut[D].z);if(ce.visible=de>-2&&kd.level===0,Rd[D].position.set(ut[D].x,de+.02,ut[D].z),Rd[D].visible=de>-2,Rd[D].material.opacity=.5+Math.sin(i*.004+D)*.2,ce.position.set(ut[D].x,de,ut[D].z),ce.scale.setScalar(Math.max(.42,1-Math.max(0,ut[D].y-de)*.1)),Xc[D].visible=(z.bubble||0)>0,Xc[D].visible&&(Xc[D].scale.setScalar(1+Math.sin(i*.008)*.04),Xc[D].material.uniforms.uA.value=z.bubble<.6?Math.sin(i*.04)>0?1:.3:1),qc[D].visible=(z.stun||0)>0,qc[D].visible?(qc[D].rotation.y=i*.008,qc[D].position.y=2.55+Math.sin(i*.01)*.08,te.rotation.z=Math.sin(i*.012)*.12):te.rotation.z=0,D===0&&(ks.visible=!!z.lantern,z.lantern)){let me=he.level.lanternRadius||4.8;ks.position.set(ut[0].x,de+.05,ut[0].z),ks.scale.setScalar(me*(1+Math.sin(i*.005)*.02))}}let d=((re=he.players[1])==null?void 0:re.tow)&&he.players[0];if(Wr.visible=!!d,d){Di.set(ut[0].x,ut[0].y+1.5,ut[0].z),Ni.set(ut[1].x,ut[1].y+1.3,ut[1].z),Ui.subVectors(Ni,Di);let D=Math.max(.1,Ui.length());Wr.position.addVectors(Di,Ni).multiplyScalar(.5),Wr.scale.set(1,D,1),Wr.quaternion.setFromUnitVectors(Od,Ui.normalize())}if(he.synergy&&he.players[0]&&he.players[1]){os.visible=!0,Di.set(ut[0].x,ut[0].y+.55,ut[0].z),Ni.set(ut[1].x,ut[1].y+.55,ut[1].z),Ui.subVectors(Ni,Di);let D=Math.max(.1,Ui.length());os.position.addVectors(Di,Ni).multiplyScalar(.5),os.scale.set(1,D,1),os.quaternion.setFromUnitVectors(Od,Ui.normalize()),os.material.opacity=.38+Math.sin(i*.01)*.16}else os.visible=!1;let c=he.nails||[];for(let D=0;D<Wd.length;D++){let z=Wd[D],te=c[D];z.visible=!!te,te&&(z.position.set(te.x,te.y,te.z),z.rotation.y=i*.0025)}let f=he.beams||[];for(let D=0;D<x0.length;D++){let z=x0[D],te=f[D];if(z.visible=!!te,te){Di.set(te.x0,te.y0,te.z0),Ni.set(te.x1,te.y1,te.z1),Ui.subVectors(Ni,Di);let H=Math.max(.1,Ui.length());z.position.addVectors(Di,Ni).multiplyScalar(.5),z.scale.set(1,H,1),z.quaternion.setFromUnitVectors(Od,Ui.normalize()),z.material.opacity=Math.min(.95,te.ttl/.42*.95)}}let m=he.waves||[];for(let D=0;D<y0.length;D++){let z=y0[D],te=m[D];z.visible=!!te,te&&(z.position.set(te.x,te.y,te.z),z.scale.setScalar(Math.max(.3,te.r)),z.material.opacity=Math.min(.85,te.ttl/.42*.85))}let y=he.trails||[];for(let D=0;D<_0.length;D++){let z=_0[D],te=y[D];z.visible=!!te,te&&(z.position.set(te.x,te.y,te.z),z.scale.setScalar(Math.max(.15,te.ttl/.24*.95)),z.material.color.set(te.color||"#ffe875"))}let p=he.sparks||[];for(let D=0;D<M0.length;D++){let z=M0[D],te=p[D];if(z.visible=!!te,te){let H=on(1-te.ttl/.6,0,1);z.position.set(te.x,te.y,te.z);for(let ce=0;ce<th;ce++){let ae=z.children[ce],Ee=fE[ce];ae.position.set(Ee.x*H*1.5,Ee.y*H*1.3-H*H*.7,Ee.z*H*1.5),ae.scale.setScalar(1.6*(1-H)+.2),ae.rotation.set(H*6+ce,H*4,0)}z.userData.mat.color.copy(pE.set(te.color)).multiplyScalar(2.5)}}for(let D of Xd)if(D.visible){if(D.userData.life-=e*2.4,D.userData.life<=0){D.visible=!1;continue}D.position.x+=D.userData.vx*e,D.position.z+=D.userData.vz*e,D.position.y+=e*.5,D.scale.setScalar(1+(1-D.userData.life)*1.6),D.material.opacity=.7*D.userData.life}let g=he.pings||[];for(let D=0;D<b0.length;D++){let z=b0[D],te=g[D];z.visible=!!te,te&&(z.position.set(te.x,te.y+Math.sin(i*.01)*.2,te.z),z.material.color.set(te.color))}let S=he.players[0],T=he.players[1];if(S&&T){let D=(ut[0].x+ut[1].x)/2,z=Math.max(.8,(ut[0].y+ut[1].y)/2+1),te=(ut[0].z+ut[1].z)/2,H=Math.hypot(ut[0].x-ut[1].x,ut[0].z-ut[1].z),ce=Math.max(14,Math.min(25,12+H*.85))+(he.chapter===3?4:0),ae=he.view||"diorama";ae!==Zc&&(f0=Zc,Zc=ae,p0=i,ya=he.viewDir||0);let Ee=(se,G,$)=>{if(se==="chase"){let j=Math.cos(ya),de=Math.sin(ya),me=Math.max(9,Math.min(14,8+H*.6));G.set(D-j*me,z+5.5,te-de*me+1.5),$.set(D+j*8,z-1.6,te+de*8);return}if(se==="orbit"){let j=Math.sin(i*22e-5)*.44;$.set(D+.6,z+.3,te-.8);let de=ce*.12,me=ce*.92+.8;G.set($.x+de*Math.cos(j)+me*Math.sin(j),z+ce*.45,$.z-de*Math.sin(j)+me*Math.cos(j));return}if(se==="top"){let j=Math.max(20,Math.min(30,18+H*.5));G.set(D,z+j,te+.6),$.set(D,z,te);return}if(se==="tiny"){let j=Math.max(8,Math.min(15,6.5+H*.7));G.set(D+.8,z+j*.38,te+j),$.set(D+.4,z+.4,te-.4);return}if(se==="side"){let j=Math.cos(ya),de=Math.sin(ya),me=-de,ye=j,Oe=Math.max(16,Math.min(24,14+H*.6)),He=3.2;G.set(D+j*He+me*Oe,z+6,te+de*He+ye*Oe),$.set(D+j*He,z+.4,te+de*He)}else G.set(D+ce*.12,z+ce*.45,te+ce*.92),$.set(D+.6,z+.3,te-.8)},Te=on((i-p0)/1e3,0,1),X=Te*Te*(3-2*Te);Ee(Zc,Id,Pd),X<1?(Ee(f0,m0,g0),zd.lerpVectors(m0,Id,X),Fd.lerpVectors(g0,Pd,X)):(zd.copy(Id),Fd.copy(Pd));let ve=1-Math.exp(-4.5*e);if(w0.lerp(zd,ve),Kc.lerp(Fd,ve),Bs.position.copy(w0),fn>0){fn=Math.max(0,fn-e);let se=fn*fn*1.6;Bs.position.x+=Math.sin(i*.09)*se,Bs.position.y+=Math.sin(i*.11+1)*se}Bs.lookAt(Kc),Bd.follow(Kc.x,Kc.z)}kd.render(e,i),requestAnimationFrame(B0)}requestAnimationFrame(B0);})();
