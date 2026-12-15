"use strict";(()=>{var ep=0,lu=1,tp=2;var Gs=1,np=2,Fr=3,ei=0,nn=1,Et=2,Vn=0,As=1,Sn=2,cu=3,hu=4,ip=5;var Qi=100,sp=101,rp=102,ap=103,op=104,lp=200,cp=201,hp=202,up=203,hl=204,ul=205,fp=206,dp=207,pp=208,mp=209,gp=210,xp=211,yp=212,vp=213,_p=214,fl=0,dl=1,pl=2,Rs=3,ml=4,gl=5,xl=6,yl=7,ql=0,Mp=1,bp=2,ni=0,eo=1,to=2,no=3,Vs=4,io=5,so=6,ro=7,jh="attached",Ep="detached",uu=300,ls=301,Ws=302,Yl=303,Zl=304,ao=306,mi=1e3,Hn=1001,_r=1002,Bt=1003,Kl=1004;var Xs=1005;var Wt=1006,Or=1007;var ii=1008;var Cn=1009,fu=1010,du=1011,Br=1012,Jl=1013,si=1014,zn=1015,xn=1016,$l=1017,jl=1018,kr=1020,pu=35902,mu=35899,gu=1021,xu=1022,Fn=1023,gi=1026,cs=1027,Ql=1028,ec=1029,hs=1030,tc=1031;var nc=1033,oo=33776,lo=33777,co=33778,ho=33779,ic=35840,sc=35841,rc=35842,ac=35843,oc=36196,lc=37492,cc=37496,hc=37488,uc=37489,uo=37490,fc=37491,dc=37808,pc=37809,mc=37810,gc=37811,xc=37812,yc=37813,vc=37814,_c=37815,Mc=37816,bc=37817,Ec=37818,Sc=37819,Tc=37820,wc=37821,Ac=36492,Rc=36494,Cc=36495,Ic=36283,Pc=36284,fo=36285,Lc=36286,Sp=2200,Tp=2201,wp=2202,Cs=2300,Is=2301,cl=2302,Qh=2303,Ss=2400,Ts=2401,Ta=2402,Dc=2500,Ap=2501,yu=0,po=1,Hr=2,Rp=3200;var Gr=0,Cp=1,Hi="",Ft="srgb",En="srgb-linear",wa="linear",vt="srgb";var Es=7680;var eu=519,Ip=512,Pp=513,Lp=514,Nc=515,Dp=516,Np=517,Uc=518,Up=519,vl=35044;var vu="300 es",jn=2e3,Mr=2001;function W0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function X0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function br(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function zp(){let i=br("canvas");return i.style.display="block",i}var dd={},Er=null;function Aa(...i){let e="THREE."+i.shift();Er?Er("log",e,...i):console.log(e,...i)}function Fp(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ke(...i){i=Fp(i);let e="THREE."+i.shift();if(Er)Er("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ze(...i){i=Fp(i);let e="THREE."+i.shift();if(Er)Er("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ws(...i){let e=i.join(" ");e in dd||(dd[e]=!0,ke(...i))}function Op(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Bp={[fl]:dl,[pl]:xl,[ml]:yl,[Rs]:gl,[dl]:fl,[xl]:pl,[yl]:ml,[gl]:Rs},ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pd=1234567,Ma=Math.PI/180,Ps=180/Math.PI;function Qn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]+"-"+pn[e&255]+pn[e>>8&255]+"-"+pn[e>>16&15|64]+pn[e>>24&255]+"-"+pn[t&63|128]+pn[t>>8&255]+"-"+pn[t>>16&255]+pn[t>>24&255]+pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]).toLowerCase()}function at(i,e,t){return Math.max(e,Math.min(t,i))}function _u(i,e){return(i%e+e)%e}function q0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Y0(i,e,t){return i!==e?(t-i)/(e-i):0}function ba(i,e,t){return(1-t)*i+t*e}function Z0(i,e,t,n){return ba(i,e,1-Math.exp(-t*n))}function K0(i,e=1){return e-Math.abs(_u(i,e*2)-e)}function J0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function $0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function j0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Q0(i,e){return i+Math.random()*(e-i)}function eg(i){return i*(.5-Math.random())}function tg(i){i!==void 0&&(pd=i);let e=pd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ng(i){return i*Ma}function ig(i){return i*Ps}function sg(i){return(i&i-1)===0&&i!==0}function rg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ag(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function og(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),h=r((e+n)/2),u=a((e+n)/2),f=r((e-n)/2),c=a((e-n)/2),d=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*u,l*f,l*c,o*h);break;case"YZY":i.set(l*c,o*u,l*f,o*h);break;case"ZXZ":i.set(l*f,l*c,o*u,o*h);break;case"XZX":i.set(o*u,l*p,l*d,o*h);break;case"YXY":i.set(l*d,o*u,l*p,o*h);break;case"ZYZ":i.set(l*p,l*d,o*u,o*h);break;default:ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function $n(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function At(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var mo={DEG2RAD:Ma,RAD2DEG:Ps,generateUUID:Qn,clamp:at,euclideanModulo:_u,mapLinear:q0,inverseLerp:Y0,lerp:ba,damp:Z0,pingpong:K0,smoothstep:J0,smootherstep:$0,randInt:j0,randFloat:Q0,randFloatSpread:eg,seededRandom:tg,degToRad:ng,radToDeg:ig,isPowerOfTwo:sg,ceilPowerOfTwo:rg,floorPowerOfTwo:ag,setQuaternionFromProperEuler:og,normalize:At,denormalize:$n},wu=class wu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};wu.prototype.isVector2=!0;var ge=wu,gn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],h=n[s+1],u=n[s+2],f=n[s+3],c=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(f!==x||l!==c||h!==d||u!==p){let g=l*c+h*d+u*p+f*x;g<0&&(c=-c,d=-d,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){let M=Math.acos(g),S=Math.sin(M);m=Math.sin(m*M)/S,o=Math.sin(o*M)/S,l=l*m+c*o,h=h*m+d*o,u=u*m+p*o,f=f*m+x*o}else{l=l*m+c*o,h=h*m+d*o,u=u*m+p*o,f=f*m+x*o;let M=1/Math.sqrt(l*l+h*h+u*u+f*f);l*=M,h*=M,u*=M,f*=M}}e[t]=l,e[t+1]=h,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],h=n[s+2],u=n[s+3],f=r[a],c=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+u*f+l*d-h*c,e[t+1]=l*p+u*c+h*f-o*d,e[t+2]=h*p+u*d+o*c-l*f,e[t+3]=u*p-o*f-l*c-h*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,h=o(n/2),u=o(s/2),f=o(r/2),c=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=c*u*f+h*d*p,this._y=h*d*f-c*u*p,this._z=h*u*p+c*d*f,this._w=h*u*f-c*d*p;break;case"YXZ":this._x=c*u*f+h*d*p,this._y=h*d*f-c*u*p,this._z=h*u*p-c*d*f,this._w=h*u*f+c*d*p;break;case"ZXY":this._x=c*u*f-h*d*p,this._y=h*d*f+c*u*p,this._z=h*u*p+c*d*f,this._w=h*u*f-c*d*p;break;case"ZYX":this._x=c*u*f-h*d*p,this._y=h*d*f+c*u*p,this._z=h*u*p-c*d*f,this._w=h*u*f+c*d*p;break;case"YZX":this._x=c*u*f+h*d*p,this._y=h*d*f+c*u*p,this._z=h*u*p-c*d*f,this._w=h*u*f-c*d*p;break;case"XZY":this._x=c*u*f-h*d*p,this._y=h*d*f-c*u*p,this._z=h*u*p+c*d*f,this._w=h*u*f+c*d*p;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],h=t[2],u=t[6],f=t[10],c=n+o+f;if(c>0){let d=.5/Math.sqrt(c+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-h)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+h)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-h)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+h)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,h=t._z,u=t._w;return this._x=n*u+a*o+s*h-r*l,this._y=s*u+a*l+r*o-n*h,this._z=r*u+a*h+n*l-s*o,this._w=a*u-n*o-s*l-r*h,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let h=Math.acos(o),u=Math.sin(h);l=Math.sin(l*h)/u,t=Math.sin(t*h)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Au=class Au{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(md.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(md.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,h=2*(a*s-o*n),u=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*h+a*f-o*u,this.y=n+l*u+o*h-r*f,this.z=s+l*f+r*u-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return bh.copy(this).projectOnVector(e),this.sub(bh)}reflect(e){return this.sub(bh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Au.prototype.isVector3=!0;var L=Au,bh=new L,md=new gn,Ru=class Ru{constructor(e,t,n,s,r,a,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,h)}set(e,t,n,s,r,a,o,l,h){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],u=n[4],f=n[7],c=n[2],d=n[5],p=n[8],x=s[0],g=s[3],m=s[6],M=s[1],S=s[4],b=s[7],v=s[2],E=s[5],w=s[8];return r[0]=a*x+o*M+l*v,r[3]=a*g+o*S+l*E,r[6]=a*m+o*b+l*w,r[1]=h*x+u*M+f*v,r[4]=h*g+u*S+f*E,r[7]=h*m+u*b+f*w,r[2]=c*x+d*M+p*v,r[5]=c*g+d*S+p*E,r[8]=c*m+d*b+p*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],u=e[8];return t*a*u-t*o*h-n*r*u+n*o*l+s*r*h-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],u=e[8],f=u*a-o*h,c=o*l-u*r,d=h*r-a*l,p=t*f+n*c+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=f*x,e[1]=(s*h-u*n)*x,e[2]=(o*n-s*a)*x,e[3]=c*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=d*x,e[7]=(n*l-h*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*a+h*o)+a+e,-s*h,s*l,-s*(-h*a+l*o)+o+t,0,0,1),this}scale(e,t){return ws("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Eh.makeScale(e,t)),this}rotate(e){return ws("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Eh.makeRotation(-e)),this}translate(e,t){return ws("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Eh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ru.prototype.isMatrix3=!0;var je=Ru,Eh=new je,gd=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xd=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lg(){let i={enabled:!0,workingColorSpace:En,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===vt&&(s.r=Li(s.r),s.g=Li(s.g),s.b=Li(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===vt&&(s.r=vr(s.r),s.g=vr(s.g),s.b=vr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hi?wa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ws("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ws("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[En]:{primaries:e,whitePoint:n,transfer:wa,toXYZ:gd,fromXYZ:xd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:e,whitePoint:n,transfer:vt,toXYZ:gd,fromXYZ:xd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),i}var rt=lg();function Li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var tr,_l=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{tr===void 0&&(tr=br("canvas")),tr.width=e.width,tr.height=e.height;let s=tr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=tr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=br("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Li(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Li(t[n]/255)*255):t[n]=Li(t[n]);return{data:t,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},cg=0,Sr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=Qn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Sh(s[a].image)):r.push(Sh(s[a]))}else r=Sh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Sh(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?_l.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}var hg=0,Th=new L,en=class i extends ti{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Hn,s=Hn,r=Wt,a=ii,o=Fn,l=Cn,h=i.DEFAULT_ANISOTROPY,u=Hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=Qn(),this.name="",this.source=new Sr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Th).x}get height(){return this.source.getSize(Th).y}get depth(){return this.source.getSize(Th).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==uu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case mi:e.x=e.x-Math.floor(e.x);break;case Hn:e.x=e.x<0?0:1;break;case _r:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case mi:e.y=e.y-Math.floor(e.y);break;case Hn:e.y=e.y<0?0:1;break;case _r:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=uu;en.DEFAULT_ANISOTROPY=1;var Cu=class Cu{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,h=l[0],u=l[4],f=l[8],c=l[1],d=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(u-c)<.01&&Math.abs(f-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+c)<.1&&Math.abs(f+x)<.1&&Math.abs(p+g)<.1&&Math.abs(h+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(h+1)/2,b=(d+1)/2,v=(m+1)/2,E=(u+c)/4,w=(f+x)/4,y=(p+g)/4;return S>b&&S>v?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=E/n,r=w/n):b>v?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=E/s,r=y/s):v<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(v),n=w/r,s=y/r),this.set(n,s,r,t),this}let M=Math.sqrt((g-p)*(g-p)+(f-x)*(f-x)+(c-u)*(c-u));return Math.abs(M)<.001&&(M=1),this.x=(g-p)/M,this.y=(f-x)/M,this.z=(c-u)/M,this.w=Math.acos((h+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Cu.prototype.isVector4=!0;var Mt=Cu,Ml=class extends ti{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:n.depth},r=new en(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Sr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},tn=class extends Ml{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ra=class extends en{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var bl=class extends en{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xl=class Xl{constructor(e,t,n,s,r,a,o,l,h,u,f,c,d,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,h,u,f,c,d,p,x,g)}set(e,t,n,s,r,a,o,l,h,u,f,c,d,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=h,m[6]=u,m[10]=f,m[14]=c,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/nr.setFromMatrixColumn(e,0).length(),r=1/nr.setFromMatrixColumn(e,1).length(),a=1/nr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),h=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let c=a*u,d=a*f,p=o*u,x=o*f;t[0]=l*u,t[4]=-l*f,t[8]=h,t[1]=d+p*h,t[5]=c-x*h,t[9]=-o*l,t[2]=x-c*h,t[6]=p+d*h,t[10]=a*l}else if(e.order==="YXZ"){let c=l*u,d=l*f,p=h*u,x=h*f;t[0]=c+x*o,t[4]=p*o-d,t[8]=a*h,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=d*o-p,t[6]=x+c*o,t[10]=a*l}else if(e.order==="ZXY"){let c=l*u,d=l*f,p=h*u,x=h*f;t[0]=c-x*o,t[4]=-a*f,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*u,t[9]=x-c*o,t[2]=-a*h,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let c=a*u,d=a*f,p=o*u,x=o*f;t[0]=l*u,t[4]=p*h-d,t[8]=c*h+x,t[1]=l*f,t[5]=x*h+c,t[9]=d*h-p,t[2]=-h,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let c=a*l,d=a*h,p=o*l,x=o*h;t[0]=l*u,t[4]=x-c*f,t[8]=p*f+d,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-h*u,t[6]=d*f+p,t[10]=c-x*f}else if(e.order==="XZY"){let c=a*l,d=a*h,p=o*l,x=o*h;t[0]=l*u,t[4]=-f,t[8]=h*u,t[1]=c*f+x,t[5]=a*u,t[9]=d*f-p,t[2]=p*f-d,t[6]=o*u,t[10]=x*f+c}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ug,e,fg)}lookAt(e,t,n){let s=this.elements;return Dn.subVectors(e,t),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),Yi.crossVectors(n,Dn),Yi.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),Yi.crossVectors(n,Dn)),Yi.normalize(),No.crossVectors(Dn,Yi),s[0]=Yi.x,s[4]=No.x,s[8]=Dn.x,s[1]=Yi.y,s[5]=No.y,s[9]=Dn.y,s[2]=Yi.z,s[6]=No.z,s[10]=Dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],u=n[1],f=n[5],c=n[9],d=n[13],p=n[2],x=n[6],g=n[10],m=n[14],M=n[3],S=n[7],b=n[11],v=n[15],E=s[0],w=s[4],y=s[8],T=s[12],P=s[1],N=s[5],z=s[9],K=s[13],$=s[2],X=s[6],ne=s[10],te=s[14],le=s[3],fe=s[7],_e=s[11],Me=s[15];return r[0]=a*E+o*P+l*$+h*le,r[4]=a*w+o*N+l*X+h*fe,r[8]=a*y+o*z+l*ne+h*_e,r[12]=a*T+o*K+l*te+h*Me,r[1]=u*E+f*P+c*$+d*le,r[5]=u*w+f*N+c*X+d*fe,r[9]=u*y+f*z+c*ne+d*_e,r[13]=u*T+f*K+c*te+d*Me,r[2]=p*E+x*P+g*$+m*le,r[6]=p*w+x*N+g*X+m*fe,r[10]=p*y+x*z+g*ne+m*_e,r[14]=p*T+x*K+g*te+m*Me,r[3]=M*E+S*P+b*$+v*le,r[7]=M*w+S*N+b*X+v*fe,r[11]=M*y+S*z+b*ne+v*_e,r[15]=M*T+S*K+b*te+v*Me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],h=e[13],u=e[2],f=e[6],c=e[10],d=e[14],p=e[3],x=e[7],g=e[11],m=e[15],M=l*d-h*c,S=o*d-h*f,b=o*c-l*f,v=a*d-h*u,E=a*c-l*u,w=a*f-o*u;return t*(x*M-g*S+m*b)-n*(p*M-g*v+m*E)+s*(p*S-x*v+m*w)-r*(p*b-x*E+g*w)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],h=e[6],u=e[10];return t*(a*u-o*h)-n*(r*u-o*l)+s*(r*h-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],u=e[8],f=e[9],c=e[10],d=e[11],p=e[12],x=e[13],g=e[14],m=e[15],M=t*o-n*a,S=t*l-s*a,b=t*h-r*a,v=n*l-s*o,E=n*h-r*o,w=s*h-r*l,y=u*x-f*p,T=u*g-c*p,P=u*m-d*p,N=f*g-c*x,z=f*m-d*x,K=c*m-d*g,$=M*K-S*z+b*N+v*P-E*T+w*y;if($===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/$;return e[0]=(o*K-l*z+h*N)*X,e[1]=(s*z-n*K-r*N)*X,e[2]=(x*w-g*E+m*v)*X,e[3]=(c*E-f*w-d*v)*X,e[4]=(l*P-a*K-h*T)*X,e[5]=(t*K-s*P+r*T)*X,e[6]=(g*b-p*w-m*S)*X,e[7]=(u*w-c*b+d*S)*X,e[8]=(a*z-o*P+h*y)*X,e[9]=(n*P-t*z-r*y)*X,e[10]=(p*E-x*b+m*M)*X,e[11]=(f*b-u*E-d*M)*X,e[12]=(o*T-a*N-l*y)*X,e[13]=(t*N-n*T+s*y)*X,e[14]=(x*S-p*v-g*M)*X,e[15]=(u*v-f*S+c*M)*X,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,h=r*a,u=r*o;return this.set(h*a+n,h*o-s*l,h*l+s*o,0,h*o+s*l,u*o+n,u*l-s*a,0,h*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,h=r+r,u=a+a,f=o+o,c=r*h,d=r*u,p=r*f,x=a*u,g=a*f,m=o*f,M=l*h,S=l*u,b=l*f,v=n.x,E=n.y,w=n.z;return s[0]=(1-(x+m))*v,s[1]=(d+b)*v,s[2]=(p-S)*v,s[3]=0,s[4]=(d-b)*E,s[5]=(1-(c+m))*E,s[6]=(g+M)*E,s[7]=0,s[8]=(p+S)*w,s[9]=(g-M)*w,s[10]=(1-(c+x))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=nr.set(s[0],s[1],s[2]).length(),o=nr.set(s[4],s[5],s[6]).length(),l=nr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Zn.copy(this);let h=1/a,u=1/o,f=1/l;return Zn.elements[0]*=h,Zn.elements[1]*=h,Zn.elements[2]*=h,Zn.elements[4]*=u,Zn.elements[5]*=u,Zn.elements[6]*=u,Zn.elements[8]*=f,Zn.elements[9]*=f,Zn.elements[10]*=f,t.setFromRotationMatrix(Zn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=jn,l=!1){let h=this.elements,u=2*r/(t-e),f=2*r/(n-s),c=(t+e)/(t-e),d=(n+s)/(n-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===jn)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Mr)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=c,h[12]=0,h[1]=0,h[5]=f,h[9]=d,h[13]=0,h[2]=0,h[6]=0,h[10]=p,h[14]=x,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=jn,l=!1){let h=this.elements,u=2/(t-e),f=2/(n-s),c=-(t+e)/(t-e),d=-(n+s)/(n-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===jn)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Mr)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=0,h[12]=c,h[1]=0,h[5]=f,h[9]=0,h[13]=d,h[2]=0,h[6]=0,h[10]=p,h[14]=x,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Xl.prototype.isMatrix4=!0;var Qe=Xl,nr=new L,Zn=new Qe,ug=new L(0,0,0),fg=new L(1,1,1),Yi=new L,No=new L,Dn=new L,yd=new Qe,vd=new gn,xi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],u=s[9],f=s[2],c=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(c,h),this._z=0);break;case"YXZ":this._x=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-at(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(c,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(c,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return yd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vd.setFromEuler(this),this.setFromQuaternion(vd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xi.DEFAULT_ORDER="XYZ";var Ca=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},dg=0,_d=new L,ir=new gn,Ti=new Qe,Uo=new L,ha=new L,pg=new L,mg=new gn,Md=new L(1,0,0),bd=new L(0,1,0),Ed=new L(0,0,1),Sd={type:"added"},gg={type:"removed"},sr={type:"childadded",child:null},wh={type:"childremoved",child:null},zt=class i extends ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=Qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new xi,n=new gn,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qe},normalMatrix:{value:new je}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ca,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ir.setFromAxisAngle(e,t),this.quaternion.multiply(ir),this}rotateOnWorldAxis(e,t){return ir.setFromAxisAngle(e,t),this.quaternion.premultiply(ir),this}rotateX(e){return this.rotateOnAxis(Md,e)}rotateY(e){return this.rotateOnAxis(bd,e)}rotateZ(e){return this.rotateOnAxis(Ed,e)}translateOnAxis(e,t){return _d.copy(e).applyQuaternion(this.quaternion),this.position.add(_d.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Md,e)}translateY(e){return this.translateOnAxis(bd,e)}translateZ(e){return this.translateOnAxis(Ed,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Uo.copy(e):Uo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ha.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(ha,Uo,this.up):Ti.lookAt(Uo,ha,this.up),this.quaternion.setFromRotationMatrix(Ti),s&&(Ti.extractRotation(s.matrixWorld),ir.setFromRotationMatrix(Ti),this.quaternion.premultiply(ir.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sd),sr.child=e,this.dispatchEvent(sr),sr.child=null):Ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gg),wh.child=e,this.dispatchEvent(wh),wh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sd),sr.child=e,this.dispatchEvent(sr),sr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ha,e,pg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ha,mg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,u=l.length;h<u;h++){let f=l[h];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),h=a(e.textures),u=a(e.images),f=a(e.shapes),c=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),c.length>0&&(n.skeletons=c),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let h in o){let u=o[h];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};zt.DEFAULT_UP=new L(0,1,0);zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var De=class extends zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},xg={type:"move"},Tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new De,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new De,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new De,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),m=this._getHandJoint(h,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],c=u.position.distanceTo(f.position),d=.02,p=.005;h.inputState.pinching&&c>d+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&c<=d-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new De;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},kp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zi={h:0,s:0,l:0},zo={h:0,s:0,l:0};function Ah(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ce=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,rt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=rt.workingColorSpace){if(e=_u(e,1),t=at(t,0,1),n=at(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ah(a,r,e+1/3),this.g=Ah(a,r,e),this.b=Ah(a,r,e-1/3)}return rt.colorSpaceToWorking(this,s),this}setStyle(e,t=Ft){function n(r){r!==void 0&&parseFloat(r)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){let n=kp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Li(e.r),this.g=Li(e.g),this.b=Li(e.b),this}copyLinearToSRGB(e){return this.r=vr(e.r),this.g=vr(e.g),this.b=vr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return rt.workingToColorSpace(mn.copy(this),e),Math.round(at(mn.r*255,0,255))*65536+Math.round(at(mn.g*255,0,255))*256+Math.round(at(mn.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace(mn.copy(this),t);let n=mn.r,s=mn.g,r=mn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,h,u=(o+a)/2;if(o===a)l=0,h=0;else{let f=a-o;switch(h=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=h,e.l=u,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace(mn.copy(this),t),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=Ft){rt.workingToColorSpace(mn.copy(this),e);let t=mn.r,n=mn.g,s=mn.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Zi),this.setHSL(Zi.h+e,Zi.s+t,Zi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Zi),e.getHSL(zo);let n=ba(Zi.h,zo.h,t),s=ba(Zi.s,zo.s,t),r=ba(Zi.l,zo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new Ce;Ce.NAMES=kp;var Ia=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ce(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ls=class extends zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Kn=new L,wi=new L,Rh=new L,Ai=new L,rr=new L,ar=new L,Td=new L,Ch=new L,Ih=new L,Ph=new L,Lh=new Mt,Dh=new Mt,Nh=new Mt,Pi=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Kn.subVectors(e,t),s.cross(Kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Kn.subVectors(s,t),wi.subVectors(n,t),Rh.subVectors(e,t);let a=Kn.dot(Kn),o=Kn.dot(wi),l=Kn.dot(Rh),h=wi.dot(wi),u=wi.dot(Rh),f=a*h-o*o;if(f===0)return r.set(0,0,0),null;let c=1/f,d=(h*l-o*u)*c,p=(a*u-o*l)*c;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ai.x),l.addScaledVector(a,Ai.y),l.addScaledVector(o,Ai.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Lh.setScalar(0),Dh.setScalar(0),Nh.setScalar(0),Lh.fromBufferAttribute(e,t),Dh.fromBufferAttribute(e,n),Nh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Lh,r.x),a.addScaledVector(Dh,r.y),a.addScaledVector(Nh,r.z),a}static isFrontFacing(e,t,n,s){return Kn.subVectors(n,t),wi.subVectors(e,t),Kn.cross(wi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Kn.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),Kn.cross(wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;rr.subVectors(s,n),ar.subVectors(r,n),Ch.subVectors(e,n);let l=rr.dot(Ch),h=ar.dot(Ch);if(l<=0&&h<=0)return t.copy(n);Ih.subVectors(e,s);let u=rr.dot(Ih),f=ar.dot(Ih);if(u>=0&&f<=u)return t.copy(s);let c=l*f-u*h;if(c<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(rr,a);Ph.subVectors(e,r);let d=rr.dot(Ph),p=ar.dot(Ph);if(p>=0&&d<=p)return t.copy(r);let x=d*h-l*p;if(x<=0&&h>=0&&p<=0)return o=h/(h-p),t.copy(n).addScaledVector(ar,o);let g=u*p-d*f;if(g<=0&&f-u>=0&&d-p>=0)return Td.subVectors(r,s),o=(f-u)/(f-u+(d-p)),t.copy(s).addScaledVector(Td,o);let m=1/(g+x+c);return a=x*m,o=c*m,t.copy(n).addScaledVector(rr,a).addScaledVector(ar,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Un=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Jn):Jn.fromBufferAttribute(r,a),Jn.applyMatrix4(e.matrixWorld),this.expandByPoint(Jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fo.copy(n.boundingBox)),Fo.applyMatrix4(e.matrixWorld),this.union(Fo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Jn),Jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ua),Oo.subVectors(this.max,ua),or.subVectors(e.a,ua),lr.subVectors(e.b,ua),cr.subVectors(e.c,ua),Ki.subVectors(lr,or),Ji.subVectors(cr,lr),vs.subVectors(or,cr);let t=[0,-Ki.z,Ki.y,0,-Ji.z,Ji.y,0,-vs.z,vs.y,Ki.z,0,-Ki.x,Ji.z,0,-Ji.x,vs.z,0,-vs.x,-Ki.y,Ki.x,0,-Ji.y,Ji.x,0,-vs.y,vs.x,0];return!Uh(t,or,lr,cr,Oo)||(t=[1,0,0,0,1,0,0,0,1],!Uh(t,or,lr,cr,Oo))?!1:(Bo.crossVectors(Ki,Ji),t=[Bo.x,Bo.y,Bo.z],Uh(t,or,lr,cr,Oo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ri=[new L,new L,new L,new L,new L,new L,new L,new L],Jn=new L,Fo=new Un,or=new L,lr=new L,cr=new L,Ki=new L,Ji=new L,vs=new L,ua=new L,Oo=new L,Bo=new L,_s=new L;function Uh(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){_s.fromArray(i,r);let o=s.x*Math.abs(_s.x)+s.y*Math.abs(_s.y)+s.z*Math.abs(_s.z),l=e.dot(_s),h=t.dot(_s),u=n.dot(_s);if(Math.max(-Math.max(l,h,u),Math.min(l,h,u))>o)return!1}return!0}var Jt=new L,ko=new ge,yg=0,Ot=class extends ti{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=vl,this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ko.fromBufferAttribute(this,t),ko.applyMatrix3(e),this.setXY(t,ko.x,ko.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=$n(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=At(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=$n(t,this.array)),t}setX(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=$n(t,this.array)),t}setY(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=$n(t,this.array)),t}setZ(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=$n(t,this.array)),t}setW(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),n=At(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),n=At(n,this.array),s=At(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),n=At(n,this.array),s=At(s,this.array),r=At(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==vl&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}};var Pa=class extends Ot{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var La=class extends Ot{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var $e=class extends Ot{constructor(e,t,n){super(new Float32Array(e),t,n)}},vg=new Un,fa=new L,zh=new L,wn=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):vg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fa.subVectors(e,this.center);let t=fa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(fa,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fa.copy(e.center).add(zh)),this.expandByPoint(fa.copy(e.center).sub(zh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},_g=0,kn=new Qe,Fh=new zt,hr=new L,Nn=new Un,da=new Un,ln=new L,bt=class i extends ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_g++}),this.uuid=Qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(W0(e)?La:Pa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return kn.makeRotationFromQuaternion(e),this.applyMatrix4(kn),this}rotateX(e){return kn.makeRotationX(e),this.applyMatrix4(kn),this}rotateY(e){return kn.makeRotationY(e),this.applyMatrix4(kn),this}rotateZ(e){return kn.makeRotationZ(e),this.applyMatrix4(kn),this}translate(e,t,n){return kn.makeTranslation(e,t,n),this.applyMatrix4(kn),this}scale(e,t,n){return kn.makeScale(e,t,n),this.applyMatrix4(kn),this}lookAt(e){return Fh.lookAt(e),Fh.updateMatrix(),this.applyMatrix4(Fh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hr).negate(),this.translate(hr.x,hr.y,hr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new $e(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Nn.setFromBufferAttribute(r),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(Nn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];da.setFromBufferAttribute(o),this.morphTargetsRelative?(ln.addVectors(Nn.min,da.min),Nn.expandByPoint(ln),ln.addVectors(Nn.max,da.max),Nn.expandByPoint(ln)):(Nn.expandByPoint(da.min),Nn.expandByPoint(da.max))}Nn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)ln.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ln));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let h=0,u=o.count;h<u;h++)ln.fromBufferAttribute(o,h),l&&(hr.fromBufferAttribute(e,h),ln.add(hr)),s=Math.max(s,n.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ot(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[];for(let y=0;y<n.count;y++)o[y]=new L,l[y]=new L;let h=new L,u=new L,f=new L,c=new ge,d=new ge,p=new ge,x=new L,g=new L;function m(y,T,P){h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,T),f.fromBufferAttribute(n,P),c.fromBufferAttribute(r,y),d.fromBufferAttribute(r,T),p.fromBufferAttribute(r,P),u.sub(h),f.sub(h),d.sub(c),p.sub(c);let N=1/(d.x*p.y-p.x*d.y);isFinite(N)&&(x.copy(u).multiplyScalar(p.y).addScaledVector(f,-d.y).multiplyScalar(N),g.copy(f).multiplyScalar(d.x).addScaledVector(u,-p.x).multiplyScalar(N),o[y].add(x),o[T].add(x),o[P].add(x),l[y].add(g),l[T].add(g),l[P].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let y=0,T=M.length;y<T;++y){let P=M[y],N=P.start,z=P.count;for(let K=N,$=N+z;K<$;K+=3)m(e.getX(K+0),e.getX(K+1),e.getX(K+2))}let S=new L,b=new L,v=new L,E=new L;function w(y){v.fromBufferAttribute(s,y),E.copy(v);let T=o[y];S.copy(T),S.sub(v.multiplyScalar(v.dot(T))).normalize(),b.crossVectors(E,T);let N=b.dot(l[y])<0?-1:1;a.setXYZW(y,S.x,S.y,S.z,N)}for(let y=0,T=M.length;y<T;++y){let P=M[y],N=P.start,z=P.count;for(let K=N,$=N+z;K<$;K+=3)w(e.getX(K+0)),w(e.getX(K+1)),w(e.getX(K+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ot(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let c=0,d=n.count;c<d;c++)n.setXYZ(c,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,h=new L,u=new L,f=new L;if(e)for(let c=0,d=e.count;c<d;c+=3){let p=e.getX(c+0),x=e.getX(c+1),g=e.getX(c+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),h.fromBufferAttribute(n,g),o.add(u),l.add(u),h.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let c=0,d=t.count;c<d;c+=3)s.fromBufferAttribute(t,c+0),r.fromBufferAttribute(t,c+1),a.fromBufferAttribute(t,c+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(c+0,u.x,u.y,u.z),n.setXYZ(c+1,u.x,u.y,u.z),n.setXYZ(c+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ln.fromBufferAttribute(e,t),ln.normalize(),e.setXYZ(t,ln.x,ln.y,ln.z)}toNonIndexed(){function e(o,l){let h=o.array,u=o.itemSize,f=o.normalized,c=new h.constructor(l.length*u),d=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*u;for(let m=0;m<u;m++)c[p++]=h[d++]}return new Ot(c,u,f)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=e(l,n);t.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let u=0,f=h.length;u<f;u++){let c=h[u],d=e(c,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let h=n[l];e.data.attributes[l]=h.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],u=[];for(let f=0,c=h.length;f<c;f++){let d=h[f];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(t))}let r=e.morphAttributes;for(let h in r){let u=[],f=r[h];for(let c=0,d=f.length;c<d;c++)u.push(f[c].clone(t));this.morphAttributes[h]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,u=a.length;h<u;h++){let f=a[h];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ds=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=vl,this.updateRanges=[],this.version=0,this.uuid=Qn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},bn=new L,es=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix4(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyNormalMatrix(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.transformDirection(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=$n(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=At(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=At(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=At(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=At(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=At(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=$n(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=$n(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=$n(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=$n(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=At(t,this.array),n=At(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=At(t,this.array),n=At(n,this.array),s=At(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=At(t,this.array),n=At(n,this.array),s=At(s,this.array),r=At(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Aa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ot(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Aa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Mg=0,cn=class extends ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mg++}),this.uuid=Qn(),this.name="",this.type="Material",this.blending=As,this.side=ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hl,this.blendDst=ul,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=Rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=eu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Es,this.stencilZFail=Es,this.stencilZPass=Es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ke(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==As&&(n.blending=this.blending),this.side!==ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==hl&&(n.blendSrc=this.blendSrc),this.blendDst!==ul&&(n.blendDst=this.blendDst),this.blendEquation!==Qi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Rs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==eu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Es&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Es&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Es&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ce().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ge().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ge().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},wr=class extends cn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ur,pa=new L,fr=new L,dr=new L,pr=new ge,ma=new ge,Hp=new Qe,Ho=new L,ga=new L,Go=new L,wd=new ge,Oh=new ge,Ad=new ge,Da=class extends zt{constructor(e=new wr){if(super(),this.isSprite=!0,this.type="Sprite",ur===void 0){ur=new bt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ds(t,5);ur.setIndex([0,1,2,0,2,3]),ur.setAttribute("position",new es(n,3,0,!1)),ur.setAttribute("uv",new es(n,2,3,!1))}this.geometry=ur,this.material=e,this.center=new ge(.5,.5),this.count=1}raycast(e,t){e.camera===null&&Ze('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),fr.setFromMatrixScale(this.matrixWorld),Hp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),dr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&fr.multiplyScalar(-dr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Vo(Ho.set(-.5,-.5,0),dr,a,fr,s,r),Vo(ga.set(.5,-.5,0),dr,a,fr,s,r),Vo(Go.set(.5,.5,0),dr,a,fr,s,r),wd.set(0,0),Oh.set(1,0),Ad.set(1,1);let o=e.ray.intersectTriangle(Ho,ga,Go,!1,pa);if(o===null&&(Vo(ga.set(-.5,.5,0),dr,a,fr,s,r),Oh.set(0,1),o=e.ray.intersectTriangle(Ho,Go,ga,!1,pa),o===null))return;let l=e.ray.origin.distanceTo(pa);l<e.near||l>e.far||t.push({distance:l,point:pa.clone(),uv:Pi.getInterpolation(pa,Ho,ga,Go,wd,Oh,Ad,new ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Vo(i,e,t,n,s,r){pr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ma.x=r*pr.x-s*pr.y,ma.y=s*pr.x+r*pr.y):ma.copy(pr),i.copy(e),i.x+=ma.x,i.y+=ma.y,i.applyMatrix4(Hp)}var Ci=new L,Bh=new L,Wo=new L,$i=new L,kh=new L,Xo=new L,Hh=new L,Ns=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ci.copy(this.origin).addScaledVector(this.direction,t),Ci.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Bh.copy(e).add(t).multiplyScalar(.5),Wo.copy(t).sub(e).normalize(),$i.copy(this.origin).sub(Bh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Wo),o=$i.dot(this.direction),l=-$i.dot(Wo),h=$i.lengthSq(),u=Math.abs(1-a*a),f,c,d,p;if(u>0)if(f=a*l-o,c=a*o-l,p=r*u,f>=0)if(c>=-p)if(c<=p){let x=1/u;f*=x,c*=x,d=f*(f+a*c+2*o)+c*(a*f+c+2*l)+h}else c=r,f=Math.max(0,-(a*c+o)),d=-f*f+c*(c+2*l)+h;else c=-r,f=Math.max(0,-(a*c+o)),d=-f*f+c*(c+2*l)+h;else c<=-p?(f=Math.max(0,-(-a*r+o)),c=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+c*(c+2*l)+h):c<=p?(f=0,c=Math.min(Math.max(-r,-l),r),d=c*(c+2*l)+h):(f=Math.max(0,-(a*r+o)),c=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+c*(c+2*l)+h);else c=a>0?-r:r,f=Math.max(0,-(a*c+o)),d=-f*f+c*(c+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Bh).addScaledVector(Wo,c),d}intersectSphere(e,t){Ci.subVectors(e.center,this.origin);let n=Ci.dot(this.direction),s=Ci.dot(Ci)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,h=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,c=this.origin;return h>=0?(n=(e.min.x-c.x)*h,s=(e.max.x-c.x)*h):(n=(e.max.x-c.x)*h,s=(e.min.x-c.x)*h),u>=0?(r=(e.min.y-c.y)*u,a=(e.max.y-c.y)*u):(r=(e.max.y-c.y)*u,a=(e.min.y-c.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-c.z)*f,l=(e.max.z-c.z)*f):(o=(e.max.z-c.z)*f,l=(e.min.z-c.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ci)!==null}intersectTriangle(e,t,n,s,r){kh.subVectors(t,e),Xo.subVectors(n,e),Hh.crossVectors(kh,Xo);let a=this.direction.dot(Hh),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;$i.subVectors(this.origin,e);let l=o*this.direction.dot(Xo.crossVectors($i,Xo));if(l<0)return null;let h=o*this.direction.dot(kh.cross($i));if(h<0||l+h>a)return null;let u=-o*$i.dot(Hh);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qe=class extends cn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=ql,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Rd=new Qe,Ms=new Ns,qo=new wn,Cd=new L,Yo=new L,Zo=new L,Ko=new L,Gh=new L,Jo=new L,Id=new L,$o=new L,F=class extends zt{constructor(e=new bt,t=new qe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Jo.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let u=o[l],f=r[l];u!==0&&(Gh.fromBufferAttribute(f,e),a?Jo.addScaledVector(Gh,u):Jo.addScaledVector(Gh.sub(t),u))}t.add(Jo)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qo.copy(n.boundingSphere),qo.applyMatrix4(r),Ms.copy(e.ray).recast(e.near),!(qo.containsPoint(Ms.origin)===!1&&(Ms.intersectSphere(qo,Cd)===null||Ms.origin.distanceToSquared(Cd)>(e.far-e.near)**2))&&(Rd.copy(r).invert(),Ms.copy(e.ray).applyMatrix4(Rd),!(n.boundingBox!==null&&Ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ms)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,c=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=c.length;p<x;p++){let g=c[p],m=a[g.materialIndex],M=Math.max(g.start,d.start),S=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let b=M,v=S;b<v;b+=3){let E=o.getX(b),w=o.getX(b+1),y=o.getX(b+2);s=jo(this,m,e,n,h,u,f,E,w,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let M=o.getX(g),S=o.getX(g+1),b=o.getX(g+2);s=jo(this,a,e,n,h,u,f,M,S,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=c.length;p<x;p++){let g=c[p],m=a[g.materialIndex],M=Math.max(g.start,d.start),S=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let b=M,v=S;b<v;b+=3){let E=b,w=b+1,y=b+2;s=jo(this,m,e,n,h,u,f,E,w,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let M=g,S=g+1,b=g+2;s=jo(this,a,e,n,h,u,f,M,S,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function bg(i,e,t,n,s,r,a,o){let l;if(e.side===nn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ei,o),l===null)return null;$o.copy(o),$o.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo($o);return h<t.near||h>t.far?null:{distance:h,point:$o.clone(),object:i}}function jo(i,e,t,n,s,r,a,o,l,h){i.getVertexPosition(o,Yo),i.getVertexPosition(l,Zo),i.getVertexPosition(h,Ko);let u=bg(i,e,t,n,Yo,Zo,Ko,Id);if(u){let f=new L;Pi.getBarycoord(Id,Yo,Zo,Ko,f),s&&(u.uv=Pi.getInterpolatedAttribute(s,o,l,h,f,new ge)),r&&(u.uv1=Pi.getInterpolatedAttribute(r,o,l,h,f,new ge)),a&&(u.normal=Pi.getInterpolatedAttribute(a,o,l,h,f,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let c={a:o,b:l,c:h,normal:new L,materialIndex:0};Pi.getNormal(Yo,Zo,Ko,c.normal),u.face=c,u.barycoord=f}return u}var xa=new Mt,Pd=new Mt,Ld=new Mt,Eg=new Mt,Dd=new Qe,Qo=new L,Vh=new wn,Nd=new Qe,Wh=new Ns,Us=class extends F{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=jh,this.bindMatrix=new Qe,this.bindMatrixInverse=new Qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Un),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Qo),this.boundingBox.expandByPoint(Qo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new wn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Qo),this.boundingSphere.expandByPoint(Qo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vh.copy(this.boundingSphere),Vh.applyMatrix4(s),e.ray.intersectsSphere(Vh)!==!1&&(Nd.copy(s).invert(),Wh.copy(e.ray).applyMatrix4(Nd),!(this.boundingBox!==null&&Wh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Wh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Mt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===jh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ep?this.bindMatrixInverse.copy(this.bindMatrix).invert():ke("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Pd.fromBufferAttribute(s.attributes.skinIndex,e),Ld.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(xa.copy(t),t.set(0,0,0,0)):(xa.set(...t,1),t.set(0,0,0)),xa.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Ld.getComponent(r);if(a!==0){let o=Pd.getComponent(r);Dd.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Eg.copy(xa).applyMatrix4(Dd),a)}}return t.isVector4&&(t.w=xa.w),t.applyMatrix4(this.bindMatrixInverse)}},Ar=class extends zt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ts=class extends en{constructor(e=null,t=1,n=1,s,r,a,o,l,h=Bt,u=Bt,f,c){super(null,a,o,l,h,u,s,r,f,c),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ud=new Qe,Sg=new Qe,Na=class i{constructor(e=[],t=[]){this.uuid=Qn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ke("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Sg;Ud.multiplyMatrices(o,t[r]),Ud.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ts(t,e,e,Fn,zn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(ke("Skeleton: No bone found with UUID:",r),a=new Ar),this.bones.push(a),this.boneInverses.push(new Qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},ns=class extends Ot{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},mr=new Qe,zd=new Qe,el=[],Fd=new Un,Tg=new Qe,ya=new F,va=new wn,Ua=class extends F{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ns(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Tg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Un),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,mr),Fd.copy(e.boundingBox).applyMatrix4(mr),this.boundingBox.union(Fd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new wn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,mr),va.copy(e.boundingSphere).applyMatrix4(mr),this.boundingSphere.union(va)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ya.geometry=this.geometry,ya.material=this.material,ya.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),va.copy(this.boundingSphere),va.applyMatrix4(n),e.ray.intersectsSphere(va)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,mr),zd.multiplyMatrices(n,mr),ya.matrixWorld=zd,ya.raycast(e,el);for(let a=0,o=el.length;a<o;a++){let l=el[a];l.instanceId=r,l.object=this,t.push(l)}el.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ns(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ts(new Float32Array(s*this.count),s,this.count,Ql,zn));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<n.length;h++)a+=n[h];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Xh=new L,wg=new L,Ag=new je,di=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Xh.subVectors(n,t).cross(wg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Xh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ag.getNormalMatrix(e),s=this.coplanarPoint(Xh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},bs=new wn,Rg=new ge(.5,.5),tl=new L,Rr=class{constructor(e=new di,t=new di,n=new di,s=new di,r=new di,a=new di){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=jn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],h=r[3],u=r[4],f=r[5],c=r[6],d=r[7],p=r[8],x=r[9],g=r[10],m=r[11],M=r[12],S=r[13],b=r[14],v=r[15];if(s[0].setComponents(h-a,d-u,m-p,v-M).normalize(),s[1].setComponents(h+a,d+u,m+p,v+M).normalize(),s[2].setComponents(h+o,d+f,m+x,v+S).normalize(),s[3].setComponents(h-o,d-f,m-x,v-S).normalize(),n)s[4].setComponents(l,c,g,b).normalize(),s[5].setComponents(h-l,d-c,m-g,v-b).normalize();else if(s[4].setComponents(h-l,d-c,m-g,v-b).normalize(),t===jn)s[5].setComponents(h+l,d+c,m+g,v+b).normalize();else if(t===Mr)s[5].setComponents(l,c,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),bs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bs)}intersectsSprite(e){bs.center.set(0,0,0);let t=Rg.distanceTo(e.center);return bs.radius=.7071067811865476+t,bs.applyMatrix4(e.matrixWorld),this.intersectsSphere(bs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(tl.x=s.normal.x>0?e.max.x:e.min.x,tl.y=s.normal.y>0?e.max.y:e.min.y,tl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(tl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Cr=class extends cn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},El=new L,Sl=new L,Od=new Qe,_a=new Ns,nl=new wn,qh=new L,Bd=new L,zs=class extends zt{constructor(e=new bt,t=new Cr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)El.fromBufferAttribute(t,s-1),Sl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=El.distanceTo(Sl);e.setAttribute("lineDistance",new $e(n,1))}else ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),nl.copy(n.boundingSphere),nl.applyMatrix4(s),nl.radius+=r,e.ray.intersectsSphere(nl)===!1)return;Od.copy(s).invert(),_a.copy(e.ray).applyMatrix4(Od);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=this.isLineSegments?2:1,u=n.index,c=n.attributes.position;if(u!==null){let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=d,g=p-1;x<g;x+=h){let m=u.getX(x),M=u.getX(x+1),S=il(this,e,_a,l,m,M,x);S&&t.push(S)}if(this.isLineLoop){let x=u.getX(p-1),g=u.getX(d),m=il(this,e,_a,l,x,g,p-1);m&&t.push(m)}}else{let d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let x=d,g=p-1;x<g;x+=h){let m=il(this,e,_a,l,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=il(this,e,_a,l,p-1,d,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function il(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(El.fromBufferAttribute(o,s),Sl.fromBufferAttribute(o,r),t.distanceSqToSegment(El,Sl,qh,Bd)>n)return;qh.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(qh);if(!(h<e.near||h>e.far))return{distance:h,point:Bd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var kd=new L,Hd=new L,za=class extends zs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)kd.fromBufferAttribute(t,s),Hd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+kd.distanceTo(Hd);e.setAttribute("lineDistance",new $e(n,1))}else ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Fa=class extends zs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ir=class extends cn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Gd=new Qe,tu=new Ns,sl=new wn,rl=new L,Fs=class extends zt{constructor(e=new bt,t=new Ir){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sl.copy(n.boundingSphere),sl.applyMatrix4(s),sl.radius+=r,e.ray.intersectsSphere(sl)===!1)return;Gd.copy(s).invert(),tu.copy(e.ray).applyMatrix4(Gd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=n.index,f=n.attributes.position;if(h!==null){let c=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let p=c,x=d;p<x;p++){let g=h.getX(p);rl.fromBufferAttribute(f,g),Vd(rl,g,l,s,e,t,this)}}else{let c=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let p=c,x=d;p<x;p++)rl.fromBufferAttribute(f,p),Vd(rl,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Vd(i,e,t,n,s,r,a){let o=tu.distanceSqToPoint(i);if(o<t){let l=new L;tu.closestPointToPoint(i,l),l.applyMatrix4(n);let h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Oa=class extends en{constructor(e=[],t=ls,n,s,r,a,o,l,h,u){super(e,t,n,s,r,a,o,l,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},is=class extends en{constructor(e,t,n,s,r,a,o,l,h){super(e,t,n,s,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Di=class extends en{constructor(e,t,n=si,s,r,a,o=Bt,l=Bt,h,u=gi,f=1){if(u!==gi&&u!==cs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let c={width:e,height:t,depth:f};super(c,s,r,a,o,l,u,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Sr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Tl=class extends Di{constructor(e,t=si,n=ls,s,r,a=Bt,o=Bt,l,h=gi){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,h),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ba=class extends en{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},dt=class i extends bt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],u=[],f=[],c=0,d=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new $e(h,3)),this.setAttribute("normal",new $e(u,3)),this.setAttribute("uv",new $e(f,2));function p(x,g,m,M,S,b,v,E,w,y,T){let P=b/w,N=v/y,z=b/2,K=v/2,$=E/2,X=w+1,ne=y+1,te=0,le=0,fe=new L;for(let _e=0;_e<ne;_e++){let Me=_e*N-K;for(let xe=0;xe<X;xe++){let st=xe*P-z;fe[x]=st*M,fe[g]=Me*S,fe[m]=$,h.push(fe.x,fe.y,fe.z),fe[x]=0,fe[g]=0,fe[m]=E>0?1:-1,u.push(fe.x,fe.y,fe.z),f.push(xe/w),f.push(1-_e/y),te+=1}}for(let _e=0;_e<y;_e++)for(let Me=0;Me<w;Me++){let xe=c+Me+X*_e,st=c+Me+X*(_e+1),ft=c+(Me+1)+X*(_e+1),Ye=c+(Me+1)+X*_e;l.push(xe,st,Ye),l.push(st,ft,Ye),le+=6}o.addGroup(d,le,T),d+=le,c+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Os=class i extends bt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],h=[],u=t/2,f=Math.PI/2*e,c=t,d=2*f+c,p=n*2+r,x=s+1,g=new L,m=new L;for(let M=0;M<=p;M++){let S=0,b=0,v=0,E=0;if(M<=n){let T=M/n,P=T*Math.PI/2;b=-u-e*Math.cos(P),v=e*Math.sin(P),E=-e*Math.cos(P),S=T*f}else if(M<=n+r){let T=(M-n)/r;b=-u+T*t,v=e,E=0,S=f+T*c}else{let T=(M-n-r)/n,P=T*Math.PI/2;b=u+e*Math.sin(P),v=e*Math.cos(P),E=e*Math.sin(P),S=f+c+T*f}let w=Math.max(0,Math.min(1,S/d)),y=0;M===0?y=.5/s:M===p&&(y=-.5/s);for(let T=0;T<=s;T++){let P=T/s,N=P*Math.PI*2,z=Math.sin(N),K=Math.cos(N);m.x=-v*K,m.y=b,m.z=v*z,o.push(m.x,m.y,m.z),g.set(-v*K,E,v*z),g.normalize(),l.push(g.x,g.y,g.z),h.push(P+y,w)}if(M>0){let T=(M-1)*x;for(let P=0;P<s;P++){let N=T+P,z=T+P+1,K=M*x+P,$=M*x+P+1;a.push(N,z,K),a.push(z,$,K)}}}this.setIndex(a),this.setAttribute("position",new $e(o,3)),this.setAttribute("normal",new $e(l,3)),this.setAttribute("uv",new $e(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Ni=class i extends bt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],h=new L,u=new ge;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,c=3;f<=t;f++,c+=3){let d=n+f/t*s;h.x=e*Math.cos(d),h.y=e*Math.sin(d),a.push(h.x,h.y,h.z),o.push(0,0,1),u.x=(a[c]/e+1)/2,u.y=(a[c+1]/e+1)/2,l.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new $e(a,3)),this.setAttribute("normal",new $e(o,3)),this.setAttribute("uv",new $e(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Je=class i extends bt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],c=[],d=[],p=0,x=[],g=n/2,m=0;M(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new $e(f,3)),this.setAttribute("normal",new $e(c,3)),this.setAttribute("uv",new $e(d,2));function M(){let b=new L,v=new L,E=0,w=(t-e)/n;for(let y=0;y<=r;y++){let T=[],P=y/r,N=P*(t-e)+e;for(let z=0;z<=s;z++){let K=z/s,$=K*l+o,X=Math.sin($),ne=Math.cos($);v.x=N*X,v.y=-P*n+g,v.z=N*ne,f.push(v.x,v.y,v.z),b.set(X,w,ne).normalize(),c.push(b.x,b.y,b.z),d.push(K,1-P),T.push(p++)}x.push(T)}for(let y=0;y<s;y++)for(let T=0;T<r;T++){let P=x[T][y],N=x[T+1][y],z=x[T+1][y+1],K=x[T][y+1];(e>0||T!==0)&&(u.push(P,N,K),E+=3),(t>0||T!==r-1)&&(u.push(N,z,K),E+=3)}h.addGroup(m,E,0),m+=E}function S(b){let v=p,E=new ge,w=new L,y=0,T=b===!0?e:t,P=b===!0?1:-1;for(let z=1;z<=s;z++)f.push(0,g*P,0),c.push(0,P,0),d.push(.5,.5),p++;let N=p;for(let z=0;z<=s;z++){let $=z/s*l+o,X=Math.cos($),ne=Math.sin($);w.x=T*ne,w.y=g*P,w.z=T*X,f.push(w.x,w.y,w.z),c.push(0,P,0),E.x=X*.5+.5,E.y=ne*.5*P+.5,d.push(E.x,E.y),p++}for(let z=0;z<s;z++){let K=v+z,$=N+z;b===!0?u.push($,$+1,K):u.push($+1,$,K),y+=3}h.addGroup(m,y,b===!0?1:2),m+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Xt=class i extends Je{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Pr=class i extends bt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),h(n),u(),this.setAttribute("position",new $e(r,3)),this.setAttribute("normal",new $e(r.slice(),3)),this.setAttribute("uv",new $e(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let S=new L,b=new L,v=new L;for(let E=0;E<t.length;E+=3)d(t[E+0],S),d(t[E+1],b),d(t[E+2],v),l(S,b,v,M)}function l(M,S,b,v){let E=v+1,w=[];for(let y=0;y<=E;y++){w[y]=[];let T=M.clone().lerp(b,y/E),P=S.clone().lerp(b,y/E),N=E-y;for(let z=0;z<=N;z++)z===0&&y===E?w[y][z]=T:w[y][z]=T.clone().lerp(P,z/N)}for(let y=0;y<E;y++)for(let T=0;T<2*(E-y)-1;T++){let P=Math.floor(T/2);T%2===0?(c(w[y][P+1]),c(w[y+1][P]),c(w[y][P])):(c(w[y][P+1]),c(w[y+1][P+1]),c(w[y+1][P]))}}function h(M){let S=new L;for(let b=0;b<r.length;b+=3)S.x=r[b+0],S.y=r[b+1],S.z=r[b+2],S.normalize().multiplyScalar(M),r[b+0]=S.x,r[b+1]=S.y,r[b+2]=S.z}function u(){let M=new L;for(let S=0;S<r.length;S+=3){M.x=r[S+0],M.y=r[S+1],M.z=r[S+2];let b=g(M)/2/Math.PI+.5,v=m(M)/Math.PI+.5;a.push(b,1-v)}p(),f()}function f(){for(let M=0;M<a.length;M+=6){let S=a[M+0],b=a[M+2],v=a[M+4],E=Math.max(S,b,v),w=Math.min(S,b,v);E>.9&&w<.1&&(S<.2&&(a[M+0]+=1),b<.2&&(a[M+2]+=1),v<.2&&(a[M+4]+=1))}}function c(M){r.push(M.x,M.y,M.z)}function d(M,S){let b=M*3;S.x=e[b+0],S.y=e[b+1],S.z=e[b+2]}function p(){let M=new L,S=new L,b=new L,v=new L,E=new ge,w=new ge,y=new ge;for(let T=0,P=0;T<r.length;T+=9,P+=6){M.set(r[T+0],r[T+1],r[T+2]),S.set(r[T+3],r[T+4],r[T+5]),b.set(r[T+6],r[T+7],r[T+8]),E.set(a[P+0],a[P+1]),w.set(a[P+2],a[P+3]),y.set(a[P+4],a[P+5]),v.copy(M).add(S).add(b).divideScalar(3);let N=g(v);x(E,P+0,M,N),x(w,P+2,S,N),x(y,P+4,b,N)}}function x(M,S,b,v){v<0&&M.x===1&&(a[S]=M.x-1),b.x===0&&b.z===0&&(a[S]=v/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Lr=class i extends Pr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,h;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),h=n[s]-a,h<0)o=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],c=n[s+1]-u,d=(a-u)/c;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ge:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,s=[],r=[],a=[],o=new L,l=new Qe;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new L)}r[0]=new L,a[0]=new L;let h=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),c=Math.abs(s[0].z);u<=h&&(h=u,n.set(1,0,0)),f<=h&&(h=f,n.set(0,1,0)),c<=h&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(at(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(at(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ka=class extends Gn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ge){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),c=l-this.aX,d=h-this.aY;l=c*u-d*f+this.aX,h=c*f+d*u+this.aY}return n.set(l,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},wl=class extends ka{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Mu(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,h){s(a,o,h*(o-r),h*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,h,u,f){let c=(a-r)/h-(o-r)/(h+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+f)+(l-o)/f;c*=u,d*=u,s(a,o,c,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Wd=new L,Xd=new L,Yh=new Mu,Zh=new Mu,Kh=new Mu,Dr=class extends Gn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let h,u;this.closed||o>0?h=s[(o-1)%r]:(Xd.subVectors(s[0],s[1]).add(s[0]),h=Xd);let f=s[o%r],c=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Wd.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Wd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(h.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(c),d),g=Math.pow(c.distanceToSquared(u),d);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Yh.initNonuniformCatmullRom(h.x,f.x,c.x,u.x,p,x,g),Zh.initNonuniformCatmullRom(h.y,f.y,c.y,u.y,p,x,g),Kh.initNonuniformCatmullRom(h.z,f.z,c.z,u.z,p,x,g)}else this.curveType==="catmullrom"&&(Yh.initCatmullRom(h.x,f.x,c.x,u.x,this.tension),Zh.initCatmullRom(h.y,f.y,c.y,u.y,this.tension),Kh.initCatmullRom(h.z,f.z,c.z,u.z,this.tension));return n.set(Yh.calc(l),Zh.calc(l),Kh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function qd(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Cg(i,e){let t=1-i;return t*t*e}function Ig(i,e){return 2*(1-i)*i*e}function Pg(i,e){return i*i*e}function Ea(i,e,t,n){return Cg(i,e)+Ig(i,t)+Pg(i,n)}function Lg(i,e){let t=1-i;return t*t*t*e}function Dg(i,e){let t=1-i;return 3*t*t*i*e}function Ng(i,e){return 3*(1-i)*i*i*e}function Ug(i,e){return i*i*i*e}function Sa(i,e,t,n,s){return Lg(i,e)+Dg(i,t)+Ng(i,n)+Ug(i,s)}var Al=class extends Gn{constructor(e=new ge,t=new ge,n=new ge,s=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ge){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Sa(e,s.x,r.x,a.x,o.x),Sa(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Rl=class extends Gn{constructor(e=new L,t=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Sa(e,s.x,r.x,a.x,o.x),Sa(e,s.y,r.y,a.y,o.y),Sa(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Cl=class extends Gn{constructor(e=new ge,t=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ge){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Il=class extends Gn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pl=class extends Gn{constructor(e=new ge,t=new ge,n=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ge){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ea(e,s.x,r.x,a.x),Ea(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ha=class extends Gn{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ea(e,s.x,r.x,a.x),Ea(e,s.y,r.y,a.y),Ea(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ll=class extends Gn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ge){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],h=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(qd(o,l.x,h.x,u.x,f.x),qd(o,l.y,h.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ge().fromArray(s))}return this}},zg=Object.freeze({__proto__:null,ArcCurve:wl,CatmullRomCurve3:Dr,CubicBezierCurve:Al,CubicBezierCurve3:Rl,EllipseCurve:ka,LineCurve:Cl,LineCurve3:Il,QuadraticBezierCurve:Pl,QuadraticBezierCurve3:Ha,SplineCurve:Ll});var Nr=class i extends Pr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ga=class i extends bt{constructor(e=[new ge(0,-.5),new ge(.5,0),new ge(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=at(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],h=[],u=1/t,f=new L,c=new ge,d=new L,p=new L,x=new L,g=0,m=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:g=e[M+1].x-e[M].x,m=e[M+1].y-e[M].y,d.x=m*1,d.y=-g,d.z=m*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:g=e[M+1].x-e[M].x,m=e[M+1].y-e[M].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(p)}for(let M=0;M<=t;M++){let S=n+M*u*s,b=Math.sin(S),v=Math.cos(S);for(let E=0;E<=e.length-1;E++){f.x=e[E].x*b,f.y=e[E].y,f.z=e[E].x*v,a.push(f.x,f.y,f.z),c.x=M/t,c.y=E/(e.length-1),o.push(c.x,c.y);let w=l[3*E+0]*b,y=l[3*E+1],T=l[3*E+0]*v;h.push(w,y,T)}}for(let M=0;M<t;M++)for(let S=0;S<e.length-1;S++){let b=S+M*e.length,v=b,E=b+e.length,w=b+e.length+1,y=b+1;r.push(v,E,y),r.push(w,y,E)}this.setIndex(r),this.setAttribute("position",new $e(a,3)),this.setAttribute("uv",new $e(o,2)),this.setAttribute("normal",new $e(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},hn=class i extends Pr{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ui=class i extends bt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),h=o+1,u=l+1,f=e/o,c=t/l,d=[],p=[],x=[],g=[];for(let m=0;m<u;m++){let M=m*c-a;for(let S=0;S<h;S++){let b=S*f-r;p.push(b,-M,0),x.push(0,0,1),g.push(S/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<o;M++){let S=M+h*m,b=M+h*(m+1),v=M+1+h*(m+1),E=M+1+h*m;d.push(S,b,E),d.push(b,v,E)}this.setIndex(d),this.setAttribute("position",new $e(p,3)),this.setAttribute("normal",new $e(x,3)),this.setAttribute("uv",new $e(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},un=class i extends bt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],h=[],u=[],f=e,c=(t-e)/s,d=new L,p=new ge;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let m=r+g/n*a;d.x=f*Math.cos(m),d.y=f*Math.sin(m),l.push(d.x,d.y,d.z),h.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,u.push(p.x,p.y)}f+=c}for(let x=0;x<s;x++){let g=x*(n+1);for(let m=0;m<n;m++){let M=m+g,S=M,b=M+n+1,v=M+n+2,E=M+1;o.push(S,b,E),o.push(b,v,E)}}this.setIndex(o),this.setAttribute("position",new $e(l,3)),this.setAttribute("normal",new $e(h,3)),this.setAttribute("uv",new $e(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var nt=class i extends bt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),h=0,u=[],f=new L,c=new L,d=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let M=[],S=m/n,b=a+S*o,v=e*Math.cos(b),E=Math.sqrt(e*e-v*v),w=0;m===0&&a===0?w=.5/t:m===n&&l===Math.PI&&(w=-.5/t);for(let y=0;y<=t;y++){let T=y/t,P=s+T*r;f.x=-E*Math.cos(P),f.y=v,f.z=E*Math.sin(P),p.push(f.x,f.y,f.z),c.copy(f).normalize(),x.push(c.x,c.y,c.z),g.push(T+w,1-S),M.push(h++)}u.push(M)}for(let m=0;m<n;m++)for(let M=0;M<t;M++){let S=u[m][M+1],b=u[m][M],v=u[m+1][M],E=u[m+1][M+1];(m!==0||a>0)&&d.push(S,b,E),(m!==n-1||l<Math.PI)&&d.push(b,v,E)}this.setIndex(d),this.setAttribute("position",new $e(p,3)),this.setAttribute("normal",new $e(x,3)),this.setAttribute("uv",new $e(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ut=class i extends bt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],h=[],u=[],f=[],c=new L,d=new L,p=new L;for(let x=0;x<=n;x++){let g=a+x/n*o;for(let m=0;m<=s;m++){let M=m/s*r;d.x=(e+t*Math.cos(g))*Math.cos(M),d.y=(e+t*Math.cos(g))*Math.sin(M),d.z=t*Math.sin(g),h.push(d.x,d.y,d.z),c.x=e*Math.cos(M),c.y=e*Math.sin(M),p.subVectors(d,c).normalize(),u.push(p.x,p.y,p.z),f.push(m/s),f.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=s;g++){let m=(s+1)*x+g-1,M=(s+1)*(x-1)+g-1,S=(s+1)*(x-1)+g,b=(s+1)*x+g;l.push(m,M,b),l.push(M,S,b)}this.setIndex(l),this.setAttribute("position",new $e(h,3)),this.setAttribute("normal",new $e(u,3)),this.setAttribute("uv",new $e(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Va=class i extends bt{constructor(e=new Ha(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new L,l=new L,h=new ge,u=new L,f=[],c=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new $e(f,3)),this.setAttribute("normal",new $e(c,3)),this.setAttribute("uv",new $e(d,2));function x(){for(let S=0;S<t;S++)g(S);g(r===!1?t:0),M(),m()}function g(S){u=e.getPointAt(S/t,u);let b=a.normals[S],v=a.binormals[S];for(let E=0;E<=s;E++){let w=E/s*Math.PI*2,y=Math.sin(w),T=-Math.cos(w);l.x=T*b.x+y*v.x,l.y=T*b.y+y*v.y,l.z=T*b.z+y*v.z,l.normalize(),c.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,f.push(o.x,o.y,o.z)}}function m(){for(let S=1;S<=t;S++)for(let b=1;b<=s;b++){let v=(s+1)*(S-1)+(b-1),E=(s+1)*S+(b-1),w=(s+1)*S+b,y=(s+1)*(S-1)+b;p.push(v,E,y),p.push(E,w,y)}}function M(){for(let S=0;S<=t;S++)for(let b=0;b<=s;b++)h.x=S/t,h.y=b/s,d.push(h.x,h.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new zg[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function qs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Yd(s))s.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Yd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function yn(i){let e={};for(let t=0;t<i.length;t++){let n=qs(i[t]);for(let s in n)e[s]=n[s]}return e}function Yd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Fg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function bu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}var ri={clone:qs,merge:yn},Og=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Tt=class extends cn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Og,this.fragmentShader=Bg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qs(e.uniforms),this.uniformsGroups=Fg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ce().setHex(s.value);break;case"v2":this.uniforms[n].value=new ge().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Mt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new je().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Qe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ur=class extends Tt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},et=class extends cn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gr,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},An=class extends et{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ge(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return at(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ss=class extends cn{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ce(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gr,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Wa=class extends cn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gr,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=ql,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Dl=class extends cn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Nl=class extends cn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function al(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function kg(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Zd(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function Hg(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var yi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ul=class extends yi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ss,endingEnd:Ss}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ts:r=e,o=2*t-n;break;case Ta:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ts:a=e,l=2*n-t;break;case Ta:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let h=(n-t)*.5,u=this.valueSize;this._weightPrev=h/(t-o),this._weightNext=h/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,u=this._offsetPrev,f=this._offsetNext,c=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),x=p*p,g=x*p,m=-c*g+2*c*x-c*p,M=(1+c)*g+(-1.5-2*c)*x+(-.5+c)*p+1,S=(-1-d)*g+(1.5+d)*x+.5*p,b=d*g-d*x;for(let v=0;v!==o;++v)r[v]=m*a[u+v]+M*a[h+v]+S*a[l+v]+b*a[f+v];return r}},Xa=class extends yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,u=(n-t)/(s-t),f=1-u;for(let c=0;c!==o;++c)r[c]=a[h+c]*f+a[l+c]*u;return r}},zl=class extends yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Fl=class extends yi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(n-t)/(s-t),x=1-p;for(let g=0;g!==o;++g)r[g]=a[h+g]*x+a[l+g]*p;return r}let c=o*2,d=e-1;for(let p=0;p!==o;++p){let x=a[h+p],g=a[l+p],m=d*c+p*2,M=f[m],S=f[m+1],b=e*c+p*2,v=u[b],E=u[b+1],w=(n-t)/(s-t),y,T,P,N,z;for(let K=0;K<8;K++){y=w*w,T=y*w,P=1-w,N=P*P,z=N*P;let X=z*t+3*N*w*M+3*P*y*v+T*s-n;if(Math.abs(X)<1e-10)break;let ne=3*N*(M-t)+6*P*w*(v-M)+3*y*(s-v);if(Math.abs(ne)<1e-10)break;w=w-X/ne,w=Math.max(0,Math.min(1,w))}r[p]=z*x+3*N*w*S+3*P*y*E+T*g}return r}},Rn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=al(t,this.TimeBufferType),this.values=al(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:al(e.times,Array),values:al(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new zl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Xa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Fl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Cs:t=this.InterpolantFactoryMethodDiscrete;break;case Is:t=this.InterpolantFactoryMethodLinear;break;case cl:t=this.InterpolantFactoryMethodSmooth;break;case Qh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cs;case this.InterpolantFactoryMethodLinear:return Is;case this.InterpolantFactoryMethodSmooth:return cl;case this.InterpolantFactoryMethodBezier:return Qh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ze("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ze("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&X0(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){Ze("KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===cl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=e[o],u=e[o+1];if(h!==u&&(o!==1||h!==e[0]))if(s)l=!0;else{let f=o*n,c=f-n,d=f+n;for(let p=0;p!==n;++p){let x=t[f+p];if(x!==t[c+p]||x!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,c=a*n;for(let d=0;d!==n;++d)t[c+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,h=0;h!==n;++h)t[l+h]=t[o+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Rn.prototype.ValueTypeName="";Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=Is;var zi=class extends Rn{constructor(e,t,n){super(e,t,n)}};zi.prototype.ValueTypeName="bool";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=Cs;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var qa=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}};qa.prototype.ValueTypeName="color";var Fi=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}};Fi.prototype.ValueTypeName="number";var Ol=class extends yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),h=e*o;for(let u=h+o;h!==u;h+=4)gn.slerpFlat(r,0,a,h-o,a,h,l);return r}},Oi=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ol(this.times,this.values,this.getValueSize(),e)}};Oi.prototype.ValueTypeName="quaternion";Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends Rn{constructor(e,t,n){super(e,t,n)}};Bi.prototype.ValueTypeName="string";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=Cs;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}};rs.prototype.ValueTypeName="vector";var Bs=class{constructor(e="",t=-1,n=[],s=Dc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Qn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Vg(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Rn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],h=[];l.push((o+r-1)%r,o,(o+1)%r),h.push(0,1,0);let u=kg(l);l=Zd(l,1,u),h=Zd(h,1,u),!s&&l[0]===0&&(l.push(r),h.push(h[0])),a.push(new Fi(".morphTargetInfluences["+t[o].name+"]",l,h).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let h=e[o],u=h.name.match(r);if(u&&u.length>1){let f=u[1],c=s[f];c||(s[f]=c=[]),c.push(h)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Gg(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Fi;case"vector":case"vector2":case"vector3":case"vector4":return rs;case"color":return qa;case"quaternion":return Oi;case"bool":case"boolean":return zi;case"string":return Bi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Vg(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Gg(i.type);if(i.times===void 0){let t=[],n=[];Hg(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var pi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Kd(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Kd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Kd(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch(e){return!1}}var Bl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return h.push(u,f),this},this.removeHandler=function(u){let f=h.indexOf(u);return f!==-1&&h.splice(f,2),this},this.getHandler=function(u){for(let f=0,c=h.length;f<c;f+=2){let d=h[f],p=h[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Gp=new Bl,vi=class{constructor(e){this.manager=e!==void 0?e:Gp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};vi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ii={},nu=class extends Error{constructor(e,t){super(e),this.response=t}},zr=class extends vi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=pi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Ii[e]!==void 0){Ii[e].push({onLoad:t,onProgress:n,onError:s});return}Ii[e]=[],Ii[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(h=>{if(h.status===200||h.status===0){if(h.status===0&&ke("FileLoader: HTTP Status 0 received."),typeof ReadableStream=="undefined"||h.body===void 0||h.body.getReader===void 0)return h;let u=Ii[e],f=h.body.getReader(),c=h.headers.get("X-File-Size")||h.headers.get("Content-Length"),d=c?parseInt(c):0,p=d!==0,x=0,g=new ReadableStream({start(m){M();function M(){f.read().then(({done:S,value:b})=>{if(S)m.close();else{x+=b.byteLength;let v=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:d});for(let E=0,w=u.length;E<w;E++){let y=u[E];y.onProgress&&y.onProgress(v)}m.enqueue(b),M()}},S=>{m.error(S)})}}});return new Response(g)}else throw new nu(`fetch for "${h.url}" responded with ${h.status}: ${h.statusText}`,h)}).then(h=>{switch(l){case"arraybuffer":return h.arrayBuffer();case"blob":return h.blob();case"document":return h.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return h.json();default:if(o==="")return h.text();{let f=/charset="?([^;"\s]*)"?/i.exec(o),c=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(c);return h.arrayBuffer().then(p=>d.decode(p))}}}).then(h=>{pi.add(`file:${e}`,h);let u=Ii[e];delete Ii[e];for(let f=0,c=u.length;f<c;f++){let d=u[f];d.onLoad&&d.onLoad(h)}}).catch(h=>{let u=Ii[e];if(u===void 0)throw this.manager.itemError(e),h;delete Ii[e];for(let f=0,c=u.length;f<c;f++){let d=u[f];d.onError&&d.onError(h)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var gr=new WeakMap,kl=class extends vi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=pi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=gr.get(a);f===void 0&&(f=[],gr.set(a,f)),f.push({onLoad:t,onError:s})}return a}let o=br("img");function l(){u(),t&&t(this);let f=gr.get(this)||[];for(let c=0;c<f.length;c++){let d=f[c];d.onLoad&&d.onLoad(this)}gr.delete(this),r.manager.itemEnd(e)}function h(f){u(),s&&s(f),pi.remove(`image:${e}`);let c=gr.get(this)||[];for(let d=0;d<c.length;d++){let p=c[d];p.onError&&p.onError(f)}gr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",h,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),pi.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var Ya=class extends vi{constructor(e){super(e)}load(e,t,n,s){let r=new en,a=new kl(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},ks=class extends zt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Za=class extends ks{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ce(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Jh=new Qe,Jd=new L,$d=new L,Ka=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.mapType=Cn,this.map=null,this.mapPass=null,this.matrix=new Qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rr,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Jd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Jd),$d.setFromMatrixPosition(e.target.matrixWorld),t.lookAt($d),t.updateMatrixWorld(),Jh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jh,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===Mr||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Jh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ol=new L,ll=new gn,fi=new L,Ja=class extends zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ol,ll,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ol,ll,fi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ol,ll,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ol,ll,fi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ji=new L,jd=new ge,Qd=new ge,$t=class extends Ja{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ps*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ma*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ps*2*Math.atan(Math.tan(Ma*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ji.x,ji.y).multiplyScalar(-e/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ji.x,ji.y).multiplyScalar(-e/ji.z)}getViewSize(e,t){return this.getViewBounds(e,jd,Qd),t.subVectors(Qd,jd)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ma*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/h,s*=a.width/l,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},iu=class extends Ka{constructor(){super(new $t(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ps*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},$a=class extends ks{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new iu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},su=class extends Ka{constructor(){super(new $t(90,1,.5,500)),this.isPointLightShadow=!0}},Hs=class extends ks{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new su}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},_i=class extends Ja{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ru=class extends Ka{constructor(){super(new _i(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},as=class extends ks{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.shadow=new ru}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ki=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var $h=new WeakMap,ja=class extends vi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap=="undefined"&&ke("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch=="undefined"&&ke("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=pi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(h=>{$h.has(a)===!0?(s&&s($h.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(h),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(h){return h.blob()}).then(function(h){return createImageBitmap(h,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(h){pi.add(`image-bitmap:${e}`,h),t&&t(h),r.manager.itemEnd(e)}).catch(function(h){s&&s(h),$h.set(l,h),pi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});pi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var xr=-90,yr=1,Hl=class extends zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $t(xr,yr,e,t);s.layers=this.layers,this.add(s);let r=new $t(xr,yr,e,t);r.layers=this.layers,this.add(r);let a=new $t(xr,yr,e,t);a.layers=this.layers,this.add(a);let o=new $t(xr,yr,e,t);o.layers=this.layers,this.add(o);let l=new $t(xr,yr,e,t);l.layers=this.layers,this.add(l);let h=new $t(xr,yr,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let h of t)this.remove(h);if(e===jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,u]=this.children,f=e.getRenderTarget(),c=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,c,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Gl=class extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Qa=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Wg.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Wg(){this._document.hidden===!1&&this.reset()}var Vl=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,h=t+t;l!==h;++l)if(n[l]!==n[l+t]){o.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,a=s;r!==a;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,s){gn.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let a=this._workIndex*r;gn.multiplyQuaternionsFlat(e,a,e,t,e,n),gn.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,n,s,r){let a=1-s;for(let o=0;o!==r;++o){let l=t+o;e[l]=e[l]*a+e[n+o]*s}}_lerpAdditive(e,t,n,s,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*s}}},Eu="\\[\\]\\.:\\/",Xg=new RegExp("["+Eu+"]","g"),Su="[^"+Eu+"]",qg="[^"+Eu.replace("\\.","")+"]",Yg=/((?:WC+[\/:])*)/.source.replace("WC",Su),Zg=/(WCOD+)?/.source.replace("WCOD",qg),Kg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Su),Jg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Su),$g=new RegExp("^"+Yg+Zg+Kg+Jg+"$"),jg=["material","materials","bones","map"],au=class{constructor(e,t,n){let s=n||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},It=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Xg,"")}static parseTrackName(e){let t=$g.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);jg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===h){h=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){Ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let a=e[s];if(a===void 0){let h=t.nodeName;Ze("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=au;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Wl=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,a=r.length,o=new Array(a),l={endingStart:Ss,endingEnd:Ss};for(let h=0;h!==a;++h){let u=r[h].createInterpolant(null);o[h]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Tp,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,h=o.sampleValues;return l[0]=r,l[1]=r+n,h[0]=e/a,h[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,h=this._propertyBindings;switch(this.blendMode){case Ap:for(let u=0,f=l.length;u!==f;++u)l[u].evaluate(a),h[u].accumulateAdditive(o);break;case Dc:default:for(let u=0,f=l.length;u!==f;++u)l[u].evaluate(a),h[u].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,a=n===wp;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(n===Sp){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){let o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let h=e<0;this._setEndings(h,!h,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings;n?(s.endingStart=Ts,s.endingEnd=Ts):(e?s.endingStart=this.zeroSlopeAtStart?Ts:Ss:s.endingStart=Ta,t?s.endingEnd=this.zeroSlopeAtEnd?Ts:Ss:s.endingEnd=Ta)}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=n,this}},Qg=new Float32Array(1),os=class extends ti{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,h=this._bindingsByRootAndName,u=h[l];u===void 0&&(u={},h[l]=u);for(let f=0;f!==r;++f){let c=s[f],d=c.name,p=u[d];if(p!==void 0)++p.referenceCount,a[f]=p;else{if(p=a[f],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,d));continue}let x=t&&t._propertyBindings[f].binding.parsedPath;p=new Vl(It.create(n,d,x),c.ValueTypeName,c.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,d),a[f]=p}o[f].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a[r],l=o.knownActions,h=l[l.length-1],u=e._byClipCacheIndex;h._byClipCacheIndex=u,l[u]=h,l.pop(),e._byClipCacheIndex=null;let f=o.actionByRoot,c=(e._localRoot||this._root).uuid;delete f[c],l.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,a=s[t];a===void 0&&(a={},s[t]=a),a[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[s],l=t[t.length-1],h=e._cacheIndex;l._cacheIndex=h,t[h]=l,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[s]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Xa(new Float32Array(2),new Float32Array(2),1,Qg),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,a=typeof e=="string"?Bs.findByName(s,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip[o],h=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Dc),l!==void 0){let f=l.actionByRoot[r];if(f!==void 0&&f.blendMode===n)return f;h=l.knownActions[0],a===null&&(a=h._clip)}if(a===null)return null;let u=new Wl(this,a,t,n);return this._bindAction(u,h),this._addInactiveAction(u,o,r),u}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?Bs.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let h=0;h!==n;++h)t[h]._update(s,e,r,a);let o=this._bindings,l=this._nActiveBindings;for(let h=0;h!==l;++h)o[h].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let h=a[o];this._deactivateAction(h);let u=h._cacheIndex,f=t[t.length-1];h._cacheIndex=null,h._byClipCacheIndex=null,f._cacheIndex=u,t[u]=f,t.pop(),this._removeInactiveBindingsForAction(h)}delete s[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a in n){let o=n[a].actionByRoot,l=o[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Iu=class Iu{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Iu.prototype.isMatrix2=!0;var ou=Iu;function Tu(i,e,t,n){let s=ex(n);switch(t){case gu:return i*e;case Ql:return i*e/s.components*s.byteLength;case ec:return i*e/s.components*s.byteLength;case hs:return i*e*2/s.components*s.byteLength;case tc:return i*e*2/s.components*s.byteLength;case xu:return i*e*3/s.components*s.byteLength;case Fn:return i*e*4/s.components*s.byteLength;case nc:return i*e*4/s.components*s.byteLength;case oo:case lo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case co:case ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case sc:case ac:return Math.max(i,16)*Math.max(e,8)/4;case ic:case rc:return Math.max(i,8)*Math.max(e,8)/2;case oc:case lc:case hc:case uc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case cc:case uo:case fc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case dc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case pc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case mc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case gc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case xc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case yc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case vc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case _c:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Mc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case bc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ec:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Sc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Tc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case wc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ac:case Rc:case Cc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ic:case Pc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case fo:case Lc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ex(i){switch(i){case Cn:case fu:return{byteLength:1,components:1};case Br:case du:case xn:return{byteLength:2,components:1};case $l:case jl:return{byteLength:2,components:4};case si:case Jl:case zn:return{byteLength:4,components:1};case pu:case mu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"185"}}));typeof window!="undefined"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="185");function um(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function nx(i){let e=new WeakMap;function t(o,l){let h=o.array,u=o.usage,f=h.byteLength,c=i.createBuffer();i.bindBuffer(l,c),i.bufferData(l,h,u),o.onUploadCallback();let d;if(h instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array!="undefined"&&h instanceof Float16Array)d=i.HALF_FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=i.SHORT;else if(h instanceof Uint32Array)d=i.UNSIGNED_INT;else if(h instanceof Int32Array)d=i.INT;else if(h instanceof Int8Array)d=i.BYTE;else if(h instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:c,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,h){let u=l.array,f=l.updateRanges;if(i.bindBuffer(h,o),f.length===0)i.bufferSubData(h,0,u);else{f.sort((d,p)=>d.start-p.start);let c=0;for(let d=1;d<f.length;d++){let p=f[c],x=f[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++c,f[c]=x)}f.length=c+1;for(let d=0,p=f.length;d<p;d++){let x=f[d];i.bufferSubData(h,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=e.get(o);if(h===void 0)e.set(o,t(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,l),h.version=o.version}}return{get:s,remove:r,update:a}}var ix=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sx=`#ifdef USE_ALPHAHASH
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
#endif`,rx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ax=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ox=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cx=`#ifdef USE_AOMAP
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
#endif`,hx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ux=`#ifdef USE_BATCHING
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
#endif`,fx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,px=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gx=`#ifdef USE_IRIDESCENCE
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
#endif`,xx=`#ifdef USE_BUMPMAP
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
#endif`,yx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_x=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ex=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Sx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Tx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,wx=`#define PI 3.141592653589793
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
} // validated`,Ax=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Rx=`vec3 transformedNormal = objectNormal;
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
#endif`,Cx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ix=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Px=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ux=`#ifdef USE_ENVMAP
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
#endif`,zx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Fx=`#ifdef USE_ENVMAP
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
#endif`,Ox=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bx=`#ifdef USE_ENVMAP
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
#endif`,kx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wx=`#ifdef USE_GRADIENTMAP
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
}`,Xx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Kx=`#ifdef USE_ENVMAP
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
#endif`,Jx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$x=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ey=`PhysicalMaterial material;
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
#endif`,ty=`uniform sampler2D dfgLUT;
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
}`,ny=`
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
#endif`,iy=`#if defined( RE_IndirectDiffuse )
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
#endif`,sy=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ry=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,ay=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,oy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ly=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,uy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dy=`#if defined( USE_POINTS_UV )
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
#endif`,py=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,my=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,yy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vy=`#ifdef USE_MORPHTARGETS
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
#endif`,_y=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,My=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,by=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ey=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ty=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,wy=`#ifdef USE_NORMALMAP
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
#endif`,Ay=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ry=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Iy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Py=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ly=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Dy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ny=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Uy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Oy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,By=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ky=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gy=`float getShadowMask() {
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
}`,Vy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wy=`#ifdef USE_SKINNING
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
#endif`,Xy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qy=`#ifdef USE_SKINNING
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
#endif`,Yy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ky=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$y=`#ifdef USE_TRANSMISSION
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
#endif`,jy=`#ifdef USE_TRANSMISSION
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
#endif`,Qy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ev=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,iv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sv=`uniform sampler2D t2D;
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
}`,rv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,av=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ov=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cv=`#include <common>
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
}`,hv=`#if DEPTH_PACKING == 3200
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
}`,uv=`#define DISTANCE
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
}`,fv=`#define DISTANCE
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
}`,dv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mv=`uniform float scale;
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
}`,gv=`uniform vec3 diffuse;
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
}`,xv=`#include <common>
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
}`,yv=`uniform vec3 diffuse;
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
}`,vv=`#define LAMBERT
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
}`,_v=`#define LAMBERT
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
}`,Mv=`#define MATCAP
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
}`,bv=`#define MATCAP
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
}`,Ev=`#define NORMAL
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
}`,Sv=`#define NORMAL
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
}`,Tv=`#define PHONG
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
}`,wv=`#define PHONG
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
}`,Av=`#define STANDARD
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
}`,Rv=`#define STANDARD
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
}`,Cv=`#define TOON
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
}`,Iv=`#define TOON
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
}`,Pv=`uniform float size;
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
}`,Lv=`uniform vec3 diffuse;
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
}`,Dv=`#include <common>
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
}`,Nv=`uniform vec3 color;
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
}`,Uv=`uniform float rotation;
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
}`,zv=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:ix,alphahash_pars_fragment:sx,alphamap_fragment:rx,alphamap_pars_fragment:ax,alphatest_fragment:ox,alphatest_pars_fragment:lx,aomap_fragment:cx,aomap_pars_fragment:hx,batching_pars_vertex:ux,batching_vertex:fx,begin_vertex:dx,beginnormal_vertex:px,bsdfs:mx,iridescence_fragment:gx,bumpmap_pars_fragment:xx,clipping_planes_fragment:yx,clipping_planes_pars_fragment:vx,clipping_planes_pars_vertex:_x,clipping_planes_vertex:Mx,color_fragment:bx,color_pars_fragment:Ex,color_pars_vertex:Sx,color_vertex:Tx,common:wx,cube_uv_reflection_fragment:Ax,defaultnormal_vertex:Rx,displacementmap_pars_vertex:Cx,displacementmap_vertex:Ix,emissivemap_fragment:Px,emissivemap_pars_fragment:Lx,colorspace_fragment:Dx,colorspace_pars_fragment:Nx,envmap_fragment:Ux,envmap_common_pars_fragment:zx,envmap_pars_fragment:Fx,envmap_pars_vertex:Ox,envmap_physical_pars_fragment:Kx,envmap_vertex:Bx,fog_vertex:kx,fog_pars_vertex:Hx,fog_fragment:Gx,fog_pars_fragment:Vx,gradientmap_pars_fragment:Wx,lightmap_pars_fragment:Xx,lights_lambert_fragment:qx,lights_lambert_pars_fragment:Yx,lights_pars_begin:Zx,lights_toon_fragment:Jx,lights_toon_pars_fragment:$x,lights_phong_fragment:jx,lights_phong_pars_fragment:Qx,lights_physical_fragment:ey,lights_physical_pars_fragment:ty,lights_fragment_begin:ny,lights_fragment_maps:iy,lights_fragment_end:sy,lightprobes_pars_fragment:ry,logdepthbuf_fragment:ay,logdepthbuf_pars_fragment:oy,logdepthbuf_pars_vertex:ly,logdepthbuf_vertex:cy,map_fragment:hy,map_pars_fragment:uy,map_particle_fragment:fy,map_particle_pars_fragment:dy,metalnessmap_fragment:py,metalnessmap_pars_fragment:my,morphinstance_vertex:gy,morphcolor_vertex:xy,morphnormal_vertex:yy,morphtarget_pars_vertex:vy,morphtarget_vertex:_y,normal_fragment_begin:My,normal_fragment_maps:by,normal_pars_fragment:Ey,normal_pars_vertex:Sy,normal_vertex:Ty,normalmap_pars_fragment:wy,clearcoat_normal_fragment_begin:Ay,clearcoat_normal_fragment_maps:Ry,clearcoat_pars_fragment:Cy,iridescence_pars_fragment:Iy,opaque_fragment:Py,packing:Ly,premultiplied_alpha_fragment:Dy,project_vertex:Ny,dithering_fragment:Uy,dithering_pars_fragment:zy,roughnessmap_fragment:Fy,roughnessmap_pars_fragment:Oy,shadowmap_pars_fragment:By,shadowmap_pars_vertex:ky,shadowmap_vertex:Hy,shadowmask_pars_fragment:Gy,skinbase_vertex:Vy,skinning_pars_vertex:Wy,skinning_vertex:Xy,skinnormal_vertex:qy,specularmap_fragment:Yy,specularmap_pars_fragment:Zy,tonemapping_fragment:Ky,tonemapping_pars_fragment:Jy,transmission_fragment:$y,transmission_pars_fragment:jy,uv_pars_fragment:Qy,uv_pars_vertex:ev,uv_vertex:tv,worldpos_vertex:nv,background_vert:iv,background_frag:sv,backgroundCube_vert:rv,backgroundCube_frag:av,cube_vert:ov,cube_frag:lv,depth_vert:cv,depth_frag:hv,distance_vert:uv,distance_frag:fv,equirect_vert:dv,equirect_frag:pv,linedashed_vert:mv,linedashed_frag:gv,meshbasic_vert:xv,meshbasic_frag:yv,meshlambert_vert:vv,meshlambert_frag:_v,meshmatcap_vert:Mv,meshmatcap_frag:bv,meshnormal_vert:Ev,meshnormal_frag:Sv,meshphong_vert:Tv,meshphong_frag:wv,meshphysical_vert:Av,meshphysical_frag:Rv,meshtoon_vert:Cv,meshtoon_frag:Iv,points_vert:Pv,points_frag:Lv,shadow_vert:Dv,shadow_frag:Nv,sprite_vert:Uv,sprite_frag:zv},Te={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new L},probesMax:{value:new L},probesResolution:{value:new L}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},bi={basic:{uniforms:yn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:yn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Ce(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:yn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:yn([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:yn([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new Ce(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:yn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:yn([Te.points,Te.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:yn([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:yn([Te.common,Te.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:yn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:yn([Te.sprite,Te.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:yn([Te.common,Te.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:yn([Te.lights,Te.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};bi.physical={uniforms:yn([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var zc={r:0,b:0,g:0},Fv=new Qe,fm=new je;fm.set(-1,0,0,0,1,0,0,0,1);function Ov(i,e,t,n,s,r){let a=new Ce(0),o=s===!0?0:1,l,h,u=null,f=0,c=null;function d(M){let S=M.isScene===!0?M.background:null;if(S&&S.isTexture){let b=M.backgroundBlurriness>0;S=e.get(S,b)}return S}function p(M){let S=!1,b=d(M);b===null?g(a,o):b&&b.isColor&&(g(b,1),S=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(M,S){let b=d(S);b&&(b.isCubeTexture||b.mapping===ao)?(h===void 0&&(h=new F(new dt(1,1,1),new Tt({name:"BackgroundCubeMaterial",uniforms:qs(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(v,E,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=b,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Fv.makeRotationFromEuler(S.backgroundRotation)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(fm),h.material.toneMapped=rt.getTransfer(b.colorSpace)!==vt,(u!==b||f!==b.version||c!==i.toneMapping)&&(h.material.needsUpdate=!0,u=b,f=b.version,c=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new F(new Ui(2,2),new Tt({name:"BackgroundMaterial",uniforms:qs(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=rt.getTransfer(b.colorSpace)!==vt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||f!==b.version||c!==i.toneMapping)&&(l.material.needsUpdate=!0,u=b,f=b.version,c=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function g(M,S){M.getRGB(zc,bu(i)),t.buffers.color.setClear(zc.r,zc.g,zc.b,S,r)}function m(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,S=1){a.set(M),o=S,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,g(a,o)},render:p,addToRenderList:x,dispose:m}}function Bv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=c(null),r=s,a=!1;function o(N,z,K,$,X){let ne=!1,te=f(N,$,K,z);r!==te&&(r=te,h(r.object)),ne=d(N,$,K,X),ne&&p(N,$,K,X),X!==null&&e.update(X,i.ELEMENT_ARRAY_BUFFER),(ne||a)&&(a=!1,b(N,z,K,$),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return i.createVertexArray()}function h(N){return i.bindVertexArray(N)}function u(N){return i.deleteVertexArray(N)}function f(N,z,K,$){let X=$.wireframe===!0,ne=n[z.id];ne===void 0&&(ne={},n[z.id]=ne);let te=N.isInstancedMesh===!0?N.id:0,le=ne[te];le===void 0&&(le={},ne[te]=le);let fe=le[K.id];fe===void 0&&(fe={},le[K.id]=fe);let _e=fe[X];return _e===void 0&&(_e=c(l()),fe[X]=_e),_e}function c(N){let z=[],K=[],$=[];for(let X=0;X<t;X++)z[X]=0,K[X]=0,$[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:K,attributeDivisors:$,object:N,attributes:{},index:null}}function d(N,z,K,$){let X=r.attributes,ne=z.attributes,te=0,le=K.getAttributes();for(let fe in le)if(le[fe].location>=0){let Me=X[fe],xe=ne[fe];if(xe===void 0&&(fe==="instanceMatrix"&&N.instanceMatrix&&(xe=N.instanceMatrix),fe==="instanceColor"&&N.instanceColor&&(xe=N.instanceColor)),Me===void 0||Me.attribute!==xe||xe&&Me.data!==xe.data)return!0;te++}return r.attributesNum!==te||r.index!==$}function p(N,z,K,$){let X={},ne=z.attributes,te=0,le=K.getAttributes();for(let fe in le)if(le[fe].location>=0){let Me=ne[fe];Me===void 0&&(fe==="instanceMatrix"&&N.instanceMatrix&&(Me=N.instanceMatrix),fe==="instanceColor"&&N.instanceColor&&(Me=N.instanceColor));let xe={};xe.attribute=Me,Me&&Me.data&&(xe.data=Me.data),X[fe]=xe,te++}r.attributes=X,r.attributesNum=te,r.index=$}function x(){let N=r.newAttributes;for(let z=0,K=N.length;z<K;z++)N[z]=0}function g(N){m(N,0)}function m(N,z){let K=r.newAttributes,$=r.enabledAttributes,X=r.attributeDivisors;K[N]=1,$[N]===0&&(i.enableVertexAttribArray(N),$[N]=1),X[N]!==z&&(i.vertexAttribDivisor(N,z),X[N]=z)}function M(){let N=r.newAttributes,z=r.enabledAttributes;for(let K=0,$=z.length;K<$;K++)z[K]!==N[K]&&(i.disableVertexAttribArray(K),z[K]=0)}function S(N,z,K,$,X,ne,te){te===!0?i.vertexAttribIPointer(N,z,K,X,ne):i.vertexAttribPointer(N,z,K,$,X,ne)}function b(N,z,K,$){x();let X=$.attributes,ne=K.getAttributes(),te=z.defaultAttributeValues;for(let le in ne){let fe=ne[le];if(fe.location>=0){let _e=X[le];if(_e===void 0&&(le==="instanceMatrix"&&N.instanceMatrix&&(_e=N.instanceMatrix),le==="instanceColor"&&N.instanceColor&&(_e=N.instanceColor)),_e!==void 0){let Me=_e.normalized,xe=_e.itemSize,st=e.get(_e);if(st===void 0)continue;let ft=st.buffer,Ye=st.type,H=st.bytesPerElement,ie=Ye===i.INT||Ye===i.UNSIGNED_INT||_e.gpuType===Jl;if(_e.isInterleavedBufferAttribute){let J=_e.data,Ie=J.stride,U=_e.offset;if(J.isInstancedInterleavedBuffer){for(let q=0;q<fe.locationSize;q++)m(fe.location+q,J.meshPerAttribute);N.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let q=0;q<fe.locationSize;q++)g(fe.location+q);i.bindBuffer(i.ARRAY_BUFFER,ft);for(let q=0;q<fe.locationSize;q++)S(fe.location+q,xe/fe.locationSize,Ye,Me,Ie*H,(U+xe/fe.locationSize*q)*H,ie)}else{if(_e.isInstancedBufferAttribute){for(let J=0;J<fe.locationSize;J++)m(fe.location+J,_e.meshPerAttribute);N.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let J=0;J<fe.locationSize;J++)g(fe.location+J);i.bindBuffer(i.ARRAY_BUFFER,ft);for(let J=0;J<fe.locationSize;J++)S(fe.location+J,xe/fe.locationSize,Ye,Me,xe*H,xe/fe.locationSize*J*H,ie)}}else if(te!==void 0){let Me=te[le];if(Me!==void 0)switch(Me.length){case 2:i.vertexAttrib2fv(fe.location,Me);break;case 3:i.vertexAttrib3fv(fe.location,Me);break;case 4:i.vertexAttrib4fv(fe.location,Me);break;default:i.vertexAttrib1fv(fe.location,Me)}}}}M()}function v(){T();for(let N in n){let z=n[N];for(let K in z){let $=z[K];for(let X in $){let ne=$[X];for(let te in ne)u(ne[te].object),delete ne[te];delete $[X]}}delete n[N]}}function E(N){if(n[N.id]===void 0)return;let z=n[N.id];for(let K in z){let $=z[K];for(let X in $){let ne=$[X];for(let te in ne)u(ne[te].object),delete ne[te];delete $[X]}}delete n[N.id]}function w(N){for(let z in n){let K=n[z];for(let $ in K){let X=K[$];if(X[N.id]===void 0)continue;let ne=X[N.id];for(let te in ne)u(ne[te].object),delete ne[te];delete X[N.id]}}}function y(N){for(let z in n){let K=n[z],$=N.isInstancedMesh===!0?N.id:0,X=K[$];if(X!==void 0){for(let ne in X){let te=X[ne];for(let le in te)u(te[le].object),delete te[le];delete X[ne]}delete K[$],Object.keys(K).length===0&&delete n[z]}}}function T(){P(),a=!0,r!==s&&(r=s,h(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:P,dispose:v,releaseStatesOfGeometry:E,releaseStatesOfObject:y,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:g,disableUnusedAttributes:M}}function kv(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let c=0;for(let d=0;d<u;d++)c+=h[d];t.update(c,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Hv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(w){return!(w!==Fn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){let y=w===xn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==Cn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==zn&&!y)}function l(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",u=l(h);u!==h&&(ke("WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let f=t.logarithmicDepthBuffer===!0,c=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&c===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:f,reversedDepthBuffer:c,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:b,maxSamples:v,samples:E}}function Gv(i){let e=this,t=null,n=0,s=!1,r=!1,a=new di,o=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,c){let d=f.length!==0||c||n!==0||s;return s=c,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,c){t=u(f,c,0)},this.setState=function(f,c,d){let p=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,m=i.get(f);if(!s||p===null||p.length===0||r&&!g)r?u(null):h();else{let M=r?0:n,S=M*4,b=m.clippingState||null;l.value=b,b=u(p,c,S,d);for(let v=0;v!==S;++v)b[v]=t[v];m.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,c,d,p){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=d+x*4,M=c.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let S=0,b=d;S!==x;++S,b+=4)a.copy(f[S]).applyMatrix4(M,o),a.normal.toArray(g,b),g[b+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var us=4,Vp=[.125,.215,.35,.446,.526,.582],Ys=20,Vv=256,go=new _i,Wp=new Ce,Pu=null,Lu=0,Du=0,Nu=!1,Wv=new L,Xr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Wv}=r;Pu=this._renderer.getRenderTarget(),Lu=this._renderer.getActiveCubeFace(),Du=this._renderer.getActiveMipmapLevel(),Nu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Pu,Lu,Du),this._renderer.xr.enabled=Nu,e.scissorTest=!1,Vr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ls||e.mapping===Ws?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Pu=this._renderer.getRenderTarget(),Lu=this._renderer.getActiveCubeFace(),Du=this._renderer.getActiveMipmapLevel(),Nu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Wt,minFilter:Wt,generateMipmaps:!1,type:xn,format:Fn,colorSpace:En,depthBuffer:!1},s=Xp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xp(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Xv(r)),this._blurMaterial=Yv(r,e,t),this._ggxMaterial=qv(r,e,t)}return s}_compileMaterial(e){let t=new F(new bt,e);this._renderer.compile(t,go)}_sceneToCubeUV(e,t,n,s,r){let l=new $t(90,1,t,n),h=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,c=f.autoClear,d=f.toneMapping;f.getClearColor(Wp),f.toneMapping=ni,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new F(new dt,new qe({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,g=x.material,m=!1,M=e.background;M?M.isColor&&(g.color.copy(M),e.background=null,m=!0):(g.color.copy(Wp),m=!0);for(let S=0;S<6;S++){let b=S%3;b===0?(l.up.set(0,h[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[S],r.y,r.z)):b===1?(l.up.set(0,0,h[S]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[S],r.z)):(l.up.set(0,h[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[S]));let v=this._cubeSize;Vr(s,b*v,S>2?v:0,v,v),f.setRenderTarget(s),m&&f.render(x,l),f.render(e,l)}f.toneMapping=d,f.autoClear=c,e.background=M}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ls||e.mapping===Ws;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qp());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Vr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,go)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,h=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),f=Math.sqrt(h*h-u*u),c=0+h*1.25,d=f*c,{_lodMax:p}=this,x=this._sizeLods[n],g=3*x*(n>p-us?n-p+us:0),m=4*(this._cubeSize-x);l.envMap.value=e.texture,l.roughness.value=d,l.mipInt.value=p-t,Vr(r,g,m,3*x,2*x),s.setRenderTarget(r),s.render(o,go),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=p-n,Vr(e,g,m,3*x,2*x),s.setRenderTarget(e),s.render(o,go)}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&Ze("blur direction must be either latitudinal or longitudinal!");let u=3,f=this._lodMeshes[s];f.material=h;let c=h.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ys-1),x=r/p,g=isFinite(r)?1+Math.floor(u*x):Ys;g>Ys&&ke(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ys}`);let m=[],M=0;for(let w=0;w<Ys;++w){let y=w/x,T=Math.exp(-y*y/2);m.push(T),w===0?M+=T:w<g&&(M+=2*T)}for(let w=0;w<m.length;w++)m[w]=m[w]/M;c.envMap.value=e.texture,c.samples.value=g,c.weights.value=m,c.latitudinal.value=a==="latitudinal",o&&(c.poleAxis.value=o);let{_lodMax:S}=this;c.dTheta.value=p,c.mipInt.value=S-n;let b=this._sizeLods[s],v=3*b*(s>S-us?s-S+us:0),E=4*(this._cubeSize-b);Vr(t,v,E,3*b,2*b),l.setRenderTarget(t),l.render(f,go)}};function Xv(i){let e=[],t=[],n=[],s=i,r=i-us+1+Vp.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-us?l=Vp[a-i+us-1]:a===0&&(l=0),t.push(l);let h=1/(o-2),u=-h,f=1+h,c=[u,u,f,u,f,f,u,u,f,f,u,f],d=6,p=6,x=3,g=2,m=1,M=new Float32Array(x*p*d),S=new Float32Array(g*p*d),b=new Float32Array(m*p*d);for(let E=0;E<d;E++){let w=E%3*2/3-1,y=E>2?0:-1,T=[w,y,0,w+2/3,y,0,w+2/3,y+1,0,w,y,0,w+2/3,y+1,0,w,y+1,0];M.set(T,x*p*E),S.set(c,g*p*E);let P=[E,E,E,E,E,E];b.set(P,m*p*E)}let v=new bt;v.setAttribute("position",new Ot(M,x)),v.setAttribute("uv",new Ot(S,g)),v.setAttribute("faceIndex",new Ot(b,m)),n.push(new F(v,null)),s>us&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Xp(i,e,t){let n=new tn(i,e,t);return n.texture.mapping=ao,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Vr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function qv(i,e,t){return new Tt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Vv,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:kc(),fragmentShader:`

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
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function Yv(i,e,t){let n=new Float32Array(Ys),s=new L(0,1,0);return new Tt({name:"SphericalGaussianBlur",defines:{n:Ys,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:kc(),fragmentShader:`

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
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function qp(){return new Tt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:kc(),fragmentShader:`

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
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function Yp(){return new Tt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:kc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function kc(){return`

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
	`}var Oc=class extends tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Oa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new dt(5,5,5),r=new Tt({name:"CubemapFromEquirect",uniforms:qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:Vn});r.uniforms.tEquirect.value=t;let a=new F(s,r),o=t.minFilter;return t.minFilter===ii&&(t.minFilter=Wt),new Hl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};function Zv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(c,d=!1){return c==null?null:d?a(c):r(c)}function r(c){if(c&&c.isTexture){let d=c.mapping;if(d===Yl||d===Zl)if(e.has(c)){let p=e.get(c).texture;return o(p,c.mapping)}else{let p=c.image;if(p&&p.height>0){let x=new Oc(p.height);return x.fromEquirectangularTexture(i,c),e.set(c,x),c.addEventListener("dispose",h),o(x.texture,c.mapping)}else return null}}return c}function a(c){if(c&&c.isTexture){let d=c.mapping,p=d===Yl||d===Zl,x=d===ls||d===Ws;if(p||x){let g=t.get(c),m=g!==void 0?g.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==m)return n===null&&(n=new Xr(i)),g=p?n.fromEquirectangular(c,g):n.fromCubemap(c,g),g.texture.pmremVersion=c.pmremVersion,t.set(c,g),g.texture;if(g!==void 0)return g.texture;{let M=c.image;return p&&M&&M.height>0||x&&M&&l(M)?(n===null&&(n=new Xr(i)),g=p?n.fromEquirectangular(c):n.fromCubemap(c),g.texture.pmremVersion=c.pmremVersion,t.set(c,g),c.addEventListener("dispose",u),g.texture):null}}}return c}function o(c,d){return d===Yl?c.mapping=ls:d===Zl&&(c.mapping=Ws),c}function l(c){let d=0,p=6;for(let x=0;x<p;x++)c[x]!==void 0&&d++;return d===p}function h(c){let d=c.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(c){let d=c.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Kv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ws("WebGLRenderer: "+n+" extension not supported."),s}}}function Jv(i,e,t,n){let s={},r=new WeakMap;function a(f){let c=f.target;c.index!==null&&e.remove(c.index);for(let p in c.attributes)e.remove(c.attributes[p]);c.removeEventListener("dispose",a),delete s[c.id];let d=r.get(c);d&&(e.remove(d),r.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(f,c){return s[c.id]===!0||(c.addEventListener("dispose",a),s[c.id]=!0,t.memory.geometries++),c}function l(f){let c=f.attributes;for(let d in c)e.update(c[d],i.ARRAY_BUFFER)}function h(f){let c=[],d=f.index,p=f.attributes.position,x=0;if(p===void 0)return;if(d!==null){let M=d.array;x=d.version;for(let S=0,b=M.length;S<b;S+=3){let v=M[S+0],E=M[S+1],w=M[S+2];c.push(v,E,E,w,w,v)}}else{let M=p.array;x=p.version;for(let S=0,b=M.length/3-1;S<b;S+=3){let v=S+0,E=S+1,w=S+2;c.push(v,E,E,w,w,v)}}let g=new(p.count>=65535?La:Pa)(c,1);g.version=x;let m=r.get(f);m&&e.remove(m),r.set(f,g)}function u(f){let c=r.get(f);if(c){let d=f.index;d!==null&&c.version<d.version&&h(f)}else h(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:u}}function $v(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,c){i.drawElements(n,c,r,f*a),t.update(c,n,1)}function h(f,c,d){d!==0&&(i.drawElementsInstanced(n,c,r,f*a,d),t.update(c,n,d))}function u(f,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,c,0,r,f,0,d);let x=0;for(let g=0;g<d;g++)x+=c[g];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=u}function jv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ze("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Qv(i,e,t){let n=new WeakMap,s=new Mt;function r(a,o,l){let h=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,c=n.get(o);if(c===void 0||c.count!==f){let T=function(){w.dispose(),n.delete(o),o.removeEventListener("dispose",T)};c!==void 0&&c.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],S=0;d===!0&&(S=1),p===!0&&(S=2),x===!0&&(S=3);let b=o.attributes.position.count*S,v=1;b>e.maxTextureSize&&(v=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let E=new Float32Array(b*v*4*f),w=new Ra(E,b,v,f);w.type=zn,w.needsUpdate=!0;let y=S*4;for(let P=0;P<f;P++){let N=g[P],z=m[P],K=M[P],$=b*v*4*P;for(let X=0;X<N.count;X++){let ne=X*y;d===!0&&(s.fromBufferAttribute(N,X),E[$+ne+0]=s.x,E[$+ne+1]=s.y,E[$+ne+2]=s.z,E[$+ne+3]=0),p===!0&&(s.fromBufferAttribute(z,X),E[$+ne+4]=s.x,E[$+ne+5]=s.y,E[$+ne+6]=s.z,E[$+ne+7]=0),x===!0&&(s.fromBufferAttribute(K,X),E[$+ne+8]=s.x,E[$+ne+9]=s.y,E[$+ne+10]=s.z,E[$+ne+11]=K.itemSize===4?s.w:1)}}c={count:f,texture:w,size:new ge(b,v)},n.set(o,c),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let x=0;x<h.length;x++)d+=h[x];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",c.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",c.size)}return{update:r}}function e_(i,e,t,n,s){let r=new WeakMap;function a(h){let u=s.render.frame,f=h.geometry,c=e.get(h,f);if(r.get(c)!==u&&(e.update(c),r.set(c,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==u&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,u))),h.isSkinnedMesh){let d=h.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return c}function o(){r=new WeakMap}function l(h){let u=h.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var t_={[eo]:"LINEAR_TONE_MAPPING",[to]:"REINHARD_TONE_MAPPING",[no]:"CINEON_TONE_MAPPING",[Vs]:"ACES_FILMIC_TONE_MAPPING",[so]:"AGX_TONE_MAPPING",[ro]:"NEUTRAL_TONE_MAPPING",[io]:"CUSTOM_TONE_MAPPING"};function n_(i,e,t,n,s,r){let a=new tn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,depthTexture:s?new Di(e,t):void 0}),o=new tn(e,t,{type:xn,depthBuffer:!1,stencilBuffer:!1}),l=new bt;l.setAttribute("position",new $e([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new $e([0,2,0,0,2,0],2));let h=new Ur({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new F(l,h),f=new _i(-1,1,1,-1,0,1),c=null,d=null,p=!1,x,g=null,m=[],M=!1;this.setSize=function(S,b){a.setSize(S,b),o.setSize(S,b);for(let v=0;v<m.length;v++){let E=m[v];E.setSize&&E.setSize(S,b)}},this.setEffects=function(S){m=S,M=m.length>0&&m[0].isRenderPass===!0;let b=a.width,v=a.height;for(let E=0;E<m.length;E++){let w=m[E];w.setSize&&w.setSize(b,v)}},this.begin=function(S,b){if(p||S.toneMapping===ni&&m.length===0)return!1;if(g=b,b!==null){let v=b.width,E=b.height;(a.width!==v||a.height!==E)&&this.setSize(v,E)}return M===!1&&S.setRenderTarget(a),x=S.toneMapping,S.toneMapping=ni,!0},this.hasRenderPass=function(){return M},this.end=function(S,b){S.toneMapping=x,p=!0;let v=a,E=o;for(let w=0;w<m.length;w++){let y=m[w];if(y.enabled!==!1&&(y.render(S,E,v,b),y.needsSwap!==!1)){let T=v;v=E,E=T}}if(c!==S.outputColorSpace||d!==S.toneMapping){c=S.outputColorSpace,d=S.toneMapping,h.defines={},rt.getTransfer(c)===vt&&(h.defines.SRGB_TRANSFER="");let w=t_[d];w&&(h.defines[w]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=v.texture,S.setRenderTarget(g),S.render(u,f),g=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.depthTexture&&a.depthTexture.dispose(),a.dispose(),o.dispose(),l.dispose(),h.dispose()}}var dm=new en,Fu=new Di(1,1),pm=new Ra,mm=new bl,gm=new Oa,Zp=[],Kp=[],Jp=new Float32Array(16),$p=new Float32Array(9),jp=new Float32Array(4);function qr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Zp[s];if(r===void 0&&(r=new Float32Array(s),Zp[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function sn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function rn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Hc(i,e){let t=Kp[e];t===void 0&&(t=new Int32Array(e),Kp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function i_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function s_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2fv(this.addr,e),rn(t,e)}}function r_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(sn(t,e))return;i.uniform3fv(this.addr,e),rn(t,e)}}function a_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4fv(this.addr,e),rn(t,e)}}function o_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;jp.set(n),i.uniformMatrix2fv(this.addr,!1,jp),rn(t,n)}}function l_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;$p.set(n),i.uniformMatrix3fv(this.addr,!1,$p),rn(t,n)}}function c_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;Jp.set(n),i.uniformMatrix4fv(this.addr,!1,Jp),rn(t,n)}}function h_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function u_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2iv(this.addr,e),rn(t,e)}}function f_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;i.uniform3iv(this.addr,e),rn(t,e)}}function d_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4iv(this.addr,e),rn(t,e)}}function p_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function m_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2uiv(this.addr,e),rn(t,e)}}function g_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;i.uniform3uiv(this.addr,e),rn(t,e)}}function x_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4uiv(this.addr,e),rn(t,e)}}function y_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Fu.compareFunction=t.isReversedDepthBuffer()?Uc:Nc,r=Fu):r=dm,t.setTexture2D(e||r,s)}function v_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||mm,s)}function __(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||gm,s)}function M_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||pm,s)}function b_(i){switch(i){case 5126:return i_;case 35664:return s_;case 35665:return r_;case 35666:return a_;case 35674:return o_;case 35675:return l_;case 35676:return c_;case 5124:case 35670:return h_;case 35667:case 35671:return u_;case 35668:case 35672:return f_;case 35669:case 35673:return d_;case 5125:return p_;case 36294:return m_;case 36295:return g_;case 36296:return x_;case 35678:case 36198:case 36298:case 36306:case 35682:return y_;case 35679:case 36299:case 36307:return v_;case 35680:case 36300:case 36308:case 36293:return __;case 36289:case 36303:case 36311:case 36292:return M_}}function E_(i,e){i.uniform1fv(this.addr,e)}function S_(i,e){let t=qr(e,this.size,2);i.uniform2fv(this.addr,t)}function T_(i,e){let t=qr(e,this.size,3);i.uniform3fv(this.addr,t)}function w_(i,e){let t=qr(e,this.size,4);i.uniform4fv(this.addr,t)}function A_(i,e){let t=qr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function R_(i,e){let t=qr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function C_(i,e){let t=qr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function I_(i,e){i.uniform1iv(this.addr,e)}function P_(i,e){i.uniform2iv(this.addr,e)}function L_(i,e){i.uniform3iv(this.addr,e)}function D_(i,e){i.uniform4iv(this.addr,e)}function N_(i,e){i.uniform1uiv(this.addr,e)}function U_(i,e){i.uniform2uiv(this.addr,e)}function z_(i,e){i.uniform3uiv(this.addr,e)}function F_(i,e){i.uniform4uiv(this.addr,e)}function O_(i,e,t){let n=this.cache,s=e.length,r=Hc(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Fu:a=dm;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function B_(i,e,t){let n=this.cache,s=e.length,r=Hc(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||mm,r[a])}function k_(i,e,t){let n=this.cache,s=e.length,r=Hc(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||gm,r[a])}function H_(i,e,t){let n=this.cache,s=e.length,r=Hc(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||pm,r[a])}function G_(i){switch(i){case 5126:return E_;case 35664:return S_;case 35665:return T_;case 35666:return w_;case 35674:return A_;case 35675:return R_;case 35676:return C_;case 5124:case 35670:return I_;case 35667:case 35671:return P_;case 35668:case 35672:return L_;case 35669:case 35673:return D_;case 5125:return N_;case 36294:return U_;case 36295:return z_;case 36296:return F_;case 35678:case 36198:case 36298:case 36306:case 35682:return O_;case 35679:case 36299:case 36307:return B_;case 35680:case 36300:case 36308:case 36293:return k_;case 36289:case 36303:case 36311:case 36292:return H_}}var Ou=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=b_(t.type)}},Bu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=G_(t.type)}},ku=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Uu=/(\w+)(\])?(\[|\.)?/g;function Qp(i,e){i.seq.push(e),i.map[e.id]=e}function V_(i,e,t){let n=i.name,s=n.length;for(Uu.lastIndex=0;;){let r=Uu.exec(n),a=Uu.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){Qp(t,h===void 0?new Ou(o,i,e):new Bu(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new ku(o),Qp(t,f)),t=f}}}var Wr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);V_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function em(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var W_=37297,X_=0;function q_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var tm=new je;function Y_(i){rt._getMatrix(tm,rt.workingColorSpace,i);let e=`mat3( ${tm.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(i)){case wa:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function nm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+q_(i.getShaderSource(e),o)}else return r}function Z_(i,e){let t=Y_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var K_={[eo]:"Linear",[to]:"Reinhard",[no]:"Cineon",[Vs]:"ACESFilmic",[so]:"AgX",[ro]:"Neutral",[io]:"Custom"};function J_(i,e){let t=K_[e];return t===void 0?(ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Fc=new L;function $_(){rt.getLuminanceCoefficients(Fc);let i=Fc.x.toFixed(4),e=Fc.y.toFixed(4),t=Fc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function j_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yo).join(`
`)}function Q_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function eM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function yo(i){return i!==""}function im(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function sm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var tM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hu(i){return i.replace(tM,iM)}var nM=new Map;function iM(i,e){let t=ot[e];if(t===void 0){let n=nM.get(e);if(n!==void 0)t=ot[n],ke('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Hu(t)}var sM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rm(i){return i.replace(sM,rM)}function rM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function am(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var aM={[Gs]:"SHADOWMAP_TYPE_PCF",[Fr]:"SHADOWMAP_TYPE_VSM"};function oM(i){return aM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var lM={[ls]:"ENVMAP_TYPE_CUBE",[Ws]:"ENVMAP_TYPE_CUBE",[ao]:"ENVMAP_TYPE_CUBE_UV"};function cM(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":lM[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var hM={[Ws]:"ENVMAP_MODE_REFRACTION"};function uM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":hM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var fM={[ql]:"ENVMAP_BLENDING_MULTIPLY",[Mp]:"ENVMAP_BLENDING_MIX",[bp]:"ENVMAP_BLENDING_ADD"};function dM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":fM[i.combine]||"ENVMAP_BLENDING_NONE"}function pM(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function mM(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=oM(t),h=cM(t),u=uM(t),f=dM(t),c=pM(t),d=j_(t),p=Q_(r),x=s.createProgram(),g,m,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(yo).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(yo).join(`
`),m.length>0&&(m+=`
`)):(g=[am(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yo).join(`
`),m=[am(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",c?"#define CUBEUV_TEXEL_WIDTH "+c.texelWidth:"",c?"#define CUBEUV_TEXEL_HEIGHT "+c.texelHeight:"",c?"#define CUBEUV_MAX_MIP "+c.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ni?"#define TONE_MAPPING":"",t.toneMapping!==ni?ot.tonemapping_pars_fragment:"",t.toneMapping!==ni?J_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,Z_("linearToOutputTexel",t.outputColorSpace),$_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(yo).join(`
`)),a=Hu(a),a=im(a,t),a=sm(a,t),o=Hu(o),o=im(o,t),o=sm(o,t),a=rm(a),o=rm(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===vu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===vu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=M+g+a,b=M+m+o,v=em(s,s.VERTEX_SHADER,S),E=em(s,s.FRAGMENT_SHADER,b);s.attachShader(x,v),s.attachShader(x,E),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(N){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(x)||"",K=s.getShaderInfoLog(v)||"",$=s.getShaderInfoLog(E)||"",X=z.trim(),ne=K.trim(),te=$.trim(),le=!0,fe=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(le=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,v,E);else{let _e=nm(s,v,"vertex"),Me=nm(s,E,"fragment");Ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+X+`
`+_e+`
`+Me)}else X!==""?ke("WebGLProgram: Program Info Log:",X):(ne===""||te==="")&&(fe=!1);fe&&(N.diagnostics={runnable:le,programLog:X,vertexShader:{log:ne,prefix:g},fragmentShader:{log:te,prefix:m}})}s.deleteShader(v),s.deleteShader(E),y=new Wr(s,x),T=eM(s,x)}let y;this.getUniforms=function(){return y===void 0&&w(this),y};let T;this.getAttributes=function(){return T===void 0&&w(this),T};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(x,W_)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=X_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=v,this.fragmentShader=E,this}var gM=0,Gu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Vu(e),t.set(e,n)),n}},Vu=class{constructor(e){this.id=gM++,this.code=e,this.usedTimes=0}};function xM(i){return i===hs||i===uo||i===fo}function yM(i,e,t,n,s,r){let a=new Ca,o=new Gu,l=new Set,h=[],u=new Map,f=n.logarithmicDepthBuffer,c=n.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return l.add(y),y===0?"uv":`uv${y}`}function x(y,T,P,N,z,K){let $=N.fog,X=z.geometry,ne=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?N.environment:null,te=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,le=e.get(y.envMap||ne,te),fe=le&&le.mapping===ao?le.image.height:null,_e=d[y.type];y.precision!==null&&(c=n.getMaxPrecision(y.precision),c!==y.precision&&ke("WebGLProgram.getParameters:",y.precision,"not supported, using",c,"instead."));let Me=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,xe=Me!==void 0?Me.length:0,st=0;X.morphAttributes.position!==void 0&&(st=1),X.morphAttributes.normal!==void 0&&(st=2),X.morphAttributes.color!==void 0&&(st=3);let ft,Ye,H,ie;if(_e){let Fe=bi[_e];ft=Fe.vertexShader,Ye=Fe.fragmentShader}else{ft=y.vertexShader,Ye=y.fragmentShader;let Fe=o.getVertexShaderStage(y),kt=o.getFragmentShaderStage(y);o.update(y,Fe,kt),H=Fe.id,ie=kt.id}let J=i.getRenderTarget(),Ie=i.state.buffers.depth.getReversed(),U=z.isInstancedMesh===!0,q=z.isBatchedMesh===!0,se=!!y.map,ce=!!y.matcap,j=!!le,ye=!!y.aoMap,We=!!y.lightMap,ht=!!y.bumpMap&&y.wireframe===!1,Oe=!!y.normalMap,St=!!y.displacementMap,mt=!!y.emissiveMap,Pe=!!y.metalnessMap,re=!!y.roughnessMap,I=y.anisotropy>0,be=y.clearcoat>0,de=y.dispersion>0,C=y.iridescence>0,_=y.sheen>0,V=y.transmission>0,R=I&&!!y.anisotropyMap,D=be&&!!y.clearcoatMap,k=be&&!!y.clearcoatNormalMap,ee=be&&!!y.clearcoatRoughnessMap,B=C&&!!y.iridescenceMap,W=C&&!!y.iridescenceThicknessMap,he=_&&!!y.sheenColorMap,Ee=_&&!!y.sheenRoughnessMap,pe=!!y.specularMap,me=!!y.specularColorMap,ze=!!y.specularIntensityMap,He=V&&!!y.transmissionMap,Ke=V&&!!y.thicknessMap,O=!!y.gradientMap,ve=!!y.alphaMap,ae=y.alphaTest>0,Se=!!y.alphaHash,Le=!!y.extensions,ue=ni;y.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(ue=i.toneMapping);let Ge={shaderID:_e,shaderType:y.type,shaderName:y.name,vertexShader:ft,fragmentShader:Ye,defines:y.defines,customVertexShaderID:H,customFragmentShaderID:ie,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:c,batching:q,batchingColor:q&&z._colorsTexture!==null,instancing:U,instancingColor:U&&z.instanceColor!==null,instancingMorph:U&&z.morphTexture!==null,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:rt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:se,matcap:ce,envMap:j,envMapMode:j&&le.mapping,envMapCubeUVHeight:fe,aoMap:ye,lightMap:We,bumpMap:ht,normalMap:Oe,displacementMap:St,emissiveMap:mt,normalMapObjectSpace:Oe&&y.normalMapType===Cp,normalMapTangentSpace:Oe&&y.normalMapType===Gr,packedNormalMap:Oe&&y.normalMapType===Gr&&xM(y.normalMap.format),metalnessMap:Pe,roughnessMap:re,anisotropy:I,anisotropyMap:R,clearcoat:be,clearcoatMap:D,clearcoatNormalMap:k,clearcoatRoughnessMap:ee,dispersion:de,iridescence:C,iridescenceMap:B,iridescenceThicknessMap:W,sheen:_,sheenColorMap:he,sheenRoughnessMap:Ee,specularMap:pe,specularColorMap:me,specularIntensityMap:ze,transmission:V,transmissionMap:He,thicknessMap:Ke,gradientMap:O,opaque:y.transparent===!1&&y.blending===As&&y.alphaToCoverage===!1,alphaMap:ve,alphaTest:ae,alphaHash:Se,combine:y.combine,mapUv:se&&p(y.map.channel),aoMapUv:ye&&p(y.aoMap.channel),lightMapUv:We&&p(y.lightMap.channel),bumpMapUv:ht&&p(y.bumpMap.channel),normalMapUv:Oe&&p(y.normalMap.channel),displacementMapUv:St&&p(y.displacementMap.channel),emissiveMapUv:mt&&p(y.emissiveMap.channel),metalnessMapUv:Pe&&p(y.metalnessMap.channel),roughnessMapUv:re&&p(y.roughnessMap.channel),anisotropyMapUv:R&&p(y.anisotropyMap.channel),clearcoatMapUv:D&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:k&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&p(y.clearcoatRoughnessMap.channel),iridescenceMapUv:B&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:W&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:he&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&p(y.sheenRoughnessMap.channel),specularMapUv:pe&&p(y.specularMap.channel),specularColorMapUv:me&&p(y.specularColorMap.channel),specularIntensityMapUv:ze&&p(y.specularIntensityMap.channel),transmissionMapUv:He&&p(y.transmissionMap.channel),thicknessMapUv:Ke&&p(y.thicknessMap.channel),alphaMapUv:ve&&p(y.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Oe||I),vertexNormals:!!X.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!X.attributes.uv&&(se||ve),fog:!!$,useFog:y.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||X.attributes.normal===void 0&&Oe===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Ie,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:X.attributes.position!==void 0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:xe,morphTextureStride:st,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:K.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ue,decodeVideoTexture:se&&y.map.isVideoTexture===!0&&rt.getTransfer(y.map.colorSpace)===vt,decodeVideoTextureEmissive:mt&&y.emissiveMap.isVideoTexture===!0&&rt.getTransfer(y.emissiveMap.colorSpace)===vt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Et,flipSided:y.side===nn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Le&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&y.extensions.multiDraw===!0||q)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ge.vertexUv1s=l.has(1),Ge.vertexUv2s=l.has(2),Ge.vertexUv3s=l.has(3),l.clear(),Ge}function g(y){let T=[];if(y.shaderID?T.push(y.shaderID):(T.push(y.customVertexShaderID),T.push(y.customFragmentShaderID)),y.defines!==void 0)for(let P in y.defines)T.push(P),T.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(m(T,y),M(T,y),T.push(i.outputColorSpace)),T.push(y.customProgramCacheKey),T.join()}function m(y,T){y.push(T.precision),y.push(T.outputColorSpace),y.push(T.envMapMode),y.push(T.envMapCubeUVHeight),y.push(T.mapUv),y.push(T.alphaMapUv),y.push(T.lightMapUv),y.push(T.aoMapUv),y.push(T.bumpMapUv),y.push(T.normalMapUv),y.push(T.displacementMapUv),y.push(T.emissiveMapUv),y.push(T.metalnessMapUv),y.push(T.roughnessMapUv),y.push(T.anisotropyMapUv),y.push(T.clearcoatMapUv),y.push(T.clearcoatNormalMapUv),y.push(T.clearcoatRoughnessMapUv),y.push(T.iridescenceMapUv),y.push(T.iridescenceThicknessMapUv),y.push(T.sheenColorMapUv),y.push(T.sheenRoughnessMapUv),y.push(T.specularMapUv),y.push(T.specularColorMapUv),y.push(T.specularIntensityMapUv),y.push(T.transmissionMapUv),y.push(T.thicknessMapUv),y.push(T.combine),y.push(T.fogExp2),y.push(T.sizeAttenuation),y.push(T.morphTargetsCount),y.push(T.morphAttributeCount),y.push(T.numDirLights),y.push(T.numPointLights),y.push(T.numSpotLights),y.push(T.numSpotLightMaps),y.push(T.numHemiLights),y.push(T.numRectAreaLights),y.push(T.numDirLightShadows),y.push(T.numPointLightShadows),y.push(T.numSpotLightShadows),y.push(T.numSpotLightShadowsWithMaps),y.push(T.numLightProbes),y.push(T.shadowMapType),y.push(T.toneMapping),y.push(T.numClippingPlanes),y.push(T.numClipIntersection),y.push(T.depthPacking)}function M(y,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function S(y){let T=d[y.type],P;if(T){let N=bi[T];P=ri.clone(N.uniforms)}else P=y.uniforms;return P}function b(y,T){let P=u.get(T);return P!==void 0?++P.usedTimes:(P=new mM(i,T,y,s),h.push(P),u.set(T,P)),P}function v(y){if(--y.usedTimes===0){let T=h.indexOf(y);h[T]=h[h.length-1],h.pop(),u.delete(y.cacheKey),y.destroy()}}function E(y){o.remove(y)}function w(){o.dispose()}return{getParameters:x,getProgramCacheKey:g,getUniforms:S,acquireProgram:b,releaseProgram:v,releaseShaderCache:E,programs:h,dispose:w}}function vM(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function _M(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function om(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function lm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(c){let d=0;return c.isInstancedMesh&&(d+=2),c.isSkinnedMesh&&(d+=1),d}function o(c,d,p,x,g,m){let M=i[e];return M===void 0?(M={id:c.id,object:c,geometry:d,material:p,materialVariant:a(c),groupOrder:x,renderOrder:c.renderOrder,z:g,group:m},i[e]=M):(M.id=c.id,M.object=c,M.geometry=d,M.material=p,M.materialVariant=a(c),M.groupOrder=x,M.renderOrder=c.renderOrder,M.z=g,M.group=m),e++,M}function l(c,d,p,x,g,m){let M=o(c,d,p,x,g,m);p.transmission>0?n.push(M):p.transparent===!0?s.push(M):t.push(M)}function h(c,d,p,x,g,m){let M=o(c,d,p,x,g,m);p.transmission>0?n.unshift(M):p.transparent===!0?s.unshift(M):t.unshift(M)}function u(c,d,p){t.length>1&&t.sort(c||_M),n.length>1&&n.sort(d||om),s.length>1&&s.sort(d||om),p&&(t.reverse(),n.reverse(),s.reverse())}function f(){for(let c=e,d=i.length;c<d;c++){let p=i[c];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:h,finish:f,sort:u}}function MM(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new lm,i.set(n,[a])):s>=r.length?(a=new lm,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function bM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Ce};break;case"SpotLight":t={position:new L,direction:new L,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function EM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var SM=0;function TM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function wM(i){let e=new bM,t=EM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new L);let s=new L,r=new Qe,a=new Qe;function o(h){let u=0,f=0,c=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let d=0,p=0,x=0,g=0,m=0,M=0,S=0,b=0,v=0,E=0,w=0;h.sort(TM);for(let T=0,P=h.length;T<P;T++){let N=h[T],z=N.color,K=N.intensity,$=N.distance,X=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===hs?X=N.shadow.map.texture:X=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=z.r*K,f+=z.g*K,c+=z.b*K;else if(N.isLightProbe){for(let ne=0;ne<9;ne++)n.probe[ne].addScaledVector(N.sh.coefficients[ne],K);w++}else if(N.isDirectionalLight){let ne=e.get(N);if(ne.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let te=N.shadow,le=t.get(N);le.shadowIntensity=te.intensity,le.shadowBias=te.bias,le.shadowNormalBias=te.normalBias,le.shadowRadius=te.radius,le.shadowMapSize=te.mapSize,n.directionalShadow[d]=le,n.directionalShadowMap[d]=X,n.directionalShadowMatrix[d]=N.shadow.matrix,M++}n.directional[d]=ne,d++}else if(N.isSpotLight){let ne=e.get(N);ne.position.setFromMatrixPosition(N.matrixWorld),ne.color.copy(z).multiplyScalar(K),ne.distance=$,ne.coneCos=Math.cos(N.angle),ne.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),ne.decay=N.decay,n.spot[x]=ne;let te=N.shadow;if(N.map&&(n.spotLightMap[v]=N.map,v++,te.updateMatrices(N),N.castShadow&&E++),n.spotLightMatrix[x]=te.matrix,N.castShadow){let le=t.get(N);le.shadowIntensity=te.intensity,le.shadowBias=te.bias,le.shadowNormalBias=te.normalBias,le.shadowRadius=te.radius,le.shadowMapSize=te.mapSize,n.spotShadow[x]=le,n.spotShadowMap[x]=X,b++}x++}else if(N.isRectAreaLight){let ne=e.get(N);ne.color.copy(z).multiplyScalar(K),ne.halfWidth.set(N.width*.5,0,0),ne.halfHeight.set(0,N.height*.5,0),n.rectArea[g]=ne,g++}else if(N.isPointLight){let ne=e.get(N);if(ne.color.copy(N.color).multiplyScalar(N.intensity),ne.distance=N.distance,ne.decay=N.decay,N.castShadow){let te=N.shadow,le=t.get(N);le.shadowIntensity=te.intensity,le.shadowBias=te.bias,le.shadowNormalBias=te.normalBias,le.shadowRadius=te.radius,le.shadowMapSize=te.mapSize,le.shadowCameraNear=te.camera.near,le.shadowCameraFar=te.camera.far,n.pointShadow[p]=le,n.pointShadowMap[p]=X,n.pointShadowMatrix[p]=N.shadow.matrix,S++}n.point[p]=ne,p++}else if(N.isHemisphereLight){let ne=e.get(N);ne.skyColor.copy(N.color).multiplyScalar(K),ne.groundColor.copy(N.groundColor).multiplyScalar(K),n.hemi[m]=ne,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Te.LTC_FLOAT_1,n.rectAreaLTC2=Te.LTC_FLOAT_2):(n.rectAreaLTC1=Te.LTC_HALF_1,n.rectAreaLTC2=Te.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=c;let y=n.hash;(y.directionalLength!==d||y.pointLength!==p||y.spotLength!==x||y.rectAreaLength!==g||y.hemiLength!==m||y.numDirectionalShadows!==M||y.numPointShadows!==S||y.numSpotShadows!==b||y.numSpotMaps!==v||y.numLightProbes!==w)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=b+v-E,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=w,y.directionalLength=d,y.pointLength=p,y.spotLength=x,y.rectAreaLength=g,y.hemiLength=m,y.numDirectionalShadows=M,y.numPointShadows=S,y.numSpotShadows=b,y.numSpotMaps=v,y.numLightProbes=w,n.version=SM++)}function l(h,u){let f=0,c=0,d=0,p=0,x=0,g=u.matrixWorldInverse;for(let m=0,M=h.length;m<M;m++){let S=h[m];if(S.isDirectionalLight){let b=n.directional[f];b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),f++}else if(S.isSpotLight){let b=n.spot[d];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),d++}else if(S.isRectAreaLight){let b=n.rectArea[p];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(g),a.identity(),r.copy(S.matrixWorld),r.premultiply(g),a.extractRotation(r),b.halfWidth.set(S.width*.5,0,0),b.halfHeight.set(0,S.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),p++}else if(S.isPointLight){let b=n.point[c];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(g),c++}else if(S.isHemisphereLight){let b=n.hemi[x];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:n}}function cm(i){let e=new wM(i),t=[],n=[],s=[];function r(c){f.camera=c,t.length=0,n.length=0,s.length=0}function a(c){t.push(c)}function o(c){n.push(c)}function l(c){s.push(c)}function h(){e.setup(t)}function u(c){e.setupView(t,c)}let f={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:h,setupLightsView:u,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function AM(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new cm(i),e.set(s,[o])):r>=a.length?(o=new cm(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var RM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,CM=`uniform sampler2D shadow_pass;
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
}`,IM=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],PM=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],hm=new Qe,xo=new L,zu=new L;function LM(i,e,t){let n=new Rr,s=new ge,r=new ge,a=new Mt,o=new Dl,l=new Nl,h={},u=t.maxTextureSize,f={[ei]:nn,[nn]:ei,[Et]:Et},c=new Tt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:RM,fragmentShader:CM}),d=c.clone();d.defines.HORIZONTAL_PASS=1;let p=new bt;p.setAttribute("position",new Ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new F(p,c),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gs;let m=this.type;this.render=function(E,w,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===np&&(ke("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Gs);let T=i.getRenderTarget(),P=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Vn),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let K=m!==this.type;K&&w.traverse(function($){$.material&&(Array.isArray($.material)?$.material.forEach(X=>X.needsUpdate=!0):$.material.needsUpdate=!0)});for(let $=0,X=E.length;$<X;$++){let ne=E[$],te=ne.shadow;if(te===void 0){ke("WebGLShadowMap:",ne,"has no shadow.");continue}if(te.autoUpdate===!1&&te.needsUpdate===!1)continue;s.copy(te.mapSize);let le=te.getFrameExtents();s.multiply(le),r.copy(te.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/le.x),s.x=r.x*le.x,te.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/le.y),s.y=r.y*le.y,te.mapSize.y=r.y));let fe=i.state.buffers.depth.getReversed();if(te.camera._reversedDepth=fe,te.map===null||K===!0){if(te.map!==null&&(te.map.depthTexture!==null&&(te.map.depthTexture.dispose(),te.map.depthTexture=null),te.map.dispose()),this.type===Fr){if(ne.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}te.map=new tn(s.x,s.y,{format:hs,type:xn,minFilter:Wt,magFilter:Wt,generateMipmaps:!1}),te.map.texture.name=ne.name+".shadowMap",te.map.depthTexture=new Di(s.x,s.y,zn),te.map.depthTexture.name=ne.name+".shadowMapDepth",te.map.depthTexture.format=gi,te.map.depthTexture.compareFunction=null,te.map.depthTexture.minFilter=Bt,te.map.depthTexture.magFilter=Bt}else ne.isPointLight?(te.map=new Oc(s.x),te.map.depthTexture=new Tl(s.x,si)):(te.map=new tn(s.x,s.y),te.map.depthTexture=new Di(s.x,s.y,si)),te.map.depthTexture.name=ne.name+".shadowMap",te.map.depthTexture.format=gi,this.type===Gs?(te.map.depthTexture.compareFunction=fe?Uc:Nc,te.map.depthTexture.minFilter=Wt,te.map.depthTexture.magFilter=Wt):(te.map.depthTexture.compareFunction=null,te.map.depthTexture.minFilter=Bt,te.map.depthTexture.magFilter=Bt);te.camera.updateProjectionMatrix()}let _e=te.map.isWebGLCubeRenderTarget?6:1;for(let Me=0;Me<_e;Me++){if(te.map.isWebGLCubeRenderTarget)i.setRenderTarget(te.map,Me),i.clear();else{Me===0&&(i.setRenderTarget(te.map),i.clear());let xe=te.getViewport(Me);a.set(r.x*xe.x,r.y*xe.y,r.x*xe.z,r.y*xe.w),z.viewport(a)}if(ne.isPointLight){let xe=te.camera,st=te.matrix,ft=ne.distance||xe.far;ft!==xe.far&&(xe.far=ft,xe.updateProjectionMatrix()),xo.setFromMatrixPosition(ne.matrixWorld),xe.position.copy(xo),zu.copy(xe.position),zu.add(IM[Me]),xe.up.copy(PM[Me]),xe.lookAt(zu),xe.updateMatrixWorld(),st.makeTranslation(-xo.x,-xo.y,-xo.z),hm.multiplyMatrices(xe.projectionMatrix,xe.matrixWorldInverse),te._frustum.setFromProjectionMatrix(hm,xe.coordinateSystem,xe.reversedDepth)}else te.updateMatrices(ne);n=te.getFrustum(),b(w,y,te.camera,ne,this.type)}te.isPointLightShadow!==!0&&this.type===Fr&&M(te,y),te.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(T,P,N)};function M(E,w){let y=e.update(x);c.defines.VSM_SAMPLES!==E.blurSamples&&(c.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,c.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new tn(s.x,s.y,{format:hs,type:xn})),c.uniforms.shadow_pass.value=E.map.depthTexture,c.uniforms.resolution.value=E.mapSize,c.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(w,null,y,c,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(w,null,y,d,x,null)}function S(E,w,y,T){let P=null,N=y.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(N!==void 0)P=N;else if(P=y.isPointLight===!0?l:o,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let z=P.uuid,K=w.uuid,$=h[z];$===void 0&&($={},h[z]=$);let X=$[K];X===void 0&&(X=P.clone(),$[K]=X,w.addEventListener("dispose",v)),P=X}if(P.visible=w.visible,P.wireframe=w.wireframe,T===Fr?P.side=w.shadowSide!==null?w.shadowSide:w.side:P.side=w.shadowSide!==null?w.shadowSide:f[w.side],P.alphaMap=w.alphaMap,P.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,P.map=w.map,P.clipShadows=w.clipShadows,P.clippingPlanes=w.clippingPlanes,P.clipIntersection=w.clipIntersection,P.displacementMap=w.displacementMap,P.displacementScale=w.displacementScale,P.displacementBias=w.displacementBias,P.wireframeLinewidth=w.wireframeLinewidth,P.linewidth=w.linewidth,y.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let z=i.properties.get(P);z.light=y}return P}function b(E,w,y,T,P){if(E.visible===!1)return;if(E.layers.test(w.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&P===Fr)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,E.matrixWorld);let K=e.update(E),$=E.material;if(Array.isArray($)){let X=K.groups;for(let ne=0,te=X.length;ne<te;ne++){let le=X[ne],fe=$[le.materialIndex];if(fe&&fe.visible){let _e=S(E,fe,T,P);E.onBeforeShadow(i,E,w,y,K,_e,le),i.renderBufferDirect(y,null,K,_e,E,le),E.onAfterShadow(i,E,w,y,K,_e,le)}}}else if($.visible){let X=S(E,$,T,P);E.onBeforeShadow(i,E,w,y,K,X,null),i.renderBufferDirect(y,null,K,X,E,null),E.onAfterShadow(i,E,w,y,K,X,null)}}let z=E.children;for(let K=0,$=z.length;K<$;K++)b(z[K],w,y,T,P)}function v(E){E.target.removeEventListener("dispose",v);for(let y in h){let T=h[y],P=E.target.uuid;P in T&&(T[P].dispose(),delete T[P])}}}function DM(i,e){function t(){let O=!1,ve=new Mt,ae=null,Se=new Mt(0,0,0,0);return{setMask:function(Le){ae!==Le&&!O&&(i.colorMask(Le,Le,Le,Le),ae=Le)},setLocked:function(Le){O=Le},setClear:function(Le,ue,Ge,Fe,kt){kt===!0&&(Le*=Fe,ue*=Fe,Ge*=Fe),ve.set(Le,ue,Ge,Fe),Se.equals(ve)===!1&&(i.clearColor(Le,ue,Ge,Fe),Se.copy(ve))},reset:function(){O=!1,ae=null,Se.set(-1,0,0,0)}}}function n(){let O=!1,ve=!1,ae=null,Se=null,Le=null;return{setReversed:function(ue){if(ve!==ue){let Ge=e.get("EXT_clip_control");ue?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),ve=ue;let Fe=Le;Le=null,this.setClear(Fe)}},getReversed:function(){return ve},setTest:function(ue){ue?J(i.DEPTH_TEST):Ie(i.DEPTH_TEST)},setMask:function(ue){ae!==ue&&!O&&(i.depthMask(ue),ae=ue)},setFunc:function(ue){if(ve&&(ue=Bp[ue]),Se!==ue){switch(ue){case fl:i.depthFunc(i.NEVER);break;case dl:i.depthFunc(i.ALWAYS);break;case pl:i.depthFunc(i.LESS);break;case Rs:i.depthFunc(i.LEQUAL);break;case ml:i.depthFunc(i.EQUAL);break;case gl:i.depthFunc(i.GEQUAL);break;case xl:i.depthFunc(i.GREATER);break;case yl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Se=ue}},setLocked:function(ue){O=ue},setClear:function(ue){Le!==ue&&(Le=ue,ve&&(ue=1-ue),i.clearDepth(ue))},reset:function(){O=!1,ae=null,Se=null,Le=null,ve=!1}}}function s(){let O=!1,ve=null,ae=null,Se=null,Le=null,ue=null,Ge=null,Fe=null,kt=null;return{setTest:function(Dt){O||(Dt?J(i.STENCIL_TEST):Ie(i.STENCIL_TEST))},setMask:function(Dt){ve!==Dt&&!O&&(i.stencilMask(Dt),ve=Dt)},setFunc:function(Dt,ci,hi){(ae!==Dt||Se!==ci||Le!==hi)&&(i.stencilFunc(Dt,ci,hi),ae=Dt,Se=ci,Le=hi)},setOp:function(Dt,ci,hi){(ue!==Dt||Ge!==ci||Fe!==hi)&&(i.stencilOp(Dt,ci,hi),ue=Dt,Ge=ci,Fe=hi)},setLocked:function(Dt){O=Dt},setClear:function(Dt){kt!==Dt&&(i.clearStencil(Dt),kt=Dt)},reset:function(){O=!1,ve=null,ae=null,Se=null,Le=null,ue=null,Ge=null,Fe=null,kt=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,h=new WeakMap,u={},f={},c={},d=new WeakMap,p=[],x=null,g=!1,m=null,M=null,S=null,b=null,v=null,E=null,w=null,y=new Ce(0,0,0),T=0,P=!1,N=null,z=null,K=null,$=null,X=null,ne=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,le=0,fe=i.getParameter(i.VERSION);fe.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(fe)[1]),te=le>=1):fe.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(fe)[1]),te=le>=2);let _e=null,Me={},xe=i.getParameter(i.SCISSOR_BOX),st=i.getParameter(i.VIEWPORT),ft=new Mt().fromArray(xe),Ye=new Mt().fromArray(st);function H(O,ve,ae,Se){let Le=new Uint8Array(4),ue=i.createTexture();i.bindTexture(O,ue),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ge=0;Ge<ae;Ge++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(ve,0,i.RGBA,1,1,Se,0,i.RGBA,i.UNSIGNED_BYTE,Le):i.texImage2D(ve+Ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Le);return ue}let ie={};ie[i.TEXTURE_2D]=H(i.TEXTURE_2D,i.TEXTURE_2D,1),ie[i.TEXTURE_CUBE_MAP]=H(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[i.TEXTURE_2D_ARRAY]=H(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ie[i.TEXTURE_3D]=H(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),J(i.DEPTH_TEST),a.setFunc(Rs),ht(!1),Oe(lu),J(i.CULL_FACE),ye(Vn);function J(O){u[O]!==!0&&(i.enable(O),u[O]=!0)}function Ie(O){u[O]!==!1&&(i.disable(O),u[O]=!1)}function U(O,ve){return c[O]!==ve?(i.bindFramebuffer(O,ve),c[O]=ve,O===i.DRAW_FRAMEBUFFER&&(c[i.FRAMEBUFFER]=ve),O===i.FRAMEBUFFER&&(c[i.DRAW_FRAMEBUFFER]=ve),!0):!1}function q(O,ve){let ae=p,Se=!1;if(O){ae=d.get(ve),ae===void 0&&(ae=[],d.set(ve,ae));let Le=O.textures;if(ae.length!==Le.length||ae[0]!==i.COLOR_ATTACHMENT0){for(let ue=0,Ge=Le.length;ue<Ge;ue++)ae[ue]=i.COLOR_ATTACHMENT0+ue;ae.length=Le.length,Se=!0}}else ae[0]!==i.BACK&&(ae[0]=i.BACK,Se=!0);Se&&i.drawBuffers(ae)}function se(O){return x!==O?(i.useProgram(O),x=O,!0):!1}let ce={[Qi]:i.FUNC_ADD,[sp]:i.FUNC_SUBTRACT,[rp]:i.FUNC_REVERSE_SUBTRACT};ce[ap]=i.MIN,ce[op]=i.MAX;let j={[lp]:i.ZERO,[cp]:i.ONE,[hp]:i.SRC_COLOR,[hl]:i.SRC_ALPHA,[gp]:i.SRC_ALPHA_SATURATE,[pp]:i.DST_COLOR,[fp]:i.DST_ALPHA,[up]:i.ONE_MINUS_SRC_COLOR,[ul]:i.ONE_MINUS_SRC_ALPHA,[mp]:i.ONE_MINUS_DST_COLOR,[dp]:i.ONE_MINUS_DST_ALPHA,[xp]:i.CONSTANT_COLOR,[yp]:i.ONE_MINUS_CONSTANT_COLOR,[vp]:i.CONSTANT_ALPHA,[_p]:i.ONE_MINUS_CONSTANT_ALPHA};function ye(O,ve,ae,Se,Le,ue,Ge,Fe,kt,Dt){if(O===Vn){g===!0&&(Ie(i.BLEND),g=!1);return}if(g===!1&&(J(i.BLEND),g=!0),O!==ip){if(O!==m||Dt!==P){if((M!==Qi||v!==Qi)&&(i.blendEquation(i.FUNC_ADD),M=Qi,v=Qi),Dt)switch(O){case As:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sn:i.blendFunc(i.ONE,i.ONE);break;case cu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ze("WebGLState: Invalid blending: ",O);break}else switch(O){case As:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case cu:Ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hu:Ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ze("WebGLState: Invalid blending: ",O);break}S=null,b=null,E=null,w=null,y.set(0,0,0),T=0,m=O,P=Dt}return}Le=Le||ve,ue=ue||ae,Ge=Ge||Se,(ve!==M||Le!==v)&&(i.blendEquationSeparate(ce[ve],ce[Le]),M=ve,v=Le),(ae!==S||Se!==b||ue!==E||Ge!==w)&&(i.blendFuncSeparate(j[ae],j[Se],j[ue],j[Ge]),S=ae,b=Se,E=ue,w=Ge),(Fe.equals(y)===!1||kt!==T)&&(i.blendColor(Fe.r,Fe.g,Fe.b,kt),y.copy(Fe),T=kt),m=O,P=!1}function We(O,ve){O.side===Et?Ie(i.CULL_FACE):J(i.CULL_FACE);let ae=O.side===nn;ve&&(ae=!ae),ht(ae),O.blending===As&&O.transparent===!1?ye(Vn):ye(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let Se=O.stencilWrite;o.setTest(Se),Se&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),mt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):Ie(i.SAMPLE_ALPHA_TO_COVERAGE)}function ht(O){N!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),N=O)}function Oe(O){O!==ep?(J(i.CULL_FACE),O!==z&&(O===lu?i.cullFace(i.BACK):O===tp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ie(i.CULL_FACE),z=O}function St(O){O!==K&&(te&&i.lineWidth(O),K=O)}function mt(O,ve,ae){O?(J(i.POLYGON_OFFSET_FILL),($!==ve||X!==ae)&&($=ve,X=ae,a.getReversed()&&(ve=-ve),i.polygonOffset(ve,ae))):Ie(i.POLYGON_OFFSET_FILL)}function Pe(O){O?J(i.SCISSOR_TEST):Ie(i.SCISSOR_TEST)}function re(O){O===void 0&&(O=i.TEXTURE0+ne-1),_e!==O&&(i.activeTexture(O),_e=O)}function I(O,ve,ae){ae===void 0&&(_e===null?ae=i.TEXTURE0+ne-1:ae=_e);let Se=Me[ae];Se===void 0&&(Se={type:void 0,texture:void 0},Me[ae]=Se),(Se.type!==O||Se.texture!==ve)&&(_e!==ae&&(i.activeTexture(ae),_e=ae),i.bindTexture(O,ve||ie[O]),Se.type=O,Se.texture=ve)}function be(){let O=Me[_e];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function de(){try{i.compressedTexImage2D(...arguments)}catch(O){Ze("WebGLState:",O)}}function C(){try{i.compressedTexImage3D(...arguments)}catch(O){Ze("WebGLState:",O)}}function _(){try{i.texSubImage2D(...arguments)}catch(O){Ze("WebGLState:",O)}}function V(){try{i.texSubImage3D(...arguments)}catch(O){Ze("WebGLState:",O)}}function R(){try{i.compressedTexSubImage2D(...arguments)}catch(O){Ze("WebGLState:",O)}}function D(){try{i.compressedTexSubImage3D(...arguments)}catch(O){Ze("WebGLState:",O)}}function k(){try{i.texStorage2D(...arguments)}catch(O){Ze("WebGLState:",O)}}function ee(){try{i.texStorage3D(...arguments)}catch(O){Ze("WebGLState:",O)}}function B(){try{i.texImage2D(...arguments)}catch(O){Ze("WebGLState:",O)}}function W(){try{i.texImage3D(...arguments)}catch(O){Ze("WebGLState:",O)}}function he(O){return f[O]!==void 0?f[O]:i.getParameter(O)}function Ee(O,ve){f[O]!==ve&&(i.pixelStorei(O,ve),f[O]=ve)}function pe(O){ft.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),ft.copy(O))}function me(O){Ye.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),Ye.copy(O))}function ze(O,ve){let ae=h.get(ve);ae===void 0&&(ae=new WeakMap,h.set(ve,ae));let Se=ae.get(O);Se===void 0&&(Se=i.getUniformBlockIndex(ve,O.name),ae.set(O,Se))}function He(O,ve){let Se=h.get(ve).get(O);l.get(ve)!==Se&&(i.uniformBlockBinding(ve,Se,O.__bindingPointIndex),l.set(ve,Se))}function Ke(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},_e=null,Me={},c={},d=new WeakMap,p=[],x=null,g=!1,m=null,M=null,S=null,b=null,v=null,E=null,w=null,y=new Ce(0,0,0),T=0,P=!1,N=null,z=null,K=null,$=null,X=null,ft.set(0,0,i.canvas.width,i.canvas.height),Ye.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:J,disable:Ie,bindFramebuffer:U,drawBuffers:q,useProgram:se,setBlending:ye,setMaterial:We,setFlipSided:ht,setCullFace:Oe,setLineWidth:St,setPolygonOffset:mt,setScissorTest:Pe,activeTexture:re,bindTexture:I,unbindTexture:be,compressedTexImage2D:de,compressedTexImage3D:C,texImage2D:B,texImage3D:W,pixelStorei:Ee,getParameter:he,updateUBOMapping:ze,uniformBlockBinding:He,texStorage2D:k,texStorage3D:ee,texSubImage2D:_,texSubImage3D:V,compressedTexSubImage2D:R,compressedTexSubImage3D:D,scissor:pe,viewport:me,reset:Ke}}function NM(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ge,u=new WeakMap,f=new Set,c,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(C){}function x(C,_){return p?new OffscreenCanvas(C,_):br("canvas")}function g(C,_,V){let R=1,D=de(C);if((D.width>V||D.height>V)&&(R=V/Math.max(D.width,D.height)),R<1)if(typeof HTMLImageElement!="undefined"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&C instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&C instanceof ImageBitmap||typeof VideoFrame!="undefined"&&C instanceof VideoFrame){let k=Math.floor(R*D.width),ee=Math.floor(R*D.height);c===void 0&&(c=x(k,ee));let B=_?x(k,ee):c;return B.width=k,B.height=ee,B.getContext("2d").drawImage(C,0,0,k,ee),ke("WebGLRenderer: Texture has been resized from ("+D.width+"x"+D.height+") to ("+k+"x"+ee+")."),B}else return"data"in C&&ke("WebGLRenderer: Image in DataTexture is too big ("+D.width+"x"+D.height+")."),C;return C}function m(C){return C.generateMipmaps}function M(C){i.generateMipmap(C)}function S(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(C,_,V,R,D,k=!1){if(C!==null){if(i[C]!==void 0)return i[C];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ee;R&&(ee=e.get("EXT_texture_norm16"),ee||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let B=_;if(_===i.RED&&(V===i.FLOAT&&(B=i.R32F),V===i.HALF_FLOAT&&(B=i.R16F),V===i.UNSIGNED_BYTE&&(B=i.R8),V===i.UNSIGNED_SHORT&&ee&&(B=ee.R16_EXT),V===i.SHORT&&ee&&(B=ee.R16_SNORM_EXT)),_===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(B=i.R8UI),V===i.UNSIGNED_SHORT&&(B=i.R16UI),V===i.UNSIGNED_INT&&(B=i.R32UI),V===i.BYTE&&(B=i.R8I),V===i.SHORT&&(B=i.R16I),V===i.INT&&(B=i.R32I)),_===i.RG&&(V===i.FLOAT&&(B=i.RG32F),V===i.HALF_FLOAT&&(B=i.RG16F),V===i.UNSIGNED_BYTE&&(B=i.RG8),V===i.UNSIGNED_SHORT&&ee&&(B=ee.RG16_EXT),V===i.SHORT&&ee&&(B=ee.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(B=i.RG8UI),V===i.UNSIGNED_SHORT&&(B=i.RG16UI),V===i.UNSIGNED_INT&&(B=i.RG32UI),V===i.BYTE&&(B=i.RG8I),V===i.SHORT&&(B=i.RG16I),V===i.INT&&(B=i.RG32I)),_===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(B=i.RGB8UI),V===i.UNSIGNED_SHORT&&(B=i.RGB16UI),V===i.UNSIGNED_INT&&(B=i.RGB32UI),V===i.BYTE&&(B=i.RGB8I),V===i.SHORT&&(B=i.RGB16I),V===i.INT&&(B=i.RGB32I)),_===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(B=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(B=i.RGBA16UI),V===i.UNSIGNED_INT&&(B=i.RGBA32UI),V===i.BYTE&&(B=i.RGBA8I),V===i.SHORT&&(B=i.RGBA16I),V===i.INT&&(B=i.RGBA32I)),_===i.RGB&&(V===i.UNSIGNED_SHORT&&ee&&(B=ee.RGB16_EXT),V===i.SHORT&&ee&&(B=ee.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(B=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(B=i.R11F_G11F_B10F)),_===i.RGBA){let W=k?wa:rt.getTransfer(D);V===i.FLOAT&&(B=i.RGBA32F),V===i.HALF_FLOAT&&(B=i.RGBA16F),V===i.UNSIGNED_BYTE&&(B=W===vt?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&ee&&(B=ee.RGBA16_EXT),V===i.SHORT&&ee&&(B=ee.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(B=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(B=i.RGB5_A1)}return(B===i.R16F||B===i.R32F||B===i.RG16F||B===i.RG32F||B===i.RGBA16F||B===i.RGBA32F)&&e.get("EXT_color_buffer_float"),B}function v(C,_){let V;return C?_===null||_===si||_===kr?V=i.DEPTH24_STENCIL8:_===zn?V=i.DEPTH32F_STENCIL8:_===Br&&(V=i.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===si||_===kr?V=i.DEPTH_COMPONENT24:_===zn?V=i.DEPTH_COMPONENT32F:_===Br&&(V=i.DEPTH_COMPONENT16),V}function E(C,_){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Bt&&C.minFilter!==Wt?Math.log2(Math.max(_.width,_.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?_.mipmaps.length:1}function w(C){let _=C.target;_.removeEventListener("dispose",w),T(_),_.isVideoTexture&&u.delete(_),_.isHTMLTexture&&f.delete(_)}function y(C){let _=C.target;_.removeEventListener("dispose",y),N(_)}function T(C){let _=n.get(C);if(_.__webglInit===void 0)return;let V=C.source,R=d.get(V);if(R){let D=R[_.__cacheKey];D.usedTimes--,D.usedTimes===0&&P(C),Object.keys(R).length===0&&d.delete(V)}n.remove(C)}function P(C){let _=n.get(C);i.deleteTexture(_.__webglTexture);let V=C.source,R=d.get(V);delete R[_.__cacheKey],a.memory.textures--}function N(C){let _=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let R=0;R<6;R++){if(Array.isArray(_.__webglFramebuffer[R]))for(let D=0;D<_.__webglFramebuffer[R].length;D++)i.deleteFramebuffer(_.__webglFramebuffer[R][D]);else i.deleteFramebuffer(_.__webglFramebuffer[R]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[R])}else{if(Array.isArray(_.__webglFramebuffer))for(let R=0;R<_.__webglFramebuffer.length;R++)i.deleteFramebuffer(_.__webglFramebuffer[R]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let R=0;R<_.__webglColorRenderbuffer.length;R++)_.__webglColorRenderbuffer[R]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[R]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let V=C.textures;for(let R=0,D=V.length;R<D;R++){let k=n.get(V[R]);k.__webglTexture&&(i.deleteTexture(k.__webglTexture),a.memory.textures--),n.remove(V[R])}n.remove(C)}let z=0;function K(){z=0}function $(){return z}function X(C){z=C}function ne(){let C=z;return C>=s.maxTextures&&ke("WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),z+=1,C}function te(C){let _=[];return _.push(C.wrapS),_.push(C.wrapT),_.push(C.wrapR||0),_.push(C.magFilter),_.push(C.minFilter),_.push(C.anisotropy),_.push(C.internalFormat),_.push(C.format),_.push(C.type),_.push(C.generateMipmaps),_.push(C.premultiplyAlpha),_.push(C.flipY),_.push(C.unpackAlignment),_.push(C.colorSpace),_.join()}function le(C,_){let V=n.get(C);if(C.isVideoTexture&&I(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&V.__version!==C.version){let R=C.image;if(R===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(R.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{Ie(V,C,_);return}}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+_)}function fe(C,_){let V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){Ie(V,C,_);return}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+_)}function _e(C,_){let V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){Ie(V,C,_);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+_)}function Me(C,_){let V=n.get(C);if(C.isCubeDepthTexture!==!0&&C.version>0&&V.__version!==C.version){U(V,C,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+_)}let xe={[mi]:i.REPEAT,[Hn]:i.CLAMP_TO_EDGE,[_r]:i.MIRRORED_REPEAT},st={[Bt]:i.NEAREST,[Kl]:i.NEAREST_MIPMAP_NEAREST,[Xs]:i.NEAREST_MIPMAP_LINEAR,[Wt]:i.LINEAR,[Or]:i.LINEAR_MIPMAP_NEAREST,[ii]:i.LINEAR_MIPMAP_LINEAR},ft={[Ip]:i.NEVER,[Up]:i.ALWAYS,[Pp]:i.LESS,[Nc]:i.LEQUAL,[Lp]:i.EQUAL,[Uc]:i.GEQUAL,[Dp]:i.GREATER,[Np]:i.NOTEQUAL};function Ye(C,_){if(_.type===zn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===Wt||_.magFilter===Or||_.magFilter===Xs||_.magFilter===ii||_.minFilter===Wt||_.minFilter===Or||_.minFilter===Xs||_.minFilter===ii)&&ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,xe[_.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,xe[_.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,xe[_.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,st[_.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,st[_.minFilter]),_.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,ft[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Bt||_.minFilter!==Xs&&_.minFilter!==ii||_.type===zn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function H(C,_){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,_.addEventListener("dispose",w));let R=_.source,D=d.get(R);D===void 0&&(D={},d.set(R,D));let k=te(_);if(k!==C.__cacheKey){D[k]===void 0&&(D[k]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),D[k].usedTimes++;let ee=D[C.__cacheKey];ee!==void 0&&(D[C.__cacheKey].usedTimes--,ee.usedTimes===0&&P(_)),C.__cacheKey=k,C.__webglTexture=D[k].texture}return V}function ie(C,_,V){return Math.floor(Math.floor(C/V)/_)}function J(C,_,V,R){let k=C.updateRanges;if(k.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,V,R,_.data);else{k.sort((Ee,pe)=>Ee.start-pe.start);let ee=0;for(let Ee=1;Ee<k.length;Ee++){let pe=k[ee],me=k[Ee],ze=pe.start+pe.count,He=ie(me.start,_.width,4),Ke=ie(pe.start,_.width,4);me.start<=ze+1&&He===Ke&&ie(me.start+me.count-1,_.width,4)===He?pe.count=Math.max(pe.count,me.start+me.count-pe.start):(++ee,k[ee]=me)}k.length=ee+1;let B=t.getParameter(i.UNPACK_ROW_LENGTH),W=t.getParameter(i.UNPACK_SKIP_PIXELS),he=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let Ee=0,pe=k.length;Ee<pe;Ee++){let me=k[Ee],ze=Math.floor(me.start/4),He=Math.ceil(me.count/4),Ke=ze%_.width,O=Math.floor(ze/_.width),ve=He,ae=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ke),t.pixelStorei(i.UNPACK_SKIP_ROWS,O),t.texSubImage2D(i.TEXTURE_2D,0,Ke,O,ve,ae,V,R,_.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,B),t.pixelStorei(i.UNPACK_SKIP_PIXELS,W),t.pixelStorei(i.UNPACK_SKIP_ROWS,he)}}function Ie(C,_,V){let R=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(R=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(R=i.TEXTURE_3D);let D=H(C,_),k=_.source;t.bindTexture(R,C.__webglTexture,i.TEXTURE0+V);let ee=n.get(k);if(k.version!==ee.__version||D===!0){if(t.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap!="undefined"&&_.image instanceof ImageBitmap)===!1){let ae=rt.getPrimaries(rt.workingColorSpace),Se=_.colorSpace===Hi?null:rt.getPrimaries(_.colorSpace),Le=_.colorSpace===Hi||ae===Se?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le)}t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let W=g(_.image,!1,s.maxTextureSize);W=be(_,W);let he=r.convert(_.format,_.colorSpace),Ee=r.convert(_.type),pe=b(_.internalFormat,he,Ee,_.normalized,_.colorSpace,_.isVideoTexture);Ye(R,_);let me,ze=_.mipmaps,He=_.isVideoTexture!==!0,Ke=ee.__version===void 0||D===!0,O=k.dataReady,ve=E(_,W);if(_.isDepthTexture)pe=v(_.format===cs,_.type),Ke&&(He?t.texStorage2D(i.TEXTURE_2D,1,pe,W.width,W.height):t.texImage2D(i.TEXTURE_2D,0,pe,W.width,W.height,0,he,Ee,null));else if(_.isDataTexture)if(ze.length>0){He&&Ke&&t.texStorage2D(i.TEXTURE_2D,ve,pe,ze[0].width,ze[0].height);for(let ae=0,Se=ze.length;ae<Se;ae++)me=ze[ae],He?O&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,me.width,me.height,he,Ee,me.data):t.texImage2D(i.TEXTURE_2D,ae,pe,me.width,me.height,0,he,Ee,me.data);_.generateMipmaps=!1}else He?(Ke&&t.texStorage2D(i.TEXTURE_2D,ve,pe,W.width,W.height),O&&J(_,W,he,Ee)):t.texImage2D(i.TEXTURE_2D,0,pe,W.width,W.height,0,he,Ee,W.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){He&&Ke&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ve,pe,ze[0].width,ze[0].height,W.depth);for(let ae=0,Se=ze.length;ae<Se;ae++)if(me=ze[ae],_.format!==Fn)if(he!==null)if(He){if(O)if(_.layerUpdates.size>0){let Le=Tu(me.width,me.height,_.format,_.type);for(let ue of _.layerUpdates){let Ge=me.data.subarray(ue*Le/me.data.BYTES_PER_ELEMENT,(ue+1)*Le/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,ue,me.width,me.height,1,he,Ge)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,me.width,me.height,W.depth,he,me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ae,pe,me.width,me.height,W.depth,0,me.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else He?O&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,me.width,me.height,W.depth,he,Ee,me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ae,pe,me.width,me.height,W.depth,0,he,Ee,me.data)}else{He&&Ke&&t.texStorage2D(i.TEXTURE_2D,ve,pe,ze[0].width,ze[0].height);for(let ae=0,Se=ze.length;ae<Se;ae++)me=ze[ae],_.format!==Fn?he!==null?He?O&&t.compressedTexSubImage2D(i.TEXTURE_2D,ae,0,0,me.width,me.height,he,me.data):t.compressedTexImage2D(i.TEXTURE_2D,ae,pe,me.width,me.height,0,me.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):He?O&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,me.width,me.height,he,Ee,me.data):t.texImage2D(i.TEXTURE_2D,ae,pe,me.width,me.height,0,he,Ee,me.data)}else if(_.isDataArrayTexture)if(He){if(Ke&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ve,pe,W.width,W.height,W.depth),O)if(_.layerUpdates.size>0){let ae=Tu(W.width,W.height,_.format,_.type);for(let Se of _.layerUpdates){let Le=W.data.subarray(Se*ae/W.data.BYTES_PER_ELEMENT,(Se+1)*ae/W.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Se,W.width,W.height,1,he,Ee,Le)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,W.width,W.height,W.depth,he,Ee,W.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,pe,W.width,W.height,W.depth,0,he,Ee,W.data);else if(_.isData3DTexture)He?(Ke&&t.texStorage3D(i.TEXTURE_3D,ve,pe,W.width,W.height,W.depth),O&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,W.width,W.height,W.depth,he,Ee,W.data)):t.texImage3D(i.TEXTURE_3D,0,pe,W.width,W.height,W.depth,0,he,Ee,W.data);else if(_.isFramebufferTexture){if(Ke)if(He)t.texStorage2D(i.TEXTURE_2D,ve,pe,W.width,W.height);else{let ae=W.width,Se=W.height;for(let Le=0;Le<ve;Le++)t.texImage2D(i.TEXTURE_2D,Le,pe,ae,Se,0,he,Ee,null),ae>>=1,Se>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in i){let ae=i.canvas;if(ae.hasAttribute("layoutsubtree")||ae.setAttribute("layoutsubtree","true"),W.parentNode!==ae){ae.appendChild(W),f.add(_),ae.onpaint=Se=>{let Le=Se.changedElements;for(let ue of f)Le.includes(ue.image)&&(ue.needsUpdate=!0)},ae.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,W);else{let Le=i.RGBA,ue=i.RGBA,Ge=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Le,ue,Ge,W)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ze.length>0){if(He&&Ke){let ae=de(ze[0]);t.texStorage2D(i.TEXTURE_2D,ve,pe,ae.width,ae.height)}for(let ae=0,Se=ze.length;ae<Se;ae++)me=ze[ae],He?O&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,he,Ee,me):t.texImage2D(i.TEXTURE_2D,ae,pe,he,Ee,me);_.generateMipmaps=!1}else if(He){if(Ke){let ae=de(W);t.texStorage2D(i.TEXTURE_2D,ve,pe,ae.width,ae.height)}O&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,he,Ee,W)}else t.texImage2D(i.TEXTURE_2D,0,pe,he,Ee,W);m(_)&&M(R),ee.__version=k.version,_.onUpdate&&_.onUpdate(_)}C.__version=_.version}function U(C,_,V){if(_.image.length!==6)return;let R=H(C,_),D=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+V);let k=n.get(D);if(D.version!==k.__version||R===!0){t.activeTexture(i.TEXTURE0+V);let ee=rt.getPrimaries(rt.workingColorSpace),B=_.colorSpace===Hi?null:rt.getPrimaries(_.colorSpace),W=_.colorSpace===Hi||ee===B?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,W);let he=_.isCompressedTexture||_.image[0].isCompressedTexture,Ee=_.image[0]&&_.image[0].isDataTexture,pe=[];for(let ue=0;ue<6;ue++)!he&&!Ee?pe[ue]=g(_.image[ue],!0,s.maxCubemapSize):pe[ue]=Ee?_.image[ue].image:_.image[ue],pe[ue]=be(_,pe[ue]);let me=pe[0],ze=r.convert(_.format,_.colorSpace),He=r.convert(_.type),Ke=b(_.internalFormat,ze,He,_.normalized,_.colorSpace),O=_.isVideoTexture!==!0,ve=k.__version===void 0||R===!0,ae=D.dataReady,Se=E(_,me);Ye(i.TEXTURE_CUBE_MAP,_);let Le;if(he){O&&ve&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Se,Ke,me.width,me.height);for(let ue=0;ue<6;ue++){Le=pe[ue].mipmaps;for(let Ge=0;Ge<Le.length;Ge++){let Fe=Le[Ge];_.format!==Fn?ze!==null?O?ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ge,0,0,Fe.width,Fe.height,ze,Fe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ge,Ke,Fe.width,Fe.height,0,Fe.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ge,0,0,Fe.width,Fe.height,ze,He,Fe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ge,Ke,Fe.width,Fe.height,0,ze,He,Fe.data)}}}else{if(Le=_.mipmaps,O&&ve){Le.length>0&&Se++;let ue=de(pe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Se,Ke,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(Ee){O?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,pe[ue].width,pe[ue].height,ze,He,pe[ue].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Ke,pe[ue].width,pe[ue].height,0,ze,He,pe[ue].data);for(let Ge=0;Ge<Le.length;Ge++){let kt=Le[Ge].image[ue].image;O?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ge+1,0,0,kt.width,kt.height,ze,He,kt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ge+1,Ke,kt.width,kt.height,0,ze,He,kt.data)}}else{O?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,ze,He,pe[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Ke,ze,He,pe[ue]);for(let Ge=0;Ge<Le.length;Ge++){let Fe=Le[Ge];O?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ge+1,0,0,ze,He,Fe.image[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ge+1,Ke,ze,He,Fe.image[ue])}}}m(_)&&M(i.TEXTURE_CUBE_MAP),k.__version=D.version,_.onUpdate&&_.onUpdate(_)}C.__version=_.version}function q(C,_,V,R,D,k){let ee=r.convert(V.format,V.colorSpace),B=r.convert(V.type),W=b(V.internalFormat,ee,B,V.normalized,V.colorSpace),he=n.get(_),Ee=n.get(V);if(Ee.__renderTarget=_,!he.__hasExternalTextures){let pe=Math.max(1,_.width>>k),me=Math.max(1,_.height>>k);D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?t.texImage3D(D,k,W,pe,me,_.depth,0,ee,B,null):t.texImage2D(D,k,W,pe,me,0,ee,B,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),re(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,R,D,Ee.__webglTexture,0,Pe(_)):(D===i.TEXTURE_2D||D>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&D<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,R,D,Ee.__webglTexture,k),t.bindFramebuffer(i.FRAMEBUFFER,null)}function se(C,_,V){if(i.bindRenderbuffer(i.RENDERBUFFER,C),_.depthBuffer){let R=_.depthTexture,D=R&&R.isDepthTexture?R.type:null,k=v(_.stencilBuffer,D),ee=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;re(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pe(_),k,_.width,_.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe(_),k,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,k,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,C)}else{let R=_.textures;for(let D=0;D<R.length;D++){let k=R[D],ee=r.convert(k.format,k.colorSpace),B=r.convert(k.type),W=b(k.internalFormat,ee,B,k.normalized,k.colorSpace);re(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pe(_),W,_.width,_.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe(_),W,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,W,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ce(C,_,V){let R=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let D=n.get(_.depthTexture);if(D.__renderTarget=_,(!D.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),R){if(D.__webglInit===void 0&&(D.__webglInit=!0,_.depthTexture.addEventListener("dispose",w)),D.__webglTexture===void 0){D.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture),Ye(i.TEXTURE_CUBE_MAP,_.depthTexture);let he=r.convert(_.depthTexture.format),Ee=r.convert(_.depthTexture.type),pe;_.depthTexture.format===gi?pe=i.DEPTH_COMPONENT24:_.depthTexture.format===cs&&(pe=i.DEPTH24_STENCIL8);for(let me=0;me<6;me++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,pe,_.width,_.height,0,he,Ee,null)}}else le(_.depthTexture,0);let k=D.__webglTexture,ee=Pe(_),B=R?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,W=_.depthTexture.format===cs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===gi)re(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,W,B,k,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,W,B,k,0);else if(_.depthTexture.format===cs)re(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,W,B,k,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,W,B,k,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function j(C){let _=n.get(C),V=C.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==C.depthTexture){let R=C.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),R){let D=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,R.removeEventListener("dispose",D)};R.addEventListener("dispose",D),_.__depthDisposeCallback=D}_.__boundDepthTexture=R}if(C.depthTexture&&!_.__autoAllocateDepthBuffer)if(V)for(let R=0;R<6;R++)ce(_.__webglFramebuffer[R],C,R);else{let R=C.texture.mipmaps;R&&R.length>0?ce(_.__webglFramebuffer[0],C,0):ce(_.__webglFramebuffer,C,0)}else if(V){_.__webglDepthbuffer=[];for(let R=0;R<6;R++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[R]),_.__webglDepthbuffer[R]===void 0)_.__webglDepthbuffer[R]=i.createRenderbuffer(),se(_.__webglDepthbuffer[R],C,!1);else{let D=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,k=_.__webglDepthbuffer[R];i.bindRenderbuffer(i.RENDERBUFFER,k),i.framebufferRenderbuffer(i.FRAMEBUFFER,D,i.RENDERBUFFER,k)}}else{let R=C.texture.mipmaps;if(R&&R.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),se(_.__webglDepthbuffer,C,!1);else{let D=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,k=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,k),i.framebufferRenderbuffer(i.FRAMEBUFFER,D,i.RENDERBUFFER,k)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ye(C,_,V){let R=n.get(C);_!==void 0&&q(R.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&j(C)}function We(C){let _=C.texture,V=n.get(C),R=n.get(_);C.addEventListener("dispose",y);let D=C.textures,k=C.isWebGLCubeRenderTarget===!0,ee=D.length>1;if(ee||(R.__webglTexture===void 0&&(R.__webglTexture=i.createTexture()),R.__version=_.version,a.memory.textures++),k){V.__webglFramebuffer=[];for(let B=0;B<6;B++)if(_.mipmaps&&_.mipmaps.length>0){V.__webglFramebuffer[B]=[];for(let W=0;W<_.mipmaps.length;W++)V.__webglFramebuffer[B][W]=i.createFramebuffer()}else V.__webglFramebuffer[B]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){V.__webglFramebuffer=[];for(let B=0;B<_.mipmaps.length;B++)V.__webglFramebuffer[B]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(ee)for(let B=0,W=D.length;B<W;B++){let he=n.get(D[B]);he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&re(C)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let B=0;B<D.length;B++){let W=D[B];V.__webglColorRenderbuffer[B]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[B]);let he=r.convert(W.format,W.colorSpace),Ee=r.convert(W.type),pe=b(W.internalFormat,he,Ee,W.normalized,W.colorSpace,C.isXRRenderTarget===!0),me=Pe(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,me,pe,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+B,i.RENDERBUFFER,V.__webglColorRenderbuffer[B])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),se(V.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(k){t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture),Ye(i.TEXTURE_CUBE_MAP,_);for(let B=0;B<6;B++)if(_.mipmaps&&_.mipmaps.length>0)for(let W=0;W<_.mipmaps.length;W++)q(V.__webglFramebuffer[B][W],C,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+B,W);else q(V.__webglFramebuffer[B],C,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+B,0);m(_)&&M(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ee){for(let B=0,W=D.length;B<W;B++){let he=D[B],Ee=n.get(he),pe=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(pe=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,Ee.__webglTexture),Ye(pe,he),q(V.__webglFramebuffer,C,he,i.COLOR_ATTACHMENT0+B,pe,0),m(he)&&M(pe)}t.unbindTexture()}else{let B=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(B=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(B,R.__webglTexture),Ye(B,_),_.mipmaps&&_.mipmaps.length>0)for(let W=0;W<_.mipmaps.length;W++)q(V.__webglFramebuffer[W],C,_,i.COLOR_ATTACHMENT0,B,W);else q(V.__webglFramebuffer,C,_,i.COLOR_ATTACHMENT0,B,0);m(_)&&M(B),t.unbindTexture()}C.depthBuffer&&j(C)}function ht(C){let _=C.textures;for(let V=0,R=_.length;V<R;V++){let D=_[V];if(m(D)){let k=S(C),ee=n.get(D).__webglTexture;t.bindTexture(k,ee),M(k),t.unbindTexture()}}}let Oe=[],St=[];function mt(C){if(C.samples>0){if(re(C)===!1){let _=C.textures,V=C.width,R=C.height,D=i.COLOR_BUFFER_BIT,k=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=n.get(C),B=_.length>1;if(B)for(let he=0;he<_.length;he++)t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ee.__webglMultisampledFramebuffer);let W=C.texture.mipmaps;W&&W.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ee.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ee.__webglFramebuffer);for(let he=0;he<_.length;he++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(D|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(D|=i.STENCIL_BUFFER_BIT)),B){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ee.__webglColorRenderbuffer[he]);let Ee=n.get(_[he]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ee,0)}i.blitFramebuffer(0,0,V,R,0,0,V,R,D,i.NEAREST),l===!0&&(Oe.length=0,St.length=0,Oe.push(i.COLOR_ATTACHMENT0+he),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Oe.push(k),St.push(k),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,St)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Oe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),B)for(let he=0;he<_.length;he++){t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,ee.__webglColorRenderbuffer[he]);let Ee=n.get(_[he]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,Ee,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ee.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let _=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function Pe(C){return Math.min(s.maxSamples,C.samples)}function re(C){let _=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function I(C){let _=a.render.frame;u.get(C)!==_&&(u.set(C,_),C.update())}function be(C,_){let V=C.colorSpace,R=C.format,D=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==En&&V!==Hi&&(rt.getTransfer(V)===vt?(R!==Fn||D!==Cn)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ze("WebGLTextures: Unsupported texture color space:",V)),_}function de(C){return typeof HTMLImageElement!="undefined"&&C instanceof HTMLImageElement?(h.width=C.naturalWidth||C.width,h.height=C.naturalHeight||C.height):typeof VideoFrame!="undefined"&&C instanceof VideoFrame?(h.width=C.displayWidth,h.height=C.displayHeight):(h.width=C.width,h.height=C.height),h}this.allocateTextureUnit=ne,this.resetTextureUnits=K,this.getTextureUnits=$,this.setTextureUnits=X,this.setTexture2D=le,this.setTexture2DArray=fe,this.setTexture3D=_e,this.setTextureCube=Me,this.rebindTextures=ye,this.setupRenderTarget=We,this.updateRenderTargetMipmap=ht,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=j,this.setupFrameBufferTexture=q,this.useMultisampledRTT=re,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function UM(i,e){function t(n,s=Hi){let r,a=rt.getTransfer(s);if(n===Cn)return i.UNSIGNED_BYTE;if(n===$l)return i.UNSIGNED_SHORT_4_4_4_4;if(n===jl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===pu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===mu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===fu)return i.BYTE;if(n===du)return i.SHORT;if(n===Br)return i.UNSIGNED_SHORT;if(n===Jl)return i.INT;if(n===si)return i.UNSIGNED_INT;if(n===zn)return i.FLOAT;if(n===xn)return i.HALF_FLOAT;if(n===gu)return i.ALPHA;if(n===xu)return i.RGB;if(n===Fn)return i.RGBA;if(n===gi)return i.DEPTH_COMPONENT;if(n===cs)return i.DEPTH_STENCIL;if(n===Ql)return i.RED;if(n===ec)return i.RED_INTEGER;if(n===hs)return i.RG;if(n===tc)return i.RG_INTEGER;if(n===nc)return i.RGBA_INTEGER;if(n===oo||n===lo||n===co||n===ho)if(a===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===oo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===oo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ic||n===sc||n===rc||n===ac)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ic)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===rc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ac)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===oc||n===lc||n===cc||n===hc||n===uc||n===uo||n===fc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===oc||n===lc)return a===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===cc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===hc)return r.COMPRESSED_R11_EAC;if(n===uc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===uo)return r.COMPRESSED_RG11_EAC;if(n===fc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===dc||n===pc||n===mc||n===gc||n===xc||n===yc||n===vc||n===_c||n===Mc||n===bc||n===Ec||n===Sc||n===Tc||n===wc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===dc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===pc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===mc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===gc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_c)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Mc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===bc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ec)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Tc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ac||n===Rc||n===Cc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ac)return a===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Rc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Cc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ic||n===Pc||n===fo||n===Lc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ic)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Pc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Lc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===kr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var zM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,FM=`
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

}`,Wu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ba(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Tt({vertexShader:zM,fragmentShader:FM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new F(new Ui(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xu=class extends ti{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,h=null,u=null,f=null,c=null,d=null,p=null,x=typeof XRWebGLBinding!="undefined",g=new Wu,m={},M=t.getContextAttributes(),S=null,b=null,v=[],E=[],w=new ge,y=null,T=new $t;T.viewport=new Mt;let P=new $t;P.viewport=new Mt;let N=[T,P],z=new Gl,K=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let ie=v[H];return ie===void 0&&(ie=new Tr,v[H]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(H){let ie=v[H];return ie===void 0&&(ie=new Tr,v[H]=ie),ie.getGripSpace()},this.getHand=function(H){let ie=v[H];return ie===void 0&&(ie=new Tr,v[H]=ie),ie.getHandSpace()};function X(H){let ie=E.indexOf(H.inputSource);if(ie===-1)return;let J=v[ie];J!==void 0&&(J.update(H.inputSource,H.frame,h||a),J.dispatchEvent({type:H.type,data:H.inputSource}))}function ne(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",ne),s.removeEventListener("inputsourceschange",te);for(let H=0;H<v.length;H++){let ie=E[H];ie!==null&&(E[H]=null,v[H].disconnect(ie))}K=null,$=null,g.reset();for(let H in m)delete m[H];e.setRenderTarget(S),d=null,c=null,f=null,s=null,b=null,Ye.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,n.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(H){h=H},this.getBaseLayer=function(){return c!==null?c:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",ne),s.addEventListener("inputsourceschange",te),M.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(w),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,Ie=null,U=null;M.depth&&(U=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=M.stencil?cs:gi,Ie=M.stencil?kr:si);let q={colorFormat:t.RGBA8,depthFormat:U,scaleFactor:r};f=this.getBinding(),c=f.createProjectionLayer(q),s.updateRenderState({layers:[c]}),e.setPixelRatio(1),e.setSize(c.textureWidth,c.textureHeight,!1),b=new tn(c.textureWidth,c.textureHeight,{format:Fn,type:Cn,depthTexture:new Di(c.textureWidth,c.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1})}else{let J={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,J),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new tn(d.framebufferWidth,d.framebufferHeight,{format:Fn,type:Cn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),Ye.setContext(s),Ye.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function te(H){for(let ie=0;ie<H.removed.length;ie++){let J=H.removed[ie],Ie=E.indexOf(J);Ie>=0&&(E[Ie]=null,v[Ie].disconnect(J))}for(let ie=0;ie<H.added.length;ie++){let J=H.added[ie],Ie=E.indexOf(J);if(Ie===-1){for(let q=0;q<v.length;q++)if(q>=E.length){E.push(J),Ie=q;break}else if(E[q]===null){E[q]=J,Ie=q;break}if(Ie===-1)break}let U=v[Ie];U&&U.connect(J)}}let le=new L,fe=new L;function _e(H,ie,J){le.setFromMatrixPosition(ie.matrixWorld),fe.setFromMatrixPosition(J.matrixWorld);let Ie=le.distanceTo(fe),U=ie.projectionMatrix.elements,q=J.projectionMatrix.elements,se=U[14]/(U[10]-1),ce=U[14]/(U[10]+1),j=(U[9]+1)/U[5],ye=(U[9]-1)/U[5],We=(U[8]-1)/U[0],ht=(q[8]+1)/q[0],Oe=se*We,St=se*ht,mt=Ie/(-We+ht),Pe=mt*-We;if(ie.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(Pe),H.translateZ(mt),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),U[10]===-1)H.projectionMatrix.copy(ie.projectionMatrix),H.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{let re=se+mt,I=ce+mt,be=Oe-Pe,de=St+(Ie-Pe),C=j*ce/I*re,_=ye*ce/I*re;H.projectionMatrix.makePerspective(be,de,C,_,re,I),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function Me(H,ie){ie===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(ie.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let ie=H.near,J=H.far;g.texture!==null&&(g.depthNear>0&&(ie=g.depthNear),g.depthFar>0&&(J=g.depthFar)),z.near=P.near=T.near=ie,z.far=P.far=T.far=J,(K!==z.near||$!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),K=z.near,$=z.far),z.layers.mask=H.layers.mask|6,T.layers.mask=z.layers.mask&-5,P.layers.mask=z.layers.mask&-3;let Ie=H.parent,U=z.cameras;Me(z,Ie);for(let q=0;q<U.length;q++)Me(U[q],Ie);U.length===2?_e(z,T,P):z.projectionMatrix.copy(T.projectionMatrix),xe(H,z,Ie)};function xe(H,ie,J){J===null?H.matrix.copy(ie.matrixWorld):(H.matrix.copy(J.matrixWorld),H.matrix.invert(),H.matrix.multiply(ie.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(ie.projectionMatrix),H.projectionMatrixInverse.copy(ie.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Ps*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(c===null&&d===null))return l},this.setFoveation=function(H){l=H,c!==null&&(c.fixedFoveation=H),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=H)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(z)},this.getCameraTexture=function(H){return m[H]};let st=null;function ft(H,ie){if(u=ie.getViewerPose(h||a),p=ie,u!==null){let J=u.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let Ie=!1;J.length!==z.cameras.length&&(z.cameras.length=0,Ie=!0);for(let ce=0;ce<J.length;ce++){let j=J[ce],ye=null;if(d!==null)ye=d.getViewport(j);else{let ht=f.getViewSubImage(c,j);ye=ht.viewport,ce===0&&(e.setRenderTargetTextures(b,ht.colorTexture,ht.depthStencilTexture),e.setRenderTarget(b))}let We=N[ce];We===void 0&&(We=new $t,We.layers.enable(ce),We.viewport=new Mt,N[ce]=We),We.matrix.fromArray(j.transform.matrix),We.matrix.decompose(We.position,We.quaternion,We.scale),We.projectionMatrix.fromArray(j.projectionMatrix),We.projectionMatrixInverse.copy(We.projectionMatrix).invert(),We.viewport.set(ye.x,ye.y,ye.width,ye.height),ce===0&&(z.matrix.copy(We.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Ie===!0&&z.cameras.push(We)}let U=s.enabledFeatures;if(U&&U.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let ce=f.getDepthInformation(J[0]);ce&&ce.isValid&&ce.texture&&g.init(ce,s.renderState)}if(U&&U.includes("camera-access")&&x){e.state.unbindTexture(),f=n.getBinding();for(let ce=0;ce<J.length;ce++){let j=J[ce].camera;if(j){let ye=m[j];ye||(ye=new Ba,m[j]=ye);let We=f.getCameraImage(j);ye.sourceTexture=We}}}}for(let J=0;J<v.length;J++){let Ie=E[J],U=v[J];Ie!==null&&U!==void 0&&U.update(Ie,ie,h||a)}st&&st(H,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),p=null}let Ye=new um;Ye.setAnimationLoop(ft),this.setAnimationLoop=function(H){st=H},this.dispose=function(){}}},OM=new Qe,xm=new je;xm.set(-1,0,0,0,1,0,0,0,1);function BM(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,bu(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,M,S,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),c(g,m),m.isMeshPhysicalMaterial&&d(g,m,b)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,M,S):m.isSpriteMaterial?h(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===nn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===nn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let M=e.get(m),S=M.envMap,b=M.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(OM.makeRotationFromEuler(b)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(xm),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,M,S){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=S*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function c(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,M){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===nn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let M=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function kM(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,v){let E=v.program;n.uniformBlockBinding(b,E)}function h(b,v){let E=s[b.id];E===void 0&&(g(b),E=u(b),s[b.id]=E,b.addEventListener("dispose",M));let w=v.program;n.updateUBOMapping(b,w);let y=e.render.frame;r[b.id]!==y&&(c(b),r[b.id]=y)}function u(b){let v=f();b.__bindingPointIndex=v;let E=i.createBuffer(),w=b.__size,y=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,w,y),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,E),E}function f(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return Ze("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function c(b){let v=s[b.id],E=b.uniforms,w=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let y=0,T=E.length;y<T;y++){let P=E[y];if(Array.isArray(P))for(let N=0,z=P.length;N<z;N++)d(P[N],y,N,w);else d(P,y,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(b,v,E,w){if(x(b,v,E,w)===!0){let y=b.__offset,T=b.value;if(Array.isArray(T)){let P=0;for(let N=0;N<T.length;N++){let z=T[N],K=m(z);p(z,b.__data,P),typeof z!="number"&&typeof z!="boolean"&&!z.isMatrix3&&!ArrayBuffer.isView(z)&&(P+=K.storage/Float32Array.BYTES_PER_ELEMENT)}}else p(T,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,b.__data)}}function p(b,v,E){typeof b=="number"||typeof b=="boolean"?v[0]=b:b.isMatrix3?(v[0]=b.elements[0],v[1]=b.elements[1],v[2]=b.elements[2],v[3]=0,v[4]=b.elements[3],v[5]=b.elements[4],v[6]=b.elements[5],v[7]=0,v[8]=b.elements[6],v[9]=b.elements[7],v[10]=b.elements[8],v[11]=0):ArrayBuffer.isView(b)?v.set(new b.constructor(b.buffer,b.byteOffset,v.length)):b.toArray(v,E)}function x(b,v,E,w){let y=b.value,T=v+"_"+E;if(w[T]===void 0)return typeof y=="number"||typeof y=="boolean"?w[T]=y:ArrayBuffer.isView(y)?w[T]=y.slice():w[T]=y.clone(),!0;{let P=w[T];if(typeof y=="number"||typeof y=="boolean"){if(P!==y)return w[T]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(P.equals(y)===!1)return P.copy(y),!0}}return!1}function g(b){let v=b.uniforms,E=0,w=16;for(let T=0,P=v.length;T<P;T++){let N=Array.isArray(v[T])?v[T]:[v[T]];for(let z=0,K=N.length;z<K;z++){let $=N[z],X=Array.isArray($.value)?$.value:[$.value];for(let ne=0,te=X.length;ne<te;ne++){let le=X[ne],fe=m(le),_e=E%w,Me=_e%fe.boundary,xe=_e+Me;E+=Me,xe!==0&&w-xe<fe.storage&&(E+=w-xe),$.__data=new Float32Array(fe.storage/Float32Array.BYTES_PER_ELEMENT),$.__offset=E,E+=fe.storage}}}let y=E%w;return y>0&&(E+=w-y),b.__size=E,b.__cache={},this}function m(b){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=48,v.storage=48):b.isMatrix4?(v.boundary=64,v.storage=64):b.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(v.boundary=16,v.storage=b.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",b),v}function M(b){let v=b.target;v.removeEventListener("dispose",M);let E=a.indexOf(v.__bindingPointIndex);a.splice(E,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function S(){for(let b in s)i.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:l,update:h,dispose:S}}var HM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Mi=null;function GM(){return Mi===null&&(Mi=new ts(HM,16,16,hs,xn),Mi.name="DFG_LUT",Mi.minFilter=Wt,Mi.magFilter=Wt,Mi.wrapS=Hn,Mi.wrapT=Hn,Mi.generateMipmaps=!1,Mi.needsUpdate=!0),Mi}var Bc=class{constructor(e={}){let{canvas:t=zp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:c=!1,outputBufferType:d=Cn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=d,g=new Set([nc,tc,ec]),m=new Set([Cn,si,Br,kr,$l,jl]),M=new Uint32Array(4),S=new Int32Array(4),b=new L,v=null,E=null,w=[],y=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,N=!1,z=null,K=null,$=null,X=null;this._outputColorSpace=Ft;let ne=0,te=0,le=null,fe=-1,_e=null,Me=new Mt,xe=new Mt,st=null,ft=new Ce(0),Ye=0,H=t.width,ie=t.height,J=1,Ie=null,U=null,q=new Mt(0,0,H,ie),se=new Mt(0,0,H,ie),ce=!1,j=new Rr,ye=!1,We=!1,ht=new Qe,Oe=new L,St=new Mt,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pe=!1;function re(){return le===null?J:1}let I=n;function be(A,G){return t.getContext(A,G)}try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"185"}`),t.addEventListener("webglcontextlost",kt,!1),t.addEventListener("webglcontextrestored",Dt,!1),t.addEventListener("webglcontextcreationerror",ci,!1),I===null){let G="webgl2";if(I=be(G,A),I===null)throw be(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(A){throw Ze("WebGLRenderer: "+A.message),A}let de,C,_,V,R,D,k,ee,B,W,he,Ee,pe,me,ze,He,Ke,O,ve,ae,Se,Le,ue;function Ge(){de=new Kv(I),de.init(),Se=new UM(I,de),C=new Hv(I,de,e,Se),_=new DM(I,de),C.reversedDepthBuffer&&c&&_.buffers.depth.setReversed(!0),K=I.createFramebuffer(),$=I.createFramebuffer(),X=I.createFramebuffer(),V=new jv(I),R=new vM,D=new NM(I,de,_,R,C,Se,V),k=new Zv(P),ee=new nx(I),Le=new Bv(I,ee),B=new Jv(I,ee,V,Le),W=new e_(I,B,ee,Le,V),O=new Qv(I,C,D),ze=new Gv(R),he=new yM(P,k,de,C,Le,ze),Ee=new BM(P,R),pe=new MM,me=new AM(de),Ke=new Ov(P,k,_,W,p,l),He=new LM(P,W,C),ue=new kM(I,V,C,_),ve=new kv(I,de,V),ae=new $v(I,de,V),V.programs=he.programs,P.capabilities=C,P.extensions=de,P.properties=R,P.renderLists=pe,P.shadowMap=He,P.state=_,P.info=V}Ge(),x!==Cn&&(T=new n_(x,t.width,t.height,o,s,r));let Fe=new Xu(P,I);this.xr=Fe,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let A=de.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=de.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(A){A!==void 0&&(J=A,this.setSize(H,ie,!1))},this.getSize=function(A){return A.set(H,ie)},this.setSize=function(A,G,Q=!0){if(Fe.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}H=A,ie=G,t.width=Math.floor(A*J),t.height=Math.floor(G*J),Q===!0&&(t.style.width=A+"px",t.style.height=G+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,A,G)},this.getDrawingBufferSize=function(A){return A.set(H*J,ie*J).floor()},this.setDrawingBufferSize=function(A,G,Q){H=A,ie=G,J=Q,t.width=Math.floor(A*Q),t.height=Math.floor(G*Q),this.setViewport(0,0,A,G)},this.setEffects=function(A){if(x===Cn){Ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let G=0;G<A.length;G++)if(A[G].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Me)},this.getViewport=function(A){return A.copy(q)},this.setViewport=function(A,G,Q,Y){A.isVector4?q.set(A.x,A.y,A.z,A.w):q.set(A,G,Q,Y),_.viewport(Me.copy(q).multiplyScalar(J).round())},this.getScissor=function(A){return A.copy(se)},this.setScissor=function(A,G,Q,Y){A.isVector4?se.set(A.x,A.y,A.z,A.w):se.set(A,G,Q,Y),_.scissor(xe.copy(se).multiplyScalar(J).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(A){_.setScissorTest(ce=A)},this.setOpaqueSort=function(A){Ie=A},this.setTransparentSort=function(A){U=A},this.getClearColor=function(A){return A.copy(Ke.getClearColor())},this.setClearColor=function(){Ke.setClearColor(...arguments)},this.getClearAlpha=function(){return Ke.getClearAlpha()},this.setClearAlpha=function(){Ke.setClearAlpha(...arguments)},this.clear=function(A=!0,G=!0,Q=!0){let Y=0;if(A){let Z=!1;if(le!==null){let Re=le.texture.format;Z=g.has(Re)}if(Z){let Re=le.texture.type,Ue=m.has(Re),Ae=Ke.getClearColor(),Be=Ke.getClearAlpha(),Ve=Ae.r,tt=Ae.g,lt=Ae.b;Ue?(M[0]=Ve,M[1]=tt,M[2]=lt,M[3]=Be,I.clearBufferuiv(I.COLOR,0,M)):(S[0]=Ve,S[1]=tt,S[2]=lt,S[3]=Be,I.clearBufferiv(I.COLOR,0,S))}else Y|=I.COLOR_BUFFER_BIT}G&&(Y|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(Y|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&I.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),z=A},this.dispose=function(){t.removeEventListener("webglcontextlost",kt,!1),t.removeEventListener("webglcontextrestored",Dt,!1),t.removeEventListener("webglcontextcreationerror",ci,!1),Ke.dispose(),pe.dispose(),me.dispose(),R.dispose(),k.dispose(),W.dispose(),Le.dispose(),ue.dispose(),he.dispose(),Fe.dispose(),Fe.removeEventListener("sessionstart",rd),Fe.removeEventListener("sessionend",ad),ys.stop()};function kt(A){A.preventDefault(),Aa("WebGLRenderer: Context Lost."),N=!0}function Dt(){Aa("WebGLRenderer: Context Restored."),N=!1;let A=V.autoReset,G=He.enabled,Q=He.autoUpdate,Y=He.needsUpdate,Z=He.type;Ge(),V.autoReset=A,He.enabled=G,He.autoUpdate=Q,He.needsUpdate=Y,He.type=Z}function ci(A){Ze("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function hi(A){let G=A.target;G.removeEventListener("dispose",hi),F0(G)}function F0(A){O0(A),R.remove(A)}function O0(A){let G=R.get(A).programs;G!==void 0&&(G.forEach(function(Q){he.releaseProgram(Q)}),A.isShaderMaterial&&he.releaseShaderCache(A))}this.renderBufferDirect=function(A,G,Q,Y,Z,Re){G===null&&(G=mt);let Ue=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Ae=H0(A,G,Q,Y,Z);_.setMaterial(Y,Ue);let Be=Q.index,Ve=1;if(Y.wireframe===!0){if(Be=B.getWireframeAttribute(Q),Be===void 0)return;Ve=2}let tt=Q.drawRange,lt=Q.attributes.position,Xe=tt.start*Ve,Ct=(tt.start+tt.count)*Ve;Re!==null&&(Xe=Math.max(Xe,Re.start*Ve),Ct=Math.min(Ct,(Re.start+Re.count)*Ve)),Be!==null?(Xe=Math.max(Xe,0),Ct=Math.min(Ct,Be.count)):lt!=null&&(Xe=Math.max(Xe,0),Ct=Math.min(Ct,lt.count));let Gt=Ct-Xe;if(Gt<0||Gt===1/0)return;Le.setup(Z,Y,Ae,Q,Be);let Ht,Pt=ve;if(Be!==null&&(Ht=ee.get(Be),Pt=ae,Pt.setIndex(Ht)),Z.isMesh)Y.wireframe===!0?(_.setLineWidth(Y.wireframeLinewidth*re()),Pt.setMode(I.LINES)):Pt.setMode(I.TRIANGLES);else if(Z.isLine){let dn=Y.linewidth;dn===void 0&&(dn=1),_.setLineWidth(dn*re()),Z.isLineSegments?Pt.setMode(I.LINES):Z.isLineLoop?Pt.setMode(I.LINE_LOOP):Pt.setMode(I.LINE_STRIP)}else Z.isPoints?Pt.setMode(I.POINTS):Z.isSprite&&Pt.setMode(I.TRIANGLES);if(Z.isBatchedMesh)if(de.get("WEBGL_multi_draw"))Pt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let dn=Z._multiDrawStarts,Ne=Z._multiDrawCounts,Ln=Z._multiDrawCount,xt=Be?ee.get(Be).bytesPerElement:1,Bn=R.get(Y).currentProgram.getUniforms();for(let ui=0;ui<Ln;ui++)Bn.setValue(I,"_gl_DrawID",ui),Pt.render(dn[ui]/xt,Ne[ui])}else if(Z.isInstancedMesh)Pt.renderInstances(Xe,Gt,Z.count);else if(Q.isInstancedBufferGeometry){let dn=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ne=Math.min(Q.instanceCount,dn);Pt.renderInstances(Xe,Gt,Ne)}else Pt.render(Xe,Gt)};function sd(A,G,Q){A.transparent===!0&&A.side===Et&&A.forceSinglePass===!1?(A.side=nn,A.needsUpdate=!0,Do(A,G,Q),A.side=ei,A.needsUpdate=!0,Do(A,G,Q),A.side=Et):Do(A,G,Q)}this.compile=function(A,G,Q=null){Q===null&&(Q=A),E=me.get(Q),E.init(G),y.push(E),Q.traverseVisible(function(Z){Z.isLight&&Z.layers.test(G.layers)&&(E.pushLight(Z),Z.castShadow&&E.pushShadow(Z))}),A!==Q&&A.traverseVisible(function(Z){Z.isLight&&Z.layers.test(G.layers)&&(E.pushLight(Z),Z.castShadow&&E.pushShadow(Z))}),E.setupLights();let Y=new Set;return A.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Re=Z.material;if(Re)if(Array.isArray(Re))for(let Ue=0;Ue<Re.length;Ue++){let Ae=Re[Ue];sd(Ae,Q,Z),Y.add(Ae)}else sd(Re,Q,Z),Y.add(Re)}),E=y.pop(),Y},this.compileAsync=function(A,G,Q=null){let Y=this.compile(A,G,Q);return new Promise(Z=>{function Re(){if(Y.forEach(function(Ue){R.get(Ue).currentProgram.isReady()&&Y.delete(Ue)}),Y.size===0){Z(A);return}setTimeout(Re,10)}de.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let _h=null;function B0(A){_h&&_h(A)}function rd(){ys.stop()}function ad(){ys.start()}let ys=new um;ys.setAnimationLoop(B0),typeof self!="undefined"&&ys.setContext(self),this.setAnimationLoop=function(A){_h=A,Fe.setAnimationLoop(A),A===null?ys.stop():ys.start()},Fe.addEventListener("sessionstart",rd),Fe.addEventListener("sessionend",ad),this.render=function(A,G){if(G!==void 0&&G.isCamera!==!0){Ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;z!==null&&z.renderStart(A,G);let Q=Fe.enabled===!0&&Fe.isPresenting===!0,Y=T!==null&&(le===null||Q)&&T.begin(P,le);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Fe.enabled===!0&&Fe.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(Fe.cameraAutoUpdate===!0&&Fe.updateCamera(G),G=Fe.getCamera()),A.isScene===!0&&A.onBeforeRender(P,A,G,le),E=me.get(A,y.length),E.init(G),E.state.textureUnits=D.getTextureUnits(),y.push(E),ht.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),j.setFromProjectionMatrix(ht,jn,G.reversedDepth),We=this.localClippingEnabled,ye=ze.init(this.clippingPlanes,We),v=pe.get(A,w.length),v.init(),w.push(v),Fe.enabled===!0&&Fe.isPresenting===!0){let Ue=P.xr.getDepthSensingMesh();Ue!==null&&Mh(Ue,G,-1/0,P.sortObjects)}Mh(A,G,0,P.sortObjects),v.finish(),P.sortObjects===!0&&v.sort(Ie,U,G.reversedDepth),Pe=Fe.enabled===!1||Fe.isPresenting===!1||Fe.hasDepthSensing()===!1,Pe&&Ke.addToRenderList(v,A),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ye===!0&&ze.beginShadows();let Z=E.state.shadowsArray;if(He.render(Z,A,G),ye===!0&&ze.endShadows(),(Y&&T.hasRenderPass())===!1){let Ue=v.opaque,Ae=v.transmissive;if(E.setupLights(),G.isArrayCamera){let Be=G.cameras;if(Ae.length>0)for(let Ve=0,tt=Be.length;Ve<tt;Ve++){let lt=Be[Ve];ld(Ue,Ae,A,lt)}Pe&&Ke.render(A);for(let Ve=0,tt=Be.length;Ve<tt;Ve++){let lt=Be[Ve];od(v,A,lt,lt.viewport)}}else Ae.length>0&&ld(Ue,Ae,A,G),Pe&&Ke.render(A),od(v,A,G)}le!==null&&te===0&&(D.updateMultisampleRenderTarget(le),D.updateRenderTargetMipmap(le)),Y&&T.end(P),A.isScene===!0&&A.onAfterRender(P,A,G),Le.resetDefaultState(),fe=-1,_e=null,y.pop(),y.length>0?(E=y[y.length-1],D.setTextureUnits(E.state.textureUnits),ye===!0&&ze.setGlobalState(P.clippingPlanes,E.state.camera)):E=null,w.pop(),w.length>0?v=w[w.length-1]:v=null,z!==null&&z.renderEnd()};function Mh(A,G,Q,Y){if(A.visible===!1)return;if(A.layers.test(G.layers)){if(A.isGroup)Q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(G);else if(A.isLightProbeGrid)E.pushLightProbeGrid(A);else if(A.isLight)E.pushLight(A),A.castShadow&&E.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||j.intersectsSprite(A)){Y&&St.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ht);let Ue=W.update(A),Ae=A.material;Ae.visible&&v.push(A,Ue,Ae,Q,St.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||j.intersectsObject(A))){let Ue=W.update(A),Ae=A.material;if(Y&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),St.copy(A.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),St.copy(Ue.boundingSphere.center)),St.applyMatrix4(A.matrixWorld).applyMatrix4(ht)),Array.isArray(Ae)){let Be=Ue.groups;for(let Ve=0,tt=Be.length;Ve<tt;Ve++){let lt=Be[Ve],Xe=Ae[lt.materialIndex];Xe&&Xe.visible&&v.push(A,Ue,Xe,Q,St.z,lt)}}else Ae.visible&&v.push(A,Ue,Ae,Q,St.z,null)}}let Re=A.children;for(let Ue=0,Ae=Re.length;Ue<Ae;Ue++)Mh(Re[Ue],G,Q,Y)}function od(A,G,Q,Y){let{opaque:Z,transmissive:Re,transparent:Ue}=A;E.setupLightsView(Q),ye===!0&&ze.setGlobalState(P.clippingPlanes,Q),Y&&_.viewport(Me.copy(Y)),Z.length>0&&Lo(Z,G,Q),Re.length>0&&Lo(Re,G,Q),Ue.length>0&&Lo(Ue,G,Q),_.buffers.depth.setTest(!0),_.buffers.depth.setMask(!0),_.buffers.color.setMask(!0),_.setPolygonOffset(!1)}function ld(A,G,Q,Y){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[Y.id]===void 0){let Xe=de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[Y.id]=new tn(1,1,{generateMipmaps:!0,type:Xe?xn:Cn,minFilter:ii,samples:Math.max(4,C.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:rt.workingColorSpace})}let Re=E.state.transmissionRenderTarget[Y.id],Ue=Y.viewport||Me;Re.setSize(Ue.z*P.transmissionResolutionScale,Ue.w*P.transmissionResolutionScale);let Ae=P.getRenderTarget(),Be=P.getActiveCubeFace(),Ve=P.getActiveMipmapLevel();P.setRenderTarget(Re),P.getClearColor(ft),Ye=P.getClearAlpha(),Ye<1&&P.setClearColor(16777215,.5),P.clear(),Pe&&Ke.render(Q);let tt=P.toneMapping;P.toneMapping=ni;let lt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),E.setupLightsView(Y),ye===!0&&ze.setGlobalState(P.clippingPlanes,Y),Lo(A,Q,Y),D.updateMultisampleRenderTarget(Re),D.updateRenderTargetMipmap(Re),de.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let Ct=0,Gt=G.length;Ct<Gt;Ct++){let Ht=G[Ct],{object:Pt,geometry:dn,material:Ne,group:Ln}=Ht;if(Ne.side===Et&&Pt.layers.test(Y.layers)){let xt=Ne.side;Ne.side=nn,Ne.needsUpdate=!0,cd(Pt,Q,Y,dn,Ne,Ln),Ne.side=xt,Ne.needsUpdate=!0,Xe=!0}}Xe===!0&&(D.updateMultisampleRenderTarget(Re),D.updateRenderTargetMipmap(Re))}P.setRenderTarget(Ae,Be,Ve),P.setClearColor(ft,Ye),lt!==void 0&&(Y.viewport=lt),P.toneMapping=tt}function Lo(A,G,Q){let Y=G.isScene===!0?G.overrideMaterial:null;for(let Z=0,Re=A.length;Z<Re;Z++){let Ue=A[Z],{object:Ae,geometry:Be,group:Ve}=Ue,tt=Ue.material;tt.allowOverride===!0&&Y!==null&&(tt=Y),Ae.layers.test(Q.layers)&&cd(Ae,G,Q,Be,tt,Ve)}}function cd(A,G,Q,Y,Z,Re){A.onBeforeRender(P,G,Q,Y,Z,Re),A.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Z.onBeforeRender(P,G,Q,Y,A,Re),Z.transparent===!0&&Z.side===Et&&Z.forceSinglePass===!1?(Z.side=nn,Z.needsUpdate=!0,P.renderBufferDirect(Q,G,Y,Z,A,Re),Z.side=ei,Z.needsUpdate=!0,P.renderBufferDirect(Q,G,Y,Z,A,Re),Z.side=Et):P.renderBufferDirect(Q,G,Y,Z,A,Re),A.onAfterRender(P,G,Q,Y,Z,Re)}function Do(A,G,Q){G.isScene!==!0&&(G=mt);let Y=R.get(A),Z=E.state.lights,Re=E.state.shadowsArray,Ue=Z.state.version,Ae=he.getParameters(A,Z.state,Re,G,Q,E.state.lightProbeGridArray),Be=he.getProgramCacheKey(Ae),Ve=Y.programs;Y.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?G.environment:null,Y.fog=G.fog;let tt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Y.envMap=k.get(A.envMap||Y.environment,tt),Y.envMapRotation=Y.environment!==null&&A.envMap===null?G.environmentRotation:A.envMapRotation,Ve===void 0&&(A.addEventListener("dispose",hi),Ve=new Map,Y.programs=Ve);let lt=Ve.get(Be);if(lt!==void 0){if(Y.currentProgram===lt&&Y.lightsStateVersion===Ue)return ud(A,Ae),lt}else Ae.uniforms=he.getUniforms(A),z!==null&&A.isNodeMaterial&&z.build(A,Q,Ae),A.onBeforeCompile(Ae,P),lt=he.acquireProgram(Ae,Be),Ve.set(Be,lt),Y.uniforms=Ae.uniforms;let Xe=Y.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Xe.clippingPlanes=ze.uniform),ud(A,Ae),Y.needsLights=V0(A),Y.lightsStateVersion=Ue,Y.needsLights&&(Xe.ambientLightColor.value=Z.state.ambient,Xe.lightProbe.value=Z.state.probe,Xe.directionalLights.value=Z.state.directional,Xe.directionalLightShadows.value=Z.state.directionalShadow,Xe.spotLights.value=Z.state.spot,Xe.spotLightShadows.value=Z.state.spotShadow,Xe.rectAreaLights.value=Z.state.rectArea,Xe.ltc_1.value=Z.state.rectAreaLTC1,Xe.ltc_2.value=Z.state.rectAreaLTC2,Xe.pointLights.value=Z.state.point,Xe.pointLightShadows.value=Z.state.pointShadow,Xe.hemisphereLights.value=Z.state.hemi,Xe.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Xe.spotLightMatrix.value=Z.state.spotLightMatrix,Xe.spotLightMap.value=Z.state.spotLightMap,Xe.pointShadowMatrix.value=Z.state.pointShadowMatrix),Y.lightProbeGrid=E.state.lightProbeGridArray.length>0,Y.currentProgram=lt,Y.uniformsList=null,lt}function hd(A){if(A.uniformsList===null){let G=A.currentProgram.getUniforms();A.uniformsList=Wr.seqWithValue(G.seq,A.uniforms)}return A.uniformsList}function ud(A,G){let Q=R.get(A);Q.outputColorSpace=G.outputColorSpace,Q.batching=G.batching,Q.batchingColor=G.batchingColor,Q.instancing=G.instancing,Q.instancingColor=G.instancingColor,Q.instancingMorph=G.instancingMorph,Q.skinning=G.skinning,Q.morphTargets=G.morphTargets,Q.morphNormals=G.morphNormals,Q.morphColors=G.morphColors,Q.morphTargetsCount=G.morphTargetsCount,Q.numClippingPlanes=G.numClippingPlanes,Q.numIntersection=G.numClipIntersection,Q.vertexAlphas=G.vertexAlphas,Q.vertexTangents=G.vertexTangents,Q.toneMapping=G.toneMapping}function k0(A,G){if(A.length===0)return null;if(A.length===1)return A[0].texture!==null?A[0]:null;b.setFromMatrixPosition(G.matrixWorld);for(let Q=0,Y=A.length;Q<Y;Q++){let Z=A[Q];if(Z.texture!==null&&Z.boundingBox.containsPoint(b))return Z}return null}function H0(A,G,Q,Y,Z){G.isScene!==!0&&(G=mt),D.resetTextureUnits();let Re=G.fog,Ue=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?G.environment:null,Ae=le===null?P.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:rt.workingColorSpace,Be=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Ve=k.get(Y.envMap||Ue,Be),tt=Y.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,lt=!!Q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Xe=!!Q.morphAttributes.position,Ct=!!Q.morphAttributes.normal,Gt=!!Q.morphAttributes.color,Ht=ni;Y.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(Ht=P.toneMapping);let Pt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,dn=Pt!==void 0?Pt.length:0,Ne=R.get(Y),Ln=E.state.lights;if(ye===!0&&(We===!0||A!==_e)){let Nt=A===_e&&Y.id===fe;ze.setState(Y,A,Nt)}let xt=!1;Y.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==Ln.state.version||Ne.outputColorSpace!==Ae||Z.isBatchedMesh&&Ne.batching===!1||!Z.isBatchedMesh&&Ne.batching===!0||Z.isBatchedMesh&&Ne.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&Ne.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&Ne.instancing===!1||!Z.isInstancedMesh&&Ne.instancing===!0||Z.isSkinnedMesh&&Ne.skinning===!1||!Z.isSkinnedMesh&&Ne.skinning===!0||Z.isInstancedMesh&&Ne.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Ne.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Ne.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Ne.instancingMorph===!1&&Z.morphTexture!==null||Ne.envMap!==Ve||Y.fog===!0&&Ne.fog!==Re||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==ze.numPlanes||Ne.numIntersection!==ze.numIntersection)||Ne.vertexAlphas!==tt||Ne.vertexTangents!==lt||Ne.morphTargets!==Xe||Ne.morphNormals!==Ct||Ne.morphColors!==Gt||Ne.toneMapping!==Ht||Ne.morphTargetsCount!==dn||!!Ne.lightProbeGrid!=E.state.lightProbeGridArray.length>0)&&(xt=!0):(xt=!0,Ne.__version=Y.version);let Bn=Ne.currentProgram;xt===!0&&(Bn=Do(Y,G,Z),z&&Y.isNodeMaterial&&z.onUpdateProgram(Y,Bn,Ne));let ui=!1,Wi=!1,Qs=!1,Lt=Bn.getUniforms(),Vt=Ne.uniforms;if(_.useProgram(Bn.program)&&(ui=!0,Wi=!0,Qs=!0),Y.id!==fe&&(fe=Y.id,Wi=!0),Ne.needsLights){let Nt=k0(E.state.lightProbeGridArray,Z);Ne.lightProbeGrid!==Nt&&(Ne.lightProbeGrid=Nt,Wi=!0)}if(ui||_e!==A){_.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Lt.setValue(I,"projectionMatrix",A.projectionMatrix),Lt.setValue(I,"viewMatrix",A.matrixWorldInverse);let qi=Lt.map.cameraPosition;qi!==void 0&&qi.setValue(I,Oe.setFromMatrixPosition(A.matrixWorld)),C.logarithmicDepthBuffer&&Lt.setValue(I,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Lt.setValue(I,"isOrthographic",A.isOrthographicCamera===!0),_e!==A&&(_e=A,Wi=!0,Qs=!0)}if(Ne.needsLights&&(Ln.state.directionalShadowMap.length>0&&Lt.setValue(I,"directionalShadowMap",Ln.state.directionalShadowMap,D),Ln.state.spotShadowMap.length>0&&Lt.setValue(I,"spotShadowMap",Ln.state.spotShadowMap,D),Ln.state.pointShadowMap.length>0&&Lt.setValue(I,"pointShadowMap",Ln.state.pointShadowMap,D)),Z.isSkinnedMesh){Lt.setOptional(I,Z,"bindMatrix"),Lt.setOptional(I,Z,"bindMatrixInverse");let Nt=Z.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),Lt.setValue(I,"boneTexture",Nt.boneTexture,D))}Z.isBatchedMesh&&(Lt.setOptional(I,Z,"batchingTexture"),Lt.setValue(I,"batchingTexture",Z._matricesTexture,D),Lt.setOptional(I,Z,"batchingIdTexture"),Lt.setValue(I,"batchingIdTexture",Z._indirectTexture,D),Lt.setOptional(I,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Lt.setValue(I,"batchingColorTexture",Z._colorsTexture,D));let Xi=Q.morphAttributes;if((Xi.position!==void 0||Xi.normal!==void 0||Xi.color!==void 0)&&O.update(Z,Q,Bn),(Wi||Ne.receiveShadow!==Z.receiveShadow)&&(Ne.receiveShadow=Z.receiveShadow,Lt.setValue(I,"receiveShadow",Z.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&G.environment!==null&&(Vt.envMapIntensity.value=G.environmentIntensity),Vt.dfgLUT!==void 0&&(Vt.dfgLUT.value=GM()),Wi){if(Lt.setValue(I,"toneMappingExposure",P.toneMappingExposure),Ne.needsLights&&G0(Vt,Qs),Re&&Y.fog===!0&&Ee.refreshFogUniforms(Vt,Re),Ee.refreshMaterialUniforms(Vt,Y,J,ie,E.state.transmissionRenderTarget[A.id]),Ne.needsLights&&Ne.lightProbeGrid){let Nt=Ne.lightProbeGrid;Vt.probesSH.value=Nt.texture,Vt.probesMin.value.copy(Nt.boundingBox.min),Vt.probesMax.value.copy(Nt.boundingBox.max),Vt.probesResolution.value.copy(Nt.resolution)}Wr.upload(I,hd(Ne),Vt,D)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Wr.upload(I,hd(Ne),Vt,D),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Lt.setValue(I,"center",Z.center),Lt.setValue(I,"modelViewMatrix",Z.modelViewMatrix),Lt.setValue(I,"normalMatrix",Z.normalMatrix),Lt.setValue(I,"modelMatrix",Z.matrixWorld),Y.uniformsGroups!==void 0){let Nt=Y.uniformsGroups;for(let qi=0,er=Nt.length;qi<er;qi++){let fd=Nt[qi];ue.update(fd,Bn),ue.bind(fd,Bn)}}return Bn}function G0(A,G){A.ambientLightColor.needsUpdate=G,A.lightProbe.needsUpdate=G,A.directionalLights.needsUpdate=G,A.directionalLightShadows.needsUpdate=G,A.pointLights.needsUpdate=G,A.pointLightShadows.needsUpdate=G,A.spotLights.needsUpdate=G,A.spotLightShadows.needsUpdate=G,A.rectAreaLights.needsUpdate=G,A.hemisphereLights.needsUpdate=G}function V0(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return ne},this.getActiveMipmapLevel=function(){return te},this.getRenderTarget=function(){return le},this.setRenderTargetTextures=function(A,G,Q){let Y=R.get(A);Y.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),R.get(A.texture).__webglTexture=G,R.get(A.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:Q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,G){let Q=R.get(A);Q.__webglFramebuffer=G,Q.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(A,G=0,Q=0){le=A,ne=G,te=Q;let Y=null,Z=!1,Re=!1;if(A){let Ae=R.get(A);if(Ae.__useDefaultFramebuffer!==void 0){_.bindFramebuffer(I.FRAMEBUFFER,Ae.__webglFramebuffer),Me.copy(A.viewport),xe.copy(A.scissor),st=A.scissorTest,_.viewport(Me),_.scissor(xe),_.setScissorTest(st),fe=-1;return}else if(Ae.__webglFramebuffer===void 0)D.setupRenderTarget(A);else if(Ae.__hasExternalTextures)D.rebindTextures(A,R.get(A.texture).__webglTexture,R.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let tt=A.depthTexture;if(Ae.__boundDepthTexture!==tt){if(tt!==null&&R.has(tt)&&(A.width!==tt.image.width||A.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(A)}}let Be=A.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(Re=!0);let Ve=R.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ve[G])?Y=Ve[G][Q]:Y=Ve[G],Z=!0):A.samples>0&&D.useMultisampledRTT(A)===!1?Y=R.get(A).__webglMultisampledFramebuffer:Array.isArray(Ve)?Y=Ve[Q]:Y=Ve,Me.copy(A.viewport),xe.copy(A.scissor),st=A.scissorTest}else Me.copy(q).multiplyScalar(J).floor(),xe.copy(se).multiplyScalar(J).floor(),st=ce;if(Q!==0&&(Y=K),_.bindFramebuffer(I.FRAMEBUFFER,Y)&&_.drawBuffers(A,Y),_.viewport(Me),_.scissor(xe),_.setScissorTest(st),Z){let Ae=R.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ae.__webglTexture,Q)}else if(Re){let Ae=G;for(let Be=0;Be<A.textures.length;Be++){let Ve=R.get(A.textures[Be]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Be,Ve.__webglTexture,Q,Ae)}}else if(A!==null&&Q!==0){let Ae=R.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ae.__webglTexture,Q)}fe=-1},this.readRenderTargetPixels=function(A,G,Q,Y,Z,Re,Ue,Ae=0){if(!(A&&A.isWebGLRenderTarget)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=R.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ue!==void 0&&(Be=Be[Ue]),Be){_.bindFramebuffer(I.FRAMEBUFFER,Be);try{let Ve=A.textures[Ae],tt=Ve.format,lt=Ve.type;if(A.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ae),!C.textureFormatReadable(tt)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!C.textureTypeReadable(lt)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=A.width-Y&&Q>=0&&Q<=A.height-Z&&I.readPixels(G,Q,Y,Z,Se.convert(tt),Se.convert(lt),Re)}finally{let Ve=le!==null?R.get(le).__webglFramebuffer:null;_.bindFramebuffer(I.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(A,G,Q,Y,Z,Re,Ue,Ae=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=R.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ue!==void 0&&(Be=Be[Ue]),Be)if(G>=0&&G<=A.width-Y&&Q>=0&&Q<=A.height-Z){_.bindFramebuffer(I.FRAMEBUFFER,Be);let Ve=A.textures[Ae],tt=Ve.format,lt=Ve.type;if(A.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ae),!C.textureFormatReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!C.textureTypeReadable(lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xe=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Xe),I.bufferData(I.PIXEL_PACK_BUFFER,Re.byteLength,I.STREAM_READ),I.readPixels(G,Q,Y,Z,Se.convert(tt),Se.convert(lt),0);let Ct=le!==null?R.get(le).__webglFramebuffer:null;_.bindFramebuffer(I.FRAMEBUFFER,Ct);let Gt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Op(I,Gt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Xe),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Re),I.deleteBuffer(Xe),I.deleteSync(Gt),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,G=null,Q=0){let Y=Math.pow(2,-Q),Z=Math.floor(A.image.width*Y),Re=Math.floor(A.image.height*Y),Ue=G!==null?G.x:0,Ae=G!==null?G.y:0;D.setTexture2D(A,0),I.copyTexSubImage2D(I.TEXTURE_2D,Q,0,0,Ue,Ae,Z,Re),_.unbindTexture()},this.copyTextureToTexture=function(A,G,Q=null,Y=null,Z=0,Re=0){let Ue,Ae,Be,Ve,tt,lt,Xe,Ct,Gt,Ht=A.isCompressedTexture?A.mipmaps[Re]:A.image;if(Q!==null)Ue=Q.max.x-Q.min.x,Ae=Q.max.y-Q.min.y,Be=Q.isBox3?Q.max.z-Q.min.z:1,Ve=Q.min.x,tt=Q.min.y,lt=Q.isBox3?Q.min.z:0;else{let Vt=Math.pow(2,-Z);Ue=Math.floor(Ht.width*Vt),Ae=Math.floor(Ht.height*Vt),A.isDataArrayTexture?Be=Ht.depth:A.isData3DTexture?Be=Math.floor(Ht.depth*Vt):Be=1,Ve=0,tt=0,lt=0}Y!==null?(Xe=Y.x,Ct=Y.y,Gt=Y.z):(Xe=0,Ct=0,Gt=0);let Pt=Se.convert(G.format),dn=Se.convert(G.type),Ne;G.isData3DTexture?(D.setTexture3D(G,0),Ne=I.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(D.setTexture2DArray(G,0),Ne=I.TEXTURE_2D_ARRAY):(D.setTexture2D(G,0),Ne=I.TEXTURE_2D),_.activeTexture(I.TEXTURE0),_.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,G.flipY),_.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),_.pixelStorei(I.UNPACK_ALIGNMENT,G.unpackAlignment);let Ln=_.getParameter(I.UNPACK_ROW_LENGTH),xt=_.getParameter(I.UNPACK_IMAGE_HEIGHT),Bn=_.getParameter(I.UNPACK_SKIP_PIXELS),ui=_.getParameter(I.UNPACK_SKIP_ROWS),Wi=_.getParameter(I.UNPACK_SKIP_IMAGES);_.pixelStorei(I.UNPACK_ROW_LENGTH,Ht.width),_.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ht.height),_.pixelStorei(I.UNPACK_SKIP_PIXELS,Ve),_.pixelStorei(I.UNPACK_SKIP_ROWS,tt),_.pixelStorei(I.UNPACK_SKIP_IMAGES,lt);let Qs=A.isDataArrayTexture||A.isData3DTexture,Lt=G.isDataArrayTexture||G.isData3DTexture;if(A.isDepthTexture){let Vt=R.get(A),Xi=R.get(G),Nt=R.get(Vt.__renderTarget),qi=R.get(Xi.__renderTarget);_.bindFramebuffer(I.READ_FRAMEBUFFER,Nt.__webglFramebuffer),_.bindFramebuffer(I.DRAW_FRAMEBUFFER,qi.__webglFramebuffer);for(let er=0;er<Be;er++)Qs&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(A).__webglTexture,Z,lt+er),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(G).__webglTexture,Re,Gt+er)),I.blitFramebuffer(Ve,tt,Ue,Ae,Xe,Ct,Ue,Ae,I.DEPTH_BUFFER_BIT,I.NEAREST);_.bindFramebuffer(I.READ_FRAMEBUFFER,null),_.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(Z!==0||A.isRenderTargetTexture||R.has(A)){let Vt=R.get(A),Xi=R.get(G);_.bindFramebuffer(I.READ_FRAMEBUFFER,$),_.bindFramebuffer(I.DRAW_FRAMEBUFFER,X);for(let Nt=0;Nt<Be;Nt++)Qs?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Vt.__webglTexture,Z,lt+Nt):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Vt.__webglTexture,Z),Lt?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Xi.__webglTexture,Re,Gt+Nt):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Xi.__webglTexture,Re),Z!==0?I.blitFramebuffer(Ve,tt,Ue,Ae,Xe,Ct,Ue,Ae,I.COLOR_BUFFER_BIT,I.NEAREST):Lt?I.copyTexSubImage3D(Ne,Re,Xe,Ct,Gt+Nt,Ve,tt,Ue,Ae):I.copyTexSubImage2D(Ne,Re,Xe,Ct,Ve,tt,Ue,Ae);_.bindFramebuffer(I.READ_FRAMEBUFFER,null),_.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Lt?A.isDataTexture||A.isData3DTexture?I.texSubImage3D(Ne,Re,Xe,Ct,Gt,Ue,Ae,Be,Pt,dn,Ht.data):G.isCompressedArrayTexture?I.compressedTexSubImage3D(Ne,Re,Xe,Ct,Gt,Ue,Ae,Be,Pt,Ht.data):I.texSubImage3D(Ne,Re,Xe,Ct,Gt,Ue,Ae,Be,Pt,dn,Ht):A.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Re,Xe,Ct,Ue,Ae,Pt,dn,Ht.data):A.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Re,Xe,Ct,Ht.width,Ht.height,Pt,Ht.data):I.texSubImage2D(I.TEXTURE_2D,Re,Xe,Ct,Ue,Ae,Pt,dn,Ht);_.pixelStorei(I.UNPACK_ROW_LENGTH,Ln),_.pixelStorei(I.UNPACK_IMAGE_HEIGHT,xt),_.pixelStorei(I.UNPACK_SKIP_PIXELS,Bn),_.pixelStorei(I.UNPACK_SKIP_ROWS,ui),_.pixelStorei(I.UNPACK_SKIP_IMAGES,Wi),Re===0&&G.generateMipmaps&&I.generateMipmap(Ne),_.unbindTexture()},this.initRenderTarget=function(A){R.get(A).__webglFramebuffer===void 0&&D.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?D.setTextureCube(A,0):A.isData3DTexture?D.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?D.setTexture2DArray(A,0):D.setTexture2D(A,0),_.unbindTexture()},this.resetState=function(){ne=0,te=0,le=null,_.reset(),Le.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}};function qu(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new bt,h=0;for(let u=0;u<i.length;++u){let f=i[u],c=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),c++}if(c!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(f.morphAttributes[d])}if(e){let d;if(t)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,d,u),h+=d}}if(t){let u=0,f=[];for(let c=0;c<i.length;++c){let d=i[c].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+u);u+=i[c].attributes.position.count}l.setIndex(f)}for(let u in r){let f=vm(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in a){let f=a[u][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let c=0;c<f;++c){let d=[];for(let x=0;x<a[u].length;++x)d.push(a[u][x][c]);let p=vm(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function vm(i){let e,t,n,s=-1,r=0;for(let h=0;h<i.length;++h){let u=i[h];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new Ot(a,t,n),l=0;for(let h=0;h<i.length;++h){let u=i[h];if(u.isInterleavedBufferAttribute){let f=l/t;for(let c=0,d=u.count;c<d;c++)for(let p=0;p<t;p++){let x=u.getComponent(c,p);o.setComponent(c+f,p,x)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}function Yu(i,e){if(e===yu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Hr||e===po){let t=i.getIndex();if(t===null){let a=[],o=i.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Hr)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function vo(i){let e=new Map,t=new Map,n=i.clone();return _m(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function _m(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)_m(i.children[n],e.children[n],t)}var Gc=class extends vi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ef(t)}),this.register(function(t){return new tf(t)}),this.register(function(t){return new uf(t)}),this.register(function(t){return new ff(t)}),this.register(function(t){return new df(t)}),this.register(function(t){return new sf(t)}),this.register(function(t){return new rf(t)}),this.register(function(t){return new af(t)}),this.register(function(t){return new of(t)}),this.register(function(t){return new Qu(t)}),this.register(function(t){return new lf(t)}),this.register(function(t){return new nf(t)}),this.register(function(t){return new hf(t)}),this.register(function(t){return new cf(t)}),this.register(function(t){return new $u(t)}),this.register(function(t){return new Vc(t,ut.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Vc(t,ut.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new pf(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let h=ki.extractUrlBase(e);a=ki.resolveURL(h,this.path)}else a=ki.extractUrlBase(e);this.manager.itemStart(e);let o=function(h){s?s(h):console.error(h),r.manager.itemError(e),r.manager.itemEnd(e)},l=new zr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(h){try{r.parse(h,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Tm){try{a[ut.KHR_BINARY_GLTF]=new mf(e)}catch(f){s&&s(f);return}r=JSON.parse(a[ut.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let h=new bf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});h.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let f=this.pluginCallbacks[u](h);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[f.name]=f,a[f.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let f=r.extensionsUsed[u],c=r.extensionsRequired||[];switch(f){case ut.KHR_MATERIALS_UNLIT:a[f]=new ju;break;case ut.KHR_DRACO_MESH_COMPRESSION:a[f]=new gf(r,this.dracoLoader);break;case ut.KHR_TEXTURE_TRANSFORM:a[f]=new xf;break;case ut.KHR_MESH_QUANTIZATION:a[f]=new yf;break;default:c.indexOf(f)>=0&&o[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}h.setExtensions(a),h.setPlugins(o),h.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function VM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function qt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var ut={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},$u=class{constructor(e){this.parser=e,this.name=ut.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],h,u=new Ce(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],En);let f=l.range!==void 0?l.range:0;switch(l.type){case"directional":h=new as(u),h.target.position.set(0,0,-1),h.add(h.target);break;case"point":h=new Hs(u),h.distance=f;break;case"spot":h=new $a(u),h.distance=f,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,h.angle=l.spot.outerConeAngle,h.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,h.target.position.set(0,0,-1),h.add(h.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return h.position.set(0,0,0),Ei(h,l),l.intensity!==void 0&&(h.intensity=l.intensity),h.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(h),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},ju=class{constructor(){this.name=ut.KHR_MATERIALS_UNLIT}getMaterialType(){return qe}extendParams(e,t,n){let s=[];e.color=new Ce(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],En),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ft))}return Promise.all(s)}},Qu=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},ef=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return qt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ge(r,r)}return Promise.all(s)}},tf=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_DISPERSION}getMaterialType(e){return qt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},nf=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return qt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},sf=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_SHEEN}getMaterialType(e){return qt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ce(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],En)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Ft)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},rf=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return qt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},af=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_VOLUME}getMaterialType(e){return qt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ce().setRGB(r[0],r[1],r[2],En),Promise.all(s)}},of=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_IOR}getMaterialType(e){return qt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},lf=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_SPECULAR}getMaterialType(e){return qt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ce().setRGB(r[0],r[1],r[2],En),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Ft)),Promise.all(s)}},cf=class{constructor(e){this.parser=e,this.name=ut.EXT_MATERIALS_BUMP}getMaterialType(e){return qt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},hf=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return qt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},uf=class{constructor(e){this.parser=e,this.name=ut.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},ff=class{constructor(e){this.parser=e,this.name=ut.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let h=n.options.manager.getHandler(o.uri);h!==null&&(l=h)}return n.loadTextureImage(e,a.source,l)}},df=class{constructor(e){this.parser=e,this.name=ut.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let h=n.options.manager.getHandler(o.uri);h!==null&&(l=h)}return n.loadTextureImage(e,a.source,l)}},Vc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,h=s.byteLength||0,u=s.count,f=s.byteStride,c=new Uint8Array(o,l,h);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,f,c,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(u*f);return a.decodeGltfBuffer(new Uint8Array(d),u,f,c,s.mode,s.filter),d})})}else return null}},pf=class{constructor(e){this.name=ut.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let h of s.primitives)if(h.mode!==Wn.TRIANGLES&&h.mode!==Wn.TRIANGLE_STRIP&&h.mode!==Wn.TRIANGLE_FAN&&h.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let h in a)o.push(this.parser.getDependency("accessor",a[h]).then(u=>(l[h]=u,l[h])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(h=>{let u=h.pop(),f=u.isGroup?u.children:[u],c=h[0].count,d=[];for(let p of f){let x=new Qe,g=new L,m=new gn,M=new L(1,1,1),S=new Ua(p.geometry,p.material,c);for(let b=0;b<c;b++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,b),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,b),l.SCALE&&M.fromBufferAttribute(l.SCALE,b),S.setMatrixAt(b,x.compose(g,m,M));for(let b in l)if(b==="_COLOR_0"){let v=l[b];S.instanceColor=new ns(v.array,v.itemSize,v.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&p.geometry.setAttribute(b,l[b]);zt.prototype.copy.call(S,p),this.parser.assignFinalMaterial(S),d.push(S)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},Tm="glTF",_o=12,Mm={JSON:1313821514,BIN:5130562},mf=class{constructor(e){this.name=ut.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,_o),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Tm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-_o,r=new DataView(e,_o),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===Mm.JSON){let h=new Uint8Array(e,_o+a,o);this.content=n.decode(h)}else if(l===Mm.BIN){let h=_o+a;this.body=e.slice(h,h+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},gf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ut.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},h={};for(let u in a){let f=_f[u]||u.toLowerCase();o[f]=a[u]}for(let u in e.attributes){let f=_f[u]||u.toLowerCase();if(a[u]!==void 0){let c=n.accessors[e.attributes[u]],d=Yr[c.componentType];h[f]=d.name,l[f]=c.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(f,c){s.decodeDracoFile(u,function(d){for(let p in d.attributes){let x=d.attributes[p],g=l[p];g!==void 0&&(x.normalized=g)}f(d)},o,h,En,c)})})}},xf=class{constructor(){this.name=ut.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},yf=class{constructor(){this.name=ut.KHR_MESH_QUANTIZATION}},Wc=class extends yi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,h=o*3,u=s-t,f=(n-t)/u,c=f*f,d=c*f,p=e*h,x=p-h,g=-2*d+3*c,m=d-c,M=1-g,S=m-c+f;for(let b=0;b!==o;b++){let v=a[x+b+o],E=a[x+b+l]*u,w=a[p+b+o],y=a[p+b]*u;r[b]=M*v+S*E+g*w+m*y}return r}},WM=new gn,vf=class extends Wc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return WM.fromArray(r).normalize().toArray(r),r}},Wn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Yr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},bm={9728:Bt,9729:Wt,9984:Kl,9985:Or,9986:Xs,9987:ii},Em={33071:Hn,33648:_r,10497:mi},Zu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},_f={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},fs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},XM={CUBICSPLINE:void 0,LINEAR:Is,STEP:Cs},Ku={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function qM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new et({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ei})),i.DefaultMaterial}function Zs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ei(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function YM(i,e,t){let n=!1,s=!1,r=!1;for(let h=0,u=e.length;h<u;h++){let f=e[h];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(s=!0),f.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let h=0,u=e.length;h<u;h++){let f=e[h];if(n){let c=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):i.attributes.position;a.push(c)}if(s){let c=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):i.attributes.normal;o.push(c)}if(r){let c=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):i.attributes.color;l.push(c)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(h){let u=h[0],f=h[1],c=h[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=f),r&&(i.morphAttributes.color=c),i.morphTargetsRelative=!0,i})}function ZM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function KM(i){let e,t=i.extensions&&i.extensions[ut.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ju(t.attributes):e=i.indices+":"+Ju(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Ju(i.targets[n]);return e}function Ju(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Mf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function JM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var $M=new Qe,bf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new VM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator!="undefined"&&typeof navigator.userAgent!="undefined"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap=="undefined"||n&&s<17||r&&a<98?this.textureLoader=new Ya(this.options.manager):this.textureLoader=new ja(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new zr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Zs(r,o,s),Ei(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[h,u]of a.children.entries())r(u,o.children[h])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ut.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(ki.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Zu[s.type],o=Yr[s.componentType],l=s.normalized===!0,h=new o(s.count*a);return Promise.resolve(new Ot(h,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=Zu[s.type],h=Yr[s.componentType],u=h.BYTES_PER_ELEMENT,f=u*l,c=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,x,g;if(d&&d!==f){let m=Math.floor(c/d),M="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,S=t.cache.get(M);S||(x=new h(o,m*d,s.count*d/u),S=new Ds(x,d/u),t.cache.add(M,S)),g=new es(S,l,c%d/u,p)}else o===null?x=new h(s.count*l):x=new h(o,c,s.count*l),g=new Ot(x,l,p);if(s.sparse!==void 0){let m=Zu.SCALAR,M=Yr[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,b=s.sparse.values.byteOffset||0,v=new M(a[1],S,s.sparse.count*m),E=new h(a[2],b,s.sparse.count*l);o!==null&&(g=new Ot(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let w=0,y=v.length;w<y;w++){let T=v[w];if(g.setX(T,E[w*l]),l>=2&&g.setY(T,E[w*l+1]),l>=3&&g.setZ(T,E[w*l+2]),l>=4&&g.setW(T,E[w*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let h=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let c=(r.samplers||{})[a.sampler]||{};return u.magFilter=bm[c.magFilter]||Wt,u.minFilter=bm[c.minFilter]||ii,u.wrapS=Em[c.wrapS]||mi,u.wrapT=Em[c.wrapT]||mi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Bt&&u.minFilter!==Wt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=h,h}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",h=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(f){h=!0;let c=new Blob([f],{type:a.mimeType});return l=o.createObjectURL(c),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(f){return new Promise(function(c,d){let p=c;t.isImageBitmapLoader===!0&&(p=function(x){let g=new en(x);g.needsUpdate=!0,c(g)}),t.load(ki.resolveURL(f,r.path),p,void 0,d)})}).then(function(f){return h===!0&&o.revokeObjectURL(l),Ei(f,a),f.userData.mimeType=a.mimeType||JM(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[ut.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[ut.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[ut.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ir,cn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Cr,cn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return et}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},h=[];if(l[ut.KHR_MATERIALS_UNLIT]){let f=s[ut.KHR_MATERIALS_UNLIT];a=f.getMaterialType(),h.push(f.extendParams(o,r,t))}else{let f=r.pbrMetallicRoughness||{};if(o.color=new Ce(1,1,1),o.opacity=1,Array.isArray(f.baseColorFactor)){let c=f.baseColorFactor;o.color.setRGB(c[0],c[1],c[2],En),o.opacity=c[3]}f.baseColorTexture!==void 0&&h.push(t.assignTexture(o,"map",f.baseColorTexture,Ft)),o.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,o.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(h.push(t.assignTexture(o,"metalnessMap",f.metallicRoughnessTexture)),h.push(t.assignTexture(o,"roughnessMap",f.metallicRoughnessTexture))),a=this._invokeOne(function(c){return c.getMaterialType&&c.getMaterialType(e)}),h.push(Promise.all(this._invokeAll(function(c){return c.extendMaterialParams&&c.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Et);let u=r.alphaMode||Ku.OPAQUE;if(u===Ku.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Ku.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==qe&&(h.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new ge(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;o.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&a!==qe&&(h.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==qe){let f=r.emissiveFactor;o.emissive=new Ce().setRGB(f[0],f[1],f[2],En)}return r.emissiveTexture!==void 0&&a!==qe&&h.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Ft)),Promise.all(h).then(function(){let f=new a(o);return r.name&&(f.name=r.name),Ei(f,r),t.associations.set(f,{materials:e}),r.extensions&&Zs(s,f,r),f})}createUniqueName(e){let t=It.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[ut.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Sm(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let h=e[o],u=KM(h),f=s[u];if(f)a.push(f.promise);else{let c;h.extensions&&h.extensions[ut.KHR_DRACO_MESH_COMPRESSION]?c=r(h):c=Sm(new bt,h,t),s[u]={primitive:h,promise:c},a.push(c)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,h=a.length;l<h;l++){let u=a[l].material===void 0?qM(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let h=l.slice(0,l.length-1),u=l[l.length-1],f=[];for(let d=0,p=u.length;d<p;d++){let x=u[d],g=a[d],m,M=h[d];if(g.mode===Wn.TRIANGLES||g.mode===Wn.TRIANGLE_STRIP||g.mode===Wn.TRIANGLE_FAN||g.mode===void 0)m=r.isSkinnedMesh===!0?new Us(x,M):new F(x,M),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===Wn.TRIANGLE_STRIP?m.geometry=Yu(m.geometry,po):g.mode===Wn.TRIANGLE_FAN&&(m.geometry=Yu(m.geometry,Hr));else if(g.mode===Wn.LINES)m=new za(x,M);else if(g.mode===Wn.LINE_STRIP)m=new zs(x,M);else if(g.mode===Wn.LINE_LOOP)m=new Fa(x,M);else if(g.mode===Wn.POINTS)m=new Fs(x,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&ZM(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Ei(m,r),g.extensions&&Zs(s,m,g),t.assignFinalMaterial(m),f.push(m)}for(let d=0,p=f.length;d<p;d++)t.associations.set(f[d],{meshes:e,primitives:d});if(f.length===1)return r.extensions&&Zs(s,f[0],r),f[0];let c=new De;r.extensions&&Zs(s,c,r),t.associations.set(c,{meshes:e});for(let d=0,p=f.length;d<p;d++)c.add(f[d]);return c})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new $t(mo.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new _i(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ei(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let h=0,u=a.length;h<u;h++){let f=a[h];if(f){o.push(f);let c=new Qe;r!==null&&c.fromArray(r.array,h*16),l.push(c)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[h])}return new Na(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],h=[],u=[];for(let f=0,c=s.channels.length;f<c;f++){let d=s.channels[f],p=s.samplers[d.sampler],x=d.target,g=x.node,m=s.parameters!==void 0?s.parameters[p.input]:p.input,M=s.parameters!==void 0?s.parameters[p.output]:p.output;x.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",M)),h.push(p),u.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(h),Promise.all(u)]).then(function(f){let c=f[0],d=f[1],p=f[2],x=f[3],g=f[4],m=[];for(let S=0,b=c.length;S<b;S++){let v=c[S],E=d[S],w=p[S],y=x[S],T=g[S];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let P=n._createAnimationTracks(v,E,w,y,T);if(P)for(let N=0;N<P.length;N++)m.push(P[N])}let M=new Bs(r,void 0,m);return Ei(M,s),M})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,h=s.weights.length;l<h;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let h=0,u=o.length;h<u;h++)a.push(n.getDependency("node",o[h]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(h){let u=h[0],f=h[1],c=h[2];c!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(c,$M)});for(let d=0,p=f.length;d<p;d++)u.add(f[d]);if(u.userData.pivot!==void 0&&f.length>0){let d=u.userData.pivot,p=f[0];u.pivot=new L().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(h){return h.createNodeMesh&&h.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(h){return s._getNodeRef(s.cameraCache,r.camera,h)})),s._invokeAll(function(h){return h.createNodeAttachment&&h.createNodeAttachment(e)}).forEach(function(h){o.push(h)}),this.nodeCache[e]=Promise.all(o).then(function(h){let u;if(r.isBone===!0?u=new Ar:h.length>1?u=new De:h.length===1?u=h[0]:u=new zt,u!==h[0])for(let f=0,c=h.length;f<c;f++)u.add(h[f]);if(r.name&&(u.userData.name=r.name,u.name=a),Ei(u,r),r.extensions&&Zs(n,u,r),r.matrix!==void 0){let f=new Qe;f.fromArray(r.matrix),u.applyMatrix4(f)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let f=s.associations.get(u);s.associations.set(u,{...f})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new De;n.name&&(r.name=s.createUniqueName(n.name)),Ei(r,n),n.extensions&&Zs(t,r,n);let a=n.nodes||[],o=[];for(let l=0,h=a.length;l<h;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,f=l.length;u<f;u++){let c=l[u];c.parent!==null?r.add(vo(c)):r.add(c)}let h=u=>{let f=new Map;for(let[c,d]of s.associations)(c instanceof cn||c instanceof en)&&f.set(c,d);return u.traverse(c=>{let d=s.associations.get(c);d!=null&&f.set(c,d)}),f};return s.associations=h(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];function h(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}fs[r.path]===fs.weights?(h(e),e.isGroup&&e.children.forEach(h)):l.push(o);let u;switch(fs[r.path]){case fs.weights:u=Fi;break;case fs.rotation:u=Oi;break;case fs.translation:case fs.scale:u=rs;break;default:n.itemSize===1?u=Fi:u=rs;break}let f=s.interpolation!==void 0?XM[s.interpolation]:Is,c=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){let x=new u(l[d]+"."+fs[r.path],t.array,c,f);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Mf(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Oi?vf:Wc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function jM(i,e,t){let n=e.attributes,s=new Un;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,h=o.max;if(l!==void 0&&h!==void 0){if(s.set(new L(l[0],l[1],l[2]),new L(h[0],h[1],h[2])),o.normalized){let u=Mf(Yr[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new L,l=new L;for(let h=0,u=r.length;h<u;h++){let f=r[h];if(f.POSITION!==void 0){let c=t.json.accessors[f.POSITION],d=c.min,p=c.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),c.normalized){let x=Mf(Yr[c.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new wn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Sm(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=_f[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return rt.workingColorSpace!==En&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${rt.workingColorSpace}" not supported.`),Ei(i,e),jM(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?YM(i,e.targets,t):i})}var _t=(i,e,t)=>Math.max(e,Math.min(t,i)),wm=i=>typeof i=="number"&&Number.isFinite(i)?_t(i,-1,1):0,Xc={coastal:{id:"coastal",name:"Coastal Diorama",speedMul:1,gravMul:1,springMul:1},neon:{id:"neon",name:"Split-Synth Neon",speedMul:1.15,gravMul:.9,springMul:1.05},crafted:{id:"crafted",name:"Crafted Storybook",speedMul:1.04,gravMul:.96,springMul:1.14}};function ai(i={}){let e=wm(i.x),t=wm(i.z),n=Math.hypot(e,t);return n>1&&(e/=n,t/=n),{x:e,z:t,jump:i.jump===!0,power:i.power===!0,alt:i.alt===!0,dash:i.dash===!0}}var Rm={1:{title:"Ch. 1 \xB7 Awakening at the Pier",intro:"The Starlight Beacon shattered! Let's test our powers \u2014 I'll aim my Sun-Beam at that golden crystal!",speaker:"lumen",voiceId:"ch1_intro"},2:{title:"Ch. 2 \xB7 The Crystal Spiral",intro:"Tempest-9 froze the spiral stairs! Plant Light-Prisms in those glowing wall sockets, Lumen!",speaker:"tide",voiceId:"ch2_intro"},3:{title:"Ch. 3 \xB7 The Storm Crown (Tempest-9)",intro:"THE SKY BELONGS TO THE STORM! You tiny sparks will never relight this tower!",speaker:"boss",voiceId:"ch3_intro"},4:{title:"Wave-Run \xB7 The Maelstrom Crossing",intro:"Hop aboard my Tidal Crest, Lumie! I'll carve the storm-swells \u2014 you beam any attackers off our wave!",speaker:"tide",voiceId:"ch1_gate_open"}};function Cm(i){return i===1?{spawn:[{x:-11.5,y:.6,z:-1.3},{x:-11.5,y:.6,z:1.3}],checkpoint:{x:-11.5,y:.6,z:0},platforms:[{id:"start",x:-10,y:-.5,z:0,w:6.4,h:1,d:7.4,kind:"wood"},{id:"bridge0",x:-3.8,y:-.21,z:0,w:6.2,h:.42,d:4.4,kind:"light",active:!1},{id:"mid",x:5.2,y:-.5,z:0,w:12.2,h:1,d:7.6,kind:"wood"},{id:"towerShelf",x:10.8,y:3.6,z:-1.4,w:5.8,h:.7,d:4.4,kind:"stone"},{id:"ramp1",x:14,y:-.21,z:0,w:5.8,h:.42,d:4.4,kind:"light",active:!1},{id:"gateDeck",x:23,y:-.5,z:0,w:12.5,h:1,d:7.6,kind:"wood"},{id:"float1",x:30.8,y:-.21,z:0,w:1.8,h:.42,d:3,kind:"float",active:!1},{id:"float2",x:33.4,y:-.21,z:0,w:1.8,h:.42,d:3,kind:"float",active:!1},{id:"float3",x:36,y:-.21,z:0,w:1.8,h:.42,d:3,kind:"float",active:!1},{id:"float4",x:38.6,y:-.21,z:0,w:1.8,h:.42,d:3,kind:"float",active:!1},{id:"float5",x:41.2,y:-.21,z:0,w:1.8,h:.42,d:3,kind:"float",active:!1},{id:"farPier",x:45.25,y:-.5,z:0,w:4,h:1,d:7.6,kind:"wood"},{id:"laneDeck",x:56,y:-.5,z:0,w:17.5,h:1,d:7.6,kind:"wood"},{id:"exitDeck",x:69.4,y:-.5,z:0,w:9.3,h:1,d:7.6,kind:"wood"},{id:"lighthouseShore",x:185.5,y:-.5,z:0,w:11.5,h:1,d:8.8,kind:"stone"}],pool:{x:36.25,z:0,w:14,d:7.6,y:-.6},liftTimer:0,liftTime:4.5,pumps:[{id:"pumpA",x:28.3,y:0,z:2.8},{id:"pumpB",x:44.2,y:0,z:2.8}],walls:[{id:"seaGate",x:27.7,y:0,z:0,w:.6,h:8,d:7.6,kind:"gate",open:!1},{id:"divider",x:56,y:0,z:0,w:17.5,h:8,d:.4,kind:"rail"},{id:"sunEntry",x:47.6,y:0,z:-2,w:.4,h:8,d:3.6,kind:"sunGate",only:"stitch"},{id:"tideEntry",x:47.6,y:0,z:2,w:.4,h:8,d:3.6,kind:"tideGate",only:"patch"},{id:"ice1",x:50,y:0,z:-2,w:.6,h:8,d:3.6,kind:"ice",breakBy:"patch",open:!1},{id:"dark1",x:54,y:0,z:2,w:.6,h:8,d:3.6,kind:"dark",breakBy:"stitch",open:!1},{id:"ice2",x:58,y:0,z:-2,w:.6,h:8,d:3.6,kind:"ice",breakBy:"patch",open:!1},{id:"dark2",x:62,y:0,z:2,w:.6,h:8,d:3.6,kind:"dark",breakBy:"stitch",open:!1}],goalNeeds:["ice1","dark1","ice2","dark2"],noCheckpoint:[[29,44],[47,65]],crystals:[{id:"sunTut",x:-7.2,y:1.35,z:-1.4,r:1.2,charged:!1,opens:"bridge0",label:"LUMEN: TAP BEAM"}],plates:[],seesaws:[{id:"s1",x:6.2,y:.25,z:-1.4,w:4.8,tilt:0,cooldown:0}],switches:[{id:"bell1",x:12.2,y:4.2,z:-1.4,r:1.2,triggered:!1,opens:"ramp1",label:"RING TOWER BELL"}],latches:[{id:"gate1",x:20.4,y:1.65,z:0,r:1.3,pinned:!1,locked:!1,phase:0,opens:"seaGate"}],springs:[{id:"sp1",x:10.2,y:.1,z:2.2,r:1,power:13.4}],crates:[{id:"saltTut",x:1.4,y:.85,z:0,r:1.35,broken:!1,opens:null,label:"TIDE: TAP WAVE"}],gears:[{id:"g1a",x:-3.8,y:-.35,z:-3.4,r:1.85,speed:.85,angle:0},{id:"g1b",x:14,y:-.35,z:-3.4,r:1.95,speed:-.95,angle:.8}],motes:[{id:"m1",x:-5.2,y:1.1,z:0,taken:!1},{id:"m2",x:-2.4,y:1.1,z:0,taken:!1},{id:"m3",x:8.8,y:3.8,z:-1.4,taken:!1},{id:"m4",x:14,y:1.3,z:0,taken:!1},{id:"mw1",x:95,y:1.1,z:-2.2,taken:!1},{id:"mw2",x:112,y:1.1,z:2.2,taken:!1},{id:"mw3",x:142,y:1.1,z:-1.8,taken:!1},{id:"mw4",x:168,y:1.2,z:1.6,taken:!1}],enemies:[{id:"crab1",x:3.6,y:0,z:2.2,minX:2.3,maxX:5,vx:1.65,facing:0,state:"patrol",timer:0,shield:"lumen"},{id:"crab1b",x:23.2,y:0,z:2.2,minX:21.8,maxX:24.8,vx:-1.8,facing:Math.PI,state:"patrol",timer:0,shield:"tide"}],pegSockets:[],pegWall:null,goal:{x:187.5,y:.2,z:0,r:1.8,unlocked:!1},waveRun:{active:!1,done:!1,startX:76.2,endX:180,x:76.2,y:.15,z:0,vz:0,vy:0,boost:0,knock:0,hp:100,aimAngle:0,spawnTimer:.55,nextId:1,kos:0,obstacles:[{id:"r1",kind:"reef",x:89,z:.2,r:1.4,hit:!1},{id:"r2",kind:"reef",x:104,z:-2.3,r:1.4,hit:!1},{id:"r3",kind:"reef",x:105,z:2.3,r:1.4,hit:!1},{id:"r4",kind:"reef",x:120,z:1.2,r:1.45,hit:!1},{id:"buoyGate",kind:"buoy",x:135,z:0,r:2.1,open:!1},{id:"r5",kind:"reef",x:151,z:-1.6,r:1.45,hit:!1},{id:"r6",kind:"reef",x:165,z:.8,r:1.45,hit:!1}],attackers:[]},boss:null}:i===2?{spawn:[{x:-8,y:.6,z:-1.2},{x:-8,y:.6,z:1.2}],checkpoint:{x:-8,y:.6,z:0},platforms:[{id:"start",x:-6.5,y:-.5,z:0,w:6.8,h:1,d:7.2,kind:"wood"},{id:"pegBase",x:1.2,y:-.5,z:0,w:8.8,h:1,d:7.2,kind:"wood"},{id:"jarShelf",x:6.4,y:4.1,z:-1.8,w:6.4,h:.7,d:3.8,kind:"stone"},{id:"springIsle",x:12.2,y:.2,z:0,w:6,h:.8,d:6.4,kind:"metal"},{id:"bridge2",x:18.2,y:.39,z:0,w:6.2,h:.42,d:4.2,kind:"light",active:!1},{id:"liftDeck",x:25,y:.1,z:0,w:8,h:1,d:7.2,kind:"wood"},{id:"mirrorDeck",x:35.5,y:.1,z:0,w:13,h:1,d:8.4,kind:"stone"},{id:"darkBase",x:44.2,y:.1,z:0,w:4.4,h:1,d:6,kind:"stone"},{id:"s1",x:48,y:1.4,z:0,w:1.8,h:.4,d:2.4,kind:"dark",dark:!0,lit:!1,active:!1},{id:"s2",x:50.5,y:2.4,z:0,w:1.8,h:.4,d:2.4,kind:"dark",dark:!0,lit:!1,active:!1},{id:"s3",x:53,y:3.4,z:0,w:1.8,h:.4,d:2.4,kind:"dark",dark:!0,lit:!1,active:!1},{id:"s4",x:55.5,y:4.4,z:0,w:1.8,h:.4,d:2.4,kind:"dark",dark:!0,lit:!1,active:!1},{id:"beaconTop",x:61.5,y:5.1,z:0,w:9,h:1,d:6,kind:"stone"}],walls:[{id:"relayGate",x:29.4,y:.6,z:0,w:.6,h:8,d:8.4,kind:"gate",open:!1},{id:"mirrorExit",x:41.7,y:.6,z:0,w:.6,h:8,d:8.4,kind:"gate",open:!1}],mirrorRig:{padX:30.6,padZ:0,y:1.6,mirrors:[{id:"mA",x:33,z:0,o:1},{id:"mB",x:33,z:-3,o:1},{id:"mC",x:33,z:3,o:1}],lock:{x:39.5,z:-3,lit:!1,opens:"mirrorExit"},storm:{x:39.5,z:3,tripped:!1,spawns:"stormCrab"}},lanternRadius:4.8,bells:[{id:"bell1",x:50.5,y:3.4,z:-1,rung:!1,lights:["s1","s2"]},{id:"bell2",x:55.5,y:5.4,z:-1,rung:!1,lights:["s3","s4"]}],goalNeeds:["bell2"],crystals:[],plates:[],seesaws:[],switches:[],latches:[{id:"relay2",x:23,y:1.85,z:-1.2,r:1.3,pinned:!1,locked:!1,phase:0,opens:"relayGate"}],springs:[{id:"sp2a",x:4.8,y:.1,z:1.5,r:1.1,power:13.4}],crates:[{id:"fuseJar",x:7.4,y:4.95,z:-1.8,r:1.2,broken:!1,opens:"bridge2",label:"TIDE: SHATTER ICE"}],gears:[{id:"g2a",x:7.5,y:.25,z:1.5,r:1.9,speed:.95,angle:0},{id:"g2b",x:18.2,y:.25,z:-3.2,r:1.85,speed:-1.05,angle:1.1}],motes:[{id:"m2a",x:.6,y:2.6,z:-2.5,taken:!1},{id:"m2b",x:2.7,y:4,z:-2.5,taken:!1},{id:"m2c",x:7.5,y:2.8,z:1.5,taken:!1},{id:"m2d",x:18.2,y:1.6,z:0,taken:!1}],enemies:[{id:"crab2a",x:2.2,y:0,z:1.8,minX:-.8,maxX:3.6,vx:1.75,facing:0,state:"patrol",timer:0,shield:"lumen"},{id:"crab2b",x:12.2,y:.6,z:-1.6,minX:10.4,maxX:14,vx:-1.85,facing:Math.PI,state:"patrol",timer:0,shield:"tide"},{id:"stormCrab",x:37,y:.6,z:1.6,minX:34.6,maxX:40.4,vx:2.1,facing:0,state:"hidden",timer:0,shield:"lumen"}],pegSockets:[{x:.6,y:1.85,z:-2.65},{x:2.7,y:3.25,z:-2.65}],pegWall:{xMin:-2,xMax:5.2,yMin:.8,yMax:4.4,z:-3.2},goal:{x:63,y:5.8,z:0,r:1.8,unlocked:!1},boss:null}:{spawn:[{x:-5.4,y:.6,z:2.8},{x:5.4,y:.6,z:2.8}],checkpoint:{x:0,y:.6,z:3},platforms:[{id:"arena",x:0,y:-.5,z:.5,w:22.4,h:1,d:12.8,kind:"stone"}],crystals:[],plates:[],seesaws:[],switches:[],latches:[],springs:[{id:"spBossL",x:-4.4,y:.1,z:.6,r:1.1,power:14},{id:"spBossR",x:4.4,y:.1,z:.6,r:1.1,power:14}],crates:[],gears:[{id:"g3L",x:-8.6,y:-.1,z:-2,r:2.1,speed:1.35,angle:0},{id:"g3R",x:8.6,y:-.1,z:-2,r:2.1,speed:-1.35,angle:.5}],motes:[{id:"m3a",x:-4.4,y:3.2,z:.6,taken:!1},{id:"m3b",x:4.4,y:3.2,z:.6,taken:!1}],enemies:[{id:"crab3L",x:-6.2,y:0,z:3.2,minX:-8.2,maxX:-3.2,vx:1.9,facing:0,state:"patrol",timer:0,shield:"lumen"},{id:"crab3R",x:6.2,y:0,z:3.2,minX:3.2,maxX:8.2,vx:-1.9,facing:Math.PI,state:"patrol",timer:0,shield:"tide"}],pegSockets:[],pegWall:null,goal:{x:0,y:.2,z:-3.8,r:2,unlocked:!1},boss:{x:0,y:0,z:-2.6,hp:3,maxHp:3,angle:0,state:"sweep",stateTimer:0,suctionActive:!0,latchX:0,latchY:1.25,latchZ:-.7,coreY:2.35,strikeTimer:3.6,strikeCount:0,big:null,hazards:[]}}}function wf(i=[],e=1,t="coastal"){let n=Number(e),s=n===4,r=s?1:[1,2,3].includes(n)?n:1,a=Xc[t]?t:"coastal",o=Cm(r);if(s&&o.waveRun){for(let u of o.crystals)u.charged=!0;for(let u of o.crates)u.broken=!0;for(let u of o.switches)u.triggered=!0;for(let u of o.latches)u.pinned=!0,u.locked=!0;for(let u of o.walls)(u.kind==="gate"||u.breakBy)&&(u.open=!0);for(let u of o.platforms)u.kind==="light"&&(u.active=!0);o.goal.unlocked=!0,o.waveRun.active=!0,o.spawn=[{x:o.waveRun.x-.85,y:o.waveRun.y+.44,z:-.36},{x:o.waveRun.x+.72,y:o.waveRun.y+.36,z:.24}],o.checkpoint={x:70.5,y:.6,z:0}}let l=[0,1].map(u=>{var f,c;return{id:((f=i[u])==null?void 0:f.id)||(u===0?"bot-lumen":"bot-tide"),name:((c=i[u])==null?void 0:c.name)||(u===0?"Lumen":"Tide"),role:u===0?"stitch":"patch",color:u===0?"#F5B841":"#2CC4D6",bot:!i[u],x:o.spawn[u].x,y:o.spawn[u].y,z:o.spawn[u].z,vx:0,vy:0,vz:0,facing:0,grounded:s,coyote:0,jumpBuf:0,canDoubleJump:!0,powerCd:0,powerAnim:0,dashCd:0,dashTimer:0,dashAnim:0,dashDx:1,dashDz:0,recallHold:0,stun:0,bubble:0,lantern:!1,lanternHold:0,input:ai(),prev:ai(),lastInput:-100,stats:{nails:0,smashes:0,combos:0,falls:0}}}),h=Rm[s?4:r];return{kind:"coop",variant:a,phase:"playing",paused:!1,time:0,phaseTime:0,chapter:r,chapterTitle:h.title,story:h.intro,speaker:h.speaker,voiceId:h.voiceId,event:1,call:h.title,synergy:!1,level:o,players:l,nails:[],nextNailId:1,beams:[],waves:[],trails:[],pings:[],sparks:[],fx:{beam:0,wave:0,spring:0,dash:0,mote:0,ko:0}}}function Im(i,e){Xc[e]&&(i.variant=e,i.event++)}function ct(i,e,t,n="lumen",s=null){i.event++,i.call=e,t&&(i.story=t),i.speaker=n,i.voiceId=s}function QM(i,e){let t=Cm(e);i.chapter=e,i.level=t,i.nails=[],i.beams=[],i.waves=[],i.trails=[],i.pings=[],i.sparks=[],i.phase="playing",i.phaseTime=0;let n=Rm[e];i.chapterTitle=n.title,ct(i,n.title,n.intro,n.speaker,n.voiceId);for(let s=0;s<2;s++){let r=i.players[s];r.x=t.spawn[s].x,r.y=t.spawn[s].y,r.z=t.spawn[s].z,r.vx=r.vy=r.vz=0,r.grounded=!1,r.powerAnim=0,r.dashTimer=0,r.dashAnim=0,r.stun=0,r.bubble=0,r.lantern=!1,r.lanternHold=0,r.botClimb=null}}function Af(i,e,t){if(i.paused)return;let n=i.players.find(r=>r.id===e);if(!n||n.bot)return;if((t==null?void 0:t.reset)===!0){n.input=ai(),n.prev=ai(),n.vx=n.vz=0,n.jumpBuf=0,n.lastInput=i.time;return}let s=ai(t);s.jump&&!n.input.jump&&(n.jumpBuf=.14),n.input=s,n.lastInput=i.time}function eb(i){let e=i.level;if(i.phase==="victory")return null;if(i.chapter===1){let n=e.crystals[0];if(n&&!n.charged)return{x:n.x,y:n.y+1,z:n.z,who:"lumen",action:"BEAM",label:"1. LUMEN: TAP BEAM"};let s=e.crates[0];if(s&&!s.broken)return{x:s.x,y:s.y+1.2,z:s.z,who:"tide",action:"WAVE",label:"2. TIDE: TAP WAVE"};if(!e.switches[0].triggered){if(i.players[0].y>3)return{x:e.switches[0].x,y:e.switches[0].y+1.1,z:e.switches[0].z,who:"lumen",action:"TOUCH",label:"LUMEN: RING TOWER BELL"};let f=e.seesaws[0];return Math.abs(i.players[0].x-(f.x+1.4))<2.2?{x:f.x-1.4,y:f.y+1,z:f.z,who:"tide",action:"WAVE",label:"TIDE: TAP WAVE TO LAUNCH!"}:{x:f.x+1.4,y:f.y+1,z:f.z,who:"lumen",action:"STAND",label:"LUMEN: STAND ON SEESAW"}}let r=e.latches[0];if(!r.pinned)return{x:r.x,y:r.y+1.2,z:r.z,who:"lumen",action:"BEAM",label:"LUMEN: BEAM THE LOCK"};if(!r.locked)return{x:r.x,y:r.y+1.2,z:r.z,who:"tide",action:"WAVE",label:"TIDE: WAVE THE LOCK!"};let a=i.players[0],o=i.players[1];if(Math.min(a.x,o.x)<43.3){if(e.liftTimer>0)return{x:45.25,y:1.4,z:0,who:"both",action:"GO",label:"CRATES UP \u2014 CROSS NOW!"};let u=o.x>43.3?e.pumps[1]:e.pumps[0];return{x:u.x,y:1.6,z:u.z,who:"tide",action:"WAVE",label:"TIDE: WAVE THE PUMP WHEN LUMEN IS READY"}}let l=e.walls.find(u=>u.breakBy&&!u.open);if(l)return{x:l.x,y:2.2,z:l.z,who:l.breakBy==="patch"?"tide":"lumen",action:l.breakBy==="patch"?"WAVE":"BEAM",label:l.breakBy==="patch"?"TIDE: SMASH LUMEN'S ICE":"LUMEN: BURN TIDE'S DARK DOOR"};let h=e.waveRun;if(h&&!h.done){if(!h.active)return{x:72.2,y:1.5,z:0,who:"both",action:"WAVE",label:"BOTH: RIDE TIDE'S WAVE ACROSS THE STRAIT!"};let u=h.obstacles.find(d=>d.kind==="buoy"&&!d.open);if(u&&u.x-h.x<24&&u.x-h.x>-4)return{x:u.x,y:4.1,z:0,who:"lumen",action:"BEAM",label:"LUMEN: BEAM THE SOLAR SEA-ARCH BUOY!"};let f=h.attackers.find(d=>d.stunned&&Math.hypot(d.x-h.x,d.z-h.z)<6.5);if(f)return{x:f.x,y:f.y+1.1,z:f.z,who:"tide",action:"WAVE",label:"TIDE: RING WAVE TO WAKE-SLAM!"};let c=h.attackers[0];return c?{x:c.x,y:c.y+1,z:c.z,who:"lumen",action:"BEAM",label:"TIDE: STEER WAVE \xB7 LUMIE: BEAM ATTACKERS!"}:{x:Math.min(h.endX,h.x+12),y:1.8,z:0,who:"tide",action:"GO",label:"TIDE: CARVE THE SWELLS TO LIGHTHOUSE SHORE!"}}return{x:e.goal.x,y:e.goal.y+2.2,z:e.goal.z,who:"both",action:"GO",label:"BOTH: ENTER PORTAL"}}if(i.chapter===2){let n=e.crates[0];if(n&&!n.broken){let o=i.nails.filter(l=>{var h;return(h=l.targetId)==null?void 0:h.startsWith("peg-")}).length;if(o<2){let l=e.pegSockets[o]||e.pegSockets[0];return{x:l.x,y:l.y+.9,z:l.z,who:"lumen",action:"BEAM",label:`LUMEN: BEAM SOCKET (${o+1}/2)`}}return{x:n.x,y:n.y+1.2,z:n.z,who:"tide",action:"WAVE",label:"TIDE: CLIMB PRISMS & WAVE ICE!"}}let s=e.latches[0];if(!s.pinned)return{x:s.x,y:s.y+1.2,z:s.z,who:"lumen",action:"BEAM",label:"LUMEN: BEAM THE RELAY"};if(!s.locked)return{x:s.x,y:s.y+1.2,z:s.z,who:"tide",action:"WAVE",label:"TIDE: WAVE THE RELAY!"};let r=e.mirrorRig;if(r&&!r.lock.lit)return Rf(r).hit==="lock"?{x:r.padX,y:1.8,z:r.padZ,who:"lumen",action:"BEAM",label:"LUMEN: BEAM FROM THE SUN-PAD"}:{x:33,y:2.6,z:0,who:"tide",action:"WAVE",label:"TIDE: TURN MIRRORS TO AIM THE BEAM"};let a=(e.bells||[]).find(o=>!o.rung);return a?{x:a.x,y:a.y+.8,z:a.z,who:"both",action:"HOLD",label:"LUMEN: HOLD BEAM FOR LIGHT \xB7 TIDE: CLIMB & RING"}:{x:e.goal.x,y:e.goal.y+2.2,z:e.goal.z,who:"both",action:"GO",label:"BOTH: REACH THE BEACON"}}let t=e.boss;if(t&&t.state!=="defeated"){if(t.big){let n=i.players[t.big.target];return{x:n.x,y:n.y+2,z:n.z,who:"both",action:"SAVE",label:n.role==="stitch"?"SAVE LUMEN: TIDE BUBBLE OR LUMEN BEAM!":"SAVE TIDE: LUMEN BEAM OR TIDE BUBBLE!"}}return t.state==="jammed"?{x:t.x,y:t.coreY+1.2,z:t.z,who:"tide",action:"WAVE",label:"TIDE: JUMP & WAVE THE CORE!"}:t.state==="hurt"?{x:t.x,y:t.coreY+1.2,z:t.z,who:"both",action:"WAIT",label:"TEMPEST-9 STUNNED \u2014 GET READY!"}:{x:t.latchX,y:t.latchY+1.1,z:t.latchZ,who:"lumen",action:"BEAM",label:"LUMEN: BEAM STORM-SHIELD!"}}return null}var tb=(i,e)=>!i.open&&i.only!==e.role;function Pm(i,e,t){let n=Math.max(0,Math.abs(e-i.x)-i.w/2),s=Math.max(0,Math.abs(t-i.z)-i.d/2);return Math.hypot(n,s)}function Lm(i,e){let t=(i.level.walls||[]).find(n=>n.id===e);return t&&(t.open=!0),t}function Sf(i){let e=i.level;if(!e.goalNeeds||e.goal.unlocked)return;let t=n=>{var s,r;return((s=(e.walls||[]).find(a=>a.id===n))==null?void 0:s.open)||((r=(e.bells||[]).find(a=>a.id===n))==null?void 0:r.rung)};e.goalNeeds.every(t)&&(e.goal.unlocked=!0)}function Rf(i){let e=i.padX,t=i.padZ,n=1,s=0,r=[];for(let a=0;a<8;a++){let o=null,l=40;for(let f of i.mirrors){let c=n?(f.x-e)/n:(f.z-t)/s,d=Math.abs(n?f.z-t:f.x-e);c>.05&&d<.4&&c<l&&(o={kind:"mirror",m:f},l=c)}for(let[f,c]of[["lock",i.lock],["storm",i.storm]]){let d=n?(c.x-e)/n:(c.z-t)/s,p=Math.abs(n?c.z-t:c.x-e);d>.05&&p<.6&&d<l&&(o={kind:f},l=d)}let h=e+n*l,u=t+s*l;if(r.push({x0:e,z0:t,x1:h,z1:u}),!o||o.kind!=="mirror")return{segs:r,hit:o?o.kind:null};e=h,t=u,[n,s]=o.m.o===0?[-s,-n]:[s,n]}return{segs:r,hit:null}}function nb(i,e){if(e.powerCd>0)return;e.powerCd=.34,e.powerAnim=.34,e.stats.nails++;let t=i.level,n=e.x+Math.cos(e.facing)*5,s=e.y+.7,r=e.z+Math.sin(e.facing)*5,a=null,o=t.boss;if(o&&o.big&&Math.hypot(o.x-e.x,o.z-e.z)<9){let h=i.players[o.big.target];i.beams.push({x0:e.x,y0:e.y+.72,z0:e.z,x1:o.x,y1:o.coreY,z1:o.z,ttl:.42}),i.sparks.push({x:o.big.x,y:.4,z:o.big.z,color:"#ffe875",ttl:.6}),o.big=null,e.powerCd=2.5,e.stats.combos++,i.fx.beam++,ct(i,"Strike blinded!",h===e?"Not today, Tempest!":"I've got you, Tide! My beam needs a moment now.","lumen",null);return}let l=t.mirrorRig;if(l&&Math.hypot(l.padX-e.x,l.padZ-e.z)<1.8){let{segs:h,hit:u}=Rf(l);for(let c of h)i.beams.push({x0:c.x0,y0:l.y,z0:c.z0,x1:c.x1,y1:l.y,z1:c.z1,ttl:.7});let f=h[h.length-1];if(i.sparks.push({x:f.x1,y:l.y,z:f.z1,color:u==="storm"?"#ff466e":"#ffe875",ttl:.6}),i.fx.beam++,u==="lock"&&!l.lock.lit)l.lock.lit=!0,Lm(i,l.lock.opens),e.stats.combos++,ct(i,"Mirror lock lit!","The mirrors sent my light right into the lock! Door's open!","lumen",null);else if(u==="storm"&&!l.storm.tripped){l.storm.tripped=!0;let c=(t.enemies||[]).find(d=>d.id===l.storm.spawns);c&&(c.state="patrol"),ct(i,"Storm crystal hit!","Oops, that was the storm crystal! Turn a different mirror, Tide!","lumen",null)}else u||ct(i,"Beam went nowhere","Tide, turn the mirrors so my beam reaches the lock!","lumen",null);return}for(let h of t.walls||[])if(!h.open&&h.breakBy==="stitch"&&Pm(h,e.x,e.z)<3.2){h.open=!0,e.stats.combos++,i.beams.push({x0:e.x,y0:e.y+.72,z0:e.z,x1:h.x,y1:1.2,z1:_t(e.z,h.z-h.d/2,h.z+h.d/2),ttl:.42}),i.sparks.push({x:h.x,y:1.2,z:h.z,color:"#ffe875",ttl:.6}),i.fx.beam++,ct(i,"Dark door burned!","Your path's clear, Tide! Now get that ice for me!","lumen",null),Sf(i);return}for(let h of t.crystals||[])if(!h.charged&&Math.hypot(h.x-e.x,h.z-e.z)<8){h.charged=!0,n=h.x,s=h.y,r=h.z,a=h.id;let u=t.platforms.find(f=>f.id===h.opens);u&&(u.active=!0),e.stats.combos++,ct(i,"Sun-Bridge lit!","Whoa, my Sun-Beam lit the bridge! Tide, smash that salt wall ahead with your Tidal Bell!","lumen","ch1_bridge");break}if(!a){for(let h of t.latches)if(!h.locked&&Math.hypot(h.x-e.x,h.z-e.z)<8){n=h.x,s=h.y,r=h.z,a=h.id,h.pinned=!0,ct(i,"Solar lock charged!","Solar Lock charged! Tide, ring your Tidal Bell right next to it!","lumen","ch1_lock_charged");break}}if(!a&&t.boss&&t.boss.state==="sweep"){let h=t.boss,u=h.latchX-e.x,f=h.latchZ-e.z,c=Math.abs(Math.atan2(Math.sin(Math.atan2(f,u)-e.facing),Math.cos(Math.atan2(f,u)-e.facing)));Math.hypot(u,f)<5.5&&c<.9&&(n=h.latchX,s=h.latchY,r=h.latchZ,a="boss-latch",h.state="jammed",h.stateTimer=5.5,h.suctionActive=!1,e.stats.combos++,ct(i,"Storm-shield blinded!","Storm-shield blinded! Tide, bounce off a geyser and Wave that glowing pink core!","lumen","ch3_blind"))}if(!a&&t.pegWall){let h=t.pegWall;if(e.x>=h.xMin-2.5&&e.x<=h.xMax+2.5&&Math.abs(e.z-h.z)<7){let u=i.nails.filter(c=>{var d;return(d=c.targetId)==null?void 0:d.startsWith("peg-")}).length%2,f=t.pegSockets[u]||{x:.6+u*2.1,y:1.85+u*1.4,z:-2.65};n=f.x,s=f.y,r=f.z,a="peg-"+u,i.nails=i.nails.filter(c=>c.targetId!==a),ct(i,"Light-Prism ledge placed!","Light-Prism locked in! Hop right across my ledges, Tide!","lumen","ch2_prism")}}if(!a){for(let h of t.enemies||[])if(h.state==="patrol"&&Math.hypot(h.x-e.x,h.z-e.z)<7.2){if(i.variant==="neon"&&h.shield==="tide")continue;n=h.x,s=h.y+.55,r=h.z,a=h.id,h.state="stunned",h.timer=5.5,i.variant==="neon"&&(e.dashCd=0),e.stats.combos++,i.sparks.push({x:h.x,y:h.y+.6,z:h.z,color:"#ffe875",ttl:.55});break}}if(!(a!=null&&a.startsWith("peg-"))){let h=i.nails.filter(u=>{var f;return!((f=u.targetId)!=null&&f.startsWith("peg-"))});h.length>=2&&(i.nails=i.nails.filter(u=>u!==h[0]))}i.nails.push({id:i.nextNailId++,x:n,y:s,z:r,pinned:!0,driven:!1,targetId:a,age:0}),i.beams.push({x0:e.x,y0:e.y+.72,z0:e.z,x1:n,y1:s,z1:r,ttl:.42}),i.sparks.push({x:n,y:s,z:r,color:"#ffe875",ttl:.45}),i.fx.beam++}function ib(i,e){if(e.powerCd>0)return;e.powerCd=.4,e.powerAnim=.36,e.stats.smashes++,i.fx.wave++,i.waves.push({x:e.x,y:e.y+.25,z:e.z,r:.4,maxR:3.4,ttl:.42}),i.sparks.push({x:e.x,y:e.y+.3,z:e.z,color:"#5ce8ff",ttl:.45});let t=i.level,n=i.players[0],s=t.boss;if(s&&s.big){let a=i.players[s.big.target];if(a===e||Math.hypot(a.x-e.x,a.z-e.z)<3.2){a.bubble=2.8,e.powerCd=2.5,e.stats.combos++,i.sparks.push({x:a.x,y:a.y+.8,z:a.z,color:"#5ce8ff",ttl:.7}),ct(i,"Bubble shield!",a===e?"Bubble up! Can't touch me!":"Bubble's on you, Lumen! I'll catch the next core.","tide",null);return}}for(let a of t.pumps||[])Math.hypot(a.x-e.x,a.z-e.z)<2.2&&(t.liftTimer=t.liftTime||4.5,e.stats.combos++,ct(i,"Crates up!","Crates are up! Go go go!","tide",null));if(t.mirrorRig){let a=null,o=2;for(let l of t.mirrorRig.mirrors){let h=Math.hypot(l.x-e.x,l.z-e.z);h<o&&(o=h,a=l)}a&&(a.o=1-a.o,e.stats.combos++,i.sparks.push({x:a.x,y:1.6,z:a.z,color:"#9cf6ff",ttl:.45}))}for(let a of t.walls||[])!a.open&&a.breakBy==="patch"&&Pm(a,e.x,e.z)<2.2&&(a.open=!0,e.stats.combos++,i.sparks.push({x:a.x,y:1,z:a.z,color:"#9cf6ff",ttl:.6}),ct(i,"Ice smashed!","Ice is gone, Lumen! Now light up my dark door!","tide",null),Sf(i));for(let a of t.bells||[])if(!a.rung&&Math.hypot(a.x-e.x,a.z-e.z)<2.4&&Math.abs(a.y-(e.y+.8))<1.6){a.rung=!0;for(let o of a.lights){let l=t.platforms.find(h=>h.id===o);l&&(l.lit=!0)}e.stats.combos++,i.sparks.push({x:a.x,y:a.y,z:a.z,color:"#ffe875",ttl:.7}),ct(i,"Lantern rest lit!",a.id==="bell1"?"Bell rung! Those steps stay lit now. Come up, Lumen!":"Last bell! The way to the beacon is lit!","tide",null),Sf(i)}for(let a of t.seesaws)a.cooldown<=0&&Math.abs(e.x-(a.x-1.4))<2.4&&Math.abs(e.z-a.z)<2.2&&(a.tilt=1,a.cooldown=.75,Math.abs(n.x-(a.x+1.4))<2.6&&Math.abs(n.z-a.z)<2.4?(n.vy=15.4,n.vx=5.6,n.grounded=!1,e.stats.combos++,n.stats.combos++,ct(i,"Geyser launch!","Up you go, Lumen! Ring that Bell-Tower switch!","tide","ch1_launch")):ct(i,"Geyser rung!","Stand on the far end of the seesaw, Lumen, and I'll launch you!","tide","ch1_seesaw_miss"));for(let a of t.latches)if(a.pinned&&!a.locked&&Math.hypot(a.x-e.x,a.z-e.z)<3.8){a.locked=!0,a.opens?Lm(i,a.opens):t.goal.unlocked=!0,e.stats.combos++,n.stats.combos++;for(let o of i.nails)o.targetId===a.id&&(o.driven=!0);a.opens==="seaGate"?ct(i,"Sea-Gate open!","Gate's open! The tide pool's next \u2014 I'll work the pump!","tide",null):a.opens==="relayGate"?ct(i,"Relay open!","Relay's lit! Mirrors ahead \u2014 you aim, I'll turn them!","tide",null):ct(i,"Star-Shard recovered!","Gate unlocked! Race you into the portal!","tide","ch1_gate_open")}for(let a of t.crates)if(!a.broken&&Math.hypot(a.x-e.x,a.z-e.z)<3&&Math.abs(a.y-e.y)<2.4){if(a.broken=!0,a.opens){let o=t.platforms.find(l=>l.id===a.opens);o&&(o.active=!0),ct(i,"Storm-Ice shattered!","Storm-Ice shattered! The crystal bridge is back \u2014 onward to the relay!","tide","ch2_ice")}else ct(i,"Salt Crystal shattered!","Haha! My Tidal Bell smashed right through it! Hop onto the seesaw tip, Lumen!","tide","ch1_salt");e.stats.combos++,i.sparks.push({x:a.x,y:a.y,z:a.z,color:"#9cf6ff",ttl:.6})}let r=t.boss;r&&r.state==="jammed"&&Math.hypot(r.x-e.x,r.z-e.z)<3.8&&e.y>.65&&(r.hp=Math.max(0,r.hp-1),e.stats.combos++,n.stats.combos++,i.nails=i.nails.filter(a=>a.targetId!=="boss-latch"),i.sparks.push({x:r.x,y:r.coreY,z:r.z,color:"#ff4da6",ttl:.8}),e.vy=8.8,e.vz=5.2,r.hp<=0?(r.state="defeated",r.suctionActive=!1,r.hazards=[],t.goal.unlocked=!0,i.phase="victory",i.phaseTime=0,ct(i,"Lighthouse Beacon Restored!","Tempest-9 is calmed! The Starlight Beacon shines across the sea again!","lumen","ch3_victory")):(r.state="hurt",r.stateTimer=1.9,ct(i,`Thunder Core struck! (${r.hp} left)`,r.hp===2?"Splashdown! Two more hits to calm the storm!":"Bullseye! One last wave and the lighthouse is ours!","tide",r.hp===2?"ch3_hit1":"ch3_hit2")));for(let a of t.enemies||[])a.state!=="ko"&&a.state!=="hidden"&&Math.hypot(a.x-e.x,a.z-e.z)<3.4&&(a.state==="stunned"||i.variant==="neon"&&a.shield==="tide"?(a.state="ko",a.timer=9,e.stats.combos+=2,n.stats.combos++,i.variant==="neon"&&(e.dashCd=0),i.fx.ko++,i.sparks.push({x:a.x,y:a.y+.7,z:a.z,color:"#5ce8ff",ttl:.7})):a.state==="patrol"&&(a.state="stunned",a.timer=4.5))}function Tf(i,e){let t=i.level.waveRun;if(e.role==="patch"){let l=Math.sin(i.time*.9)*1.1,h=!1;for(let c of i.level.motes||[])if(!c.taken&&c.x>t.x+1&&c.x<t.x+15){l=_t(c.z,-3.8,3.8);break}for(let c of t.obstacles)if(c.kind==="reef"&&!c.hit&&c.x>t.x-.6&&c.x<t.x+13.5){Math.abs(c.z-t.z)<2.25&&(l=c.z>=0?_t(c.z-2.9,-4,4):_t(c.z+2.9,-4,4),c.x-t.x<4.2&&Math.abs(c.z-t.z)<1.65&&t.y<=.24&&(h=!0));break}let u=t.attackers.some(c=>Math.hypot(c.x-t.x,c.z-t.z)<4.1&&(c.stunned||Math.hypot(c.x-t.x,c.z-t.z)<2.7)),f=l-t.z;return{x:.65,z:Math.abs(f)>.18?_t(f*.85,-1,1):0,jump:h&&!e.prev.jump,power:u&&e.powerCd<=0&&!e.prev.power,alt:!1,dash:!1}}let n=t.obstacles.find(l=>l.kind==="buoy"&&!l.open&&l.x-t.x<21.5&&l.x-t.x>-2),s=n?{x:n.x,z:n.z}:null;!s&&t.attackers.length&&(s=[...t.attackers].sort((h,u)=>(h.stunned?6:0)+Math.hypot(h.x-t.x,h.z-t.z)-((u.stunned?6:0)+Math.hypot(u.x-t.x,u.z-t.z)))[0]);let r=1,a=0,o=!1;if(s){let l=Math.atan2(s.z-e.z,s.x-e.x);r=Math.cos(l),a=Math.sin(l),o=e.powerCd<=0&&!e.prev.power}return{x:r,z:a,jump:!1,power:o,alt:!1,dash:!1}}function sb(i,e){var b;if((b=i.level.waveRun)!=null&&b.active)return Tf(i,e);let t=i.players.find(v=>v!==e),n=i.level,s=t.x+(e.role==="stitch"?-1.4:1.4),r=t.z,a=!1,o=!1,l=null,h=!1;if(i.chapter===1){let v=n.crystals[0],E=n.crates[0];if(v&&!v.charged)e.role==="stitch"?(s=v.x-1.5,r=v.z,Math.hypot(e.x-v.x,e.z-v.z)<6.5&&(o=!0)):(s=-8.5,r=1.4);else if(E&&!E.broken)e.role==="patch"?(s=E.x-1.2,r=E.z,Math.hypot(e.x-E.x,e.z-E.z)<2.6&&(o=!0)):(s=-.5,r=-1.2);else if(n.switches[0].triggered)if(n.latches[0].locked)if(Math.min(e.x,t.x)<43.3)if(n.liftTimer>.6||n.liftTimer>0&&e.x>29.2)r=0,s=Math.abs(e.z)>.7&&(e.x<29.4||e.x>43&&e.x<44.4)?e.x<36?28.9:43.6:(e.x<36,45.4),t.x<29&&e.x>43.3&&(s=45.4);else if(e.role==="stitch")s=e.x>43.3?45.4:28.7,r=0;else{let T=e.x>43.3?n.pumps[1]:n.pumps[0],P=Math.abs(t.x-28.7)<.8&&t.grounded;e.x>43.3&&t.x>43.3?(s=45.4,r=.6):(s=T.x,r=T.z,Math.hypot(e.x-T.x,e.z-T.z)<1.2&&(P||e.x>43.3||t.x>43.3)&&(o=!0)),e.x>43.3&&t.x<43.3&&n.liftTimer<=0&&(s=n.pumps[1].x,r=n.pumps[1].z,Math.hypot(e.x-s,e.z-r)<1.2&&(o=!0))}else if(n.goal.unlocked)n.waveRun&&!n.waveRun.done&&!n.waveRun.active?(s=71.8,r=e.role==="stitch"?-.5:.5):(s=n.goal.x,r=n.goal.z);else{let w=e.role==="stitch"?-1:1,y=n.walls.filter(z=>z.breakBy&&Math.sign(z.z)===w&&!z.open),T=n.walls.filter(z=>z.breakBy&&Math.sign(z.z)===-w&&!z.open),P=y.length?Math.min(...y.map(z=>z.x)):64.5,N=T.find(z=>z.x<P);r=w*.6,N?(s=N.x,Math.abs(e.x-N.x)<1&&Math.abs(e.z-r)<.5&&(o=!0)):s=P-.9,e.x<47&&Math.abs(e.z-r)>.4&&(s=46.4)}else{let w=n.latches[0];s=w.x-1.8,r=w.z,e.role==="stitch"&&!w.pinned&&Math.abs(e.x-w.x)<6&&(o=!0),e.role==="patch"&&w.pinned&&Math.abs(e.x-w.x)<3&&(o=!0)}else{let w=n.seesaws[0];e.role==="stitch"?e.y>3?(s=n.switches[0].x,r=n.switches[0].z):(s=w.x+1.4,r=w.z):(s=w.x-1.4,r=w.z,Math.abs(t.x-(w.x+1.4))<2.4&&Math.abs(e.x-s)<1.5&&(o=!0))}}else if(i.chapter===2){let v=n.crates[0],E=i.nails.filter(w=>{var y;return(y=w.targetId)==null?void 0:y.startsWith("peg-")});if(v&&!v.broken){if(e.role==="stitch")s=1.4,r=-1.4,E.length<2&&Math.abs(e.x-s)<2.4&&(o=!0);else if(E.length>=2){let[w,y]=E[0].y<=E[1].y?E:[E[1],E[0]];if(e.y<1.5)s=w.x,r=w.z,a=e.grounded?Math.hypot(e.x-s,e.z-r)<.5:e.vy<0&&e.y<w.y-.1;else if(e.y<3){s=y.x,r=y.z;let T=e.grounded&&Math.abs(e.y-w.y)<.2;T&&e.botClimb!=="up"&&(e.botClimb="onLo"),!e.grounded&&e.botClimb!=="up"||T&&Math.hypot(e.x-w.x,e.z-w.z)>=.3?(s=w.x,r=w.z):T?(a=!0,e.botClimb="up"):!e.grounded&&e.vy<0&&e.y<y.y-.1?a=!0:e.grounded&&(e.botClimb=null)}else e.y<4?(s=v.x-1.6,r=v.z,a=e.grounded||e.vy<0):(s=v.x-.8,r=v.z,Math.hypot(e.x-v.x,e.z-v.z)<2.2&&(o=!0))}}else if(n.latches[0].locked){if(n.mirrorRig&&!n.mirrorRig.lock.lit){let w=n.mirrorRig,y=Rf(w).hit==="lock";if(e.role==="stitch")s=w.padX,r=w.padZ,y&&Math.hypot(e.x-s,e.z-r)<.6&&(o=!0);else{let T=y?null:w.mirrors.slice(0,2).find(P=>P.o!==0);T?(s=T.x-1.2,r=T.z,Math.hypot(e.x-s,e.z-r)<.4&&(o=!0)):(s=w.padX+1,r=1.4)}}else if((n.bells||[]).some(w=>!w.rung)){let w=n.platforms.filter(z=>z.dark),y=n.bells.find(z=>!z.rung),T=z=>z.y+z.h/2,P=w.filter(z=>z.lit),N=P.length?P[P.length-1]:{x:44.2,y:.1,h:1,w:4.4};if(e.role==="stitch"){let z=N.x+N.w/2-.25;if(Math.abs(e.y-T(N))>.3){let K=Ef(e,w.filter($=>$.lit),N);s=K.gx,r=0,a=K.jump}else s=z,r=0,Math.abs(e.x-z)<.35&&e.grounded&&(h=!0)}else{let z=w.find($=>$.id===y.lights[y.lights.length-1]),K=t.lantern||z.lit;if(Math.abs(e.y-T(z))<.3&&e.grounded)s=y.x,r=z.z,Math.hypot(e.x-y.x,e.z-y.z)<2.2&&(o=!0);else if(!K&&e.y<T(N)+.3)s=N.x+Math.min(.3,N.w/2-.4),r=.8;else{let $=Ef(e,w.filter(X=>X.active),z);s=$.gx,r=0,a=$.jump}}}else if(s=n.goal.x,r=n.goal.z,e.y<5&&e.x>44){let w=n.platforms.filter(P=>P.dark&&P.active),y=n.platforms.find(P=>P.id==="beaconTop"),T=Ef(e,w,y);s=T.gx>57?n.goal.x:T.gx,r=0,a=T.jump}}else{let w=n.latches[0];e.x<9&&e.y<2?(s=n.springs[0].x,r=n.springs[0].z):(s=w.x-1.6,r=w.z,e.role==="stitch"&&!w.pinned&&Math.abs(e.x-w.x)<6&&(o=!0),e.role==="patch"&&w.pinned&&Math.abs(e.x-w.x)<3&&(o=!0))}}else if(i.chapter===3&&n.boss&&n.boss.big){let v=n.boss,E=i.players[v.big.target];e.role==="stitch"?(E===e||t.bubble<=0)&&(s=e.x,r=e.z,Math.hypot(e.x-v.x,e.z-v.z)<8.5&&e.powerCd<=0?o=!0:(s=v.x-4,r=v.z+4)):E!==e?(s=E.x+1,r=E.z,Math.hypot(e.x-E.x,e.z-E.z)<2.6&&(t.bot?t.powerCd>.5:v.big.ttl<1.3)&&(o=!0)):(s=e.x,r=e.z)}else if(i.chapter===3&&n.boss){let v=n.boss;e.role==="stitch"?(s=-3.8,r=2.4,v.state==="sweep"&&(s=v.latchX-2.6,r=v.latchZ+2.6,l={x:v.latchX,z:v.latchZ},Math.hypot(e.x-s,e.z-r)<.6&&(o=!0))):v.state==="jammed"?(s=v.x,r=v.z+1.4,Math.hypot(e.x-v.x,e.z-v.z)<3.2&&(e.y<1?a=!0:o=!0)):(s=4.2,r=2.5)}let u=s-e.x,f=r-e.z,c=Math.hypot(u,f),d=e.grounded?0:.3,p=u-e.vx*d,x=f-e.vz*d,g=Math.hypot(p,x),m=c>.35||!e.grounded?_t(p/Math.max(1,g),-1,1):0,M=c>.35||!e.grounded?_t(x/Math.max(1,g),-1,1):0;if(l&&c<=.35){let v=Math.atan2(l.z-e.z,l.x-e.x);m=Math.cos(v)*.2,M=Math.sin(v)*.2}let S=a||c>1.2&&Math.abs(u)>.5&&Math.abs(e.vx)<.05&&e.grounded;return{x:m,z:M,jump:S&&!e.prev.jump&&(e.grounded||e.coyote>0||e.canDoubleJump&&e.vy<1.5),power:h||o&&!e.prev.power,alt:!1}}function Ef(i,e,t){let n=o=>o.y+o.h/2,s=[...e,t].filter(o=>n(o)>i.y+.3).sort((o,l)=>n(o)-n(l))[0]||t,r=Math.abs(i.x-s.x)<s.w/2+1.9,a=i.grounded&&r||!i.grounded&&i.vy<0&&i.y<n(s)-.1&&r;return{gx:s.x,jump:a}}function Am(i,e){return Math.abs(Math.atan2(Math.sin(i-e),Math.cos(i-e)))}function rb(i,e,t){let n=i.level,s=n.waveRun,r=i.players[0],a=i.players[1];i.synergy=!0;let o=r.bot?Tf(i,r):i.time-r.lastInput>.7?ai():r.input,l=a.bot?Tf(i,a):i.time-a.lastInput>.7?ai():a.input;for(let m of i.players)m.powerCd=Math.max(0,m.powerCd-e),m.powerAnim=Math.max(0,m.powerAnim-e),m.dashCd=Math.max(0,(m.dashCd||0)-e),m.dashAnim=Math.max(0,(m.dashAnim||0)-e),m.jumpBuf=Math.max(0,m.jumpBuf-e),m.stun=0,m.lantern=!1;a.bot&&l.jump&&!a.prev.jump&&(a.jumpBuf=.14),s.boost=Math.max(0,s.boost-e),s.knock=Math.max(0,s.knock-e),s.hp<100&&(s.hp=Math.min(100,s.hp+e*4.5));let h=1-Math.exp(-10*e);s.vz+=(l.z*8.4*t.speedMul-s.vz)*h,s.z=_t(s.z+s.vz*e,-4.3,4.3);let f=(7.1+_t(l.x,-.35,1)*1.45)*t.speedMul,c=s.knock>0?3.2:s.boost>0?f+3.1:f;if(s.x+=c*e,a.jumpBuf>0&&s.y<=.24&&(s.vy=10.6*t.springMul,a.jumpBuf=0,i.fx.spring++,i.sparks.push({x:s.x,y:s.y+.3,z:s.z,color:"#9cf6ff",ttl:.45})),(l.dash&&!a.prev.dash||l.alt&&!a.prev.alt)&&a.dashCd<=0&&(a.dashCd=.85,a.dashAnim=.28,s.boost=Math.max(s.boost,.72),i.fx.dash++),l.power&&!a.prev.power&&a.powerCd<=0){a.powerCd=.4,a.powerAnim=.36,a.stats.smashes++,s.boost=Math.max(s.boost,.65),s.y<=.24&&(s.vy=Math.max(s.vy,6.8)),i.fx.wave++,i.waves.push({x:s.x,y:s.y+.35,z:s.z,r:.5,maxR:4.3,ttl:.42}),i.sparks.push({x:s.x,y:s.y+.4,z:s.z,color:"#5ce8ff",ttl:.45});for(let m=s.attackers.length-1;m>=0;m--){let M=s.attackers[m];Math.hypot(M.x-s.x,M.z-s.z)<4.5&&(!M.armored||M.stunned?(s.attackers.splice(m,1),s.kos++,i.fx.ko++,a.stats.combos+=2,r.stats.combos++,i.sparks.push({x:M.x,y:M.y+.5,z:M.z,color:"#5ce8ff",ttl:.65}),ct(i,"Tidal Wake-Slam!","Splashdown! Smashed right off our wave!","tide",null)):(M.x+=3.6,M.stunned=!0,M.stunTimer=3.5))}}s.vy-=23*t.gravMul*e,s.y+=s.vy*e;let p=.15+Math.sin(i.time*4.5+s.x*.2)*.05;if(s.y<=p&&(s.y=p,s.vy=0),r.x=s.x-.86,r.y=s.y+.42,r.z=s.z-.34,r.vx=c*.35,r.vy=s.vy,r.vz=s.vz,r.grounded=s.y<=p+.08,a.x=s.x+.72,a.y=s.y+.34,a.z=s.z+.24,a.vx=c*.35,a.vy=s.vy,a.vz=s.vz,a.grounded=s.y<=p+.08,a.facing=Math.atan2(s.vz*.14,1),Math.random()<.45&&i.trails.push({x:s.x-1.5,y:s.y+.18,z:s.z+(Math.random()-.5)*1.1,color:"#7ef3ff",ttl:.26}),Math.hypot(o.x,o.z)>.16)s.aimAngle=Math.atan2(o.z,o.x);else{let m=s.obstacles.find(b=>b.kind==="buoy"&&!b.open&&b.x-s.x<19&&b.x>s.x)||s.attackers[0],M=m?Math.atan2(m.z-r.z,m.x-r.x):0,S=Math.atan2(Math.sin(M-s.aimAngle),Math.cos(M-s.aimAngle));s.aimAngle+=S*(1-Math.exp(-8*e))}if(r.facing=s.aimAngle,(o.dash&&!r.prev.dash||o.alt&&!r.prev.alt)&&r.dashCd<=0){r.dashCd=1.35,r.dashAnim=.28,i.fx.dash++,i.sparks.push({x:r.x,y:r.y+.9,z:r.z,color:"#ffe875",ttl:.55});for(let m of s.attackers)Math.hypot(m.x-s.x,m.z-s.z)<5.8&&(m.stunned=!0,m.stunTimer=3.8,m.x+=2.6)}if(o.power&&!r.prev.power&&r.powerCd<=0){r.powerCd=.23,r.powerAnim=.3,r.stats.nails++,i.fx.beam++;let m=r.x+Math.cos(s.aimAngle)*11.5,M=r.y+.85,S=r.z+Math.sin(s.aimAngle)*11.5,b=!1,v=s.obstacles.find(E=>E.kind==="buoy"&&!E.open);if(v&&v.x-s.x<22.5&&v.x-s.x>-3){let E=Math.atan2(v.z-r.z,v.x-r.x);Am(E,s.aimAngle)<.98&&(v.open=!0,m=v.x,M=4.1,S=v.z,b=!0,r.stats.combos+=2,i.sparks.push({x:m,y:M,z:S,color:"#ffe875",ttl:.75}),ct(i,"Solar Sea-Arch open!","Bullseye! Storm barrier's down \u2014 carve right through the arch, Tide!","lumen",null))}if(!b){let E=-1,w=1e9;for(let y=0;y<s.attackers.length;y++){let T=s.attackers[y],P=Math.hypot(T.x-r.x,T.z-r.z),N=Math.atan2(T.z-r.z,T.x-r.x),z=Am(N,s.aimAngle);if(P<19.5&&z<.98){let K=P+z*4.5+(T.stunned?4:0);K<w&&(w=K,E=y)}}if(E>=0){let y=s.attackers[E];m=y.x,M=y.y+.45,S=y.z,y.armored&&!y.stunned?(y.stunned=!0,y.stunTimer=4.5,r.stats.combos++,i.sparks.push({x:m,y:M,z:S,color:"#ffe875",ttl:.55}),s.kos<2&&ct(i,"Armored Crab superheated!","Flipped its brass shell! Ring WAVE to wake-slam it, Tide!","lumen",null)):(s.attackers.splice(E,1),s.kos++,i.fx.ko++,r.stats.combos+=2,i.sparks.push({x:m,y:M,z:S,color:"#ffe875",ttl:.65}),(s.kos===1||s.kos%4===0)&&ct(i,`Attacker downed! (${s.kos})`,"Got 'em! Keep carving toward the lighthouse, Tide!","lumen",null))}}i.beams.push({x0:r.x,y0:r.y+.78,z0:r.z,x1:m,y1:M,z1:S,ttl:.34}),i.sparks.push({x:m,y:M,z:S,color:"#ffe875",ttl:.35})}if(s.x<s.endX-15&&(s.spawnTimer-=e,s.spawnTimer<=0&&s.attackers.length<4)){s.spawnTimer=1.25;let m=s.nextId++,M=m%2===1,S=(m*1.618%1-.5)*6.8;s.attackers.push({id:m,kind:M?"skimmer":"torpedo",armored:!M&&m%4===0,x:s.x+17.5,y:M?2.45:.25,z:_t(S,-3.9,3.9),phase:m*1.3,stunned:!1,stunTimer:0})}for(let m=s.attackers.length-1;m>=0;m--){let M=s.attackers[m];if(M.stunned)M.stunTimer-=e,M.x+=c*.45*e,M.y=Math.max(.22,M.y-3.5*e),M.stunTimer<=0&&(M.stunned=!1);else if(M.kind==="skimmer"){M.x-=2.4*e,M.z+=_t(s.z-M.z,-2.5,2.5)*.85*e;let S=Math.max(0,M.x-s.x);M.y=1.05+Math.min(1.6,S*.11)+Math.sin(i.time*5.5+M.phase)*.22}else M.x-=1.8*e,M.z+=_t(s.z-M.z,-2.2,2.2)*.95*e,M.y=.24+Math.abs(Math.sin(i.time*6.2+M.phase))*.65;if(M.x<s.x-7.5){s.attackers.splice(m,1);continue}!M.stunned&&Math.hypot(M.x-s.x,M.z-s.z)<1.55&&Math.abs(M.y-(s.y+.5))<1.15&&(s.attackers.splice(m,1),s.knock=.5,s.hp=Math.max(25,s.hp-16),i.sparks.push({x:s.x,y:s.y+.7,z:s.z,color:"#ff4da6",ttl:.6}),ct(i,"Wave splashed!","Whoa, close hit! Beam those attackers before they dive on us, Lumie!","tide",null))}for(let m of s.obstacles)m.kind==="reef"&&!m.hit?Math.hypot(m.x-s.x,m.z-s.z)<m.r+.55&&s.y<1.05&&(m.hit=!0,s.knock=.55,s.vy=5.5,s.hp=Math.max(25,s.hp-15),i.sparks.push({x:m.x,y:.7,z:m.z,color:"#ff5c8a",ttl:.6}),ct(i,"Reef bump!","Watch the jagged reef! Carve around or tap JUMP to vault the crest!","tide",null)):m.kind==="buoy"&&!m.open&&s.x>=m.x-1.3&&(s.x=m.x-6.8,s.knock=.6,i.sparks.push({x:m.x-1,y:1.5,z:s.z,color:"#68e8ff",ttl:.65}),ct(i,"Storm-Arch locked!","Lumie! Shoot the golden Solar Buoy above the stone arch to drop the barrier!","tide",null));for(let m of n.motes||[])!m.taken&&Math.hypot(s.x-m.x,s.z-m.z)<2.45&&Math.abs(s.y+.6-m.y)<1.9&&(m.taken=!0,a.stats.combos++,r.stats.combos++,i.fx.mote++,i.sparks.push({x:m.x,y:m.y,z:m.z,color:"#ffe875",ttl:.45}));r.prev={...o},a.prev={...l},s.x>=s.endX&&(s.active=!1,s.done=!0,s.attackers=[],n.checkpoint={x:183,y:.6,z:0},r.x=182.6,r.y=.55,r.z=-1,r.vx=2.8,r.vy=3.2,r.vz=0,a.x=182.8,a.y=.55,a.z=1,a.vx=2.8,a.vy=3.2,a.vz=0,i.waves.push({x:181.5,y:.3,z:s.z,r:.8,maxR:4.6,ttl:.42}),i.fx.wave++,ct(i,"Lighthouse Shore reached!","What a wave-run! We made it across the strait \u2014 into the Star-Shard Portal!","tide",null))}function ab(i){var t;let e=[];for(let n of i.level.platforms)n.active!==!1&&e.push({x:n.x,y:n.y,z:n.z,w:n.w,h:n.h,d:n.d});for(let n of i.nails)n.pinned&&((t=n.targetId)!=null&&t.startsWith("peg-"))&&e.push({x:n.x,y:n.y-.12,z:n.z,w:1.75,h:.24,d:1.45});return e}function Dm(i,e=1/60){var f;if(i.paused)return;e=_t(e,0,1/30),i.time+=e;let t=Xc[i.variant]||Xc.coastal;for(let c of[i.beams,i.waves,i.trails,i.pings,i.sparks])for(let d=c.length-1;d>=0;d--)c[d].ttl-=e,c[d].maxR&&(c[d].r=c[d].maxR*(1-Math.max(0,c[d].ttl)/.42)),c[d].ttl<=0&&c.splice(d,1);if(i.phase==="chapterClear"){i.phaseTime-=e,i.phaseTime<=0&&QM(i,i.chapter+1);return}if(i.phase==="victory"){i.phaseTime+=e;return}let n=i.level;n.liftTimer>0&&(n.liftTimer=Math.max(0,n.liftTimer-e));let s=i.players.find(c=>c.role==="stitch");for(let c of n.platforms)c.kind==="float"&&(c.active=n.liftTimer>0),c.dark&&(c.active=!!c.lit||!!(s!=null&&s.lantern)&&Math.hypot(c.x-s.x,c.z-s.z)<(n.lanternRadius||4.2));let r=ab(i);for(let c of n.gears||[])c.angle+=c.speed*e;for(let c of n.latches)!c.pinned&&!c.locked&&(c.phase+=e*2.2);for(let c of n.seesaws)c.cooldown=Math.max(0,c.cooldown-e),c.tilt*=Math.exp(-6*e);let a=i.players[0],o=i.players[1],l=n.waveRun;if(l&&!l.done&&!l.active&&n.goal.unlocked&&Math.max(a.x,o.x)>=71&&Math.min(a.x,o.x)>=65&&(l.active=!0,l.x=l.startX,l.y=.16,l.z=0,i.waves.push({x:l.x,y:.25,z:0,r:.6,maxR:4.2,ttl:.42}),i.fx.wave++,ct(i,"Ride the Tidal Wave!","Hop aboard my Tidal Crest, Lumie! I'll steer the swells \u2014 beam any storm attackers off our wave!","tide",null)),l!=null&&l.active){rb(i,e,t);return}i.synergy=Math.hypot(a.x-o.x,a.z-o.z)<4.2&&Math.abs(a.y-o.y)<2.5;let h=6.6*t.speedMul*(i.synergy?1.12:1);for(let c of n.enemies||[])c.state==="patrol"?(c.x+=c.vx*e,c.x>=c.maxX&&(c.x=c.maxX,c.vx=-Math.abs(c.vx)),c.x<=c.minX&&(c.x=c.minX,c.vx=Math.abs(c.vx)),c.facing=c.vx>=0?0:Math.PI):c.state==="stunned"?(c.timer-=e,c.timer<=0&&(c.state="patrol")):c.state==="ko"&&(c.timer-=e,c.timer<=0&&(c.state="patrol",c.x=(c.minX+c.maxX)/2));for(let c of i.players){let d=i.players.find(v=>v!==c),p=c.bot?sb(i,c):i.time-c.lastInput>.7?ai():c.input;c.stun=Math.max(0,(c.stun||0)-e),c.bubble=Math.max(0,(c.bubble||0)-e),c.stun>0&&(p=ai()),c.role==="stitch"&&((f=n.bells)!=null&&f.length)?(c.lanternHold=p.power&&c.grounded?c.lanternHold+e:p.power&&c.lantern?c.lanternHold:0,c.lantern=c.lanternHold>.3):(c.lantern=!1,c.lanternHold=0),c.powerCd=Math.max(0,c.powerCd-e),c.powerAnim=Math.max(0,c.powerAnim-e),c.dashCd=Math.max(0,(c.dashCd||0)-e),c.dashAnim=Math.max(0,(c.dashAnim||0)-e),c.coyote=c.grounded?.12:Math.max(0,c.coyote-e),c.jumpBuf=Math.max(0,c.jumpBuf-e),c.bot&&p.jump&&!c.prev.jump&&(c.jumpBuf=.14);let x=Math.hypot(p.x,p.z)>.15;if(x&&(c.facing=Math.atan2(p.z,p.x)),!c.lantern&&(p.dash&&!c.prev.dash||p.alt&&!c.prev.alt&&(x||!c.grounded))&&c.dashCd<=0&&(c.dashCd=i.synergy?.38:.52,c.dashTimer=.17,c.dashAnim=.26,c.dashDx=Math.cos(c.facing),c.dashDz=Math.sin(c.facing),c.vy=Math.max(c.vy,1.5),i.fx.dash++,i.synergy&&i.sparks.push({x:c.x,y:c.y+.5,z:c.z,color:"#68ffcf",ttl:.45}),i.variant==="neon"&&i.synergy&&(c.vy=7.5,c.dashTimer=.22)),c.dashTimer>0)c.dashTimer-=e,c.vx=c.dashDx*15.8*t.speedMul,c.vz=c.dashDz*15.8*t.speedMul,i.trails.push({x:c.x,y:c.y+.45,z:c.z,color:c.color,ttl:.24});else{let v=1-Math.exp((c.grounded?-16:-4.5)*e),E=c.lantern?h*.45:h;c.vx+=(p.x*E-c.vx)*v,c.vz+=(p.z*E-c.vz)*v}let m=n.boss;if(m&&m.suctionActive&&m.state==="sweep"&&c.dashTimer<=0){let v=m.x-c.x,E=m.z-c.z,w=Math.hypot(v,E);if(w>1.6&&w<11){let y=(1.4+(3-m.hp)*.55)*e;c.vx+=v/w*y*2.2,c.vz+=E/w*y*2.2}}if(c.lantern&&(c.jumpBuf=0),c.jumpBuf>0&&(c.coyote>0||c.canDoubleJump)){let v=c.coyote<=0;v&&(c.canDoubleJump=!1),c.vy=v?Math.max(c.vy,7):10.4,c.grounded=!1,c.coyote=0,c.jumpBuf=0}if(p.power&&!c.prev.power&&(c.role==="stitch"?nb(i,c):ib(i,c)),c.role==="stitch"){let v=p.alt&&!x&&c.grounded,E=c.recallHold;if(c.recallHold=v?c.recallHold+e:0,v&&E<.6&&c.recallHold>=.6&&i.nails.length){let w=y=>i.players.some(T=>T!==c&&T.grounded&&Math.abs(T.x-y.x)<1.2&&Math.abs(T.z-y.z)<1&&Math.abs(T.y-y.y)<.3);i.nails=i.nails.filter(w),ct(i,"Prisms recalled!","Light-Prisms recalled!","lumen","ch2_recall")}}p.alt&&!c.prev.alt&&!x&&c.grounded&&(c.role==="stitch"||(i.pings.push({x:c.x,y:c.y+1.3,z:c.z,color:c.color,ttl:1.8}),ct(i,`${c.name}: Over here!`,null,"tide","tide_ping")));let M=c.y;c.x+=c.vx*e,c.z=_t(c.z+c.vz*e,-5.2,5.2),c.dashTimer<=0&&(c.vy-=24*t.gravMul*e),c.y+=c.vy*e,c.grounded=!1;for(let v of n.crates)!v.broken&&v.id==="saltTut"&&Math.abs(c.x-v.x)<1.1&&c.y<4.8&&c.x<v.x&&(c.x=v.x-1.1);for(let v of n.walls||[]){if(!tb(v,c)||c.y>v.y+v.h||c.y+1.2<v.y)continue;let E=v.w/2+.3-Math.abs(c.x-v.x),w=v.d/2+.3-Math.abs(c.z-v.z);E>0&&w>0&&(E<w?(c.x+=Math.sign(c.x-v.x||-1)*E,c.vx=0):(c.z+=Math.sign(c.z-v.z||1)*w,c.vz=0))}let S=n.boss;if(S&&S.state!=="defeated"&&c.y<S.coreY-.3){let v=c.x-S.x,E=c.z-S.z,w=Math.hypot(v,E);if(w<1.3){let y=w>.01?1.3/w:0;c.x=S.x+(w>.01?v*y:1.3),c.z=S.z+E*y}}if(d&&Math.abs(c.y-d.y)<.9){let v=c.x-d.x,E=c.z-d.z,w=Math.hypot(v,E);if(w<.6){let y=(.6-w)/2,T=w>.01?v/w:c.role==="stitch"?-1:1,P=w>.01?E/w:0;c.x+=T*y,c.z+=P*y}}for(let v of r){let E=v.y+v.h/2;Math.abs(c.x-v.x)<=v.w/2+.28&&Math.abs(c.z-v.z)<=v.d/2+.28&&c.vy<=0&&M>=E-.35&&c.y<=E&&(c.y=E,c.vy=0,c.grounded=!0,c.canDoubleJump=!0)}for(let v of n.gears||[]){let E=v.y+.22;if(Math.hypot(c.x-v.x,c.z-v.z)<=v.r+.25&&c.vy<=0&&M>=E-.38&&c.y<=E){c.y=E,c.vy=0,c.grounded=!0,c.canDoubleJump=!0;let y=c.x-v.x,T=c.z-v.z,P=v.speed*e;c.x=v.x+y*Math.cos(P)-T*Math.sin(P),c.z=_t(v.z+y*Math.sin(P)+T*Math.cos(P),-5.2,5.2)}}!c.grounded&&c.vy<-1&&d&&Math.hypot(c.x-d.x,c.z-d.z)<.75&&c.y>d.y+.5&&c.y<d.y+1.35&&(c.vy=10.4*1.28*t.springMul,c.canDoubleJump=!0,i.fx.spring++,i.sparks.push({x:c.x,y:c.y,z:c.z,color:"#68ffcf",ttl:.4}));for(let v of n.motes||[]){let E=i.synergy?2.2:1.35;!v.taken&&Math.hypot(c.x-v.x,c.z-v.z)<E&&Math.abs(c.y+.5-v.y)<1.6&&(v.taken=!0,c.stats.combos++,i.variant==="neon"&&(c.dashCd=0),i.fx.mote++,i.sparks.push({x:v.x,y:v.y,z:v.z,color:"#ffe875",ttl:.45}))}for(let v of n.enemies||[]){if(v.state==="ko"||v.state==="hidden")continue;let E=Math.hypot(c.x-v.x,c.z-v.z);if(E<1.05&&Math.abs(c.y-v.y)<1.25){let w=c.vy<-1.2&&M>v.y+.55;if(c.dashTimer>0)v.state==="stunned"||i.variant==="crafted"?(v.state="ko",v.timer=9,c.stats.combos+=2,i.fx.ko++):(v.state="stunned",v.timer=5,c.stats.combos++),i.sparks.push({x:v.x,y:v.y+.6,z:v.z,color:c.color,ttl:.55});else if(w)c.vy=10.4*1.18*t.springMul,c.canDoubleJump=!0,v.state==="stunned"||i.variant==="crafted"?(v.state="ko",v.timer=9,c.stats.combos+=2,i.fx.ko++):(v.state="stunned",v.timer=5,c.stats.combos++),i.fx.spring++,i.sparks.push({x:v.x,y:v.y+.6,z:v.z,color:"#68ffcf",ttl:.5});else if(v.state==="patrol"){let y=E>.05?(c.x-v.x)/E:-1,T=E>.05?(c.z-v.z)/E:0;c.vx=y*5.8,c.vz=T*5.8,c.vy=5.2,c.grounded=!1}}}for(let v of n.springs)Math.hypot(c.x-v.x,c.z-v.z)<v.r&&Math.abs(c.y-v.y)<.85&&c.vy<=1&&(c.vy=(v.power||14.8)*t.springMul,c.grounded=!1,c.canDoubleJump=!1,i.fx.spring++,i.sparks.push({x:v.x,y:v.y+.3,z:v.z,color:"#68f0ff",ttl:.45}));for(let v of n.switches)if(!v.triggered&&Math.hypot(c.x-v.x,c.z-v.z)<v.r&&Math.abs(c.y-v.y)<1.2){v.triggered=!0;let E=n.platforms.find(w=>w.id===v.opens);E&&(E.active=!0),ct(i,"Walkway lowered!","Tower bell rung! The walkway is down \u2014 let's unlock the Solar Sea-Gate together!","lumen","ch1_walkway")}let b=(n.noCheckpoint||[]).some(([v,E])=>c.x>v&&c.x<E)||d&&d.x<c.x-8;c.grounded&&c.y<1.5&&c.x>n.checkpoint.x+6&&!b&&(n.checkpoint={x:c.x,y:c.y+.5,z:_t(c.z,-1.8,1.8)}),c.y<-5.5&&(c.stats.falls++,c.x=n.checkpoint.x,c.y=n.checkpoint.y+1,c.z=_t((n.checkpoint.z||0)+(c.role==="stitch"?-.9:.9),-2.4,2.4),c.vx=c.vy=c.vz=0),c.prev={...p}}let u=n.boss;if(u&&u.state!=="defeated"){if(u.state==="sweep"){if(u.angle=Math.sin(i.time*(1.2+(3-u.hp)*.45))*.9,u.suctionActive=!0,u.strikeTimer-=e,u.strikeTimer<=0&&!u.big){u.strikeTimer=Math.max(1.8,3.4-(3-u.hp)*.65),u.strikeCount=(u.strikeCount||0)+1;let c=Math.floor(i.time)%2,d=i.players[c];u.strikeCount%3===0?(u.big={target:c,x:d.x,z:d.z,r:2.4,ttl:2.4},ct(i,`Big strike on ${d.role==="stitch"?"Lumen":"Tide"}!`,d.role==="stitch"?"Lumen, it's charging at you! Tide \u2014 bubble or beam, quick!":"It's aiming at Tide! Lumen, blind it \u2014 or Tide, bubble up!","boss",null)):u.hazards.push({x:_t(d.x,-8,8),z:_t(d.z,-1,4.5),r:1.5,ttl:1.35,struck:!1})}}else u.stateTimer-=e,u.stateTimer<=0&&(u.state="sweep",u.suctionActive=!0,i.nails=i.nails.filter(c=>c.targetId!=="boss-latch"));if(u.big){let c=u.big,d=i.players[c.target];c.ttl-=e,c.ttl>.8&&(c.x=d.x,c.z=d.z),c.ttl<=0&&(u.big=null,d.bubble>0?(i.sparks.push({x:d.x,y:d.y+.8,z:d.z,color:"#5ce8ff",ttl:.6}),ct(i,"Blocked!","The bubble held!","tide",null)):Math.hypot(d.x-c.x,d.z-c.z)<c.r&&d.y<1.6&&(d.stun=1.6,d.vy=7.5,d.vz=5.5,u.hp<u.maxHp&&u.state==="sweep"&&u.hp++,i.sparks.push({x:c.x,y:.4,z:c.z,color:"#ff466e",ttl:.7}),ct(i,"Direct hit!","HA! The storm feeds on your mistakes!","boss",null)))}for(let c=u.hazards.length-1;c>=0;c--){let d=u.hazards[c];if(d.ttl-=e,d.ttl<=.25&&!d.struck){d.struck=!0,i.sparks.push({x:d.x,y:.4,z:d.z,color:"#68e8ff",ttl:.4});for(let p of i.players)Math.hypot(p.x-d.x,p.z-d.z)<d.r&&p.y<1.2&&(p.vy=6.5,p.vz=4.5)}d.ttl<=0&&u.hazards.splice(c,1)}}i.chapter<3&&n.goal.unlocked&&i.players.every(d=>Math.hypot(d.x-n.goal.x,d.z-n.goal.z)<n.goal.r+1.5)&&(i.phase="chapterClear",i.phaseTime=2.6,ct(i,`Chapter ${i.chapter} Complete!`,i.chapter===1?"Star-Shard secured! Higher up the lighthouse we go!":"Two shards down \u2014 only Tempest-9 left at the Storm Crown!","lumen",i.chapter===1?"ch1_clear":"ch2_clear"))}function qc(i){return{kind:"coop",variant:i.variant||"coastal",synergy:!!i.synergy,phase:i.phase,paused:!!i.paused,time:i.time,chapter:i.chapter,chapterTitle:i.chapterTitle,story:i.story,speaker:i.speaker,voiceId:i.voiceId,event:i.event,call:i.call,objective:eb(i),players:i.players.map(({id:e,name:t,role:n,color:s,bot:r,x:a,y:o,z:l,vx:h,vy:u,vz:f,facing:c,grounded:d,powerAnim:p,dashAnim:x,stats:g,stun:m,bubble:M,lantern:S})=>({id:e,name:t,role:n,color:s,bot:r,x:a,y:o,z:l,vx:h,vy:u,vz:f,facing:c,grounded:d,powerAnim:p,dashAnim:x||0,stats:{...g},stun:m||0,bubble:M||0,lantern:!!S})),level:{platforms:i.level.platforms.map(e=>({...e})),crystals:(i.level.crystals||[]).map(e=>({...e})),plates:i.level.plates.map(e=>({...e})),seesaws:i.level.seesaws.map(e=>({...e})),switches:i.level.switches.map(e=>({...e})),latches:i.level.latches.map(e=>({...e})),springs:i.level.springs.map(e=>({...e})),crates:i.level.crates.map(e=>({...e})),gears:(i.level.gears||[]).map(e=>({...e})),motes:(i.level.motes||[]).map(e=>({...e})),enemies:(i.level.enemies||[]).map(e=>({...e})),pegSockets:(i.level.pegSockets||[]).map(e=>({...e})),pegWall:i.level.pegWall?{...i.level.pegWall}:null,goal:{...i.level.goal},walls:(i.level.walls||[]).map(e=>({...e})),pumps:(i.level.pumps||[]).map(e=>({...e})),pool:i.level.pool?{...i.level.pool}:null,liftTimer:i.level.liftTimer||0,liftTime:i.level.liftTime||0,mirrorRig:i.level.mirrorRig?{...i.level.mirrorRig,mirrors:i.level.mirrorRig.mirrors.map(e=>({...e})),lock:{...i.level.mirrorRig.lock},storm:{...i.level.mirrorRig.storm}}:null,bells:(i.level.bells||[]).map(e=>({...e,lights:[...e.lights]})),lanternRadius:i.level.lanternRadius||0,waveRun:i.level.waveRun?{...i.level.waveRun,obstacles:i.level.waveRun.obstacles.map(e=>({...e})),attackers:i.level.waveRun.attackers.map(e=>({...e}))}:null,boss:i.level.boss?{...i.level.boss,big:i.level.boss.big?{...i.level.boss.big}:null,hazards:i.level.boss.hazards.map(e=>({...e}))}:null},nails:i.nails.map(e=>({...e})),beams:i.beams.map(e=>({...e})),waves:i.waves.map(e=>({...e})),trails:(i.trails||[]).map(e=>({...e})),pings:i.pings.map(e=>({...e})),sparks:i.sparks.map(e=>({...e})),fx:{...i.fx}}}(function(i){if(i.document&&i.document.head){var e=i.document.createElement("style");e.textContent='[data-game-input],[data-game-input] *{-webkit-user-select:none!important;user-select:none!important;-webkit-touch-callout:none!important;-webkit-user-drag:none}[data-game-input] input,[data-game-input] textarea,[data-game-input] select,[data-game-input] [contenteditable="true"]{-webkit-user-select:text!important;user-select:text!important;-webkit-touch-callout:default!important}',i.document.head.appendChild(e)}function t(o,l){if(!o)return function(){};o.setAttribute("data-game-input","true");var h=o.ownerDocument||i.document,u=!1;function f(x){var g=x&&x.nodeType===3?x.parentElement:x;return!!(g&&g.closest&&g.closest('input,textarea,select,[contenteditable]:not([contenteditable="false"])'))}function c(){if(!u){var x=h.defaultView&&h.defaultView.getSelection?h.defaultView.getSelection():null;if(!(!x||x.isCollapsed||f(x.anchorNode)||f(x.focusNode))&&!(!o.contains(x.anchorNode)&&!o.contains(x.focusNode))){u=!0;try{x.removeAllRanges(),l()}finally{u=!1}}}}function d(x){f(x.target)||x.preventDefault()}for(var p=0;p<3;p++)o.addEventListener(["selectstart","dragstart","contextmenu"][p],d,!0);return o.addEventListener("pointerdown",c,!0),h.addEventListener("selectionchange",c),function(){for(var x=0;x<3;x++)o.removeEventListener(["selectstart","dragstart","contextmenu"][x],d,!0);o.removeEventListener("pointerdown",c,!0),h.removeEventListener("selectionchange",c),o.removeAttribute("data-game-input")}}function n(o){var l=Math.min(1,Math.abs(o));return l<=.06?0:Math.sign(o)*Math.pow((l-.06)/.94,1.2)}function s(o,l,h,u){var f=o-h.x,c=l-h.y,d=Math.hypot(f,c);if(d>u){var p=1-u/d;h.x+=f*p,h.y+=c*p,f*=u/d,c*=u/d,d=u}var x=n(d/u),g=d?x/d:0;return{dx:f,dy:c,x:f*g,y:c*g}}function r(o,l,h){var u=null,f=1/0;return o.forEach(function(c){if(!(c.disabled||c.hidden)){var d=c.getBoundingClientRect();if(!(!d.width||!d.height)){var p=Math.pow((l-d.left-d.width/2)/d.width,2)+Math.pow((h-d.top-d.height/2)/d.height,2);p<f&&(f=p,u=c)}}}),u}function a(o,l){if(!o)return function(){};var h=function(u){if(!(u.button!=null&&u.button!==0)&&!l.some(function(d){return d===u.target||d.contains(u.target)})){var f=r(l,u.clientX,u.clientY);if(f){u.preventDefault(),u.stopPropagation();var c;try{c=new PointerEvent("pointerdown",{bubbles:!0,cancelable:!0,pointerId:u.pointerId,pointerType:u.pointerType,isPrimary:u.isPrimary,clientX:u.clientX,clientY:u.clientY,button:u.button,buttons:u.buttons})}catch(d){c=new Event("pointerdown",{bubbles:!0,cancelable:!0}),["pointerId","pointerType","isPrimary","clientX","clientY","button","buttons"].forEach(function(p){Object.defineProperty(c,p,{value:u[p]})})}f.dispatchEvent(c)}}};return o.addEventListener("pointerdown",h),function(){o.removeEventListener("pointerdown",h)}}i.CPThumb={curve:n,sample:s,closest:r,fillActionGaps:a,protect:t}})(globalThis);function Yc(i){var p,x,g,m,M,S,b,v,E,w,y,T,P,N;if(!i||!i.connected)return null;let e=i.buttons||[],t=i.axes||[],n=Number(t[0]||0),s=Number(t[1]||0),r=Math.hypot(n,s);r<.17?(n=0,s=0):r>1&&(n/=r,s/=r);let a=+!!((p=e[15])!=null&&p.pressed)-+!!((x=e[14])!=null&&x.pressed),o=+!!((g=e[13])!=null&&g.pressed)-+!!((m=e[12])!=null&&m.pressed);(a||o)&&(n=a,s=o);let l=!!((M=e[0])!=null&&M.pressed),h=!!((S=e[2])!=null&&S.pressed||(b=e[7])!=null&&b.pressed||((v=e[7])==null?void 0:v.value)>.35),u=!!((E=e[1])!=null&&E.pressed||(w=e[5])!=null&&w.pressed),f=!!((y=e[3])!=null&&y.pressed||(T=e[6])!=null&&T.pressed||((P=e[6])==null?void 0:P.value)>.35),c=!!((N=e[4])!=null&&N.pressed),d=Math.abs(n)>.01||Math.abs(s)>.01||l||h||u||f||c;return{x:n,z:s,jump:l,power:h,dash:u,alt:f,swap:c,active:d}}function Nm(i=70,e=.5,t=.35){var n,s;try{let r=navigator.getGamepads?navigator.getGamepads():[];for(let a of r||[])(s=(n=a==null?void 0:a.vibrationActuator)==null?void 0:n.playEffect)==null||s.call(n,"dual-rumble",{startDelay:0,duration:i,strongMagnitude:e,weakMagnitude:t}).catch(()=>{})}catch(r){}}function Um(i,{pauseButton:e=!1,onSwap:t=null,onVariant:n=null}={}){let s=H=>document.getElementById(H),r={x:0,z:0},a=new Set,o=new Set,l=[],h=[],u=!0,f="stitch",c=!1,d="coastal",p=!1,x=!1,g={" ":"jump",j:"power",k:"alt",shift:"dash"},m=(H,ie,J,Ie)=>{H.addEventListener(ie,J,Ie),h.push(()=>H.removeEventListener(ie,J,Ie))};function M(){let H=Number(o.has("d")||o.has("arrowright"))-Number(o.has("a")||o.has("arrowleft")),ie=Number(o.has("s")||o.has("arrowdown"))-Number(o.has("w")||o.has("arrowup"));!H&&!ie&&(H=r.x,ie=r.z);let J=null;try{let U=navigator.getGamepads?navigator.getGamepads():null;U&&U[0]&&(J=Yc(U[0]))}catch(U){}J?(J.swap&&!p&&t&&t(),p=J.swap,J.active&&(x=!0),!H&&!ie&&(J.x||J.z)&&(H=J.x,ie=J.z)):p=!1;let Ie={t:"coop:input",x:u?H:0,z:u?ie:0,jump:!1,power:!1,alt:!1,dash:!1};if(u){for(let U of["jump","power","alt"])Ie[U]=a.has(U);for(let[U,q]of Object.entries(g))o.has(U)&&(Ie[q]=!0);J&&(J.jump&&(Ie.jump=!0),J.power&&(Ie.power=!0),J.dash&&(Ie.dash=!0),J.alt&&(Ie.alt=!0))}return Ie}let S=(H=!1)=>{c||i(H?{...M(),reset:!0}:M())},b=0;function v(H,ie,J,Ie){let U=null,q=!1;function se(){if(U===null)return!1;let j=U;U=null,q=!1,Ie();try{H.releasePointerCapture(j)}catch(ye){}return!0}m(H,"pointerdown",j=>{if(!(U!==null||!u||H.disabled)){j.preventDefault(),U=j.pointerId;try{H.setPointerCapture(U),q=!0}catch(ye){}ie(j),b=performance.now(),S()}}),m(H,"pointermove",j=>{if(j.pointerId===U){if(j.pointerType==="mouse"&&j.buttons===0){se()&&S();return}if(J){j.preventDefault(),J(j);let ye=performance.now();ye-b>=33&&(b=ye,S())}}});let ce=j=>{j.pointerId===U&&se()&&S()};for(let j of["pointerup","pointercancel"])m(window,j,ce,!0);m(H,"lostpointercapture",ce),l.push({release:se,check(){U!==null&&q&&H.hasPointerCapture&&!H.hasPointerCapture(U)&&se()&&S()}})}let E=s("move"),w=E.querySelector(".stick-base"),y=E.querySelector(".stick-knob"),T={x:0,y:0},P=48;v(E,H=>{let ie=E.getBoundingClientRect();T.x=H.clientX,T.y=H.clientY,P=Math.min(64,Math.max(44,ie.width*.24)),r.x=r.z=0,w.style.left=T.x-ie.left+"px",w.style.top=T.y-ie.top+"px"},H=>{let ie=globalThis.CPThumb.sample(H.clientX,H.clientY,T,P),J=E.getBoundingClientRect();r.x=ie.x,r.z=ie.y,w.style.left=T.x-J.left+"px",w.style.top=T.y-J.top+"px",y.style.transform=`translate(${ie.dx}px,${ie.dy}px)`},()=>{r.x=r.z=0,y.style.transform="",w.style.left="50%",w.style.top="50%"});for(let H of document.querySelectorAll("[data-action]")){let ie=H.dataset.action;v(H,()=>{var J;a.add(ie),H.classList.add("held");try{(J=navigator.vibrate)==null||J.call(navigator,8)}catch(Ie){}},null,()=>{a.delete(ie),H.classList.remove("held")})}let z=globalThis.CPThumb.fillActionGaps(s("controls").querySelector(".actions"),[...document.querySelectorAll("[data-action]")]),K=()=>{l.forEach(H=>H.release()),a.clear(),r.x=r.z=0},$=(H=!0)=>{K(),o.clear();for(let ie of document.querySelectorAll("[data-action]"))ie.classList.remove("held");S(H)},X=globalThis.CPThumb.protect(s("controls"),()=>$(!0));for(let H of["blur","pagehide","resize","orientationchange"])m(window,H,()=>$(!0));for(let H of["touchend","touchcancel"])m(window,H,ie=>{var J;(J=ie.touches)!=null&&J.length||(K(),S(!1))},!0);m(document,"visibilitychange",()=>{document.hidden&&$(!0)});let ne=["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"," ","j","k","shift","v","tab","r"];function te(H,ie){if(ie&&H.repeat)return;let J=H.key.toLowerCase();if(!(!u||!ne.includes(J))){if(H.preventDefault(),J==="tab"){ie&&t&&t();return}if(J==="v"){ie&&n&&n();return}if(J==="r"){ie&&$(!0);return}ie?o.add(J):o.delete(J),S()}}m(window,"keydown",H=>te(H,!0)),m(window,"keyup",H=>te(H,!1));let le=setInterval(()=>{u&&!document.hidden&&(l.forEach(H=>H.check()),S())},100),fe="",_e=()=>{var H;if(!c){if(u&&!document.hidden&&navigator.getGamepads){let ie=(H=navigator.getGamepads())==null?void 0:H[0],J=Yc(ie);if(J&&(J.active||x)){let Ie=`${J.x.toFixed(2)},${J.z.toFixed(2)},${+J.jump}${+J.power}${+J.dash}${+J.alt}${+J.swap}`;Ie!==fe&&(fe=Ie,S()),J.active||(x=!1)}}typeof requestAnimationFrame=="function"&&requestAnimationFrame(_e)}};typeof requestAnimationFrame=="function"&&requestAnimationFrame(_e);let Me=s("controls").querySelector(".control-head"),xe=document.createElement("button");xe.type="button",xe.textContent="Style: Coastal",xe.hidden=!0;let st=["coastal","neon","crafted"];xe.onclick=()=>{let H=st[(st.indexOf(d)+1)%st.length];i({t:"coop:variant",variant:H})},Me.appendChild(xe);let ft=document.createElement("button");ft.textContent="End",ft.hidden=!0,ft.onclick=()=>{$(!0),i({t:"coop:quit"})},Me.appendChild(ft);let Ye=e?document.createElement("button"):null;return Ye&&(Ye.type="button",Ye.textContent="Pause",Ye.onclick=()=>{$(!0),i({t:"game:pause",paused:!0})},Me.appendChild(Ye)),{reset:$,update(H,ie){var ce,j;let J=H.players.find(ye=>ye.id===(ie==null?void 0:ie.id)),Ie=!!J&&!J.bot&&!H.paused;u&&!Ie&&$(!0),u=Ie,f=(J==null?void 0:J.role)||"stitch",d=H.variant||"coastal";let U={coastal:"Coastal",neon:"Neon",crafted:"Crafted"};xe.textContent=`Style: ${U[d]||"Coastal"}`,xe.hidden=!(ie!=null&&ie.isHost),ft.hidden=!(ie!=null&&ie.isHost),Ye&&(Ye.disabled=!u),s("controls").classList.toggle("spectator",!u);let q=f==="stitch",se=!!((j=(ce=H.level)==null?void 0:ce.waveRun)!=null&&j.active);s("identity").textContent=J?q?`${J.name} \xB7 LUMEN (SUN-BEAM)`:`${J.name} \xB7 TIDE (TIDAL BELL)`:"SPECTATING \xB7 2 PLAYERS MAX",s("roleHint").textContent=se?q?"AIM 360\xB0 TURRET \xB7 BEAM ATTACKERS!":"STEER WAVE \xB7 JUMP REEFS \xB7 WAVE SLAM!":q?"BEAM CRYSTALS/ENEMIES \xB7 MOVE+DASH":"WAVE ICE/ENEMIES \xB7 MOVE+DASH",s("power").textContent=q?"BEAM":"WAVE",s("power").classList.toggle("patch",!q),s("alt").textContent=se?q?"SOLAR FLARE":"SURGE BOOST":q?"DASH / RECALL":"DASH / PING"},stop(){c||($(!0),c=!0,X(),z(),clearInterval(le),h.forEach(H=>H()),xe.remove(),ft.remove(),Ye==null||Ye.remove())}}}function zm({voiceUrl:i=null}={}){let e=null,t=null,n=null,s=null,r=null,a=null,o=null,l=null,h=null,u=null,f=null,c=null,d=!1,p=null,x="explore",g=0,m=new Map,M=new Map,S=null,b=null,v=null,E=null,w=null,y=!1,T=0,P=0,N=null,z=null,K=new Map,$=.3,X=3,ne=8,te=(R,D)=>/_(intro|clear|victory)$/.test(R||"")?3:D==="boss"?2:1;function le(R,D,k){var W;if(!e||!D)return;let ee=e.currentTime,B=te(R,k);if(!(ee-((W=K.get(R))!=null?W:-99)<ne)){if(ee>=T||B>P){_e(R,D,k,B);return}(!N||B>=N.prio)&&(N={id:R,buf:D,speaker:k,prio:B,at:ee}),z&&clearTimeout(z),z=setTimeout(fe,Math.max(50,(T+$-ee)*1e3))}}function fe(){z=null;let R=N;N=null,!(!R||!e||e.currentTime-R.at>X)&&le(R.id,R.buf,R.speaker)}function _e(R,D,k,ee){K.set(R,e.currentTime),P=ee,T=e.currentTime+D.duration,N&&N.prio<=ee&&(N=null),St(D,k)}let Me=null,xe=0,st=[587.33,0,659.25,739.99,880,0,739.99,659.25,587.33,493.88,440,0,493.88,587.33,659.25,0,739.99,0,880,987.77,880,739.99,659.25,0,587.33,659.25,493.88,440,369.99,440,587.33,0],ft=[293.66,369.99,440,587.33,293.66,369.99,440,554.37,220,329.63,440,554.37,220,329.63,440,659.25,246.94,369.99,493.88,587.33,246.94,369.99,440,587.33,196,293.66,392,493.88,220,329.63,369.99,440],Ye=[[146.83,220,293.66,369.99],[110,164.81,220,277.18],[123.47,185,246.94,293.66],[98,146.83,196,246.94]],H=[739.99,0,659.25,587.33,493.88,0,587.33,659.25,739.99,880,987.77,0,880,739.99,659.25,0,587.33,0,739.99,659.25,554.37,0,493.88,440,493.88,587.33,739.99,0,659.25,554.37,493.88,0],ie=[[123.47,185,246.94,369.99],[98,146.83,246.94,369.99],[146.83,220,329.63,369.99],[110,164.81,277.18,329.63]],J=[293.66,349.23,440,0,466.16,440,349.23,329.63,293.66,0,261.63,293.66,349.23,329.63,261.63,220,293.66,440,587.33,0,523.25,466.16,440,392,440,466.16,440,349.23,329.63,261.63,293.66,0],Ie=[73.42,73.42,146.83,73.42,87.31,87.31,130.81,110,58.27,58.27,116.54,58.27,65.41,65.41,82.41,110];function U(R,D=1.75,k=2.6){let ee=R.sampleRate,B=Math.floor(ee*D),W=R.createBuffer(2,B,ee);for(let he=0;he<2;he++){let Ee=W.getChannelData(he);for(let pe=0;pe<B;pe++){let me=Math.pow(1-pe/B,k);Ee[pe]=(Math.random()*2-1)*me}}return W}function q(){if(!e||!h||u)return;let R=(k,ee,B,W)=>{let he=e.createBufferSource();he.buffer=h,he.loop=!0;let Ee=e.createBiquadFilter();Ee.type="bandpass",Ee.frequency.value=ee,Ee.Q.value=.65;let pe=e.createGain();pe.gain.value=.55;let me=e.createOscillator();me.type="sine",me.frequency.value=k;let ze=e.createGain();return ze.gain.value=190,me.connect(ze).connect(Ee.frequency),he.connect(Ee).connect(pe),ce(pe,o,B),he.start(e.currentTime,W),me.start(),{src:he,flt:Ee,lfo:me}},D=R(.12,340,-.45,0);R(.16,410,.45,1.3),u=D.src,f=D.flt,c=D.lfo}function se(){if(!e){let R=window.AudioContext||window.webkitAudioContext;if(!R)return!1;e=new R,n=e.createDynamicsCompressor(),n.threshold.value=-14,n.knee.value=18,n.ratio.value=4,n.attack.value=.006,n.release.value=.18,t=e.createGain(),t.gain.value=.82,n.connect(t).connect(e.destination),s=e.createGain(),s.gain.value=.52,s.connect(n),r=e.createGain(),r.gain.value=.78,r.connect(n),a=e.createGain(),a.gain.value=1.15,b=e.createAnalyser(),b.fftSize=128,v=new Uint8Array(b.fftSize),a.connect(b),a.connect(n),o=e.createGain(),o.gain.value=.065,o.connect(n);let D=e.createConvolver();D.buffer=U(e,1.55,2.5),l=e.createGain(),l.gain.value=.24,l.connect(D).connect(n);let k=Math.floor(e.sampleRate*3);h=e.createBuffer(1,k,e.sampleRate);let ee=h.getChannelData(0),B=0,W=0,he=0;for(let Ee=0;Ee<k;Ee++){let pe=Math.random()*2-1;B=.997*B+pe*.029,W=.985*W+pe*.032,he=.95*he+pe*.048,ee[Ee]=Math.max(-1,Math.min(1,(B+W+he+pe*.18)*1.4))}q()}return e.state==="suspended"&&e.resume().catch(()=>{}),!0}function ce(R,D,k=0){let ee=D||r;if(e&&e.createStereoPanner&&Math.abs(k)>.02){let B=e.createStereoPanner();B.pan.value=Math.max(-.85,Math.min(.85,k)),R.connect(B).connect(ee)}else R.connect(ee)}function j(R,D,{type:k="triangle",vol:ee=.15,endFreq:B=null,delay:W=0,bus:he=r,reverb:Ee=0,cutoff:pe=0,attack:me=.014,pan:ze=0}={}){if(!d||!e||e.state!=="running")return;let He=e.currentTime+W,Ke=e.createOscillator(),O=e.createGain();Ke.type=k,Ke.frequency.setValueAtTime(R,He),B&&Ke.frequency.exponentialRampToValueAtTime(Math.max(30,B),He+D),O.gain.setValueAtTime(1e-4,He),O.gain.linearRampToValueAtTime(ee,He+me),O.gain.exponentialRampToValueAtTime(1e-4,He+D);let ve=Ke;if(pe>0){let ae=e.createBiquadFilter();ae.type="lowpass",ae.frequency.setValueAtTime(pe,He),ve.connect(ae),ve=ae}if(ve.connect(O),ce(O,he||r,ze),Ee>0&&l){let ae=e.createGain();ae.gain.value=Ee,O.connect(ae).connect(l)}Ke.start(He),Ke.stop(He+D+.03)}function ye(R=.14,D=.12,k=1200,ee=0,B=r,W=1,he=0){if(!d||!e||!h||e.state!=="running")return;let Ee=e.currentTime+ee,pe=e.createBufferSource();pe.buffer=h;let me=e.createBiquadFilter();me.type="bandpass",me.frequency.value=k,me.Q.value=W;let ze=e.createGain();ze.gain.setValueAtTime(D,Ee),ze.gain.exponentialRampToValueAtTime(1e-4,Ee+R),pe.connect(me).connect(ze),ce(ze,B||r,he),pe.start(Ee,Math.random()*1.5,R+.02)}function We(R){if(!e||!s)return;let D=e.currentTime;s.gain.cancelScheduledValues(D),s.gain.setValueAtTime(s.gain.value,D),s.gain.linearRampToValueAtTime(.22,D+.08),Me&&clearTimeout(Me),Me=setTimeout(()=>{if(!e||!s)return;let k=e.currentTime;s.gain.cancelScheduledValues(k),s.gain.setValueAtTime(s.gain.value,k),s.gain.linearRampToValueAtTime(.52,k+.45)},Math.max(200,Math.round(R*1e3)))}async function ht(R){if(!i||!R||!e)return null;if(m.has(R))return m.get(R);if(M.has(R))return M.get(R);let D=fetch(i(R)).then(k=>k.ok?k.arrayBuffer():null).then(k=>k&&e?e.decodeAudioData(k.slice(0)):null).then(k=>(M.delete(R),k&&m.set(R,k),k)).catch(()=>(M.delete(R),null));return M.set(R,D),D}function Oe(R=[]){if(!(!i||!e))for(let D of R)ht(D)}function St(R,D){if(!d||!e||e.state!=="running"||!R)return;let k=e.currentTime;if(S){try{S.gain.gain.cancelScheduledValues(k),S.gain.gain.setValueAtTime(S.gain.gain.value,k),S.gain.gain.linearRampToValueAtTime(1e-4,k+.04),S.src.stop(k+.05)}catch(W){}S=null}let ee=e.createBufferSource();ee.buffer=R;let B=e.createGain();if(B.gain.setValueAtTime(.001,k),B.gain.linearRampToValueAtTime(1,k+.025),D==="boss"){let W=e.createBiquadFilter();W.type="lowshelf",W.frequency.value=180,W.gain.value=6.5;let he=e.createDelay(.4);he.delayTime.value=.095;let Ee=e.createGain();if(Ee.gain.value=.32,ee.connect(W).connect(B),B.connect(a),B.connect(he).connect(Ee).connect(a),l){let pe=e.createGain();pe.gain.value=.55,B.connect(pe).connect(l)}}else{let W=e.createBiquadFilter();if(W.type="peaking",W.frequency.value=2800,W.gain.value=2.5,W.Q.value=1,ee.connect(W).connect(B),B.connect(a),l){let he=e.createGain();he.gain.value=.14,B.connect(he).connect(l)}}S={src:ee,gain:B,speaker:D},ee.onended=()=>{(S==null?void 0:S.src)===ee&&(S=null)},We(R.duration),ee.start(k)}let mt={explore:"music_ch1",mystic:"music_ch2",boss:"music_ch3",victory:null};function Pe(R,D=.65){if(!(!R||!e))try{let k=e.currentTime;R.gain.gain.cancelScheduledValues(k),R.gain.gain.setValueAtTime(Math.max(1e-4,R.gain.gain.value),k),R.gain.gain.linearRampToValueAtTime(1e-4,k+D),R.src.stop(k+D+.05)}catch(k){}}function re(){if(!d||!e||!i||document.hidden)return;let R=mt[x]||null;if(!R){E&&(Pe(E,.45),E=null);return}if((E==null?void 0:E.id)===R)return;let D=ee=>{if(!ee||!d||!e||mt[x]!==R||(E==null?void 0:E.id)===R)return;E&&Pe(E,.7);let B=e.currentTime,W=e.createBufferSource();W.buffer=ee,W.loop=!0;let he=e.createGain();he.gain.setValueAtTime(1e-4,B),he.gain.linearRampToValueAtTime(.92,B+.75),W.connect(he).connect(s),W.start(B),E={id:R,src:W,gain:he}},k=m.get(R);k?D(k):ht(R).then(D),!w&&!M.has("music_synergy")&&ht("music_synergy").then(ee=>{if(!ee||!e||w)return;let B=e.createBufferSource();B.buffer=ee,B.loop=!0;let W=e.createGain();W.gain.value=y&&x!=="boss"&&x!=="victory"?.36:1e-4,B.connect(W).connect(s),B.start(),w={src:B,gain:W}})}function I(R,D,k=.48,ee=.068,B=0){j(R,k,{type:"triangle",vol:ee,bus:s,cutoff:R*4.2,reverb:.45,attack:.005,delay:D,pan:B}),j(R*2,k*.42,{type:"sine",vol:ee*.28,bus:s,reverb:.45,attack:.004,delay:D,pan:B})}function be(R,D,k=.28,ee=.072,B=0){j(R,k,{type:"sine",vol:ee,bus:s,reverb:.38,attack:.005,delay:D,pan:B}),j(R*4,.038,{type:"triangle",vol:ee*.32,bus:s,attack:.002,delay:D,pan:B})}function de(R,D,k=2.1,ee=.022){for(let B=0;B<R.length;B++){let W=R[B],he=(B/Math.max(1,R.length-1)-.5)*.55;j(W*.998,k,{type:"sawtooth",vol:ee,bus:s,cutoff:780,reverb:.5,attack:.32,delay:D,pan:he}),j(W*1.002,k,{type:"triangle",vol:ee*.85,bus:s,cutoff:950,reverb:.5,attack:.36,delay:D,pan:-he})}}function C(R){let D=(Math.random()-.5)*1.1;x==="explore"?Math.random()<.6?(j(1420,.22,{type:"sawtooth",vol:.018,endFreq:980,cutoff:2100,reverb:.7,attack:.04,delay:R,pan:D}),j(1520,.26,{type:"sawtooth",vol:.016,endFreq:910,cutoff:2e3,reverb:.7,attack:.04,delay:R+.28,pan:D})):(j(587.33,.85,{type:"sine",vol:.022,endFreq:584,reverb:.75,attack:.005,delay:R,pan:D}),j(1408,.45,{type:"triangle",vol:.01,reverb:.75,attack:.005,delay:R,pan:D})):x==="mystic"?[1174.66,1479.98,1760,2217.46].forEach((k,ee)=>j(k,.38,{type:"sine",vol:.016,reverb:.7,attack:.006,delay:R+ee*.065,pan:D})):x==="boss"&&ye(.65,.045,220,R,o,.7,D)}function _(R,D){let k=Math.max(0,D-e.currentTime);if(R%32===14&&C(k),!(E&&E.id===mt[x]))if(x==="boss"){let ee=J[R%J.length];ee>0&&(j(ee,.21,{type:"sawtooth",vol:.058,endFreq:ee*.996,bus:s,cutoff:1650,reverb:.35,attack:.01,delay:k,pan:-.15}),j(ee*2,.14,{type:"triangle",vol:.022,bus:s,reverb:.4,attack:.008,delay:k,pan:.18}));let B=Ie[R%Ie.length];j(B,.18,{type:"sawtooth",vol:.088,bus:s,cutoff:440,attack:.008,delay:k}),R%2===0&&j(B,.26,{type:"sine",vol:.1,bus:s,attack:.01,delay:k}),R%4===0&&j(92,.14,{type:"sine",vol:.13,endFreq:38,bus:s,attack:.004,delay:k}),R%4===2&&ye(.075,.055,2100,k,s,1.5),R%2===1&&ye(.035,.022,5200,k,s,2.4,R%4===1?-.3:.3)}else if(x==="mystic"){let ee=ft[(R+16)%ft.length];I(ee,k,.52,.052,Math.sin(R*.6)*.35);let B=H[R%H.length];if(B>0&&(be(B,k,.36,.058,.15),j(B*2,.28,{type:"sine",vol:.02,bus:s,reverb:.65,attack:.005,delay:k,pan:-.2})),R%8===0){let W=ie[(R>>3)%ie.length];de(W,k,2.25,.022),j(W[0]*.5,1.35,{type:"sine",vol:.095,bus:s,attack:.05,delay:k})}}else{let ee=ft[R%ft.length];I(ee,k,.44,.056,R%2?.24:-.24);let B=st[R%st.length];if(B>0&&be(B,k,.3,.064,.12),R%8===0){let W=Ye[(R>>3)%Ye.length];de(W,k,2.05,.02),j(W[0]*.5,.95,{type:"sine",vol:.1,bus:s,attack:.03,delay:k})}if(R%8===4){let W=Ye[(R>>3)%Ye.length];j(W[1]*.5,.55,{type:"sine",vol:.075,bus:s,attack:.03,delay:k})}R%4===0&&j(112,.09,{type:"sine",vol:.065,endFreq:48,bus:s,attack:.005,delay:k}),R%2===1&&ye(.04,.018,4400,k,s,2,R%4===1?-.25:.25)}}function V(){p&&(clearInterval(p),p=null),!(!d||document.hidden||!e)&&(xe=Math.max(xe,e.currentTime+.04),p=setInterval(()=>{if(!d||!e||e.state!=="running"||document.hidden||x==="victory")return;f&&f.frequency.setTargetAtTime(x==="boss"?580:350,e.currentTime,.5),o&&o.gain.setTargetAtTime(x==="boss"?.105:.072,e.currentTime,.5);let R=x==="boss"?.175:x==="mystic"?.275:.245;for(xe<e.currentTime-.2&&(xe=e.currentTime+.02);xe<e.currentTime+.14;)_(g++,xe),xe+=R},45))}return document.addEventListener("visibilitychange",()=>{document.hidden?(p&&(clearInterval(p),p=null),e&&e.state==="running"&&e.suspend().catch(()=>{})):d&&(e&&e.state==="suspended"&&e.resume().catch(()=>{}),V())}),{unlock(){return se()?(d=!0,t&&t.gain.setTargetAtTime(.82,e.currentTime,.05),Oe(["music_ch1","music_synergy","ch1_intro","ch1_bridge","ch1_salt","ch1_launch"]),re(),V(),!0):!1},setEnabled(R){d=!!R,d?se()&&(t&&t.gain.setTargetAtTime(.82,e.currentTime,.05),re(),V()):(p&&(clearInterval(p),p=null),E&&(Pe(E,.15),E=null),t&&e&&t.gain.setTargetAtTime(1e-4,e.currentTime,.05))},isEnabled(){return d},setMode(R){if(x!==R){if(x=R,R==="boss"?Oe(["music_ch3","ch3_intro","ch3_blind","ch3_hit1","ch3_hit2","ch3_victory"]):R==="mystic"&&Oe(["music_ch2"]),w&&e){let D=y&&x!=="boss"&&x!=="victory";w.gain.gain.setTargetAtTime(D?.36:1e-4,e.currentTime,.35)}d&&(re(),V())}},setSynergy(R){let D=!!R;if(y!==D&&(y=D,w&&e)){let k=D&&x!=="boss"&&x!=="victory";w.gain.gain.setTargetAtTime(k?.36:1e-4,e.currentTime,.35)}},getVoiceState(){if(!d||!S||!b||!v)return{speaker:null,mouth:0};b.getByteTimeDomainData(v);let R=0;for(let k=0;k<v.length;k++){let ee=(v[k]-128)/128;R+=ee*ee}let D=Math.sqrt(R/v.length);return{speaker:S.speaker||"lumen",mouth:Math.min(1,D*5.2)}},preloadChapter(R){R===1?Oe(["music_ch1","music_synergy","ch1_intro","ch1_bridge","ch1_salt","ch1_launch","ch1_walkway","ch1_lock_charged","ch1_gate_open"]):R===2?Oe(["music_ch2","ch2_intro","ch2_prism","ch2_ice","ch2_clear"]):R===3&&Oe(["music_ch3","ch3_intro","ch3_blind","ch3_hit1","ch3_hit2","ch3_victory"]),d&&re()},speak(R,D="lumen"){if(!(!d||!e)){if(R&&i){let k=m.get(R);if(k){le(R,k,D);return}ht(R).then(ee=>{ee&&le(R,ee,D)});return}e.currentTime>=T&&this.voice(D)}},voice(R){!d||!e||(R==="lumen"?(j(680,.07,{type:"sine",vol:.09,endFreq:920,reverb:.25}),j(880,.09,{type:"triangle",vol:.07,endFreq:1080,delay:.06,reverb:.25})):R==="tide"?(j(340,.08,{type:"triangle",vol:.1,endFreq:440,reverb:.25}),j(420,.11,{type:"sine",vol:.09,endFreq:370,delay:.07,reverb:.25})):R==="boss"&&(j(110,.22,{type:"sawtooth",vol:.13,endFreq:75,cutoff:450,reverb:.45}),ye(.18,.08,420,.02)))},step(R="wood",D=0){if(!d||!e)return;let k=(Math.random()-.5)*18;R==="light"?j(1140+k*2,.068,{type:"sine",vol:.036,endFreq:1420,reverb:.28,attack:.004,pan:D}):R==="metal"||R==="gear"?(j(510+k*1.5,.048,{type:"triangle",vol:.04,endFreq:380,attack:.004,pan:D}),ye(.024,.018,2800,0,r,2.2,D)):R==="stone"?(j(255+k,.04,{type:"sine",vol:.045,endFreq:128,attack:.004,pan:D}),ye(.028,.028,1850,0,r,1.8,D)):(j(148+k,.055,{type:"triangle",vol:.052,endFreq:76,attack:.004,pan:D}),ye(.034,.024,680,0,r,1.4,D))},play(R,D=0){!d||!e||(R==="jump"?(j(280,.13,{type:"sine",vol:.14,endFreq:590,reverb:.15,pan:D}),ye(.07,.04,1800,0,r,1,D)):R==="land"?(j(125,.08,{type:"sine",vol:.11,endFreq:52,pan:D}),ye(.05,.045,520,0,r,1,D)):R==="beam"?(j(587.33,.24,{type:"triangle",vol:.13,endFreq:1174.66,reverb:.48,attack:.006,pan:D}),j(880,.26,{type:"sine",vol:.1,endFreq:1318.5,delay:.02,reverb:.5,attack:.006,pan:D}),j(1479.98,.2,{type:"sine",vol:.065,delay:.045,reverb:.55,attack:.005,pan:D}),ye(.09,.038,3600,0,r,1.4,D)):R==="recall"?(j(980,.18,{type:"sine",vol:.12,endFreq:420,reverb:.35,pan:D}),j(660,.16,{type:"triangle",vol:.08,endFreq:330,delay:.04,reverb:.35,pan:D})):R==="wave"?(j(293.66,.52,{type:"sine",vol:.17,endFreq:291,reverb:.6,attack:.004,pan:D}),j(704.8,.34,{type:"triangle",vol:.085,reverb:.55,attack:.004,pan:D}),j(1174.66,.22,{type:"sine",vol:.055,reverb:.55,attack:.004,pan:D}),j(110,.24,{type:"sine",vol:.15,endFreq:48,pan:D}),ye(.26,.085,1250,.015,r,.9,D)):R==="ping"?(j(880,.12,{type:"sine",vol:.12,reverb:.35,pan:D}),j(1174.66,.18,{type:"sine",vol:.11,delay:.09,reverb:.4,pan:D})):R==="spring"?(j(210,.24,{type:"sine",vol:.17,endFreq:860,reverb:.3,pan:D}),j(420,.2,{type:"triangle",vol:.1,endFreq:1120,delay:.04,reverb:.35,pan:D}),ye(.18,.08,1500,0,r,1,D)):R==="switch"?(j(440,.14,{type:"triangle",vol:.15,reverb:.35,pan:D}),j(659.25,.18,{type:"triangle",vol:.15,delay:.08,reverb:.4,pan:D}),j(880,.26,{type:"sine",vol:.14,delay:.16,reverb:.45,pan:D})):R==="shatter"?(ye(.26,.16,3200,0,r,.7,D),[1568,1318.5,1046.5,880].forEach((k,ee)=>j(k,.16,{type:"triangle",vol:.11,delay:ee*.032,reverb:.45,pan:D}))):R==="blind"?(j(523.25,.2,{type:"sawtooth",vol:.13,endFreq:1046.5,cutoff:2400,reverb:.4}),j(783.99,.28,{type:"triangle",vol:.14,delay:.08,reverb:.45})):R==="bossHit"?(j(150,.36,{type:"sawtooth",vol:.2,endFreq:44,cutoff:650,reverb:.4}),ye(.3,.18,850),j(587.33,.26,{type:"triangle",vol:.13,delay:.1,reverb:.45})):R==="dash"?(j(340,.14,{type:"triangle",vol:.14,endFreq:920,reverb:.25,attack:.005,pan:D}),ye(.13,.09,2400,0,r,1.2,D)):R==="mote"?(j(1046.5,.14,{type:"sine",vol:.12,endFreq:1318.5,reverb:.45,attack:.005,pan:D}),j(1567.98,.18,{type:"triangle",vol:.09,delay:.05,reverb:.5,attack:.005,pan:D})):R==="ko"?(j(190,.22,{type:"sawtooth",vol:.17,endFreq:65,cutoff:800,reverb:.3,pan:D}),j(587.33,.18,{type:"triangle",vol:.13,delay:.05,reverb:.4,pan:D}),j(880,.22,{type:"sine",vol:.12,delay:.1,reverb:.45,pan:D}),ye(.16,.12,1600,0,r,1,D)):R==="thunder"?(j(95,.42,{type:"sawtooth",vol:.18,endFreq:34,cutoff:380,reverb:.5}),ye(.36,.16,680,.01,r,.6)):R==="victory"&&([587.33,739.99,880,1174.66,1479.98].forEach((k,ee)=>j(k,.55,{type:"triangle",vol:.16,delay:ee*.11,reverb:.6})),j(293.66,1.2,{type:"sawtooth",vol:.09,cutoff:900,delay:.22,reverb:.55})))}}}var Zr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var On=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},ob=new _i(-1,1,1,-1,0,1),Cf=class extends bt{constructor(){super(),this.setAttribute("position",new $e([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new $e([0,2,0,0,2,0],2))}},lb=new Cf,ds=class{constructor(e){this._mesh=new F(lb,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ob)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Kr=class extends On{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Tt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ri.clone(e.uniforms),this.material=new Tt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ds(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Mo=class extends On{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Zc=class extends On{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Kc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ge);this._width=n.width,this._height=n.height,t=new tn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:xn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Kr(Zr),this.copyPass.material.blending=Vn,this.timer=new Qa}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Mo!==void 0&&(a instanceof Mo?n=!0:a instanceof Zc&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ge);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Jc=class extends On{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ce}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Fm={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ce(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Jr=class i extends On{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ge(e.x,e.y):new ge(256,256),this.clearColor=new Ce(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new tn(r,a,{type:xn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new tn(r,a,{type:xn});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let c=new tn(r,a,{type:xn});c.texture.name="UnrealBloomPass.v"+u,c.texture.generateMipmaps=!1,this.renderTargetsVertical.push(c),r=Math.round(r/2),a=Math.round(a/2)}let o=Fm;this.highPassUniforms=ri.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Tt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ge(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ri.clone(Zr.uniforms),this.blendMaterial=new Tt({uniforms:this.copyUniforms,vertexShader:Zr.vertexShader,fragmentShader:Zr.fragmentShader,premultipliedAlpha:!0,blending:Sn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ce,this._oldClearAlpha=1,this._basic=new qe,this._fsQuad=new ds(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ge(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let s=0;s<e;s++)t.push(.39894*Math.exp(-.5*s*s/(n*n))/n);return new Tt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ge(.5,.5)},direction:{value:new ge(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Tt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Jr.BlurDirectionX=new ge(1,0);Jr.BlurDirectionY=new ge(0,1);var bo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var $c=class extends On{constructor(){super(),this.isOutputPass=!0,this.uniforms=ri.clone(bo.uniforms),this.material=new Ur({name:bo.name,uniforms:this.uniforms,vertexShader:bo.vertexShader,fragmentShader:bo.fragmentShader}),this._fsQuad=new ds(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},rt.getTransfer(this._outputColorSpace)===vt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===eo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===to?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===no?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Vs?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===so?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ro?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===io&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var oi=-.75,If={color:"#9ed8f0",near:125,far:340},cb=new L(.55,.22,-.8).normalize(),Om={1:{top:"#1656b0",mid:"#63baec",hor:"#ffe4b2",fog:"#9ed8f0",sun:"#ffdca4",sunInt:3.35,hemiSky:"#fff1d9",hemiGnd:"#1e7898",deep:[.01,.145,.31],shallow:[.032,.59,.585],storm:0},2:{top:"#191d58",mid:"#964b8a",hor:"#ffb169",fog:"#c6889e",sun:"#ffb976",sunInt:3.05,hemiSky:"#ffd8ea",hemiGnd:"#2b4778",deep:[.018,.085,.255],shallow:[.055,.485,.565],storm:0},3:{top:"#0c1628",mid:"#264360",hor:"#5e889e",fog:"#3b5b72",sun:"#b8e3ff",sunInt:2.55,hemiSky:"#a8d5f2",hemiGnd:"#182d44",deep:[.008,.068,.155],shallow:[.024,.345,.425],storm:1}};function hb(i){let e=new Uint8Array(i.length*4);i.forEach((n,s)=>e.set([n,n,n,255],s*4));let t=new ts(e,i.length,1);return t.minFilter=t.magFilter=Bt,t.needsUpdate=!0,t}var Qc=hb([95,170,235,255]),Yt=new Map,Bm={value:0},Pf=new Map;function Df(i,e,t,n,s,r){let a=`${i}:${t}x${n}`;if(Pf.has(a))return Pf.get(a);let o=document.createElement("canvas");o.width=o.height=e,r(o.getContext("2d"),e);let l=new is(o);return l.wrapS=l.wrapT=mi,l.repeat.set(t,n),s&&(l.colorSpace=Ft),Pf.set(a,l),l}function ub(i=1,e=2){return Df("wood",128,i,e,!0,(t,n)=>{t.fillStyle="#e8d5be",t.fillRect(0,0,n,n);for(let r=0;r<18;r++){t.strokeStyle=r%3===0?"rgba(110,68,34,0.24)":"rgba(150,98,52,0.16)",t.lineWidth=1.5+r%3;let a=r/18*n;t.beginPath(),t.moveTo(a,0),t.bezierCurveTo(a+(r%2?7:-7),n*.35,a-5,n*.7,a+2,n),t.stroke()}let s=t.createLinearGradient(0,0,n,0);s.addColorStop(0,"rgba(65,35,14,0.24)"),s.addColorStop(.12,"rgba(255,255,255,0.06)"),s.addColorStop(.88,"rgba(255,255,255,0.04)"),s.addColorStop(1,"rgba(65,35,14,0.24)"),t.fillStyle=s,t.fillRect(0,0,n,n),t.fillStyle="rgba(75,42,18,0.38)";for(let r of[12,n-12])t.beginPath(),t.arc(n*.26,r,3.2,0,Math.PI*2),t.arc(n*.74,r,3.2,0,Math.PI*2),t.fill()})}function fb(i=1,e=1){return Df("stone",128,i,e,!0,(t,n)=>{t.fillStyle="#ebe4da",t.fillRect(0,0,n,n);for(let s=0;s<45;s++)t.fillStyle=s%4===0?"rgba(115,158,95,0.18)":s%2?"rgba(120,104,90,0.14)":"rgba(255,252,245,0.18)",t.beginPath(),t.arc(s*53%n,s*89%n,3+s%7,0,Math.PI*2),t.fill();t.strokeStyle="rgba(85,72,62,0.22)",t.lineWidth=2,t.strokeRect(2,2,n-4,n-4)})}function db(){return Df("brass",128,1,1,!0,(i,e)=>{i.fillStyle="#f2e2c4",i.fillRect(0,0,e,e),i.strokeStyle="rgba(120,78,22,0.22)";for(let t=10;t<e*.7;t+=9)i.lineWidth=t%18===10?2.2:1.1,i.beginPath(),i.arc(e/2,e/2,t,0,Math.PI*2),i.stroke()})}function gt(i){let e="t"+i;return Yt.has(e)||Yt.set(e,new ss({color:i,gradientMap:Qc})),Yt.get(e)}function jc(i,e="#fff0c8",t=.34){let n=`rt:${i}:${e}:${t}`;if(Yt.has(n))return Yt.get(n);let s=new ss({color:i,gradientMap:Qc}),r=new Ce(e);return s.onBeforeCompile=a=>{a.fragmentShader=a.fragmentShader.replace("#include <opaque_fragment>",`float rimF = pow(1.0 - clamp(abs(dot(normalize(vNormal), normalize(vViewPosition))), 0.0, 1.0), 2.7);
       outgoingLight += vec3(${r.r.toFixed(3)}, ${r.g.toFixed(3)}, ${r.b.toFixed(3)}) * (rimF * ${t.toFixed(3)});
       #include <opaque_fragment>`)},Yt.set(n,s),s}function Lf(i,e=.08){let t=`wt:${i}:${e}`;if(Yt.has(t))return Yt.get(t);let n=new ss({color:i,gradientMap:Qc});return n.onBeforeCompile=s=>{s.uniforms.uWind=Bm,s.vertexShader=`uniform float uWind;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float wH = max(0.0, position.y);
      transformed.x += sin(uWind * 2.1 + modelMatrix[3].x * 0.7 + modelMatrix[3].z * 0.5) * ${e.toFixed(3)} * wH;
      transformed.z += cos(uWind * 1.7 + modelMatrix[3].z * 0.6) * ${(e*.6).toFixed(3)} * wH;`)},Yt.set(t,n),n}function jt(i,e=.8,t={}){let n="s"+i+e+JSON.stringify(t);return Yt.has(n)||Yt.set(n,new et({color:i,roughness:e,...t})),Yt.get(n)}function Xn(i,e=.68){let t="ws"+i+e;if(!Yt.has(t)){let n=ub(1,2);Yt.set(t,new et({color:i,map:n,bumpMap:n,bumpScale:.025,roughness:e}))}return Yt.get(t)}function Ks(i,e=.82){let t="ss"+i+e;if(!Yt.has(t)){let n=fb(1,1);Yt.set(t,new et({color:i,map:n,bumpMap:n,bumpScale:.03,roughness:e}))}return Yt.get(t)}function Tn(i="#e0aa48",e=.34,t=.55){let n=`bs:${i}:${e}:${t}`;if(!Yt.has(n)){let s=db();Yt.set(n,new et({color:i,map:s,bumpMap:s,bumpScale:.02,roughness:e,metalness:t}))}return Yt.get(n)}function an(i,e=2){return new et({color:i,emissive:i,emissiveIntensity:e,roughness:.3})}var pb=new qe({color:"#2a1d36",side:nn}),mb=(()=>{let i=new ss({color:"#000000",emissive:"#2a1d36",emissiveIntensity:1,side:nn,gradientMap:Qc});return i.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <project_vertex>",`transformed += normalize(objectNormal) * 0.028;
#include <project_vertex>`)},i})();function So(i,{shellColor:e=null,addOutline:t=!0}={}){let n=[],s=null,r=null;i.traverse(a=>{var u;if(!a.isMesh)return;let o=a.material,l=(o==null?void 0:o.name)||"",h=/NoOutline/i.test(a.name)||/NoOutline/i.test(((u=a.parent)==null?void 0:u.name)||"");if(l==="LumenOrbMat")a.material=an("#fff0a0",2.8),s=a.material;else if(l==="LumenRay")a.material=an("#ffcf3a",1.7);else if(l==="BossCoreMat")a.material=an("#ff4da6",3.6),r=a.material;else if(l==="BossCoilMat")a.material=an("#9ef4ff",3);else if(l==="BossIron")a.material=jt("#4e5f8a",.36,{metalness:.48});else if(l==="BossBase")a.material=jt("#323c59",.44,{metalness:.42});else if(l==="BossVisor")a.material=jt("#1b2036",.26,{metalness:.5});else if(l==="TideBell")a.material=new et({color:"#ffd25a",roughness:.28,metalness:.55,emissive:"#5fe6ff",emissiveIntensity:.45});else if(l.includes("Brass"))a.material=Tn("#e2b04a",.3,.65);else if(l.includes("Eye")||l==="Cheek"||l==="MouthMat"||l==="BrowMat"){let f=o!=null&&o.color?"#"+o.color.getHexString():"#ffffff";a.material=new qe({color:f})}else if(l==="CrabShellMat"&&e)a.material=jc(e);else{let f=o!=null&&o.color?"#"+o.color.getHexString():"#ffb83a";a.material=jc(f)}a.castShadow=!h,a.receiveShadow=!h,a.isSkinnedMesh&&t&&!h&&n.push(a)});for(let a of n){let o=new Us(a.geometry,mb);o.userData.outline=!0,o.bind(a.skeleton,a.bindMatrix),o.frustumCulled=!1,a.frustumCulled=!1,a.parent.add(o)}return i.userData.orbMat=s,i.userData.coreMat=r,i}function vn(i,e=.05){i.geometry.computeBoundingSphere();let t=new F(i.geometry,pb);return t.scale.setScalar(1+e/Math.max(.15,i.geometry.boundingSphere.radius)),t.userData.outline=!0,i.add(t),i}function Qt(i,e=!0){return i.traverse(t=>{t.isMesh&&!t.userData.outline&&!t.material.transparent&&(t.castShadow=e,t.receiveShadow=!0)}),i}function Nf(i){let e=i%2147483646||7;return()=>(e=e*16807%2147483647)/2147483647}function km(i){let e=7;for(let t of String(i))e=(e*31+t.charCodeAt(0))%1e5;return e+1}function Hm(){let i=new Tt({side:nn,depthWrite:!1,fog:!1,uniforms:{top:{value:new Ce("#1656b0")},mid:{value:new Ce("#63baec")},hor:{value:new Ce("#ffe4b2")},sunDir:{value:cb},uT:{value:0},uStorm:{value:0}},vertexShader:`varying vec3 vP;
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
}`}),e=new F(new nt(320,32,16),i);return e.renderOrder=-10,e}var Eo=12;function gb(){let i=Array.from({length:Eo},()=>new Mt(9999,9999,0,0)),e=new Tt({fog:!0,uniforms:ri.merge([Te.fog,{t:{value:0},sunDir:{value:new L(.55,.3,-.82).normalize()},isles:{value:i},uDeep:{value:new L(.01,.145,.31)},uShallow:{value:new L(.032,.59,.585)}}]),vertexShader:`varying vec3 vW;
#include <fog_pars_vertex>
void main(){ vec4 w = modelMatrix*vec4(position,1.); vW = w.xyz; vec4 mvPosition = viewMatrix*w; gl_Position = projectionMatrix*mvPosition;
#include <fog_vertex>
}`,fragmentShader:`uniform float t; uniform vec3 sunDir, uDeep, uShallow; uniform vec4 isles[${Eo}]; varying vec3 vW;
#include <fog_pars_fragment>
float h(vec2 p){ return sin(p.x*.35+t*1.1)*.5+sin(p.y*.42-t*.9)*.5+sin((p.x+p.y)*.9+t*1.7)*.25; }
float caustic(vec2 p){
  float a = sin(p.x*1.45 + t*1.3 + sin(p.y*1.2 - t*0.9));
  float b = cos(p.y*1.55 - t*1.1 + cos(p.x*1.1 + t*0.8));
  return pow(clamp(1.0 - abs(a + b)*0.55, 0.0, 1.0), 3.2);
}
void main(){
  float d = 1e3;
  for(int i=0;i<${Eo};i++){ vec2 q = abs(vW.xz-isles[i].xy)-isles[i].zw+1.5; d = min(d, length(max(q,0.))+min(max(q.x,q.y),0.)-1.5); }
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
}`}),t=new Ui(650,650,1,1);t.rotateX(-Math.PI/2);let n=new F(t,e);return n.position.y=oi,n.userData.setIsles=s=>{let r=0;for(let a of s){if(r>=Eo)break;a.kind==="light"||a.kind==="float"||a.dark||a.y>1.2||i[r++].set(a.x,a.z,a.w/2+.4,a.d/2+.4)}for(;r<Eo;r++)i[r].set(9999,9999,0,0)},n}function Uf(i,e,t,n,s,r=2.4,a=-.55,o=1/0){let l=[],h=Math.min(60,Math.round((n+s)*1.3)),u=new Ce;for(let c=0;c<h;c++){let d=i()<.75,p=d?.45+i()*.45:.9+i()*1.1,x=new Lr(p,0),g=(i()-.5)*n,m=(i()-.5)*s;d&&(i()<.7?m=Math.sign(m||1)*s/2*(.95+i()*.12):g=Math.sign(g||1)*(n/2-p*.9));let M=.75+i()*.6;x.scale(1,M,1),x.rotateY(i()*6);let S=Math.min((d?a:a-.35)-i()*r*.35,o-p*M);x.translate(e+g,S,t+m),u.setHSL(.055+i()*.04,.24+i()*.08,.3+i()*.08);let b=new Float32Array(x.attributes.position.count*3);for(let v=0;v<x.attributes.position.count;v++){let E=x.attributes.position.getY(v),w=mo.clamp(.58+(E-(a-r))/Math.max(.6,r)*.58,.52,1.18);b.set([u.r*w,u.g*w,u.b*w],v*3)}x.setAttribute("color",new Ot(b,3)),x.deleteAttribute("uv"),l.push(x.index?x.toNonIndexed():x)}let f=new F(qu(l),jt("#ffffff",.9,{flatShading:!0,vertexColors:!0}));return f.castShadow=f.receiveShadow=!0,f}var xb=2.6;function yb(i,e,t){let n=[],s=e.y-e.h/2-.3,r=2.2;for(let l of t)if(!(l===e||l.kind==="light")&&Math.abs(l.x-e.x)<(l.w+e.w)/2+1&&Math.abs(l.z-e.z)<(l.d+e.d)/2+1){let h=l.y+l.h/2;h<s&&(r=Math.min(r,s-h-xb))}r=Math.max(0,r);let a=Math.round((e.w+e.d)*1.1);for(let l=0;l<a;l++){let h=i(),u=Math.min(.6+i()*.6,.35+r*.5),f=new Lr(u,0),c=1-h*.8;f.scale(1,Math.min(1,(.25+r)/(2*u)),1),f.translate((i()-.5)*e.w*c,-h*r*.7,(i()-.5)*e.d*c),f.deleteAttribute("uv"),n.push(f.index?f.toNonIndexed():f)}let o=new F(qu(n),jt("#a8968a",.9,{flatShading:!0}));return o.position.set(e.x,e.y-e.h/2-.3,e.z),o.castShadow=o.receiveShadow=!0,o}var vb=(()=>{let n=[],s=[];for(let a=0;a<=6;a++){let o=a/6,l=o*2.25,h=Math.sin(o*Math.PI*.78)*.44-o*o*.62,u=Math.sin(Math.pow(o,.65)*Math.PI)*.44+.025*(1-o);if(n.push(-u,h-.04*(1-o),l,0,h+.05,l,u,h-.04*(1-o),l),a<6){let f=a*3,c=f+3;s.push(f,c,f+1,f+1,c,c+1,f+1,c+1,f+2,f+2,c+1,c+2)}}let r=new bt;return r.setAttribute("position",new $e(n,3)),r.setIndex(s),r.computeVertexNormals(),r})();function Gm(i,e=3.4,t=.22){let n=new De,s=7,r=0,a=0;for(let l=0;l<s;l++){let h=l/s,u=.135-h*.05,f=.165-h*.05,c=new F(new Je(u,f,e/s+.06,9),Xn(l%2?"#9c6b3f":"#b27f4e",.78)),d=t*(.12+h*.24);r+=d,a+=e/s,c.position.set(r,a-e/s/2,0),c.rotation.z=-d*1.15,n.add(c)}let o=jt("#5c381c",.72);for(let l=0;l<3;l++){let h=l/3*Math.PI*2+.4,u=new F(new nt(.115,8,6),o);u.position.set(r+Math.cos(h)*.14,a-.1,Math.sin(h)*.14),n.add(u)}for(let l=0;l<8;l++){let h=Lf(l%2?"#3aa856":"#58c966",.085);h.side=Et;let u=new F(vb,h);u.position.set(r,a,0),u.rotation.y=l/8*Math.PI*2+i()*.25,u.rotation.x=l%2?.18:-.06,n.add(u)}return Qt(n)}function _b(i){let e=new De,t=jt("#362e42",.55,{metalness:.4}),n=new F(new Je(.11,.16,.22,8),t);n.position.y=.11,e.add(n);let s=new F(new Je(.045,.065,1.55,8),t);s.position.y=.95,e.add(s);let r=new F(new dt(.32,.05,.05),t);r.position.set(.12,1.72,0),e.add(r);let a=new F(new Xt(.22,.18,8),Tn("#d9a441",.34,.6));a.position.set(.24,1.66,0),e.add(a);let o=new F(new Je(.14,.11,.28,8),an("#ffd16e",3.2));if(o.position.set(.24,1.46,0),e.add(o),i){let l=new Hs("#ffb050",5.5,5.5,2);l.position.set(.24,1.46,0),e.add(l)}return Qt(e)}function Mb(){let i=new De,e=new F(new Je(.24,.22,.62,10),Xn("#9a6234",.74));e.position.y=.31,i.add(e);for(let t of[.14,.48]){let n=new F(new Ut(.235,.02,5,12),jt("#3e3846",.5,{metalness:.5}));n.rotation.x=Math.PI/2,n.position.y=t,i.add(n)}return Qt(i)}function bb(){let i=new De,e=new qe({color:"#fffaf0",side:Et}),t=new F(new Xt(.09,.48,6),e);t.rotation.x=Math.PI/2,i.add(t);let n=[];for(let s of[-1,1]){let r=new De,a=new F(new Ui(.62,.22),e);a.rotation.x=-Math.PI/2,a.position.x=s*.31,r.add(a),i.add(r),n.push(r)}return i.userData.wings=n,i}function Eb(i){let e=new De;e.add(Uf(i,0,0,10,10,4,.2));for(let o=0;o<6;o++){let l=new F(new Je(2.2-o*.18,2.4-o*.18,3,20),gt(o%2?"#f6f0e6":"#e0504a"));l.position.y=1.5+o*3,e.add(l)}let t=new F(new Je(1.9,1.9,.4,20),jt("#3e3346"));t.position.y=18.2,e.add(t);let n=new F(new nt(1.1,16,12),an("#fff1b0",4));n.position.y=19.5,e.add(n);let s=new F(new Xt(1.7,2,20),gt("#3e3346"));s.position.y=21.3,e.add(s);let r=new De;r.position.y=19.5,e.add(r);let a=new F(new Xt(5,40,24,1,!0),new qe({color:"#fff0c0",transparent:!0,opacity:.05,blending:Sn,depthWrite:!1,side:Et}));return a.geometry.translate(0,-20,0),a.rotation.z=Math.PI/2-.08,r.add(a),e.userData.pivot=r,e}function Sb(i,e){let t=new Wa({color:"#fff3ea",emissive:"#f7b89c",emissiveIntensity:.25,fog:!1}),n=new De;for(let s=0;s<6;s++){let r=new F(new nt(1,10,8),t);r.position.set((s-2.5)*1.3,Math.sin(s)*.4,i()*.6),r.scale.setScalar(1+i()*.9),n.add(r)}return n.scale.setScalar(e),n}function Vm(i){let e=Nf(11),t=new De,n=Hm();t.add(n);let s=gb();t.add(s);let r=Eb(e);r.position.set(-24,oi+.1,-96),r.scale.setScalar(.66),t.add(r);for(let[x,g,m]of[[-45,-70,1.6],[70,-80,2],[-80,-40,1.2],[8,-95,1.4],[40,-60,1]]){let M=Uf(e,0,0,8,8,3,.2);M.position.set(x,oi,g),M.scale.setScalar(m),M.castShadow=!1,t.add(M);let S=Gm(e,5,.22);S.position.set(x+2,oi+.6,g),S.scale.setScalar(m),t.add(S)}for(let[x,g,m,M]of[[-60,38,-150,4],[40,48,-170,5],[110,30,-130,3.5],[-120,26,-120,3]]){let S=Sb(e,M);S.position.set(x,g,m),t.add(S)}let a=Array.from({length:7},(x,g)=>{let m=bb();return m.scale.setScalar(.9+g%3*.22),m.userData.cx=-22+(g-3)*14,m.userData.cz=-38-g%4*18,m.userData.y=7.5+g%4*2.8,m.userData.r=9+g%3*5,m.userData.spd=.28+g%3*.08,m.userData.ph=g*1.3,t.add(m),m}),o=85,l=new Float32Array(o*3);for(let x=0;x<o;x++)l[x*3]=(e()-.3)*58,l[x*3+1]=.4+e()*6.5,l[x*3+2]=(e()-.5)*20;let h=new bt;h.setAttribute("position",new Ot(l,3));let u=new Tt({transparent:!0,depthWrite:!1,blending:Sn,uniforms:{uT:{value:0}},vertexShader:`uniform float uT; varying float vA;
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
      }`}),f=new Fs(h,u);f.frustumCulled=!1,t.add(f),i.add(t),i.background=null,i.fog=new Ia(If.color,If.near,If.far);let c=new Za("#fff1d9","#1e7898",.98),d=new as("#ffdca4",3.35);d.castShadow=!0,d.shadow.mapSize.set(2048,2048),d.shadow.bias=-4e-4,d.shadow.normalBias=.03,Object.assign(d.shadow.camera,{left:-20,right:20,top:16,bottom:-16,near:1,far:90});let p=new as("#8ec8ff",1.15);return p.position.set(26,10,-18),i.add(c,d,d.target,p),{ocean:s,sun:d,setIsles:s.userData.setIsles,setChapter(x=1){let g=Om[x]||Om[1];n.material.uniforms.top.value.set(g.top),n.material.uniforms.mid.value.set(g.mid),n.material.uniforms.hor.value.set(g.hor),n.material.uniforms.uStorm.value=g.storm,s.material.uniforms.uDeep.value.set(...g.deep),s.material.uniforms.uShallow.value.set(...g.shallow),i.fog.color.set(g.fog),d.color.set(g.sun),d.intensity=g.sunInt,c.color.set(g.hemiSky),c.groundColor.set(g.hemiGnd)},follow(x,g){d.target.position.set(x,0,g),d.position.set(x-16,26,g+18),f.position.set(x*.65,0,g*.5)},update(x){Bm.value=x,n.material.uniforms.uT.value=x,s.material.uniforms.t.value=x,u.uniforms.uT.value=x,r.userData.pivot.rotation.y=x*.35;for(let g of a){let m=x*g.userData.spd+g.userData.ph;g.position.set(g.userData.cx+Math.cos(m)*g.userData.r,g.userData.y+Math.sin(x*1.1+g.userData.ph)*.55,g.userData.cz+Math.sin(m)*g.userData.r),g.rotation.y=-m;let M=Math.sin(x*5.8+g.userData.ph*2.1)*.42;g.userData.wings[0].rotation.z=M,g.userData.wings[1].rotation.z=-M}}}}var Tb=["#c78a4e","#b87a42","#d49a5a"];function Wm(i,e=[]){if(i.kind==="float")return Ab(i);if(i.dark)return Rb(i);let t=Nf(km(i.id)),n=new De,s=i.y+i.h/2,r=i.y<1.2;if(i.kind==="light"){let l=Math.max(3,Math.floor(i.w/.8)),h=new et({color:"#ffe7a0",emissive:"#ffb84a",emissiveIntensity:.4,transparent:!0,opacity:.85,roughness:.2});for(let u=0;u<l;u++){let f=new F(new dt(i.w/l-.1,.14,i.d-.6),h);f.position.set(i.x-i.w/2+(u+.5)*i.w/l,s-.07,i.z),f.userData.y0=s-.07,n.add(f)}return n.userData.planks=n.children.slice(),n}r?n.add(Uf(t,i.x,i.z,i.w,i.d,2.4,Math.min(s-.75,oi+.15),s-.3)):n.add(yb(t,i,e));let a=new F(new dt(i.w+.52,.24,i.d+.52),gt("#6ac454"));a.position.set(i.x,s-.19,i.z),n.add(a);let o=new F(new dt(i.w+.34,.22,i.d+.34),gt("#4c983e"));if(o.position.set(i.x,s-.36,i.z),n.add(o),r){let l=new F(new dt(i.w+.2,Math.max(.1,s-.4-oi),i.d+.2),jt("#9a8476",.9));l.position.set(i.x,(s-.4+oi)/2,i.z),n.add(l)}if(i.kind==="wood"){let l=Math.max(2,Math.floor(i.w/.62));for(let d=0;d<l;d++){let p=new F(new dt(i.w/l-.06,.16,i.d-.3),Xn(Tb[d%3],.68));p.position.set(i.x-i.w/2+(d+.5)*(i.w/l),s-.08+(t()-.5)*.02,i.z),n.add(p)}for(let d of[-1,1]){let p=new F(new dt(i.w,.22,.26),Xn("#8a5a33",.74));p.position.set(i.x,s-.1,i.z+d*(i.d/2-.1)),n.add(p)}let h=Math.max(1,Math.floor(i.w/2.4)),u=i.z-i.d/2-.22,f=jt("#e6cf9c",.85),c=null;for(let d=0;d<=h;d++){let p=i.x-i.w/2+.2+d*(i.w-.4)/h,x=new F(new Je(.13,.16,.86,8),Xn("#7a4c2b",.8));x.position.set(p,s+.13,u),n.add(x);let g=new F(new nt(.145,8,6),Tn("#d6a240",.36,.58));if(g.scale.y=.55,g.position.set(p,s+.57,u),n.add(g),c!==null){let m=[];for(let S=0;S<=6;S++){let b=S/6;m.push(new L(c+(p-c)*b,s+.44-Math.sin(b*Math.PI)*.22,u))}let M=new F(new Va(new Dr(m),8,.032,5,!1),f);n.add(M)}c=p}}else if(i.kind==="metal"){let l=new F(new dt(i.w-.1,.2,i.d-.1),Tn("#d49e3e",.36,.55));l.position.set(i.x,s-.1,i.z),n.add(l);for(let[h,u]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let f=new F(new nt(.14,8,6),Tn("#8a642c",.4,.6));f.position.set(i.x+h*(i.w/2-.35),s,i.z+u*(i.d/2-.35)),n.add(f)}}else{let l=Math.max(1,Math.round(i.w/1.6)),h=Math.max(1,Math.round(i.d/1.6));for(let u=0;u<l;u++)for(let f=0;f<h;f++){let c=new F(new dt(i.w/l-.08,.18,i.d/h-.08),Ks(t()<.5?"#cbbca8":"#bfae98",.82));c.position.set(i.x-i.w/2+(u+.5)*i.w/l,s-.09+t()*.02,i.z-i.d/2+(f+.5)*i.d/h),n.add(c)}}for(let l=0;l<Math.min(40,i.w*2);l++){let h=t()<.5?-1:1,u=t()<.5,f=u?i.x+(t()-.5)*i.w:i.x+h*(i.w/2+.1),c=u?i.z+h*(i.d/2+.12):i.z+(t()-.5)*i.d,d=new F(new Xt(.12,.45,5),Lf(t()<.5?"#6cbf55":"#8fd66e",.11));if(d.position.set(f,s+.05,c),d.rotation.z=(t()-.5)*.6,n.add(d),t()<.3){let p=new F(new nt(.09,6,4),Lf(["#ff8fb1","#fff27a","#ffffff"][l%3],.09));p.position.set(f+.1,s+.2,c),n.add(p)}}if(r&&i.w>=6&&i.d>=6){let l=i.z-i.d/2-.85,h=f=>!e.some(c=>c!==i&&Math.abs(c.x-f)<c.w/2+.9&&Math.abs(c.z-l)<c.d/2+.9),u=[[i.x-i.w/2+.8,"palm"],[i.x+i.w/2-.8,"lantern"]];for(let[f,c]of u){if(!h(f))continue;let d=new F(new Je(.75,1,s-oi+.1,8),jt("#8f7464",.9,{flatShading:!0}));d.position.set(f,(s+oi)/2-.1,l),n.add(d);let p=new F(new Je(.8,.8,.25,8),gt("#7cc865"));p.position.set(f,s-.1,l),n.add(p);let x=c==="palm"?Gm(t,2.9+t()*1,(t()-.5)*.5):_b(!0);if(x.position.set(f,s,l),n.add(x),c==="palm"){let g=Mb();g.position.set(f+.42,s,l+.18),g.rotation.y=t()*2,n.add(g)}}}return Qt(n)}function Xm(i){let e=new De;e.position.set(i.x,i.y,i.z);let t=new F(new Je(i.r,i.r,.35,24),Tn("#e4b04e",.34,.6));e.add(t);let n=12;for(let a=0;a<n;a++){let o=new F(new dt(.4,.33,.45),Tn("#c99438",.38,.58)),l=a/n*Math.PI*2;o.position.set(Math.cos(l)*(i.r+.15),0,Math.sin(l)*(i.r+.15)),o.rotation.y=-l,e.add(o)}let s=new F(new Je(.5,.5,.45,12),Xn("#7a4c2b",.72));e.add(s);let r=new F(new Je(.25,.25,Math.max(.2,i.y-oi+.5),8),jt("#6b5a4a"));return r.position.y=-(i.y-oi)/2,e.add(r),Qt(e)}function $r(i,e,t,n=1){let s=new De,r=new F(new nt(.11*n,12,10),new qe({color:"#ffffff"}));r.scale.set(.85,1.15,.6),s.add(r);let a=new F(new nt(.075*n,10,8),new qe({color:"#1d1530"}));a.position.set(0,-.01,.045*n),a.scale.set(.8,1.1,.5),s.add(a);let o=new F(new nt(.025*n,6,4),new qe({color:"#ffffff"}));return o.position.set(.025*n,.04*n,.08*n),s.add(o),s.position.set(i,e,t),s}function qm(i,e,t,n){let s=new qe({color:n});for(let r of[-1,1]){let a=new F(new Ni(.06,12),s);a.position.set(r*.25,e,t),a.rotation.y=r*.5,i.add(a)}}function Ym(){let i=new De,e=new De;i.add(e);let t=vn(new F(new nt(.42,20,16),gt("#ffb83a")));t.scale.set(1,1.05,.95),t.position.y=.55,e.add(t);let n=new F(new nt(.3,16,12),gt("#fff0c8"));n.scale.set(1,1,.5),n.position.set(0,.48,.24),e.add(n);let s=vn(new F(new nt(.44,24,18),gt("#ffe7b0")));s.position.y=1.22,e.add(s),s.add($r(-.15,.04,.37),$r(.15,.04,.37)),qm(s,-.1,.37,"#ff9a7a");let r=new De;r.position.y=1.62,e.add(r);let a=an("#ffcf3a",1.6);for(let f=0;f<7;f++){let c=new F(new Xt(.075,.32,6),a),d=(f-3)*.33;c.position.set(Math.sin(d)*.3,Math.cos(d)*.1+.08-.1,-.05),c.rotation.z=-d,r.add(c)}let o=vn(new F(new Ut(.33,.08,8,20),gt("#e8442f")));o.rotation.x=Math.PI/2,o.position.y=.86,e.add(o);let l=new F(new dt(.16,.42,.06),gt("#e8442f"));l.position.set(.18,.68,-.34),l.rotation.set(.5,0,-.3),e.add(l);for(let f of[-1,1]){let c=vn(new F(new Os(.09,.28,4,8),gt("#ffb83a")));c.position.set(f*.44,.6,.05),c.rotation.z=f*.6,e.add(c)}let h=new F(new Je(.035,.035,1.1,6),jt("#6b4a2e"));h.position.set(.58,.75,.18),h.rotation.z=-.25,e.add(h);let u=new F(new Nr(.17,1),an("#fff0a0",2.5));u.position.set(.72,1.32,.18),e.add(u);for(let f of[-1,1]){let c=vn(new F(new nt(.15,10,8),gt("#8a4a24")));c.scale.set(1,.6,1.3),c.position.set(f*.18,.08,.05),e.add(c)}return i.userData={body:e,orb:u,crown:r,head:s,color:"#ffc94a"},Qt(i)}function Zm(){let i=new De,e=new De;i.add(e);let t=[];for(let u=0;u<=12;u++){let f=u/12;t.push(new ge(.5*Math.pow(1-f,.55)*(1+.15*Math.sin(f*3))+.02,f*1.2))}let n=vn(new F(new Ga(t,24),gt("#2fb6d6")),.04);n.position.y=.05,e.add(n);let s=new F(new Ut(.5,.06,8,24),gt("#e6fbff"));s.rotation.x=Math.PI/2,s.position.y=.1,e.add(s);let r=vn(new F(new nt(.4,24,18),gt("#d8f6ff")));r.position.y=1.18,e.add(r),r.add($r(-.14,.02,.34),$r(.14,.02,.34)),qm(r,-.11,.33,"#ff9fb4");let a=vn(new F(new nt(.47,24,16,0,Math.PI*2,0,Math.PI*.62),gt("#1f93c0")),.04);a.position.y=1.2,a.rotation.x=-.35,e.add(a);let o=vn(new F(new Ut(.18,.07,8,16,Math.PI*1.5),gt("#e6fbff")));o.position.set(0,1.72,-.12),o.rotation.set(0,Math.PI/2,.6),e.add(o);for(let u of[-1,1]){let f=vn(new F(new Os(.085,.26,4,8),gt("#2fb6d6")));f.position.set(u*.42,.62,.08),f.rotation.z=u*.7,e.add(f)}let l=new F(new Je(.08,.2,.26,14),new et({color:"#ffd25a",roughness:.35,metalness:.3,emissive:"#5fe6ff",emissiveIntensity:.4}));l.position.set(-.64,.48,.22),e.add(l);let h=new F(new Xt(.1,.22,8),gt("#ff9fb4"));return h.position.set(.2,1.45,.3),h.rotation.z=-.6,e.add(h),i.userData={body:e,bell:l,head:r,color:"#5fe6ff"},Qt(i)}function eh(i){let e=new De,t=new De;t.rotation.y=Math.PI/2,e.add(t);let n=i.shield==="tide"?"#2fb6d6":"#f0a030",s=vn(new F(new nt(.55,16,10,0,Math.PI*2,0,Math.PI/2),gt(n)));s.scale.y=.8,s.position.y=.35,t.add(s);let r=new F(new Je(.5,.45,.2,16),gt("#e8603a"));r.position.y=.3,t.add(r);let a=new F(new Ut(.16,.04,6,12),jt("#e2b04a",.4,{metalness:.3}));a.position.set(0,.85,-.1),t.add(a);for(let o of[-1,1]){let l=vn(new F(new nt(.2,10,8),gt("#ff7a4a")));l.scale.set(1,.7,1.3),l.position.set(o*.6,.35,.35),t.add(l)}t.add($r(-.16,.6,.38,1.1),$r(.16,.6,.38,1.1));for(let o=0;o<6;o++){let l=new F(new Je(.03,.03,.45,4),jt("#5a3a3a")),h=o<3?-1:1;l.position.set(h*.45,.15,-.2+o%3*.2),l.rotation.z=h*.9,t.add(l)}return e.scale.setScalar(1.15),e.userData.spinPart=a,Qt(e)}function Km(i){let e=new F(new un(.55,.72,32),new qe({color:i,transparent:!0,opacity:.75,depthWrite:!1}));return e.rotation.x=-Math.PI/2,e}var wb={uniforms:{tDiffuse:{value:null}},vertexShader:`varying vec2 vUv;
void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`uniform sampler2D tDiffuse; varying vec2 vUv;
void main(){ vec4 c = texture2D(tDiffuse,vUv);
  // Subtle filmic contrast & warm-highlight / cool-shadow studio split-grade
  c.rgb = mix(c.rgb, smoothstep(-0.02, 1.02, c.rgb), 0.18);
  float v = smoothstep(1.08, .34, length(vUv-.5)*1.22); c.rgb *= mix(.78,1.,v);
  c.rgb *= vec3(1.02,1.005,.985); gl_FragColor = c; }`};function Jm(i,e,t,{quality:n}={}){i.toneMapping=Vs,i.toneMappingExposure=1.08,i.shadowMap.enabled=!0,i.shadowMap.type=Gs;try{let d=new Xr(i),p=new Ls;p.add(Hm()),e.environment=d.fromScene(p,.04).texture,e.environmentIntensity=.72,d.dispose()}catch(d){}let s=new Kc(i);s.addPass(new Jc(e,t));let r=new Jr(new ge(640,360),.36,.5,1.04);s.addPass(r),s.addPass(new $c),s.addPass(new Kr(wb));let a=n==="low"?0:n==="med"?1:2,o=0,l=!!n,h=0,u=0,f=0,c=()=>{i.shadowMap.enabled=a>=1,e.traverse(d=>{d.material&&d.isMesh&&(d.material.needsUpdate=!0)})};return a<2&&c(),{get level(){return a},pulseBloom(d=.35){o=Math.max(o,d)},setSize(d,p){s.setSize(d,p),r.resolution.set(Math.max(1,d/2),Math.max(1,p/2))},render(d,p){o>0?(o=Math.max(0,o-d*1.8),r.strength=.42+o):r.strength=.42,!l&&a>0&&(f||(f=p),h++,d>1/45&&u++,p-f>3e3&&(h>30&&u/h>.5&&(a--,c()),h=0,u=0,f=p)),a>=2?s.render(d):i.render(e,t)}}}function $m(){let i=new De,e="#55638a",t="#e2b04a",n=vn(new F(new Je(1.25,1.45,.7,20),gt("#3e4868")),.06);n.position.y=.35,i.add(n);let s=vn(new F(new nt(1.15,24,18),gt(e)),.06);s.scale.set(1,.95,.9),s.position.y=1.35,i.add(s);let r=new F(new Ut(1.08,.12,8,28),gt(t));r.rotation.x=Math.PI/2,r.position.y=1.1,i.add(r);let a=new F(new nt(.62,18,14),gt("#2a2f48"));a.scale.set(1.2,.7,.5),a.position.set(0,1.55,.78),i.add(a);let o=an("#ff4da6",3);for(let f of[-1,1]){let c=new F(new nt(.14,12,8),o);c.scale.set(1.3,.7,.6),c.position.set(f*.28,1.6,1.02),i.add(c)}for(let f of[-1,1]){let c=vn(new F(new Os(.28,.8,6,10),gt(e)),.05);c.position.set(f*1.35,1.15,.15),c.rotation.z=f*.5,i.add(c);let d=vn(new F(new nt(.36,12,10),gt(t)),.05);d.position.set(f*1.7,.6,.35),i.add(d);let p=new F(new Je(.05,.05,1.2,6),jt("#c9c2b0",.5));p.position.set(f*.75,2.5,-.2),p.rotation.z=-f*.35,i.add(p);let x=new F(new nt(.11,8,6),an("#a8f6ff",3));x.position.set(f*.97,3.05,-.2),i.add(x)}let l=new F(new Ut(.85,.16,6,14),gt(t));l.position.set(0,1.5,-1.05),i.add(l);let h=new F(new nt(.42,18,14),an("#ff4da6",3.5));h.position.set(0,2.25,0),i.add(h);let u=gt("#c8cfe6");for(let f=0;f<6;f++){let c=f/6*Math.PI*2,d=new F(new nt(.38+f%2*.12,10,8),u);d.position.set(Math.cos(c)*.75,2.55+f%2*.12,Math.sin(c)*.6),i.add(d)}return i.userData={gear:l,core:h},Qt(i)}function jm(i,e=0){let t=Nf(km("wall")),n=new De,s=i.xMax-i.xMin+1.2,r=i.yMax+.6,a=r-(e-.1),o=(i.xMin+i.xMax)/2,l=r-a/2,h=i.z-.35,u=Math.max(2,Math.round(a/.7)),f=1.2;for(let c=0;c<u;c++){let d=c%2?f/2:0;for(let p=-s/2-d;p<s/2;p+=f){let x=Math.max(-s/2,p),g=Math.min(s/2,p+f);if(g-x<.2)continue;let m=new F(new dt(g-x-.06,a/u-.06,.45),Ks(["#b5a593","#a8988a","#c2b3a0"][Math.floor(t()*3)],.85));m.position.set(o+(x+g)/2,l-a/2+(c+.5)*a/u,h),n.add(m)}}for(let c=0;c<5;c++){let d=new F(new nt(.25,6,4),gt("#5cb85a"));d.scale.set(1.4,.6,.6),d.position.set(o+(t()-.5)*s,l+a/2-t()*.6,h+.2),n.add(d)}return Qt(n)}var Si=2.6;function Qm(i,e){let t=new De;t.position.set(i.x,e,i.z);let n=i.d>=i.w?"z":"x",s=Math.max(i.w,i.d),r=Math.min(i.w,i.d),a=(u,f,c,d,p=0,x=0,g=0)=>{let m=new F(n==="z"?new dt(u,f,c):new dt(c,f,u),d);return m.position.set(n==="z"?p:g,x,n==="z"?g:p),t.add(m),m},o=(u,f,c=.18)=>{for(let d of[-1,1]){let p=new F(new Je(c,c*1.15,u,8),f);p.position.set(n==="z"?0:d*s/2,u/2,n==="z"?d*s/2:0),t.add(p)}};if(t.userData.kind=i.kind,i.kind==="rail"){let u=Xn("#8a5a33",.74),f=Math.max(2,Math.round(s/1.6));for(let c=0;c<=f;c++){let d=new F(new Je(.1,.12,1.1,6),u),p=-s/2+c*s/f;d.position.set(n==="z"?0:p,.55,n==="z"?p:0),t.add(d)}return a(.12,.12,s,u,0,1.05),a(.1,.1,s,u,0,.6),Qt(t)}if(i.kind==="gate"){o(Si-.2,Ks("#b7aa9a",.82),.28);let u=Tn("#d9a441",.34,.6);for(let d of[-1,1]){let p=new F(new nt(.3,10,8),u);p.position.set(n==="z"?0:d*s/2,Si-.05,n==="z"?d*s/2:0),t.add(p)}let f=new De;t.add(f);let c=Math.max(3,Math.round(s/.55));for(let d=1;d<c;d++){let p=new F(new Je(.07,.07,Si,6),u),x=-s/2+d*s/c;p.position.set(n==="z"?0:x,Si/2,n==="z"?x:0),f.add(p)}for(let d of[.5,Si-.3]){let p=new F(n==="z"?new dt(.16,.16,s):new dt(s,.16,.16),u);p.position.y=d,f.add(p)}return t.userData.slide=f,Qt(t)}if(i.kind==="sunGate"||i.kind==="tideGate"){let u=i.kind==="sunGate"?"#ffc94a":"#5fe6ff";o(Si,gt(i.kind==="sunGate"?"#f0a030":"#2fb6d6"),.16);let f=a(.06,Si-.2,s-.3,new et({color:u,emissive:u,emissiveIntensity:.9,transparent:!0,opacity:.38,depthWrite:!1,side:Et}),0,Si/2),c=new F(i.kind==="sunGate"?new hn(.32):new Ut(.26,.08,8,16),an(u,2.2));return c.position.set(0,Si+.35,0),t.add(c),t.userData.curtain=f,t.userData.sigil=c,t}if(i.kind==="ice"){let u=new et({color:"#c8f6ff",emissive:"#3ac8ff",emissiveIntensity:.3,transparent:!0,opacity:.85,roughness:.1,flatShading:!0}),f=Math.max(2,Math.round(s/1.1));for(let c=0;c<f;c++){let d=new F(new Nr(.75,0),u),p=-s/2+(c+.5)*s/f;d.scale.set(.7,1.7+c%2*.35,.9),d.position.set(n==="z"?0:p,1.1,n==="z"?p:0),d.rotation.y=c,t.add(d)}return t}o(Si,jt("#4a4060",.8),.2);let l=new et({color:"#2b2340",emissive:"#4a2c9a",emissiveIntensity:.25,transparent:!0,opacity:.8,roughness:1,depthWrite:!1}),h=[];for(let u=0;u<9;u++){let f=new F(new nt(.42+u%3*.1,10,8),l),c=-s/2+.4+u*.37%1*(s-.8);f.position.set(n==="z"?0:c,.4+u%4*.6,n==="z"?c:0),t.add(f),h.push(f)}for(let u of[-.25,.25]){let f=new F(new nt(.08,8,6),an("#c8a0ff",3));f.position.set(n==="z"?.5:u,1.6,n==="z"?u:.5),t.add(f)}return t.userData.puffs=h,t}function Ab(i){let e=new De,t=i.y+i.h/2,n=new F(new dt(i.w,.9,i.d),Xn("#c48a4b",.7));n.position.set(i.x,t-.45,i.z),e.add(n);for(let r of[t-.14,t-.8]){let a=new F(new dt(i.w+.04,.1,i.d+.04),Xn("#7a4c2b",.78));a.position.set(i.x,r,i.z),e.add(a)}for(let r of[-1,1]){let a=new F(new dt(.12,.85,i.d+.04),Xn("#8a5a33",.75));a.position.set(i.x+r*(i.w/2-.06),t-.45,i.z),e.add(a)}let s=new F(new Ut(.28,.09,8,16),gt("#e0504a"));return s.position.set(i.x,t-.45,i.z+i.d/2+.05),e.add(s),Qt(e)}function Rb(i){let e=new De,t=new et({color:"#cfc6ff",emissive:"#7a5cff",emissiveIntensity:.25,transparent:!0,opacity:.25,roughness:.6,depthWrite:!1}),n=new F(new dt(i.w,i.h,i.d),t);n.position.set(i.x,i.y,i.z),e.add(n);let s=new F(new un(.3,.42,6),new qe({color:"#ffd452",transparent:!0,opacity:.4,depthWrite:!1}));return s.rotation.x=-Math.PI/2,s.position.set(i.x,i.y+i.h/2+.02,i.z),e.add(s),e.userData={mat:t,rune:s,slab:n},e}function e0(i,e){let t=new De;t.position.set(i.x,e,i.z);let n=new F(new Je(.55,.65,.3,12),Ks("#b7aa9a",.82));n.position.y=.15,t.add(n);let s=new F(new Je(.35,.35,1.1,12),Tn("#d9a441",.34,.6));s.position.y=.85,t.add(s);let r=new F(new Ut(.36,.06,6,14),jt("#e0504a",.5));r.position.set(0,1.55,0),r.rotation.x=Math.PI/2,t.add(r);let a=new F(new Je(.08,.1,.7,8),Tn("#c99438",.36,.58));a.position.set(.45,1.05,0),a.rotation.z=Math.PI/2,t.add(a);let o=new F(new nt(.16,12,8),an("#5fe6ff",1));return o.position.y=1.55,t.add(o),t.userData={wheel:r,gem:o},Qt(t)}function t0(i,e){let t=new De;t.position.set(i.x,e,i.z);let n=Xn("#7a4c2b",.76);for(let o of[-1,1]){let l=new F(new Je(.08,.1,1.9,6),n);l.position.set(o*.55,.95,0),t.add(l)}let s=new F(new dt(1.3,.12,.14),n);s.position.y=1.9,t.add(s);let r=new De;r.position.y=1.85,t.add(r);let a=new F(new Je(.18,.42,.6,16,1,!0),new et({color:"#e2b04a",roughness:.28,metalness:.55,emissive:"#ffb000",emissiveIntensity:0,side:Et}));return a.position.y=-.32,r.add(a),t.userData={pivot:r,bell:a},Qt(t)}var zf=i=>i===0?Math.PI/4:-Math.PI/4;function n0(i,e,t){let n=new De;n.position.set(i.x,t,i.z);let s=new F(new Je(.55,.65,.3,14),Tn("#d9a441",.34,.6));s.position.y=.15,n.add(s);let r=new De;r.position.y=.3,n.add(r);let a=new F(new dt(1.3,1.7,.14),Xn("#7a4c2b",.75));a.position.y=e-t-.3,r.add(a);let o=new F(new dt(1.1,1.5,.16),new et({color:"#e8f8ff",roughness:.04,metalness:.85,emissive:"#9fdcff",emissiveIntensity:.22}));return o.position.copy(a.position),r.add(o),r.rotation.y=zf(i.o),n.userData={turn:r},Qt(n)}function Ff(i,e,t,n){let s=new De;s.position.set(i.x,t,i.z);let r=new F(new Je(.4,.55,e-t-.4,10),Ks(n?"#6a6080":"#b7aa9a",.82));r.position.y=(e-t-.4)/2,s.add(r);let a=new F(new hn(.45,0),new et({color:n?"#c8a0ff":"#fff3b0",emissive:n?"#8a3cff":"#ffb000",emissiveIntensity:.6,roughness:.15,metalness:.1}));return a.scale.y=1.4,a.position.y=e-t,s.add(a),s.userData={gem:a},Qt(s)}function i0(i,e){let t=new De;t.position.set(i.padX,e+.04,i.padZ);let n=new F(new Je(.85,.95,.12,24),Tn("#d9a441",.32,.6));t.add(n);let s=new F(new un(.35,.6,24),new qe({color:"#ffd452",transparent:!0,opacity:.85}));s.rotation.x=-Math.PI/2,s.position.y=.07,t.add(s);for(let r=0;r<8;r++){let a=new F(new Xt(.08,.3,4),gt("#ffcf3a")),o=r/8*Math.PI*2;a.position.set(Math.cos(o)*.75,.1,Math.sin(o)*.75),a.rotation.set(Math.PI/2,0,-o+Math.PI/2),t.add(a)}return t}function s0(){let i=new De,e=new F(new un(.85,1,40),new qe({color:"#ff4da6",transparent:!0,opacity:.85,depthWrite:!1,side:Et}));e.rotation.x=-Math.PI/2,i.add(e);let t=new F(new Ni(1,40),new qe({color:"#ff4da6",transparent:!0,opacity:.25,depthWrite:!1}));t.rotation.x=-Math.PI/2,t.position.y=.01,i.add(t);let n=new F(new Xt(.3,.6,4),an("#ff4da6",2));return n.rotation.x=Math.PI,n.position.y=3.2,i.add(n),i.userData={ring:e,fill:t,arrow:n},i.visible=!1,i}function r0(){let i=new De,e=jc("#1fb4dc"),t=jc("#147ea6"),n=new qe({color:"#effdff"}),s=new F(new Je(1.55,2.05,.42,24),t);s.scale.set(1.38,1,.92),s.position.set(-.15,.14,0),i.add(s);let r=new F(new nt(1.45,24,16),e);r.scale.set(1.55,.34,.98),r.position.set(.05,.3,0),i.add(r);let a=new F(new Ut(.95,.24,10,22,Math.PI*.85),e);a.rotation.set(0,0,Math.PI*.58),a.scale.set(1,1,1.35),a.position.set(-.95,.55,0),i.add(a);let o=new F(new Ut(1.32,.13,8,22,Math.PI*1.05),n);o.rotation.set(Math.PI/2,0,-Math.PI/2),o.scale.set(1.05,1.45,1),o.position.set(.55,.22,0),i.add(o);let l=new F(new Xt(.24,2.6,8),n);l.rotation.set(0,.26,Math.PI/2),l.position.set(-1.65,.12,-1.05);let h=l.clone();h.rotation.set(0,-.26,Math.PI/2),h.position.set(-1.65,.12,1.05),i.add(l,h);let u=new De;u.position.set(-.86,.62,-.34);let f=new qe({color:"#ffd84d",transparent:!0,opacity:.52,depthWrite:!1}),c=new F(new dt(8.5,.035,.08),f);c.position.set(4.5,0,0);let d=new F(new un(.42,.56,24),new qe({color:"#ffe875",transparent:!0,opacity:.82,side:Et,depthWrite:!1}));d.rotation.x=-Math.PI/2,d.position.set(8.8,-.35,0),u.add(c,d),i.add(u);let p=new F(new un(1.8,2.25,28),new qe({color:"#7ef6ff",transparent:!0,opacity:.7,side:Et,depthWrite:!1}));return p.rotation.x=-Math.PI/2,p.position.y=.08,p.visible=!1,i.add(p),i.userData={aimPivot:u,reticle:d,boostRing:p,bowFoam:o,wakeFinL:l,wakeFinR:h},i.visible=!1,i}function a0(i){let e=new De;if(e.position.set(i.x,0,i.z),i.kind==="reef"){let h=Ks("#46425a",.85),u=new F(new Xt(.92,2.05,7),h);u.position.set(0,.55,0),u.rotation.z=-.14;let f=new F(new Xt(.65,1.45,6),h);f.position.set(.55,.35,.42),f.rotation.set(.2,.4,.18);let c=new F(new Xt(.58,1.3,6),h);c.position.set(-.48,.28,-.38),c.rotation.z=.22;let d=new F(new un(1.05,1.52,22),new qe({color:"#e6fcff",transparent:!0,opacity:.72,side:Et,depthWrite:!1}));d.rotation.x=-Math.PI/2,d.position.y=.04;let p=new F(new hn(.3,0),an("#ff4da6",2.6));return p.position.set(.08,1.52,0),e.add(u,f,c,d,p),e.userData={kind:"reef",foam:d,mine:p},Qt(e)}let t=Ks("#b8aba0",.82),n=Tn("#e2b04a",.3,.65);for(let h of[-1,1]){let u=new F(new Je(.75,1.05,5.4,10),t);u.position.set(0,2.1,h*4.9);let f=new F(new Ut(.84,.11,8,18),n);f.rotation.x=Math.PI/2,f.position.set(0,4.3,h*4.9),e.add(u,f)}let s=new F(new dt(1.15,.65,10.8),t);s.position.set(0,4.75,0);let r=new F(new Ut(.88,.1,8,22),n);r.rotation.y=Math.PI/2,r.position.set(0,4.1,0);let a=an("#ffcf3a",2.4),o=new F(new hn(.62,0),a);o.scale.y=1.35,o.position.set(0,4.1,0);let l=new F(new Ui(9.2,3.8),new qe({color:"#ff4da6",transparent:!0,opacity:.36,side:Et,depthWrite:!1}));return l.rotation.y=Math.PI/2,l.position.set(0,1.9,0),e.add(s,r,o,l),e.userData={kind:"buoy",crystal:o,gimbal:r,buoyMat:a,barrier:l},Qt(e)}function o0(){let i=new De,e=new F(new nt(.52,16,12),jt("#4b5c88",.36,{metalness:.48}));e.scale.set(1.45,.72,.95);let t=new F(new Ut(.5,.065,6,18),Tn("#e2b04a",.28,.65));t.rotation.x=Math.PI/2,t.scale.set(1.38,.92,1);let n=new F(new Je(.07,.11,.45,8),Tn("#e2b04a",.28,.65));n.position.y=.42;let s=new De;s.position.y=.64;let r=an("#9ef4ff",2.6);for(let o=0;o<2;o++){let l=new F(new dt(1.65,.035,.16),r);l.rotation.y=o*Math.PI/2,s.add(l)}let a=an("#ff4da6",3.4);for(let o of[-1,1]){let l=new F(new nt(.095,10,8),a);l.position.set(-.62,.04,o*.2),i.add(l)}return i.add(e,t,n,s),i.userData={rotor:s},Qt(i)}var pt=i=>document.getElementById(i),Ro=new URLSearchParams(location.search),la=Ro.get("mode")==="tv";document.body.className=la?"tv":"solo";var b0="coastal",l0=Ro.get("wave")==="1"?4:Number(Ro.get("ch")),ah=[1,2,3,4].includes(l0)?l0:1,c0=(window.__COOP_REF__||"").trim(),E0=/^[0-9a-f]{7,40}$/.test(c0)?`?ref=${c0}`:"",Cb=i=>`/game-assets/public/coop-assets/${i}${E0}`,Ib=i=>`/game-assets/public/coop-audio/${i}.mp3${E0}`,yt=zm({voiceUrl:Ib}),Co=-1;function td(){if(yt.unlock()){let i=pt("sound");i&&(i.textContent="\u{1F50A}",i.setAttribute("aria-pressed","true")),yt.preloadChapter((oe==null?void 0:oe.chapter)||1),oe!=null&&oe.voiceId&&Co!==oe.event&&(Co=oe.event,yt.speak(oe.voiceId,oe.speaker))}}window.CPCoopSound=td;pt("sound")&&(pt("sound").onclick=()=>{yt.isEnabled()?(yt.setEnabled(!1),pt("sound").textContent="\u{1F507}",pt("sound").setAttribute("aria-pressed","false")):td()});var Kt=new Ls,li=new $t(40,16/9,.3,400),ia=new Bc({antialias:!0,powerPreference:"high-performance"});pt("world").appendChild(ia.domElement);var sa=Vm(Kt),Yn=Jm(ia,Kt,li,{quality:Ro.get("quality")||""}),Rt={stone:new et({color:"#b7aa9a",roughness:.85}),ruler:new et({color:"#f2c144",roughness:.38}),metal:new et({color:"#8a9ab0",roughness:.5,metalness:.3}),brass:new et({color:"#e6b842",roughness:.4,metalness:.3}),brassOn:new et({color:"#6effb0",emissive:"#22aa66",emissiveIntensity:.9}),spring:new et({color:"#5ce8ff",emissive:"#1e90b8",emissiveIntensity:.65,roughness:.25}),glass:new et({color:"#c8f6ff",emissive:"#3ac8ff",emissiveIntensity:.35,transparent:!0,opacity:.82,roughness:.1,flatShading:!0}),fuse:new et({color:"#ffd94a",emissive:"#ff9d00",emissiveIntensity:1.2}),crystalOff:new et({color:"#ffd452",emissive:"#e69500",emissiveIntensity:.9,roughness:.2}),crystalOn:new et({color:"#fff3b0",emissive:"#ffc23a",emissiveIntensity:3.2,roughness:.2}),mote:new et({color:"#fff08a",emissive:"#ffbb22",emissiveIntensity:2.2,roughness:.15}),peg:new et({color:"#46586e",roughness:.75}),socket:new qe({color:"#ffd452",transparent:!0,opacity:.88}),goalLock:new et({color:"#b39a7a",roughness:.6}),goalOpen:new et({color:"#b8fff0",emissive:"#2fe0b0",emissiveIntensity:3}),latch:new et({color:"#e08e36",emissive:"#7a4200",emissiveIntensity:.32,roughness:.4}),latchPin:new et({color:"#68e8ff",emissive:"#1a9ab8",emissiveIntensity:.95}),latchDone:new et({color:"#52e088",emissive:"#18964c",emissiveIntensity:.9}),suction:new qe({color:"#5ce8ff",transparent:!0,opacity:.24,side:Et,depthWrite:!1}),shadow:new qe({color:"#060c14",transparent:!0,opacity:.36,depthWrite:!1})},Pb=new Ni(.48,16);function qf(i=1){let e=new F(Pb,Rt.shadow);return e.rotation.x=-Math.PI/2,e.scale.setScalar(i),Kt.add(e),e}var Lb=[qf(1),qf(1)],Yf=qf(3.1);Yf.visible=!1;var Db=new Gc,xs=[new De,new De],ca=[new De,new De],nd=[Ym(),Zm()];nd.forEach((i,e)=>{i.scale.setScalar(1.3),ca[e].add(i)});var Of=nd.map(i=>{let e=Km(i.userData.color);return Kt.add(e),e});xs[0].add(ca[0]);xs[1].add(ca[1]);Kt.add(xs[0],xs[1]);var th=[0,1].map(i=>{let e=new F(new nt(1.15,32,20),new Tt({transparent:!0,depthWrite:!1,blending:Sn,uniforms:{uA:{value:1}},vertexShader:"varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }",fragmentShader:"uniform float uA; varying vec3 vN; varying vec3 vV; void main(){ float f = pow(1.0 - abs(dot(vN, vV)), 2.2); vec3 c = mix(vec3(0.35,0.9,1.0), vec3(1.0,0.85,1.0), smoothstep(0.6,1.0,f)); gl_FragColor = vec4(c * (0.08 + f * 1.4) * uA, 1.0); }"}));return e.position.y=.95,e.visible=!1,xs[i].add(e),e}),nh=[0,1].map(i=>{let e=new De;e.position.y=2.55;for(let t=0;t<3;t++){let n=new F(new hn(.24,0),new qe({color:new Ce("#ffe875").multiplyScalar(2.2),toneMapped:!1}));n.scale.set(1,1,.45);let s=t/3*Math.PI*2;n.position.set(Math.cos(s)*.62,0,Math.sin(s)*.62),e.add(n)}return e.visible=!1,xs[i].add(e),e}),Nb=(()=>{let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,214,120,0.75)"),t.addColorStop(.6,"rgba(255,170,60,0.35)"),t.addColorStop(.93,"rgba(255,150,40,0.18)"),t.addColorStop(1,"rgba(255,150,40,0)"),e.fillStyle=t,e.fillRect(0,0,128,128);let n=new is(i);return n.colorSpace=Ft,n})(),$s=new F(new Ni(1,48),new qe({map:Nb,transparent:!0,opacity:.8,blending:Sn,depthWrite:!1}));$s.rotation.x=-Math.PI/2;$s.visible=!1;Kt.add($s);var id=new F(new un(.975,1,64),new qe({color:"#ffc860",transparent:!0,opacity:.35,blending:Sn,depthWrite:!1}));id.rotation.x=-Math.PI/2;$s.add(id);id.position.z=.001;var oh=s0();Kt.add(oh);var js=new De,dh=new De,ph=$m();ph.scale.setScalar(.95);dh.add(ph);js.add(dh);var Io=new F(new Xt(2.2,7.2,16,1,!0),Rt.suction);Io.rotation.x=-Math.PI/2;Io.position.set(0,.9,5.2);js.add(Io);js.visible=!1;Kt.add(js);var Zf=[0,1].map(()=>{let i=new De;return i.add(new F(new hn(.34),Rt.crystalOff)),i.visible=!1,Kt.add(i),i}),lh=[0,1].map(i=>{let e=new De;e.position.y=2.34;let t=i===0?"#ffd85a":"#66f0ff",n=new F(new Ut(.32,.036,8,24),new et({color:"#ffe082",emissive:t,emissiveIntensity:1.8,roughness:.25,metalness:.65}));n.rotation.x=Math.PI/2,e.add(n);for(let s=0;s<3;s++){let r=new F(new hn(.09,0),new qe({color:new Ce(t).multiplyScalar(2.2),toneMapped:!1})),a=s/3*Math.PI*2;r.position.set(Math.cos(a)*.32,.08,Math.sin(a)*.32),e.add(r)}return e.visible=!1,xs[i].add(e),e}),S0="cp_coop_save";function Ub(){try{let i=JSON.parse(localStorage.getItem(S0)||"{}");return{cleared:Array.isArray(i.cleared)?i.cleared:[],motes:Number(i.motes)||0,bestTime:Number(i.bestTime)||0,crown:!!i.crown}}catch(i){return{cleared:[],motes:0,bestTime:0,crown:!1}}}var In=Ub(),Vi=In.crown;function ch(){try{localStorage.setItem(S0,JSON.stringify(In))}catch(i){}}function mh(){for(let e of lh)e.visible=Vi;let i=pt("crown");i&&(i.setAttribute("aria-pressed",Vi?"true":"false"),i.style.opacity=Vi?"1":"0.62")}pt("crown")&&(pt("crown").onclick=()=>{Vi=!Vi,In.crown=Vi,ch(),mh(),yt.play("mote")});mh();var xh={value:0},zb=new Je(.16,.22,1,14,1,!0);function Fb(){return new Tt({transparent:!0,depthWrite:!1,blending:Sn,side:Et,uniforms:{uT:xh,uOp:{value:1}},vertexShader:`varying vec2 vUv; varying vec3 vN; varying vec3 vV;
      void main(){ vUv = uv; vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform float uT, uOp; varying vec2 vUv; varying vec3 vN; varying vec3 vV;
      void main(){
        float core = pow(abs(dot(vN, vV)), 1.35);
        float helix = 0.5 + 0.5 * sin(vUv.y * 26.0 - uT * 24.0 + vUv.x * 12.566);
        float endFade = smoothstep(0.0, 0.08, vUv.y) * smoothstep(1.0, 0.9, vUv.y);
        vec3 col = mix(vec3(1.0, 0.62, 0.12), vec3(1.0, 0.98, 0.82), core * 0.75 + helix * 0.35);
        gl_FragColor = vec4(col * (1.2 + core * 1.8) * endFade * uOp, 1.0);
      }`})}var h0=Array.from({length:8},()=>{let i=new F(zb,Fb());return i.visible=!1,Kt.add(i),i}),ms=new F(new Je(.085,.085,1,10,1,!0),new Tt({transparent:!0,depthWrite:!1,blending:Sn,side:Et,uniforms:{uT:xh,uOp:{value:.7}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform float uT, uOp; varying vec2 vUv;
      void main(){
        float p1 = 0.5 + 0.5 * sin(vUv.y * 20.0 - uT * 10.0);
        float p2 = 0.5 + 0.5 * sin(vUv.y * 20.0 + uT * 10.0);
        vec3 c = mix(vec3(1.0, 0.82, 0.30), vec3(0.32, 0.94, 1.0), vUv.y);
        c += vec3(0.45, 1.0, 0.85) * (p1 * p2);
        gl_FragColor = vec4(c * uOp, 1.0);
      }`}));ms.visible=!1;Kt.add(ms);var Ob=new un(.58,1.02,36,2);function Bb(){return new Tt({transparent:!0,depthWrite:!1,blending:Sn,side:Et,uniforms:{uT:xh,uOp:{value:1}},vertexShader:"varying vec2 vUv; varying vec3 vP; void main(){ vUv = uv; vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform float uT, uOp; varying vec2 vUv; varying vec3 vP;
      void main(){
        float r = length(vP.xy);
        float ang = atan(vP.y, vP.x);
        float crest = smoothstep(0.58, 0.94, r) * smoothstep(1.03, 0.95, r);
        float ripple = 0.5 + 0.5 * sin(r * 28.0 - uT * 18.0 + sin(ang * 6.0 + uT * 5.0) * 0.8);
        vec3 col = mix(vec3(0.22, 0.82, 1.0), vec3(0.95, 1.0, 1.0), crest * 0.8 + ripple * 0.35);
        gl_FragColor = vec4(col * (crest * 1.9 + ripple * 0.45) * uOp, 1.0);
      }`})}var u0=Array.from({length:4},()=>{let i=new F(Ob,Bb());return i.rotation.x=-Math.PI/2,i.visible=!1,Kt.add(i),i}),kb=new nt(.24,8,6),f0=Array.from({length:12},()=>{let i=new F(kb,new qe({color:"#ffe875",transparent:!0,opacity:.65}));return i.visible=!1,Kt.add(i),i}),Hb=new un(.78,1,20),Gb=new Je(.18,.28,11,8),d0=Array.from({length:4},()=>{let i=new De,e=new F(Hb,new qe({color:"#ff4da6",transparent:!0,opacity:.78,side:Et}));e.rotation.x=-Math.PI/2,e.position.y=.08;let t=new F(Gb,new qe({color:"#a8f6ff",transparent:!0,opacity:.92}));return t.position.y=5.5,t.visible=!1,i.add(e,t),i.userData={ring:e,bolt:t,wasStruck:!1},i.visible=!1,Kt.add(i),i}),Vb=new hn(.09,0),gh=7,Wb=Array.from({length:gh},(i,e)=>{let t=e/gh*Math.PI*2;return new L(Math.cos(t),.6+e%3*.35,Math.sin(t)).normalize()}),p0=Array.from({length:12},()=>{let i=new De,e=new qe({color:"#ffd36b",toneMapped:!1});for(let t=0;t<gh;t++)i.add(new F(Vb,e));return i.userData.mat=e,i.visible=!1,Kt.add(i),i}),Xb=new Ce,qb=new nt(.16,8,6),Yb=new qe({color:"#f6e6d0",transparent:!0,opacity:.7,depthWrite:!1}),Kf=Array.from({length:12},()=>{let i=new F(qb,Yb.clone());return i.visible=!1,i.userData={life:0,vx:0,vz:0},Kt.add(i),i}),Bf=0;function Zb(i,e,t){for(let n=0;n<6;n++){let s=Kf[Bf];Bf=(Bf+1)%Kf.length;let r=n/6*Math.PI*2;s.position.set(i,e+.1,t),s.userData.life=1,s.userData.vx=Math.cos(r)*1.6,s.userData.vz=Math.sin(r)*1.6,s.visible=!0}}var Gi=0,Kb=new Ut(.45,.06,8,16),m0=Array.from({length:4},()=>{let i=new F(Kb,new qe({color:"#2cc4d6"}));return i.rotation.x=Math.PI/2,i.visible=!1,Kt.add(i),i}),Jb={sun:"#ffd452",wave:"#5ce8ff",go:"#8affd8"},T0={};for(let i of["sun","wave","go"]){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d"),n=Jb[i];if(t.translate(64,64),t.fillStyle="rgba(26,22,48,0.72)",t.beginPath(),t.arc(0,0,58,0,Math.PI*2),t.fill(),t.lineWidth=6,t.strokeStyle=n,t.stroke(),t.fillStyle=n,t.strokeStyle=n,t.lineCap="round",i==="sun"){t.beginPath(),t.arc(0,0,17,0,Math.PI*2),t.fill(),t.lineWidth=7;for(let r=0;r<8;r++){let a=r*Math.PI/4;t.beginPath(),t.moveTo(Math.cos(a)*27,Math.sin(a)*27),t.lineTo(Math.cos(a)*40,Math.sin(a)*40),t.stroke()}}else if(i==="wave"){t.beginPath(),t.moveTo(-13,8),t.quadraticCurveTo(-13,-16,0,-16),t.quadraticCurveTo(13,-16,13,8),t.lineTo(17,12),t.lineTo(-17,12),t.closePath(),t.fill(),t.beginPath(),t.arc(0,15,4,0,Math.PI*2),t.fill(),t.lineWidth=5;for(let r of[26,37])for(let a of[-1,1])t.beginPath(),t.arc(0,0,r,a<0?Math.PI*.75:-Math.PI*.25,a<0?Math.PI*1.25:Math.PI*.25),t.stroke()}else{t.lineWidth=9,t.lineJoin="round";for(let r of[-16,6])t.beginPath(),t.moveTo(-18,r),t.lineTo(0,r+16),t.lineTo(18,r),t.stroke()}let s=new is(e);s.colorSpace=Ft,T0[i]=s}function hh(i,e=.8){let t=new Da(new wr({map:T0[i],transparent:!0,depthWrite:!1,toneMapped:!1}));return t.scale.setScalar(e),t.renderOrder=5,t}var $b={BEAM:["sun"],TOUCH:["sun"],WAVE:["wave"],GO:["go"],HOLD:["sun","wave"],SAVE:["sun","wave"]},uh={sun:hh("sun",1.1),wave:hh("wave",1.1),go:hh("go",1.1)},aa=new De,w0=new qe({color:"#ffd452",transparent:!0,opacity:.92}),Po=new F(new Xt(.32,.65,6),w0);Po.rotation.x=Math.PI;Po.position.y=1.6;var A0=new qe({color:"#ffd452",transparent:!0,opacity:.58,side:Et}),yh=new F(new un(.55,.78,20),A0);yh.rotation.x=-Math.PI/2;yh.position.y=-.35;aa.add(Po,yh,uh.sun,uh.wave,uh.go);aa.visible=!1;Kt.add(aa);function vh(i,e){Db.load(Cb(i),t=>e(t.scene,t),void 0,()=>{})}vh("prism-prop.glb",i=>{for(let e of Zf)e.clear(),e.add(i.clone())});var R0=[null,null];function ih(i,e,t=.12){if(!i||!i.actions[e])return null;let n=i.actions[e];if(i.cur!==e){let s=i.actions[i.cur];s&&s.fadeOut(t),n.reset().fadeIn(t).play(),i.cur=e}return n}function C0(i,e){vh(e,(t,n)=>{So(t),t.scale.setScalar(1.18),ca[i].clear(),ca[i].add(t);let s=new os(t),r={};for(let o of n.animations||[])r[o.name]=s.clipAction(o);r.Idle&&r.Idle.play();let a=t.getObjectByName("Brows")||null;R0[i]={root:t,mixer:s,actions:r,cur:"Idle",orbMat:t.userData.orbMat,eyesBone:t.getObjectByName("Eyes")||null,browsBone:a,browsRestY:a?a.position.y:0,mouthBone:t.getObjectByName("Mouth")||null,blinkWait:1.8+i*1.1,blinkDur:0}})}C0(0,"lumen-rigged.glb");C0(1,"tide-rigged.glb");var gs=null;function I0(i,e){if(!gs||!i||!e)return;let t=vo(gs.scene);So(t,{shellColor:e.shield==="tide"?"#2fb6d6":"#f0a030"}),t.scale.setScalar(1.12);let n=i.userData.stunRing;for(;i.children.length;)i.remove(i.children[0]);i.add(t),n&&i.add(n);let s=new os(t),r={};for(let o of gs.animations||[])r[o.name]=s.clipAction(o);let a=e.state==="stunned"?"Stun":"Run";r[a]&&r[a].play(),i.userData.rig={mixer:s,actions:r,cur:a},i.userData.spinPart=null}var ta=r0();Kt.add(ta);var Jf=Array.from({length:6},()=>{let i=new De;i.visible=!1;let e=o0(),t=new De,n=new De;return t.add(eh({shield:"lumen"})),n.add(eh({shield:"tide"})),i.add(e,t,n),i.userData={skimmer:e,crabStd:t,crabArm:n,rigStd:null,rigArm:null},Kt.add(i),i});function jb(){if(gs)for(let i of Jf)for(let[e,t,n]of[["crabStd","rigStd","#f0a030"],["crabArm","rigArm","#2fb6d6"]]){let s=i.userData[e],r=vo(gs.scene);So(r,{shellColor:n}),r.scale.setScalar(1.12),s.clear(),s.add(r);let a=new os(r),o={};for(let l of gs.animations||[])o[l.name]=a.clipAction(l);o.Run&&o.Run.play(),i.userData[t]={mixer:a,actions:o,cur:"Run"}}}vh("crab-rigged.glb",(i,e)=>{var n;gs={scene:i,animations:e.animations||[]};let t=((n=oe==null?void 0:oe.level)==null?void 0:n.enemies)||[];for(let s=0;s<we.enemies.length;s++)t[s]&&I0(we.enemies[s],t[s]);jb()});var na=null;vh("tempest-rigged.glb",(i,e)=>{So(i),i.scale.setScalar(.98),dh.clear(),dh.add(i);let t=new os(i),n={};for(let s of e.animations||[])n[s.name]=t.clipAction(s);n.Sweep&&n.Sweep.play(),na={mixer:t,actions:n,cur:"Sweep",coreMat:i.userData.coreMat}});var wt=new De;Kt.add(wt);var Js=-1,P0="",we={platforms:new Map,crystals:new Map,plates:new Map,seesaws:new Map,switches:new Map,latches:new Map,crates:new Map,gears:[],motes:[],enemies:[],sockets:[],goal:null,walls:[],pumps:[],bells:[],mirrors:[],lock:null,storm:null,glyphs:[],waveObstacles:[],waveLaunch:null};function Qb(i,e,t){var a;Js=e,P0=t,(a=sa.setChapter)==null||a.call(sa,e),sa.setIsles(i.platforms),wt.traverse(o=>{o.isMesh&&o.geometry&&o.geometry.dispose()}),wt.clear();for(let o of[we.platforms,we.crystals,we.plates,we.seesaws,we.switches,we.latches,we.crates])o.clear();we.gears.length=0,we.motes.length=0,we.enemies.length=0,we.sockets.length=0,we.walls.length=0,we.pumps.length=0,we.bells.length=0,we.mirrors.length=0,we.lock=we.storm=null,we.glyphs.length=0,we.waveObstacles.length=0,we.waveLaunch=null;for(let o of i.platforms){let l=Wm(o,i.platforms);wt.add(l),we.platforms.set(o.id,l)}for(let o of i.gears||[]){let l=Xm(o);wt.add(l),we.gears.push(l)}for(let o of i.motes||[]){let l=new F(new hn(.28,0),Rt.mote);l.position.set(o.x,o.y,o.z),wt.add(l),we.motes.push(l)}for(let o of i.enemies||[]){let l=eh(o);l.position.set(o.x,o.y,o.z);let h=new F(new Ut(.38,.045,6,14),new qe({color:"#ffe875"}));h.rotation.x=Math.PI/2,h.position.y=1.25,h.visible=!1,l.add(h),l.userData.stunRing=h,gs&&I0(l,o),wt.add(l),we.enemies.push(l)}for(let o of i.crystals||[]){let l=new De;l.position.set(o.x,o.y,o.z);let h=wo(i,o.x,o.y,o.z)-.03,u=Math.max(.3,o.y-.5-h),f=new F(new Je(.45,.6,u,10),Rt.stone);f.position.y=h+u/2-o.y;let c=new F(new Ut(.5,.06,6,20),Rt.brass);c.rotation.x=Math.PI/2,c.position.y=h+u-o.y,l.add(c);let d=new F(new hn(.54),Rt.crystalOff);l.add(f,d),l.userData.gem=d,wt.add(l),we.crystals.set(o.id,l)}for(let o of i.seesaws||[]){let l=new De;l.position.set(o.x,o.y,o.z);let h=new F(new Xt(.45,.5,4),Rt.metal);h.position.y=-.1,l.add(h);let u=new F(new dt(o.w,.18,1.45),Rt.ruler);l.add(u),wt.add(l),we.seesaws.set(o.id,u)}for(let o of i.switches||[]){let l=new F(new Je(.55,.65,.35,14),Rt.brass);l.position.set(o.x,o.y,o.z),wt.add(l),we.switches.set(o.id,l)}for(let o of i.latches||[]){let l=new F(new dt(.68,1.5,1.3),Rt.latch);l.position.set(o.x,o.y,o.z),wt.add(l),we.latches.set(o.id,l);let h=wo(i,o.x,o.y,o.z)-.03,u=o.y+1.3-h;for(let f of[-1,1]){let c=new F(new dt(.5,u,.5),Rt.stone);c.position.set(o.x,h+u/2,o.z+f*1),wt.add(c);let d=new F(new nt(.3,10,8),Rt.brass);d.position.set(o.x,h+u+.15,o.z+f*1),wt.add(d)}}for(let o of i.springs||[]){let l=new F(new Je(o.r*.85,o.r*.95,.3,14),Rt.spring);l.position.set(o.x,o.y,o.z),wt.add(l)}for(let o of i.crates||[]){let l=new De;if(l.position.set(o.x,o.y,o.z),o.id==="saltTut")for(let h of[-2.4,-.8,.8,2.4]){let u=new F(new Je(.58,.72,2.1,7),Rt.glass);u.position.set(0,.25,h);let f=new F(new hn(.32),Rt.fuse);f.position.set(0,.25,h),l.add(u,f)}else{let h=new F(new Je(.75,.85,1.35,8),Rt.glass),u=new F(new hn(.36),Rt.fuse);l.add(h,u)}wt.add(l),we.crates.set(o.id,l)}if(i.pegWall){let o=i.pegWall,l=o.xMax-o.xMin+1.2,h=o.yMax-o.yMin+1.2;wt.add(jm(o,wo(i,(o.xMin+o.xMax)/2,o.yMin,o.z+.5)-.03))}for(let o of i.pegSockets||[]){let l=new F(new Ut(.46,.07,8,18),Rt.socket);l.position.set(o.x,o.y,o.z+.12),wt.add(l),we.sockets.push(l)}let n=(o,l,h)=>wo(i,o,l,h)-.03;for(let o of i.walls||[]){let l=Qm(o,n(o.x,o.y+.3,o.z));wt.add(l),we.walls.push(l)}if(i.pool){let o=i.pool,l=new et({color:"#7a4c2b",roughness:.9}),h=Math.round(o.w/1.75);for(let u of[-1,1])for(let f=0;f<=h;f++){let c=new F(new Je(.16,.2,1.6,7),l);c.position.set(o.x-o.w/2+f*o.w/h,-.5,o.z+u*(o.d/2+.15)),c.castShadow=!0,wt.add(c)}for(let u of[-1,1]){let f=new F(new Je(.04,.04,o.w,5),new et({color:"#e8d3a0"}));f.rotation.z=Math.PI/2,f.position.set(o.x,.15,o.z+u*(o.d/2+.15)),wt.add(f)}}for(let o of i.pumps||[]){let l=e0(o,n(o.x,o.y+.3,o.z));wt.add(l),we.pumps.push(l)}for(let o of i.bells||[]){let l=-2.5;for(let u of i.platforms){let f=u.y+u.h/2;f<=o.y+.35&&Math.abs(o.x-u.x)<=u.w/2&&Math.abs(o.z-u.z)<=u.d/2&&f>l&&(l=f)}let h=t0(o,l);h.userData.pivot.position.y=Math.max(1.85,o.y-l+.3),wt.add(h),we.bells.push(h)}let s=i.mirrorRig;if(s){let o=n(s.padX,s.y,s.padZ);wt.add(i0(s,o));for(let l of s.mirrors){let h=n0(l,s.y,n(l.x,s.y,l.z));wt.add(h),we.mirrors.push(h)}we.lock=Ff(s.lock,s.y,n(s.lock.x,s.y,s.lock.z),!1),wt.add(we.lock),we.storm=Ff(s.storm,s.y,n(s.storm.x,s.y,s.storm.z),!0),wt.add(we.storm)}let r=(o,l,h,u,f)=>{let c=hh(o,.62);c.position.set(l,h,u),c.userData.y0=h,c.userData.done=f,wt.add(c),we.glyphs.push(c)};if((i.walls||[]).forEach((o,l)=>{o.breakBy&&r(o.breakBy==="patch"?"wave":"sun",o.x,n(o.x,o.y+.3,o.z)+3,o.z,h=>h.walls[l].open)}),(i.pumps||[]).forEach(o=>r("wave",o.x,n(o.x,o.y+.3,o.z)+2.4,o.z,null)),(i.bells||[]).forEach((o,l)=>r("wave",o.x,o.y+1,o.z,h=>h.bells[l].rung)),s&&(s.mirrors.forEach(o=>r("wave",o.x,s.y+1.3,o.z,l=>l.mirrorRig.lock.lit)),r("sun",s.padX,n(s.padX,s.y,s.padZ)+1.6,s.padZ,o=>o.mirrorRig.lock.lit)),(i.crystals||[]).forEach((o,l)=>r("sun",o.x,o.y+1.3,o.z,h=>h.crystals[l].charged)),(i.crates||[]).forEach((o,l)=>r("wave",o.x,o.y+1.6,o.z,h=>h.crates[l].broken)),i.waveRun){let o=new F(new un(1.15,1.55,28),new qe({color:"#5ce8ff",transparent:!0,opacity:.78,side:Et,depthWrite:!1}));o.rotation.x=-Math.PI/2,o.position.set(72.6,.06,0),wt.add(o),we.waveLaunch=o,r("wave",72.6,1.8,0,l=>{var h,u;return((h=l.waveRun)==null?void 0:h.active)||((u=l.waveRun)==null?void 0:u.done)}),(i.waveRun.obstacles||[]).forEach((l,h)=>{let u=a0(l);wt.add(u),we.waveObstacles.push(u),l.kind==="buoy"&&r("sun",l.x,5.25,0,f=>{var c,d,p;return(p=(d=(c=f.waveRun)==null?void 0:c.obstacles)==null?void 0:d[h])==null?void 0:p.open})})}if(i.goal){let o=new F(new Ut(1.25,.16,10,22),Rt.goalLock);o.position.set(i.goal.x,i.goal.y+1.25,i.goal.z),wt.add(o),we.goal=o}}function e1(i,e){if(!e)return i;if(e.compact){if(!(i!=null&&i.level)||i.chapter!==e.chapter)return i}else return e;if(i.variant=e.variant||i.variant||"coastal",i.synergy=!!e.synergy,i.phase=e.phase,i.paused=e.paused,i.event=e.event,i.call=e.call,i.story=e.story,i.speaker=e.speaker,i.voiceId=e.voiceId,i.objective=e.objective,i.nails=e.nails,i.beams=e.beams,i.waves=e.waves,i.trails=e.trails,i.pings=e.pings,i.sparks=e.sparks,e.fx&&(i.fx=e.fx),e.players&&i.players)for(let p=0;p<e.players.length;p++)i.players[p]&&Object.assign(i.players[p],e.players[p]);let t=new Set(e.activePlats||[]);for(let p of i.level.platforms)p.active=t.has(p.id);let n=i.level.crystals||[];if(e.crystals)for(let p=0;p<n.length;p++)n[p].charged=!!e.crystals[p];let s=i.level.seesaws||[];if(e.seesaws)for(let p=0;p<s.length;p++)s[p].tilt=e.seesaws[p];let r=i.level.switches||[];if(e.switches)for(let p=0;p<r.length;p++)r[p].triggered=!!e.switches[p];let a=i.level.latches||[];if(e.latches)for(let p=0;p<a.length;p++){let x=e.latches[p];x&&(a[p].pinned=!!x[0],a[p].locked=!!x[1],a[p].phase=x[2])}let o=i.level.crates||[];if(e.crates)for(let p=0;p<o.length;p++)o[p].broken=!!e.crates[p];let l=i.level.gears||[];if(e.gears)for(let p=0;p<l.length;p++)l[p].angle=e.gears[p];let h=i.level.motes||[];if(e.motes)for(let p=0;p<h.length;p++)h[p].taken=!!e.motes[p];let u=i.level.enemies||[];if(e.enemies)for(let p=0;p<u.length;p++){let x=e.enemies[p];x&&(u[p].x=x[0],u[p].y=x[1],u[p].z=x[2],u[p].facing=x[3],u[p].state=x[4])}let f=i.level.walls||[];if(e.walls)for(let p=0;p<f.length;p++)f[p].open=!!e.walls[p];e.liftTimer!=null&&(i.level.liftTimer=e.liftTimer);let c=i.level.mirrorRig;if(c&&e.mirrors)for(let p=0;p<c.mirrors.length;p++)c.mirrors[p].o=e.mirrors[p];c&&e.mirrorLock&&(c.lock.lit=!!e.mirrorLock[0],c.storm.tripped=!!e.mirrorLock[1]);let d=i.level.bells||[];if(e.bells)for(let p=0;p<d.length;p++)d[p].rung=!!e.bells[p];if(i.level.goal&&(i.level.goal.unlocked=!!e.goalOpen),e.waveRun&&i.level.waveRun){let p=i.level.waveRun,x=e.waveRun;p.active=!!x[0],p.done=!!x[1],p.x=x[2],p.y=x[3],p.z=x[4],p.vz=x[5],p.boost=x[6],p.aimAngle=x[7],p.hp=x[8],p.kos=x[9];let g=x[10]||[];for(let m=0;m<p.obstacles.length;m++)p.obstacles[m].kind==="buoy"?p.obstacles[m].open=!!g[m]:p.obstacles[m].hit=!!g[m];p.attackers=(x[11]||[]).map(m=>({id:m[0],kind:m[1]===0?"skimmer":"torpedo",armored:m[1]===2,x:m[2],y:m[3],z:m[4],stunned:!!m[5]}))}return e.boss&&i.level.boss&&Object.assign(i.level.boss,e.boss),i}var oa=0,L0=la,on=wf([{id:"solo-lumen",name:"Lumen"}],ah,b0),oe=qc(on),$f=-1;function t1(){Im(on,"coastal"),oe.variant="coastal"}var n1=()=>{};function D0(){oa=1-oa;for(let i=0;i<2;i++)on.players[i].bot=i!==oa,on.players[i].input=ai(),on.players[i].lastInput=-100;fh==null||fh.reset(!0)}var fh=la?null:Um(i=>{if(i.t==="coop:quit"){location.href="/";return}if(i.t==="coop:variant")return;let e=on.players[oa];e&&Af(on,e.id,i)},{onSwap:D0,onVariant:n1}),jf=!1;function Qf(){for(let i of document.querySelectorAll("[data-ch]")){let e=Number(i.dataset.ch),t=i.dataset.baseLabel||i.textContent.replace(/ ✓$/,"");i.dataset.baseLabel=t,i.textContent=In.cleared.includes(e)?`${t} \u2713`:t}}if(la)window.addEventListener("message",i=>{var e;i.source!==parent||i.origin!==location.origin||((e=i.data)==null?void 0:e.t)==="coop:state"&&i.data.g&&(oe=e1(oe,i.data.g))}),parent.postMessage({t:"coop:ready"},location.origin);else{Qf();for(let e of document.querySelectorAll("[data-ch]"))e.classList.toggle("on",Number(e.dataset.ch)===ah),e.onclick=()=>{ah=Number(e.dataset.ch);for(let t of document.querySelectorAll("[data-ch]"))t.classList.toggle("on",t===e)};t1();let i=()=>{on=wf([{id:"solo-lumen",name:"Lumen"}],ah,b0),oa=0,on.players[0].bot=!1,on.players[1].bot=!0,oe=qc(on),Js=-1,Co=-1,$f=-1,td(),L0=!0,jf=!1,pt("help").style.display="none"};pt("begin").textContent="Start Adventure",pt("begin").onclick=i,(window.__COOP_AUTOSTART__||Ro.get("autostart")==="1")&&(window.__COOP_AUTOSTART__=!1,i()),pt("swap").onclick=D0,pt("exit").onclick=()=>{location.href="/"}}function N0(){let i=pt("world").clientWidth,e=pt("world").clientHeight;!i||!e||(ia.setPixelRatio(Math.min(window.devicePixelRatio||1,1.25)),ia.setSize(i,e,!1),Yn.setSize(i*ia.getPixelRatio(),e*ia.getPixelRatio()),li.aspect=i/e,li.updateProjectionMatrix())}new ResizeObserver(N0).observe(pt("world"));N0();var g0=performance.now(),kf=0,x0=[!1,!1],y0=[!0,!0],To=[0,0],it=[new L(-11.5,.6,-1.3),new L(-11.5,.6,1.3)],Hf=[0,0],Gf=0,ed=new L(-8,6,12),ra=new L(-9,1.5,0),ps=new L,Zt=new L,jr=new L,Qr=new L,ea=new L,v0=new L(0,1,0);function _0(i,e,t){let n=(e-i+Math.PI)%(Math.PI*2)-Math.PI;return n<-Math.PI&&(n+=Math.PI*2),i+n*t}var i1={lumen:"LUMEN",tide:"TIDE",boss:"TEMPEST-9"},s1={lumen:"#ffd452",tide:"#5ce8ff",both:"#68ffcf"},_n={chapter:"",call:"",story:"",speaker:"",objLabel:"",objWho:"",variant:""},qn={beam:0,wave:0,spring:0,dash:0,mote:0,ko:0},sh=[.06,.19],Ao=0,M0=-9999,Mn={x:0,y:0,z:0,ttl:0,max:1.35},Pn={x:0,y:0,z:0,ttl:0,max:2.2},fn={plats:new Map,walls:[],lockLit:!1,goalOpen:!1,seeded:!1};function r1(i){var r,a,o,l,h,u;if(fn.plats.clear(),fn.walls.length=0,!i){fn.seeded=!1;return}for(let f of i.platforms||[])fn.plats.set(f.id,f.active!==!1);for(let f of i.walls||[])fn.walls.push(!!f.open);fn.lockLit=!!((a=(r=i.mirrorRig)==null?void 0:r.lock)!=null&&a.lit),fn.goalOpen=!!((o=i.goal)!=null&&o.unlocked),fn.seeded=!0,Mn.ttl=0;let e=i.boss,t=(l=oe==null?void 0:oe.players)==null?void 0:l[0],n=(h=oe==null?void 0:oe.players)==null?void 0:h[1],s=(u=t==null?void 0:t.x)!=null?u:-11.5;t&&n&&(it[0].set(t.x,t.y,t.z),it[1].set(n.x,n.y,n.z),ed.set(s-2,8.2,(t.z||0)+15),ra.set(s+4,(t.y||.6)+1.3,t.z||0)),Pn.x=e?e.x:s+5.5,Pn.y=e?(e.y||1.5)+1.6:2.2,Pn.z=e?e.z:-1.2,Pn.ttl=1.8,Pn.max=1.8}function rh(i,e,t,n,s=1.35){n-M0<1800||(M0=n,Mn.x=i,Mn.y=e,Mn.z=t,Mn.ttl=s,Mn.max=s)}function Vf(i=.22,e=.38,t=.046){var n,s;Gi=Math.max(Gi,i),Ao=Math.max(Ao,t),(n=Yn.pulseBloom)==null||n.call(Yn,e),Nm(Math.round(t*1600),Math.min(.85,i*1.6),.35);try{(s=navigator.vibrate)==null||s.call(navigator,20)}catch(r){}}var Wf=i=>_t((i-ra.x)/10.5,-.75,.75),Xf={y:-2.47,surface:"wood"};function U0(i,e,t,n){let s=-2.5,r="wood";if(i!=null&&i.platforms)for(let a of i.platforms){if(a.active===!1)continue;let o=a.y+a.h/2;o<=t+.35&&Math.abs(e-a.x)<=a.w/2+.35&&Math.abs(n-a.z)<=a.d/2+.35&&o>s&&(s=o,r=a.dark?"light":a.kind||"wood")}for(let a of(i==null?void 0:i.gears)||[]){let o=a.y+.22;o<=t+.35&&Math.hypot(e-a.x,n-a.z)<=a.r+.25&&o>s&&(s=o,r="gear")}return Xf.y=s+.03,Xf.surface=r,Xf}function wo(i,e,t,n){return U0(i,e,t,n).y}function z0(i){var z,K,$,X,ne,te,le,fe,_e,Me,xe,st,ft,Ye,H,ie,J,Ie;let e=Math.min(.1,(i-g0)/1e3);g0=i;let t=Ao>0;t&&(Ao=Math.max(0,Ao-e));let n=t?0:e;if(!la&&L0&&!t){try{let se=navigator.getGamepads?Yc((z=navigator.getGamepads())==null?void 0:z[1]):null;se&&on.players[1]&&(se.active&&(on.players[1].bot=!1),on.players[1].bot||Af(on,on.players[1].id,se))}catch(se){}kf+=e;let U=0;for(;kf>=1/60&&U++<6;)Dm(on,1/60),kf-=1/60;oe=qc(on);let q=on.players[oa];if(fh.update(oe,{id:q.id,isHost:!1}),oe.phase==="victory"&&!jf){jf=!0;for(let j of[1,2,3])In.cleared.includes(j)||In.cleared.push(j);let se=Math.round(oe.time||0);(!In.bestTime||se>0&&se<In.bestTime)&&(In.bestTime=se),Vi||(Vi=!0,In.crown=!0,mh()),ch(),Qf();let ce=pt("help");if(ce){ce.querySelector("strong").textContent="Starlight Beacon Restored! \u{1F451}";let j=oe.players.reduce((ye,We)=>{var ht;return ye+(((ht=We.stats)==null?void 0:ht.combos)||0)},0);ce.querySelector("span").innerHTML=`You calmed <b>Tempest-9</b> in <b>${se}s</b> with <b>${j}</b> co-op combos &amp; unlocked the <b>Starlight Crown</b>!`,pt("begin").textContent="Play Again",ce.style.display="flex"}}}let s="coastal";oe.level&&(Js!==oe.chapter||P0!==s)&&(Js>0&&oe.chapter>Js&&!In.cleared.includes(Js)&&(In.cleared.push(Js),ch(),Qf()),Qb(oe.level,oe.chapter,s),r1(oe.level),yt.preloadChapter(oe.chapter)),xh.value=i/1e3,sa.update(i/1e3),(K=yt.setSynergy)==null||K.call(yt,!!oe.synergy);let r=yt.getVoiceState?yt.getVoiceState():{speaker:null,mouth:0},a=oe.chapterTitle||"Lumen & Tide";_n.chapter!==a&&(_n.chapter=a,pt("chapterLabel").textContent=a,_n.chapterAt=i),pt("hud").classList.toggle("quiet",i-(_n.chapterAt||0)>3500);let o=oe.call||"";_n.call!==o&&(_n.call=o,pt("call").textContent=o);let l=oe.story||"";pt("storyText")&&_n.story!==l&&(_n.story=l,pt("storyText").textContent=l);let h=oe.speaker||"lumen";pt("speakerTag")&&_n.speaker!==h&&(_n.speaker=h,pt("speakerTag").textContent=i1[h]||"LUMEN",pt("speakerTag").className=h);let u=oe.objective;if(pt("objPill")){let U=(u==null?void 0:u.label)||"",q=(u==null?void 0:u.who)||"both";(_n.objLabel!==U||_n.objWho!==q)&&(_n.objLabel=U,_n.objWho=q,U?(pt("objPill").textContent=U,pt("objPill").className=q,pt("objPill").style.display=""):pt("objPill").style.display="none")}let f=(($=oe.level)==null?void 0:$.motes)||[],c=f.filter(U=>U.taken).length;c>=3&&!In.crown&&(In.crown=!0,Vi=!0,ch(),mh());let d=`${c} / ${f.length}`;if(pt("moteCount")&&_n.motes!==d&&(_n.motes=d,pt("moteCount").querySelector("b").textContent=d),u&&oe.phase!=="victory"){aa.visible=!0,aa.position.set(u.x,u.y,u.z),Po.position.y=1.55+Math.sin(i*.006)*.24,Po.rotation.y=i*.0028,yh.scale.setScalar(.85+Math.sin(i*.007)*.2);let U=s1[u.who]||"#68ffcf";w0.color.set(U),A0.color.set(U);let q=$b[u.action]||[],se=1.1*(1+Math.max(0,Math.sin(i*.008))*.12);["sun","wave","go"].forEach(ce=>{let j=uh[ce],ye=q.indexOf(ce);j.visible=ye>=0,ye>=0&&(j.position.set(q.length>1?ye?.65:-.65:0,2.25+Math.sin(i*.006)*.2,0),j.scale.setScalar(se))})}else aa.visible=!1;yt.setMode(oe.phase==="victory"?"victory":oe.chapter===3?"boss":oe.chapter===2?"mystic":"explore");let p=Wf(it[0].x),x=Wf(it[1].x);if(oe.fx&&(oe.fx.beam>qn.beam&&yt.play("beam",p),oe.fx.wave>qn.wave&&yt.play("wave",x),oe.fx.spring>qn.spring&&yt.play("spring",(p+x)*.5),(oe.fx.dash||0)>qn.dash&&yt.play("dash",(p+x)*.5),(oe.fx.mote||0)>qn.mote&&yt.play("mote",(p+x)*.5),(oe.fx.ko||0)>qn.ko&&(yt.play("ko",(p+x)*.5),Vf(.22,.36,.045)),qn.beam=oe.fx.beam,qn.wave=oe.fx.wave,qn.spring=oe.fx.spring,qn.dash=oe.fx.dash||0,qn.mote=oe.fx.mote||0,qn.ko=oe.fx.ko||0),oe.event!==$f){$f=oe.event,yt.isEnabled()&&Co!==oe.event&&(Co=oe.event,yt.speak(oe.voiceId,oe.speaker));let U=oe.call||"";/restored|victory/i.test(U)?(yt.play("victory"),(X=Yn.pulseBloom)==null||X.call(Yn,.6)):/core struck/i.test(U)?(yt.play("bossHit"),Vf(.46,.55,.056)):/blinded/i.test(U)?(yt.play("blind"),(ne=Yn.pulseBloom)==null||ne.call(Yn,.32)):/shattered/i.test(U)?(yt.play("shatter",x),Vf(.2,.34,.042)):/recalled/i.test(U)?yt.play("recall",p):/geyser/i.test(U)?yt.play("spring",x):/raised|lowered|recovered|complete|sun-bridge/i.test(U)?yt.play("switch"):/over here/i.test(U)&&yt.play("ping")}if(oe.level&&fn.seeded&&oe.phase!=="victory"){for(let ce of oe.level.platforms){let j=fn.plats.get(ce.id),ye=ce.active!==!1;j===!1&&ye&&!ce.dark&&rh(ce.x,ce.y+.5,ce.z,i,1.3),fn.plats.set(ce.id,ye)}let U=oe.level.walls||[];for(let ce=0;ce<U.length;ce++){let j=!!U[ce].open;fn.walls[ce]===!1&&j&&rh(U[ce].x,U[ce].y+1,U[ce].z,i,1.35),fn.walls[ce]=j}let q=!!((le=(te=oe.level.mirrorRig)==null?void 0:te.lock)!=null&&le.lit);if(!fn.lockLit&&q){let ce=oe.level.mirrorRig.lock;rh(ce.x,oe.level.mirrorRig.y+.6,ce.z,i,1.4)}fn.lockLit=q;let se=!!((fe=oe.level.goal)!=null&&fe.unlocked);if(!fn.goalOpen&&se&&oe.chapter!==3){let ce=oe.level.goal;rh(ce.x,ce.y+1.2,ce.z,i,1.4)}fn.goalOpen=se}if(oe.level){for(let re of oe.level.platforms){let I=we.platforms.get(re.id);if(!I)continue;let be=re.active!==!1;if(re.kind==="float"){let C=I.userData.rise=((_e=I.userData.rise)!=null?_e:0)+((be?1:0)-((Me=I.userData.rise)!=null?Me:0))*(1-Math.exp(-6*e));I.position.y=(1-C)*-.85+Math.sin(i*.003+re.x)*.05,I.rotation.z=Math.sin(i*.002+re.x)*.03*(1-C*.5);continue}if(re.dark){let C=I.userData;C.k=((xe=C.k)!=null?xe:0)+((be?1:0)-((st=C.k)!=null?st:0))*(1-Math.exp(-8*e)),C.mat.opacity=.22+C.k*.73,C.mat.emissiveIntensity=.25+C.k*.6+(re.lit?.3:0),C.mat.depthWrite=C.k>.6,C.rune.material.opacity=re.lit?.95:.3+C.k*.5;continue}be&&!I.visible&&(I.userData.onAt=i),I.visible=be;let de=I.userData.planks;if(de&&be){let C=(i-(I.userData.onAt||0))/1e3;for(let _=0;_<de.length;_++){let V=_t((C-_*.06)/.35,0,1),R=1-Math.pow(1-V,3);de[_].scale.set(1,1,Math.max(.001,R)),de[_].position.y=de[_].userData.y0-(1-R)*.6+Math.sin(i*.002+_*.6)*.02}}}let U=oe.level.gears||[];for(let re=0;re<we.gears.length;re++)U[re]&&(we.gears[re].rotation.y=-U[re].angle);let q=oe.level.motes||[];for(let re=0;re<we.motes.length;re++){let I=we.motes[re],be=q[re];I&&be&&(I.visible=!be.taken,I.rotation.y=i*.003+re,I.position.y=be.y+Math.sin(i*.004+re)*.16)}let se=oe.level.enemies||[];for(let re=0;re<we.enemies.length;re++){let I=we.enemies[re],be=se[re];if(!(!I||!be)&&(I.visible=be.state!=="ko"&&be.state!=="hidden",I.visible)){let de=I.userData.rig;if(de)I.position.set(be.x,be.y,be.z),I.rotation.y=-be.facing,I.rotation.z=0,ih(de,be.state==="stunned"?"Stun":"Run",.1),de.mixer.update(n);else{let C=be.state==="patrol"?Math.abs(Math.sin(i*.014+re))*.09:0;I.position.set(be.x,be.y+C,be.z),I.rotation.y=-be.facing,I.rotation.z=be.state==="stunned"?Math.PI:Math.sin(i*.014+re)*.08,I.userData.spinPart&&(I.userData.spinPart.rotation.y=i*(be.state==="stunned"?.002:.012))}I.userData.stunRing&&(I.userData.stunRing.visible=be.state==="stunned",I.userData.stunRing.rotation.z=i*.01)}}for(let re of oe.level.crystals||[]){let I=we.crystals.get(re.id);I&&I.userData.gem&&(I.userData.gem.material=re.charged?Rt.crystalOn:Rt.crystalOff,I.userData.gem.rotation.y=i*.0022,I.userData.gem.position.y=Math.sin(i*.004)*.1)}for(let re of oe.level.seesaws||[]){let I=we.seesaws.get(re.id);I&&(I.rotation.z=re.tilt*.34)}for(let re of oe.level.switches||[]){let I=we.switches.get(re.id);I&&(I.material=re.triggered?Rt.brassOn:Rt.brass)}for(let re of oe.level.latches||[]){let I=we.latches.get(re.id);I&&(I.position.y=re.y+(re.pinned||re.locked?0:Math.sin(re.phase)*.45),I.material=re.locked?Rt.latchDone:re.pinned?Rt.latchPin:Rt.latch)}for(let re of oe.level.crates||[]){let I=we.crates.get(re.id);I&&(I.visible=!re.broken)}for(let re of we.glyphs){let I=re.userData.done?!!re.userData.done(oe.level):!1,be=u&&oe.phase!=="victory"&&Math.hypot(re.position.x-u.x,re.position.z-u.z)<1.6;re.visible=!I&&!be,I||(re.position.y=re.userData.y0+Math.sin(i*.003+re.userData.y0*3)*.08)}let ce=oe.level.walls||[];for(let re=0;re<we.walls.length;re++){let I=we.walls[re],be=ce[re],de=I.userData;be&&(de.slide?(de.slide.position.y+=((be.open?-2.7:0)-de.slide.position.y)*(1-Math.exp(-5*e)),de.slide.visible=de.slide.position.y>-2.6):(be.kind==="ice"||be.kind==="dark")&&(de.gone=((ft=de.gone)!=null?ft:0)+((be.open?1:0)-((Ye=de.gone)!=null?Ye:0))*(1-Math.exp(-7*e)),I.visible=de.gone<.97,I.scale.set(1,Math.max(.01,1-de.gone),1),de.puffs&&de.puffs.forEach((C,_)=>{C.position.y+=Math.sin(i*.002+_)*.002,C.scale.setScalar(1+Math.sin(i*.003+_*1.3)*.08+de.gone)})),de.curtain&&(de.curtain.material.opacity=.3+Math.sin(i*.004+re)*.1,de.sigil.rotation.y=i*.002))}let j=oe.level.liftTimer||0;for(let re of we.pumps)re.userData.wheel.rotation.z+=e*(j>0?9:.4),re.userData.gem.material.emissiveIntensity=j>0?3+Math.sin(i*.02):1;let ye=oe.level.bells||[];for(let re=0;re<we.bells.length;re++){let I=we.bells[re].userData,be=ye[re];if(!be)continue;be.rung&&!I.rungAt&&(I.rungAt=i),be.rung||(I.rungAt=0);let de=I.rungAt?(i-I.rungAt)/1e3:99;I.pivot.rotation.z=Math.sin(de*14)*.5*Math.exp(-de*1.4)+Math.sin(i*.0015+re)*.04,I.bell.material.emissiveIntensity=be.rung?.9+Math.sin(i*.004)*.2:0}let We=oe.level.mirrorRig;if(We){for(let be=0;be<we.mirrors.length;be++){let de=we.mirrors[be].userData.turn,C=zf(We.mirrors[be].o);de.rotation.y+=(C-de.rotation.y)*(1-Math.exp(-10*e))}let re=we.lock.userData.gem,I=we.storm.userData.gem;re.rotation.y=i*.0015,I.rotation.y=-i*.0015,re.material.emissiveIntensity=We.lock.lit?3:.6,I.material.emissiveIntensity=We.storm.tripped?2+Math.sin(i*.015)*1:.6,I.material.emissive.set(We.storm.tripped?"#ff2e6e":"#8a3cff")}let ht=.9+Math.sin(i*.006)*.16;for(let re of we.sockets)re.scale.setScalar(ht);we.goal&&oe.level.goal&&(we.goal.material=oe.level.goal.unlocked?Rt.goalOpen:Rt.goalLock,we.goal.rotation.y=i*.0014);let Oe=oe.level.boss,St=!!Oe&&Oe.state!=="defeated";if(js.visible=St,Yf.visible=St,pt("bossBar").hidden=!Oe,Oe){if(pt("bossFill").style.width=`${Math.round(Oe.hp/Oe.maxHp*100)}%`,Gf=_0(Gf,Oe.angle,1-Math.exp(-14*e)),js.position.set(Oe.x,Oe.y+(Oe.state==="hurt"?Math.sin(i*.04)*.18:0),Oe.z),js.rotation.y=Gf,na){let re=Oe.state==="hurt"?"Hurt":Oe.state==="jammed"?"Jammed":"Sweep";if(ih(na,re,.15),na.mixer.update(n),na.coreMat){let I=r.speaker==="boss"?r.mouth*3.2:0;na.coreMat.emissiveIntensity=(Oe.state==="jammed"?5.2+Math.sin(i*.02)*1.4:3.4+Math.sin(i*.01)*.5)+I}}else ph.userData.gear.rotation.z=i*.002,ph.userData.core.scale.setScalar(1+Math.sin(i*.012)*.12);Yf.position.set(Oe.x,.06,Oe.z),Io.visible=!!Oe.suctionActive&&Oe.state==="sweep",Io.rotation.z=i*.008}let mt=(Oe==null?void 0:Oe.hazards)||[];for(let re=0;re<d0.length;re++){let I=d0[re],be=mt[re];if(I.visible=!!be,be){I.position.set(be.x,.05,be.z);let de=1-Math.max(0,be.ttl/1.35);I.userData.ring.scale.setScalar(be.r*(.55+de*.45)),I.userData.ring.material.color.set(be.struck?"#a8f6ff":"#ff4da6"),be.struck&&!I.userData.wasStruck&&(yt.play("thunder"),Gi=Math.max(Gi,.25)),I.userData.wasStruck=!!be.struck,I.userData.bolt.visible=!!be.struck}else I.userData.wasStruck=!1}let Pe=Oe==null?void 0:Oe.big;if(oh.visible=!!Pe,Pe){let re=Pe.ttl<.8,I=oh.userData;oh.position.set(Pe.x,wo(oe.level,Pe.x,3,Pe.z)+.04,Pe.z);let be=1+Math.sin(i*(re?.06:.012))*.06;I.ring.scale.setScalar(Pe.r*be),I.fill.scale.setScalar(Pe.r*(re?1:.6));let de=re?"#ffffff":"#ff4da6";I.ring.material.color.set(de),I.fill.material.opacity=re?.45:.22,I.arrow.position.y=3.2+Math.sin(i*.01)*.25}}let g=((H=oe.level)==null?void 0:H.waveRun)||null,m=!!(g!=null&&g.active),M=m?1:la?1-Math.exp(-18*e):1;for(let U=0;U<2;U++){let q=oe.players[U],se=xs[U],ce=ca[U],j=Lb[U];if(!q)continue;let ye=Wf(it[U].x);q.vy>7.5&&!x0[U]&&yt.play("jump",ye),x0[U]=q.vy>7.5,q.grounded&&!y0[U]&&!m&&(yt.play("land",ye),To[U]=.18,Zb(q.x,q.y,q.z),sh[U]=.22),y0[U]=!!q.grounded,To[U]=Math.max(0,To[U]-e);let We=q.x-it[U].x,ht=q.y-it[U].y,Oe=q.z-it[U].z;We*We+ht*ht+Oe*Oe>16?it[U].set(q.x,q.y,q.z):(it[U].x+=We*M,it[U].y+=ht*M,it[U].z+=Oe*M);let St=-q.facing+Math.PI/2;Hf[U]=_0(Hf[U],St,m?1-Math.exp(-20*e):M);let mt=Math.hypot(q.vx,q.vz),Pe=R0[U],re=!Pe&&q.grounded&&mt>.4&&!m?Math.abs(Math.sin(i*.017))*.09:0;if(se.position.set(it[U].x,it[U].y+re,it[U].z),se.rotation.y=Hf[U],(q.dashAnim||0)>.02)Pe&&Pe.actions.Dash?(ce.scale.set(.95,.95,1.12),se.rotation.x=.14):(ce.scale.set(.84,.84,1.32),se.rotation.x=.28);else if(To[U]>0){let de=To[U]/.18;ce.scale.set(1+.2*de,1-.22*de,1+.2*de),se.rotation.x=0}else if(!q.grounded&&Math.abs(q.vy)>2){let de=Math.min(.22,Math.abs(q.vy)*.016);ce.scale.set(1-de*.5,1+de,1-de*.5),se.rotation.x=_t(mt*.03,0,.22)}else ce.scale.set(1,1,1),se.rotation.x=m?U===1?.14:.06:!Pe&&q.powerAnim>0?Math.sin(q.powerAnim*18)*.35:_t(mt*.024,0,.16);if(Pe){let de="Idle";(q.stun||0)>0?de="Stun":(q.dashAnim||0)>.02&&Pe.actions.Dash?de="Dash":(q.powerAnim||0)>.04?de="Cast":q.grounded?mt>.45&&!m&&(de="Run"):de="Jump";let _=ih(Pe,de,de==="Cast"||de==="Dash"?.05:.12);if(_&&(_.timeScale=de==="Run"?_t(mt/5.2,.82,1.48):de==="Dash"?1.25:1),Pe.browsBone&&(Pe.browsBone.position.y=Pe.browsRestY),Pe.mixer.update(n),Pe.orbMat&&(Pe.orbMat.emissiveIntensity=q.powerAnim>0?6:2.6+Math.sin(i*.006)*.5),Pe.eyesBone){Pe.blinkWait-=e,Pe.blinkWait<=0&&(Pe.blinkDur=.13,Pe.blinkWait=2.4+Math.random()*2.4),Pe.blinkDur>0&&(Pe.blinkDur=Math.max(0,Pe.blinkDur-e));let D=(q.stun||0)>0||Pe.blinkDur>0;Pe.eyesBone.scale.set(1,D?.1:1,1)}let V=U===0?"lumen":"tide",R=r.speaker===V?r.mouth:q.powerAnim>.05?.45:0;Pe.mouthBone&&Pe.mouthBone.scale.set(1+R*.35,.55+R*2.3,1),Pe.browsBone&&R>.01&&(Pe.browsBone.position.y+=R*.022)}else{let de=nd[U].userData,C=q.grounded&&mt<.4?Math.sin(i*.004+U*1.7):0;de.body.scale.set(1+C*.025,1-C*.03,1+C*.025),de.head.rotation.z=Math.sin(i*.0013+U)*.08,de.orb&&(de.orb.material.emissiveIntensity=q.powerAnim>0?6:2.5+Math.sin(i*.006)*.5),de.crown&&(de.crown.rotation.z=Math.sin(i*.002)*.06),de.bell&&(de.bell.rotation.z=q.powerAnim>0?Math.sin(i*.05)*.6:Math.sin(i*.003)*.1)}let I=U0(oe.level,it[U].x,it[U].y,it[U].z),be=m?it[U].y-.02:I.y;if(!m&&q.grounded&&mt>1.15&&(q.stun||0)<=0&&!t&&(sh[U]-=e*_t(mt/4.8,.78,1.35),sh[U]<=0&&(yt.step(I.surface,ye),sh[U]=.27)),j.visible=be>-2&&Yn.level===0,Of[U].position.set(it[U].x,be+.02,it[U].z),Of[U].visible=be>-2,Of[U].material.opacity=.5+Math.sin(i*.004+U)*.2,j.position.set(it[U].x,be,it[U].z),j.scale.setScalar(Math.max(.42,1-Math.max(0,it[U].y-be)*.1)),th[U].visible=(q.bubble||0)>0,th[U].visible&&(th[U].scale.setScalar(1+Math.sin(i*.008)*.04),th[U].material.uniforms.uA.value=q.bubble<.6?Math.sin(i*.04)>0?1:.3:1),nh[U].visible=(q.stun||0)>0,nh[U].visible?(nh[U].rotation.y=i*.008,nh[U].position.y=2.55+Math.sin(i*.01)*.08,se.rotation.z=Math.sin(i*.012)*.12):se.rotation.z=0,lh[U].visible&&(lh[U].rotation.y=i*.0024*(U===0?1:-1),lh[U].position.y=2.34+Math.sin(i*.004+U)*.05),U===0&&($s.visible=!!q.lantern,q.lantern)){let de=oe.level.lanternRadius||4.8;$s.position.set(it[0].x,be+.05,it[0].z),$s.scale.setScalar(de*(1+Math.sin(i*.005)*.02))}}if(oe.synergy&&oe.players[0]&&oe.players[1]){ms.visible=!0,jr.set(it[0].x,it[0].y+.55,it[0].z),Qr.set(it[1].x,it[1].y+.55,it[1].z),ea.subVectors(Qr,jr);let U=Math.max(.1,ea.length());ms.position.addVectors(jr,Qr).multiplyScalar(.5),ms.scale.set(1,U,1),ms.quaternion.setFromUnitVectors(v0,ea.normalize()),ms.material.uniforms.uOp.value=.55+Math.sin(i*.01)*.18}else ms.visible=!1;let S=oe.nails||[];for(let U=0;U<Zf.length;U++){let q=Zf[U],se=S[U];q.visible=!!se,se&&(q.position.set(se.x,se.y,se.z),q.rotation.y=i*.0025)}let b=oe.beams||[];for(let U=0;U<h0.length;U++){let q=h0[U],se=b[U];if(q.visible=!!se,se){jr.set(se.x0,se.y0,se.z0),Qr.set(se.x1,se.y1,se.z1),ea.subVectors(Qr,jr);let ce=Math.max(.1,ea.length());q.position.addVectors(jr,Qr).multiplyScalar(.5),q.scale.set(1,ce,1),q.quaternion.setFromUnitVectors(v0,ea.normalize()),q.material.uniforms.uOp.value=Math.min(1,se.ttl/.42*1.15)}}let v=oe.waves||[];for(let U=0;U<u0.length;U++){let q=u0[U],se=v[U];q.visible=!!se,se&&(q.position.set(se.x,se.y,se.z),q.scale.setScalar(Math.max(.3,se.r)),q.material.uniforms.uOp.value=Math.min(1,se.ttl/.42*1.1))}let E=oe.trails||[];for(let U=0;U<f0.length;U++){let q=f0[U],se=E[U];q.visible=!!se,se&&(q.position.set(se.x,se.y,se.z),q.scale.setScalar(Math.max(.15,se.ttl/.24*.95)),q.material.color.set(se.color||"#ffe875"))}let w=oe.sparks||[];for(let U=0;U<p0.length;U++){let q=p0[U],se=w[U];if(q.visible=!!se,se){let ce=_t(1-se.ttl/.6,0,1);q.position.set(se.x,se.y,se.z);for(let j=0;j<gh;j++){let ye=q.children[j],We=Wb[j];ye.position.set(We.x*ce*1.5,We.y*ce*1.3-ce*ce*.7,We.z*ce*1.5),ye.scale.setScalar(1.6*(1-ce)+.2),ye.rotation.set(ce*6+j,ce*4,0)}q.userData.mat.color.copy(Xb.set(se.color)).multiplyScalar(2.5)}}for(let U of Kf)if(U.visible){if(U.userData.life-=e*2.4,U.userData.life<=0){U.visible=!1;continue}U.position.x+=U.userData.vx*e,U.position.z+=U.userData.vz*e,U.position.y+=e*.5,U.scale.setScalar(1+(1-U.userData.life)*1.6),U.material.opacity=.7*U.userData.life}let y=oe.pings||[];for(let U=0;U<m0.length;U++){let q=m0[U],se=y[U];q.visible=!!se,se&&(q.position.set(se.x,se.y+Math.sin(i*.01)*.2,se.z),q.material.color.set(se.color))}if(ta.visible=m,we.waveLaunch&&(we.waveLaunch.visible=!!(g&&!g.active&&!g.done&&((ie=oe.level.goal)!=null&&ie.unlocked)),we.waveLaunch.visible&&we.waveLaunch.scale.setScalar(1+Math.sin(i*.008)*.12)),g)for(let U=0;U<we.waveObstacles.length;U++){let q=we.waveObstacles[U],se=g.obstacles[U];if(!q||!se)continue;let ce=q.userData;ce.kind==="reef"?(ce.foam.scale.setScalar(1+Math.sin(i*.006+U)*.08),ce.mine.visible=!se.hit,ce.mine.rotation.y=i*.004):ce.kind==="buoy"&&(ce.crystal.rotation.y=i*.003,ce.gimbal.rotation.z=i*.002,ce.barrier.visible=!se.open,ce.barrier.material.opacity=.28+Math.sin(i*.015)*.12,ce.buoyMat.emissiveIntensity=se.open?4.8:1.8+Math.sin(i*.006)*.5)}if(m){ta.position.set(g.x,g.y,g.z),ta.rotation.x=_t(-(g.vz||0)*.055,-.32,.32),ta.rotation.z=_t((((J=oe.players[1])==null?void 0:J.vy)||0)*.025,-.18,.24);let U=ta.userData;U.aimPivot.rotation.y=-(g.aimAngle||0),U.reticle.rotation.z=i*.004,U.boostRing.visible=(g.boost||0)>.05,U.boostRing.visible&&U.boostRing.scale.setScalar(1+Math.sin(i*.02)*.1);let q=1+Math.sin(i*.014)*.06;U.bowFoam.scale.set(1.05*q,1.45,1)}let T=m?g.attackers||[]:[];for(let U=0;U<Jf.length;U++){let q=Jf[U],se=T[U];if(q.visible=!!se,!se)continue;q.position.set(se.x,se.y,se.z);let ce=q.userData,j=se.kind==="skimmer";if(ce.skimmer.visible=j,ce.crabStd.visible=!j&&!se.armored,ce.crabArm.visible=!j&&!!se.armored,j)ce.skimmer.userData.rotor.rotation.y=i*.035,q.rotation.set(0,0,se.stunned?.45:.14);else{q.rotation.set(0,Math.PI,0);let ye=se.armored?ce.rigArm:ce.rigStd;ye&&(ih(ye,se.stunned?"Stun":"Run",.08),ye.mixer.update(n))}}let P=oe.players[0],N=oe.players[1];if(P&&N){let U=(it[0].x+it[1].x)/2,q=Math.max(.8,(it[0].y+it[1].y)/2+1),se=(it[0].z+it[1].z)/2,ce=Math.hypot(it[0].x-it[1].x,it[0].z-it[1].z),j=Math.max(14,Math.min(25,12+ce*.85))+(oe.chapter===3?4:0),ye=0,We=0,ht=0;m?(ps.set(g.x-2.6,8.2,g.z*.55+15.2),Zt.set(g.x+5.2,g.y+1.35,g.z*.42)):(oe.chapter===1&&U>24&&U<74?(We=1.7,ht=1.1):oe.chapter===2&&U>23&&U<37?(We=2.5,ht=.8):oe.chapter===2&&U>=37&&(ye=-1.8,We=1.4),ps.set(U+j*.12+ye,q+j*.45+We,se+j*.92+ht),Zt.set(U+.6,q+.3,se-.8));let Oe=(Ie=oe.level)==null?void 0:Ie.boss;oe.chapter===3&&Oe&&Oe.state!=="defeated"&&(Zt.x+=(Oe.x-Zt.x)*.24,Zt.y+=(1.5-Zt.y)*.2,Zt.z+=(Oe.z-Zt.z)*.24);let St=40;if(Pn.ttl>0){let Pe=Math.hypot(P.vx,P.vz)>1.2||!P.grounded;Pn.ttl=Pe?Math.max(0,Pn.ttl-e*3.5):Math.max(0,Pn.ttl-e);let re=_t(Pn.ttl/Pn.max,0,1),I=re*re*(3-2*re)*.45;Zt.x+=(Pn.x-Zt.x)*I,Zt.y+=(Pn.y-Zt.y)*I,Zt.z+=(Pn.z-Zt.z)*I,ps.x+=2.2*I,ps.y+=2.8*I,ps.z+=3.4*I,St=40+I*3.5}else if(Mn.ttl>0){Mn.ttl=Math.max(0,Mn.ttl-e);let Pe=Math.sin(_t(Mn.ttl/Mn.max,0,1)*Math.PI),re=Pe*.56;Zt.x+=(Mn.x-Zt.x)*re,Zt.y+=(Mn.y+.6-Zt.y)*re,Zt.z+=(Mn.z-Zt.z)*re,ps.x+=(Mn.x-U)*(re*.35),ps.z+=(Mn.z-se)*(re*.35),St=40-Pe*3.8}Math.abs(li.fov-St)>.015&&(li.fov+=(St-li.fov)*(1-Math.exp(-6*e)),li.updateProjectionMatrix());let mt=1-Math.exp((m?-9.5:-4.5)*e);if(ed.lerp(ps,mt),ra.lerp(Zt,mt),li.position.copy(ed),Gi>0){Gi=Math.max(0,Gi-e);let Pe=Gi*Gi*1.6;li.position.x+=Math.sin(i*.09)*Pe,li.position.y+=Math.sin(i*.11+1)*Pe}li.lookAt(ra),sa.follow(ra.x,ra.z)}Yn.render(e,i),requestAnimationFrame(z0)}requestAnimationFrame(z0);})();
