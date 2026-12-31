var vd=0,Sh=1,yd=2;var bh=0,No=1,Md=2,Pr=3,Fn=0,Wt=1,Lt=2,Ys=0,Ir=1,Eh=2,wh=3,Th=4,Lr=5;var ns=100,Sd=101,bd=102,Ed=103,wd=104,Td=200,Ss=201,Ad=202,Rd=203,Ah=204,Rh=205,Cd=206,Pd=207,Id=208,Ld=209,Dd=210,Nd=211,Ud=212,Fd=213,Od=214,Xa=0,Ya=1,$a=2,xr=3,Za=4,Ja=5,Ka=6,ja=7,Al=0,Bd=1,zd=2,ci=0,Ch=1,Ph=2,Ih=3,Lh=4,Dh=5,Nh=6,Uh=7;var Fh=300,$s=301,Dr=302,Rl=303,Cl=304,Dn=1e3,Ii=1001,Qa=1002,vn=1003,Hd=1004;var Uo=1005;var yn=1006,Pl=1007;var ti=1008;var Vn=1009,Oh=1010,Bh=1011,Nr=1012,Il=1013,Hn=1014,hi=1015,ni=1016,Ll=1017,Dl=1018,Zs=1020,zh=35902,Fo=35899,Hh=1021,Oo=1022,ii=1023,vi=1026,is=1027,Nl=1028,Ul=1029,bs=1030,Fl=1031;var Ol=1033,Bo=33776,zo=33777,Ho=33778,ko=33779,Bl=35840,zl=35841,Hl=35842,kl=35843,Gl=36196,Vl=37492,Wl=37496,ql=37488,Xl=37489,Go=37490,Yl=37491,$l=37808,Zl=37809,Jl=37810,Kl=37811,jl=37812,Ql=37813,ec=37814,tc=37815,nc=37816,ic=37817,sc=37818,rc=37819,oc=37820,ac=37821,lc=36492,cc=36494,hc=36495,uc=36283,dc=36284,Vo=36285,fc=36286;var io=2300,el=2301,Wa=2302,uh=2303,dh=2400,fh=2401,ph=2402;var kd=3200;var Wo=0,Gd=1,Ei="",rn="srgb",so="srgb-linear",ro="linear",Ot="srgb";var qa=7680;var Vd=519,Wd=512,qd=513,Xd=514,qo=515,Yd=516,$d=517,kh=518,Gh=519,Zd=35044;var Vh="300 es",oi=2e3,_r=2001;function lm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function cm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function vr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Jd(){let i=vr("canvas");return i.style.display="block",i}var zu={},yr=null;function Wh(...i){let e="THREE."+i.shift();yr?yr("log",e,...i):console.log(e,...i)}function Kd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function nt(...i){i=Kd(i);let e="THREE."+i.shift();if(yr)yr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ct(...i){i=Kd(i);let e="THREE."+i.shift();if(yr)yr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Hs(...i){let e=i.join(" ");e in zu||(zu[e]=!0,nt(...i))}function jd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Qd={[Xa]:Xa,[$a]:Ka,[Za]:Za,[xr]:Ja,[Ya]:Ya,[Ka]:$a,[ja]:ja,[Ja]:xr},Di=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Hu=1234567,Qr=Math.PI/180,Mr=180/Math.PI;function Js(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pn[i&255]+Pn[i>>8&255]+Pn[i>>16&255]+Pn[i>>24&255]+"-"+Pn[e&255]+Pn[e>>8&255]+"-"+Pn[e>>16&15|64]+Pn[e>>24&255]+"-"+Pn[t&63|128]+Pn[t>>8&255]+"-"+Pn[t>>16&255]+Pn[t>>24&255]+Pn[n&255]+Pn[n>>8&255]+Pn[n>>16&255]+Pn[n>>24&255]).toLowerCase()}function vt(i,e,t){return Math.max(e,Math.min(t,i))}function qh(i,e){return(i%e+e)%e}function hm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function um(i,e,t){return i!==e?(t-i)/(e-i):0}function eo(i,e,t){return(1-t)*i+t*e}function dm(i,e,t,n){return eo(i,e,1-Math.exp(-t*n))}function fm(i,e=1){return e-Math.abs(qh(i,e*2)-e)}function pm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function mm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function gm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function xm(i,e){return i+Math.random()*(e-i)}function _m(i){return i*(.5-Math.random())}function vm(i){i!==void 0&&(Hu=i);let e=Hu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ym(i){return i*Qr}function Mm(i){return i*Mr}function Sm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function bm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Xh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Em(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*d,a*h,a*c);break;default:nt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Yh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ef(i,e){if(e.constructor===Float32Array)return i;let t=Yh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function tf(i,e){if(e.constructor===Float32Array)return i;let t=Yh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Xo={DEG2RAD:Qr,RAD2DEG:Mr,generateUUID:Js,clamp:vt,euclideanModulo:qh,mapLinear:hm,inverseLerp:um,lerp:eo,damp:dm,pingpong:fm,smoothstep:pm,smootherstep:mm,randInt:gm,randFloat:xm,randFloatSpread:_m,seededRandom:vm,degToRad:ym,radToDeg:Mm,isPowerOfTwo:Sm,ceilPowerOfTwo:bm,floorPowerOfTwo:Xh,setQuaternionFromProperEuler:Em,normalize:tf,denormalize:ef},ge=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(vt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Gn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],m=r[o+2],v=r[o+3];if(u!==v||l!==f||c!==d||h!==m){let p=l*f+c*d+h*m+u*v;p<0&&(f=-f,d=-d,m=-m,v=-v,p=-p);let g=1-a;if(p<.9995){let x=Math.acos(p),S=Math.sin(x);g=Math.sin(g*x)/S,a=Math.sin(a*x)/S,l=l*g+f*a,c=c*g+d*a,h=h*g+m*a,u=u*g+v*a}else{l=l*g+f*a,c=c*g+d*a,h=h*g+m*a,u=u*g+v*a;let x=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=x,c*=x,h*=x,u*=x}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+h*u+l*d-c*f,e[t+1]=l*m+h*f+c*u-a*d,e[t+2]=c*m+h*d+a*f-l*u,e[t+3]=h*m-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(vt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ku.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ku.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(vt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return kc.copy(this).projectOnVector(e),this.sub(kc)}reflect(e){return this.sub(kc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},kc=new F,ku=new Gn,dt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],v=s[0],p=s[3],g=s[6],x=s[1],S=s[4],y=s[7],b=s[2],E=s[5],_=s[8];return r[0]=o*v+a*x+l*b,r[3]=o*p+a*S+l*E,r[6]=o*g+a*y+l*_,r[1]=c*v+h*x+u*b,r[4]=c*p+h*S+u*E,r[7]=c*g+h*y+u*_,r[2]=f*v+d*x+m*b,r[5]=f*p+d*S+m*E,r[8]=f*g+d*y+m*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,m=t*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=u*v,e[1]=(s*c-h*n)*v,e[2]=(a*n-s*o)*v,e[3]=f*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=d*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Hs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gc.makeScale(e,t)),this}rotate(e){return Hs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gc.makeRotation(-e)),this}translate(e,t){return Hs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Gc=new dt,Gu=new dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vu=new dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wm(){let i={enabled:!0,workingColorSpace:so,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ot&&(s.r=es(s.r),s.g=es(s.g),s.b=es(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ot&&(s.r=gr(s.r),s.g=gr(s.g),s.b=gr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ei?ro:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[so]:{primaries:e,whitePoint:n,transfer:ro,toXYZ:Gu,fromXYZ:Vu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:e,whitePoint:n,transfer:Ot,toXYZ:Gu,fromXYZ:Vu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),i}var At=wm();function es(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function gr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var tr,tl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{tr===void 0&&(tr=vr("canvas")),tr.width=e.width,tr.height=e.height;let s=tr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=tr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=vr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=es(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(es(t[n]/255)*255):t[n]=es(t[n]);return{data:t,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Tm=0,Sr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=Js(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Vc(s[o].image)):r.push(Vc(s[o]))}else r=Vc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Vc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?tl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}var Am=0,Wc=new F,Mn=class i extends Di{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ii,s=Ii,r=yn,o=ti,a=ii,l=Vn,c=i.DEFAULT_ANISOTROPY,h=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=Js(),this.name="",this.source=new Sr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wc).x}get height(){return this.source.getSize(Wc).y}get depth(){return this.source.getSize(Wc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){nt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Dn:e.x=e.x-Math.floor(e.x);break;case Ii:e.x=e.x<0?0:1;break;case Qa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Dn:e.y=e.y-Math.floor(e.y);break;case Ii:e.y=e.y<0?0:1;break;case Qa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=Fh;Mn.DEFAULT_ANISOTROPY=1;var Ft=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],v=l[2],p=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,y=(d+1)/2,b=(g+1)/2,E=(h+f)/4,_=(u+v)/4,M=(m+p)/4;return S>y&&S>b?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=E/n,r=_/n):y>b?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=E/s,r=M/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=_/r,s=M/r),this.set(n,s,r,t),this}let x=Math.sqrt((p-m)*(p-m)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(p-m)/x,this.y=(u-v)/x,this.z=(f-h)/x,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this.w=vt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this.w=vt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(vt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nl=class extends Di{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ft(0,0,e,t),this.scissorTest=!1,this.viewport=new Ft(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Mn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:yn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Sr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},on=class extends nl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},oo=class extends Mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var il=class extends Mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Et=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,h,u,f,d,m,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,d,m,v,p)}set(e,t,n,s,r,o,a,l,c,h,u,f,d,m,v,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=m,g[11]=v,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/nr.setFromMatrixColumn(e,0).length(),r=1/nr.setFromMatrixColumn(e,1).length(),o=1/nr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,m=a*h,v=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+m*c,t[5]=f-v*c,t[9]=-a*l,t[2]=v-f*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,m=c*h,v=c*u;t[0]=f+v*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=v+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,m=c*h,v=c*u;t[0]=f-v*a,t[4]=-o*u,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=v-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,m=a*h,v=a*u;t[0]=l*h,t[4]=m*c-d,t[8]=f*c+v,t[1]=l*u,t[5]=v*c+f,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,m=a*l,v=a*c;t[0]=l*h,t[4]=v-f*u,t[8]=m*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+m,t[10]=f-v*u}else if(e.order==="XZY"){let f=o*l,d=o*c,m=a*l,v=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+v,t[5]=o*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=a*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Rm,e,Cm)}lookAt(e,t,n){let s=this.elements;return $n.subVectors(e,t),$n.lengthSq()===0&&($n.z=1),$n.normalize(),hs.crossVectors(n,$n),hs.lengthSq()===0&&(Math.abs(n.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),hs.crossVectors(n,$n)),hs.normalize(),Ma.crossVectors($n,hs),s[0]=hs.x,s[4]=Ma.x,s[8]=$n.x,s[1]=hs.y,s[5]=Ma.y,s[9]=$n.y,s[2]=hs.z,s[6]=Ma.z,s[10]=$n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],v=n[6],p=n[10],g=n[14],x=n[3],S=n[7],y=n[11],b=n[15],E=s[0],_=s[4],M=s[8],A=s[12],R=s[1],I=s[5],O=s[9],k=s[13],P=s[2],V=s[6],Y=s[10],B=s[14],Q=s[3],N=s[7],X=s[11],W=s[15];return r[0]=o*E+a*R+l*P+c*Q,r[4]=o*_+a*I+l*V+c*N,r[8]=o*M+a*O+l*Y+c*X,r[12]=o*A+a*k+l*B+c*W,r[1]=h*E+u*R+f*P+d*Q,r[5]=h*_+u*I+f*V+d*N,r[9]=h*M+u*O+f*Y+d*X,r[13]=h*A+u*k+f*B+d*W,r[2]=m*E+v*R+p*P+g*Q,r[6]=m*_+v*I+p*V+g*N,r[10]=m*M+v*O+p*Y+g*X,r[14]=m*A+v*k+p*B+g*W,r[3]=x*E+S*R+y*P+b*Q,r[7]=x*_+S*I+y*V+b*N,r[11]=x*M+S*O+y*Y+b*X,r[15]=x*A+S*k+y*B+b*W,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],v=e[7],p=e[11],g=e[15],x=l*d-c*f,S=a*d-c*u,y=a*f-l*u,b=o*d-c*h,E=o*f-l*h,_=o*u-a*h;return t*(v*x-p*S+g*y)-n*(m*x-p*b+g*E)+s*(m*S-v*b+g*_)-r*(m*y-v*E+p*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],v=e[13],p=e[14],g=e[15],x=t*a-n*o,S=t*l-s*o,y=t*c-r*o,b=n*l-s*a,E=n*c-r*a,_=s*c-r*l,M=h*v-u*m,A=h*p-f*m,R=h*g-d*m,I=u*p-f*v,O=u*g-d*v,k=f*g-d*p,P=x*k-S*O+y*I+b*R-E*A+_*M;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/P;return e[0]=(a*k-l*O+c*I)*V,e[1]=(s*O-n*k-r*I)*V,e[2]=(v*_-p*E+g*b)*V,e[3]=(f*E-u*_-d*b)*V,e[4]=(l*R-o*k-c*A)*V,e[5]=(t*k-s*R+r*A)*V,e[6]=(p*y-m*_-g*S)*V,e[7]=(h*_-f*y+d*S)*V,e[8]=(o*O-a*R+c*M)*V,e[9]=(n*R-t*O-r*M)*V,e[10]=(m*E-v*y+g*x)*V,e[11]=(u*y-h*E-d*x)*V,e[12]=(a*A-o*I-l*M)*V,e[13]=(t*I-n*A+s*M)*V,e[14]=(v*S-m*b-p*x)*V,e[15]=(h*b-u*S+f*x)*V,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,m=r*u,v=o*h,p=o*u,g=a*u,x=l*c,S=l*h,y=l*u,b=n.x,E=n.y,_=n.z;return s[0]=(1-(v+g))*b,s[1]=(d+y)*b,s[2]=(m-S)*b,s[3]=0,s[4]=(d-y)*E,s[5]=(1-(f+g))*E,s[6]=(p+x)*E,s[7]=0,s[8]=(m+S)*_,s[9]=(p-x)*_,s[10]=(1-(f+v))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=nr.set(s[0],s[1],s[2]).length(),a=nr.set(s[4],s[5],s[6]).length(),l=nr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),gi.copy(this);let c=1/o,h=1/a,u=1/l;return gi.elements[0]*=c,gi.elements[1]*=c,gi.elements[2]*=c,gi.elements[4]*=h,gi.elements[5]*=h,gi.elements[6]*=h,gi.elements[8]*=u,gi.elements[9]*=u,gi.elements[10]*=u,t.setFromRotationMatrix(gi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=oi,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),m,v;if(l)m=r/(o-r),v=o*r/(o-r);else if(a===oi)m=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===_r)m=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=oi,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),m,v;if(l)m=1/(o-r),v=o/(o-r);else if(a===oi)m=-2/(o-r),v=-(o+r)/(o-r);else if(a===_r)m=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},nr=new F,gi=new Et,Rm=new F(0,0,0),Cm=new F(1,1,1),hs=new F,Ma=new F,$n=new F,Wu=new Et,qu=new Gn,ai=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-vt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(vt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-vt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Wu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qu.setFromEuler(this),this.setFromQuaternion(qu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ai.DEFAULT_ORDER="XYZ";var ao=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Pm=0,Xu=new F,ir=new Gn,$i=new Et,Sa=new F,Xr=new F,Im=new F,Lm=new Gn,Yu=new F(1,0,0),$u=new F(0,1,0),Zu=new F(0,0,1),Ju={type:"added"},Dm={type:"removed"},sr={type:"childadded",child:null},qc={type:"childremoved",child:null},Nn=class i extends Di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=Js(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new ai,n=new Gn,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Et},normalMatrix:{value:new dt}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ao,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ir.setFromAxisAngle(e,t),this.quaternion.multiply(ir),this}rotateOnWorldAxis(e,t){return ir.setFromAxisAngle(e,t),this.quaternion.premultiply(ir),this}rotateX(e){return this.rotateOnAxis(Yu,e)}rotateY(e){return this.rotateOnAxis($u,e)}rotateZ(e){return this.rotateOnAxis(Zu,e)}translateOnAxis(e,t){return Xu.copy(e).applyQuaternion(this.quaternion),this.position.add(Xu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Yu,e)}translateY(e){return this.translateOnAxis($u,e)}translateZ(e){return this.translateOnAxis(Zu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Sa.copy(e):Sa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(Xr,Sa,this.up):$i.lookAt(Sa,Xr,this.up),this.quaternion.setFromRotationMatrix($i),s&&($i.extractRotation(s.matrixWorld),ir.setFromRotationMatrix($i),this.quaternion.premultiply(ir.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ct("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ju),sr.child=e,this.dispatchEvent(sr),sr.child=null):ct("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Dm),qc.child=e,this.dispatchEvent(qc),qc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$i.multiply(e.parent.matrixWorld)),e.applyMatrix4($i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ju),sr.child=e,this.dispatchEvent(sr),sr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,e,Im),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,Lm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Nn.DEFAULT_UP=new F(0,1,0);Nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var tt=class extends Nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Nm={type:"move"},br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,n),g=this._getHandJoint(c,v);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Nm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new tt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},nf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},us={h:0,s:0,l:0},ba={h:0,s:0,l:0};function Xc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=At.workingColorSpace){return this.r=e,this.g=t,this.b=n,At.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=At.workingColorSpace){if(e=qh(e,1),t=vt(t,0,1),n=vt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Xc(o,r,e+1/3),this.g=Xc(o,r,e),this.b=Xc(o,r,e-1/3)}return At.colorSpaceToWorking(this,s),this}setStyle(e,t=rn){function n(r){r!==void 0&&parseFloat(r)<1&&nt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:nt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rn){let n=nf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=es(e.r),this.g=es(e.g),this.b=es(e.b),this}copyLinearToSRGB(e){return this.r=gr(e.r),this.g=gr(e.g),this.b=gr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rn){return At.workingToColorSpace(In.copy(this),e),Math.round(vt(In.r*255,0,255))*65536+Math.round(vt(In.g*255,0,255))*256+Math.round(vt(In.b*255,0,255))}getHexString(e=rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.workingToColorSpace(In.copy(this),t);let n=In.r,s=In.g,r=In.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=At.workingColorSpace){return At.workingToColorSpace(In.copy(this),t),e.r=In.r,e.g=In.g,e.b=In.b,e}getStyle(e=rn){At.workingToColorSpace(In.copy(this),e);let t=In.r,n=In.g,s=In.b;return e!==rn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(us),this.setHSL(us.h+e,us.s+t,us.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(us),e.getHSL(ba);let n=eo(us.h,ba.h,t),s=eo(us.s,ba.s,t),r=eo(us.l,ba.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new ze;ze.NAMES=nf;var lo=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ze(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},yi=class extends Nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ai,this.environmentIntensity=1,this.environmentRotation=new ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},xi=new F,Zi=new F,Yc=new F,Ji=new F,rr=new F,or=new F,Ku=new F,$c=new F,Zc=new F,Jc=new F,Kc=new Ft,jc=new Ft,Qc=new Ft,ms=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),xi.subVectors(e,t),s.cross(xi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){xi.subVectors(s,t),Zi.subVectors(n,t),Yc.subVectors(e,t);let o=xi.dot(xi),a=xi.dot(Zi),l=xi.dot(Yc),c=Zi.dot(Zi),h=Zi.dot(Yc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ji)===null?!1:Ji.x>=0&&Ji.y>=0&&Ji.x+Ji.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ji.x),l.addScaledVector(o,Ji.y),l.addScaledVector(a,Ji.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Kc.setScalar(0),jc.setScalar(0),Qc.setScalar(0),Kc.fromBufferAttribute(e,t),jc.fromBufferAttribute(e,n),Qc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Kc,r.x),o.addScaledVector(jc,r.y),o.addScaledVector(Qc,r.z),o}static isFrontFacing(e,t,n,s){return xi.subVectors(n,t),Zi.subVectors(e,t),xi.cross(Zi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xi.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),xi.cross(Zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;rr.subVectors(s,n),or.subVectors(r,n),$c.subVectors(e,n);let l=rr.dot($c),c=or.dot($c);if(l<=0&&c<=0)return t.copy(n);Zc.subVectors(e,s);let h=rr.dot(Zc),u=or.dot(Zc);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(rr,o);Jc.subVectors(e,r);let d=rr.dot(Jc),m=or.dot(Jc);if(m>=0&&d<=m)return t.copy(r);let v=d*c-l*m;if(v<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(or,a);let p=h*m-d*u;if(p<=0&&u-h>=0&&d-m>=0)return Ku.subVectors(r,s),a=(u-h)/(u-h+(d-m)),t.copy(s).addScaledVector(Ku,a);let g=1/(p+v+f);return o=v*g,a=f*g,t.copy(n).addScaledVector(rr,o).addScaledVector(or,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ni=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_i.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_i.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=_i.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,_i):_i.fromBufferAttribute(r,o),_i.applyMatrix4(e.matrixWorld),this.expandByPoint(_i);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ea.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ea.copy(n.boundingBox)),Ea.applyMatrix4(e.matrixWorld),this.union(Ea)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,_i),_i.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Yr),wa.subVectors(this.max,Yr),ar.subVectors(e.a,Yr),lr.subVectors(e.b,Yr),cr.subVectors(e.c,Yr),ds.subVectors(lr,ar),fs.subVectors(cr,lr),Fs.subVectors(ar,cr);let t=[0,-ds.z,ds.y,0,-fs.z,fs.y,0,-Fs.z,Fs.y,ds.z,0,-ds.x,fs.z,0,-fs.x,Fs.z,0,-Fs.x,-ds.y,ds.x,0,-fs.y,fs.x,0,-Fs.y,Fs.x,0];return!eh(t,ar,lr,cr,wa)||(t=[1,0,0,0,1,0,0,0,1],!eh(t,ar,lr,cr,wa))?!1:(Ta.crossVectors(ds,fs),t=[Ta.x,Ta.y,Ta.z],eh(t,ar,lr,cr,wa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_i).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_i).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ki=[new F,new F,new F,new F,new F,new F,new F,new F],_i=new F,Ea=new Ni,ar=new F,lr=new F,cr=new F,ds=new F,fs=new F,Fs=new F,Yr=new F,wa=new F,Ta=new F,Os=new F;function eh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Os.fromArray(i,r);let a=s.x*Math.abs(Os.x)+s.y*Math.abs(Os.y)+s.z*Math.abs(Os.z),l=e.dot(Os),c=t.dot(Os),h=n.dot(Os);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var ln=new F,Aa=new ge,Um=0,Ln=class extends Di{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Um++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Zd,this.updateRanges=[],this.gpuType=hi,this.version=0,this._normalizationScale=e!==void 0?Yh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Aa.fromBufferAttribute(this,t),Aa.applyMatrix3(e),this.setXY(t,Aa.x,Aa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix3(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix4(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyNormalMatrix(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.transformDirection(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ef(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):tf(e,this.array)}};var co=class extends Ln{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ho=class extends Ln{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ot=class extends Ln{constructor(e,t,n){super(new Float32Array(e),t,n)}},Fm=new Ni,$r=new F,th=new F,gs=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Fm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$r.subVectors(e,this.center);let t=$r.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector($r,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(th.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($r.copy(e.center).add(th)),this.expandByPoint($r.copy(e.center).sub(th))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Om=0,ri=new Et,nh=new Nn,hr=new F,Zn=new Ni,Zr=new Ni,_n=new F,Bt=class i extends Di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=Js(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(lm(e)?ho:co)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new dt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ri.makeRotationFromQuaternion(e),this.applyMatrix4(ri),this}rotateX(e){return ri.makeRotationX(e),this.applyMatrix4(ri),this}rotateY(e){return ri.makeRotationY(e),this.applyMatrix4(ri),this}rotateZ(e){return ri.makeRotationZ(e),this.applyMatrix4(ri),this}translate(e,t,n){return ri.makeTranslation(e,t,n),this.applyMatrix4(ri),this}scale(e,t,n){return ri.makeScale(e,t,n),this.applyMatrix4(ri),this}lookAt(e){return nh.lookAt(e),nh.updateMatrix(),this.applyMatrix4(nh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hr).negate(),this.translate(hr.x,hr.y,hr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ot(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Zn.setFromBufferAttribute(r),this.morphTargetsRelative?(_n.addVectors(this.boundingBox.min,Zn.min),this.boundingBox.expandByPoint(_n),_n.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(_n)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(Zn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Zr.setFromBufferAttribute(a),this.morphTargetsRelative?(_n.addVectors(Zn.min,Zr.min),Zn.expandByPoint(_n),_n.addVectors(Zn.max,Zr.max),Zn.expandByPoint(_n)):(Zn.expandByPoint(Zr.min),Zn.expandByPoint(Zr.max))}Zn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)_n.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(_n));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)_n.fromBufferAttribute(a,c),l&&(hr.fromBufferAttribute(e,c),_n.add(hr)),s=Math.max(s,n.distanceToSquared(_n))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ln(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)a[A]=new F,l[A]=new F;let h=new F,u=new F,f=new F,d=new ge,m=new ge,v=new ge,p=new F,g=new F;function x(A,R,I){c[A]=c[R]=c[I]=1,h.fromBufferAttribute(n,A),u.fromBufferAttribute(n,R),f.fromBufferAttribute(n,I),d.fromBufferAttribute(r,A),m.fromBufferAttribute(r,R),v.fromBufferAttribute(r,I),u.sub(h),f.sub(h),m.sub(d),v.sub(d);let O=1/(m.x*v.y-v.x*m.y);isFinite(O)&&(p.copy(u).multiplyScalar(v.y).addScaledVector(f,-m.y).multiplyScalar(O),g.copy(f).multiplyScalar(m.x).addScaledVector(u,-v.x).multiplyScalar(O),a[A].add(p),a[R].add(p),a[I].add(p),l[A].add(g),l[R].add(g),l[I].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let A=0,R=S.length;A<R;++A){let I=S[A],O=I.start,k=I.count;for(let P=O,V=O+k;P<V;P+=3)x(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let y=new F,b=new F,E=new F,_=new F;function M(A){E.fromBufferAttribute(s,A),_.copy(E);let R=a[A];y.copy(R),y.sub(E.multiplyScalar(E.dot(R))).normalize(),b.crossVectors(_,R);let O=b.dot(l[A])<0?-1:1;o.setXYZW(A,y.x,y.y,y.z,O)}for(let A=0,R=n.count;A<R;++A)c[A]&&M(A);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ln(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,h=new F,u=new F;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),v=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_n.fromBufferAttribute(e,t),_n.normalize(),e.setXYZ(t,_n.x,_n.y,_n.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let g=0;g<h;g++)f[m++]=c[d++]}return new Ln(f,h,u)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ih=new F,Bm=new F,zm=new dt,Jn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ih.subVectors(n,t).cross(Bm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(ih),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||zm.getNormalMatrix(e),s=this.coplanarPoint(ih).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Hm=0,Ui=class extends Di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=Js(),this.name="",this.type="Material",this.blending=Ir,this.side=Fn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ah,this.blendDst=Rh,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qa,this.stencilZFail=qa,this.stencilZPass=qa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){nt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Jn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ge().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ge().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ji=new F,sh=new F,Ra=new F,Ca=new F,sl=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ji.copy(this.origin).addScaledVector(this.direction,t),ji.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){sh.copy(e).add(t).multiplyScalar(.5),Ra.copy(t).sub(e).normalize(),Ca.copy(this.origin).sub(sh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ra),a=Ca.dot(this.direction),l=-Ca.dot(Ra),c=Ca.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*l-a,f=o*a-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(sh).addScaledVector(Ra,f),d}intersectSphere(e,t){if(e.radius<0)return null;ji.subVectors(e.center,this.origin);let n=ji.dot(this.direction),s=ji.dot(ji)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ji)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,f=e.y-o.y,d=e.z-o.z,m=t.x-o.x,v=t.y-o.y,p=t.z-o.z,g=n.x-o.x,x=n.y-o.y,S=n.z-o.z,y=Math.abs(l),b=Math.abs(c),E=Math.abs(h),_,M,A,R,I,O,k,P,V,Y,B,Q;if(y>=b&&y>=E?(A=l,O=u,V=m,Q=g,l>=0?(_=c,M=h,R=f,I=d,k=v,P=p,Y=x,B=S):(_=h,M=c,R=d,I=f,k=p,P=v,Y=S,B=x)):b>=E?(A=c,O=f,V=v,Q=x,c>=0?(_=h,M=l,R=d,I=u,k=p,P=m,Y=S,B=g):(_=l,M=h,R=u,I=d,k=m,P=p,Y=g,B=S)):(A=h,O=d,V=p,Q=S,h>=0?(_=l,M=c,R=u,I=f,k=m,P=v,Y=g,B=x):(_=c,M=l,R=f,I=u,k=v,P=m,Y=x,B=g)),A===0)return null;let N=_/A,X=M/A,W=1/A,ce=R-N*O,ve=I-X*O,J=k-N*V,ye=P-X*V,pe=Y-N*Q,Be=B-X*Q,me=pe*ye-Be*J,Ee=ce*Be-ve*pe,it=J*ve-ye*ce;if(s){if(me<0||Ee<0||it<0)return null}else if((me<0||Ee<0||it<0)&&(me>0||Ee>0||it>0))return null;let Ne=me+Ee+it;if(Ne===0)return null;let $e=W*(me*O+Ee*V+it*Q);return(Ne>0?$e<0:$e>0)?null:this.at($e/Ne,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Dt=class extends Ui{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=Al,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ju=new Et,Bs=new sl,Pa=new gs,Qu=new F,Ia=new F,La=new F,Da=new F,rh=new F,Na=new F,ed=new F,Ua=new F,at=class extends Nn{constructor(e=new Bt,t=new Dt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Na.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(rh.fromBufferAttribute(u,e),o?Na.addScaledVector(rh,h):Na.addScaledVector(rh.sub(t),h))}t.add(Na)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Pa.copy(n.boundingSphere),Pa.applyMatrix4(r),Bs.copy(e.ray).recast(e.near),!(Pa.containsPoint(Bs.origin)===!1&&(Bs.intersectSphere(Pa,Qu)===null||Bs.origin.distanceToSquared(Qu)>(e.far-e.near)**2))&&(ju.copy(r).invert(),Bs.copy(e.ray).applyMatrix4(ju),!(n.boundingBox!==null&&Bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Bs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){let p=f[m],g=o[p.materialIndex],x=Math.max(p.start,d.start),S=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let y=x,b=S;y<b;y+=3){let E=a.getX(y),_=a.getX(y+1),M=a.getX(y+2);s=Fa(this,g,e,n,c,h,u,E,_,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let p=m,g=v;p<g;p+=3){let x=a.getX(p),S=a.getX(p+1),y=a.getX(p+2);s=Fa(this,o,e,n,c,h,u,x,S,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){let p=f[m],g=o[p.materialIndex],x=Math.max(p.start,d.start),S=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let y=x,b=S;y<b;y+=3){let E=y,_=y+1,M=y+2;s=Fa(this,g,e,n,c,h,u,E,_,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let p=m,g=v;p<g;p+=3){let x=p,S=p+1,y=p+2;s=Fa(this,o,e,n,c,h,u,x,S,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function km(i,e,t,n,s,r,o,a){let l;if(e.side===Wt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Fn,a),l===null)return null;Ua.copy(a),Ua.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ua);return c<t.near||c>t.far?null:{distance:c,point:Ua.clone(),object:i}}function Fa(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Ia),i.getVertexPosition(l,La),i.getVertexPosition(c,Da);let h=km(i,e,t,n,Ia,La,Da,ed);if(h){let u=new F;ms.getBarycoord(ed,Ia,La,Da,u),s&&(h.uv=ms.getInterpolatedAttribute(s,a,l,c,u,new ge)),r&&(h.uv1=ms.getInterpolatedAttribute(r,a,l,c,u,new ge)),o&&(h.normal=ms.getInterpolatedAttribute(o,a,l,c,u,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new F,materialIndex:0};ms.getNormal(Ia,La,Da,f.normal),h.face=f,h.barycoord=u}return h}var ks=class extends Mn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=vn,h=vn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Er=class extends Ln{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ur=new Et,td=new Et,Oa=[],nd=new Ni,Gm=new Et,Jr=new at,Kr=new gs,xs=class extends at{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Er(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Gm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ni),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ur),nd.copy(e.boundingBox).applyMatrix4(ur),this.boundingBox.union(nd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new gs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ur),Kr.copy(e.boundingSphere).applyMatrix4(ur),this.boundingSphere.union(Kr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Jr.geometry=this.geometry,Jr.material=this.material,Jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Kr.copy(this.boundingSphere),Kr.applyMatrix4(n),e.ray.intersectsSphere(Kr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ur),td.multiplyMatrices(n,ur),Jr.matrixWorld=td,Jr.raycast(e,Oa);for(let o=0,a=Oa.length;o<a;o++){let l=Oa[o];l.instanceId=r,l.object=this,t.push(l)}Oa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Er(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ks(new Float32Array(s*this.count),s,this.count,Nl,hi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},zs=new gs,Vm=new ge(.5,.5),Ba=new F,_s=class{constructor(e=new Jn,t=new Jn,n=new Jn,s=new Jn,r=new Jn,o=new Jn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=oi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],v=r[9],p=r[10],g=r[11],x=r[12],S=r[13],y=r[14],b=r[15];if(s[0].setComponents(c-o,d-h,g-m,b-x).normalize(),s[1].setComponents(c+o,d+h,g+m,b+x).normalize(),s[2].setComponents(c+a,d+u,g+v,b+S).normalize(),s[3].setComponents(c-a,d-u,g-v,b-S).normalize(),n)s[4].setComponents(l,f,p,y).normalize(),s[5].setComponents(c-l,d-f,g-p,b-y).normalize();else if(s[4].setComponents(c-l,d-f,g-p,b-y).normalize(),t===oi)s[5].setComponents(c+l,d+f,g+p,b+y).normalize();else if(t===_r)s[5].setComponents(l,f,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zs)}intersectsSprite(e){zs.center.set(0,0,0);let t=Vm.distanceTo(e.center);return zs.radius=.7071067811865476+t,zs.applyMatrix4(e.matrixWorld),this.intersectsSphere(zs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ba.x=s.normal.x>0?e.max.x:e.min.x,Ba.y=s.normal.y>0?e.max.y:e.min.y,Ba.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ba)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},id=new Et,rl=class i{constructor(){this.coordinateSystem=oi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];id.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new _s),n[s].setFromProjectionMatrix(id,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new _s),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var uo=class extends Mn{constructor(e=[],t=$s,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Gs=class extends Mn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var jn=class extends Mn{constructor(e,t,n=Hn,s,r,o,a=vn,l=vn,c,h=vi,u=1){if(h!==vi&&h!==is)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Sr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},fo=class extends jn{constructor(e,t=Hn,n=$s,s,r,o=vn,a=vn,l,c=vi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},po=class extends Mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},nn=class i extends Bt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(h,3)),this.setAttribute("uv",new ot(u,2));function m(v,p,g,x,S,y,b,E,_,M,A){let R=y/_,I=b/M,O=y/2,k=b/2,P=E/2,V=_+1,Y=M+1,B=0,Q=0,N=new F;for(let X=0;X<Y;X++){let W=X*I-k;for(let ce=0;ce<V;ce++){let ve=ce*R-O;N[v]=ve*x,N[p]=W*S,N[g]=P,c.push(N.x,N.y,N.z),N[v]=0,N[p]=0,N[g]=E>0?1:-1,h.push(N.x,N.y,N.z),u.push(ce/_),u.push(1-X/M),B+=1}}for(let X=0;X<M;X++)for(let W=0;W<_;W++){let ce=f+W+V*X,ve=f+W+V*(X+1),J=f+(W+1)+V*(X+1),ye=f+(W+1)+V*X;l.push(ce,ve,ye),l.push(ve,J,ye),Q+=6}a.addGroup(d,Q,A),d+=Q,f+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},wr=class i extends Bt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,m=n*2+r,v=s+1,p=new F,g=new F;for(let x=0;x<=m;x++){let S=0,y=0,b=0,E=0;if(x<=n){let A=x/n,R=A*Math.PI/2;y=-h-e*Math.cos(R),b=e*Math.sin(R),E=-e*Math.cos(R),S=A*u}else if(x<=n+r){let A=(x-n)/r;y=-h+A*t,b=e,E=0,S=u+A*f}else{let A=(x-n-r)/n,R=A*Math.PI/2;y=h+e*Math.sin(R),b=e*Math.cos(R),E=e*Math.sin(R),S=u+f+A*u}let _=Math.max(0,Math.min(1,S/d)),M=0;x===0?M=.5/s:x===m&&(M=-.5/s);for(let A=0;A<=s;A++){let R=A/s,I=R*Math.PI*2,O=Math.sin(I),k=Math.cos(I);g.x=-b*k,g.y=y,g.z=b*O,a.push(g.x,g.y,g.z),p.set(-b*k,E,b*O),p.normalize(),l.push(p.x,p.y,p.z),c.push(R+M,_)}if(x>0){let A=(x-1)*v;for(let R=0;R<s;R++){let I=A+R,O=A+R+1,k=x*v+R,P=x*v+R+1;o.push(I,O,k),o.push(O,P,k)}}}this.setIndex(o),this.setAttribute("position",new ot(a,3)),this.setAttribute("normal",new ot(l,3)),this.setAttribute("uv",new ot(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},li=class i extends Bt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new F,h=new ge;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ot(o,3)),this.setAttribute("normal",new ot(a,3)),this.setAttribute("uv",new ot(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},en=class i extends Bt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,v=[],p=n/2,g=0;x(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new ot(u,3)),this.setAttribute("normal",new ot(f,3)),this.setAttribute("uv",new ot(d,2));function x(){let y=new F,b=new F,E=0,_=(t-e)/n;for(let M=0;M<=r;M++){let A=[],R=M/r,I=R*(t-e)+e;for(let O=0;O<=s;O++){let k=O/s,P=k*l+a,V=Math.sin(P),Y=Math.cos(P);b.x=I*V,b.y=-R*n+p,b.z=I*Y,u.push(b.x,b.y,b.z),y.set(V,_,Y).normalize(),f.push(y.x,y.y,y.z),d.push(k,1-R),A.push(m++)}v.push(A)}for(let M=0;M<s;M++)for(let A=0;A<r;A++){let R=v[A][M],I=v[A+1][M],O=v[A+1][M+1],k=v[A][M+1];(e>0||A!==0)&&(h.push(R,I,k),E+=3),(t>0||A!==r-1)&&(h.push(I,O,k),E+=3)}c.addGroup(g,E,0),g+=E}function S(y){let b=m,E=new ge,_=new F,M=0,A=y===!0?e:t,R=y===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,p*R,0),f.push(0,R,0),d.push(.5,.5),m++;let I=m;for(let O=0;O<=s;O++){let P=O/s*l+a,V=Math.cos(P),Y=Math.sin(P);_.x=A*Y,_.y=p*R,_.z=A*V,u.push(_.x,_.y,_.z),f.push(0,R,0),E.x=V*.5+.5,E.y=Y*.5*R+.5,d.push(E.x,E.y),m++}for(let O=0;O<s;O++){let k=b+O,P=I+O;y===!0?h.push(P,P+1,k):h.push(P+1,P,k),M+=3}c.addGroup(g,M,y===!0?1:2),g+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Vs=class i extends en{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ol=class i extends Bt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new ot(r,3)),this.setAttribute("normal",new ot(r.slice(),3)),this.setAttribute("uv",new ot(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let S=new F,y=new F,b=new F;for(let E=0;E<t.length;E+=3)d(t[E+0],S),d(t[E+1],y),d(t[E+2],b),l(S,y,b,x)}function l(x,S,y,b){let E=b+1,_=[];for(let M=0;M<=E;M++){_[M]=[];let A=x.clone().lerp(y,M/E),R=S.clone().lerp(y,M/E),I=E-M;for(let O=0;O<=I;O++)O===0&&M===E?_[M][O]=A:_[M][O]=A.clone().lerp(R,O/I)}for(let M=0;M<E;M++)for(let A=0;A<2*(E-M)-1;A++){let R=Math.floor(A/2);A%2===0?(f(_[M][R+1]),f(_[M+1][R]),f(_[M][R])):(f(_[M][R+1]),f(_[M+1][R+1]),f(_[M+1][R]))}}function c(x){let S=new F;for(let y=0;y<r.length;y+=3)S.x=r[y+0],S.y=r[y+1],S.z=r[y+2],S.normalize().multiplyScalar(x),r[y+0]=S.x,r[y+1]=S.y,r[y+2]=S.z}function h(){let x=new F;for(let S=0;S<r.length;S+=3){x.x=r[S+0],x.y=r[S+1],x.z=r[S+2];let y=p(x)/2/Math.PI+.5,b=g(x)/Math.PI+.5;o.push(y,1-b)}m(),u()}function u(){for(let x=0;x<o.length;x+=6){let S=o[x+0],y=o[x+2],b=o[x+4],E=Math.max(S,y,b),_=Math.min(S,y,b);E>.9&&_<.1&&(S<.2&&(o[x+0]+=1),y<.2&&(o[x+2]+=1),b<.2&&(o[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function d(x,S){let y=x*3;S.x=e[y+0],S.y=e[y+1],S.z=e[y+2]}function m(){let x=new F,S=new F,y=new F,b=new F,E=new ge,_=new ge,M=new ge;for(let A=0,R=0;A<r.length;A+=9,R+=6){x.set(r[A+0],r[A+1],r[A+2]),S.set(r[A+3],r[A+4],r[A+5]),y.set(r[A+6],r[A+7],r[A+8]),E.set(o[R+0],o[R+1]),_.set(o[R+2],o[R+3]),M.set(o[R+4],o[R+5]),b.copy(x).add(S).add(y).divideScalar(3);let I=p(b);v(E,R+0,x,I),v(_,R+2,S,I),v(M,R+4,y,I)}}function v(x,S,y,b){b<0&&x.x===1&&(o[S]=x.x-1),y.x===0&&y.z===0&&(o[S]=b/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){nt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ge:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,s=[],r=[],o=[],a=new F,l=new Et;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new F)}r[0]=new F,o[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(vt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(vt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Tr=class extends Qn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ge){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},al=class extends Tr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function $h(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var sd=new F,rd=new F,oh=new $h,ah=new $h,lh=new $h,Mi=class extends Qn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(rd.subVectors(s[0],s[1]).add(s[0]),c=rd);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(sd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=sd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),m<1e-4&&(m=v),p<1e-4&&(p=v),oh.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,v,p),ah.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,v,p),lh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,v,p)}else this.curveType==="catmullrom"&&(oh.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),ah.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),lh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(oh.calc(l),ah.calc(l),lh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function od(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Wm(i,e){let t=1-i;return t*t*e}function qm(i,e){return 2*(1-i)*i*e}function Xm(i,e){return i*i*e}function to(i,e,t,n){return Wm(i,e)+qm(i,t)+Xm(i,n)}function Ym(i,e){let t=1-i;return t*t*t*e}function $m(i,e){let t=1-i;return 3*t*t*i*e}function Zm(i,e){return 3*(1-i)*i*i*e}function Jm(i,e){return i*i*i*e}function no(i,e,t,n,s){return Ym(i,e)+$m(i,t)+Zm(i,n)+Jm(i,s)}var mo=class extends Qn{constructor(e=new ge,t=new ge,n=new ge,s=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ge){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(no(e,s.x,r.x,o.x,a.x),no(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ll=class extends Qn{constructor(e=new F,t=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(no(e,s.x,r.x,o.x,a.x),no(e,s.y,r.y,o.y,a.y),no(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},go=class extends Qn{constructor(e=new ge,t=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ge){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cl=class extends Qn{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xo=class extends Qn{constructor(e=new ge,t=new ge,n=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ge){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(to(e,s.x,r.x,o.x),to(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ws=class extends Qn{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(to(e,s.x,r.x,o.x),to(e,s.y,r.y,o.y),to(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_o=class extends Qn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ge){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(od(a,l.x,c.x,h.x,u.x),od(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ge().fromArray(s))}return this}},hl=Object.freeze({__proto__:null,ArcCurve:al,CatmullRomCurve3:Mi,CubicBezierCurve:mo,CubicBezierCurve3:ll,EllipseCurve:Tr,LineCurve:go,LineCurve3:cl,QuadraticBezierCurve:xo,QuadraticBezierCurve3:Ws,SplineCurve:_o}),ul=class extends Qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new hl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new hl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Si=class extends ul{constructor(e){super(),this.type="Path",this.currentPoint=new ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new go(this.currentPoint.clone(),new ge(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new xo(this.currentPoint.clone(),new ge(e,t),new ge(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new mo(this.currentPoint.clone(),new ge(e,t),new ge(n,s),new ge(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new _o(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Tr(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},hn=class extends Si{constructor(e){super(e),this.uuid=Js(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Si().fromJSON(s))}return this}};function Km(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=sf(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=n0(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,u=l;for(let f=t;f<s;f+=t){let d=i[f],m=i[f+1];d<a&&(a=d),m<l&&(l=m),d>h&&(h=d),m>u&&(u=m)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return vo(r,o,t,a,l,c,0),o}function sf(i,e,t,n,s){let r;if(s===f0(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=ad(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=ad(o/n|0,i[o],i[o+1],r);return r&&Ar(r,r.next)&&(Mo(r),r=r.next),r}function qs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ar(t,t.next)||Qt(t.prev,t,t.next)===0)){if(Mo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function vo(i,e,t,n,s,r,o){if(!i)return;!o&&r&&a0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Qm(i,n,s,r):jm(i)){e.push(l.i,i.i,c.i),Mo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=e0(qs(i),e),vo(i,e,t,n,s,r,2)):o===2&&t0(i,e,t,n,s,r):vo(qs(i),e,t,n,s,r,1);break}}}function jm(i){let e=i.prev,t=i,n=i.next;if(Qt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&jr(s,a,r,l,o,c,m.x,m.y)&&Qt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Qm(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Qt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),m=Math.min(h,u,f),v=Math.max(a,l,c),p=Math.max(h,u,f),g=mh(d,m,e,t,n),x=mh(v,p,e,t,n),S=i.prevZ,y=i.nextZ;for(;S&&S.z>=g&&y&&y.z<=x;){if(S.x>=d&&S.x<=v&&S.y>=m&&S.y<=p&&S!==s&&S!==o&&jr(a,h,l,u,c,f,S.x,S.y)&&Qt(S.prev,S,S.next)>=0||(S=S.prevZ,y.x>=d&&y.x<=v&&y.y>=m&&y.y<=p&&y!==s&&y!==o&&jr(a,h,l,u,c,f,y.x,y.y)&&Qt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;S&&S.z>=g;){if(S.x>=d&&S.x<=v&&S.y>=m&&S.y<=p&&S!==s&&S!==o&&jr(a,h,l,u,c,f,S.x,S.y)&&Qt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;y&&y.z<=x;){if(y.x>=d&&y.x<=v&&y.y>=m&&y.y<=p&&y!==s&&y!==o&&jr(a,h,l,u,c,f,y.x,y.y)&&Qt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function e0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ar(n,s)&&of(n,t,t.next,s)&&yo(n,s)&&yo(s,n)&&(e.push(n.i,t.i,s.i),Mo(t),Mo(t.next),t=i=s),t=t.next}while(t!==i);return qs(t)}function t0(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&h0(o,a)){let l=af(o,a);o=qs(o,o.next),l=qs(l,l.next),vo(o,e,t,n,s,r,0),vo(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function n0(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=sf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(c0(c))}s.sort(i0);for(let r=0;r<s.length;r++)t=s0(s[r],t);return t}function i0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function s0(i,e){let t=r0(i,e);if(!t)return e;let n=af(t,i);return qs(n,n.next),qs(t,t.next)}function r0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Ar(i,t))return t;do{if(Ar(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&rf(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);yo(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&o0(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function o0(i,e){return Qt(i.prev,i,e.prev)<0&&Qt(e.next,i,i.next)<0}function a0(i,e,t,n){let s=i;do s.z===0&&(s.z=mh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,l0(s)}function l0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function mh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function c0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function rf(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function jr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&rf(i,e,t,n,s,r,o,a)}function h0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!u0(i,e)&&(yo(i,e)&&yo(e,i)&&d0(i,e)&&(Qt(i.prev,i,e.prev)||Qt(i,e.prev,e))||Ar(i,e)&&Qt(i.prev,i,i.next)>0&&Qt(e.prev,e,e.next)>0)}function Qt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ar(i,e){return i.x===e.x&&i.y===e.y}function of(i,e,t,n){let s=Ha(Qt(i,e,t)),r=Ha(Qt(i,e,n)),o=Ha(Qt(t,n,i)),a=Ha(Qt(t,n,e));return!!(s!==r&&o!==a||s===0&&za(i,t,e)||r===0&&za(i,n,e)||o===0&&za(t,i,n)||a===0&&za(t,e,n))}function za(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ha(i){return i>0?1:i<0?-1:0}function u0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&of(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function yo(i,e){return Qt(i.prev,i,i.next)<0?Qt(i,e,i.next)>=0&&Qt(i,i.prev,e)>=0:Qt(i,e,i.prev)<0||Qt(i,i.next,e)<0}function d0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function af(i,e){let t=gh(i.i,i.x,i.y),n=gh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function ad(i,e,t,n){let s=gh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Mo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function gh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function f0(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var xh=class{static triangulate(e,t,n=2){return Km(e,t,n)}},Kn=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];ld(e),cd(n,e);let o=e.length;t.forEach(ld);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,cd(n,t[l]);let a=xh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function ld(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function cd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Sn=class i extends Bt{constructor(e=new hn([new ge(.5,.5),new ge(-.5,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new ot(s,3)),this.setAttribute("uv",new ot(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:p0,S,y=!1,b,E,_,M;if(g){S=g.getSpacedPoints(h),y=!0,f=!1;let L=g.isCatmullRomCurve3?g.closed:!1;b=g.computeFrenetFrames(h,L),E=new F,_=new F,M=new F}f||(p=0,d=0,m=0,v=0);let A=a.extractPoints(c),R=A.shape,I=A.holes;if(!Kn.isClockWise(R)){R=R.reverse();for(let L=0,K=I.length;L<K;L++){let ee=I[L];Kn.isClockWise(ee)&&(I[L]=ee.reverse())}}function k(L){let ee=10000000000000001e-36,ue=L[0];for(let fe=1;fe<=L.length;fe++){let Fe=fe%L.length,Ce=L[Fe],et=Ce.x-ue.x,ke=Ce.y-ue.y,je=et*et+ke*ke,G=Math.max(Math.abs(Ce.x),Math.abs(Ce.y),Math.abs(ue.x),Math.abs(ue.y)),yt=ee*G*G;if(je<=yt){L.splice(Fe,1),fe--;continue}ue=Ce}}k(R),I.forEach(k);let P=I.length,V=R;for(let L=0;L<P;L++){let K=I[L];R=R.concat(K)}function Y(L,K,ee){return K||ct("ExtrudeGeometry: vec does not exist"),L.clone().addScaledVector(K,ee)}let B=R.length;function Q(L,K,ee){let ue,fe,Fe,Ce=L.x-K.x,et=L.y-K.y,ke=ee.x-L.x,je=ee.y-L.y,G=Ce*Ce+et*et,yt=Ce*je-et*ke;if(Math.abs(yt)>Number.EPSILON){let st=Math.sqrt(G),pt=Math.sqrt(ke*ke+je*je),Ie=K.x-et/st,Mt=K.y+Ce/st,Xe=ee.x-je/pt,he=ee.y+ke/pt,C=((Xe-Ie)*je-(he-Mt)*ke)/(Ce*je-et*ke);ue=Ie+Ce*C-L.x,fe=Mt+et*C-L.y;let T=ue*ue+fe*fe;if(T<=2)return new ge(ue,fe);Fe=Math.sqrt(T/2)}else{let st=!1;Ce>Number.EPSILON?ke>Number.EPSILON&&(st=!0):Ce<-Number.EPSILON?ke<-Number.EPSILON&&(st=!0):Math.sign(et)===Math.sign(je)&&(st=!0),st?(ue=-et,fe=Ce,Fe=Math.sqrt(G)):(ue=Ce,fe=et,Fe=Math.sqrt(G/2))}return new ge(ue/Fe,fe/Fe)}let N=[];for(let L=0,K=V.length,ee=K-1,ue=L+1;L<K;L++,ee++,ue++)ee===K&&(ee=0),ue===K&&(ue=0),N[L]=Q(V[L],V[ee],V[ue]);let X=[],W,ce=N.concat();for(let L=0,K=P;L<K;L++){let ee=I[L];W=[];for(let ue=0,fe=ee.length,Fe=fe-1,Ce=ue+1;ue<fe;ue++,Fe++,Ce++)Fe===fe&&(Fe=0),Ce===fe&&(Ce=0),W[ue]=Q(ee[ue],ee[Fe],ee[Ce]);X.push(W),ce=ce.concat(W)}let ve;if(p===0)ve=Kn.triangulateShape(V,I);else{let L=[],K=[];for(let ee=0;ee<p;ee++){let ue=ee/p,fe=d*Math.cos(ue*Math.PI/2),Fe=m*Math.sin(ue*Math.PI/2)+v;for(let Ce=0,et=V.length;Ce<et;Ce++){let ke=Y(V[Ce],N[Ce],Fe);Ee(ke.x,ke.y,-fe),ue===0&&L.push(ke)}for(let Ce=0,et=P;Ce<et;Ce++){let ke=I[Ce];W=X[Ce];let je=[];for(let G=0,yt=ke.length;G<yt;G++){let st=Y(ke[G],W[G],Fe);Ee(st.x,st.y,-fe),ue===0&&je.push(st)}ue===0&&K.push(je)}}ve=Kn.triangulateShape(L,K)}let J=ve.length,ye=m+v;for(let L=0;L<B;L++){let K=f?Y(R[L],ce[L],ye):R[L];y?(_.copy(b.normals[0]).multiplyScalar(K.x),E.copy(b.binormals[0]).multiplyScalar(K.y),M.copy(S[0]).add(_).add(E),Ee(M.x,M.y,M.z)):Ee(K.x,K.y,0)}for(let L=1;L<=h;L++)for(let K=0;K<B;K++){let ee=f?Y(R[K],ce[K],ye):R[K];y?(_.copy(b.normals[L]).multiplyScalar(ee.x),E.copy(b.binormals[L]).multiplyScalar(ee.y),M.copy(S[L]).add(_).add(E),Ee(M.x,M.y,M.z)):Ee(ee.x,ee.y,u/h*L)}for(let L=p-1;L>=0;L--){let K=L/p,ee=d*Math.cos(K*Math.PI/2),ue=m*Math.sin(K*Math.PI/2)+v;for(let fe=0,Fe=V.length;fe<Fe;fe++){let Ce=Y(V[fe],N[fe],ue);Ee(Ce.x,Ce.y,u+ee)}for(let fe=0,Fe=I.length;fe<Fe;fe++){let Ce=I[fe];W=X[fe];for(let et=0,ke=Ce.length;et<ke;et++){let je=Y(Ce[et],W[et],ue);y?Ee(je.x,je.y+S[h-1].y,S[h-1].x+ee):Ee(je.x,je.y,u+ee)}}}pe(),Be();function pe(){let L=s.length/3;if(f){let K=0,ee=B*K;for(let ue=0;ue<J;ue++){let fe=ve[ue];it(fe[2]+ee,fe[1]+ee,fe[0]+ee)}K=h+p*2,ee=B*K;for(let ue=0;ue<J;ue++){let fe=ve[ue];it(fe[0]+ee,fe[1]+ee,fe[2]+ee)}}else{for(let K=0;K<J;K++){let ee=ve[K];it(ee[2],ee[1],ee[0])}for(let K=0;K<J;K++){let ee=ve[K];it(ee[0]+B*h,ee[1]+B*h,ee[2]+B*h)}}n.addGroup(L,s.length/3-L,0)}function Be(){let L=s.length/3,K=0;me(V,K),K+=V.length;for(let ee=0,ue=I.length;ee<ue;ee++){let fe=I[ee];me(fe,K),K+=fe.length}n.addGroup(L,s.length/3-L,1)}function me(L,K){let ee=L.length;for(;--ee>=0;){let ue=ee,fe=ee-1;fe<0&&(fe=L.length-1);for(let Fe=0,Ce=h+p*2;Fe<Ce;Fe++){let et=B*Fe,ke=B*(Fe+1),je=K+ue+et,G=K+fe+et,yt=K+fe+ke,st=K+ue+ke;Ne(je,G,yt,st)}}}function Ee(L,K,ee){l.push(L),l.push(K),l.push(ee)}function it(L,K,ee){$e(L),$e(K),$e(ee);let ue=s.length/3,fe=x.generateTopUV(n,s,ue-3,ue-2,ue-1);Ze(fe[0]),Ze(fe[1]),Ze(fe[2])}function Ne(L,K,ee,ue){$e(L),$e(K),$e(ue),$e(K),$e(ee),$e(ue);let fe=s.length/3,Fe=x.generateSideWallUV(n,s,fe-6,fe-3,fe-2,fe-1);Ze(Fe[0]),Ze(Fe[1]),Ze(Fe[3]),Ze(Fe[1]),Ze(Fe[2]),Ze(Fe[3])}function $e(L){s.push(l[L*3+0]),s.push(l[L*3+1]),s.push(l[L*3+2])}function Ze(L){r.push(L.x),r.push(L.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return m0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new hl[s.type]().fromJSON(s)),new i(n,e.options)}},p0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ge(r,o),new ge(a,l),new ge(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],m=e[s*3+2],v=e[r*3],p=e[r*3+1],g=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ge(o,1-l),new ge(c,1-u),new ge(f,1-m),new ge(v,1-g)]:[new ge(a,1-l),new ge(h,1-u),new ge(d,1-m),new ge(p,1-g)]}};function m0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var So=class i extends ol{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Fi=class i extends Bt{constructor(e=[new ge(0,-.5),new ge(.5,0),new ge(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=vt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new F,f=new ge,d=new F,m=new F,v=new F,p=0,g=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:p=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,d.x=g*1,d.y=-p,d.z=g*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:p=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,d.x=g*1,d.y=-p,d.z=g*0,m.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(m)}for(let x=0;x<=t;x++){let S=n+x*h*s,y=Math.sin(S),b=Math.cos(S);for(let E=0;E<=e.length-1;E++){u.x=e[E].x*y,u.y=e[E].y,u.z=e[E].x*b,o.push(u.x,u.y,u.z),f.x=x/t,f.y=E/(e.length-1),a.push(f.x,f.y);let _=l[3*E+0]*y,M=l[3*E+1],A=l[3*E+0]*b;c.push(_,M,A)}}for(let x=0;x<t;x++)for(let S=0;S<e.length-1;S++){let y=S+x*e.length,b=y,E=y+e.length,_=y+e.length+1,M=y+1;r.push(b,E,M),r.push(_,M,E)}this.setIndex(r),this.setAttribute("position",new ot(o,3)),this.setAttribute("uv",new ot(a,2)),this.setAttribute("normal",new ot(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Ct=class i extends Bt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],m=[],v=[],p=[];for(let g=0;g<h;g++){let x=g*f-o;for(let S=0;S<c;S++){let y=S*u-r;m.push(y,-x,0),v.push(0,0,1),p.push(S/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<a;x++){let S=x+c*g,y=x+c*(g+1),b=x+1+c*(g+1),E=x+1+c*g;d.push(S,y,E),d.push(y,b,E)}this.setIndex(d),this.setAttribute("position",new ot(m,3)),this.setAttribute("normal",new ot(v,3)),this.setAttribute("uv",new ot(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var bo=class i extends Bt{constructor(e=new hn([new ge(0,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new ot(s,3)),this.setAttribute("normal",new ot(r,3)),this.setAttribute("uv",new ot(o,2));function c(h){let u=s.length/3,f=h.extractPoints(t),d=f.shape,m=f.holes;Kn.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,g=m.length;p<g;p++){let x=m[p];Kn.isClockWise(x)===!0&&(m[p]=x.reverse())}let v=Kn.triangulateShape(d,m);for(let p=0,g=m.length;p<g;p++){let x=m[p];d=d.concat(x)}for(let p=0,g=d.length;p<g;p++){let x=d[p];s.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let p=0,g=v.length;p<g;p++){let x=v[p],S=x[0]+u,y=x[1]+u,b=x[2]+u;n.push(S,y,b),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return g0(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function g0(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Zt=class i extends Bt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new F,f=new F,d=[],m=[],v=[],p=[];for(let g=0;g<=n;g++){let x=[],S=g/n,y=o+S*a,b=e*Math.cos(y),E=Math.sqrt(e*e-b*b),_=0;g===0&&o===0?_=.5/t:g===n&&l===Math.PI&&(_=-.5/t);for(let M=0;M<=t;M++){let A=M/t,R=s+A*r;u.x=-E*Math.cos(R),u.y=b,u.z=E*Math.sin(R),m.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),p.push(A+_,1-S),x.push(c++)}h.push(x)}for(let g=0;g<n;g++)for(let x=0;x<t;x++){let S=h[g][x+1],y=h[g][x],b=h[g+1][x],E=h[g+1][x+1];(g!==0||o>0)&&d.push(S,y,E),(g!==n-1||l<Math.PI)&&d.push(y,b,E)}this.setIndex(d),this.setAttribute("position",new ot(m,3)),this.setAttribute("normal",new ot(v,3)),this.setAttribute("uv",new ot(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Un=class i extends Bt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new F,d=new F,m=new F;for(let v=0;v<=n;v++){let p=o+v/n*a;for(let g=0;g<=s;g++){let x=g/s*r;d.x=(e+t*Math.cos(p))*Math.cos(x),d.y=(e+t*Math.cos(p))*Math.sin(x),d.z=t*Math.sin(p),c.push(d.x,d.y,d.z),f.x=e*Math.cos(x),f.y=e*Math.sin(x),m.subVectors(d,f).normalize(),h.push(m.x,m.y,m.z),u.push(g/s),u.push(v/n)}}for(let v=1;v<=n;v++)for(let p=1;p<=s;p++){let g=(s+1)*v+p-1,x=(s+1)*(v-1)+p-1,S=(s+1)*(v-1)+p,y=(s+1)*v+p;l.push(g,x,y),l.push(x,S,y)}this.setIndex(l),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(h,3)),this.setAttribute("uv",new ot(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var bi=class i extends Bt{constructor(e=new Ws(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new F,l=new F,c=new ge,h=new F,u=[],f=[],d=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new ot(u,3)),this.setAttribute("normal",new ot(f,3)),this.setAttribute("uv",new ot(d,2));function v(){for(let S=0;S<t;S++)p(S);p(r===!1?t:0),x(),g()}function p(S){h=e.getPointAt(S/t,h);let y=o.normals[S],b=o.binormals[S];for(let E=0;E<=s;E++){let _=E/s*Math.PI*2,M=Math.sin(_),A=-Math.cos(_);l.x=A*y.x+M*b.x,l.y=A*y.y+M*b.y,l.z=A*y.z+M*b.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function g(){for(let S=1;S<=t;S++)for(let y=1;y<=s;y++){let b=(s+1)*(S-1)+(y-1),E=(s+1)*S+(y-1),_=(s+1)*S+y,M=(s+1)*(S-1)+y;m.push(b,E,M),m.push(E,_,M)}}function x(){for(let S=0;S<=t;S++)for(let y=0;y<=s;y++)c.x=S/t,c.y=y/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new hl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Eo=class extends Ui{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new ze(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Ks(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(hd(s))s.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(hd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function On(i){let e={};for(let t=0;t<i.length;t++){let n=Ks(i[t]);for(let s in n)e[s]=n[s]}return e}function hd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function x0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Zh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}var lf={clone:Ks,merge:On},_0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,v0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,un=class extends Ui{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_0,this.fragmentShader=v0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ks(e.uniforms),this.uniformsGroups=x0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ze().setHex(s.value);break;case"v2":this.uniforms[n].value=new ge().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ft().fromArray(s.value);break;case"m3":this.uniforms[n].value=new dt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Et().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},dl=class extends un{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ht=class extends Ui{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wo,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},tn=class extends Ht{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ge(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return vt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Hs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Hs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var wo=class extends Ui{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wo,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=Al,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Rr=class extends Ui{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fl=class extends Ui{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function dr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ka(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var vs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},pl=class extends vs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dh,endingEnd:dh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case fh:r=e,a=2*t-n;break;case ph:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case fh:o=e,l=2*n-t;break;case ph:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),v=m*m,p=v*m,g=-f*p+2*f*v-f*m,x=(1+f)*p+(-1.5-2*f)*v+(-.5+f)*m+1,S=(-1-d)*p+(1.5+d)*v+.5*m,y=d*p-d*v;for(let b=0;b!==a;++b)r[b]=g*o[h+b]+x*o[c+b]+S*o[l+b]+y*o[u+b];return r}},ml=class extends vs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},gl=class extends vs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},xl=class extends vs{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-t)/(s-t),v=1-m;for(let p=0;p!==a;++p)r[p]=o[c+p]*v+o[l+p]*m;return r}let f=a*2,d=e-1;for(let m=0;m!==a;++m){let v=o[c+m],p=o[l+m],g=d*f+m*2,x=u[g],S=u[g+1],y=e*f+m*2,b=h[y],E=h[y+1],_=M0(n,t,x,b,s);r[m]=cf(_,v,S,E,p)}return r}};function cf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function y0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function M0(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=cf(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=y0(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ei=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=dr(t,this.TimeBufferType),this.values=dr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:dr(e.times,Array),values:dr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ka(e.settings)&&(n.settings={inTangents:dr(e.settings.inTangents,Array),outTangents:dr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new xl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case io:t=this.InterpolantFactoryMethodDiscrete;break;case el:t=this.InterpolantFactoryMethodLinear;break;case Wa:t=this.InterpolantFactoryMethodSmooth;break;case uh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return nt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return io;case this.InterpolantFactoryMethodLinear:return el;case this.InterpolantFactoryMethodSmooth:return Wa;case this.InterpolantFactoryMethodBezier:return uh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ka(this.settings)&&(ud(this.settings.inTangents,e),ud(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ka(this.settings)&&(dd(this.settings.inTangents,e),dd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ct("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ct("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ct("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){ct("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&cm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ct("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Wa,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let v=t[u+m];if(v!==t[f+m]||v!==t[d+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ka(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ud(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function dd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ei.prototype.ValueTypeName="";ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=el;var ys=class extends ei{constructor(e,t,n){super(e,t,n)}};ys.prototype.ValueTypeName="bool";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=io;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var _l=class extends ei{constructor(e,t,n,s){super(e,t,n,s)}};_l.prototype.ValueTypeName="color";var vl=class extends ei{constructor(e,t,n,s){super(e,t,n,s)}};vl.prototype.ValueTypeName="number";var yl=class extends vs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Gn.slerpFlat(r,0,o,c-a,o,c,l);return r}},To=class extends ei{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new yl(this.times,this.values,this.getValueSize(),e)}};To.prototype.ValueTypeName="quaternion";To.prototype.InterpolantFactoryMethodSmooth=void 0;var Ms=class extends ei{constructor(e,t,n){super(e,t,n)}};Ms.prototype.ValueTypeName="string";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=io;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Ml=class extends ei{constructor(e,t,n,s){super(e,t,n,s)}};Ml.prototype.ValueTypeName="vector";var Li={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(fd(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!fd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function fd(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Sl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},hf=new Sl,Oi=class{constructor(e){this.manager=e!==void 0?e:hf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Oi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qi={},_h=class extends Error{constructor(e,t){super(e),this.response=t}},Ao=class extends Oi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Li.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Qi[e]!==void 0){Qi[e].push({onLoad:t,onProgress:n,onError:s});return}Qi[e]=[],Qi[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&nt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Qi[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,v=0,p=new ReadableStream({start(g){x();function x(){u.read().then(({done:S,value:y})=>{if(S)g.close();else{v+=y.byteLength;let b=new ProgressEvent("progress",{lengthComputable:m,loaded:v,total:d});for(let E=0,_=h.length;E<_;E++){let M=h[E];M.onProgress&&M.onProgress(b)}g.enqueue(y),x()}},S=>{g.error(S)})}}});return new Response(p)}else throw new _h(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(m=>d.decode(m))}}}).then(c=>{Li.add(`file:${e}`,c);let h=Qi[e];delete Qi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Qi[e];if(h===void 0)throw this.manager.itemError(e),c;delete Qi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var fr=new WeakMap,bl=class extends Oi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Li.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=fr.get(o);u===void 0&&(u=[],fr.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=vr("img");function l(){h(),t&&t(this);let u=fr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}fr.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),Li.remove(`image:${e}`);let f=fr.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(u)}fr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Li.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Ro=class extends Oi{constructor(e){super(e)}load(e,t,n,s){let r=new Mn,o=new bl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Co=class extends Nn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Po=class extends Co{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ch=new Et,pd=new F,md=new F,El=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new Et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _s,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new Ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;pd.setFromMatrixPosition(e.matrixWorld),t.position.copy(pd),md.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(md),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){ch.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ch,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===_r||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(ch)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ga=new F,Va=new Gn,Pi=new F,Io=class extends Nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ga,Va,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ga,Va,Pi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ga,Va,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ga,Va,Pi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ps=new F,gd=new ge,xd=new ge,cn=class extends Io{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Mr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Qr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Mr*2*Math.atan(Math.tan(Qr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ps.x,ps.y).multiplyScalar(-e/ps.z),ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ps.x,ps.y).multiplyScalar(-e/ps.z)}getViewSize(e,t){return this.getViewBounds(e,gd,xd),t.subVectors(xd,gd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Qr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Xs=class extends Io{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},vh=class extends El{constructor(){super(new Xs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ts=class extends Co{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nn.DEFAULT_UP),this.updateMatrix(),this.target=new Nn,this.shadow=new vh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var hh=new WeakMap,Lo=class extends Oi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&nt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&nt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Li.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{hh.has(o)===!0?(s&&s(hh.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Li.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),hh.set(l,c),Li.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Li.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var pr=-90,mr=1,Cr=class extends Nn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new cn(pr,mr,e,t);s.layers=this.layers,this.add(s);let r=new cn(pr,mr,e,t);r.layers=this.layers,this.add(r);let o=new cn(pr,mr,e,t);o.layers=this.layers,this.add(o);let a=new cn(pr,mr,e,t);a.layers=this.layers,this.add(a);let l=new cn(pr,mr,e,t);l.layers=this.layers,this.add(l);let c=new cn(pr,mr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===oi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===_r)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},wl=class extends cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Jh="\\[\\]\\.:\\/",S0=new RegExp("["+Jh+"]","g"),Kh="[^"+Jh+"]",b0="[^"+Jh.replace("\\.","")+"]",E0=/((?:WC+[\/:])*)/.source.replace("WC",Kh),w0=/(WCOD+)?/.source.replace("WCOD",b0),T0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kh),A0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kh),R0=new RegExp("^"+E0+w0+T0+A0+"$"),C0=["material","materials","bones","map"],yh=class{constructor(e,t,n){let s=n||$t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},$t=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(S0,"")}static parseTrackName(e){let t=R0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);C0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ct("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ct("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ct("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ct("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ct("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;ct("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$t.Composite=yh;$t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$t.prototype.GetterByBindingType=[$t.prototype._getValue_direct,$t.prototype._getValue_array,$t.prototype._getValue_arrayElement,$t.prototype._getValue_toArray];$t.prototype.SetterByBindingTypeAndVersioning=[[$t.prototype._setValue_direct,$t.prototype._setValue_direct_setNeedsUpdate,$t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_array,$t.prototype._setValue_array_setNeedsUpdate,$t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_arrayElement,$t.prototype._setValue_arrayElement_setNeedsUpdate,$t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_fromArray,$t.prototype._setValue_fromArray_setNeedsUpdate,$t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var My=new Float32Array(1);var Mh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}},_d=new ge,Tl=class{constructor(e=new ge(1/0,1/0),t=new ge(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=_d.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_d).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};var Do=class{constructor(){this.type="ShapePath",this.color=new ze,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new Si,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,s){return this.currentPath.quadraticCurveTo(e,t,n,s),this}bezierCurveTo(e,t,n,s,r,o){return this.currentPath.bezierCurveTo(e,t,n,s,r,o),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(l,c){let h=!1,u=c.length;for(let f=0,d=u-1;f<u;d=f++){let m=c[f],v=c[d];m.y>l.y!=v.y>l.y&&l.x<(v.x-m.x)*(l.y-m.y)/(v.y-m.y)+m.x&&(h=!h)}return h}function t(l,c){let h=c.getCenter(new ge);if(e(h,l))return h;let u=h.y,f=[],d=l.length;for(let m=0;m<d;m++){let v=l[m],p=l[(m+1)%d];if(v.y>u!=p.y>u){let g=v.x+(u-v.y)*(p.x-v.x)/(p.y-v.y);f.push(g)}}return f.length>1&&(f.sort((m,v)=>m-v),h.x=(f[0]+f[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(nt('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let s=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=Kn.area(c);if(h===0)continue;let u=new Tl;for(let f=0;f<c.length;f++)u.expandByPoint(c[f]);r.push({subPath:l,points:c,boundingBox:u,interiorPoint:t(c,u),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let u=l-1;u>=0;u--){let f=r[u];if(f.boundingBox.containsBox(c.boundingBox)&&e(c.interiorPoint,f.points)){c.container=f.exclude?f.container:f,h=f.winding,c.winding+=h;break}}s(c.winding)===s(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let o=[],a=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new hn;c.curves=l.subPath.curves,o.push(c),a.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=a.get(l.container);if(!c)continue;let h=new Si;h.curves=l.subPath.curves,c.holes.push(h)}return o}};function jh(i,e,t,n){let s=P0(n);switch(t){case Hh:return i*e;case Nl:return i*e/s.components*s.byteLength;case Ul:return i*e/s.components*s.byteLength;case bs:return i*e*2/s.components*s.byteLength;case Fl:return i*e*2/s.components*s.byteLength;case Oo:return i*e*3/s.components*s.byteLength;case ii:return i*e*4/s.components*s.byteLength;case Ol:return i*e*4/s.components*s.byteLength;case Bo:case zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ho:case ko:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zl:case kl:return Math.max(i,16)*Math.max(e,8)/4;case Bl:case Hl:return Math.max(i,8)*Math.max(e,8)/2;case Gl:case Vl:case ql:case Xl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Wl:case Go:case Yl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $l:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Jl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Kl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case jl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ql:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ec:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case tc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case nc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ic:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case sc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case rc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case oc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ac:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case lc:case cc:case hc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case uc:case dc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Vo:case fc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function P0(i){switch(i){case Vn:case Oh:return{byteLength:1,components:1};case Nr:case Bh:case ni:return{byteLength:2,components:1};case Ll:case Dl:return{byteLength:2,components:4};case Hn:case Il:case hi:return{byteLength:4,components:1};case zh:case Fo:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Lf(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function O0(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],v=u[d];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let v=u[d];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var B0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,z0=`#ifdef USE_ALPHAHASH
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
#endif`,H0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,k0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,G0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,V0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,W0=`#ifdef USE_AOMAP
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
#endif`,q0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,X0=`#ifdef USE_BATCHING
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
#endif`,Y0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Z0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,J0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,K0=`#ifdef USE_IRIDESCENCE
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
#endif`,j0=`#ifdef USE_BUMPMAP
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
#endif`,Q0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,eg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ag=`#define PI 3.141592653589793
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
} // validated`,lg=`vec3 transformedNormal = objectNormal;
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
#endif`,cg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ug=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fg="gl_FragColor = linearToOutputTexel( gl_FragColor );",pg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mg=`#ifdef USE_ENVMAP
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
#endif`,gg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,xg=`#ifdef USE_ENVMAP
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
#endif`,_g=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vg=`#ifdef USE_ENVMAP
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
#endif`,yg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Eg=`#ifdef USE_GRADIENTMAP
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
}`,wg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rg=`uniform bool receiveShadow;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#include <lightprobes_pars_fragment>`,Cg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Pg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ng=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
#endif`,Ug=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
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
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
}`,Fg=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Og=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Bg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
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
#endif`,Hg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yg=`#if defined( USE_POINTS_UV )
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
#endif`,$g=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kg=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,jg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qg=`#ifdef USE_MORPHTARGETS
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
#endif`,e1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,n1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,i1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,o1=`#ifdef USE_NORMALMAP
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
#endif`,a1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,l1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,c1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,h1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,u1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,d1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,f1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,p1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,m1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,g1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,x1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,v1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
#endif`,y1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,M1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,S1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
}`,b1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,E1=`#ifdef USE_SKINNING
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
#endif`,w1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,T1=`#ifdef USE_SKINNING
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
#endif`,A1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,R1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,C1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,P1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,I1=`#ifdef USE_TRANSMISSION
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
#endif`,L1=`#ifdef USE_TRANSMISSION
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
#endif`,D1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,N1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,U1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,F1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,O1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,B1=`uniform sampler2D t2D;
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
}`,z1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H1=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V1=`#include <common>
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
}`,W1=`#if DEPTH_PACKING == 3200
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
}`,q1=`#define DISTANCE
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
}`,X1=`#define DISTANCE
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
}`,Y1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z1=`uniform float scale;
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
}`,J1=`uniform vec3 diffuse;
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
}`,K1=`#include <common>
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
}`,j1=`uniform vec3 diffuse;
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
}`,Q1=`#define LAMBERT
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
}`,ex=`#define LAMBERT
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
}`,tx=`#define MATCAP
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
}`,nx=`#define MATCAP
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
}`,ix=`#define NORMAL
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
}`,sx=`#define NORMAL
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
}`,rx=`#define PHONG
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
}`,ox=`#define PHONG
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
}`,ax=`#define STANDARD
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
}`,lx=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
}`,cx=`#define TOON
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
}`,hx=`#define TOON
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
}`,ux=`uniform float size;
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
}`,dx=`uniform vec3 diffuse;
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
}`,fx=`#include <common>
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
}`,px=`uniform vec3 color;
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
}`,mx=`uniform float rotation;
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
}`,gx=`uniform vec3 diffuse;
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
}`,mt={alphahash_fragment:B0,alphahash_pars_fragment:z0,alphamap_fragment:H0,alphamap_pars_fragment:k0,alphatest_fragment:G0,alphatest_pars_fragment:V0,aomap_fragment:W0,aomap_pars_fragment:q0,batching_pars_vertex:X0,batching_vertex:Y0,begin_vertex:$0,beginnormal_vertex:Z0,bsdfs:J0,iridescence_fragment:K0,bumpmap_pars_fragment:j0,clipping_planes_fragment:Q0,clipping_planes_pars_fragment:eg,clipping_planes_pars_vertex:tg,clipping_planes_vertex:ng,color_fragment:ig,color_pars_fragment:sg,color_pars_vertex:rg,color_vertex:og,common:ag,defaultnormal_vertex:lg,displacementmap_pars_vertex:cg,displacementmap_vertex:hg,emissivemap_fragment:ug,emissivemap_pars_fragment:dg,colorspace_fragment:fg,colorspace_pars_fragment:pg,envmap_fragment:mg,envmap_common_pars_fragment:gg,envmap_pars_fragment:xg,envmap_pars_vertex:_g,envmap_physical_pars_fragment:Cg,envmap_vertex:vg,fog_vertex:yg,fog_pars_vertex:Mg,fog_fragment:Sg,fog_pars_fragment:bg,gradientmap_pars_fragment:Eg,lightmap_pars_fragment:wg,lights_lambert_fragment:Tg,lights_lambert_pars_fragment:Ag,lights_pars_begin:Rg,lights_toon_fragment:Pg,lights_toon_pars_fragment:Ig,lights_phong_fragment:Lg,lights_phong_pars_fragment:Dg,lights_physical_fragment:Ng,lights_physical_pars_fragment:Ug,lights_fragment_begin:Fg,lights_fragment_maps:Og,lights_fragment_end:Bg,lightprobes_pars_fragment:zg,logdepthbuf_fragment:Hg,logdepthbuf_pars_fragment:kg,logdepthbuf_pars_vertex:Gg,logdepthbuf_vertex:Vg,map_fragment:Wg,map_pars_fragment:qg,map_particle_fragment:Xg,map_particle_pars_fragment:Yg,metalnessmap_fragment:$g,metalnessmap_pars_fragment:Zg,morphinstance_vertex:Jg,morphcolor_vertex:Kg,morphnormal_vertex:jg,morphtarget_pars_vertex:Qg,morphtarget_vertex:e1,normal_fragment_begin:t1,normal_fragment_maps:n1,normal_pars_fragment:i1,normal_pars_vertex:s1,normal_vertex:r1,normalmap_pars_fragment:o1,clearcoat_normal_fragment_begin:a1,clearcoat_normal_fragment_maps:l1,clearcoat_pars_fragment:c1,iridescence_pars_fragment:h1,opaque_fragment:u1,packing:d1,premultiplied_alpha_fragment:f1,project_vertex:p1,dithering_fragment:m1,dithering_pars_fragment:g1,roughnessmap_fragment:x1,roughnessmap_pars_fragment:_1,shadowmap_pars_fragment:v1,shadowmap_pars_vertex:y1,shadowmap_vertex:M1,shadowmask_pars_fragment:S1,skinbase_vertex:b1,skinning_pars_vertex:E1,skinning_vertex:w1,skinnormal_vertex:T1,specularmap_fragment:A1,specularmap_pars_fragment:R1,tonemapping_fragment:C1,tonemapping_pars_fragment:P1,transmission_fragment:I1,transmission_pars_fragment:L1,uv_pars_fragment:D1,uv_pars_vertex:N1,uv_vertex:U1,worldpos_vertex:F1,background_vert:O1,background_frag:B1,backgroundCube_vert:z1,backgroundCube_frag:H1,cube_vert:k1,cube_frag:G1,depth_vert:V1,depth_frag:W1,distance_vert:q1,distance_frag:X1,equirect_vert:Y1,equirect_frag:$1,linedashed_vert:Z1,linedashed_frag:J1,meshbasic_vert:K1,meshbasic_frag:j1,meshlambert_vert:Q1,meshlambert_frag:ex,meshmatcap_vert:tx,meshmatcap_frag:nx,meshnormal_vert:ix,meshnormal_frag:sx,meshphong_vert:rx,meshphong_frag:ox,meshphysical_vert:ax,meshphysical_frag:lx,meshtoon_vert:cx,meshtoon_frag:hx,points_vert:ux,points_frag:dx,shadow_vert:fx,shadow_frag:px,sprite_vert:mx,sprite_frag:gx},Ve={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dt}},envmap:{envMap:{value:null},envMapRotation:{value:new dt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dt},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0},uvTransform:{value:new dt}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}}},zi={basic:{uniforms:On([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:On([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new ze(0)},envMapIntensity:{value:1}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:On([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:On([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:On([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new ze(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:On([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:On([Ve.points,Ve.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:On([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:On([Ve.common,Ve.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:On([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:On([Ve.sprite,Ve.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new dt}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distance:{uniforms:On([Ve.common,Ve.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distance_vert,fragmentShader:mt.distance_frag},shadow:{uniforms:On([Ve.lights,Ve.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};zi.physical={uniforms:On([zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dt},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new dt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dt},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dt},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dt},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dt},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dt}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};var pc={r:0,b:0,g:0},xx=new Et,Df=new dt;Df.set(-1,0,0,0,1,0,0,0,1);function _x(i,e,t,n,s,r){let o=new ze(0),a=s===!0?0:1,l,c,h=null,u=0,f=null;function d(x){let S=x.isScene===!0?x.background:null;if(S&&S.isTexture){let y=x.backgroundBlurriness>0;S=e.get(S,y)}return S}function m(x){let S=!1,y=d(x);y===null?p(o,a):y&&y.isColor&&(p(y,1),S=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(x,S){let y=d(S);y&&y.isCubeTexture?(c===void 0&&(c=new at(new nn(1,1,1),new un({name:"BackgroundCubeMaterial",uniforms:Ks(zi.backgroundCube.uniforms),vertexShader:zi.backgroundCube.vertexShader,fragmentShader:zi.backgroundCube.fragmentShader,side:Wt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,E,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(xx.makeRotationFromEuler(S.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Df),c.material.toneMapped=At.getTransfer(y.colorSpace)!==Ot,(h!==y||u!==y.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,f=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new at(new Ct(2,2),new un({name:"BackgroundMaterial",uniforms:Ks(zi.background.uniforms),vertexShader:zi.background.vertexShader,fragmentShader:zi.background.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=At.getTransfer(y.colorSpace)!==Ot,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,f=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,S){x.getRGB(pc,Zh(i)),t.buffers.color.setClear(pc.r,pc.g,pc.b,S,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,S=1){o.set(x),a=S,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,p(o,a)},render:m,addToRenderList:v,dispose:g}}function vx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(I,O,k,P,V){let Y=!1,B=u(I,P,k,O);r!==B&&(r=B,c(r.object)),Y=d(I,P,k,V),Y&&m(I,P,k,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,y(I,O,k,P),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function u(I,O,k,P){let V=P.wireframe===!0,Y=n[O.id];Y===void 0&&(Y={},n[O.id]=Y);let B=I.isInstancedMesh===!0?I.id:0,Q=Y[B];Q===void 0&&(Q={},Y[B]=Q);let N=Q[k.id];N===void 0&&(N={},Q[k.id]=N);let X=N[V];return X===void 0&&(X=f(l()),N[V]=X),X}function f(I){let O=[],k=[],P=[];for(let V=0;V<t;V++)O[V]=0,k[V]=0,P[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:k,attributeDivisors:P,object:I,attributes:{},index:null}}function d(I,O,k,P){let V=r.attributes,Y=O.attributes,B=0,Q=k.getAttributes();for(let N in Q)if(Q[N].location>=0){let W=V[N],ce=Y[N];if(ce===void 0&&(N==="instanceMatrix"&&I.instanceMatrix&&(ce=I.instanceMatrix),N==="instanceColor"&&I.instanceColor&&(ce=I.instanceColor)),W===void 0||W.attribute!==ce||ce&&W.data!==ce.data)return!0;B++}return r.attributesNum!==B||r.index!==P}function m(I,O,k,P){let V={},Y=O.attributes,B=0,Q=k.getAttributes();for(let N in Q)if(Q[N].location>=0){let W=Y[N];W===void 0&&(N==="instanceMatrix"&&I.instanceMatrix&&(W=I.instanceMatrix),N==="instanceColor"&&I.instanceColor&&(W=I.instanceColor));let ce={};ce.attribute=W,W&&W.data&&(ce.data=W.data),V[N]=ce,B++}r.attributes=V,r.attributesNum=B,r.index=P}function v(){let I=r.newAttributes;for(let O=0,k=I.length;O<k;O++)I[O]=0}function p(I){g(I,0)}function g(I,O){let k=r.newAttributes,P=r.enabledAttributes,V=r.attributeDivisors;k[I]=1,P[I]===0&&(i.enableVertexAttribArray(I),P[I]=1),V[I]!==O&&(i.vertexAttribDivisor(I,O),V[I]=O)}function x(){let I=r.newAttributes,O=r.enabledAttributes;for(let k=0,P=O.length;k<P;k++)O[k]!==I[k]&&(i.disableVertexAttribArray(k),O[k]=0)}function S(I,O,k,P,V,Y,B){B===!0?i.vertexAttribIPointer(I,O,k,V,Y):i.vertexAttribPointer(I,O,k,P,V,Y)}function y(I,O,k,P){v();let V=P.attributes,Y=k.getAttributes(),B=O.defaultAttributeValues;for(let Q in Y){let N=Y[Q];if(N.location>=0){let X=V[Q];if(X===void 0&&(Q==="instanceMatrix"&&I.instanceMatrix&&(X=I.instanceMatrix),Q==="instanceColor"&&I.instanceColor&&(X=I.instanceColor)),X!==void 0){let W=X.normalized,ce=X.itemSize,ve=e.get(X);if(ve===void 0)continue;let J=ve.buffer,ye=ve.type,pe=ve.bytesPerElement,Be=ye===i.INT||ye===i.UNSIGNED_INT||X.gpuType===Il;if(X.isInterleavedBufferAttribute){let me=X.data,Ee=me.isInterleavedBuffer===!0?me.stride:me.itemSize,it=X.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let Ne=0;Ne<N.locationSize;Ne++)g(N.location+Ne,me.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let Ne=0;Ne<N.locationSize;Ne++)p(N.location+Ne);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Ne=0;Ne<N.locationSize;Ne++)S(N.location+Ne,ce/N.locationSize,ye,W,Ee*pe,(it+ce/N.locationSize*Ne)*pe,Be)}else{if(X.isInstancedBufferAttribute){for(let me=0;me<N.locationSize;me++)g(N.location+me,X.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let me=0;me<N.locationSize;me++)p(N.location+me);i.bindBuffer(i.ARRAY_BUFFER,J);for(let me=0;me<N.locationSize;me++)S(N.location+me,ce/N.locationSize,ye,W,ce*pe,ce/N.locationSize*me*pe,Be)}}else if(B!==void 0){let W=B[Q];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(N.location,W);break;case 3:i.vertexAttrib3fv(N.location,W);break;case 4:i.vertexAttrib4fv(N.location,W);break;default:i.vertexAttrib1fv(N.location,W)}}}}x()}function b(){A();for(let I in n){let O=n[I];for(let k in O){let P=O[k];for(let V in P){let Y=P[V];for(let B in Y)h(Y[B].object),delete Y[B];delete P[V]}}delete n[I]}}function E(I){if(n[I.id]===void 0)return;let O=n[I.id];for(let k in O){let P=O[k];for(let V in P){let Y=P[V];for(let B in Y)h(Y[B].object),delete Y[B];delete P[V]}}delete n[I.id]}function _(I){for(let O in n){let k=n[O];for(let P in k){let V=k[P];if(V[I.id]===void 0)continue;let Y=V[I.id];for(let B in Y)h(Y[B].object),delete Y[B];delete V[I.id]}}}function M(I){for(let O in n){let k=n[O],P=I.isInstancedMesh===!0?I.id:0,V=k[P];if(V!==void 0){for(let Y in V){let B=V[Y];for(let Q in B)h(B[Q].object),delete B[Q];delete V[Y]}delete k[P],Object.keys(k).length===0&&delete n[O]}}}function A(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:R,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:p,disableUnusedAttributes:x}}function yx(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Mx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==ii&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let M=_===ni&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Vn&&_!==hi&&!M&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(nt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:y,maxSamples:b,samples:E}}function Sx(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Jn,a=new dt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,g=i.get(u);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let x=r?0:n,S=x*4,y=g.clippingState||null;l.value=y,y=h(m,f,S,d);for(let b=0;b!==S;++b)y[b]=t[b];g.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,m){let v=u!==null?u.length:0,p=null;if(v!==0){if(p=l.value,m!==!0||p===null){let g=d+v*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<g)&&(p=new Float32Array(g));for(let S=0,y=d;S!==v;++S,y+=4)o.copy(u[S]).applyMatrix4(x,a),o.normal.toArray(p,y),p[y+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}var Zo=class extends on{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new uo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new nn(5,5,5),r=new un({name:"CubemapFromEquirect",uniforms:Ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wt,blending:Ys});r.uniforms.tEquirect.value=t;let o=new at(s,r),a=t.minFilter;return t.minFilter===ti&&(t.minFilter=yn),new Cr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},uf=256,bx=3,Ex=20,Nf=256,Uf=16,wx=3,Tx=new F,Ax=new ze,Es=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Cr(1,10,null),this._boxMesh=new at(new nn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Tx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(Ax));let p=new Cr(n,s,h);return p.position.copy(a),p.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=m,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ff(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(uf,Xh(e))}_fromTexture(e,t){e.mapping===$s||e.mapping===Dr?this._setSize(e.image.length===0?uf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=df(e,!1,!1),n=Math.log2(e)-bx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=df(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===$s||e.mapping===Dr?(this._cubemapMaterial===null&&(this._cubemapMaterial=pf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ff()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Rx(),this._integrationMaterial=Cx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Uf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-wx)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Nf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Px());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function df(i,e,t){return new Zo(i,{minFilter:ti,generateMipmaps:e,type:ni,colorSpace:so,depthBuffer:t})}function Jo(i,e,t){return new un({name:i,uniforms:e,vertexShader:mt.cube_vert,fragmentShader:t,side:Wt,blending:Ys,depthTest:!1,depthWrite:!1})}function Rx(){return Jo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Nf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Cx(){return Jo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Uf}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Px(){return Jo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ex}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function ff(){return Jo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function pf(){return Jo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ix(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Rl||d===Cl)if(e.has(f)){let m=e.get(f).texture;return a(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let v=new Zo(m.height);return v.fromEquirectangularTexture(i,f),e.set(f,v),f.addEventListener("dispose",c),a(v.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===Rl||d===Cl,v=d===$s||d===Dr;if(m||v){let p=t.get(f),g=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Es(i)),p=m?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),p.texture;if(p!==void 0)return p.texture;{let x=f.image;return m&&x&&x.height>0||v&&x&&l(x)?(n===null&&(n=new Es(i)),p=m?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function a(f,d){return d===Rl?f.mapping=$s:d===Cl&&(f.mapping=Dr),f}function l(f){let d=0,m=6;for(let v=0;v<m;v++)f[v]!==void 0&&d++;return d===m}function c(f){let d=f.target;d.removeEventListener("dispose",c);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Lx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Hs("WebGLRenderer: "+n+" extension not supported."),s}}}function Dx(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let v=r.get(m);v&&(e.remove(v),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function h(m){let v=m.attributes;for(let p in v)e.update(v[p],i.ARRAY_BUFFER)}function u(m){let v=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let x=v!==null?v.array.length:p.array.length/3-1,S=p.count>=65535?ho:co,y=new S(Math.ceil(x/3)*6,1),b=y.array;if(v!==null){let _=v.array;g=v.version;for(let M=0,A=0;M<x;M+=3){let R=_[M+0],I=_[M+1],O=_[M+2];b[A++]=R,b[A++]=I,b[A++]=I,b[A++]=O,b[A++]=O,b[A++]=R}}else{g=p.version;for(let _=0,M=0;_<x;_+=3){let A=_+0,R=_+1,I=_+2;b[M++]=A,b[M++]=R,b[M++]=R,b[M++]=I,b[M++]=I,b[M++]=A}}y.version=g;let E=r.get(m);E&&e.remove(E),r.set(m,y)}function f(m){let v=r.get(m);if(v){let p=m.index;p!==null&&v.version<p.version&&u(m)}else u(m);return r.get(m)}function d(){for(let m in s){let v=s[m].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function Nx(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),t.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*o,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let v=0;for(let p=0;p<d;p++)v+=f[p];t.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Ux(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:ct("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Fx(i,e,t){let n=new WeakMap,s=new Ft;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let A=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],S=0;d===!0&&(S=1),m===!0&&(S=2),v===!0&&(S=3);let y=a.attributes.position.count*S,b=1;y>e.maxTextureSize&&(b=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let E=new Float32Array(y*b*4*u),_=new oo(E,y,b,u);_.type=hi,_.needsUpdate=!0;let M=S*4;for(let R=0;R<u;R++){let I=p[R],O=g[R],k=x[R],P=y*b*4*R;for(let V=0;V<I.count;V++){let Y=V*M;d===!0&&(s.fromBufferAttribute(I,V),E[P+Y+0]=s.x,E[P+Y+1]=s.y,E[P+Y+2]=s.z,E[P+Y+3]=0),m===!0&&(s.fromBufferAttribute(O,V),E[P+Y+4]=s.x,E[P+Y+5]=s.y,E[P+Y+6]=s.z,E[P+Y+7]=0),v===!0&&(s.fromBufferAttribute(k,V),E[P+Y+8]=s.x,E[P+Y+9]=s.y,E[P+Y+10]=s.z,E[P+Y+11]=k.itemSize===4?s.w:1)}}f={count:u,texture:_,size:new ge(y,b)},n.set(a,f),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Ox(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var Bx={[Ch]:"LINEAR_TONE_MAPPING",[Ph]:"REINHARD_TONE_MAPPING",[Ih]:"CINEON_TONE_MAPPING",[Lh]:"ACES_FILMIC_TONE_MAPPING",[Nh]:"AGX_TONE_MAPPING",[Uh]:"NEUTRAL_TONE_MAPPING",[Dh]:"CUSTOM_TONE_MAPPING"};function zx(i,e,t,n,s,r){let o=new on(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Bt;h.setAttribute("position",new ot([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ot([0,2,0,0,2,0],2));let u=new dl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new at(h,u),d=new Xs(-1,1,1,-1,0,1),m=null,v=null,p=!1,g,x=null,S=[],y=!1;this.setSize=function(b,E){o.setSize(b,E),a!==null&&a.setSize(b,E),l!==null&&l.setSize(b,E);for(let _=0;_<S.length;_++){let M=S[_];M.setSize&&M.setSize(b,E)}},this.setEffects=function(b){S=b,y=S.length>0&&S[0].isRenderPass===!0;let E=o.width,_=o.height;S.length>0&&a===null&&(a=new on(E,_,{type:ni,depthBuffer:!1,stencilBuffer:!1}),l=new on(E,_,{type:ni,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&S.some(A=>A.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&c===null&&(c=new jn(E,_),r===!0&&(c.format=is,c.type=Zs)),o.dispose(),o.depthTexture=M?c:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let A=0;A<S.length;A++){let R=S[A];R.setSize&&R.setSize(E,_),M&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(b,E){if(p||b.toneMapping===ci&&S.length===0)return!1;if(x=E,E!==null){let _=E.width,M=E.height;(o.width!==_||o.height!==M)&&this.setSize(_,M)}return y===!1&&b.setRenderTarget(o),g=b.toneMapping,b.toneMapping=ci,!0},this.hasRenderPass=function(){return y},this.end=function(b,E){b.toneMapping=g,p=!0;let _=o,M=a;for(let A=0;A<S.length;A++){let R=S[A];R.enabled!==!1&&(R.render(b,M,_,E),R.needsSwap!==!1&&(_=M,M=M===a?l:a))}if(m!==b.outputColorSpace||v!==b.toneMapping){m=b.outputColorSpace,v=b.toneMapping,u.defines={},At.getTransfer(m)===Ot&&(u.defines.SRGB_TRANSFER="");let A=Bx[v];A&&(u.defines[A]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,b.setRenderTarget(x),b.render(f,d),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Ff=new Mn,Of=new jn(1,1),Bf=new fo(1),zf=new oo,Hf=new il,kf=new uo,mf=[],gf=[],xf=new Float32Array(16),_f=new Float32Array(9),vf=new Float32Array(4);function Fr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=mf[s];if(r===void 0&&(r=new Float32Array(s),mf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function pn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function mn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function xc(i,e){let t=gf[e];t===void 0&&(t=new Int32Array(e),gf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Hx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2fv(this.addr,e),mn(t,e)}}function Gx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pn(t,e))return;i.uniform3fv(this.addr,e),mn(t,e)}}function Vx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4fv(this.addr,e),mn(t,e)}}function Wx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;vf.set(n),i.uniformMatrix2fv(this.addr,!1,vf),mn(t,n)}}function qx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;_f.set(n),i.uniformMatrix3fv(this.addr,!1,_f),mn(t,n)}}function Xx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;xf.set(n),i.uniformMatrix4fv(this.addr,!1,xf),mn(t,n)}}function Yx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function $x(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2iv(this.addr,e),mn(t,e)}}function Zx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;i.uniform3iv(this.addr,e),mn(t,e)}}function Jx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4iv(this.addr,e),mn(t,e)}}function Kx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function jx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2uiv(this.addr,e),mn(t,e)}}function Qx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;i.uniform3uiv(this.addr,e),mn(t,e)}}function e_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4uiv(this.addr,e),mn(t,e)}}function _c(i){return i.version===0&&(i.compareFunction=Gh,i.needsUpdate=!0),i}function t_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=_c(Of):r=Ff,t.setTexture2D(e||r,s)}function n_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Hf,s)}function i_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=_c(Bf):r=kf,t.setTextureCube(e||r,s)}function s_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||zf,s)}function r_(i){switch(i){case 5126:return Hx;case 35664:return kx;case 35665:return Gx;case 35666:return Vx;case 35674:return Wx;case 35675:return qx;case 35676:return Xx;case 5124:case 35670:return Yx;case 35667:case 35671:return $x;case 35668:case 35672:return Zx;case 35669:case 35673:return Jx;case 5125:return Kx;case 36294:return jx;case 36295:return Qx;case 36296:return e_;case 35678:case 36198:case 36298:case 36306:case 35682:return t_;case 35679:case 36299:case 36307:return n_;case 35680:case 36300:case 36308:case 36293:return i_;case 36289:case 36303:case 36311:case 36292:return s_}}function o_(i,e){i.uniform1fv(this.addr,e)}function a_(i,e){let t=Fr(e,this.size,2);i.uniform2fv(this.addr,t)}function l_(i,e){let t=Fr(e,this.size,3);i.uniform3fv(this.addr,t)}function c_(i,e){let t=Fr(e,this.size,4);i.uniform4fv(this.addr,t)}function h_(i,e){let t=Fr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function u_(i,e){let t=Fr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function d_(i,e){let t=Fr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function f_(i,e){i.uniform1iv(this.addr,e)}function p_(i,e){i.uniform2iv(this.addr,e)}function m_(i,e){i.uniform3iv(this.addr,e)}function g_(i,e){i.uniform4iv(this.addr,e)}function x_(i,e){i.uniform1uiv(this.addr,e)}function __(i,e){i.uniform2uiv(this.addr,e)}function v_(i,e){i.uniform3uiv(this.addr,e)}function y_(i,e){i.uniform4uiv(this.addr,e)}function M_(i,e,t){let n=this.cache,s=e.length,r=xc(t,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=_c(Of):o=Ff;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function S_(i,e,t){let n=this.cache,s=e.length,r=xc(t,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Hf,r[o])}function b_(i,e,t){let n=this.cache,s=e.length,r=xc(t,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=_c(Bf):o=kf;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function E_(i,e,t){let n=this.cache,s=e.length,r=xc(t,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||zf,r[o])}function w_(i){switch(i){case 5126:return o_;case 35664:return a_;case 35665:return l_;case 35666:return c_;case 35674:return h_;case 35675:return u_;case 35676:return d_;case 5124:case 35670:return f_;case 35667:case 35671:return p_;case 35668:case 35672:return m_;case 35669:case 35673:return g_;case 5125:return x_;case 36294:return __;case 36295:return v_;case 36296:return y_;case 35678:case 36198:case 36298:case 36306:case 35682:return M_;case 35679:case 36299:case 36307:return S_;case 35680:case 36300:case 36308:case 36293:return b_;case 36289:case 36303:case 36311:case 36292:return E_}}var tu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=r_(t.type)}},nu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=w_(t.type)}},iu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Qh=/(\w+)(\])?(\[|\.)?/g;function yf(i,e){i.seq.push(e),i.map[e.id]=e}function T_(i,e,t){let n=i.name,s=n.length;for(Qh.lastIndex=0;;){let r=Qh.exec(n),o=Qh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){yf(t,c===void 0?new tu(a,i,e):new nu(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new iu(a),yf(t,u)),t=u}}}var Ur=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);T_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Mf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var A_=37297,R_=0;function C_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Sf=new dt;function P_(i){At._getMatrix(Sf,At.workingColorSpace,i);let e=`mat3( ${Sf.elements.map(t=>t.toFixed(4))} )`;switch(At.getTransfer(i)){case ro:return[e,"LinearTransferOETF"];case Ot:return[e,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function bf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+C_(i.getShaderSource(e),a)}else return r}function I_(i,e){let t=P_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var L_={[Ch]:"Linear",[Ph]:"Reinhard",[Ih]:"Cineon",[Lh]:"ACESFilmic",[Nh]:"AgX",[Uh]:"Neutral",[Dh]:"Custom"};function D_(i,e){let t=L_[e];return t===void 0?(nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var mc=new F;function N_(){At.getLuminanceCoefficients(mc);let i=mc.x.toFixed(4),e=mc.y.toFixed(4),t=mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function U_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($o).join(`
`)}function F_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function O_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function $o(i){return i!==""}function Ef(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function wf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var B_=/^[ \t]*#include +<([\w\d./]+)>/gm;function su(i){return i.replace(B_,z_)}function z_(i,e){let t=mt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return su(t)}var H_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tf(i){return i.replace(H_,k_)}function k_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Af(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var G_={[No]:"SHADOWMAP_TYPE_PCF",[Pr]:"SHADOWMAP_TYPE_VSM"};function V_(i){return G_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var W_={[Dr]:"ENVMAP_MODE_REFRACTION"};function q_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":W_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var X_={[Al]:"ENVMAP_BLENDING_MULTIPLY",[Bd]:"ENVMAP_BLENDING_MIX",[zd]:"ENVMAP_BLENDING_ADD"};function Y_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":X_[i.combine]||"ENVMAP_BLENDING_NONE"}function $_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=V_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=q_(t),u=Y_(t),f=U_(t),d=F_(r),m=s.createProgram(),v,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter($o).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter($o).join(`
`),p.length>0&&(p+=`
`)):(v=[Af(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($o).join(`
`),p=[Af(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ci?"#define TONE_MAPPING":"",t.toneMapping!==ci?mt.tonemapping_pars_fragment:"",t.toneMapping!==ci?D_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,I_("linearToOutputTexel",t.outputColorSpace),N_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($o).join(`
`)),o=su(o),o=Ef(o,t),o=wf(o,t),a=su(a),a=Ef(a,t),a=wf(a,t),o=Tf(o),a=Tf(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===Vh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=g+v+o,S=g+p+a,y=Mf(s,s.VERTEX_SHADER,x),b=Mf(s,s.FRAGMENT_SHADER,S);s.attachShader(m,y),s.attachShader(m,b),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function E(R){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(m)||"",O=s.getShaderInfoLog(y)||"",k=s.getShaderInfoLog(b)||"",P=I.trim(),V=O.trim(),Y=k.trim(),B=!0,Q=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,y,b);else{let N=bf(s,y,"vertex"),X=bf(s,b,"fragment");ct("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+P+`
`+N+`
`+X)}else P!==""?nt("WebGLProgram: Program Info Log:",P):(V===""||Y==="")&&(Q=!1);Q&&(R.diagnostics={runnable:B,programLog:P,vertexShader:{log:V,prefix:v},fragmentShader:{log:Y,prefix:p}})}s.deleteShader(y),s.deleteShader(b),_=new Ur(s,m),M=O_(s,m)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(m,A_)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=R_++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=b,this}var Z_=0,ru=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ou(e),t.set(e,n)),n}},ou=class{constructor(e){this.id=Z_++,this.code=e,this.usedTimes=0}};function J_(i){return i===bs||i===Go||i===Vo}function K_(i,e,t,n,s,r){let o=new ao,a=new ru,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,M,A,R,I,O){let k=R.fog,P=I.geometry,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,Y=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,B=e.get(_.envMap||V,Y),Q=f[_.type],N=n.precision;_.precision!==null&&(N=n.getMaxPrecision(_.precision),N!==_.precision&&nt("WebGLProgram.getParameters:",_.precision,"not supported, using",N,"instead."));let X=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,W=X!==void 0?X.length:0,ce=0;P.morphAttributes.position!==void 0&&(ce=1),P.morphAttributes.normal!==void 0&&(ce=2),P.morphAttributes.color!==void 0&&(ce=3);let ve,J,ye,pe;if(Q){let He=zi[Q];ve=He.vertexShader,J=He.fragmentShader}else{ve=_.vertexShader,J=_.fragmentShader;let He=a.getVertexShaderStage(_),Tt=a.getFragmentShaderStage(_);a.update(_,He,Tt),ye=He.id,pe=Tt.id}let Be=i.getRenderTarget(),me=i.state.buffers.depth.getReversed(),Ee=I.isInstancedMesh===!0,it=I.isBatchedMesh===!0,Ne=!!_.map,$e=!!_.matcap,Ze=!!B,L=Ze&&B.isPMREMTexture===!0,K=!!_.aoMap,ee=!!_.lightMap,ue=!!_.bumpMap&&_.wireframe===!1,fe=!!_.normalMap,Fe=!!_.displacementMap,Ce=!!_.emissiveMap,et=!!_.metalnessMap,ke=!!_.roughnessMap,je=_.anisotropy>0,G=_.clearcoat>0,yt=_.diffuseRoughness>0,st=_.dispersion>0,pt=_.retroreflectivity>0,Ie=_.iridescence>0,Mt=_.sheen>0,Xe=_.transmission>0,he=je&&!!_.anisotropyMap,C=G&&!!_.clearcoatMap,T=G&&!!_.clearcoatNormalMap,z=G&&!!_.clearcoatRoughnessMap,oe=yt&&!!_.diffuseRoughnessMap,te=Ie&&!!_.iridescenceMap,xe=Ie&&!!_.iridescenceThicknessMap,Te=Mt&&!!_.sheenColorMap,ie=Mt&&!!_.sheenRoughnessMap,re=!!_.specularMap,Re=!!_.specularColorMap,U=!!_.specularIntensityMap,ne=Xe&&!!_.transmissionMap,se=Xe&&!!_.thicknessMap,de=!!_.gradientMap,ae=!!_.alphaMap,Se=_.alphaTest>0,qe=!!_.alphaHash,ht=!!_.extensions,Le=ci;_.toneMapped&&(Be===null||Be.isXRRenderTarget===!0)&&(Le=i.toneMapping);let Qe=L?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,lt={shaderID:Q,shaderType:_.type,shaderName:_.name,vertexShader:ve,fragmentShader:J,defines:_.defines,customVertexShaderID:ye,customFragmentShaderID:pe,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:N,batching:it,batchingColor:it&&I._colorsTexture!==null,instancing:Ee,instancingColor:Ee&&I.instanceColor!==null,instancingMorph:Ee&&I.morphTexture!==null,outputColorSpace:Be===null?i.outputColorSpace:Be.isXRRenderTarget===!0?Be.texture.colorSpace:At.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ne,matcap:$e,envMap:Ze,envMapMode:Ze&&B.mapping,envMapPMREM:L,envMapMaxLod:L?Qe.length-1:null,envMapSize:L?Qe[0].width:null,aoMap:K,lightMap:ee,bumpMap:ue,normalMap:fe,displacementMap:Fe,emissiveMap:Ce,normalMapObjectSpace:fe&&_.normalMapType===Gd,normalMapTangentSpace:fe&&_.normalMapType===Wo,packedNormalMap:fe&&_.normalMapType===Wo&&J_(_.normalMap.format),metalnessMap:et,roughnessMap:ke,anisotropy:je,anisotropyMap:he,clearcoat:G,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:z,diffuseRoughness:yt,diffuseRoughnessMap:oe,dispersion:st,retroreflection:pt,iridescence:Ie,iridescenceMap:te,iridescenceThicknessMap:xe,sheen:Mt,sheenColorMap:Te,sheenRoughnessMap:ie,specularMap:re,specularColorMap:Re,specularIntensityMap:U,transmission:Xe,transmissionMap:ne,thicknessMap:se,gradientMap:de,opaque:_.transparent===!1&&_.blending===Ir&&_.alphaToCoverage===!1,alphaMap:ae,alphaTest:Se,alphaHash:qe,combine:_.combine,mapUv:Ne&&d(_.map.channel),aoMapUv:K&&d(_.aoMap.channel),lightMapUv:ee&&d(_.lightMap.channel),bumpMapUv:ue&&d(_.bumpMap.channel),normalMapUv:fe&&d(_.normalMap.channel),displacementMapUv:Fe&&d(_.displacementMap.channel),emissiveMapUv:Ce&&d(_.emissiveMap.channel),metalnessMapUv:et&&d(_.metalnessMap.channel),roughnessMapUv:ke&&d(_.roughnessMap.channel),anisotropyMapUv:he&&d(_.anisotropyMap.channel),clearcoatMapUv:C&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:te&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:ie&&d(_.sheenRoughnessMap.channel),specularMapUv:re&&d(_.specularMap.channel),specularColorMapUv:Re&&d(_.specularColorMap.channel),specularIntensityMapUv:U&&d(_.specularIntensityMap.channel),transmissionMapUv:ne&&d(_.transmissionMap.channel),thicknessMapUv:se&&d(_.thicknessMap.channel),alphaMapUv:ae&&d(_.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(fe||je),vertexNormals:!!P.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!P.attributes.uv&&(Ne||ae),fog:!!k,useFog:_.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||P.attributes.normal===void 0&&fe===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:me,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:ce,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:O.filter(He=>He.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:Le,decodeVideoTexture:Ne&&_.map.isVideoTexture===!0&&At.getTransfer(_.map.colorSpace)===Ot,decodeVideoTextureEmissive:Ce&&_.emissiveMap.isVideoTexture===!0&&At.getTransfer(_.emissiveMap.colorSpace)===Ot,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Lt,flipSided:_.side===Wt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ht&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ht&&_.extensions.multiDraw===!0||it)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return lt.vertexUv1s=l.has(1),lt.vertexUv2s=l.has(2),lt.vertexUv3s=l.has(3),l.clear(),lt}function v(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let A in _.defines)M.push(A),M.push(_.defines[A]);return _.isRawShaderMaterial===!1&&(p(M,_),g(M,_),M.push(i.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function p(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function g(_,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function x(_){let M=f[_.type],A;if(M){let R=zi[M];A=lf.clone(R.uniforms)}else A=_.uniforms;return A}function S(_,M){let A=h.get(M);return A!==void 0?++A.usedTimes:(A=new $_(i,M,_,s),c.push(A),h.set(M,A)),A}function y(_){if(--_.usedTimes===0){let M=c.indexOf(_);c[M]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function b(_){a.remove(_)}function E(){a.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:x,acquireProgram:S,releaseProgram:y,releaseShaderCache:b,programs:c,dispose:E}}function j_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Q_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Rf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Cf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,m,v,p,g){let x=i[e];return x===void 0?(x={id:f.id,object:f,geometry:d,material:m,materialVariant:o(f),groupOrder:v,renderOrder:f.renderOrder,z:p,group:g},i[e]=x):(x.id=f.id,x.object=f,x.geometry=d,x.material=m,x.materialVariant=o(f),x.groupOrder=v,x.renderOrder=f.renderOrder,x.z=p,x.group=g),e++,x}function l(f,d,m,v,p,g,x){x.reversedDepth===!0&&(p=-p);let S=a(f,d,m,v,p,g);m.transmission>0?n.push(S):m.transparent===!0?s.push(S):t.push(S)}function c(f,d,m,v,p,g){let x=a(f,d,m,v,p,g);m.transmission>0?n.unshift(x):m.transparent===!0?s.unshift(x):t.unshift(x)}function h(f,d){t.length>1&&t.sort(f||Q_),n.length>1&&n.sort(d||Rf),s.length>1&&s.sort(d||Rf)}function u(){for(let f=e,d=i.length;f<d;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function ev(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Cf,i.set(n,[o])):s>=r.length?(o=new Cf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function tv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new ze};break;case"SpotLight":t={position:new F,direction:new F,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function nv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var iv=0;function sv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function rv(i){let e=new tv,t=nv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let s=new F,r=new Et,o=new Et;function a(c){let h=0,u=0,f=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let d=0,m=0,v=0,p=0,g=0,x=0,S=0,y=0,b=0,E=0,_=0,M=0,A=0,R=0;c.sort(sv);for(let O=0,k=c.length;O<k;O++){let P=c[O],V=P.color,Y=P.intensity,B=P.distance,Q=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===bs?Q=P.shadow.map.texture:Q=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=V.r*Y,u+=V.g*Y,f+=V.b*Y;else if(P.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(P.sh.coefficients[N],Y);R++}else if(P.isSunLight){let N=e.get(P);if(N.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,W=t.get(P);W.shadowIntensity=X.intensity,W.shadowBias=X.bias,W.shadowNormalBias=X.normalBias,W.shadowRadius=X.radius,W.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[m]=W,n.sunShadowMap[m]=Q;let ce=X.getViewportCount();for(let ve=0;ve<ce;ve++)n.sunShadowMatrix[v+ve]=X.getMatrix(ve),n.sunShadowCascade[v+ve]=X._cascadeData[ve];v+=ce,m++}n.sun[d]=N,d++}else if(P.isDirectionalLight){let N=e.get(P);if(N.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,W=t.get(P);W.shadowIntensity=X.intensity,W.shadowBias=X.bias,W.shadowNormalBias=X.normalBias,W.shadowRadius=X.radius,W.shadowMapSize=X.mapSize,n.directionalShadow[p]=W,n.directionalShadowMap[p]=Q,n.directionalShadowMatrix[p]=P.shadow.matrix,b++}n.directional[p]=N,p++}else if(P.isSpotLight){let N=e.get(P);N.position.setFromMatrixPosition(P.matrixWorld),N.color.copy(V).multiplyScalar(Y),N.distance=B,N.coneCos=Math.cos(P.angle),N.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),N.decay=P.decay,n.spot[x]=N;let X=P.shadow;if(P.map&&(n.spotLightMap[M]=P.map,M++,X.updateMatrices(P),P.castShadow&&A++),n.spotLightMatrix[x]=X.matrix,P.castShadow){let W=t.get(P);W.shadowIntensity=X.intensity,W.shadowBias=X.bias,W.shadowNormalBias=X.normalBias,W.shadowRadius=X.radius,W.shadowMapSize=X.mapSize,n.spotShadow[x]=W,n.spotShadowMap[x]=Q,_++}x++}else if(P.isRectAreaLight){let N=e.get(P);N.color.copy(V).multiplyScalar(Y),N.halfWidth.set(P.width*.5,0,0),N.halfHeight.set(0,P.height*.5,0),n.rectArea[S]=N,S++}else if(P.isPointLight){let N=e.get(P);if(N.color.copy(P.color).multiplyScalar(P.intensity),N.distance=P.distance,N.decay=P.decay,P.castShadow){let X=P.shadow,W=t.get(P);W.shadowIntensity=X.intensity,W.shadowBias=X.bias,W.shadowNormalBias=X.normalBias,W.shadowRadius=X.radius,W.shadowMapSize=X.mapSize,W.shadowCameraNear=X.camera.near,W.shadowCameraFar=X.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=Q,n.pointShadowMatrix[g]=P.shadow.matrix,E++}n.point[g]=N,g++}else if(P.isHemisphereLight){let N=e.get(P);N.skyColor.copy(P.color).multiplyScalar(Y),N.groundColor.copy(P.groundColor).multiplyScalar(Y),n.hemi[y]=N,y++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ve.LTC_FLOAT_1,n.rectAreaLTC2=Ve.LTC_FLOAT_2):(n.rectAreaLTC1=Ve.LTC_HALF_1,n.rectAreaLTC2=Ve.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let I=n.hash;(I.sunLength!==d||I.directionalLength!==p||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==S||I.hemiLength!==y||I.numSunShadows!==m||I.numDirectionalShadows!==b||I.numPointShadows!==E||I.numSpotShadows!==_||I.numSpotMaps!==M||I.numLightProbes!==R)&&(n.sun.length=d,n.directional.length=p,n.spot.length=x,n.rectArea.length=S,n.point.length=g,n.hemi.length=y,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+M-A,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,I.sunLength=d,I.directionalLength=p,I.pointLength=g,I.spotLength=x,I.rectAreaLength=S,I.hemiLength=y,I.numSunShadows=m,I.numDirectionalShadows=b,I.numPointShadows=E,I.numSpotShadows=_,I.numSpotMaps=M,I.numLightProbes=R,n.version=iv++)}function l(c,h){let u=0,f=0,d=0,m=0,v=0,p=0,g=h.matrixWorldInverse;for(let x=0,S=c.length;x<S;x++){let y=c[x];if(y.isSunLight){let b=n.sun[u];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(g),u++}else if(y.isDirectionalLight){let b=n.directional[f];b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),f++}else if(y.isSpotLight){let b=n.spot[m];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),m++}else if(y.isRectAreaLight){let b=n.rectArea[v];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),v++}else if(y.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let b=n.hemi[p];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:n}}function Pf(i){let e=new rv(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function ov(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Pf(i),e.set(s,[a])):r>=o.length?(a=new Pf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var av=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lv=`uniform sampler2D shadow_pass;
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
}`,cv=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],hv=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],If=new Et,Yo=new F,eu=new F;function uv(i,e,t){let n=new _s,s=new ge,r=new ge,o=new Ft,a=new Rr,l=new fl,c={},h=t.maxTextureSize,u={[Fn]:Wt,[Wt]:Fn,[Lt]:Lt},f=new un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:av,fragmentShader:lv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Bt;m.setAttribute("position",new Ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new at(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=No;let g=this.type;this.render=function(E,_,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===Md&&(nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=No);let A=i.getRenderTarget(),R=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Ys),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let k=g!==this.type;k&&_.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(V=>V.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,V=E.length;P<V;P++){let Y=E[P],B=Y.shadow;if(B===void 0){nt("WebGLShadowMap:",Y,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let Q=B.getFrameExtents();s.multiply(Q),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,B.mapSize.y=r.y));let N=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=N,B.map===null||k===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Pr){if(Y.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new on(s.x,s.y,{format:bs,type:ni,minFilter:yn,magFilter:yn,generateMipmaps:!1}),B.map.texture.name=Y.name+".shadowMap",B.map.depthTexture=new jn(s.x,s.y,hi),B.map.depthTexture.name=Y.name+".shadowMapDepth",B.map.depthTexture.format=vi,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=vn,B.map.depthTexture.magFilter=vn}else Y.isPointLight?(B.map=new Zo(s.x),B.map.depthTexture=new fo(s.x,Hn)):(B.map=new on(s.x,s.y),B.map.depthTexture=new jn(s.x,s.y,Hn)),B.map.depthTexture.name=Y.name+".shadowMap",B.map.depthTexture.format=vi,this.type===No?(B.map.depthTexture.compareFunction=N?kh:qo,B.map.depthTexture.minFilter=yn,B.map.depthTexture.magFilter=yn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=vn,B.map.depthTexture.magFilter=vn);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let X=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();Y.isPointLight!==!0&&B.updateMatrices(Y,M);let W=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:M.layers;for(let ce=0;ce<X;ce++){let ve=B.getCamera(ce);if(Y.isPointLight){let J=B.camera,ye=B.matrix,pe=Y.distance||J.far;pe!==J.far&&(J.far=pe,J.updateProjectionMatrix()),Yo.setFromMatrixPosition(Y.matrixWorld),J.position.copy(Yo),eu.copy(J.position),eu.add(cv[ce]),J.up.copy(hv[ce]),J.lookAt(eu),J.updateMatrixWorld(),ye.makeTranslation(-Yo.x,-Yo.y,-Yo.z),If.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),B._frustum.setFromProjectionMatrix(If,J.coordinateSystem,J.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,ce),i.clear();else{ce===0&&(i.setRenderTarget(B.map),i.clear());let J=B.getViewport(ce);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),O.viewport(o)}n=B.getFrustum(ce),y(_,M,ve,Y,W,this.type)}B.isPointLightShadow!==!0&&this.type===Pr&&x(B,M),B.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(A,R,I)};function x(E,_){let M=e.update(v);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new on(s.x,s.y,{format:bs,type:ni}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(_,null,M,f,v,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(_,null,M,d,v,null)}function S(E,_,M,A){let R=null,I=M.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)R=I;else if(R=M.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let O=R.uuid,k=_.uuid,P=c[O];P===void 0&&(P={},c[O]=P);let V=P[k];V===void 0&&(V=R.clone(),P[k]=V,_.addEventListener("dispose",b)),R=V}if(R.visible=_.visible,R.wireframe=_.wireframe,A===Pr?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:u[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=i.properties.get(R);O.light=M}return R}function y(E,_,M,A,R,I){if(E.visible===!1)return;if(E.layers.test(R)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&I===Pr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,E.matrixWorld);let P=e.update(E),V=E.material;if(Array.isArray(V)){let Y=P.groups;for(let B=0,Q=Y.length;B<Q;B++){let N=Y[B],X=V[N.materialIndex];if(X&&X.visible){let W=S(E,X,A,I);E.onBeforeShadow(i,E,_,M,P,W,N),i.renderBufferDirect(M,null,P,W,E,N),E.onAfterShadow(i,E,_,M,P,W,N)}}}else if(V.visible){let Y=S(E,V,A,I);E.onBeforeShadow(i,E,_,M,P,Y,null),i.renderBufferDirect(M,null,P,Y,E,null),E.onAfterShadow(i,E,_,M,P,Y,null)}}let k=E.children;for(let P=0,V=k.length;P<V;P++)y(k[P],_,M,A,R,I)}function b(E){E.target.removeEventListener("dispose",b);for(let M in c){let A=c[M],R=E.target.uuid;R in A&&(A[R].dispose(),delete A[R])}}}function dv(i,e){function t(){let U=!1,ne=new Ft,se=null,de=new Ft(0,0,0,0);return{setMask:function(ae){se!==ae&&!U&&(i.colorMask(ae,ae,ae,ae),se=ae)},setLocked:function(ae){U=ae},setClear:function(ae,Se,qe,ht,Le){Le===!0&&(ae*=ht,Se*=ht,qe*=ht),ne.set(ae,Se,qe,ht),de.equals(ne)===!1&&(i.clearColor(ae,Se,qe,ht),de.copy(ne))},reset:function(){U=!1,se=null,de.set(-1,0,0,0)}}}function n(){let U=!1,ne=!1,se=null,de=null,ae=null;return{setReversed:function(Se){if(ne!==Se){let qe=e.get("EXT_clip_control");Se?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT),ne=Se;let ht=ae;ae=null,this.setClear(ht)}},getReversed:function(){return ne},setTest:function(Se){Se?me(i.DEPTH_TEST):Ee(i.DEPTH_TEST)},setMask:function(Se){se!==Se&&!U&&(i.depthMask(Se),se=Se)},setFunc:function(Se){if(ne&&(Se=Qd[Se]),de!==Se){switch(Se){case Xa:i.depthFunc(i.NEVER);break;case Ya:i.depthFunc(i.ALWAYS);break;case $a:i.depthFunc(i.LESS);break;case xr:i.depthFunc(i.LEQUAL);break;case Za:i.depthFunc(i.EQUAL);break;case Ja:i.depthFunc(i.GEQUAL);break;case Ka:i.depthFunc(i.GREATER);break;case ja:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}de=Se}},setLocked:function(Se){U=Se},setClear:function(Se){ae!==Se&&(ae=Se,ne&&(Se=1-Se),i.clearDepth(Se))},reset:function(){U=!1,se=null,de=null,ae=null,ne=!1}}}function s(){let U=!1,ne=null,se=null,de=null,ae=null,Se=null,qe=null,ht=null,Le=null;return{setTest:function(Qe){U||(Qe?me(i.STENCIL_TEST):Ee(i.STENCIL_TEST))},setMask:function(Qe){ne!==Qe&&!U&&(i.stencilMask(Qe),ne=Qe)},setFunc:function(Qe,lt,He){(se!==Qe||de!==lt||ae!==He)&&(i.stencilFunc(Qe,lt,He),se=Qe,de=lt,ae=He)},setOp:function(Qe,lt,He){(Se!==Qe||qe!==lt||ht!==He)&&(i.stencilOp(Qe,lt,He),Se=Qe,qe=lt,ht=He)},setLocked:function(Qe){U=Qe},setClear:function(Qe){Le!==Qe&&(i.clearStencil(Qe),Le=Qe)},reset:function(){U=!1,ne=null,se=null,de=null,ae=null,Se=null,qe=null,ht=null,Le=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,m=[],v=null,p=!1,g=null,x=null,S=null,y=null,b=null,E=null,_=null,M=new ze(0,0,0),A=0,R=!1,I=null,O=null,k=null,P=null,V=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,Q=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(N)[1]),B=Q>=1):N.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),B=Q>=2);let X=null,W={},ce=i.getParameter(i.SCISSOR_BOX),ve=i.getParameter(i.VIEWPORT),J=new Ft().fromArray(ce),ye=new Ft().fromArray(ve);function pe(U,ne,se,de){let ae=new Uint8Array(4),Se=i.createTexture();i.bindTexture(U,Se),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qe=0;qe<se;qe++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(ne,0,i.RGBA,1,1,de,0,i.RGBA,i.UNSIGNED_BYTE,ae):i.texImage2D(ne+qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ae);return Se}let Be={};Be[i.TEXTURE_2D]=pe(i.TEXTURE_2D,i.TEXTURE_2D,1),Be[i.TEXTURE_CUBE_MAP]=pe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Be[i.TEXTURE_2D_ARRAY]=pe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Be[i.TEXTURE_3D]=pe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),me(i.DEPTH_TEST),o.setFunc(xr),ue(!1),fe(Sh),me(i.CULL_FACE),K(Ys);function me(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Ee(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function it(U,ne){return f[U]!==ne?(i.bindFramebuffer(U,ne),f[U]=ne,U===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ne),U===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ne),!0):!1}function Ne(U,ne){let se=m,de=!1;if(U){se=d.get(ne),se===void 0&&(se=[],d.set(ne,se));let ae=U.textures;if(se.length!==ae.length||se[0]!==i.COLOR_ATTACHMENT0){for(let Se=0,qe=ae.length;Se<qe;Se++)se[Se]=i.COLOR_ATTACHMENT0+Se;se.length=ae.length,de=!0}}else se[0]!==i.BACK&&(se[0]=i.BACK,de=!0);de&&i.drawBuffers(se)}function $e(U){return v!==U?(i.useProgram(U),v=U,!0):!1}let Ze={[ns]:i.FUNC_ADD,[Sd]:i.FUNC_SUBTRACT,[bd]:i.FUNC_REVERSE_SUBTRACT};Ze[Ed]=i.MIN,Ze[wd]=i.MAX;let L={[Td]:i.ZERO,[Ss]:i.ONE,[Ad]:i.SRC_COLOR,[Ah]:i.SRC_ALPHA,[Dd]:i.SRC_ALPHA_SATURATE,[Id]:i.DST_COLOR,[Cd]:i.DST_ALPHA,[Rd]:i.ONE_MINUS_SRC_COLOR,[Rh]:i.ONE_MINUS_SRC_ALPHA,[Ld]:i.ONE_MINUS_DST_COLOR,[Pd]:i.ONE_MINUS_DST_ALPHA,[Nd]:i.CONSTANT_COLOR,[Ud]:i.ONE_MINUS_CONSTANT_COLOR,[Fd]:i.CONSTANT_ALPHA,[Od]:i.ONE_MINUS_CONSTANT_ALPHA};function K(U,ne,se,de,ae,Se,qe,ht,Le,Qe){if(U===Ys){p===!0&&(Ee(i.BLEND),p=!1);return}if(p===!1&&(me(i.BLEND),p=!0),U!==Lr){if(U!==g||Qe!==R){if((x!==ns||b!==ns)&&(i.blendEquation(i.FUNC_ADD),x=ns,b=ns),Qe)switch(U){case Ir:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Eh:i.blendFunc(i.ONE,i.ONE);break;case wh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Th:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ct("WebGLState: Invalid blending: ",U);break}else switch(U){case Ir:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Eh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case wh:ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Th:ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ct("WebGLState: Invalid blending: ",U);break}S=null,y=null,E=null,_=null,M.set(0,0,0),A=0,g=U,R=Qe}return}ae=ae||ne,Se=Se||se,qe=qe||de,(ne!==x||ae!==b)&&(i.blendEquationSeparate(Ze[ne],Ze[ae]),x=ne,b=ae),(se!==S||de!==y||Se!==E||qe!==_)&&(i.blendFuncSeparate(L[se],L[de],L[Se],L[qe]),S=se,y=de,E=Se,_=qe),(ht.equals(M)===!1||Le!==A)&&(i.blendColor(ht.r,ht.g,ht.b,Le),M.copy(ht),A=Le),g=U,R=!1}function ee(U,ne){U.side===Lt?Ee(i.CULL_FACE):me(i.CULL_FACE);let se=U.side===Wt;ne&&(se=!se),ue(se),U.blending===Ir&&U.transparent===!1?K(Ys):K(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let de=U.stencilWrite;a.setTest(de),de&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ce(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?me(i.SAMPLE_ALPHA_TO_COVERAGE):Ee(i.SAMPLE_ALPHA_TO_COVERAGE)}function ue(U){I!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),I=U)}function fe(U){U!==vd?(me(i.CULL_FACE),U!==O&&(U===Sh?i.cullFace(i.BACK):U===yd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ee(i.CULL_FACE),O=U}function Fe(U){U!==k&&(B&&i.lineWidth(U),k=U)}function Ce(U,ne,se){U?(me(i.POLYGON_OFFSET_FILL),(P!==ne||V!==se)&&(P=ne,V=se,o.getReversed()&&(ne=-ne,se=-se),i.polygonOffset(ne,se))):Ee(i.POLYGON_OFFSET_FILL)}function et(U){U?me(i.SCISSOR_TEST):Ee(i.SCISSOR_TEST)}function ke(U){U===void 0&&(U=i.TEXTURE0+Y-1),X!==U&&(i.activeTexture(U),X=U)}function je(U,ne,se){se===void 0&&(X===null?se=i.TEXTURE0+Y-1:se=X);let de=W[se];de===void 0&&(de={type:void 0,texture:void 0},W[se]=de),(de.type!==U||de.texture!==ne)&&(X!==se&&(i.activeTexture(se),X=se),i.bindTexture(U,ne||Be[U]),de.type=U,de.texture=ne)}function G(){let U=W[X];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function yt(){try{i.compressedTexImage2D(...arguments)}catch(U){ct("WebGLState:",U)}}function st(){try{i.compressedTexImage3D(...arguments)}catch(U){ct("WebGLState:",U)}}function pt(){try{i.texSubImage2D(...arguments)}catch(U){ct("WebGLState:",U)}}function Ie(){try{i.texSubImage3D(...arguments)}catch(U){ct("WebGLState:",U)}}function Mt(){try{i.compressedTexSubImage2D(...arguments)}catch(U){ct("WebGLState:",U)}}function Xe(){try{i.compressedTexSubImage3D(...arguments)}catch(U){ct("WebGLState:",U)}}function he(){try{i.texStorage2D(...arguments)}catch(U){ct("WebGLState:",U)}}function C(){try{i.texStorage3D(...arguments)}catch(U){ct("WebGLState:",U)}}function T(){try{i.texImage2D(...arguments)}catch(U){ct("WebGLState:",U)}}function z(){try{i.texImage3D(...arguments)}catch(U){ct("WebGLState:",U)}}function oe(U){return u[U]!==void 0?u[U]:i.getParameter(U)}function te(U,ne){u[U]!==ne&&(i.pixelStorei(U,ne),u[U]=ne)}function xe(U){J.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),J.copy(U))}function Te(U){ye.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),ye.copy(U))}function ie(U,ne){let se=c.get(ne);se===void 0&&(se=new WeakMap,c.set(ne,se));let de=se.get(U);de===void 0&&(de=i.getUniformBlockIndex(ne,U.name),i.uniformBlockBinding(ne,de,de),se.set(U,de))}function re(U,ne,se){let ae=c.get(ne).get(U);l[ae]!==se&&(i.bindBufferBase(i.UNIFORM_BUFFER,ae,se),l[ae]=se)}function Re(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},X=null,W={},f={},l={},d=new WeakMap,m=[],v=null,p=!1,g=null,x=null,S=null,y=null,b=null,E=null,_=null,M=new ze(0,0,0),A=0,R=!1,I=null,O=null,k=null,P=null,V=null,J.set(0,0,i.canvas.width,i.canvas.height),ye.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:me,disable:Ee,bindFramebuffer:it,drawBuffers:Ne,useProgram:$e,setBlending:K,setMaterial:ee,setFlipSided:ue,setCullFace:fe,setLineWidth:Fe,setPolygonOffset:Ce,setScissorTest:et,activeTexture:ke,bindTexture:je,unbindTexture:G,compressedTexImage2D:yt,compressedTexImage3D:st,texImage2D:T,texImage3D:z,pixelStorei:te,getParameter:oe,updateUBOMapping:ie,uniformBlockBinding:re,texStorage2D:he,texStorage3D:C,texSubImage2D:pt,texSubImage3D:Ie,compressedTexSubImage2D:Mt,compressedTexSubImage3D:Xe,scissor:xe,viewport:Te,reset:Re}}function fv(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ge,h=new WeakMap,u=new Set,f,d=new WeakMap,m=new Set,v=new FinalizationRegistry(C=>m.delete(C)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,T){return p?new OffscreenCanvas(C,T):vr("canvas")}function x(C,T,z){let oe=1,te=he(C);if((te.width>z||te.height>z)&&(oe=z/Math.max(te.width,te.height)),oe<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let xe=Math.floor(oe*te.width),Te=Math.floor(oe*te.height);f===void 0&&(f=g(xe,Te));let ie=T?g(xe,Te):f;return ie.width=xe,ie.height=Te,ie.getContext("2d").drawImage(C,0,0,xe,Te),nt("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+xe+"x"+Te+")."),ie}else return"data"in C&&nt("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),C;return C}function S(C){return C.generateMipmaps}function y(C){i.generateMipmap(C)}function b(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(C,T,z,oe,te,xe=!1){if(C!==null){if(i[C]!==void 0)return i[C];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Te;oe&&(Te=e.get("EXT_texture_norm16"),Te||nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=T;if(T===i.RED&&(z===i.FLOAT&&(ie=i.R32F),z===i.HALF_FLOAT&&(ie=i.R16F),z===i.UNSIGNED_BYTE&&(ie=i.R8),z===i.UNSIGNED_SHORT&&Te&&(ie=Te.R16_EXT),z===i.SHORT&&Te&&(ie=Te.R16_SNORM_EXT)),T===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(ie=i.R8UI),z===i.UNSIGNED_SHORT&&(ie=i.R16UI),z===i.UNSIGNED_INT&&(ie=i.R32UI),z===i.BYTE&&(ie=i.R8I),z===i.SHORT&&(ie=i.R16I),z===i.INT&&(ie=i.R32I)),T===i.RG&&(z===i.FLOAT&&(ie=i.RG32F),z===i.HALF_FLOAT&&(ie=i.RG16F),z===i.UNSIGNED_BYTE&&(ie=i.RG8),z===i.UNSIGNED_SHORT&&Te&&(ie=Te.RG16_EXT),z===i.SHORT&&Te&&(ie=Te.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(ie=i.RG8UI),z===i.UNSIGNED_SHORT&&(ie=i.RG16UI),z===i.UNSIGNED_INT&&(ie=i.RG32UI),z===i.BYTE&&(ie=i.RG8I),z===i.SHORT&&(ie=i.RG16I),z===i.INT&&(ie=i.RG32I)),T===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),z===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),z===i.UNSIGNED_INT&&(ie=i.RGB32UI),z===i.BYTE&&(ie=i.RGB8I),z===i.SHORT&&(ie=i.RGB16I),z===i.INT&&(ie=i.RGB32I)),T===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),z===i.UNSIGNED_INT&&(ie=i.RGBA32UI),z===i.BYTE&&(ie=i.RGBA8I),z===i.SHORT&&(ie=i.RGBA16I),z===i.INT&&(ie=i.RGBA32I)),T===i.RGB&&(z===i.UNSIGNED_SHORT&&Te&&(ie=Te.RGB16_EXT),z===i.SHORT&&Te&&(ie=Te.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(ie=i.R11F_G11F_B10F)),T===i.RGBA){let re=xe?ro:At.getTransfer(te);z===i.FLOAT&&(ie=i.RGBA32F),z===i.HALF_FLOAT&&(ie=i.RGBA16F),z===i.UNSIGNED_BYTE&&(ie=re===Ot?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&Te&&(ie=Te.RGBA16_EXT),z===i.SHORT&&Te&&(ie=Te.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function _(C,T){let z;return C?T===null||T===Hn||T===Zs?z=i.DEPTH24_STENCIL8:T===hi?z=i.DEPTH32F_STENCIL8:T===Nr&&(z=i.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Hn||T===Zs?z=i.DEPTH_COMPONENT24:T===hi?z=i.DEPTH_COMPONENT32F:T===Nr&&(z=i.DEPTH_COMPONENT16),z}function M(C,T){return S(C)===!0||C.isFramebufferTexture&&C.minFilter!==vn&&C.minFilter!==yn?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function A(C){let T=new WeakRef(C);n.get(C).__ref=T,m.add(T),v.register(C,T,T)}function R(C){let T=n.get(C).__ref;T!==void 0&&(m.delete(T),v.unregister(T))}function I(C){k(C.target)}function O(C){P(C.target)}function k(C){C.removeEventListener("dispose",I),R(C),Y(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function P(C){C.removeEventListener("dispose",O),R(C),Q(C)}function V(){for(let C of m){let T=C.deref();T!==void 0&&(T.isRenderTarget===!0?P(T):k(T))}m.clear(),u.clear()}function Y(C){let T=n.get(C);if(T.__webglInit===void 0)return;let z=C.source,oe=d.get(z);if(oe){let te=oe[T.__cacheKey];te.usedTimes--,te.usedTimes===0&&B(C),Object.keys(oe).length===0&&d.delete(z)}n.remove(C)}function B(C){let T=n.get(C);i.deleteTexture(T.__webglTexture);let z=C.source,oe=d.get(z);delete oe[T.__cacheKey],o.memory.textures--}function Q(C){let T=n.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();let z=C.depthTexture;if(z&&z.renderTarget===C&&k(z),C.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(T.__webglFramebuffer[te]))for(let xe=0;xe<T.__webglFramebuffer[te].length;xe++)i.deleteFramebuffer(T.__webglFramebuffer[te][xe]);else i.deleteFramebuffer(T.__webglFramebuffer[te]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[te])}else{if(Array.isArray(T.__webglFramebuffer))for(let te=0;te<T.__webglFramebuffer.length;te++)i.deleteFramebuffer(T.__webglFramebuffer[te]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let te=0;te<T.__webglColorRenderbuffer.length;te++)T.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[te]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let oe=C.textures;for(let te=0,xe=oe.length;te<xe;te++){let Te=n.get(oe[te]);Te.__webglTexture&&(i.deleteTexture(Te.__webglTexture),o.memory.textures--),n.remove(oe[te])}n.remove(C)}let N=0;function X(){N=0}function W(){return N}function ce(C){N=C}function ve(){let C=N;return C>=s.maxTextures&&nt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),N+=1,C}function J(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function ye(C,T){let z=n.get(C);if(C.isVideoTexture&&Mt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&z.__version!==C.version){let oe=C.image;if(oe===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{ee(z,C,T);return}}else C.isExternalTexture&&(z.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+T)}function pe(C,T){let z=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){ee(z,C,T);return}else C.isExternalTexture&&(z.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+T)}function Be(C,T){let z=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){ee(z,C,T);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+T)}function me(C,T){let z=n.get(C);if(C.version>0&&z.__version!==C.version){ue(z,C,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+T)}let Ee={[Dn]:i.REPEAT,[Ii]:i.CLAMP_TO_EDGE,[Qa]:i.MIRRORED_REPEAT},it={[vn]:i.NEAREST,[Hd]:i.NEAREST_MIPMAP_NEAREST,[Uo]:i.NEAREST_MIPMAP_LINEAR,[yn]:i.LINEAR,[Pl]:i.LINEAR_MIPMAP_NEAREST,[ti]:i.LINEAR_MIPMAP_LINEAR},Ne={[Wd]:i.NEVER,[Gh]:i.ALWAYS,[qd]:i.LESS,[qo]:i.LEQUAL,[Xd]:i.EQUAL,[kh]:i.GEQUAL,[Yd]:i.GREATER,[$d]:i.NOTEQUAL};function $e(C,T){if(T.type===hi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===yn||T.magFilter===Pl||T.magFilter===Uo||T.magFilter===ti||T.minFilter===yn||T.minFilter===Pl||T.minFilter===Uo||T.minFilter===ti)&&nt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Ee[T.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Ee[T.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Ee[T.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,it[T.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,it[T.minFilter]),T.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Ne[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===vn||T.minFilter!==Uo&&T.minFilter!==ti||T.type===hi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Ze(C,T){let z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",I),A(T));let oe=T.source,te=d.get(oe);te===void 0&&(te={},d.set(oe,te));let xe=J(T);if(xe!==C.__cacheKey){te[xe]===void 0&&(te[xe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),te[xe].usedTimes++;let Te=te[C.__cacheKey];Te!==void 0&&(te[C.__cacheKey].usedTimes--,Te.usedTimes===0&&B(T)),C.__cacheKey=xe,C.__webglTexture=te[xe].texture}return z}function L(C,T,z){return Math.floor(Math.floor(C/z)/T)}function K(C,T,z,oe){let xe=C.updateRanges;if(xe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,z,oe,T.data);else{xe.sort((U,ne)=>U.start-ne.start);let Te=0;for(let U=1;U<xe.length;U++){let ne=xe[Te],se=xe[U],de=ne.start+ne.count,ae=L(se.start,T.width,4),Se=L(ne.start,T.width,4);se.start<=de+1&&ae===Se&&L(se.start+se.count-1,T.width,4)===ae?ne.count=Math.max(ne.count,se.start+se.count-ne.start):(++Te,xe[Te]=se)}xe.length=Te+1;let ie=t.getParameter(i.UNPACK_ROW_LENGTH),re=t.getParameter(i.UNPACK_SKIP_PIXELS),Re=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let U=0,ne=xe.length;U<ne;U++){let se=xe[U],de=Math.floor(se.start/4),ae=Math.ceil(se.count/4),Se=de%T.width,qe=Math.floor(de/T.width),ht=ae,Le=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(i.UNPACK_SKIP_ROWS,qe),t.texSubImage2D(i.TEXTURE_2D,0,Se,qe,ht,Le,z,oe,T.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ie),t.pixelStorei(i.UNPACK_SKIP_PIXELS,re),t.pixelStorei(i.UNPACK_SKIP_ROWS,Re)}}function ee(C,T,z){let oe=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(oe=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(oe=i.TEXTURE_3D);let te=Ze(C,T),xe=T.source;t.bindTexture(oe,C.__webglTexture,i.TEXTURE0+z);let Te=n.get(xe);if(xe.version!==Te.__version||te===!0){if(t.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let Le=At.getPrimaries(At.workingColorSpace),Qe=T.colorSpace===Ei?null:At.getPrimaries(T.colorSpace),lt=T.colorSpace===Ei||Le===Qe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let re=x(T.image,!1,s.maxTextureSize);re=Xe(T,re);let Re=r.convert(T.format,T.colorSpace),U=r.convert(T.type),ne=E(T.internalFormat,Re,U,T.normalized,T.colorSpace,T.isVideoTexture);$e(oe,T);let se,de=T.mipmaps,ae=T.isVideoTexture!==!0,Se=Te.__version===void 0||te===!0,qe=xe.dataReady,ht=M(T,re);if(T.isDepthTexture)ne=_(T.format===is,T.type),Se&&(ae?t.texStorage2D(i.TEXTURE_2D,1,ne,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,ne,re.width,re.height,0,Re,U,null));else if(T.isDataTexture)if(de.length>0){ae&&Se&&t.texStorage2D(i.TEXTURE_2D,ht,ne,de[0].width,de[0].height);for(let Le=0,Qe=de.length;Le<Qe;Le++)se=de[Le],ae?qe&&t.texSubImage2D(i.TEXTURE_2D,Le,0,0,se.width,se.height,Re,U,se.data):t.texImage2D(i.TEXTURE_2D,Le,ne,se.width,se.height,0,Re,U,se.data);T.generateMipmaps=!1}else ae?(Se&&t.texStorage2D(i.TEXTURE_2D,ht,ne,re.width,re.height),qe&&K(T,re,Re,U)):t.texImage2D(i.TEXTURE_2D,0,ne,re.width,re.height,0,Re,U,re.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ae&&Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ht,ne,de[0].width,de[0].height,re.depth);for(let Le=0,Qe=de.length;Le<Qe;Le++)if(se=de[Le],T.format!==ii)if(Re!==null)if(ae){if(qe)if(T.layerUpdates.size>0){let lt=jh(se.width,se.height,T.format,T.type);for(let He of T.layerUpdates){let Tt=se.data.subarray(He*lt/se.data.BYTES_PER_ELEMENT,(He+1)*lt/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,He,se.width,se.height,1,Re,Tt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,0,se.width,se.height,re.depth,Re,se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Le,ne,se.width,se.height,re.depth,0,se.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?qe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,0,se.width,se.height,re.depth,Re,U,se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Le,ne,se.width,se.height,re.depth,0,Re,U,se.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ae&&Se&&t.texStorage2D(i.TEXTURE_2D,ht,ne,de[0].width,de[0].height);for(let Le=0,Qe=de.length;Le<Qe;Le++)se=de[Le],T.format!==ii?Re!==null?ae?qe&&t.compressedTexSubImage2D(i.TEXTURE_2D,Le,0,0,se.width,se.height,Re,se.data):t.compressedTexImage2D(i.TEXTURE_2D,Le,ne,se.width,se.height,0,se.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?qe&&t.texSubImage2D(i.TEXTURE_2D,Le,0,0,se.width,se.height,Re,U,se.data):t.texImage2D(i.TEXTURE_2D,Le,ne,se.width,se.height,0,Re,U,se.data)}else if(T.isDataArrayTexture)if(ae){if(Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ht,ne,re.width,re.height,re.depth),qe)if(T.layerUpdates.size>0){let Le=jh(re.width,re.height,T.format,T.type);for(let Qe of T.layerUpdates){let lt=re.data.subarray(Qe*Le/re.data.BYTES_PER_ELEMENT,(Qe+1)*Le/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Qe,re.width,re.height,1,Re,U,lt)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,Re,U,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ne,re.width,re.height,re.depth,0,Re,U,re.data);else if(T.isData3DTexture)ae?(Se&&t.texStorage3D(i.TEXTURE_3D,ht,ne,re.width,re.height,re.depth),qe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,Re,U,re.data)):t.texImage3D(i.TEXTURE_3D,0,ne,re.width,re.height,re.depth,0,Re,U,re.data);else if(T.isFramebufferTexture){if(Se)if(ae)t.texStorage2D(i.TEXTURE_2D,ht,ne,re.width,re.height);else{let Le=re.width,Qe=re.height;for(let lt=0;lt<ht;lt++)t.texImage2D(i.TEXTURE_2D,lt,ne,Le,Qe,0,Re,U,null),Le>>=1,Qe>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let Le=i.canvas;if(Le.hasAttribute("layoutsubtree")||Le.setAttribute("layoutsubtree","true"),re.parentNode!==Le){Le.appendChild(re),u.add(T),Le.onpaint=Qe=>{let lt=Qe.changedElements;for(let He of u)lt.includes(He.image)&&(He.needsUpdate=!0)},Le.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,re);else{let lt=i.RGBA,He=i.RGBA,Tt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,lt,He,Tt,re)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(de.length>0){if(ae&&Se){let Le=he(de[0]);t.texStorage2D(i.TEXTURE_2D,ht,ne,Le.width,Le.height)}for(let Le=0,Qe=de.length;Le<Qe;Le++)se=de[Le],ae?qe&&t.texSubImage2D(i.TEXTURE_2D,Le,0,0,Re,U,se):t.texImage2D(i.TEXTURE_2D,Le,ne,Re,U,se);T.generateMipmaps=!1}else if(ae){if(Se){let Le=he(re);t.texStorage2D(i.TEXTURE_2D,ht,ne,Le.width,Le.height)}qe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Re,U,re)}else t.texImage2D(i.TEXTURE_2D,0,ne,Re,U,re);S(T)&&T.mipmapsAutoUpdate===!0&&y(oe),Te.__version=xe.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function ue(C,T,z){if(T.image.length!==6)return;let oe=Ze(C,T),te=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+z);let xe=n.get(te);if(te.version!==xe.__version||oe===!0){t.activeTexture(i.TEXTURE0+z);let Te=At.getPrimaries(At.workingColorSpace),ie=T.colorSpace===Ei?null:At.getPrimaries(T.colorSpace),re=T.colorSpace===Ei||Te===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let Re=T.isCompressedTexture||T.image[0].isCompressedTexture,U=T.image[0]&&T.image[0].isDataTexture,ne=[];for(let He=0;He<6;He++)!Re&&!U?ne[He]=x(T.image[He],!0,s.maxCubemapSize):ne[He]=U?T.image[He].image:T.image[He],ne[He]=Xe(T,ne[He]);let se=ne[0],de=r.convert(T.format,T.colorSpace),ae=r.convert(T.type),Se=E(T.internalFormat,de,ae,T.normalized,T.colorSpace),qe=T.isVideoTexture!==!0,ht=xe.__version===void 0||oe===!0,Le=te.dataReady,Qe=M(T,se);$e(i.TEXTURE_CUBE_MAP,T);let lt;if(T.isDepthTexture){if(Se=_(T.format===is,T.type),ht)if(qe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Se,se.width,se.height);else for(let He=0;He<6;He++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,Se,se.width,se.height,0,de,ae,null)}else if(Re){qe&&ht&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Qe,Se,se.width,se.height);for(let He=0;He<6;He++){lt=ne[He].mipmaps;for(let Tt=0;Tt<lt.length;Tt++){let kt=lt[Tt];T.format!==ii?de!==null?qe?Le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,Tt,0,0,kt.width,kt.height,de,kt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,Tt,Se,kt.width,kt.height,0,kt.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qe?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,Tt,0,0,kt.width,kt.height,de,ae,kt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,Tt,Se,kt.width,kt.height,0,de,ae,kt.data)}}}else{if(lt=T.mipmaps,qe&&ht){lt.length>0&&Qe++;let He=he(ne[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Qe,Se,He.width,He.height)}for(let He=0;He<6;He++)if(U){qe?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,0,0,ne[He].width,ne[He].height,de,ae,ne[He].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,Se,ne[He].width,ne[He].height,0,de,ae,ne[He].data);for(let Tt=0;Tt<lt.length;Tt++){let Yn=lt[Tt].image[He].image;qe?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,Tt+1,0,0,Yn.width,Yn.height,de,ae,Yn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,Tt+1,Se,Yn.width,Yn.height,0,de,ae,Yn.data)}}else{qe?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,0,0,de,ae,ne[He]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,Se,de,ae,ne[He]);for(let Tt=0;Tt<lt.length;Tt++){let kt=lt[Tt];qe?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,Tt+1,0,0,de,ae,kt.image[He]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,Tt+1,Se,de,ae,kt.image[He])}}}S(T)&&T.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),xe.__version=te.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function fe(C,T,z,oe,te,xe){let Te=r.convert(z.format,z.colorSpace),ie=r.convert(z.type),re=E(z.internalFormat,Te,ie,z.normalized,z.colorSpace),Re=n.get(T),U=n.get(z);if(U.__renderTarget=T,!Re.__hasExternalTextures){let ne=Math.max(1,T.width>>xe),se=Math.max(1,T.height>>xe);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,xe,re,ne,se,T.depth,0,Te,ie,null):t.texImage2D(te,xe,re,ne,se,0,Te,ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),Ie(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,te,U.__webglTexture,0,pt(T)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,oe,te,U.__webglTexture,xe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Fe(C,T,z){if(i.bindRenderbuffer(i.RENDERBUFFER,C),T.depthBuffer){let oe=T.depthTexture,te=oe&&oe.isDepthTexture?oe.type:null,xe=_(T.stencilBuffer,te),Te=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ie(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt(T),xe,T.width,T.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt(T),xe,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,xe,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,C)}else{let oe=T.textures;for(let te=0;te<oe.length;te++){let xe=oe[te],Te=r.convert(xe.format,xe.colorSpace),ie=r.convert(xe.type),re=E(xe.internalFormat,Te,ie,xe.normalized,xe.colorSpace);Ie(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt(T),re,T.width,T.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt(T),re,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,re,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ce(C,T,z){let oe=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=n.get(T.depthTexture);te.__renderTarget=T;let xe=oe?T.depthTexture.image[0]:T.depthTexture.image;(!te.__webglTexture||xe.width!==T.width||xe.height!==T.height)&&(xe.width=T.width,xe.height=T.height,T.depthTexture.needsUpdate=!0),oe?me(T.depthTexture,0):ye(T.depthTexture,0);let Te=te.__webglTexture,ie=pt(T),re=oe?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,Re=T.depthTexture.format===is?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===vi)Ie(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Re,re,Te,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,Re,re,Te,0);else if(T.depthTexture.format===is)Ie(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Re,re,Te,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,Re,re,Te,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function et(C){let T=n.get(C),z=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let oe=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),oe){let te=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,oe.removeEventListener("dispose",te)};oe.addEventListener("dispose",te),T.__depthDisposeCallback=te}T.__boundDepthTexture=oe}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(z)for(let oe=0;oe<6;oe++)Ce(T.__webglFramebuffer[oe],C,oe);else C.texture.mipmaps.length>0?Ce(T.__webglFramebuffer[0],C,0):Ce(T.__webglFramebuffer,C,0);else if(z){T.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[oe]),T.__webglDepthbuffer[oe]===void 0)T.__webglDepthbuffer[oe]=i.createRenderbuffer(),Fe(T.__webglDepthbuffer[oe],C,!1);else{let te=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=T.__webglDepthbuffer[oe];i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,xe)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Fe(T.__webglDepthbuffer,C,!1);else{let te=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,xe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ke(C,T,z){let oe=n.get(C);T!==void 0&&fe(oe.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&et(C)}function je(C){let T=C.texture,z=n.get(C),oe=n.get(T);C.addEventListener("dispose",O),A(C);let te=C.textures,xe=C.isWebGLCubeRenderTarget===!0,Te=te.length>1;if(Te||(oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture()),oe.__version=T.version,o.memory.textures++),xe){z.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(T.mipmaps.length>0){z.__webglFramebuffer[ie]=[];for(let re=0;re<T.mipmaps.length;re++)z.__webglFramebuffer[ie][re]=i.createFramebuffer()}else z.__webglFramebuffer[ie]=i.createFramebuffer()}else{if(T.mipmaps.length>0){z.__webglFramebuffer=[];for(let ie=0;ie<T.mipmaps.length;ie++)z.__webglFramebuffer[ie]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(Te)for(let ie=0,re=te.length;ie<re;ie++){let Re=n.get(te[ie]);Re.__webglTexture===void 0&&(Re.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&Ie(C)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ie=0;ie<te.length;ie++){let re=te[ie];z.__webglColorRenderbuffer[ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[ie]);let Re=r.convert(re.format,re.colorSpace),U=r.convert(re.type),ne=E(re.internalFormat,Re,U,re.normalized,re.colorSpace,C.isXRRenderTarget===!0),se=pt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,se,ne,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,z.__webglColorRenderbuffer[ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Fe(z.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xe){t.bindTexture(i.TEXTURE_CUBE_MAP,oe.__webglTexture),$e(i.TEXTURE_CUBE_MAP,T);for(let ie=0;ie<6;ie++)if(T.mipmaps.length>0)for(let re=0;re<T.mipmaps.length;re++)fe(z.__webglFramebuffer[ie][re],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,re);else fe(z.__webglFramebuffer[ie],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);S(T)?y(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Te){for(let ie=0,re=te.length;ie<re;ie++){let Re=te[ie],U=n.get(Re),ne=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ne=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,U.__webglTexture),$e(ne,Re),fe(z.__webglFramebuffer,C,Re,i.COLOR_ATTACHMENT0+ie,ne,0),S(Re)&&y(ne)}t.unbindTexture()}else{let ie=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ie=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,oe.__webglTexture),$e(ie,T),T.mipmaps.length>0)for(let re=0;re<T.mipmaps.length;re++)fe(z.__webglFramebuffer[re],C,T,i.COLOR_ATTACHMENT0,ie,re);else fe(z.__webglFramebuffer,C,T,i.COLOR_ATTACHMENT0,ie,0);S(T)?y(ie):T.mipmaps.length>0&&i.texParameteri(ie,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&et(C)}function G(C){let T=C.textures;for(let z=0,oe=T.length;z<oe;z++){let te=T[z];if(S(te)&&te.mipmapsAutoUpdate===!0){let xe=b(C),Te=n.get(te).__webglTexture;t.bindTexture(xe,Te),y(xe),t.unbindTexture()}}}let yt=[];function st(C){if(C.samples>0){if(Ie(C)===!1){let T=C.textures,z=C.width,oe=C.height,te=i.COLOR_BUFFER_BIT,xe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(C),ie=T.length>1;if(ie)for(let Re=0;Re<T.length;Re++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Re=0;Re<T.length;Re++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),ie){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[Re]);let U=n.get(T[Re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,U,0)}i.blitFramebuffer(0,0,z,oe,0,0,z,oe,te,i.NEAREST),l===!0&&(yt.length=0,yt.push(i.COLOR_ATTACHMENT0+Re),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&yt.push(xe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,yt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ie)for(let Re=0;Re<T.length;Re++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,Te.__webglColorRenderbuffer[Re]);let U=n.get(T[Re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,U,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let T=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function pt(C){return Math.min(s.maxSamples,C.samples)}function Ie(C){let T=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Mt(C){let T=o.render.frame;h.get(C)!==T&&(h.set(C,T),C.update())}function Xe(C,T){let z=C.colorSpace,oe=C.format,te=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||z!==so&&z!==Ei&&(At.getTransfer(z)===Ot?(oe!==ii||te!==Vn)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ct("WebGLTextures: Unsupported texture color space:",z)),T}function he(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=ve,this.resetTextureUnits=X,this.getTextureUnits=W,this.setTextureUnits=ce,this.setTexture2D=ye,this.setTexture2DArray=pe,this.setTexture3D=Be,this.setTextureCube=me,this.rebindTextures=ke,this.setupRenderTarget=je,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=Ie,this.dispose=V}function pv(i,e){function t(n,s=Ei){let r,o=At.getTransfer(s);if(n===Vn)return i.UNSIGNED_BYTE;if(n===Ll)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Dl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===zh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Fo)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Oh)return i.BYTE;if(n===Bh)return i.SHORT;if(n===Nr)return i.UNSIGNED_SHORT;if(n===Il)return i.INT;if(n===Hn)return i.UNSIGNED_INT;if(n===hi)return i.FLOAT;if(n===ni)return i.HALF_FLOAT;if(n===Hh)return i.ALPHA;if(n===Oo)return i.RGB;if(n===ii)return i.RGBA;if(n===vi)return i.DEPTH_COMPONENT;if(n===is)return i.DEPTH_STENCIL;if(n===Nl)return i.RED;if(n===Ul)return i.RED_INTEGER;if(n===bs)return i.RG;if(n===Fl)return i.RG_INTEGER;if(n===Ol)return i.RGBA_INTEGER;if(n===Bo||n===zo||n===Ho||n===ko)if(o===Ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Bo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Bo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ho)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ko)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Bl||n===zl||n===Hl||n===kl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Bl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Hl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===kl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Gl||n===Vl||n===Wl||n===ql||n===Xl||n===Go||n===Yl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Gl||n===Vl)return o===Ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Wl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ql)return r.COMPRESSED_R11_EAC;if(n===Xl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Go)return r.COMPRESSED_RG11_EAC;if(n===Yl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===$l||n===Zl||n===Jl||n===Kl||n===jl||n===Ql||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===$l)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Kl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===jl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ql)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ec)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tc)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nc)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ic)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sc)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rc)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===oc)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ac)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===lc||n===cc||n===hc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===lc)return o===Ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===cc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===hc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===uc||n===dc||n===Vo||n===fc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===uc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===dc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Vo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var mv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gv=`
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

}`,au=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new po(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new un({vertexShader:mv,fragmentShader:gv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new at(new Ct(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lu=class extends Di{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,v=typeof XRWebGLBinding<"u",p=new au,g={},x=t.getContextAttributes(),S=null,y=null,b=[],E=[],_=new ge,M=null,A=null,R=new cn;R.viewport=new Ft;let I=new cn;I.viewport=new Ft;let O=[R,I],k=new wl,P=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ye=b[J];return ye===void 0&&(ye=new br,b[J]=ye),ye.getTargetRaySpace()},this.getControllerGrip=function(J){let ye=b[J];return ye===void 0&&(ye=new br,b[J]=ye),ye.getGripSpace()},this.getHand=function(J){let ye=b[J];return ye===void 0&&(ye=new br,b[J]=ye),ye.getHandSpace()};function Y(J){let ye=E.indexOf(J.inputSource);if(ye===-1)return;let pe=b[ye];pe!==void 0&&(pe.update(J.inputSource,J.frame,c||o),pe.dispatchEvent({type:J.type,data:J.inputSource}))}function B(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",Q);for(let J=0;J<b.length;J++){let ye=E[J];ye!==null&&(E[J]=null,b[J].disconnect(ye))}P=null,V=null,p.reset();for(let J in g)delete g[J];if(e.setRenderTarget(S),d=null,f=null,u=null,s=null,y=null,ve.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(_.width,_.height,!1),A!==null){let J=A.camera;J.fov=A.fov,J.zoom=A.zoom,J.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",B),s.addEventListener("inputsourceschange",Q),x.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,Be=null,me=null;x.depth&&(me=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=x.stencil?is:vi,Be=x.stencil?Zs:Hn);let Ee={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ee),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new on(f.textureWidth,f.textureHeight,{format:ii,type:Vn,depthTexture:new jn(f.textureWidth,f.textureHeight,Be,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let pe={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,pe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new on(d.framebufferWidth,d.framebufferHeight,{format:ii,type:Vn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ve.setContext(s),ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Q(J){for(let ye=0;ye<J.removed.length;ye++){let pe=J.removed[ye],Be=E.indexOf(pe);Be>=0&&(E[Be]=null,b[Be].disconnect(pe))}for(let ye=0;ye<J.added.length;ye++){let pe=J.added[ye],Be=E.indexOf(pe);if(Be===-1){for(let Ee=0;Ee<b.length;Ee++)if(Ee>=E.length){E.push(pe),Be=Ee;break}else if(E[Ee]===null){E[Ee]=pe,Be=Ee;break}if(Be===-1)break}let me=b[Be];me&&me.connect(pe)}}function N(J,ye){ye===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ye.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ye=J.near,pe=J.far;p.texture!==null&&(p.depthNear>0&&(ye=p.depthNear),p.depthFar>0&&(pe=p.depthFar)),k.near=I.near=R.near=ye,k.far=I.far=R.far=pe,(P!==k.near||V!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),P=k.near,V=k.far),k.layers.mask=J.layers.mask|6,R.layers.mask=k.layers.mask&-5,I.layers.mask=k.layers.mask&-3;let Be=J.parent,me=k.cameras;N(k,Be);for(let Ee=0;Ee<me.length;Ee++)N(me[Ee],Be);k.projectionMatrix.copy(R.projectionMatrix),k.projectionMatrixInverse.copy(R.projectionMatrixInverse),A===null&&J.isPerspectiveCamera&&(A={camera:J,fov:J.fov,zoom:J.zoom}),X(J,k,Be)};function X(J,ye,pe){pe===null?J.matrix.copy(ye.matrixWorld):(J.matrix.copy(pe.matrixWorld),J.matrix.invert(),J.matrix.multiply(ye.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ye.projectionMatrix),J.projectionMatrixInverse.copy(ye.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Mr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(k)},this.getCameraTexture=function(J){return g[J]};let W=null;function ce(J,ye){if(h=ye.getViewerPose(c||o),m=ye,h!==null){let pe=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let Be=!1;pe.length!==k.cameras.length&&(k.cameras.length=0,Be=!0);for(let Ne=0;Ne<pe.length;Ne++){let $e=pe[Ne],Ze=null;if(d!==null)Ze=d.getViewport($e);else{let K=u.getViewSubImage(f,$e);Ze=K.viewport,Ne===0&&(e.setRenderTargetTextures(y,K.colorTexture,K.depthStencilTexture),e.setRenderTarget(y))}let L=O[Ne];L===void 0&&(L=new cn,L.layers.enable(Ne),L.viewport=new Ft,O[Ne]=L),L.matrix.fromArray($e.transform.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale),L.projectionMatrix.fromArray($e.projectionMatrix),L.projectionMatrixInverse.copy(L.projectionMatrix).invert(),L.viewport.set(Ze.x,Ze.y,Ze.width,Ze.height),Ne===0&&(k.matrix.copy(L.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Be===!0&&k.cameras.push(L)}let me=s.enabledFeatures;if(me&&me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let Ne=u.getDepthInformation(pe[0]);Ne&&Ne.isValid&&Ne.texture&&p.init(Ne,s.renderState)}if(me&&me.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let Ne=0;Ne<pe.length;Ne++){let $e=pe[Ne].camera;if($e){let Ze=g[$e];Ze||(Ze=new po,g[$e]=Ze);let L=u.getCameraImage($e);Ze.sourceTexture=L}}}}for(let pe=0;pe<b.length;pe++){let Be=E[pe],me=b[pe];Be!==null&&me!==void 0&&me.update(Be,ye,c||o)}W&&W(J,ye),ye.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ye}),m=null}let ve=new Lf;ve.setAnimationLoop(ce),this.setAnimationLoop=function(J){W=J},this.dispose=function(){}}},xv=new Et,Gf=new dt;Gf.set(-1,0,0,0,1,0,0,0,1);function _v(i,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Zh(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,x,S,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),f(p,g),g.isMeshPhysicalMaterial&&d(p,g,y)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),v(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,x,S):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Wt&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Wt&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let x=e.get(g),S=x.envMap,y=x.envMapRotation;S&&(p.envMap.value=S,p.envMapRotation.value.setFromMatrix4(xv.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Gf),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,x,S){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*x,p.scale.value=S*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,x){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Wt&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function v(p,g){let x=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function vv(i,e,t,n){let s={},r={};function o(x,S){let y=S.program;n.uniformBlockBinding(x,y,s[x.id])}function a(x,S){let y=s[x.id];y===void 0&&(m(x),y=l(x),s[x.id]=y,x.addEventListener("dispose",p));let b=S.program;n.updateUBOMapping(x,b);let E=e.render.frame;r[x.id]!==E&&(c(x),r[x.id]=E)}function l(x){let S=i.createBuffer(),y=x.__size,b=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,y,b),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(x){let S=s[x.id],y=x.uniforms,b=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let E=0,_=y.length;E<_;E++){let M=y[E];if(Array.isArray(M))for(let A=0,R=M.length;A<R;A++)h(M[A],E,A,b);else h(M,E,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,S,y,b){if(f(x,S,y,b)===!0){let E=x.__offset,_=x.value;if(Array.isArray(_)){let M=0;for(let A=0;A<_.length;A++){let R=_[A],I=v(R,!0);u(R,x.__data,M),M+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,x.__data)}}function u(x,S,y){typeof x=="number"||typeof x=="boolean"?S[y]=x:x.isMatrix3?(S[y]=x.elements[0],S[y+1]=x.elements[1],S[y+2]=x.elements[2],S[y+3]=0,S[y+4]=x.elements[3],S[y+5]=x.elements[4],S[y+6]=x.elements[5],S[y+7]=0,S[y+8]=x.elements[6],S[y+9]=x.elements[7],S[y+10]=x.elements[8],S[y+11]=0):ArrayBuffer.isView(x)?S.set(x.subarray(0,S.length-y),y):x.toArray(S,y)}function f(x,S,y,b){let E=x.value,_=S+"_"+y;if(Array.isArray(E)){b[_]===void 0&&(b[_]=[]);let M=b[_],A=!1;for(let R=0;R<E.length;R++)d(E[R],M,R)===!0&&(A=!0);return A}return d(E,b,_)}function d(x,S,y){if(S[y]===void 0)return typeof x=="number"||typeof x=="boolean"?S[y]=x:ArrayBuffer.isView(x)?S[y]=x.slice():S[y]=x.clone(),!0;{let b=S[y];if(typeof x=="number"||typeof x=="boolean"){if(b!==x)return S[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(b.equals(x)===!1)return b.copy(x),!0}}return!1}function m(x){let S=x.uniforms,y=0,b=16;for(let _=0,M=S.length;_<M;_++){let A=Array.isArray(S[_])?S[_]:[S[_]];for(let R=0,I=A.length;R<I;R++){let O=A[R],k=Array.isArray(O.value)?O.value:[O.value],P=Array.isArray(S[_])||Array.isArray(O.value),V=y;for(let B=0,Q=k.length;B<Q;B++){let N=k[B],X=v(N,P),W=y%b,ce=W%X.boundary,ve=W+ce;y+=ce,ve!==0&&b-ve<X.storage&&(y+=b-ve),B===0&&(V=y),y+=X.storage}let Y=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new Y((y-V)/Float32Array.BYTES_PER_ELEMENT),O.__offset=V}}let E=y%b;return E>0&&(y+=b-E),x.__size=y,x.__cache={},this}function v(x,S){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):nt("WebGLRenderer: Unsupported uniform value type.",x),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(x){let S=x.target;S.removeEventListener("dispose",p),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:g}}var yv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Bi=null;function Mv(){return Bi===null&&(Bi=new ks(yv,16,16,bs,ni),Bi.name="DFG_LUT",Bi.minFilter=yn,Bi.magFilter=yn,Bi.wrapS=Ii,Bi.wrapT=Ii,Bi.generateMipmaps=!1,Bi.needsUpdate=!0),Bi}var gc=class{constructor(e={}){let{canvas:t=Jd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Vn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let v=d,p=new Set([Ol,Fl,Ul]),g=new Set([Vn,Hn,Nr,Zs,Ll,Dl]),x=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,E=null,_=[],M=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,O=null,k=null,P=null,V=null;this._outputColorSpace=rn;let Y=0,B=0,Q=null,N=-1,X=null,W=new Ft,ce=new Ft,ve=null,J=new ze(0),ye=0,pe=t.width,Be=t.height,me=1,Ee=null,it=null,Ne=new Ft(0,0,pe,Be),$e=new Ft(0,0,pe,Be),Ze=!1,L=new _s,K=new rl,ee=!1,ue=!1,fe=new Et,Fe=new F,Ce=new Ft,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ke=!1;function je(){return Q===null?me:1}let G=n;function yt(w,D){return t.getContext(w,D)}let st,pt,Ie,Mt,Xe,he,C,T,z,oe,te,xe,Te,ie,re,Re,U,ne,se,de,ae,Se,qe;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Qe,!1),t.addEventListener("webglcontextrestored",lt,!1),t.addEventListener("webglcontextcreationerror",He,!1),G===null){let D="webgl2";if(G=yt(D,w),G===null)throw yt(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ht()}catch(w){throw t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",He,!1),ct("WebGLRenderer: "+w.message),w}function ht(){st=new Lx(G),st.init(),ae=new pv(G,st),pt=new Mx(G,st,e,ae),Ie=new dv(G,st),pt.reversedDepthBuffer&&f&&Ie.buffers.depth.setReversed(!0),k=G.createFramebuffer(),P=G.createFramebuffer(),V=G.createFramebuffer(),Mt=new Ux(G),Xe=new j_,he=new fv(G,st,Ie,Xe,pt,ae,Mt),C=new Ix(R),T=new O0(G),Se=new vx(G,T),z=new Dx(G,T,Mt,Se),oe=new Ox(G,z,T,Se,Mt),ne=new Fx(G,pt,he),re=new Sx(Xe),te=new K_(R,C,st,pt,Se,re),xe=new _v(R,Xe),Te=new ev,ie=new ov(st),U=new _x(R,C,Ie,oe,m,l),Re=new uv(R,oe,pt),qe=new vv(G,Mt,pt,Ie),se=new yx(G,st,Mt),de=new Nx(G,st,Mt),Mt.programs=te.programs,R.capabilities=pt,R.extensions=st,R.properties=Xe,R.renderLists=Te,R.shadowMap=Re,R.state=Ie,R.info=Mt}v!==Vn&&(A=new zx(v,t.width,t.height,a,s,r));let Le=new lu(R,G);this.xr=Le,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let w=st.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=st.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(w){w!==void 0&&(me=w,this.setSize(pe,Be,!1))},this.getSize=function(w){return w.set(pe,Be)},this.setSize=function(w,D,$=!0){if(Le.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}pe=w,Be=D,t.width=Math.floor(w*me),t.height=Math.floor(D*me),$===!0&&(t.style.width=w+"px",t.style.height=D+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,w,D)},this.getDrawingBufferSize=function(w){return w.set(pe*me,Be*me).floor()},this.setDrawingBufferSize=function(w,D,$){pe=w,Be=D,me=$,t.width=Math.floor(w*$),t.height=Math.floor(D*$),this.setViewport(0,0,w,D)},this.setEffects=function(w){if(v===Vn){ct("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let D=0;D<w.length;D++)if(w[D].isOutputPass===!0){nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(W)},this.getViewport=function(w){return w.copy(Ne)},this.setViewport=function(w,D,$,q){w.isVector4?Ne.set(w.x,w.y,w.z,w.w):Ne.set(w,D,$,q),Ie.viewport(W.copy(Ne).multiplyScalar(je()).round())},this.getScissor=function(w){return w.copy($e)},this.setScissor=function(w,D,$,q){w.isVector4?$e.set(w.x,w.y,w.z,w.w):$e.set(w,D,$,q),Ie.scissor(ce.copy($e).multiplyScalar(je()).round())},this.getScissorTest=function(){return Ze},this.setScissorTest=function(w){Ie.setScissorTest(Ze=w)},this.setOpaqueSort=function(w){Ee=w},this.setTransparentSort=function(w){it=w},this.getClearColor=function(w){return w.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(w=!0,D=!0,$=!0){let q=0;if(w){let Z=!1;if(Q!==null){let we=Q.texture.format;Z=p.has(we)}if(Z){let we=Q.texture.type,Oe=g.has(we),Me=U.getClearColor(),Ue=U.getClearAlpha(),Ge=Me.r,rt=Me.g,St=Me.b;Oe?(x[0]=Ge,x[1]=rt,x[2]=St,x[3]=Ue,G.clearBufferuiv(G.COLOR,0,x)):(S[0]=Ge,S[1]=rt,S[2]=St,S[3]=Ue,G.clearBufferiv(G.COLOR,0,S))}else q|=G.COLOR_BUFFER_BIT}D&&(q|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(q|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&G.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),O=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",He,!1),U.dispose(),Te.dispose(),ie.dispose(),he.dispose(),Xe.dispose(),C.dispose(),oe.dispose(),z.dispose(),Se.dispose(),qe.dispose(),te.dispose(),Le.dispose(),Le.removeEventListener("sessionstart",si),Le.removeEventListener("sessionend",Gr),Ci.stop()};function Qe(w){w.preventDefault(),Wh("WebGLRenderer: Context Lost."),I=!0}function lt(){Wh("WebGLRenderer: Context Restored."),I=!1;let w=Mt.autoReset,D=Re.enabled,$=Re.autoUpdate,q=Re.needsUpdate,Z=Re.type;ht(),Mt.autoReset=w,Re.enabled=D,Re.autoUpdate=$,Re.needsUpdate=q,Re.type=Z}function He(w){ct("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Tt(w){let D=w.target;D.removeEventListener("dispose",Tt),kt(D)}function kt(w){Yn(w),Xe.remove(w)}function Yn(w){let D=Xe.get(w).programs;D!==void 0&&(D.forEach(function($){te.releaseProgram($)}),w.isShaderMaterial&&te.releaseShaderCache(w))}this.renderBufferDirect=function(w,D,$,q,Z,we){D===null&&(D=et);let Oe=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Me=le(w,D,$,q,Z);Ie.setMaterial(q,Oe);let Ue=$.index,Ge=1;if(q.wireframe===!0){if(Ue=z.getWireframeAttribute($),Ue===void 0)return;Ge=2}let rt=$.drawRange,St=$.attributes.position,Ye=rt.start*Ge,bt=(rt.start+rt.count)*Ge;we!==null&&(Ye=Math.max(Ye,we.start*Ge),bt=Math.min(bt,(we.start+we.count)*Ge)),Ue!==null?(Ye=Math.max(Ye,0),bt=Math.min(bt,Ue.count)):St!=null&&(Ye=Math.max(Ye,0),bt=Math.min(bt,St.count));let an=bt-Ye;if(an<0||an===1/0)return;Se.setup(Z,q,Me,$,Ue);let Vt,Gt=se;if(Ue!==null&&(Vt=T.get(Ue),Gt=de,Gt.setIndex(Vt)),Z.isMesh)q.wireframe===!0?(Ie.setLineWidth(q.wireframeLinewidth*je()),Gt.setMode(G.LINES)):Gt.setMode(G.TRIANGLES);else if(Z.isLine){let Rn=q.linewidth;Rn===void 0&&(Rn=1),Ie.setLineWidth(Rn*je()),Z.isLineSegments?Gt.setMode(G.LINES):Z.isLineLoop?Gt.setMode(G.LINE_LOOP):Gt.setMode(G.LINE_STRIP)}else Z.isPoints?Gt.setMode(G.POINTS):Z.isSprite&&Gt.setMode(G.TRIANGLES);if(Z.isBatchedMesh)if(st.get("WEBGL_multi_draw"))Gt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Rn=Z._multiDrawStarts,Je=Z._multiDrawCounts,zn=Z._multiDrawCount,Ut=Ue?T.get(Ue).bytesPerElement:1,Ns=Xe.get(q).currentProgram.getUniforms();for(let Cn=0;Cn<zn;Cn++)Ns.setValue(G,"_gl_DrawID",Cn),Gt.render(Rn[Cn]/Ut,Je[Cn])}else if(Z.isInstancedMesh)Gt.renderInstances(Ye,an,Z.count);else if($.isInstancedBufferGeometry){let Rn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Je=Math.min($.instanceCount,Rn);Gt.renderInstances(Ye,an,Je)}else Gt.render(Ye,an)};function ma(w,D,$,q){O!==null&&w.isNodeMaterial&&O.setObject(q,w),ee===!0&&re.setState(w,$,!1),w.transparent===!0&&w.side===Lt&&w.forceSinglePass===!1?(w.side=Wt,w.needsUpdate=!0,Ds(w,D,q),w.side=Fn,w.needsUpdate=!0,Ds(w,D,q),w.side=Lt):Ds(w,D,q)}this.compile=function(w,D,$=null){$===null&&($=w),O!==null&&O.renderStart(w,D,$),E=ie.get($),E.init(D),M.push(E),$.traverseVisible(function(Z){Z.isLight&&Z.layers.test(D.layers)&&(E.pushLight(Z),Z.castShadow&&E.pushShadow(Z))}),w!==$&&w.traverseVisible(function(Z){Z.isLight&&Z.layers.test(D.layers)&&(E.pushLight(Z),Z.castShadow&&E.pushShadow(Z))}),E.setupLights(),O!==null&&O.updateLights(E.state.lightsArray),ue=this.localClippingEnabled,ee=re.init(this.clippingPlanes,ue),ee===!0&&re.setGlobalState(this.clippingPlanes,D),O!==null&&Re.render(E.state.shadowsArray,$,D);let q=new Set;return w.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let we=Z.material;if(we)if(Array.isArray(we))for(let Oe=0;Oe<we.length;Oe++){let Me=we[Oe];ma(Me,$,D,Z),q.add(Me)}else ma(we,$,D,Z),q.add(we)}),E=M.pop(),O!==null&&O.renderEnd(),q},this.compileAsync=function(w,D,$=null){let q=this.compile(w,D,$);return new Promise(Z=>{function we(){if(q.forEach(function(Oe){let Ue=Xe.get(Oe).currentProgram;(Ue===void 0||Ue.isReady())&&q.delete(Oe)}),q.size===0){Z(w);return}setTimeout(we,10)}st.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let Ls=null;function Hc(w){Ls&&Ls(w)}function si(){Ci.stop()}function Gr(){Ci.start()}let Ci=new Lf;Ci.setAnimationLoop(Hc),typeof self<"u"&&Ci.setContext(self),this.setAnimationLoop=function(w){Ls=w,Le.setAnimationLoop(w),w===null?Ci.stop():Ci.start()},Le.addEventListener("sessionstart",si),Le.addEventListener("sessionend",Gr),this.render=function(w,D){if(D!==void 0&&D.isCamera!==!0){ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;O!==null&&O.renderStart(w,D);let $=Le.enabled===!0&&Le.isPresenting===!0,q=A!==null&&(Q===null||$)&&A.begin(R,Q);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),Le.enabled===!0&&Le.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(Le.cameraAutoUpdate===!0&&Le.updateCamera(D),D=Le.getCamera()),w.isScene===!0&&w.onBeforeRender(R,w,D,Q),E=ie.get(w,M.length),E.init(D),E.state.textureUnits=he.getTextureUnits(),M.push(E),fe.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?K.setFromArrayCamera(D):L.setFromProjectionMatrix(fe,oi,D.reversedDepth),ue=this.localClippingEnabled,ee=re.init(this.clippingPlanes,ue),b=Te.get(w,_.length),b.init(),_.push(b),this.info.render.frame++,Le.enabled===!0&&Le.isPresenting===!0){let Oe=R.xr.getDepthSensingMesh();Oe!==null&&Vr(Oe,D,-1/0,R.sortObjects)}Vr(w,D,0,R.sortObjects),b.finish(),O!==null&&O.updateLights(E.state.lightsArray),R.sortObjects===!0&&b.sort(Ee,it),ke=Le.enabled===!1||Le.isPresenting===!1||Le.hasDepthSensing()===!1,ke&&U.addToRenderList(b,w),this.info.autoReset===!0&&this.info.reset(),ee===!0&&re.beginShadows();let Z=E.state.shadowsArray;if(Re.render(Z,w,D),ee===!0&&re.endShadows(),(q&&A.hasRenderPass())===!1){let Oe=b.opaque,Me=b.transmissive;if(E.setupLights(),D.isArrayCamera){let Ue=D.cameras;if(Me.length>0)for(let Ge=0,rt=Ue.length;Ge<rt;Ge++){let St=Ue[Ge];xa(Oe,Me,w,St)}ke&&U.render(w);for(let Ge=0,rt=Ue.length;Ge<rt;Ge++){let St=Ue[Ge];ga(b,w,St,St.viewport)}}else Me.length>0&&xa(Oe,Me,w,D),ke&&U.render(w),ga(b,w,D)}Q!==null&&B===0&&(he.updateMultisampleRenderTarget(Q),he.updateRenderTargetMipmap(Q)),q&&A.end(R),w.isScene===!0&&w.onAfterRender(R,w,D),Se.resetDefaultState(),N=-1,X=null,M.pop(),M.length>0?(E=M[M.length-1],he.setTextureUnits(E.state.textureUnits),ee===!0&&re.setGlobalState(R.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?b=_[_.length-1]:b=null,O!==null&&O.renderEnd()};function Vr(w,D,$,q){if(w.visible===!1)return;if(w.layers.test(D.layers)){if(w.isGroup)$=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(D);else if(w.isLight)E.pushLight(w),w.castShadow&&E.pushShadow(w);else if(w.isSprite){let Oe=D.isArrayCamera?K:L;if(!w.frustumCulled||w.intersectsFrustum(Oe)){q&&Ce.setFromMatrixPosition(w.matrixWorld).applyMatrix4(fe);let Me=oe.update(w),Ue=w.material;Ue.visible&&b.push(w,Me,Ue,$,Ce.z,null,D)}}else if(w.isMesh||w.isLine||w.isPoints){let Oe=D.isArrayCamera?K:L;if(!w.frustumCulled||w.intersectsFrustum(Oe)){let Me=oe.update(w),Ue=w.material;if(q&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ce.copy(w.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),Ce.copy(Me.boundingSphere.center)),Ce.applyMatrix4(w.matrixWorld).applyMatrix4(fe)),Array.isArray(Ue)){let Ge=Me.groups;for(let rt=0,St=Ge.length;rt<St;rt++){let Ye=Ge[rt],bt=Ue[Ye.materialIndex];bt&&bt.visible&&b.push(w,Me,bt,$,Ce.z,Ye,D)}}else Ue.visible&&b.push(w,Me,Ue,$,Ce.z,null,D)}}}let we=w.children;for(let Oe=0,Me=we.length;Oe<Me;Oe++)Vr(we[Oe],D,$,q)}function ga(w,D,$,q){let{opaque:Z,transmissive:we,transparent:Oe}=w;E.setupLightsView($),ee===!0&&re.setGlobalState(R.clippingPlanes,$),q&&Ie.viewport(W.copy(q)),Z.length>0&&Xi(Z,D,$),we.length>0&&Xi(we,D,$),Oe.length>0&&Xi(Oe,D,$),Ie.buffers.depth.setTest(!0),Ie.buffers.depth.setMask(!0),Ie.buffers.color.setMask(!0),Ie.setPolygonOffset(!1)}function xa(w,D,$,q){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[q.id]===void 0){let Ye=st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[q.id]=new on(1,1,{generateMipmaps:!0,type:Ye?ni:Vn,minFilter:ti,samples:Math.max(4,pt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:At.workingColorSpace})}let we=E.state.transmissionRenderTarget[q.id],Oe=q.viewport||W;we.setSize(Oe.z*R.transmissionResolutionScale,Oe.w*R.transmissionResolutionScale);let Me=R.getRenderTarget(),Ue=R.getActiveCubeFace(),Ge=R.getActiveMipmapLevel();R.setRenderTarget(we),R.getClearColor(J),ye=R.getClearAlpha(),ye<1&&R.setClearColor(16777215,.5),R.clear(),ke&&U.render($);let rt=R.toneMapping;R.toneMapping=ci;let St=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),E.setupLightsView(q),ee===!0&&re.setGlobalState(R.clippingPlanes,q),Xi(w,$,q),he.updateMultisampleRenderTarget(we),he.updateRenderTargetMipmap(we),st.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let bt=0,an=D.length;bt<an;bt++){let Vt=D[bt],{object:Gt,geometry:Rn,material:Je,group:zn}=Vt;if(Je.side===Lt&&Gt.layers.test(q.layers)){let Ut=Je.side;Je.side=Wt,Je.needsUpdate=!0,Wr(Gt,$,q,Rn,Je,zn),Je.side=Ut,Je.needsUpdate=!0,Ye=!0}}Ye===!0&&(he.updateMultisampleRenderTarget(we),he.updateRenderTargetMipmap(we))}R.setRenderTarget(Me,Ue,Ge),R.setClearColor(J,ye),St!==void 0&&(q.viewport=St),R.toneMapping=rt}function Xi(w,D,$){let q=D.isScene===!0?D.overrideMaterial:null;for(let Z=0,we=w.length;Z<we;Z++){let Oe=w[Z],{object:Me,geometry:Ue,group:Ge}=Oe,rt=Oe.material;rt.allowOverride===!0&&q!==null&&(rt=q),Me.layers.test($.layers)&&Wr(Me,D,$,Ue,rt,Ge)}}function Wr(w,D,$,q,Z,we){O!==null&&Z.isNodeMaterial&&O.setObject(w,Z),w.onBeforeRender(R,D,$,q,Z,we),w.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Z.onBeforeRender(R,D,$,q,w,we),Z.transparent===!0&&Z.side===Lt&&Z.forceSinglePass===!1?(Z.side=Wt,Z.needsUpdate=!0,R.renderBufferDirect($,D,q,Z,w,we),Z.side=Fn,Z.needsUpdate=!0,R.renderBufferDirect($,D,q,Z,w,we),Z.side=Lt):R.renderBufferDirect($,D,q,Z,w,we),w.onAfterRender(R,D,$,q,Z,we)}function qr(w){let D=0;for(let $ of w)$.texture!==null&&D++;return D}function Ds(w,D,$){D.isScene!==!0&&(D=et);let q=Xe.get(w),Z=E.state.lights,we=E.state.shadowsArray,Oe=Z.state.version,Me=te.getParameters(w,Z.state,we,D,$,E.state.lightProbeGridArray),Ue=te.getProgramCacheKey(Me),Ge=q.programs;q.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?D.environment:null,q.fog=D.fog;let rt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;q.envMap=C.get(w.envMap||q.environment,rt),q.envMapRotation=q.environment!==null&&w.envMap===null?D.environmentRotation:w.envMapRotation,Ge===void 0&&(w.addEventListener("dispose",Tt),Ge=new Map,q.programs=Ge,q.programVariants=new Map);let St=Ge.get(Ue);if(St!==void 0){if(q.currentProgram===St&&q.lightsStateVersion===Oe)return H(w,Me),St}else Me.uniforms=te.getUniforms(w),O!==null&&w.isNodeMaterial&&O.build(w,$,Me),w.onBeforeCompile(Me,R),St=te.acquireProgram(Me,Ue),Ge.set(Ue,St),q.uniforms=Me.uniforms;let Ye=q.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ye.clippingPlanes=re.uniform),H(w,Me),q.needsLights=Pe(w),q.lightsStateVersion=Oe,q.needsLights&&(Ye.ambientLightColor.value=Z.state.ambient,Ye.lightProbe.value=Z.state.probe,Ye.sunLights.value=Z.state.sun,Ye.sunLightShadows.value=Z.state.sunShadow,Ye.directionalLights.value=Z.state.directional,Ye.directionalLightShadows.value=Z.state.directionalShadow,Ye.spotLights.value=Z.state.spot,Ye.spotLightShadows.value=Z.state.spotShadow,Ye.rectAreaLights.value=Z.state.rectArea,Ye.ltc_1.value=Z.state.rectAreaLTC1,Ye.ltc_2.value=Z.state.rectAreaLTC2,Ye.pointLights.value=Z.state.point,Ye.pointLightShadows.value=Z.state.pointShadow,Ye.hemisphereLights.value=Z.state.hemi,Ye.sunShadowMatrix.value=Z.state.sunShadowMatrix,Ye.sunShadowCascade.value=Z.state.sunShadowCascade,Ye.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ye.spotLightMatrix.value=Z.state.spotLightMatrix,Ye.spotLightMap.value=Z.state.spotLightMap,Ye.pointShadowMatrix.value=Z.state.pointShadowMatrix),q.numLightProbeGrids=qr(E.state.lightProbeGridArray),q.currentProgram=St,q.uniformsList=null,St}function _a(w,D,$,q,Z){let we=Xe.get(w),Oe=we.currentProgram.id+","+q+","+Z,Me=we.programVariants.get(Oe);return Me===void 0?(Me=Ds(w,D,$),we.programVariants.set(Oe,Me)):(we.currentProgram=Me,we.uniformsList=null,we.outputColorSpace=q,we.toneMapping=Z),Me}function va(w){if(w.uniformsList===null){let D=w.currentProgram.getUniforms();w.uniformsList=Ur.seqWithValue(D.seq,w.uniforms)}return w.uniformsList}function H(w,D){let $=Xe.get(w);$.outputColorSpace=D.outputColorSpace,$.batching=D.batching,$.batchingColor=D.batchingColor,$.instancing=D.instancing,$.instancingColor=D.instancingColor,$.instancingMorph=D.instancingMorph,$.skinning=D.skinning,$.morphTargets=D.morphTargets,$.morphNormals=D.morphNormals,$.morphColors=D.morphColors,$.morphTargetsCount=D.morphTargetsCount,$.numClippingPlanes=D.numClippingPlanes,$.numIntersection=D.numClipIntersection,$.vertexAlphas=D.vertexAlphas,$.vertexTangents=D.vertexTangents,$.toneMapping=D.toneMapping}function le(w,D,$,q,Z){D.isScene!==!0&&(D=et),he.resetTextureUnits();let we=D.fog,Oe=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?D.environment:null,Me=Q===null?R.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:At.workingColorSpace,Ue=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Ge=C.get(q.envMap||Oe,Ue),rt=q.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,St=!!$.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ye=!!$.morphAttributes.position,bt=!!$.morphAttributes.normal,an=!!$.morphAttributes.color,Vt=ci;q.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Vt=R.toneMapping);let Gt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Rn=Gt!==void 0?Gt.length:0,Je=Xe.get(q),zn=E.state.lights;if(ee===!0&&(ue===!0||w!==X)){let jt=w===X&&q.id===N;re.setState(q,w,jt)}let Ut=!1,Ns=!1;q.version===Je.__version?Je.needsLights&&Je.lightsStateVersion!==zn.state.version||Z.isBatchedMesh&&Je.batching===!1||!Z.isBatchedMesh&&Je.batching===!0||Z.isBatchedMesh&&Je.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Je.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Je.instancing===!1||!Z.isInstancedMesh&&Je.instancing===!0||Z.isSkinnedMesh&&Je.skinning===!1||!Z.isSkinnedMesh&&Je.skinning===!0||Z.isInstancedMesh&&Je.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Je.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Je.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Je.instancingMorph===!1&&Z.morphTexture!==null||Je.envMap!==Ge||q.fog===!0&&Je.fog!==we||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==re.numPlanes||Je.numIntersection!==re.numIntersection)||Je.vertexAlphas!==rt||Je.vertexTangents!==St||Je.morphTargets!==Ye||Je.morphNormals!==bt||Je.morphColors!==an||Je.morphTargetsCount!==Rn||Je.numLightProbeGrids!==qr(E.state.lightProbeGridArray)?Ut=!0:(Je.outputColorSpace!==Me||Je.toneMapping!==Vt)&&(Ns=!0):(Ut=!0,Je.__version=q.version);let Cn=Je.currentProgram;(Ut===!0||Ns===!0)&&(Cn=Ns===!0?_a(q,D,Z,Me,Vt):Ds(q,D,Z),O&&q.isNodeMaterial&&O.onUpdateProgram(q,Cn,Je));let ya=!1,cs=!1,Us=!1,It=Cn.getUniforms(),wn=Je.uniforms;if(Ie.useProgram(Cn.program)&&(ya=!0,cs=!0,Us=!0),q.id!==N&&(N=q.id,cs=!0),ya||X!==w){Ie.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),It.setValue(G,"projectionMatrix",w.projectionMatrix),It.setValue(G,"viewMatrix",w.matrixWorldInverse);let xn=It.map.cameraPosition;xn!==void 0&&xn.setValue(G,Fe.setFromMatrixPosition(w.matrixWorld)),pt.logarithmicDepthBuffer&&It.setValue(G,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&It.setValue(G,"isOrthographic",w.isOrthographicCamera===!0),X!==w&&(X=w,cs=!0,Us=!0)}if(Je.needsLights&&(zn.state.sunShadowMap.length>0&&It.setValue(G,"sunShadowMap",zn.state.sunShadowMap,he),zn.state.directionalShadowMap.length>0&&It.setValue(G,"directionalShadowMap",zn.state.directionalShadowMap,he),zn.state.spotShadowMap.length>0&&It.setValue(G,"spotShadowMap",zn.state.spotShadowMap,he),zn.state.pointShadowMap.length>0&&It.setValue(G,"pointShadowMap",zn.state.pointShadowMap,he)),Z.isSkinnedMesh){It.setOptional(G,Z,"bindMatrix"),It.setOptional(G,Z,"bindMatrixInverse");let jt=Z.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),It.setValue(G,"boneTexture",jt.boneTexture,he))}Z.isBatchedMesh&&(It.setOptional(G,Z,"batchingTexture"),It.setValue(G,"batchingTexture",Z._matricesTexture,he),It.setOptional(G,Z,"batchingIdTexture"),It.setValue(G,"batchingIdTexture",Z._indirectTexture,he),It.setOptional(G,Z,"batchingColorTexture"),Z._colorsTexture!==null&&It.setValue(G,"batchingColorTexture",Z._colorsTexture,he));let mi=$.morphAttributes;if((mi.position!==void 0||mi.normal!==void 0||mi.color!==void 0)&&ne.update(Z,$,Cn),(cs||Je.receiveShadow!==Z.receiveShadow)&&(Je.receiveShadow=Z.receiveShadow,It.setValue(G,"receiveShadow",Z.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&D.environment!==null&&(wn.envMapIntensity.value=D.environmentIntensity),wn.dfgLUT!==void 0&&(wn.dfgLUT.value=Mv()),cs){if(It.setValue(G,"toneMappingExposure",R.toneMappingExposure),Je.needsLights&&_e(wn,Us),we&&q.fog===!0&&xe.refreshFogUniforms(wn,we),xe.refreshMaterialUniforms(wn,q,me,Be,E.state.transmissionRenderTarget[w.id]),Je.needsLights&&Je.numLightProbeGrids>0){let jt=y,xn=0;for(let Yi of E.state.lightProbeGridArray)Yi.texture!==null&&(jt.textures[xn]=Yi.texture,jt.min[xn]=Yi.boundingBox.min,jt.max[xn]=Yi.boundingBox.max,jt.resolution[xn]=Yi.resolution,xn++);for(let Yi in jt)jt[Yi].length=xn;wn.probesSH.value=jt.textures,wn.probesMin.value=jt.min,wn.probesMax.value=jt.max,wn.probesResolution.value=jt.resolution}Ur.upload(G,va(Je),wn,he)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ur.upload(G,va(Je),wn,he),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&It.setValue(G,"center",Z.center),It.setValue(G,"modelViewMatrix",Z.modelViewMatrix),It.setValue(G,"normalMatrix",Z.normalMatrix),It.setValue(G,"modelMatrix",Z.matrixWorld),q.uniformsGroups!==void 0){let jt=q.uniformsGroups;for(let xn=0,Yi=jt.length;xn<Yi;xn++){let Bu=jt[xn];qe.update(Bu,Cn),qe.bind(Bu,Cn)}}return Cn}function _e(w,D){w.ambientLightColor.needsUpdate=D,w.lightProbe.needsUpdate=D,w.sunLights.needsUpdate=D,w.sunLightShadows.needsUpdate=D,w.directionalLights.needsUpdate=D,w.directionalLightShadows.needsUpdate=D,w.pointLights.needsUpdate=D,w.pointLightShadows.needsUpdate=D,w.spotLights.needsUpdate=D,w.spotLightShadows.needsUpdate=D,w.rectAreaLights.needsUpdate=D,w.hemisphereLights.needsUpdate=D}function Pe(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(w,D,$){let q=Xe.get(w);q.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Xe.get(w.texture).__webglTexture=D,Xe.get(w.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:$,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,D){let $=Xe.get(w);$.__webglFramebuffer=D,$.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(w,D=0,$=0){Q=w,Y=D,B=$;let q=null,Z=!1,we=!1;if(w){let Me=Xe.get(w);if(Me.__useDefaultFramebuffer!==void 0){Ie.bindFramebuffer(G.FRAMEBUFFER,Me.__webglFramebuffer),W.copy(w.viewport),ce.copy(w.scissor),ve=w.scissorTest,Ie.viewport(W),Ie.scissor(ce),Ie.setScissorTest(ve),N=-1;return}else if(Me.__webglFramebuffer===void 0)he.setupRenderTarget(w);else if(Me.__hasExternalTextures)he.rebindTextures(w,Xe.get(w.texture).__webglTexture,Xe.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let rt=w.depthTexture;if(Me.__boundDepthTexture!==rt){if(rt!==null&&Xe.has(rt)&&(w.width!==rt.image.width||w.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");he.setupDepthRenderbuffer(w)}}let Ue=w.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(we=!0);let Ge=Xe.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ge[D])?q=Ge[D][$]:q=Ge[D],Z=!0):w.samples>0&&he.useMultisampledRTT(w)===!1?q=Xe.get(w).__webglMultisampledFramebuffer:Array.isArray(Ge)?q=Ge[$]:q=Ge,W.copy(w.viewport),ce.copy(w.scissor),ve=w.scissorTest}else W.copy(Ne).multiplyScalar(me).floor(),ce.copy($e).multiplyScalar(me).floor(),ve=Ze;if($!==0&&(q=k),Ie.bindFramebuffer(G.FRAMEBUFFER,q)&&Ie.drawBuffers(w,q),Ie.viewport(W),Ie.scissor(ce),Ie.setScissorTest(ve),Z){let Me=Xe.get(w.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+D,Me.__webglTexture,$)}else if(we){let Me=D;for(let Ue=0;Ue<w.textures.length;Ue++){let Ge=Xe.get(w.textures[Ue]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Ue,Ge.__webglTexture,$,Me)}}else if(w!==null&&$!==0){let Me=Xe.get(w.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Me.__webglTexture,$)}N=-1};function De(w){let D=Xe.get(w);return(D.__readFormat!==w.format||D.__readType!==w.type)&&(D.__readFormat=w.format,D.__readType=w.type,D.__formatReadable=pt.textureFormatReadable(w.format),D.__typeReadable=pt.textureTypeReadable(w.type)),D}this.readRenderTargetPixels=function(w,D,$,q,Z,we,Oe,Me=0){if(!(w&&w.isWebGLRenderTarget)){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=Xe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ue=Ue[Oe],Array.isArray(Ue)&&(Ue=Ue[0])),Ue){Ie.bindFramebuffer(G.FRAMEBUFFER,Ue);try{let Ge=w.textures[Me],rt=Ge.format,St=Ge.type;w.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Me);let Ye=De(Ge);if(Ye.__formatReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ye.__typeReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=w.width-q&&$>=0&&$<=w.height-Z&&G.readPixels(D,$,q,Z,ae.convert(rt),ae.convert(St),we)}finally{let Ge=Q!==null?Xe.get(Q).__webglFramebuffer:null;Ie.bindFramebuffer(G.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(w,D,$,q,Z,we,Oe,Me=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=Xe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ue=Ue[Oe],Array.isArray(Ue)&&(Ue=Ue[0])),Ue)if(D>=0&&D<=w.width-q&&$>=0&&$<=w.height-Z){Ie.bindFramebuffer(G.FRAMEBUFFER,Ue);let Ge=w.textures[Me],rt=Ge.format,St=Ge.type;w.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Me);let Ye=De(Ge);if(Ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let bt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,bt),G.bufferData(G.PIXEL_PACK_BUFFER,we.byteLength,G.STREAM_READ),G.readPixels(D,$,q,Z,ae.convert(rt),ae.convert(St),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let an=Q!==null?Xe.get(Q).__webglFramebuffer:null;Ie.bindFramebuffer(G.FRAMEBUFFER,an);let Vt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await jd(G,Vt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,bt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,we),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(bt),G.deleteSync(Vt),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,D=null,$=0){let q=Math.pow(2,-$),Z=Math.floor(w.image.width*q),we=Math.floor(w.image.height*q),Oe=D!==null?D.x:0,Me=D!==null?D.y:0;he.setTexture2D(w,0),G.copyTexSubImage2D(G.TEXTURE_2D,$,0,0,Oe,Me,Z,we),Ie.unbindTexture()},this.copyTextureToTexture=function(w,D,$=null,q=null,Z=0,we=0){let Oe,Me,Ue,Ge,rt,St,Ye,bt,an,Vt=w.isCompressedTexture?w.mipmaps[we]:w.image;if($!==null)Oe=$.max.x-$.min.x,Me=$.max.y-$.min.y,Ue=$.isBox3?$.max.z-$.min.z:1,Ge=$.min.x,rt=$.min.y,St=$.isBox3?$.min.z:0;else{let It=Math.pow(2,-Z);Oe=Math.floor(Vt.width*It),Me=Math.floor(Vt.height*It),w.isDataArrayTexture?Ue=Vt.depth:w.isData3DTexture?Ue=Math.floor(Vt.depth*It):Ue=1,Ge=0,rt=0,St=0}q!==null?(Ye=q.x,bt=q.y,an=q.z):(Ye=0,bt=0,an=0);let Gt=ae.convert(D.format),Rn=ae.convert(D.type),Je;D.isData3DTexture?(he.setTexture3D(D,0),Je=G.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(he.setTexture2DArray(D,0),Je=G.TEXTURE_2D_ARRAY):(he.setTexture2D(D,0),Je=G.TEXTURE_2D),Ie.activeTexture(G.TEXTURE0),Ie.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,D.flipY),Ie.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),Ie.pixelStorei(G.UNPACK_ALIGNMENT,D.unpackAlignment);let zn=Ie.getParameter(G.UNPACK_ROW_LENGTH),Ut=Ie.getParameter(G.UNPACK_IMAGE_HEIGHT),Ns=Ie.getParameter(G.UNPACK_SKIP_PIXELS),Cn=Ie.getParameter(G.UNPACK_SKIP_ROWS),ya=Ie.getParameter(G.UNPACK_SKIP_IMAGES);Ie.pixelStorei(G.UNPACK_ROW_LENGTH,Vt.width),Ie.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Vt.height),Ie.pixelStorei(G.UNPACK_SKIP_PIXELS,Ge),Ie.pixelStorei(G.UNPACK_SKIP_ROWS,rt),Ie.pixelStorei(G.UNPACK_SKIP_IMAGES,St);let cs=w.isDataArrayTexture||w.isData3DTexture,Us=D.isDataArrayTexture||D.isData3DTexture;if(w.isDepthTexture){let It=Xe.get(w),wn=Xe.get(D),mi=Xe.get(It.__renderTarget),jt=Xe.get(wn.__renderTarget);Ie.bindFramebuffer(G.READ_FRAMEBUFFER,mi.__webglFramebuffer),Ie.bindFramebuffer(G.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let xn=0;xn<Ue;xn++)cs&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Xe.get(w).__webglTexture,Z,St+xn),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Xe.get(D).__webglTexture,we,an+xn)),G.blitFramebuffer(Ge,rt,Ge+Oe,rt+Me,Ye,bt,Ye+Oe,bt+Me,G.DEPTH_BUFFER_BIT,G.NEAREST);Ie.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(Z!==0||w.isRenderTargetTexture||Xe.has(w)){let It=Xe.get(w),wn=Xe.get(D);Ie.bindFramebuffer(G.READ_FRAMEBUFFER,P),Ie.bindFramebuffer(G.DRAW_FRAMEBUFFER,V);for(let mi=0;mi<Ue;mi++)cs?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,It.__webglTexture,Z,St+mi):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,It.__webglTexture,Z),Us?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,wn.__webglTexture,we,an+mi):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,wn.__webglTexture,we),Z!==0?G.blitFramebuffer(Ge,rt,Ge+Oe,rt+Me,Ye,bt,Ye+Oe,bt+Me,G.COLOR_BUFFER_BIT,G.NEAREST):Us?G.copyTexSubImage3D(Je,we,Ye,bt,an+mi,Ge,rt,Oe,Me):G.copyTexSubImage2D(Je,we,Ye,bt,Ge,rt,Oe,Me);Ie.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Us?w.isDataTexture||w.isData3DTexture?G.texSubImage3D(Je,we,Ye,bt,an,Oe,Me,Ue,Gt,Rn,Vt.data):D.isCompressedArrayTexture?G.compressedTexSubImage3D(Je,we,Ye,bt,an,Oe,Me,Ue,Gt,Vt.data):G.texSubImage3D(Je,we,Ye,bt,an,Oe,Me,Ue,Gt,Rn,Vt):w.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,we,Ye,bt,Oe,Me,Gt,Rn,Vt.data):w.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,we,Ye,bt,Vt.width,Vt.height,Gt,Vt.data):G.texSubImage2D(G.TEXTURE_2D,we,Ye,bt,Oe,Me,Gt,Rn,Vt);Ie.pixelStorei(G.UNPACK_ROW_LENGTH,zn),Ie.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ut),Ie.pixelStorei(G.UNPACK_SKIP_PIXELS,Ns),Ie.pixelStorei(G.UNPACK_SKIP_ROWS,Cn),Ie.pixelStorei(G.UNPACK_SKIP_IMAGES,ya),we===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&G.generateMipmap(Je),Ie.unbindTexture()},this.initRenderTarget=function(w){Xe.get(w).__webglFramebuffer===void 0&&he.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?he.setTextureCube(w,0):w.isData3DTexture?he.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?he.setTexture2DArray(w,0):he.setTexture2D(w,0),Ie.unbindTexture()},this.resetState=function(){Y=0,B=0,Q=null,Ie.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}};var Vf="1.3.30";function Xf(i,e,t){return Math.max(i,Math.min(e,t))}function Sv(i,e,t){return(1-t)*i+t*e}function bv(i,e,t,n){return Sv(i,e,1-Math.exp(-t*n))}function Ev(i,e){return(i%e+e)%e}var wv=.05,Tv=class{isRunning=!1;value=0;from=0;to=0;currentTime=0;lerp;duration;easing;onUpdate;advance(i){if(!this.isRunning)return;let e=!1;if(this.duration&&this.easing){this.currentTime+=i;let t=Xf(0,this.currentTime/this.duration,1);e=t>=1;let n=e?1:this.easing(t);this.value=this.from+(this.to-this.from)*n}else this.lerp?(this.value=bv(this.value,this.to,this.lerp*60,i),Math.abs(this.to-this.value)<wv&&(this.value=this.to,e=!0)):(this.value=this.to,e=!0);e&&this.stop(),this.onUpdate?.(this.value,e)}stop(){this.isRunning=!1}fromTo(i,e,{lerp:t,duration:n,easing:s,onStart:r,onUpdate:o}){this.from=this.value=i,this.to=e,this.lerp=t,this.duration=n,this.easing=s,this.currentTime=0,this.isRunning=!0,r?.(),this.onUpdate=o}};function Av(i,e){let t;return function(...n){clearTimeout(t),t=setTimeout(()=>{t=void 0,i.apply(this,n)},e)}}var Rv=class{wrapper;content;width=0;height=0;scrollHeight=0;scrollWidth=0;debouncedResize;wrapperResizeObserver;contentResizeObserver;constructor(i,e,{autoResize:t=!0,debounce:n=250}={}){this.wrapper=i,this.content=e,t&&(this.debouncedResize=Av(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}resize=()=>{this.onWrapperResize(),this.onContentResize()};onWrapperResize=()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)};onContentResize=()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)};get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},Yf=class{events={};emit(i,...e){let t=this.events[i]||[];for(let n=0,s=t.length;n<s;n++)t[n]?.(...e)}on(i,e){return this.events[i]?this.events[i].push(e):this.events[i]=[e],()=>{this.events[i]=this.events[i]?.filter(t=>e!==t)}}off(i,e){this.events[i]=this.events[i]?.filter(t=>e!==t)}destroy(){this.events={}}},Cv=100/6,ws={passive:!1};function Wf(i,e){return i===1?Cv:i===2?e:1}var Pv=class{element;options;touchStart={x:0,y:0};lastDelta={x:0,y:0};window={width:0,height:0};emitter=new Yf;constructor(i,e={wheelMultiplier:1,touchMultiplier:1}){this.element=i,this.options=e,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,ws),this.element.addEventListener("touchstart",this.onTouchStart,ws),this.element.addEventListener("touchmove",this.onTouchMove,ws),this.element.addEventListener("touchend",this.onTouchEnd,ws)}on(i,e){return this.emitter.on(i,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,ws),this.element.removeEventListener("touchstart",this.onTouchStart,ws),this.element.removeEventListener("touchmove",this.onTouchMove,ws),this.element.removeEventListener("touchend",this.onTouchEnd,ws)}onTouchStart=i=>{let{clientX:e,clientY:t}=i.targetTouches?i.targetTouches[0]:i;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:i})};onTouchMove=i=>{let{clientX:e,clientY:t}=i.targetTouches?i.targetTouches[0]:i,n=-(e-this.touchStart.x)*this.options.touchMultiplier,s=-(t-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:n,y:s},this.emitter.emit("scroll",{deltaX:n,deltaY:s,event:i})};onTouchEnd=i=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:i})};onWheel=i=>{let{deltaX:e,deltaY:t,deltaMode:n}=i,s=Wf(n,this.window.width),r=Wf(n,this.window.height);e*=s,t*=r,e*=this.options.wheelMultiplier,t*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:e,deltaY:t,event:i})};onWindowResize=()=>{this.window={width:window.innerWidth,height:window.innerHeight}}},qf=i=>Math.min(1,1.001-2**(-10*i)),Ko=new WeakMap,$f=class Zf{_isScrolling=!1;_isStopped=!1;_isLocked=!1;_isManuallyLocked=!1;_preventNextNativeScrollEvent=!1;_resetVelocityTimeout=null;_rafId=null;_isDraggingSelection=!1;nestedInstances=new Set;_nestedSweepFrame=0;_adopter=null;reducedMotionMediaQuery=window.matchMedia("(prefers-reduced-motion: reduce)");isTouching;isIos;time=0;userData={};lastVelocity=0;velocity=0;direction=0;options;targetScroll;animatedScroll;animate=new Tv;emitter=new Yf;dimensions;virtualScroll;static get(e){return Ko.get(e)}constructor({wrapper:e=window,content:t=document.documentElement,eventsTarget:n=e,smoothWheel:s=!0,syncTouch:r=!1,syncTouchLerp:o=.075,touchInertiaExponent:a=1.7,duration:l,easing:c,lerp:h=.1,infinite:u=!1,orientation:f="vertical",gestureOrientation:d=f==="horizontal"?"both":"vertical",touchMultiplier:m=1,wheelMultiplier:v=1,autoResize:p=!0,prevent:g,virtualScroll:x,overscroll:S=!0,autoRaf:y=!1,anchors:b=!1,autoToggle:E=!1,allowNestedScroll:_=!1,__experimental__naiveDimensions:M=!1,naiveDimensions:A=M,stopInertiaOnNavigate:R=!1,respectReducedMotion:I=!0}={}){window.lenisVersion=Vf,window.lenis||(window.lenis={}),window.lenis.version=Vf,f==="horizontal"&&(window.lenis.horizontal=!0),r===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!e||e===document.documentElement)&&(e=window),typeof l=="number"&&typeof c!="function"?c=qf:typeof c=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:e,content:t,eventsTarget:n,smoothWheel:s,syncTouch:r,syncTouchLerp:o,touchInertiaExponent:a,duration:l,easing:c,lerp:h,infinite:u,gestureOrientation:d,orientation:f,touchMultiplier:m,wheelMultiplier:v,autoResize:p,prevent:g,virtualScroll:x,overscroll:S,autoRaf:y,anchors:b,autoToggle:E,allowNestedScroll:_,naiveDimensions:A,stopInertiaOnNavigate:R,respectReducedMotion:I},this.dimensions=new Rv(e,t,{autoResize:p}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new Pv(n,{touchMultiplier:m,wheelMultiplier:v}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),Ko.set(this.rootElement,this)}destroy(){for(let e of this.nestedInstances)e.destroy();this.nestedInstances.clear(),Ko.get(this.rootElement)===this&&Ko.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,t){return this.emitter.on(e,t)}off(e,t){return this.emitter.off(e,t)}onScrollEnd=e=>{e instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&e.stopPropagation()};dispatchScrollendEvent=()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))};get overflow(){let e=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[e]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}onTransitionEnd=e=>{e.propertyName?.includes("overflow")&&e.target===this.rootElement&&this.checkOverflow()};setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:"instant"}):this.options.wrapper.scrollTo({top:e,behavior:"instant"})}onClick=e=>{let t=e.composedPath().filter(s=>s instanceof HTMLAnchorElement&&s.href).map(s=>new URL(s.href)),n=new URL(window.location.href);if(this.options.anchors){let s=t.find(r=>n.host===r.host&&n.pathname===r.pathname&&r.hash);if(s){let r=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,o=decodeURIComponent(s.hash);this.scrollTo(o,r);return}}if(this.options.stopInertiaOnNavigate&&t.some(s=>n.host===s.host&&n.pathname!==s.pathname)){this.internalReset();return}};onPointerDown=e=>{e.button===1&&this.internalReset()};isTouchOnSelectionHandle(e){let t=window.getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return!1;let n=e.targetTouches[0]??e.changedTouches[0];if(!n)return!1;let s=t.getRangeAt(0).getClientRects();if(s.length===0)return!1;let r=s[0],o=s[s.length-1],a=40,l=Math.hypot(n.clientX-r.left,n.clientY-r.top)<=a,c=Math.hypot(n.clientX-o.right,n.clientY-o.bottom)<=a;return l||c}onVirtualScroll=e=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(e)===!1)return;let{deltaX:t,deltaY:n,event:s}=e;if(this.emitter.emit("virtual-scroll",{deltaX:t,deltaY:n,event:s}),s.ctrlKey||s.lenisStopPropagation)return;let r=s.type.includes("touch"),o=s.type.includes("wheel");if(r&&this.isIos&&(s.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(s)),this._isDraggingSelection)){s.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=s.type==="touchstart"||s.type==="touchmove";let a=t===0&&n===0;if(this.options.syncTouch&&r&&s.type==="touchstart"&&a&&!this.isStopped&&!this.isLocked){this.internalReset();return}let l=this.options.gestureOrientation==="vertical"&&n===0||this.options.gestureOrientation==="horizontal"&&t===0,c=this.options.allowNestedScroll==="smooth";if(a||l&&!c)return;let h=Math.abs(t)>=Math.abs(n)?"horizontal":"vertical";if(this._adopter&&h!==(this.isHorizontal?"horizontal":"vertical"))return;let u=s.composedPath();u=u.slice(0,u.indexOf(this.rootElement));let f=this.options.prevent,d=y=>typeof f=="function"&&f?.(y)||y.hasAttribute?.("data-lenis-prevent")||h==="vertical"&&y.hasAttribute?.("data-lenis-prevent-vertical")||h==="horizontal"&&y.hasAttribute?.("data-lenis-prevent-horizontal")||r&&y.hasAttribute?.("data-lenis-prevent-touch")||o&&y.hasAttribute?.("data-lenis-prevent-wheel"),m=u.find(y=>y instanceof HTMLElement&&(d(y)||this.options.allowNestedScroll&&this.hasNestedScroll(y,{deltaX:t,deltaY:n})));if(m){c&&(o&&this.options.smoothWheel||r&&this.options.syncTouch)&&!u.slice(u.indexOf(m)).some(y=>y instanceof HTMLElement&&d(y))&&this.isNestedAdoptable(m)&&this.adoptNestedScroller(m,e);return}if(l)return;let v=this.options.syncTouch&&r||this.options.smoothWheel&&o,p=!v&&s.type==="touchmove"&&!s.cancelable;if(this.isStopped||this.isLocked&&!p){s.cancelable&&s.preventDefault();return}if(!v){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),s.lenisStopPropagation=!0;return}let g=n;this.options.gestureOrientation==="both"?g=Math.abs(n)>Math.abs(t)?n:t:this.options.gestureOrientation==="horizontal"&&(g=t),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?g:n)>0||this.animatedScroll===this.limit&&(this._adopter?g:n)<0))&&(s.lenisStopPropagation=!0),s.cancelable&&s.preventDefault();let x=r&&this.options.syncTouch,S=r&&s.type==="touchend";S&&(g=Math.sign(g)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+g,{programmatic:!1,...x?{lerp:S?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})};resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}onNativeScroll=()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}};settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}raf=e=>{let t=this.time||e;if(this.time=e,this.animate.advance((e-t)*.001),this.nestedInstances.size>0){for(let n of this.nestedInstances)n.time=t,n.raf(e);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)};get isAnimating(){if(this.animate.isRunning)return!0;for(let e of this.nestedInstances)if(e.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(e=>{this.time=e-1e3/60,this.raf(e)}))}scrollTo(e,{offset:t=0,immediate:n=!1,lock:s=!1,programmatic:r=!0,lerp:o=r?this.options.lerp:void 0,duration:a=r?this.options.duration:void 0,easing:l=r?this.options.easing:void 0,onStart:c,onComplete:h,force:u=!1,userData:f}={}){if(this.prefersReducedMotion&&(r?n=!0:(o=1,a=void 0,l=void 0)),(this.isStopped||this._isLocked)&&!u)return;let d=e,m=t;if(typeof d=="string"&&["top","left","start","#"].includes(d))d=0;else if(typeof d=="string"&&["bottom","right","end"].includes(d))d=this.limit;else{let v=null;if(typeof d=="string"?(v=d.startsWith("#")?document.getElementById(d.slice(1)):document.querySelector(d),v||(d==="#top"?d=0:console.warn("Lenis: Target not found",d))):d instanceof Element&&(v=d),v){if(this.options.wrapper!==window){let b=this.rootElement.getBoundingClientRect();m-=this.isHorizontal?b.left:b.top}let p=v.getBoundingClientRect(),g=getComputedStyle(v),x=this.isHorizontal?Number.parseFloat(g.scrollMarginLeft):Number.parseFloat(g.scrollMarginTop),S=getComputedStyle(this.rootElement),y=this.isHorizontal?Number.parseFloat(S.scrollPaddingLeft):Number.parseFloat(S.scrollPaddingTop);d=(this.isHorizontal?p.left:p.top)+this.animatedScroll-(Number.isNaN(x)?0:x)-(Number.isNaN(y)?0:y)}}if(typeof d=="number"){if(d+=m,this.options.infinite){if(r){this.targetScroll=this.animatedScroll=this.scroll;let v=d-this.animatedScroll;v>this.limit/2?d-=this.limit:v<-this.limit/2&&(d+=this.limit)}}else d=Xf(0,d,this.limit);if(d===this.targetScroll){c?.(this),h?.(this);return}if(this.userData=f??{},n){this.animatedScroll=this.targetScroll=d,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}r||(this.targetScroll=d),typeof a=="number"&&typeof l!="function"?l=qf:typeof l=="function"&&typeof a!="number"&&(a=1),this.animate.fromTo(this.animatedScroll,d,{duration:a,easing:l,lerp:o,onStart:()=>{s&&(this.isLocked=!0),this.isScrolling="smooth",c?.(this)},onUpdate:(v,p)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=v-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=v,this.setScroll(this.scroll),r&&(this.targetScroll=v),p||this.emit(),p&&(this.internalReset(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let e of this.nestedInstances)e.rootElement.isConnected||(this.nestedInstances.delete(e),e.destroy())}isNestedAdoptable(e){return!(Ko.has(e)||e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e.isContentEditable)}adoptNestedScroller(e,t){let n=getComputedStyle(e),s=["auto","overlay","scroll"].includes(n.overflowX)&&e.scrollWidth>e.clientWidth,r=["auto","overlay","scroll"].includes(n.overflowY)&&e.scrollHeight>e.clientHeight,o=s&&!r?"horizontal":"vertical",a=window.lenis?.horizontal,l=new Zf({wrapper:e,content:e.firstElementChild??e,eventsTarget:e,orientation:o,gestureOrientation:o,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._adopter=this,window.lenis&&(window.lenis.horizontal=a),this.nestedInstances.add(l),t.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(t)}hasNestedScroll(e,{deltaX:t,deltaY:n}){let s=Date.now();e._lenis||(e._lenis={});let r=e._lenis,o,a,l,c,h,u,f,d,m,v;if(s-(r.time??0)>2e3){r.time=Date.now();let _=window.getComputedStyle(e);if(r.computedStyle=_,o=["auto","overlay","scroll"].includes(_.overflowX),a=["auto","overlay","scroll"].includes(_.overflowY),h=["auto"].includes(_.overscrollBehaviorX),u=["auto"].includes(_.overscrollBehaviorY),r.hasOverflowX=o,r.hasOverflowY=a,!(o||a))return!1;f=e.scrollWidth,d=e.scrollHeight,m=e.clientWidth,v=e.clientHeight,l=f>m,c=d>v,r.isScrollableX=l,r.isScrollableY=c,r.scrollWidth=f,r.scrollHeight=d,r.clientWidth=m,r.clientHeight=v,r.hasOverscrollBehaviorX=h,r.hasOverscrollBehaviorY=u}else l=r.isScrollableX,c=r.isScrollableY,o=r.hasOverflowX,a=r.hasOverflowY,f=r.scrollWidth,d=r.scrollHeight,m=r.clientWidth,v=r.clientHeight,h=r.hasOverscrollBehaviorX,u=r.hasOverscrollBehaviorY;if(!(o&&l||a&&c))return!1;let p=Math.abs(t)>=Math.abs(n)?"horizontal":"vertical",g,x,S,y,b,E;if(p==="horizontal")g=Math.round(e.scrollLeft),x=f-m,S=t,y=o,b=l,E=h;else if(p==="vertical")g=Math.round(e.scrollTop),x=d-v,S=n,y=a,b=c,E=u;else return!1;return!E&&(g>=x||g<=0)?!0:(S>0?g<x:g>0)&&y&&b}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?Ev(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e="lenis";return this.options.autoToggle&&(e+=" lenis-autoToggle"),this.isStopped&&(e+=" lenis-stopped"),this.isLocked&&(e+=" lenis-locked"),this.isScrolling&&(e+=" lenis-scrolling"),this.isScrolling==="smooth"&&(e+=" lenis-smooth"),e}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(let e of Array.from(this.rootElement.classList))(e==="lenis"||e.startsWith("lenis-"))&&this.rootElement.classList.remove(e)}};var vc=class extends Oi{constructor(e){super(e)}load(e,t,n,s){let r=this,o=new Ao(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(a){let l=r.parse(JSON.parse(a));t&&t(l)},n,s)}parse(e){return new jo(e)}},jo=class{constructor(e){this.isFont=!0,this.type="Font",this.data=e}generateShapes(e,t=100,n="ltr"){let s=[],r=Iv(e,t,this.data,n);for(let o=0,a=r.length;o<a;o++)s.push(...r[o].toShapes());return s}};function Iv(i,e,t,n){let s=Array.from(i),r=e/t.resolution,o=(t.boundingBox.yMax-t.boundingBox.yMin+t.underlineThickness)*r,a=[],l=0,c=0;(n=="rtl"||n=="tb")&&s.reverse();for(let h=0;h<s.length;h++){let u=s[h];if(u===`
`)l=0,c-=o;else{let f=Lv(u,r,l,c,t);n=="tb"?(l=0,c+=t.ascender*r):l+=f.offsetX,a.push(f.path)}}return a}function Lv(i,e,t,n,s){let r=s.glyphs[i]||s.glyphs["?"];if(!r){console.error('THREE.Font: character "'+i+'" does not exists in font family '+s.familyName+".");return}let o=new Do,a,l,c,h,u,f,d,m;if(r.o){let v=r._cachedOutline||(r._cachedOutline=r.o.split(" "));for(let p=0,g=v.length;p<g;)switch(v[p++]){case"m":a=v[p++]*e+t,l=v[p++]*e+n,o.moveTo(a,l);break;case"l":a=v[p++]*e+t,l=v[p++]*e+n,o.lineTo(a,l);break;case"q":c=v[p++]*e+t,h=v[p++]*e+n,u=v[p++]*e+t,f=v[p++]*e+n,o.quadraticCurveTo(u,f,c,h);break;case"b":c=v[p++]*e+t,h=v[p++]*e+n,u=v[p++]*e+t,f=v[p++]*e+n,d=v[p++]*e+t,m=v[p++]*e+n,o.bezierCurveTo(u,f,d,m,c,h);break}}return{offsetX:r.ha*e,path:o}}var yc=class i extends Sn{constructor(e,t={}){let n=t.font;if(n===void 0)super();else{let s=n.generateShapes(e,t.size,t.direction);t.depth===void 0&&(t.depth=50),t.bevelThickness===void 0&&(t.bevelThickness=10),t.bevelSize===void 0&&(t.bevelSize=8),t.bevelEnabled===void 0&&(t.bevelEnabled=!1),super(s,t)}this.type="TextGeometry"}toJSON(){return super.toJSON()}static fromJSON(e){let t=e.options;return t.font=new jo(t.font.data),new i(t.text,t)}};var Jf={glyphs:{0:{ha:776,x_min:0,x_max:0,o:"m 381 -8 q 640 48 555 -8 q 725 224 725 103 l 725 449 q 640 625 725 570 q 381 681 555 681 q 121 625 206 681 q 35 449 35 570 l 35 224 q 120 48 35 103 q 381 -8 205 -8 m 381 148 q 294 168 319 148 q 269 229 269 188 l 269 444 q 294 506 269 486 q 381 525 319 525 q 465 505 440 525 q 491 444 491 485 l 491 229 q 465 168 491 188 q 381 148 439 148"},1:{ha:742,x_min:0,x_max:0,o:"m 38 0 l 706 0 l 706 155 l 493 155 l 493 676 l 302 676 l 38 603 l 38 435 l 260 489 l 260 155 l 38 155"},2:{ha:798,x_min:0,x_max:0,o:"m 48 0 l 747 0 l 747 155 l 293 155 q 340 187 293 172 q 487 227 387 201 q 675 316 601 261 q 748 466 748 370 q 680 613 748 546 q 410 681 612 681 q 128 610 211 681 q 45 435 45 540 l 278 435 q 314 507 278 488 q 409 525 349 525 q 486 512 459 525 q 513 460 513 498 q 487 410 513 428 q 323 359 461 393 q 115 270 181 322 q 48 138 48 219"},3:{ha:797,x_min:0,x_max:0,o:"m 399 -8 q 678 51 602 -8 q 754 200 754 110 q 705 302 754 266 q 570 340 656 337 q 705 381 656 344 q 754 486 754 419 q 678 628 754 574 q 399 681 602 681 q 123 614 205 681 q 40 434 40 547 l 273 434 q 307 513 273 497 q 400 529 341 529 q 488 517 456 529 q 521 456 521 504 q 487 418 521 429 q 365 405 454 406 l 365 268 q 487 257 454 267 q 521 219 521 246 q 489 158 521 172 q 400 144 456 144 q 308 160 343 144 q 273 235 273 176 l 40 235 q 122 56 40 121 q 399 -8 205 -8"},4:{ha:775,x_min:0,x_max:0,o:"m 407 0 l 640 0 l 640 133 l 741 133 l 741 277 l 640 277 l 640 675 l 313 675 l 27 282 l 27 133 l 407 133 m 261 277 l 406 512 l 407 512 l 407 277"},5:{ha:786,x_min:0,x_max:0,o:"m 370 -7 q 649 54 562 -7 q 735 241 735 116 q 667 400 735 347 q 470 452 598 452 q 250 410 351 452 q 133 281 148 368 l 267 276 q 302 309 270 297 q 384 321 333 321 q 466 305 437 321 q 496 235 496 289 q 467 159 496 176 q 383 142 437 142 q 300 153 330 142 q 267 210 269 165 l 34 210 q 120 51 34 109 q 370 -7 206 -7 m 34 276 l 267 276 l 267 520 l 712 520 l 712 675 l 34 675"},6:{ha:796,x_min:0,x_max:0,o:"m 379 -7 q 668 61 591 -7 q 745 241 745 130 q 678 397 745 345 q 471 449 611 449 q 254 396 344 449 q 157 303 164 344 l 266 250 q 308 300 274 281 q 396 319 341 319 q 479 302 451 319 q 506 230 506 285 q 479 159 506 177 q 395 141 451 141 q 304 167 340 141 q 267 312 267 193 q 306 498 267 462 q 402 535 344 535 q 468 520 447 535 q 493 474 489 506 l 728 474 q 657 615 728 550 q 402 681 586 681 q 111 584 189 681 q 33 325 33 488 q 103 79 33 164 q 379 -7 174 -7"},7:{ha:716,x_min:0,x_max:0,o:"m 154 0 l 406 0 q 489 295 405 172 q 702 522 573 418 l 702 675 l 13 675 l 13 520 l 452 520 l 451 518 q 241 311 328 444 q 154 0 154 179"},8:{ha:784,x_min:0,x_max:0,o:"m 391 -8 q 652 56 566 -8 q 737 216 737 120 q 644 356 737 308 q 391 405 551 405 q 137 357 230 405 q 43 216 43 309 q 122 56 43 120 q 391 -8 201 -8 m 390 144 q 305 160 334 144 q 275 219 275 177 q 306 278 275 263 q 390 293 336 293 q 475 278 445 293 q 505 219 505 263 q 476 160 505 177 q 390 144 446 144 m 391 313 q 639 355 554 313 q 723 484 723 396 q 640 626 723 571 q 391 681 557 681 q 134 626 212 681 q 57 484 57 571 q 142 355 57 396 q 391 313 227 313 m 390 418 q 308 431 336 418 q 280 479 280 444 q 309 521 280 507 q 390 534 338 534 q 472 521 443 534 q 501 479 501 507 q 473 431 501 444 q 390 418 444 418"},9:{ha:799,x_min:0,x_max:0,o:"m 390 -7 q 681 92 603 -7 q 759 349 759 191 q 688 593 759 504 q 414 681 618 681 q 123 616 201 681 q 46 444 46 552 q 113 282 46 339 q 320 225 180 225 q 538 278 447 225 q 635 371 628 330 l 526 424 q 486 377 521 393 q 396 361 450 361 q 310 378 340 361 q 280 446 280 394 q 313 512 280 495 q 403 529 346 529 q 491 503 458 529 q 524 362 524 477 q 488 174 524 208 q 390 139 451 139 q 324 154 345 139 q 298 198 302 168 l 64 198 q 129 64 64 136 q 390 -7 195 -7"},J:{ha:858,x_min:0,x_max:0,o:"m 411 -6 q 696 55 601 -6 q 791 228 791 117 l 791 675 l 555 675 l 555 256 q 524 175 555 201 q 411 148 493 148 q 299 178 328 148 q 270 263 270 207 l 270 309 l 34 309 l 34 244 q 129 56 34 118 q 411 -6 224 -6"},U:{ha:898,x_min:0,x_max:0,o:"m 444 -3 q 740 61 642 -3 q 838 276 838 125 l 838 675 l 602 675 l 602 298 q 566 186 602 220 q 444 152 530 152 q 322 186 358 152 q 286 298 286 221 l 286 675 l 50 675 l 50 276 q 148 61 50 125 q 444 -3 246 -3"},S:{ha:870,x_min:0,x_max:0,o:"m 432 -3 q 726 58 634 -3 q 818 227 818 119 q 751 351 818 315 q 501 412 685 388 q 331 435 400 424 q 262 477 262 445 q 308 514 262 501 q 423 527 355 527 q 533 510 484 527 q 581 440 581 494 l 817 440 q 722 616 817 550 q 426 682 627 682 q 131 621 225 682 q 37 457 37 560 q 106 326 37 366 q 349 263 175 286 q 521 241 453 251 q 588 200 588 231 q 542 162 588 173 q 430 151 495 151 q 318 168 365 151 q 271 240 271 186 l 36 240 q 129 61 36 125 q 432 -3 222 -3"},T:{ha:832,x_min:0,x_max:0,o:"m 298 0 l 534 0 l 534 520 l 785 520 l 785 675 l 46 675 l 46 520 l 298 520"},P:{ha:823,x_min:0,x_max:0,o:"m 51 0 l 287 0 l 287 165 l 528 165 q 731 235 674 165 q 788 421 788 305 q 732 606 788 536 q 528 675 675 675 l 51 675 m 287 321 l 287 520 l 463 520 q 532 498 510 520 q 555 420 555 477 q 533 342 555 364 q 463 321 511 321"},R:{ha:852,x_min:0,x_max:0,o:"m 51 0 l 287 0 l 287 241 l 542 241 q 735 298 675 241 q 795 455 795 356 q 738 615 795 556 q 555 675 682 675 l 51 675 m 553 0 l 814 0 l 587 318 l 351 314 m 287 384 l 287 520 l 481 520 q 541 503 523 520 q 558 451 558 486 q 541 400 558 417 q 481 384 524 384"},I:{ha:406,x_min:0,x_max:0,o:"m 82 0 l 316 0 l 316 675 l 82 675"},N:{ha:1007,x_min:0,x_max:0,o:"m 51 0 l 286 0 l 286 511 l 288 511 l 565 0 l 935 0 l 935 675 l 700 675 l 699 178 l 698 178 l 428 675 l 51 675"},a:{ha:854,x_min:0,x_max:0,o:"m 327 -8 q 409 -1 370 -8 q 481 16 449 5 q 537 42 514 27 q 573 72 561 56 l 592 0 l 791 0 l 791 355 q 748 492 791 439 q 621 571 705 545 q 414 596 537 596 q 297 588 356 596 q 188 565 239 580 q 99 524 137 549 q 44 466 61 500 l 267 384 q 301 420 279 406 q 355 440 324 434 q 416 446 385 446 q 492 439 460 446 q 541 415 523 431 q 558 372 558 399 l 558 361 l 337 361 q 205 351 262 361 q 110 318 148 340 q 53 262 72 296 q 34 181 34 228 q 53 95 34 131 q 111 36 73 59 q 203 3 149 14 q 327 -8 257 -8 m 374 133 q 330 136 350 133 q 297 145 311 139 q 276 162 283 151 q 269 188 269 172 q 275 215 269 204 q 295 231 282 225 q 328 239 308 237 q 375 242 348 242 l 553 242 l 553 194 q 511 163 539 177 q 447 141 483 149 q 374 133 411 133"},b:{ha:854,x_min:0,x_max:0,o:"m 51 0 l 269 0 l 284 83 l 284 785 l 51 785 m 515 -4 q 735 75 657 -4 q 812 297 812 155 q 735 517 812 439 q 515 595 657 595 q 282 540 380 595 q 183 433 183 486 l 284 336 q 331 409 284 377 q 438 440 378 440 q 540 408 504 440 q 576 295 576 377 q 540 182 576 213 q 438 151 504 151 q 331 182 378 151 q 284 256 284 213 l 183 157 q 282 50 183 105 q 515 -4 380 -4"},c:{ha:796,x_min:0,x_max:0,o:"m 409 -6 q 652 45 567 -6 q 753 146 736 97 l 555 243 q 508 174 548 200 q 409 149 468 149 q 307 179 351 149 q 263 294 263 209 q 306 410 263 379 q 409 440 350 440 q 509 414 469 440 q 555 343 548 389 l 753 437 q 652 541 736 487 q 409 596 567 596 q 121 518 218 596 q 24 294 24 441 q 121 70 24 146 q 409 -6 218 -6"},A:{ha:940,x_min:0,x_max:0,o:"m 37 0 l 281 0 l 331 144 l 610 144 l 660 0 l 904 0 l 631 676 l 310 676 m 380 293 l 470 548 l 472 548 l 562 293"},B:{ha:870,x_min:0,x_max:0,o:"m 51 0 l 565 0 q 765 53 721 0 q 809 191 809 107 q 761 309 809 267 q 649 354 713 351 q 749 401 713 357 q 785 510 785 445 q 739 626 785 577 q 538 675 693 675 l 51 675 m 287 155 l 287 284 l 509 284 q 562 269 552 284 q 573 219 573 253 q 563 170 573 185 q 512 155 553 155 m 287 417 l 287 520 l 491 520 q 536 508 525 520 q 547 472 547 497 q 536 431 547 446 q 489 417 525 417"},C:{ha:862,x_min:0,x_max:0,o:"m 429 -4 q 730 82 642 -4 q 818 275 818 168 l 578 275 q 537 181 578 210 q 426 151 496 151 q 307 186 354 151 q 261 339 261 221 q 308 492 261 457 q 426 526 354 526 q 537 498 496 526 q 578 403 578 469 l 818 403 q 730 597 818 512 q 428 682 643 682 q 119 592 217 682 q 21 339 21 502 q 119 86 21 177 q 429 -4 217 -4"}," ":{ha:326,x_min:0,x_max:0,o:""}},familyName:"Anybody",ascender:900,descender:-200,underlinePosition:-100,underlineThickness:50,boundingBox:{yMin:-200,xMin:0,yMax:900,xMax:1e3},resolution:1e3,original_font_information:{}},cu=[{c:"white",p:[354.5,-78.5,210,-78.8,203,-111.8,203.5,-114.2,254,-115,230,-225.8,229.2,-234.5,270.8,-234.2,296,-115.5,297.5,-114.2,346.5,-114.2,350.8,-100.2],h:[]},{c:"white",p:[24.2,-78.5,-17,-78.8,-46,-218.8,-48,-223.5,-48.8,-234.5,-7.2,-233.8,12.8,-135,24.8,-83.2],h:[]},{c:"white",p:[-209.5,-87.5,-218,-81.5,-228.2,-78.5,-348.8,-78.5,-382,-234.2,-340.2,-234.5,-332.2,-198,-330.2,-196.2,-252.5,-196.2,-239,-192.2,-228.5,-185.2,-223.2,-179,-217.2,-166.2,-205.2,-110.2,-205.2,-97.8],h:[[-315.2,-116,-313.5,-114.2,-257.8,-114.2,-253.8,-116.2,-251,-120.8,-251.2,-129,-256,-151.8,-260,-159.8,-268,-164.5,-324,-164.5,-325,-163.2,-324.2,-158,-322.2,-153.2]]},{c:"white",p:[184.8,-91,177.2,-83.5,167.8,-79.5,158.2,-77.5,154,-78.5,45.2,-78.5,12,-234.2,53.5,-234.5,54.8,-233,76.8,-125,78.8,-120.2,78.8,-116,80.5,-114.2,135.2,-114.2,138.5,-115.2,143,-120,143,-128.8,120,-234.2,161.5,-234.5,164.8,-224.2,186.8,-116,188.8,-111.8,187.8,-108,188.8,-103],h:[]},{c:"white",p:[-42.2,-90,-51.8,-81.5,-67.8,-77.5,-72.5,-78.5,-182.8,-78.5,-185,-83.8,-192,-120.8,-194,-125,-196,-139.8,-198,-144.5,-203,-172.8,-215,-224.5,-216,-234.2,-174.8,-234.5,-162.2,-176.2,-161.2,-175.2,-149.8,-175.2,-120.5,-234.5,-73.5,-234.5,-74.2,-229.2,-100,-175.8,-83.2,-173.2,-69.8,-169.2,-58,-162.2,-53.5,-157.5,-46.2,-141.8,-44.2,-127,-40.2,-112,-40,-98],h:[[-155,-142.8,-148.5,-114.2,-90.8,-114.2,-87,-117,-85,-122.2,-86.2,-129.8,-89.2,-136.8,-93.8,-141.2,-98.5,-143.2]]},{c:"white",p:[221.5,98.5,78,98.5,77,97.5,70,64.2,70.5,61.8,121,61,96,-53.8,96.2,-58.2,137.8,-57.8,162.8,62,213.8,62,220.8,89.8],h:[]},{c:"white",p:[65.8,98,-46.8,98.5,-62,96.5,-76.5,90.5,-86,81,-90,72.5,-97,43.5,-98,27.8,-97,23,-91.8,13.8,-87,9,-80.8,5.8,-69,2.8,-6.2,2.8,0,-1,1,-3.8,-1,-16.8,-5.5,-21.5,-14,-24.5,-111,-24.5,-118,-58,-1.5,-58.2,12.8,-54.2,25.8,-46,31.8,-39.8,37.8,-30,45.8,2,46,16.5,44.8,22,40.8,27.2,34.5,31.5,17.8,35.5,-48.5,35.5,-53.2,39.2,-54.2,46.8,-50,56.5,-44.5,61.8,-41.5,62.8,57.2,61.8,59.8,67],h:[]},{c:"white",p:[-251.8,98.5,-254,94.5,-255,85.2,-257,80.5,-259,66.2,-263,53,-265,38.2,-267,33.5,-279,-24.8,-278,-39.2,-274,-47,-267.2,-53,-260.8,-56.2,-252,-58.2,-136.5,-58.2,-135.2,-57,-124.2,-1,-119.2,17.8,-103.2,98.2,-143.8,98.5,-145,97.2,-170.2,-21.8,-222,-22.5,-230.8,-19.5,-234.2,-13.8,-211,98.2],h:[]},{c:"white",p:[-272.5,98.5,-312.8,98.5,-314,97.2,-331,14.2,-333,9.5,-335,-4.8,-337,-11.8,-340.2,-16.8,-348.5,-22.5,-357,-24.5,-420,-24.5,-424,-39.5,-426.8,-58.2,-338.5,-58.2,-329.2,-56.2,-313.5,-48.2,-306.2,-41,-299.2,-29.2,-295.2,-15.2,-294.2,-6,-292.2,-1.2,-287.2,27,-274.2,84],h:[]},{c:"magenta",p:[418.5,100.2,410,106.8,406.8,106.2,403.5,102.5,397.8,102.5,390.5,104.2,378,114.2,357.2,115.5,346,108,344,85.5,341.5,81.5,338.2,81,329.8,84,332.8,90.8,333.5,96.5,329,101.2,324.8,101.5,318,94.2,312,67.8,307,56,297,47.5,285,32.5,278,32.5,276.2,31,271,21.5,268.8,8.5,250.5,-9.8,243.2,-14.5,243.2,-17.2,247.2,-19.8,249.2,-24.5,250.8,-24.5,257,-20.5,267.2,-16.8,275.2,-10.2,290.5,-3,297.2,1.8,305,1.8,311,6.8,321.5,8.8,334.5,14.5,346,15.8,351.5,23.2,364.2,23.2,375.2,32.8,380,34.5,384.5,39.5,394.2,38.2,406.8,49.8,422.5,56,425.8,59.8,425.8,63.5,423.8,67,414.8,74.8,411.8,81.5,412.2,86,418.8,96.8],h:[]},{c:"yellow",p:[351.5,178,349.2,177,346.8,168.2,341.2,163.8,336.5,162.8,323.8,177.8,318.8,181.5,280,190.2,272,159.5,277,142.8,268,121.2,258.2,78.5,254.8,54.2,228,-10.5,228.2,-12.8,238.8,-13.5,244,4,249.5,12.5,253,23.8,288.5,73.2,296,95.2,305.8,102.5,317.2,107,316.2,111.2,306,114.8,304.8,117.8,308.5,120.5,322.2,125,333,139.5,347,147.2,352.8,153.8,355.8,161.2,356,166.2],h:[]},{c:"yellow",p:[331.2,195,334.5,184.5,343.5,186.8,343,197.2,336,197.5],h:[]},{c:"yellow",p:[324.2,229.8,311,235.5,307,235.5,295,228.8,295,218.5,301.5,212.8,308.5,212.2,317.2,223.8,324.2,226.8],h:[]},{c:"green",p:[427.8,-19.5,423.8,-12.2,421.8,-3.8,412.5,12.8,407,15.5,396,15.5,390.8,13.5,380.2,12.5,370.8,6.5,332,-3.5,313.8,-4.8,309,-8.2,303,-8.5,296.2,-14.8,288.5,-27.5,278,-30.5,264.2,-30.5,253,-35.5,250.2,-40.2,250,-43.5,252,-45.2,273.2,-45,295.8,-40.2,313,-40.5,325.5,-43,368,-43.2,395.8,-46.2,401.8,-48.5,408,-53.5,410.8,-53.5,420.8,-46.5],h:[]},{c:"cyan",p:[221.5,-20,216,-36.5,214.8,-44.5,213,-47,213.5,-50.5,238.5,-47,244,-41.2,243.8,-37.2,241.8,-33.8,232.2,-24.8,225.2,-20.5],h:[]}],hu=[[-89.362,14.415,-89.355,14.475,-89.246,14.573,-89.16,14.581,-89.144,14.708,-89.232,14.848,-89.169,14.952,-89.189,14.996,-89.161,15.06,-88.973,15.14,-88.399,15.573,-88.317,15.675,-88.242,15.688,-88.221,15.726,-88.145,15.684,-88.036,15.771,-88.042,15.787,-87.992,15.785,-87.934,15.819,-87.924,15.842,-87.951,15.867,-87.76,15.899,-87.722,15.923,-87.626,15.888,-87.636,15.903,-87.591,15.935,-87.617,15.895,-87.479,15.786,-87.345,15.85,-86.953,15.763,-86.879,15.764,-86.771,15.806,-86.699,15.789,-86.471,15.804,-86.375,15.771,-86.172,15.887,-85.995,15.901,-85.933,15.937,-85.903,15.983,-85.919,16.004,-86.008,16.031,-85.703,15.976,-85.687,15.935,-85.656,15.949,-85.608,15.907,-85.489,15.87,-85.254,15.884,-85.076,15.986,-85,15.988,-84.662,15.866,-84.681,15.794,-84.66,15.774,-84.616,15.78,-84.609,15.809,-84.575,15.784,-84.477,15.779,-84.453,15.796,-84.578,15.822,-84.642,15.863,-84.295,15.811,-83.894,15.485,-83.73,15.402,-83.751,15.387,-83.863,15.449,-83.906,15.452,-83.946,15.518,-84.004,15.537,-84.055,15.511,-84.089,15.525,-84.069,15.548,-84.104,15.551,-84.076,15.49,-84.089,15.483,-84.13,15.551,-84.213,15.551,-84.18,15.514,-84.186,15.483,-84.147,15.535,-84.128,15.533,-84.092,15.451,-84.124,15.43,-84.082,15.36,-84.035,15.342,-84.035,15.38,-84,15.309,-83.932,15.312,-83.959,15.292,-83.922,15.248,-83.822,15.271,-83.892,15.323,-84.001,15.36,-84.035,15.401,-83.994,15.421,-83.814,15.322,-83.795,15.298,-83.816,15.278,-83.775,15.286,-83.76,15.202,-83.747,15.223,-83.731,15.203,-83.69,15.246,-83.634,15.256,-83.623,15.296,-83.528,15.284,-83.533,15.211,-83.593,15.237,-83.621,15.176,-83.596,15.209,-83.574,15.16,-83.482,15.216,-83.53,15.301,-83.61,15.305,-83.61,15.325,-83.725,15.376,-83.703,15.402,-83.408,15.266,-83.356,15.23,-83.284,15.068,-83.13,14.997,-83.266,14.982,-83.286,14.992,-83.273,15.003,-83.349,14.997,-83.39,15.031,-83.415,14.997,-83.459,14.982,-83.509,15.011,-83.527,14.948,-83.547,14.955,-83.54,14.941,-83.604,14.909,-83.616,14.873,-83.692,14.887,-83.714,14.867,-83.705,14.838,-83.746,14.852,-83.765,14.829,-83.821,14.825,-83.801,14.804,-83.869,14.777,-83.925,14.804,-83.925,14.763,-84.041,14.76,-84.112,14.793,-84.123,14.784,-84.095,14.736,-84.168,14.715,-84.262,14.758,-84.267,14.678,-84.338,14.675,-84.363,14.716,-84.408,14.649,-84.483,14.619,-84.534,14.634,-84.527,14.66,-84.699,14.675,-84.792,14.821,-84.904,14.817,-85.016,14.728,-85.033,14.669,-85.054,14.663,-85.02,14.634,-85.048,14.606,-85.022,14.606,-85.086,14.544,-85.119,14.574,-85.145,14.564,-85.152,14.486,-85.206,14.407,-85.159,14.361,-85.17,14.322,-85.321,14.281,-85.384,14.226,-85.432,14.133,-85.511,14.094,-85.528,14.051,-85.594,14.033,-85.651,13.982,-85.727,13.965,-85.747,13.888,-85.723,13.863,-85.742,13.824,-85.824,13.848,-85.862,13.904,-85.929,13.912,-86.028,13.996,-86.02,14.055,-86.122,14.027,-86.34,13.757,-86.41,13.749,-86.448,13.773,-86.491,13.759,-86.542,13.782,-86.727,13.768,-86.761,13.749,-86.774,13.655,-86.751,13.624,-86.757,13.559,-86.724,13.439,-86.74,13.382,-86.71,13.349,-86.704,13.299,-86.749,13.261,-86.85,13.289,-86.911,13.239,-86.935,13.185,-86.923,13.086,-87.035,12.98,-87.085,12.996,-87.314,12.982,-87.269,13.029,-87.317,13.034,-87.353,13.072,-87.351,13.088,-87.304,13.098,-87.419,13.111,-87.436,13.189,-87.512,13.287,-87.44,13.359,-87.379,13.372,-87.401,13.411,-87.447,13.42,-87.482,13.359,-87.547,13.355,-87.543,13.372,-87.581,13.383,-87.618,13.372,-87.606,13.407,-87.624,13.466,-87.66,13.441,-87.651,13.412,-87.693,13.366,-87.739,13.362,-87.817,13.406,-87.721,13.461,-87.733,13.508,-87.779,13.51,-87.79,13.533,-87.704,13.815,-87.791,13.87,-87.818,13.916,-87.861,13.89,-87.955,13.892,-88.015,13.866,-88.099,13.99,-88.235,13.993,-88.236,13.938,-88.285,13.906,-88.355,13.891,-88.36,13.872,-88.497,13.851,-88.504,13.984,-88.691,14.01,-88.705,14.038,-88.747,14.052,-88.746,14.111,-88.839,14.1,-88.881,14.184,-88.906,14.2,-88.966,14.191,-89.033,14.324,-89.094,14.345,-89.107,14.396,-89.154,14.351],[-86.606,16.285,-86.57,16.332,-86.44,16.396,-86.332,16.429,-86.182,16.428,-86.312,16.413,-86.548,16.313,-86.6,16.269],[-85.947,16.403,-85.884,16.503,-85.851,16.517,-85.817,16.498],[-87.615,13.29,-87.624,13.253,-87.667,13.256,-87.674,13.284]];var Qo=new F;function ui(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Qo.copy(e),Qo[n]=0,Qo.normalize();let c=.5*o/(o+a),h=1-Qo.angleTo(i)/l;return Math.sign(Qo[t])===1?h*c:a/(o+a)+c+c*(1-h)}var Mc=class i extends nn{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new F,c=new F,h=new F(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=u.length/6,v=new F,p=.5/o;for(let g=0,x=0;g<u.length;g+=3,x+=2)switch(l.fromArray(u,g),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),u[g+0]=h.x*Math.sign(l.x)+c.x*r,u[g+1]=h.y*Math.sign(l.y)+c.y*r,u[g+2]=h.z*Math.sign(l.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/m)){case 0:v.set(1,0,0),d[x+0]=ui(v,c,"z","y",r,n),d[x+1]=1-ui(v,c,"y","z",r,t);break;case 1:v.set(-1,0,0),d[x+0]=1-ui(v,c,"z","y",r,n),d[x+1]=1-ui(v,c,"y","z",r,t);break;case 2:v.set(0,1,0),d[x+0]=1-ui(v,c,"x","z",r,e),d[x+1]=ui(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),d[x+0]=1-ui(v,c,"x","z",r,e),d[x+1]=1-ui(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),d[x+0]=1-ui(v,c,"x","y",r,e),d[x+1]=1-ui(v,c,"y","x",r,t);break;case 5:v.set(0,0,-1),d[x+0]=ui(v,c,"x","y",r,e),d[x+1]=1-ui(v,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function Sc(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Bt;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(u.morphAttributes[m]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Kf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][f]);let m=Kf(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function Kf(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Ln(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<t;m++){let v=h.getComponent(f,m);a.setComponent(f+u,m,v)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function jf(i,e=Math.PI/3){let t=i.index?i.toNonIndexed():i,n=t.attributes.position,s=n.count,r;if(n.isBufferAttribute===!0&&n.itemSize===3&&n.normalized===!1)r=n.array;else{r=new Float64Array(s*3);for(let y=0;y<s;y++)r[3*y+0]=n.getX(y),r[3*y+1]=n.getY(y),r[3*y+2]=n.getZ(y)}let o=Math.cos(e),a=(1+1e-10)*100,l=s/3,c=new Float64Array(l*3);for(let y=0;y<l;y++){let b=9*y,E=r[b+0],_=r[b+1],M=r[b+2],A=r[b+3],R=r[b+4],I=r[b+5],O=r[b+6],k=r[b+7],P=r[b+8],V=O-A,Y=k-R,B=P-I,Q=E-A,N=_-R,X=M-I,W=Y*X-B*N,ce=B*Q-V*X,ve=V*N-Y*Q,J=1/(Math.sqrt(W*W+ce*ce+ve*ve)||1);c[3*y+0]=W*J,c[3*y+1]=ce*J,c[3*y+2]=ve*J}let h=new Int32Array(s),u=new Float64Array(s*3),f=1;for(;f<s*2;)f<<=1;let d=f-1,m=new Int32Array(f),v=0;for(let y=0;y<s;y++){let b=3*y,E=Math.trunc(r[b+0]*a),_=Math.trunc(r[b+1]*a),M=Math.trunc(r[b+2]*a),A=(Math.imul(E,73856093)^Math.imul(_,19349663)^Math.imul(M,83492791))&d;for(;;){let R=m[A];if(R===0){let O=3*v;u[O+0]=E,u[O+1]=_,u[O+2]=M,m[A]=v+1,h[y]=v++;break}let I=3*(R-1);if(u[I+0]===E&&u[I+1]===_&&u[I+2]===M){h[y]=R-1;break}A=A+1&d}}let p=new Int32Array(v+1);for(let y=0;y<s;y++)p[h[y]+1]++;for(let y=0;y<v;y++)p[y+1]+=p[y];let g=new Int32Array(s),x=p.slice(0,v);for(let y=0;y<l;y++){let b=3*y;g[x[h[b+0]]++]=y,g[x[h[b+1]]++]=y,g[x[h[b+2]]++]=y}let S=new Float32Array(s*3);for(let y=0;y<l;y++){let b=3*y,E=c[b+0],_=c[b+1],M=c[b+2];for(let A=0;A<3;A++){let R=b+A,I=h[R],O=0,k=0,P=0;for(let Y=p[I],B=p[I+1];Y<B;Y++){let Q=3*g[Y],N=c[Q+0],X=c[Q+1],W=c[Q+2];E*N+_*X+M*W>o&&(O+=N,k+=X,P+=W)}let V=1/(Math.sqrt(O*O+k*k+P*P)||1);S[3*R+0]=O*V,S[3*R+1]=k*V,S[3*R+2]=P*V}}return t.setAttribute("normal",new Ln(S,3,!1)),t}function ta(i){let e=i>>>0,t=()=>{e=e+1831565813|0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296};return t.in=(n,s)=>n+(s-n)*t(),t.int=(n,s)=>Math.floor(t.in(n,s+1)),t.pick=n=>n[Math.floor(t()*n.length)],t.shuffle=n=>{let s=[...n];for(let r=s.length-1;r>0;r--){let o=Math.floor(t()*(r+1));[s[r],s[o]]=[s[o],s[r]]}return s},t}var rs=(i,e,t)=>{let n=Math.imul(i,374761393)+Math.imul(e,668265263)+Math.imul(t,1274126177);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296};function Bn(i,e,t=0){let n=Math.floor(i),s=Math.floor(e),r=i-n,o=e-s,a=r*r*(3-2*r),l=o*o*(3-2*o),c=rs(n,s,t),h=rs(n+1,s,t),u=rs(n,s+1,t),f=rs(n+1,s+1,t);return c+(h-c)*a+(u-c)*l+(c-h-u+f)*a*l}var Ts=(i,e,t=0,n=4)=>{let s=0,r=.5;for(let o=0;o<n;o++)s+=r*Bn(i,e,t+o*17),i*=2.03,e*=2.03,r*=.5;return s},uu=new Map,As=(i,e)=>(uu.has(i)||uu.set(i,e()),uu.get(i));function wc(i,e,t,{color:n,rep:s=[1,1]}={}){let r=document.createElement("canvas");r.width=i,r.height=e;let o=r.getContext("2d"),a=o.createImageData(i,e);for(let c=0;c<e;c++)for(let h=0;h<i;h++){let u=t(h,c),f=(c*i+h)*4;if(n){let d=n(u,h,c);a.data[f]=d[0],a.data[f+1]=d[1],a.data[f+2]=d[2]}else a.data[f]=a.data[f+1]=a.data[f+2]=Math.max(0,Math.min(255,u*255));a.data[f+3]=255}o.putImageData(a,0,0);let l=new Gs(r);return l.wrapS=l.wrapT=Dn,l.repeat.set(...s),l.anisotropy=4,n&&(l.colorSpace=rn),l}var du=(i,e)=>(t,n)=>{let s=t/e,r=n/e,o=i(t,n),a=i(t-e,n),l=i(t,n-e),c=i(t-e,n-e);return(o*(1-s)+a*s)*(1-r)+(l*(1-s)+c*s)*r},Qf=(i=14)=>As("weave"+i,()=>wc(64,64,(e,t)=>{let n=Math.floor(e/8),s=Math.floor(t/8),r=(n+s)%2,o=e%8/8,a=t%8/8;return .25+.6*Math.sin((r?o:a)*Math.PI)*(.75+.25*Math.sin((r?a:o)*Math.PI))+Bn(e*.7,t*.7)*.12},{rep:[i,i]})),ep=(i=4)=>As("grain"+i,()=>wc(128,128,du((e,t)=>Ts(e*.22,t*.22,5)*.7+Bn(e,t,8)*.3,128),{rep:[i,i]})),Tc=(i=2)=>As("brush"+i,()=>wc(256,64,du((e,t)=>.35+Bn(e*.035,t*1.7,3)*.4+Bn(e*.12,t*3.1,9)*.25,256),{rep:[i,i*2]})),fu=()=>As("wood",()=>wc(256,256,du((e,t)=>{let n=e/256,s=t/256,r=Ts(n*2.2,s*9,2)*1.8;return(Math.sin((s*9+r)*6.283)*.5+.5)*.55+Bn(e*.05,t*1.4,4)*.3+Bn(e*.3,t*.9,6)*.15},256),{color:e=>[214-e*62,160-e*62,104-e*52]}));function Dv(i,e,t,n){let s=Math.floor(i),r=Math.floor(e),o=i-s,a=e-r,l=o*o*(3-2*o),c=a*a*(3-2*a),h=v=>(v%t+t)%t,u=rs(h(s),h(r),n),f=rs(h(s+1),h(r),n),d=rs(h(s),h(r+1),n),m=rs(h(s+1),h(r+1),n);return u+(f-u)*l+(d-u)*c+(u-f-d+m)*l*c}var os=(i,e,t,n,s=4)=>{let r=0,o=.5;for(let a=0;a<s;a++)r+=o*Dv(i*t,e*t,t,n+a*17),t*=2,o*=.5;return r},Ec=(i,e,t)=>{let n=new Uint8Array(i*i*4);for(let r=0;r<i*i;r++){let o=e(r%i,r/i|0,r);n[r*4]=o[0],n[r*4+1]=o[1],n[r*4+2]=o[2],n[r*4+3]=255}let s=new ks(n,i,i);return s.wrapS=s.wrapT=Dn,s.magFilter=yn,s.minFilter=ti,s.generateMipmaps=!0,s.anisotropy=8,t&&(s.colorSpace=rn),s.needsUpdate=!0,s};function pu(i,e,t){return Ec(i,(n,s)=>{let r=e[s*i+(n+i-1)%i],o=e[s*i+(n+1)%i],a=e[(s+i-1)%i*i+n],l=e[(s+1)%i*i+n],c=(r-o)*t,h=(a-l)*t,u=127.5/Math.hypot(c,h,1);return[127.5+c*u,127.5+h*u,127.5+u]})}var tp=(i,e)=>Ec(i,e);function Ac(i,e,t,n,s){let r=new Float32Array(i*i),o=new Float32Array(i*i);for(let c=0;c<i*i;c++){let h=e(c%i/i,(c/i|0)/i);r[c]=h[0],o[c]=h[1]}let a=Ec(i,(c,h,u)=>{let f=Math.max(0,Math.min(255,t(r[u],o[u])*255));return[f,f,f]},!0),l=Ec(i,(c,h,u)=>[0,Math.max(0,Math.min(255,n(r[u],o[u])*255)),0]);return{map:a,normalMap:pu(i,r,s),roughnessMap:l}}var np=()=>As("asphalt",()=>Ac(256,(i,e)=>{let t=os(i,e,48,3,2),n=os(i,e,4,9,3),s=Math.abs(os(i,e,3,21,4)-.47);return[t*.8-(s<.006?.35:0),n]},(i,e)=>.7+i*.3+(e-.45)*.28,(i,e)=>.95-e*.3,2.2)),ip=()=>As("paving",()=>Ac(256,(i,e)=>{let t=i*4,n=e*4,s=t%1,r=n%1,o=Math.min(s,r,1-s,1-r),a=rs(t|0,n|0,5);return[Math.min(1,o*26)*.9+os(i,e,32,4,2)*.16+a*.05,a*.5+os(i,e,5,8,3)*.6]},(i,e)=>.62+Math.min(1,i)*.26+(e-.5)*.14,(i,e)=>.82-e*.2,2.4)),sp=()=>As("plaster",()=>Ac(128,(i,e)=>[os(i,e,24,6,3),os(i,e,3,2,3)],(i,e)=>.88+i*.08+(e-.45)*.16,(i,e)=>.72+i*.24,1.1)),na=()=>As("turf",()=>Ac(256,(i,e)=>[os(i,e,40,12,3),os(i,e,4,14,4)],(i,e)=>.5+i*.5+(e-.45)*.5,()=>.95,2.6)),xt={navy:"#062f5e",blue:"#35a2db",yellow:"#ffe100",magenta:"#de087c",green:"#96be2a",orange:"#f58220",white:"#ffffff"},Nv=[[xt.yellow,xt.magenta,xt.green,xt.blue,xt.navy],[xt.blue,xt.yellow,xt.orange,xt.magenta,xt.navy],[xt.green,xt.yellow,xt.blue,xt.magenta,xt.navy],[xt.magenta,xt.orange,xt.yellow,xt.blue,xt.navy],[xt.orange,xt.yellow,xt.magenta,xt.blue,xt.navy]];function bc(i,e,t,n,s,r,o){i.fillStyle=r;for(let a=0,l=0;a<=s;a+=o*.5,l++)for(let c=l%2*o/2;c<n+o;c+=o){let h=o*.5*(a/s);h>.5&&(i.beginPath(),i.arc(e+c,t+a,h,0,7),i.fill())}}var rp={olas(i,e,t,n,s,r,o){let a=d=>d.in(0,6.28),l=o.in(4.5,7.5),c=s*o.in(.3,.5),h=a(o),u=o()<.5?-1:1;bc(i,0,n-s*1.4,e,s*1.9,r[3],s*.15);let f=(t-n)/5.4;r.forEach((d,m)=>{i.fillStyle=d,i.beginPath(),i.moveTo(0,t);for(let v=0;v<=90;v++){let p=v/90;i.lineTo(p*e,n+m*f*(1+.25*Math.sin(p*5+m))+Math.sin(u*p*l+h+m*.25)*c+Math.sin(p*l*1.8+h*2+m*.45)*c*.25)}i.lineTo(e,t),i.fill()})},mosaico(i,e,t,n,s,r,o){let a=Math.max(5,Math.round(e/s/.92)),l=e/a,c=n-l*.9,h=Math.ceil((t-c)/l),u=[...r,xt.white];for(let f=0;f<a;f++)for(let d=0;d<h;d++){if(d<2&&Bn(f*.9,d*2,o.seed)>(d?.72:.42))continue;let m=f*l,v=c+d*l,[p,g,x]=o.shuffle(u),S=o.int(0,7),y=o.int(0,3);i.save(),i.beginPath(),i.rect(m-.5,v-.5,l+1,l+1),i.clip(),i.translate(m+l/2,v+l/2),i.rotate(y*Math.PI/2),i.translate(-l/2,-l/2),i.fillStyle=p,i.fillRect(-1,-1,l+2,l+2),i.fillStyle=g;let b=(E,_,M)=>{i.beginPath(),i.arc(E,_,M,0,7),i.fill()};if(S===0)b(0,0,l);else if(S===1)b(l/2,l/2,l*.4),i.fillStyle=x,b(l/2,l/2,l*.18);else if(S===2)for(let[E,_]of[[1,g],[.75,p],[.5,x],[.25,p]])i.fillStyle=_,b(0,0,l*E);else if(S===3)i.beginPath(),i.moveTo(0,0),i.lineTo(l,0),i.lineTo(0,l),i.fill();else if(S===4)for(let E=0;E<4;E++)for(let _=0;_<4;_++)(E+_)%2&&i.fillRect(E*l/4,_*l/4,l/4+.5,l/4+.5);else if(S===5)for(let E=0;E<4;E++)i.fillRect(0,E*l/4,l,l/8);else S===6?(b(l/2,0,l/2),i.fillStyle=x,b(l/2,l,l/2)):bc(i,0,0,l,l,g,l/5);i.restore()}},relieve(i,e,t,n,s,r,o){bc(i,0,n-s*1.1,e,s*1.6,r[0],s*.15),i.save(),i.beginPath(),i.moveTo(0,t);let a=o.in(0,6);for(let c=0;c<=80;c++)i.lineTo(c/80*e,n+Math.sin(c/80*5+a)*s*.3);i.lineTo(e,t),i.clip(),i.fillStyle=r[4],i.fillRect(0,0,e,t);let l=[r[3],xt.white,r[1],r[0],r[2],r[4],r[3],r[0]];for(let c=0;c<4;c++){let h=e*(c+o.in(.1,.9))/4,u=o.in(n+s*.3,t),f=o.int(0,9999),d=s*o.in(1.5,2.4);for(let m=0;m<9;m++){let v=d*(1-m/9);i.fillStyle=l[(m+c)%l.length],i.beginPath();for(let p=0;p<=100;p++){let g=p/100*6.2832,x=v*(.72+.6*Bn(Math.cos(g)*1.3+5+m*.05,Math.sin(g)*1.3+5,f));i.lineTo(h+Math.cos(g)*x*1.35,u+Math.sin(g)*x)}i.fill()}}i.restore()},corrientes(i,e,t,n,s,r,o){let a=o.int(0,9999),l=Math.round(e/s*15);i.lineCap="round";for(let c=0;c<l*2;c++){let h=o.in(-.1,1.05)*e,u=n+Math.pow(o(),.8)*(t-n+s*.4),f=Math.floor(Bn(h/e*3.2,u/t*4,a+3)*6.4);i.strokeStyle=[...r,xt.magenta,xt.yellow][f%7],i.lineWidth=s*o.in(.035,.12),i.beginPath(),i.moveTo(h,u);for(let d=0;d<46;d++){let m=(Bn(h/s*.32,u/s*.42,a)-.5)*3.4;if(h+=Math.cos(m)*s*.06,u+=Math.sin(m)*s*.06,u<n-s*.75)break;i.lineTo(h,u)}i.stroke()}},tropico(i,e,t,n,s,r,o){let a=i.createLinearGradient(0,n-s*.2,0,t),l=o.pick([[xt.yellow,xt.orange,xt.magenta],[xt.blue,"#8fd3f5",xt.yellow],[xt.magenta,"#ff7a3c",xt.yellow]]);l.forEach((m,v)=>a.addColorStop(v/2,m)),bc(i,0,n-s*1.2,e,s*1.25,l[0],s*.15),i.fillStyle=a,i.fillRect(0,n-1,e,t);let c=o.in(.3,.75)*e,h=s*o.in(.75,1.05),u=n+(t-n)*.42;i.fillStyle=xt.white,i.beginPath(),i.arc(c,u,h,0,7),i.fill();let f=o.int(0,9999);[xt.blue,xt.green,"#0e5aa0",xt.navy].forEach((m,v)=>{i.fillStyle=m,i.beginPath(),i.moveTo(0,t);for(let p=0;p<=120;p++){let g=p/120;i.lineTo(g*e,n+(t-n)*(.42+v*.16)-(Ts(g*(3+v),v*7,f)-.4)*s*1.8)}i.lineTo(e,t),i.fill()});let d=(m,v,p,g)=>{i.strokeStyle=i.fillStyle=g,i.lineWidth=p*.07,i.lineCap="round";let x=o.in(-.25,.25)*p;i.beginPath(),i.moveTo(m,v),i.quadraticCurveTo(m+x*.2,v-p*.5,m+x,v-p),i.stroke();for(let S=0;S<11;S++){let y=-Math.PI*(S/10)+o.in(-.1,.1),b=p*o.in(.5,.68),E=m+x+Math.cos(y)*b,_=v-p+Math.sin(y)*b*.62+b*.42;i.beginPath(),i.moveTo(m+x,v-p),i.quadraticCurveTo(m+x+Math.cos(y)*b*.55,v-p+Math.sin(y)*b*.9-p*.05,E,_),i.quadraticCurveTo(m+x+Math.cos(y)*b*.45,v-p+Math.sin(y)*b*.78+p*.015,m+x,v-p),i.fill()}};for(let m=0;m<7;m++)d(e*(m+o.in(.15,.85))/7,t+s*.1,s*o.in(1.1,1.9),m%2?"#04224a":xt.navy)}},ea=Object.keys(rp);function Rc(i,e,t,n,s,r){let o=ta(r);o.seed=r%997;let a=ea[r%ea.length];i.save(),rp[a](i,e,t,n,s,o.pick(Nv),o),i.restore()}function op(i,e,t,n,s){let r=new Map,o=(p,g)=>Math.round(p*512)+"_"+Math.round(g*512),a=(p,g)=>p<0||g<0||p>=e||g>=t?-1:i[g*e+p],l=(p,g)=>{let x=o(...p);r.has(x)||r.set(x,[]),r.get(x).push([p,g])};for(let p=-1;p<t;p++)for(let g=-1;g<e;g++){let x=a(g,p),S=a(g+1,p),y=a(g+1,p+1),b=a(g,p+1),E=x>n|(S>n)<<1|(y>n)<<2|(b>n)<<3;if(!E||E===15)continue;let _=(O,k)=>(n-O)/(k-O),M=[g+_(x,S),p],A=[g+1,p+_(S,y)],R=[g+_(b,y),p+1],I=[g,p+_(x,b)];({1:[[M,I]],2:[[A,M]],3:[[A,I]],4:[[R,A]],5:[[M,I],[R,A]],6:[[R,M]],7:[[R,I]],8:[[I,R]],9:[[M,R]],10:[[A,M],[I,R]],11:[[A,R]],12:[[I,A]],13:[[M,A]],14:[[I,M]]})[E].forEach(O=>l(...O))}let c=[];for(;r.size;){let[p,g]=r.entries().next().value,x=[],S=g[0][0],y=p;for(let b=0;b<2e4;b++){let E=r.get(y);if(!E)break;let _=E.pop();if(E.length||r.delete(y),x.push(S),S=_[1],y=o(...S),y===p)break}x.length>7&&c.push(x)}let h=p=>p.map((g,x)=>{let S=p[(x+p.length-1)%p.length],y=p[(x+1)%p.length];return new ge(...s((S[0]+g[0]*2+y[0])/4,(S[1]+g[1]*2+y[1])/4))}),u=c.map(h).map(p=>({p,a:Kn.area(p)})),f=u.reduce((p,g)=>Math.abs(g.a)>Math.abs(p)?g.a:p,0),d=Math.sign(f),m=u.filter(p=>p.a*d>.012).map(p=>({shape:new hn(p.p),p:p.p})),v=(p,g)=>{let x=!1;for(let S=0,y=g.length-1;S<g.length;y=S++)g[S].y>p.y!=g[y].y>p.y&&p.x<(g[y].x-g[S].x)*(p.y-g[S].y)/(g[y].y-g[S].y)+g[S].x&&(x=!x);return x};return u.filter(p=>p.a*d<-.012).forEach(p=>{let g=m.find(x=>v(p.p[0],x.p));g&&g.shape.holes.push(new Si(p.p))}),m.map(p=>p.shape)}function ap(){let i=new yi,e=(t,n,s,r,o,a,l,c="#fff")=>{let h=new at(new nn(t,n,s),new Dt({color:new ze(c).multiplyScalar(l)}));return h.position.set(r,o,a),h.lookAt(0,0,0),i.add(h),h};return i.add(new at(new Zt(30,32,16),new Dt({color:new ze(.62,.65,.7),side:Wt}))),e(11,7,.2,-9,13,9,7),e(2.2,14,.2,15,2,6,5,"#e8f3ff"),e(2,12,.2,-16,0,4,3.2,"#fff4e2"),e(9,2,.2,5,15,-6,4),e(16,16,.2,0,-14,4,.75,"#dfeaf5"),i}function lp(i){let e="shadowmap_pars_fragment",t=mt[e],n="float getShadow( sampler2D shadowMap",s=t.lastIndexOf(n);if(s<0)return!1;let r=t.indexOf("{",s),o=1,a=r+1;for(;o&&a<t.length;)t[a]==="{"&&o++,t[a]==="}"&&o--,a++;let l=`{
    shadowCoord.xyz /= shadowCoord.w; shadowCoord.z += shadowBias;
    if ( shadowCoord.x < 0. || shadowCoord.x > 1. || shadowCoord.y < 0. || shadowCoord.y > 1. || shadowCoord.z > 1. ) return 1.;
    vec2 px = 1. / shadowMapSize; const int TB = JP_B, TS = JP_S; float bias = .15 / shadowRadius; float phi = 6.2832 * fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( .06711056, .00583715 ) ) ) );
    float sum = 0., n = 0., search = shadowRadius * .055;
    for ( int i = 0; i < TB; i ++ ) { float f = float( i ), r = sqrt( ( f + .5 ) / float( TB ) ), a = f * 2.39996 + phi; float z = textureLod( shadowMap, shadowCoord.xy + vec2( cos( a ), sin( a ) ) * r * search * px, 0. ).r; if ( z < shadowCoord.z - r * search * bias ) { sum += z; n += 1.; } }
    if ( n < .5 ) return 1.;
    float pen = clamp( ( shadowCoord.z - sum / n ) * shadowRadius, 1.3, search ), lit = 0.;
    for ( int i = 0; i < TS; i ++ ) { float f = float( i ), r = sqrt( ( f + .5 ) / float( TS ) ), a = f * 2.39996 + phi; lit += step( shadowCoord.z - r * pen * bias, textureLod( shadowMap, shadowCoord.xy + vec2( cos( a ), sin( a ) ) * r * pen * px, 0. ).r ); }
    return mix( 1., lit / float( TS ), shadowIntensity );
  }`;return mt[e]=`#ifndef JP_S
#define JP_S ${i}
#define JP_B 10
#endif
`+t.slice(0,r)+l+t.slice(a),Uv(e),!0}function Uv(i){let e=mt,t="lights_fragment_begin",n="uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];",s=e[t].indexOf("#pragma unroll_loop_start",e[t].indexOf("DirectionalLight directionalLight;")),r=e[t].indexOf("#pragma unroll_loop_end",s)+23;e[i]=e[i].replace(n,`
    #if NUM_DIR_LIGHT_SHADOWS == 3
      uniform sampler2DShadow directionalShadowMap[ 3 ];
      float layer( sampler2DShadow m, vec4 c, vec2 size, float bias ) {
        vec3 p = c.xyz / c.w; vec2 e = min( p.xy, 1. - p.xy ); float b = min( e.x, e.y ); p.z += bias; if ( b <= 0. || p.z >= 1. ) return 1.;
        vec2 uv = p.xy * size, base = floor( uv + .5 ), s = uv + .5 - base, px = 1. / size; base = ( base - .5 ) * px;
        vec3 wx = vec3( 4. - 3. * s.x, 7., 1. + 3. * s.x ), wy = vec3( 4. - 3. * s.y, 7., 1. + 3. * s.y ), ox = vec3( ( 3. - 2. * s.x ) / wx.x - 2., ( 3. + s.x ) / 7., s.x / wx.z + 2. ) * px.x, oy = vec3( ( 3. - 2. * s.y ) / wy.x - 2., ( 3. + s.y ) / 7., s.y / wy.z + 2. ) * px.y;
        #define JT( i, j ) wx[ i ] * wy[ j ] * textureLod( m, vec3( base + vec2( ox[ i ], oy[ j ] ), p.z ), 0. )
        float r = ( JT( 0, 0 ) + JT( 1, 0 ) + JT( 2, 0 ) + JT( 0, 1 ) + JT( 1, 1 ) + JT( 2, 1 ) + JT( 0, 2 ) + JT( 1, 2 ) + JT( 2, 2 ) ) / 144.;
        return mix( 1., r, smoothstep( 0., .06, b ) );
      }
    #else
      ${n}
    #endif`);let o=a=>`layer( directionalShadowMap[ ${a} ], vDirectionalShadowCoord[ ${a} ], directionalLightShadows[ ${a} ].shadowMapSize, directionalLightShadows[ ${a} ].shadowBias )`;e[t]=e[t].slice(0,s)+`
    #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS == 3
      directionalLight = directionalLights[ 0 ]; getDirectionalLightInfo( directionalLight, directLight );
      if ( receiveShadow && dot( geometryNormal, directLight.direction ) > 0. ) directLight.color *= ${o(0)} * ${o(1)} * ${o(2)};
      RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
    #else
    `+e[t].slice(s,r)+`
    #endif
`+e[t].slice(r)}function Cc(i,e,t){let n=i.shadow,s=n.map=new on(e,t),r=s.depthTexture=new jn(e,t,Hn);return r.format=vi,r.compareFunction=qo,r.minFilter=r.magFilter=yn,n.mapSize.set(e,t),i.castShadow=!0,n.autoUpdate=!1,i}var j={navy:"#062f5e",blue:"#35a2db",yellow:"#ffe100",magenta:"#de087c",green:"#96be2a",white:"#ffffff"},Pc=856,hp=471,vu=document.documentElement.dataset.base||"",sa=vu+"assets/img/",mu=new Map;function Ae(i,e={}){let t=i+JSON.stringify(e);return mu.has(t)||mu.set(t,new Ht({color:i,roughness:.55,metalness:0,...e})),mu.get(t)}var Fv={},ra=(i,e)=>Fv[i]||=e(),gt=()=>ra("steel",()=>new Ht({color:"#c3ccd4",metalness:1,roughness:.34,roughnessMap:Tc(),bumpMap:Tc(),bumpScale:.25})),Hi=()=>ra("alu",()=>new Ht({color:"#e6ebef",metalness:.9,roughness:.42,bumpMap:Tc(3),bumpScale:.3})),js=()=>ra("wood",()=>new tn({map:fu(),roughness:.6,bumpMap:fu(),bumpScale:.6,clearcoat:.25,clearcoatRoughness:.5})),di=i=>ra("p"+i,()=>new tn({color:i,roughness:.42,clearcoat:.7,clearcoatRoughness:.22,bumpMap:ep(6),bumpScale:.12})),Jt=i=>ra("l"+i,()=>new tn({color:i,roughness:.28,clearcoat:1,clearcoatRoughness:.06})),up=i=>new tn({map:i,roughness:.9,specularIntensity:.2,bumpMap:Qf(16),bumpScale:.9}),zt=(i,e={})=>new tn({map:i,roughness:.8,specularIntensity:.12,side:Lt,shadowSide:Lt,...e}),Or=(i="#dff3ff",e=.3)=>new tn({color:i,transparent:!0,opacity:e,roughness:.04,clearcoat:1,side:Lt,depthWrite:!1,forceSinglePass:!0});function We(i,e,t=0,n=0,s=0){let r=new at(i,e);return r.position.set(t,n,s),r.castShadow=r.receiveShadow=!0,r}var be=(i,e,t,n,s,r,o,a=Math.min(i,e,t)*.12)=>We(new Mc(i,e,t,3,a),n,s,r,o),_t=(i,e,t,n,s,r,o=i,a=32)=>We(new en(i,o,e,a),t,n,s,r),kn=(i,e,t,n,s,r,o=1,a=1)=>We(new Ct(i,e,o,a),t,n,s,r);function qt(i,e,t,n,s=8){let r=new F(...i),o=new F(...e),a=o.clone().sub(r),l=We(new en(t,t,a.length(),s),n);return l.position.copy(r).addScaledVector(a,.5),l.quaternion.setFromUnitVectors(new F(0,1,0),a.normalize()),l}function as(i,e=[]){i.updateWorldMatrix(!0,!0);let t=i.matrixWorld.clone().invert(),n=new Map,s=new Set,r=new Et;(function o(a){if(e.includes(a)||(a.children.forEach(o),!a.isMesh||a.isInstancedMesh||[a.material].flat().some(c=>c.transparent)))return;s.add(a);let l=a.geometry.groups;(Array.isArray(a.material)?l.map(c=>[a.material[c.materialIndex],c]):[[a.material,null]]).forEach(([c,h])=>{let u=[c.uuid,a.castShadow,a.receiveShadow].join();n.has(u)||n.set(u,{m:c,l:[]}),n.get(u).l.push([a,h])})})(i);for(let{m:o,l:a}of n.values()){let l=["position","normal","uv",...o.vertexColors?["color"]:[]],c=Sc(a.map(([u,f])=>{let d=u.geometry,m=d.attributes.position.count,v=new Bt;for(let g of l)v.setAttribute(g,d.attributes[g]?d.attributes[g].clone():new Ln(new Float32Array(m*2),2));let p=d.index?Array.from(d.index.array):[...Array(m).keys()];return v.setIndex(f?p.slice(f.start,f.start+f.count):p),v.applyMatrix4(r.multiplyMatrices(t,u.matrixWorld))})),h=We(c,o);h.castShadow=a[0][0].castShadow,h.receiveShadow=a[0][0].receiveShadow,i.add(h)}for(let o of s)for(let a of[...o.children])s.has(a)||i.attach(a);return s.forEach(o=>o.removeFromParent()),i}function Pt(...i){let e=new tt;return e.add(...i.flat()),e}var ft=(i,e=0,t=0,n=0,s=0,r=0,o=0)=>(i.position.set(e,t,n),i.rotation.set(s,r,o),i),yu=8,dp=i=>{yu=i};function Rt(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new Gs(n);return s.colorSpace=rn,s.anisotropy=yu,s}var Ov=new Lo().setOptions({imageOrientation:"flipY",premultiplyAlpha:"none"}),gu=new Map,fp=()=>{},pp=i=>{fp=i};function oa(i,e){let t=i+(e||"");if(gu.has(t))return gu.get(t);let n=new Mn;return n.flipY=!1,Ov.load(sa+i,s=>{n.image=s,e&&Mu(n,e),n.needsUpdate=!0,fp(n)}),n.colorSpace=rn,n.anisotropy=yu,gu.set(t,n),n}function Mu(i,e){if(!i.image)return;let t=i.image.width/i.image.height;i.repeat.set(Math.min(1,e/t),Math.min(1,t/e)),i.offset.set((1-i.repeat.x)/2,(1-i.repeat.y)/2)}function Tn(i,e,t,n,s=j.white,r){let o=n/Pc;i.save(),i.translate(e,t),i.scale(o,-o);for(let a of cu){i.beginPath();for(let l of[a.p,...a.h]){for(let c=0;c<l.length;c+=2)i[c?"lineTo":"moveTo"](l[c],l[c+1]);i.closePath()}i.fillStyle=r||(a.c==="white"?s:{magenta:j.magenta,yellow:j.yellow,green:j.green,cyan:j.blue}[a.c]),i.fill("evenodd")}i.restore()}function Su(){return cu.map(i=>{let e=n=>{let s=[];for(let r=0;r<n.length;r+=2)s.push(new ge(n[r],n[r+1]));return s},t=new hn(e(i.p));return t.holes=i.h.map(n=>new Si(e(n))),{color:i.c,shape:t}})}function Br(i,e,t,n,s,r,o,a=1){i.fillStyle=r;for(let l=0,c=0;l<s+o;l+=o*.5,c++)for(let h=c%2*o/2;h<n+o;h+=o){let u=a>0?l/s:1-l/s,f=o*.52*Math.max(0,Math.min(1,u));f>.4&&(i.beginPath(),i.arc(e+h,t+l,f,0,7),i.fill())}}function mp(i,e,t,n,s,r,o,a=0){s.forEach((l,c)=>{i.fillStyle=l,i.beginPath(),i.moveTo(0,t);for(let h=0;h<=60;h++){let u=h/60,f=u*e;i.lineTo(f,n+c*r*(1+.25*Math.sin(u*5+c))+Math.sin(u*6.3+a+c*.22)*o+Math.sin(u*11+a*2+c*.4)*o*.25)}i.lineTo(e,t),i.fill()})}var cp=[["#ffffff",[j.yellow,j.magenta,j.navy,j.blue]],[j.yellow,[j.magenta,"#ffffff",j.blue,j.navy]],[j.magenta,[j.yellow,j.green,"#ffffff",j.navy]],[j.navy,[j.blue,"#ffffff",j.yellow,j.magenta]],[j.green,[j.navy,j.yellow,"#ffffff",j.magenta]],[j.blue,["#ffffff",j.navy,j.yellow,j.magenta]]],xu=new Map;function dn(i=1,e=0,t=null){let n=[i,e,t].join();if(xu.has(n))return xu.get(n);let s=i>=1?1024:Math.round(1024*i),r=Math.round(s/i),o=Rt(s,r,(a,l,c)=>{let[h,u]=cp[e%cp.length],f=Math.min(l,c);if(a.fillStyle=h,a.fillRect(0,0,l,c),Br(a,0,0,l,c*.4,u[0],f/22,-1),Rc(a,l,c,c*.34,f/3.1,[240,101,502,13,84,60][e%6]+Math.round(i*100)*5),t){let d=Math.min(l*.78,c*1.1),m=d*hp/Pc;a.fillStyle=j.navy,a.beginPath(),a.roundRect(l/2-d*.56,c*t-m*.66,d*1.12,m*1.32,d*.06),a.fill(),Tn(a,l/2,c*t,d)}});return xu.set(n,o),o}var ia=null,_u=new Map;function Bv(i){return ia||(ia=new Map),ia.has(i)||ia.set(i,Su().map(({color:e,shape:t})=>({color:e,geo:jf(new Sn(t,{depth:i,bevelEnabled:!0,bevelThickness:4,bevelSize:3,bevelOffset:-3,bevelSegments:2,curveSegments:1}),.6)}))),ia.get(i)}function ki(i,{depth:e=46,side:t="#dfe6ec",halo:n="#bfe6ff",metal:s=.6}={}){let r=new tt,o=new tt,a=i/Pc,l={},c=new Ht({color:t,metalness:s,roughness:.35});for(let{color:m,geo:v}of Bv(e)){let p={white:"#ffffff",magenta:j.magenta,yellow:j.yellow,green:j.green,cyan:j.blue}[m];l[m]||=new Ht({color:p,emissive:p,emissiveIntensity:0,roughness:.35}),o.add(We(v,[l[m],c]))}o.scale.setScalar(a),r.add(o);let h=i*1.5,u=h*.75;_u.has(n)||_u.set(n,Rt(384,288,(m,v,p)=>{let g=v/1.5;m.shadowColor=n;for(let x of[45,25,12])m.shadowBlur=x,m.globalAlpha=.75,Tn(m,v/2,p/2,g,n,n)}));let f=new Dt({map:_u.get(n),transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}),d=new at(new Ct(h,u),f);return d.position.z=-.03,r.add(d),r.userData={inner:o,k:a,halo:d,glow(m,v=1){f.opacity=m/Math.sqrt(v),d.visible=m>.01;for(let p in l)l[p].emissiveIntensity=m*v*(p==="white"?.9:.3)}},r.userData.glow(0),r}function zr(i,e=1.5){let t=new tt,n=di(j.navy),s=di("#f4f7f9"),r=Ae("#0a1626",{roughness:.6}),o=Ae("#1a2532",{roughness:.8}),a=Math.min(i*.12,1.25),l=i-a*2,c=e/1.5;t.add(be(l+.1,e*.46,1.5,s,0,e*.25,-.1,.12*c),be(l+.1,e*.3,1.5,n,0,-e*.36,-.1,.12*c),be(l,e*.4,.9,r,0,-e*.08,-.45,.02)),t.add(be(l*.985,e*.012,1.3,o,0,e*.485,-.1,.005),be(l+.08,e*.02,.02,o,0,e*.09,.655,.005));for(let b of[-.02,-.075])t.add(qt([-l/2,e*b,.16],[l/2,e*b,.16],.022*c+.008,gt(),16));let h=be(l,e*.045,.012,o,0,e*.045,.13,.004);t.add(h);let u=Math.max(4,Math.round(l/(.55*c)));for(let b=0;b<u;b++){let E=_t(.055*c,.16*c,o,(b+.5-u/2)*l/u,-e*.17,.22,.055*c,16);E.rotation.z=Math.PI/2,t.add(E)}let f=new at(new nn(l*.97,e*.014,.012),new Dt({color:"#bfeaff"}));f.position.set(0,e*.115,.652),t.add(f);for(let b of[-1,1]){let E=b*(i/2-a/2);t.add(be(a,e,1.75,b<0?n:s,E,0,-.05,.17*c),be(a*.9,e*.03,.02,b<0?di(j.blue):n,E,-e*.33,.83,.005));for(let _=0;_<5;_++)t.add(be(a*.5,e*.012,.015,o,E,-e*(.385+_*.022),.81-_*.004,.003))}let d=["#00a0dc",j.magenta,j.yellow,"#16181d"],m=[.8,.62,.9,.5];t.add(be(a*.76,e*.86,.06,r,i/2-a/2,e*.02,.81,.05*c)),d.forEach((b,E)=>{let _=e*.33-E*e*.19,M=i/2-a/2,A=a*.64;t.add(We(new wr(e*.062,A-e*.124,6,20).rotateZ(Math.PI/2),Or("#f2fbff",.28),M,_,.86)),t.add(We(new wr(e*.05,Math.max(.01,(A-e*.124)*m[E]),6,20).rotateZ(Math.PI/2),Jt(b),M-(A-e*.124)*(1-m[E])/2,_,.86))});let v=Math.min(a*.78,e*.9),p=new at(new Ct(v,v*hp/Pc),new Dt({transparent:!0,map:Rt(512,282,(b,E,_)=>Tn(b,E/2,_/2,E*.98))}));p.position.set(-i/2+a/2,e*.24,.835),t.add(p);let g=Rt(256,150,(b,E,_)=>{b.fillStyle="#0b2740",b.fillRect(0,0,E,_),d.forEach((M,A)=>{b.fillStyle=M==="#16181d"?"#e9eef2":M,b.fillRect(24,26+A*27,200*m[A],15)})});t.add(be(a*.62,a*.38,.05,o,-i/2+a/2,-e*.12,.82,.03*c));let x=new at(new Ct(a*.54,a*.31),new Dt({map:g}));x.position.set(-i/2+a/2,-e*.12,.85),t.add(x);let S=Pt(be(e*.5,e*.42,.5,n,0,0,0,.06*c),be(e*.5,e*.07,.52,Jt(j.yellow),0,e*.1,0,.02),be(e*.3,e*.05,.3,o,0,e*.22,-.05,.02));d.forEach((b,E)=>S.add(be(e*.075,e*.08,.03,Jt(b==="#16181d"?"#e9eef2":b),(E-1.5)*e*.105,-e*.06,.255,.01)));let y=new at(new Ct(e*.46,e*.05),new Dt({color:"#a9e6ff",transparent:!0,opacity:.8}));return y.position.set(0,-e*.2,.256),S.add(y),S.position.set(0,e*-.02,.34),t.add(S),t.userData={head:S,beam:y,range:l/2-e*.3,w:i,h:e},t}function aa(i,e,t,n=10){let s=new Ct(i,1,n,e),r=We(s,t);return r.frustumCulled=!1,r}var fn=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,fi=i=>1-Math.pow(1-i,4),Ke=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Kt=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-t*n));function zv(){let t=[],n=[],s=[],r=new ze("#2f6b1f"),o=new ze("#79b23a"),a=new ze("#b9d97a"),l=new ze;for(let u=0;u<17;u++){let f=u/16,d=u*2.39996+.5,m=Math.cos(d),v=Math.sin(d),p=.98-f*.42+u%3*.05,g=.1+f*.62,x=.35+f*.95,S=.085+u%4*.008,y=t.length/3,b=.02+f*.07,E=.33;for(let _=0;_<=16;_++){let M=_/16,A=g+x*M*M,R=Math.max(0,(M-.26)/.74),I=.009*(1-M)+S*Math.pow(Math.sin(Math.PI*Math.pow(R,.8)),.8);_&&(b+=Math.sin(A)*p/16,E+=Math.cos(A)*p/16);for(let O=-2;O<=2;O++){let k=O/2,P=Math.abs(k)*I*.38,V=b-Math.cos(A)*P,Y=E+Math.sin(A)*P;if(t.push(m*V-v*k*I,Y,v*V+m*k*I),l.copy(r).lerp(o,.15+M*.5+u%3*.14),O||l.lerp(a,.55),n.push(l.r,l.g,l.b),_<16&&O<2){let B=y+_*5+O+2;s.push(B,B+5,B+1,B+1,B+5,B+6)}}}}let c=new Bt;c.setAttribute("position",new ot(t,3)),c.setAttribute("color",new ot(n,3)),c.setIndex(s),c.computeVertexNormals();let h=We(new Fi([[0,0],[.145,0],[.16,.015],[.205,.34],[.222,.345],[.226,.385],[.2,.39],[.192,.33]].map(u=>new ge(...u)),40),Ae("#ffffff",{roughness:.4,side:Lt}));return Pt(h,_t(.196,.02,Ae("#4a3423",{roughness:1}),0,.335,0),We(c,new Ht({vertexColors:!0,roughness:.5,side:Lt,shadowSide:Lt})))}var gp=(i,e,t,n=!1)=>We(new bi(new Mi(i.map(s=>new F(...s)),n),40,e,8,n),t);function Hv(i,e,t){let n=new Mi(e.map(([l,c])=>new F(0,l,c))),s=50,r=new Ct(i,1,1,s),o=r.attributes.position,a=new F;for(let l=0;l<=s;l++){n.getPointAt(l/s,a);for(let c=0;c<2;c++)o.setXYZ(l*2+c,c?i/2:-i/2,a.y,a.z)}return r.computeVertexNormals(),We(r,t)}var xp={"gran-formato"(){let i=zr(4.1,.95);i.position.y=2.35;let e=[-1,1].flatMap(r=>[be(.16,1.9,.16,Ae(j.navy),r*1.6,.98,-.1),be(.2,.12,1.3,Ae(j.navy),r*1.6,.08,0)]),t=Hv(2.7,[[2.2,.2],[2.16,.55],[1.8,.74],[1.1,.76],[.45,.8],[.16,.98],[.08,1.3],[.07,1.75]],zt(dn(2.7/3.2,0))),n=_t(.2,3,Ae("#fff"),0,1.2,-.5);n.rotation.z=Math.PI/2;let s=Pt(i,e,t,n);return s.userData.moving=[i.userData.head],s.userData.tick=r=>{i.userData.head.position.x=Math.sin(r*1.6)*i.userData.range},s},lona(){let i=new tt;i.add(be(4.1,2.05,.16,Ae(j.navy),0,2.3,0,.04),kn(3.94,1.9,zt(dn(2.07,1,.4)),0,2.3,.09)),i.add(_t(.11,1.4,gt(),0,.7,-.12),be(1,.1,.7,gt(),0,.06,-.1),be(4.3,.07,.5,gt(),0,1.2,.2));for(let e of[-1.4,0,1.4])i.add(qt([e,1.22,.1],[e,1.12,.75],.025,gt()),ft(be(.3,.1,.16,Ae("#1b2836")),e,1.15,.8,-.7));for(let e of[-1.92,1.92])for(let t of[1.42,3.18])i.add(ft(We(new Un(.04,.016,8,16),gt()),e,t,.1));return i},viniles(){let e=new hn,t=.52,n=Ae("#141b24",{roughness:.8}),s=gt(),r=new tn({color:"#0d1c2e",roughness:.05,metalness:.2,clearcoat:1});e.moveTo(-1.95,.42),e.lineTo(-1.95,1.8),e.quadraticCurveTo(-1.93,2.12,-1.62,2.14),e.lineTo(.5,2.12),e.quadraticCurveTo(.86,2.1,1.06,1.82),e.lineTo(1.4,1.32),e.quadraticCurveTo(1.9,1.22,1.95,.92),e.lineTo(1.95,.42),e.lineTo(1.22+t,.42),e.absarc(1.22,.42,t,0,Math.PI,!1),e.lineTo(-1.2+t,.42),e.absarc(-1.2,.42,t,0,Math.PI,!1),e.closePath();let o=Rt(2048,1120,(d,m,v)=>{d.drawImage(dn(1.83,1).image,0,0,m,v);let p=x=>(x/3.9+.5)*m,g=x=>v-x/2.13*v;d.fillStyle=j.navy,d.beginPath(),d.roundRect(p(-1.72),g(1.93),m*.4,v*.42,40),d.fill(),Tn(d,p(-.94),g(1.48),m*.35),d.strokeStyle="rgba(4,20,42,.55)",d.lineWidth=5;for(let[x,S]of[[-.02,.98],[-.62,.02]])d.strokeRect(p(x),g(2),(S-x)/3.9*m,v*.7)});o.wrapS=o.wrapT=Dn,o.repeat.set(1/3.9,1/2.13),o.offset.set(.5,0);let a=new tn({map:o,roughness:.3,clearcoat:1,clearcoatRoughness:.08}),l=new tt;l.add(We(new Sn(e,{depth:1.44,bevelSize:.07,bevelThickness:.11,bevelSegments:6,curveSegments:20}),[a,Jt(j.yellow)],0,0,-.72),be(3.7,.75,1.3,n,0,.82,0,.05));let c=new hn;c.moveTo(.08,1.32),c.lineTo(.08,1.9),c.lineTo(.6,1.9),c.quadraticCurveTo(.78,1.88,.88,1.72),c.lineTo(1.13,1.32),c.closePath();for(let d of[.84,-.86])l.add(We(new Sn(c,{depth:.02,bevelEnabled:!0,bevelSize:.015,bevelThickness:.008,bevelSegments:1}),r,0,0,d));let h=be(.04,.7,1.36,r,1.3,1.62,0,.02);h.rotation.z=.6,l.add(h,be(.02,.5,1.1,r,-2.02,1.55,0,.01));for(let d of[-1.2,1.22])for(let m of[-1,1]){let v=new tt,p=We(new Un(.33,.115,18,44),Ae("#15181c",{roughness:.92})),g=_t(.25,.16,Hi(),0,0,0,.25,40);p.scale.z=1.25,g.rotation.x=Math.PI/2,v.add(p,g,ft(_t(.2,.02,n,0,0,0),0,0,.085,Math.PI/2));for(let x=0;x<5;x++){let S=x*1.2566;v.add(ft(be(.065,.22,.03,s),Math.sin(S)*.11,Math.cos(S)*.11,.1,0,0,-S))}v.add(ft(_t(.05,.04,s),0,0,.11,Math.PI/2)),ft(v,d,.43,m*.74,0,m<0?Math.PI:0),v.userData.side=m,(l.userData.wheels||=[]).push(v),l.add(v)}let u=Ae("#ffffff",{emissive:"#fff3cc",emissiveIntensity:.7,roughness:.1}),f=Ae("#d3122b",{emissive:"#d3122b",emissiveIntensity:.35,roughness:.2});l.add(be(.18,.22,1.62,n,1.98,.5,0,.07),be(.05,.2,.8,n,2.03,.86,0,.03),be(.16,.2,1.6,n,-2,.5,0,.06),be(.02,.13,.42,Ae("#fff"),2.075,.52,0,.01));for(let d=0;d<4;d++)l.add(be(.03,.012,.76,s,2.055,.8+d*.04,0,.004));for(let d of[-1,1])l.add(be(.1,.17,.3,u,1.98,.92,d*.57,.05),be(.05,.42,.12,f,-2.02,1.12,d*.7,.02),be(.16,.2,.09,n,1.06,1.42,d*.98,.04),qt([1,1.36,d*.84],[1.05,1.38,d*.95],.02,n),be(.16,.035,.03,s,.16,1.16,d*.84,.012),be(.16,.035,.03,s,-.14,1.16,d*.84,.012),qt([-1.6,2.24,d*.6],[.3,2.24,d*.6],.025,s),qt([-1.4,2.12,d*.6],[-1.4,2.24,d*.6],.02,s),qt([.1,2.12,d*.6],[.1,2.24,d*.6],.02,s));for(let d of[-1.2,-.5,.1])l.add(qt([d,2.25,-.6],[d,2.25,.6],.02,s));return l},canvas(){let t=Rt(2200,1400,(h,u,f)=>{let d=h.createLinearGradient(0,0,0,f*.7);d.addColorStop(0,"#2b2a78"),d.addColorStop(.45,"#e0417a"),d.addColorStop(.8,"#ff9d3c"),d.addColorStop(1,"#ffe08a"),h.fillStyle=d,h.fillRect(0,0,u,f),h.fillStyle="#fff3c4",h.beginPath(),h.arc(u*.53,f*.45,f*.13,0,7),h.fill(),["#8a2f86","#54287f","#2a2166","#0f1d4a"].forEach((m,v)=>{h.fillStyle=m,h.beginPath(),h.moveTo(0,f);for(let p=0;p<=u;p+=12)h.lineTo(p,f*(.52+v*.12)-Math.abs(Math.sin(p*.0025*(1+v*.35)+v*2))*f*(.2-v*.035)-Math.sin(p*.013+v)*12);h.lineTo(u,f),h.fill()})}),n=new tt,s=Ae("#f3ead9",{roughness:.9}),r=3.5,o=2,a=.15;n.add(be(4.1,3.3,.14,s,0,1.65,-.72,.03),be(4.1,.16,.06,Ae("#fff"),0,.1,-.62,.015),be(4.1,.05,1.7,js(),0,.025,.1,.015)),[[-1.2,.98,1.55],[0,1.18,2],[1.2,.98,1.55]].forEach(([h,u,f])=>{let d=(y,b,E,_)=>{let M=t.clone();return M.repeat.set(b-y,_-E),M.offset.set(y,E),M.needsUpdate=!0,up(M)},m=(h-u/2+r/2)/r,v=(h+u/2+r/2)/r,p=(o-f)/2/o,g=1-p,x=.02,S=We(new nn(u,f,a),[d(v-x,v,p,g),d(m,m+x,p,g),d(m,v,g-x,g),d(m,v,p,p+x),d(m,v,p,g),Ae("#fff")],h,2.02,-.65+a/2+.02);n.add(S)}),n.add(qt([-1.7,3.2,-.2],[1.7,3.2,-.2],.025,Ae("#1b2836")));for(let h of[-1.2,0,1.2])n.add(ft(_t(.07,.2,Ae("#1b2836"),0,0,0,.09),h,3.12,-.22,.7),qt([h,3.2,-.2],[h,3.2,-.62],.018,Ae("#1b2836")));let l=Ae("#35a2db",{roughness:.95}),c=js();n.add(be(2.2,.26,.72,l,-.35,.3,.1,.1),be(2.2,.42,.2,l,-.35,.52,-.2,.09),be(.22,.42,.74,l,-1.42,.38,.1,.09),be(.22,.42,.74,l,.72,.38,.1,.09));for(let h of[-1.35,.65])for(let u of[-.15,.38])n.add(_t(.03,.16,c,h,.11,u,.02));return n.add(ft(be(.42,.36,.14,Ae(j.yellow,{roughness:.9}),0,0,0,.06),-.95,.56,.06,-.25,.15,.1),ft(be(.4,.34,.14,Ae(j.magenta,{roughness:.9}),0,0,0,.06),.3,.55,.06,-.25,-.2,-.12)),n.add(ft(zv(),1.55,.05,.02)),n},offset(){let i=new tt;for(let s=0;s<16;s++)i.add(ft(be(1.7,.035,1.25,Ae(["#fff","#fff",j.blue,"#fff",j.yellow,"#fff",j.magenta,"#fff"][s%8]),0,0,0,.008),-1,.04+s*.04,.35,0,Math.sin(s*2.1)*.06+.25));i.add(ft(kn(1.66,1.2,zt(dn(1.38,5,.42))),-1,.68,.35,-Math.PI/2,0,.25)),[[-.62,.5,2],[0,-.5,0],[.62,.5,3]].forEach(([s,r,o],a)=>i.add(ft(We(new nn(.72,2.1,.02),zt(dn(.34,o,a===1?.4:null))),-.55+s,1.72,-.75,0,r))),i.add(be(2.3,.64,.7,Ae("#fff"),-.55,.33,-.75));let e=Rt(800,620,(s,r,o)=>{s.fillStyle="#fff",s.fillRect(0,0,r,o),s.drawImage(dn(1.9,2).image,0,0,r,o*.42);for(let a=0;a<5;a++)for(let l=0;l<7;l++)s.fillStyle=l===6?j.magenta:j.navy,s.beginPath(),s.roundRect(60+l*100,o*.5+a*56,70,34,8),s.globalAlpha=l===6||a*7+l===17?1:.45,s.fill();s.globalAlpha=1}),t=ft(be(1.75,1.4,.03,Ae(j.navy),0,0,0,.01),1.15,.7,.35,-.35),n=ft(kn(1.7,1.32,zt(e)),0,0,.02);t.add(n),i.add(t,ft(be(1.75,1.4,.03,Ae(j.navy),0,0,0,.01),1.15,.7,-.14,.35));for(let s=0;s<12;s++)i.add(ft(We(new Un(.06,.012,6,14),gt()),.4+s*.136,1.37,.11,0,Math.PI/2));return i},estructuras(){let i=new tt,e=gt(),t=.16,n=(r,o,a,l)=>{let c=l==="y"?[[-t,0,-t],[t,0,-t],[t,0,t],[-t,0,t]]:[[0,-t,-t],[0,t,-t],[0,t,t],[0,-t,t]],h=(u,f)=>[0,1,2].map(d=>r[d]+(o[d]-r[d])*f+u[d]);c.forEach((u,f)=>{i.add(qt(h(u,0),h(u,1),.035,e));let d=c[(f+1)%4];for(let m=0;m<a;m++)i.add(qt(h(m%2?u:d,m/a),h(m%2?d:u,(m+1)/a),.016,e,5))})};n([-1.75,.1,0],[-1.75,3.1,0],9,"y"),n([1.75,.1,0],[1.75,3.1,0],9,"y"),n([-1.9,3.1,0],[1.9,3.1,0],11,"x");for(let r of[-1.75,1.75])i.add(be(.8,.08,.9,Ae(j.navy),r,.05,0));let s=Pt(be(2.5,1.5,.18,Ae("#fff"),0,-.95,0,.05),kn(2.36,1.36,zt(dn(1.73,4,.42)),0,-.95,.1),qt([-.9,0,0],[-.9,-.25,0],.02,e),qt([.9,0,0],[.9,-.25,0],.02,e));return s.position.y=2.95,i.add(s),i.userData.moving=[s],i.userData.tick=r=>{s.rotation.x=Math.sin(r*1.3)*.05},i},letras(){let i=new tt,e=ki(3.7,{depth:60,halo:"#fff0b8"});return e.position.set(0,1.85,.14),i.add(be(4.3,2.75,.14,Ae(j.navy,{roughness:.4}),0,1.85,0,.05),e,be(.12,.6,.12,gt(),-1.5,.3,-.05),be(.12,.6,.12,gt(),1.5,.3,-.05)),i.userData.tick=(t,n)=>e.userData.glow(.55+n*.45),i},muebleria(){let i=new tt,e=Ae("#fbfcfd",{roughness:.3}),t=js(),n=Ae("#17a2a2");i.add(be(3.4,1.05,1,e,0,.6,.35,.05),be(3.55,.1,1.15,t,0,1.17,.35,.03),be(3.4,.1,1,Ae(j.navy),0,.06,.35)),i.add(kn(3.2,.8,zt(dn(4,5)),0,.6,.86));for(let o of[-1.65,1.65])i.add(be(.12,3.1,.5,t,o,1.6,-.5));for(let o of[1.5,2.1])i.add(be(3.3,.07,.5,t,0,o,-.5,.02));let s=[j.magenta,j.yellow,j.green,j.blue,"#f58220","#fff"];for(let o=0;o<2;o++)for(let a=0;a<9;a++){let l=.26+(a*7+o*5)%4*.05,c=-1.36+a*.34,h=1.54+o*.6,u=s[(a*5+o)%6];if(a%3===1)i.add(_t(.095,l*.72,Jt(u),c,h+l*.36,-.45),_t(.045,l*.18,Jt(u),c,h+l*.8,-.45),_t(.055,l*.12,Ae("#fff"),c,h+l*.94,-.45),_t(.097,l*.3,Ae("#fff"),c,h+l*.36,-.45));else{let f=new tn({map:dn(.8,(a+o*2)%6),roughness:.45,clearcoat:.5}),d=Ae(u);i.add(We(new nn(.24,l,.2),[d,d,d,d,f,d],c,h+l/2,-.45))}}let r=Rt(1024,190,(o,a,l)=>{o.fillStyle=j.navy,o.fillRect(0,0,a,l),Tn(o,a/2,l/2,270)});i.add(be(3.7,.74,.62,n,0,3.05,-.45,.05),kn(3.5,.64,zt(r),0,3.05,-.13)),i.add(We(new nn(1.5,.5,.8),Or("#e8f7ff",.1),.8,1.47,.35));for(let o of[.05,1.55])for(let a of[-.05,.75])i.add(qt([o,1.22,a],[o,1.72,a],.016,gt()));for(let o of[-.05,.75])i.add(qt([.05,1.72,o],[1.55,1.72,o],.016,gt()));for(let o of[.05,1.55])i.add(qt([o,1.72,-.05],[o,1.72,.75],.016,gt()));for(let o=0;o<4;o++)i.add(_t(.12,.13,Jt(s[o]),.32+o*.32,1.29,.38,.09),We(new Zt(.125,20,12,0,7,0,1.57),Ae("#fff",{roughness:.6}),.32+o*.32,1.35,.38),We(new Zt(.035,12,8),Jt(j.magenta),.32+o*.32,1.48,.38));return i},acrilicos(){let i=new tt,e=new hn;e.moveTo(-.62,0),e.lineTo(-.62,1.25),e.absarc(0,1.25,.62,Math.PI,0,!0),e.lineTo(.62,0),e.closePath();let t=new Sn(e,{depth:.1,bevelSize:.015,bevelThickness:.015,bevelSegments:2,curveSegments:24});return[[-1.35,-.35,j.blue,.78],[1.35,-.35,j.green,.78],[0,.25,"#f58220",1.05]].forEach(([n,s,r,o])=>{let a=new Mi(e.getPoints(24).slice(1).map(u=>new F(u.x,u.y,.1)),!1,"catmullrom",.05),l=Pt(We(t,Or("#e8f7ff",.16),0,.62,0),We(new bi(a,90,.02,6),Ae("#ffffff",{emissive:r,emissiveIntensity:.35,roughness:.2}),0,.62,0),be(1.45,.62,.5,js(),0,.31,.05,.05)),c=_t(.46,.05,Ae(r,{roughness:.25}),0,1.86,.05);c.rotation.x=Math.PI/2;let h=new hn;for(let u=0;u<10;u++){let f=u*Math.PI/5+Math.PI/2,d=u%2?.12:.28;h[u?"lineTo":"moveTo"](Math.cos(f)*d,Math.sin(f)*d)}l.add(c,We(new Sn(h,{depth:.03,bevelEnabled:!1}),Ae("#fff"),0,1.86,.08),be(.8,.16,.02,gt(),0,.32,.31)),ft(l,n,0,s,0,-n*.22),l.scale.setScalar(o*1.2),i.add(l)}),i},copiado(){let i=new tt;for(let t=0;t<7;t++)i.add(ft(We(new nn(1.75,.025,1),[...Array(2).fill(Ae("#fff")),zt(t===6?dn(1.75,2,.42):dn(1.75,2)),...Array(3).fill(Ae("#fff"))]),-.95+Math.sin(t*.16)*.4,.05+t*.03,.55,0,.75-t*.13));let e=(t,n,s,r,o)=>{let a=Rt(400,620,(c,h,u)=>{c.drawImage(dn(.645,t).image,0,0,h,u),c.fillStyle="#fff",c.beginPath(),c.roundRect(40,190,h-80,360,24),c.fill(),c.fillStyle=j.blue,c.beginPath(),c.arc(h/2,300,72,0,7),c.fill(),c.fillStyle="#fff",c.beginPath(),c.arc(h/2,284,26,0,7),c.fill(),c.beginPath(),c.arc(h/2,362,46,Math.PI,0),c.fill(),c.fillStyle=j.navy,c.fillRect(100,400,200,22),c.globalAlpha=.4,c.fillRect(130,438,140,12),c.globalAlpha=1;for(let f=0;f<24;f++)f%3&&c.fillRect(110+f*7.6,480,4,44);Tn(c,h/2,98,190,t===1?j.navy:"#fff")}),l=ft(be(1.25,1.94,.05,Ae("#fff"),0,0,0,.02),n,s,r,-.12,o,o*-.3);return l.add(ft(kn(1.2,1.88,zt(a)),0,0,.028),ft(be(.32,.07,.06,gt()),0,.9,.01)),l};i.add(e(3,.25,1.35,-.35,.22),e(1,1.35,1.2,0,-.18)),i.add(gp([[1.25,2.1,0],[.9,3,-.4],[.1,3.3,-.7],[-.5,2.9,-.6],[.05,2.25,-.35]],.035,Ae(j.magenta))),i.add(ft(be(1.5,2,.16,Ae(j.navy),0,0,0,.04),-1.15,1.05,-.6,-.15,.25));for(let t=0;t<13;t++)i.add(ft(We(new Un(.1,.016,6,14),gt()),-1.85,.2+t*.14,-.42,Math.PI/2,0,.2));return i},display(){let i=(t,n)=>{let s=kn(1.3,3.05,zt(dn(.42622950819672134,t,n)),0,1.68,0,8,1),r=s.geometry.attributes.position;for(let o=0;o<r.count;o++)r.setZ(o,-Math.pow(r.getX(o)*1.1,2)*.12);return s.geometry.computeVertexNormals(),Pt(be(1.45,.2,.42,Hi(),0,.12,0,.07),s,be(1.36,.06,.07,Hi(),0,3.22,0),qt([0,.2,-.12],[0,3.2,-.06],.02,Hi()),be(.1,.04,.8,Hi(),-.5,.02,0),be(.1,.04,.8,Hi(),.5,.02,0))},e=Pt(kn(1.15,2.6,zt(dn(.44,2)),0,1.5,.05),qt([-.56,.25,0],[.56,2.78,-.02],.022,Ae("#222b36")),qt([.56,.25,0],[-.56,2.78,-.02],.022,Ae("#222b36")),qt([0,1.5,-.02],[0,.02,-.8],.022,Ae("#222b36")));return Pt(ft(i(5,.3),-.85,0,.35,0,.18),ft(i(3,.3),.75,0,-.15,0,-.12),ft(e,1.75,0,.5,0,-.45))},promocionales(){let i=new tt,e=Ae("#fff",{roughness:.25}),t=Ae("#5b2d8e"),n=new tt;for(let l=0;l<8;l++){let c=We(new Zt(1.55,6,10,l*Math.PI/4,Math.PI/4,0,1.15),Ae([j.magenta,j.yellow,j.blue,"#fff"][l%4],{side:Lt,roughness:.6}));c.scale.y=.72,n.add(c)}n.add(_t(.025,2.6,gt(),0,-.1,0),_t(.03,.25,gt(),0,1.2,0),gp([[0,-1.3,0],[0,-1.6,0],[.14,-1.76,0],[.28,-1.6,0]],.05,t)),ft(n,-.55,2.05,-.5,-.3,0,.28),i.add(n);let s=Rt(1024,420,(l,c,h)=>{l.fillStyle="#fff",l.fillRect(0,0,c,h),r(l,c,h),Tn(l,c*.25,h*.45,330,j.navy),Tn(l,c*.75,h*.45,330,j.navy)});function r(l,c,h){l.fillStyle=j.magenta,l.fillRect(0,h*.86,c,h),l.fillStyle=j.yellow,l.fillRect(0,h*.82,c,h*.05)}let o=Pt(We(new en(.5,.5,1.1,48,1,!0),new Ht({map:s,roughness:.2,side:Lt}),0,.55,0),_t(.49,.04,e,0,.03,0),_t(.46,.02,Ae("#4a2511",{roughness:.15}),0,.92,0),ft(We(new Un(.5,.025,8,48),e),0,1.1,0,Math.PI/2),ft(We(new Un(.3,.07,10,24,Math.PI),e),.48,.55,0,0,0,-Math.PI/2));ft(o,.95,0,.75,0,.25),o.children[0].rotation.y=-1.6,i.add(o);let a=ft(be(1.15,1.6,.16,Ae(j.navy),0,0,0,.04),1.35,.82,-.4,-.18,-.3);return a.add(ft(be(.09,1.62,.18,Ae(j.magenta),0,0,0,.02),.36),ft(new at(new Ct(.66,.36),new Dt({transparent:!0,map:Rt(400,220,(l,c,h)=>Tn(l,c/2,h/2,c*.96))})),-.16,.2,.085)),i.add(a),i.add(ft(kv(),-1.15,.02,1,0,.35)),[j.magenta,j.green,j.blue].forEach((l,c)=>i.add(ft(Pt(_t(.05,1.1,Ae(l),0,0,0),_t(.05,.14,gt(),0,-.62,0,.01),_t(.03,.1,gt(),0,.6,0)),-.18+c*.2,.07,1.35+c*.06,Math.PI/2,0,-.4+c*.2))),i}};function kv(){let i=j.magenta,e=Ae(i,{roughness:.85}),t=new tt,n=We(new Zt(.52,40,20,0,Math.PI*2,0,Math.PI/2),e);n.scale.set(1,.88,1.08);let s=new hn;s.absarc(0,0,.5,Math.PI*1.08,Math.PI*1.92,!1),s.bezierCurveTo(.5,-.75,.3,-.98,0,-.98),s.bezierCurveTo(-.3,-.98,-.5,-.75,-.476,-.12);let r=We(new Sn(s,{depth:.03,bevelSize:.015,bevelThickness:.012,bevelSegments:2,curveSegments:24}),Ae(j.navy,{roughness:.8}));r.rotation.x=-Math.PI/2+.12,r.position.y=.03,r.rotation.z=0;let o=new at(new Zt(.53,24,12,Math.PI*.5-.5,1,.62,.62),new Dt({transparent:!0,map:Rt(400,260,(a,l,c)=>Tn(a,l/2,c/2,l*.8))}));return o.scale.set(1,.88,1.08),o.rotation.y=0,t.add(n,r,o,_t(.05,.03,Ae(j.navy),0,.47,0)),t}function Rs(i){return(xp[i]||xp.lona)()}var Nt=matchMedia("(prefers-reduced-motion: reduce)").matches,bu=F;function Ic(i,{onMove:e,onEnd:t,onTap:n}){let s=null;i.addEventListener("pointerdown",o=>{o.button||o.target.closest("a,button")||(s={x:o.clientX,lx:o.clientX,lt:o.timeStamp,v:0,moved:!1})}),addEventListener("pointermove",o=>{if(!s)return;if(!s.moved&&Math.abs(o.clientX-s.x)>6){s.moved=!0,i.classList.add("is-grabbing");try{i.setPointerCapture(o.pointerId)}catch{}}if(!s.moved)return;let a=o.clientX-s.lx,l=Math.max(1,o.timeStamp-s.lt);s.v=s.v*.6+a/l*.4,s.lx=o.clientX,s.lt=o.timeStamp,e(a)});let r=o=>{if(!s)return;let a=s;s=null,i.classList.remove("is-grabbing"),a.moved?t(o.timeStamp-a.lt>80?0:Ke(a.v,-1.6,1.6)):o.type==="pointerup"&&n?.(o)};addEventListener("pointerup",r),addEventListener("pointercancel",r)}function _p(i,{lines:e,onLayout:t,onFeed:n,zoom:s}){let r=new tt,o=120,a=30,l=.85,c={y:0,z:0},h={map2:{value:null},uMix:{value:0},uCells:{value:new ge(90,70)}},u,f,d,m,v,p=null,g=null,x=0,S=Math.random()*1e6|0,y=0,b=null,E=0,_=0,M=0,A=0,R=null,I=-1,O={reprint(){if(h.uMix.value||!b)return;let B=S%ea.length;do S=Math.random()*1e6|0;while(S%ea.length===B);h.map2.value=V(...b),h.uMix.value=.001}},k=(B,Q)=>{let N=document.createElement("canvas").getContext("2d");N.font='900 100px "JP Wide"';let X=Q?.86:.95,W=Math.min(...e.map(ce=>(B-(Q?.5:.9))/(N.measureText(ce).width/100)),1.5);return{pad:X,size:W,textH:X+W*e.length}},P=0;function V(B,Q,N){let X=Math.min(2048,Math.round(B*200))/B;return Rt(Math.round(B*X),Math.round(Q*X),(W,ce,ve)=>{let{pad:J,size:ye}=k(B,N);W.fillStyle="#fff",W.fillRect(0,0,ce,ve);let pe=P*X;Rc(W,ce,ve,pe,N?.62*X:X,S),["#00a0dc",j.magenta,j.yellow,"#16181d",j.green,j.navy].forEach(($e,Ze)=>{W.fillStyle=$e,W.fillRect((.22+Ze*.2)*X,.26*X,.2*X,.13*X)}),W.strokeStyle=j.navy,W.lineWidth=.012*X;let Be=ce-.32*X,me=.33*X,Ee=.09*X;W.beginPath(),W.arc(Be,me,Ee,0,7),W.moveTo(Be-Ee*1.6,me),W.lineTo(Be+Ee*1.6,me),W.moveTo(Be,me-Ee*1.6),W.lineTo(Be,me+Ee*1.6),W.stroke();let it=$e=>`900 ${$e}px "JP Wide"`,Ne=ye*X;W.font=it(Ne),W.fillStyle=j.navy,W.textBaseline="alphabetic",e.forEach(($e,Ze)=>W.fillText($e,(N?.25:.45)*X,J*X+Ne*(.78+Ze)))})}function Y(B,Q,N){let W=Math.min(B,.8640500000000001),ce=m-.55*(1-Math.cos(W/.55)),ve=.2+.55*Math.sin(W/.55);if(B>W&&(ce-=B-W,ve+=(B-W)*.02),Q<l&&B>W){let ye=(l-Q)/.3;ce+=l-Q-.3*Math.sin(ye),ve+=.3*(1-Math.cos(ye))}N.y=ce,N.z=ve}return{group:r,size:null,api:O,layout(B,Q){r.clear();let N=B<7,X=Math.min(B*(N?.98:.88),14),W=N?.95:Ke(Q*.16,1.1,1.6);u=zr(X,W),u.position.set(0,Q/2-.78-W/2,0),r.add(u),v=(X-Math.min(X*.12,1.25)*2)*.96,m=u.position.y-W*.1,d=m+Q/2+(N?.2:.55),x=k(v,N).textH;let ce=s(.78),ve=v/2-(N?.25:.45),J=m+.24-x,ye=t({left:B/2-ve*ce,top:Q/2-J*ce,width:ve*2*ce})/ce;R={m:ce,y1:J,slot:Q/2-(m-.3)*ce,top:Q/2-J*ce};let pe=N?.62:1;P=Math.max(d*(N?.74:.66),x+ye+1.32*pe),g?.dispose(),h.map2.value?.dispose(),h.map2.value=null,h.uMix.value=0,b=[v,d,N],g=V(v,d,N),h.uCells.value.set(v*11,d*11);let Be=zt(g,{side:Fn,specularIntensity:.04});Be.onBeforeCompile=Ee=>{Object.assign(Ee.uniforms,h),Ee.fragmentShader=`uniform sampler2D map2; uniform float uMix; uniform vec2 uCells;
`+Ee.fragmentShader.replace("#include <map_fragment>",`
          vec4 A = texture2D( map, vMapUv );
          if ( uMix > 0. ) { vec4 B = texture2D( map2, vMapUv ); vec2 q = mat2( .7071, -.7071, .7071, .7071 ) * ( vMapUv * uCells ); float k = clamp( uMix * 1.6 - ( 1. - vMapUv.y ) * .6, 0., 1. ); A = mix( A, B, smoothstep( 0., .05, k * .8 - length( fract( q ) - .5 ) ) ); }
          diffuseColor *= A;`)},f=aa(v,o,Be,a);let me=new at(f.geometry,Ae(j.navy,{side:Wt,roughness:.6}));me.frustumCulled=!1,f.add(me),r.add(f)},update(B){p??=B.t;let Q=Nt?1:Ke((B.t-p-.15)/2.2),N=7,X=Q*N,W=Q>=1?1:(Math.floor(X)+fn(Ke(X%1*1.5-.25)))/N,ce=Math.max(.35,d*W),ve=u.userData;h.uMix.value&&(h.uMix.value=Math.min(1,h.uMix.value+B.dt/(Nt?.01:2.1)),h.uMix.value>=1&&(g.dispose(),g=h.map2.value,f.material.map=g,h.map2.value=null,h.uMix.value=0)),A=Q<1?X*Math.PI:Math.max(A,N*Math.PI)+B.dt*(Nt?0:h.uMix.value?7.5:.8),ve.head.position.x=Math.cos(A)*ve.range,ve.beam.material.opacity=Q<1||h.uMix.value?.95:.25,E=Kt(E,Ke(Math.hypot(B.wx-_,B.wy-M)/Math.max(B.dt,.004)*.012,0,.2),3,B.dt),_=Kt(_,B.wx,9,B.dt),M=Kt(M,B.wy,9,B.dt);let J=f.geometry.attributes.position,ye=f.geometry.attributes.uv;for(let me=0;me<=o;me++){let Ee=ce*me/o;Y(Ee,ce-Ee,c);let it=Nt?0:Math.sin(B.t*1.1-Ee*.9)*.035*Ke(Ee/3);for(let Ne=0;Ne<=a;Ne++){let $e=me*(a+1)+Ne,Ze=Ne/a-.5,L=Ze*v,K=Math.hypot(L-_,c.y-M);J.setXYZ($e,L,c.y,c.z+it+B.mx*.02*Ee*Ze+(Nt||K>3?0:E*Ke(Ee/1.5)*Math.exp(-K*K*.55)*Math.cos(K*3.2-B.t*8))),ye.setXY($e,Ze+.5,(ce-Ee)/d)}}J.needsUpdate=ye.needsUpdate=!0,f.geometry.computeVertexNormals();let pe=Math.max(0,d-ce)*R.m*100,Be=Math.max(0,R.slot*100-R.top*100+pe);pe!==I&&(I=pe,n(pe,pe?Be:0,Q>=1))}}}function vp(i,{words:e}){let t=new tt,n=260,s=1.25,r=[j.magenta,j.blue,j.navy,j.green],o,a,l=Rt(4096,160,(h,u,f)=>{h.fillStyle=j.yellow,h.fillRect(0,0,u,f);let d=74,m=()=>e.reduce((S,y)=>S+h.measureText(y).width,0);h.font='900 92px "JP Wide"';let v=Math.min(92,Math.floor(92*(u-d*e.length)/m()));h.font=`900 ${v}px "JP Wide"`;let p=m()+d*e.length,g=(u-p)/e.length,x=d/2;h.textBaseline="middle",e.forEach((S,y)=>{h.fillStyle=j.navy,h.fillText(S,x,f/2+v*.04),x+=h.measureText(S).width,h.fillStyle=r[y%4],h.beginPath(),h.arc(x+(d+g)/2,f/2,13,0,7),h.fill(),x+=d+g}),h.fillStyle=j.navy,h.fillRect(0,0,u,5),h.fillRect(0,f-5,u,5)}),c=Rt(1024,64,(h,u,f)=>{h.fillStyle=j.magenta,h.fillRect(0,0,u,f),Br(h,0,0,u,f,j.yellow,14)});return l.wrapS=c.wrapS=Dn,c.repeat.x=3,{group:t,size:null,layout(h){a=h+3,t.clear(),o=aa(1,n,zt(l,{side:Fn}),4);let u=new at(o.geometry,zt(c,{side:Wt}));u.frustumCulled=!1,o.add(u),t.add(o);let f=o.geometry.index.array;for(let d=0;d<f.length;d+=3){let m=f[d];f[d]=f[d+1],f[d+1]=m}},update(h){let u=o.geometry.attributes.position,f=o.geometry.attributes.uv,d=Nt?0:h.t,m=Math.min(1,a/11),v=25.6*1.25*m,p=s*m/2,g=(Ke(h.p*1.25-.1)*2-1)*a*.62;for(let x=0;x<=n;x++){let S=(x/n-.5)*a,y=(S-g)/(1.5*m+.5),b=(Nt?0:(Math.tanh(y)+1)*Math.PI)+Math.sin(S*.55+d*.7)*.28,E=Math.sin(S*.5+d*.5)*.42*m,_=Math.sin(S*.8+d*.4)*.4+Math.exp(-y*y)*.5;for(let M=0;M<5;M++){let A=1-M/2,R=x*5+M;u.setXYZ(R,S,E+Math.cos(b)*A*p,_+Math.sin(b)*A*p),f.setXY(R,S/v+d*.012+h.p*.28,1-M/4)}}u.needsUpdate=f.needsUpdate=!0,o.geometry.computeVertexNormals()}}}var Gv=()=>new Fi([[0,0],[2.24,0],[2.31,-.015],[2.35,-.06],[2.35,-.12],[2.31,-.165],[2.24,-.18],[2.12,-.18],[2.12,-.27],[2.2,-.3],[2.2,-.36],[0,-.36]].map(i=>new ge(...i)).reverse(),96),Vv,Wv=new Dt({color:"#ffffff"}),yp=()=>{let i=new at(new Un(2.135,.035,8,96),Wv);return i.rotation.x=Math.PI/2,i.position.y=-.225,Pt(We(Vv||=Gv(),di("#f6f8fa")),i)};function Mp(i,{services:e,onChange:t,onOpen:n}){let s=new tt,r=e.length,o=0,a=0,l=!1,c=-1,h=10,u=6,f=1,d=0,m=0,v=x=>(x%r+r*1.5)%r-r/2,p={detail:0,go(x){a=Math.round(a+v(x-a)),l=!1},step(x){a=Math.round(a)+x},get index(){return c}},g=e.map(x=>{let S=new tt,y=new tt;return S.add(y),S.visible=!1,s.add(S),{h:S,turn:y,ready:null,load(){this.ready||(this.ready=Rs(x.id),y.add(yp(),this.ready),this.tick=this.ready.userData.tick)}}});return Ic(i,{onMove(x){l=!0,o-=x/(h*100)*2.6,a=o},onEnd(x){l=!1,a=Math.round(o-x*.9)},onTap(x){if(!i.contains(x.target))return;let S=i.getBoundingClientRect(),y=(x.clientX-S.left)/S.width;y<.27?p.step(-1):y>.73?p.step(1):n(c)}}),i.addEventListener("pointermove",x=>{x.pointerType==="mouse"&&(m=(x.clientX-i.getBoundingClientRect().left)/i.clientWidth-.5)}),i.addEventListener("pointerleave",()=>{m=0}),{group:s,size:null,api:p,layout(x,S){h=x,u=S,f=Math.min(S/5.3,x/4.9),g[0].load()},parts:[0,1,r-1,2,r-2,...[...Array(r-5).keys()].map(x=>x+3)].map(x=>()=>(g[x].load(),g[x].h)),need:5,update(x){l||(o=Nt?a:Kt(o,a,6,x.dt));let S=(Math.round(o)%r+r)%r;S!==c&&(c=S,t(c)),d=Nt?p.detail:Kt(d,p.detail,6,x.dt);let y=h>8;g.forEach((b,E)=>{let _=v(E-o),M=Math.abs(_);if(b.h.visible=M<2.45,!b.h.visible)return;b.load();let A=_*.62,R=Math.max(h*.46,5.2),I=Ke(1-M),O=f*(.42+.58*fn(I))*Ke((2.45-M)*2)*(1-d*Ke(M*1.6))*(1-d*(y?.04:.28));b.h.position.set(Math.sin(A)*R-d*(y?h*.24:0),-u*.27+(1-I)*.25*f+d*(y?0:u*.4),(Math.cos(A)-1)*R*.5+I*.6),b.h.scale.setScalar(Math.max(.001,O)),b.h.rotation.x=.17,b.turn.rotation.y=-.32-_*.7+I*(m*1.5+(Nt?0:Math.sin(x.t*.5)*.16)),b.tick?.(x.t,x.night)})}}}function*Sp(){let i=new tt,e=new tt,t=.3;i.add(e);let n=Nt?1.25:0,s=(k,P)=>[(k+86.25)*1.03,(P-14.85)*1.06],r=[j.magenta,j.blue,"#f58220"],o=[di("#ffffff"),Ae(j.navy)];for(let k of hu){let P=[];for(let V=0;V<k.length;V+=2)P.push(new ge(...s(k[V],k[V+1])));e.add(We(new Sn(new hn(P),{depth:t-.04,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:2}),o))}let a=hu[0],l=190,c=104,h=-89.45,u=-83.05,f=12.9,d=16.1,m=new Float32Array(l*c),v=a.length/2,p=(k,P)=>{let V=!1,Y=81;for(let X=0,W=v-1;X<v;W=X++){let ce=a[X*2],ve=a[X*2+1],J=a[W*2],ye=a[W*2+1];ve>P!=ye>P&&k<(J-ce)*(P-ve)/(ye-ve)+ce&&(V=!V);let pe=J-ce,Be=ye-ve,me=Ke(((k-ce)*pe+(P-ve)*Be)/(pe*pe+Be*Be||1)),Ee=k-ce-pe*me,it=P-ve-Be*me;Y=Math.min(Y,Ee*Ee+it*it)}if(!V)return 0;Y=Math.sqrt(Y);let B=1-Math.abs(2*Ts(k*1.5+60,P*1.9+20,11,4)-.95)*1.5,Q=Ke((-84.1-k)/1.7),N=1-.85*Math.exp(-((k+87.9)**2*14+(P-15.45)**2*5));return Ke((Y-.035)/.24)*(.25+.75*B)*(.12+.88*Q)*N};for(let k=0;k<c;k++){yield;for(let P=0;P<l;P++)m[k*l+P]=p(h+(u-h)*P/(l-1),f+(d-f)*k/(c-1))}let g=[.2,.34,.48,.6,.71,.81],x=["#e4f1c3","#c6e07f","#a3cb3e","#7fae1f","#5b8d1c","#2f6b2b"],S=.075,y=[];for(let[k,P]of g.entries()){yield;let V=op(m,l,c,P,(B,Q)=>s(h+(u-h)*B/(l-1),f+(d-f)*Q/(c-1)));if(!V.length)continue;let Y=We(new Sn(V,{depth:S,bevelEnabled:!1,curveSegments:1}),Ae(x[k],{roughness:.75}));Y.userData.z=t+k*S,y.push(Y),e.add(Y)}yield;let b=(k,P)=>t+g.filter(V=>p(k,P)>V).length*S+.01,[E,_]=s(-88.025,15.525),M=b(-88.025,15.525),A=[[-87.2,14.1],[-86.8,15.75],[-87.2,13.3],[-88.6,14.6],[-86.2,14.8],[-85.9,15.9],[-84.4,15.4],[-85.6,14.2],[-86.5,16.33]].map(([k,P],V)=>{let[Y,B]=s(k,P),Q=b(k,P),N=Math.hypot(Y-E,B-_),X=new Ws(new bu(E,_,M),new bu((Y+E)/2,(B+_)/2,Math.max(Q,M)+.7+N*.5),new bu(Y,B,Q)),W=We(new bi(X,48,.032,10),Jt(r[V%3])),ce=_t(.12,.1,Jt(r[V%3]),Y,B,Q+.03),ve=We(new Zt(.07,16,12),Ae("#fff"));return ce.rotation.x=Math.PI/2,e.add(W,ce,ve),{t:W,dot:ce,go:ve,c:X,n:W.geometry.index.count,o:V*.37}}),R=Jt(j.magenta),I=We(new Vs(.3,.85,40),R,0,0,.48);I.rotation.x=-Math.PI/2;let O=Pt(We(new Zt(.36,40,28),R,0,0,1.05),We(new Zt(.15,24,16),Ae("#fff"),0,-.1,1.33),I);return e.add(O),{group:i,size:[7.2,4.8],update(k){!Nt&&k.vis>.35&&(n=Kt(n,1.25,1.1,k.dt)),y.forEach((P,V)=>{let Y=fi(Ke(n*2.4-V*.16));P.position.z=P.userData.z+(1-Y)*(1.2+V*.5),P.visible=Y>.01}),A.forEach((P,V)=>{let Y=fn(Ke(n*2-1-V*.08));P.t.geometry.setDrawRange(0,Math.floor(P.n*Y/60)*60),P.dot.scale.setScalar(Math.max(.001,fi(Ke(Y*3-2))));let B=(k.t*.32+P.o)%1.6;P.go.visible=!Nt&&Y>.98&&B<1,P.go.visible&&P.c.getPoint(B,P.go.position)}),O.position.set(E,_,M-.05+(1-fi(Ke(n*2.2-.5)))*4+(Nt?0:Math.abs(Math.sin(k.t*1.8))*.06)),e.rotation.set(-.78-k.my*.1,0,k.mx*.12+(k.p-.5)*-.3)}}}function bp(i,{colors:e}){let t=new tt,n=new vc().parse(Jf),s=0,r=0,o=new yc(String(e.length),{font:n,size:3.1,depth:.1,curveSegments:12,bevelEnabled:!1});o.center();let a=e.map(l=>{let c=We(o,Ae(l,{roughness:.4}));return t.add(c),c});return i.addEventListener("pointerenter",()=>{r=1}),i.addEventListener("pointerleave",()=>{r=0}),{group:t,size:[5.8,4.4],update(l){s=Nt?.5:Kt(s,.35+l.vis*.35+r*.6,3,l.dt),a.forEach((c,h)=>{let u=h-(a.length-1)/2;c.position.set(u*.088*s,u*-.064*s,u*.24*s)}),t.rotation.set(.16-l.my*.15,-.5+l.mx*.25,0)}}}function Ep(i,{items:e,onChange:t}){let n=new tt,s=e.length,r=22,o=12,a=0,l=0,c=0,h=-1,u=14,f=6,d=!1,m={step(x){l=Ke(Math.round(l)+x,0,s-1)}},v=new Ct(1,1,r,o).attributes.position.array,p=qt([-30,0,0],[30,0,0],.03,gt());n.add(p);let g=e.map(x=>{let S=new tt,y=new Ct(1,1,r,o),b=We(y,zt(oa(x.img,1.975)));b.frustumCulled=!1;let E=[-1,1].map(()=>be(.16,.34,.16,Ae(j.yellow),0,.02,.02,.03));return S.add(b,...E),n.add(S),{h:S,geo:y,clips:E}});return Ic(i,{onMove(x){d=!0,a=Ke(a-x/(f*112),-.4,s-.6),l=a},onEnd(x){d=!1,l=Ke(Math.round(a-x*1.1),0,s-1)},onTap(x){if(!i.contains(x.target))return;let S=i.getBoundingClientRect(),y=Math.round((x.clientX-S.left-S.width/2)/100/(f*1.1));y&&m.step(y)}}),{group:n,size:null,api:m,layout(x,S){u=x,f=Math.min(x*.84,(S-1.5)*1.98,9.4)},update(x){let S=a;d||(a=Nt?l:Kt(a,l,5,x.dt)),c=Kt(c,Ke((a-S)/Math.max(x.dt,.004),-5,5),7,x.dt);let y=Ke(Math.round(a),0,s-1);y!==h&&(h=y,t(y));let b=f/1.975,E=b/2+.12,_=Nt?0:x.t;p.position.y=E,g.forEach((M,A)=>{let R=A-a,I=Math.abs(R);if(M.h.visible=I<u/f/2+1.1,!M.h.visible)return;let O=Ke(1-I)*.5,k=M.geo.attributes.position;M.h.position.set(R*f*1.1,E,0),M.clips.forEach((P,V)=>{P.position.x=(V?.4:-.4)*f});for(let P=0;P<k.count;P++){let V=v[P*3],Y=v[P*3+1],B=.5-Y,Q=B*B;k.setXYZ(P,V*f+c*Q*.22,-B*b,Q*(O+Math.abs(c)*.28)+B*(Math.sin(V*7+_*1.3+A)*.07+Math.sin(V*12+_*3+A+c)*.05*Math.min(2,Math.abs(c)))+Math.abs(Math.sin((V+.1)*Math.PI*2.5))*.03)}k.needsUpdate=!0,M.geo.computeVertexNormals()})}}}function wp(i,{images:e}){let t=new tt,n=e.length,s=[.1,.95,-.95,.55,-.4],r=[0,.05,-.06,.035,-.03],o=m=>-1.15+m*.62,a=m=>1.5-m*.55,l=Xo.lerp,c=0,h=0,u=1,f=0,d=e.map(m=>{let v=Pt(be(4.3,2.35,.1,Ae("#fff"),0,0,0,.03),kn(4.1,2.15,zt(oa(m,1.9069767441860463)),0,0,.056),We(new nn(4.5,2.55,.05),Or("#eaf7ff",.05),0,0,.16));v.children[2].castShadow=!1;for(let p of[-1,1])for(let g of[-1,1]){let x=_t(.085,.34,gt(),p*2.1,g*1.12,.08);x.rotation.x=Math.PI/2,v.add(x)}return t.add(v),v});return i.addEventListener("click",()=>{f=Math.min(f+1,2)}),{group:t,size:[6.9,5.4],update(m){h=Nt?1:Kt(h,Ke(m.vis*1.6),3,m.dt),u=Math.min(1,u+m.dt/(f?.65:1.05)),u>=1&&f&&(f--,c=(c+1)%n,u=Nt?1:0),d.forEach((v,p)=>{let g=((p-c)%n+n)%n,x,S,y,b;if(g===n-1){let E=fn(Ke(u/.46)),_=fn(Ke((u-.54)/.46));x=u<.5?l(s[0],-6.1,E):l(-6.1,s[g],_),S=l(o(0),o(g),fn(u)),b=l(r[0],r[g],u)+Math.sin(u*Math.PI)*.07,y=l(a(0)+.35*fi(Ke(u/.2)),a(g),Ke((u-.46)/.08))}else{let E=fn(Ke((u-.04-g*.04)/.42));x=l(s[g+1],s[g],E),S=l(o(g+1),o(g),E),y=l(a(g+1),a(g),E),b=l(r[g+1],r[g],E)}v.position.set(x*h,S*h,y),v.rotation.z=b*h}),t.rotation.set(-m.my*.08+.06,m.mx*.14-.26,0)}}}function Tp(i,{onTurn:e}){let t=new tt,n=new tt,s=2.75,r=3.82,o=s/r,a=24;t.add(n);let l=[["cat-1","cat-2"],["m-granformato","m-letras"],["m-viniles","m-muebleria"],["m-acrilicos","m-promo"],["m-canvas","cat-3"]],c=l.length,h=0,u=!1,f=-s/2,d={go(g){u=!0,h=Ke(g,0,c),e?.(h,c)},step(g){d.go(h+g)}},m=l.map(([g,x],S)=>{let y=new Ct(1,r,a,1),b=S===0||S===c-1,E=y.attributes.uv,_=y.clone();for(let R=0;R<E.count;R++)_.attributes.uv.setX(R,1-E.getX(R));_.setAttribute("position",y.attributes.position);let M=We(y,zt(oa(g+".webp",o),{side:Fn,roughness:.5})),A=We(_,zt(oa(x+".webp",o),{side:Wt,roughness:.5}));return M.frustumCulled=A.frustumCulled=!1,n.add(M,A),{geo:y,back:_,a:0,hard:b}}),v=be(s-.08,r-.1,.1,Ae("#f4f7fa"),s/2,0,-.1,.01),p=be(s-.08,r-.1,.1,Ae("#f4f7fa"),-s/2,0,-.1,.01);return n.add(v,p),Ic(i,{onMove(){},onEnd(g){Math.abs(g)>.05&&d.step(g<0?1:-1)},onTap(g){if(!i.contains(g.target))return;let x=i.getBoundingClientRect();d.step(g.clientX>x.left+x.width/2?1:-1)}}),{group:t,size:[6.7,4.9],api:d,update(g){!u&&g.vis>.75&&d.go(1),m.forEach((x,S)=>{let y=S<h?1:0;x.a=Nt?y:Kt(x.a,y,3.2+S*.15,g.dt),Math.abs(x.a-y)<8e-4&&(x.a=y);let b=x.a*Math.PI,E=Math.sin(b)*(x.hard?.35:1.15)*(y?1:-1),_=x.geo.attributes.position,M=s/a,A=0,R=Xo.lerp((c-S)*.022,S*.022,x.a);for(let I=0;I<=a;I++){_.setXYZ(I,A,r/2,R),_.setXYZ(I+a+1,A,-r/2,R);let O=I/a,k=b-E*(O-.35)+.16*Math.cos(b)*(1-O)*(1-O);A+=Math.cos(k)*M,R+=Math.sin(k)*M}_.needsUpdate=!0,x.geo.computeVertexNormals(),x.back.setAttribute("normal",x.geo.attributes.normal)}),v.visible=h<c,p.visible=h>0&&m[0].a>.9,f=Kt(f,h===0?-s/2:h===c?s/2:0,Nt?1e3:3,g.dt),n.position.x=f,t.rotation.set(-.42-g.my*.08,g.mx*.1+.1,.04)}}}function Ap(){let i=ki(5.4,{depth:70,halo:"#8fd3ff"}),e=Pt(i),t=0;for(let n of[-1.5,1.5])e.add(qt([n,-.2,-1.2],[n,-.2,-.02],.05,gt()));return{group:e,size:[6.4,4],update(n){!t&&n.vis>.45&&(t=n.t),t&&n.vis<.05&&(t=0);let s=t?n.t-t:0;i.userData.glow(Nt?1:t?s<.9?[0,.7,.1,0,.9,.2,1][Math.floor(s*7.7)]??1:1:0),e.rotation.set(-n.my*.1,-.22+n.mx*.22,0)}}}function Rp(){let i=new tt,e=dn(1.5,2),t=ft(be(3.5,2.35,.06,Ae("#fff"),0,0,0,.02),-.1,-.1,0,0,0,-.06);t.add(kn(3.4,2.25,zt(e),0,0,.032));let n=Rt(512,512,(o,a,l)=>{o.fillStyle="#fff",o.fillRect(0,0,a,l),o.globalCompositeOperation="multiply",[["#00a0dc",.26,15],[j.magenta,1.31,13],[j.yellow,0,17],["#30343c",.785,7]].forEach(([c,h,u])=>{o.save(),o.translate(a/2,l/2),o.rotate(h),o.fillStyle=c;for(let f=-10;f<11;f++)for(let d=-10;d<11;d++)o.beginPath(),o.arc(f*44,d*44,u*(1+.35*Math.sin(f*.5+d*.3)),0,7),o.fill();o.restore()})});n.wrapS=n.wrapT=Dn;let s=new at(new li(.86,48),new tn({map:n,roughness:.1,clearcoat:1})),r=Pt(s,We(new Un(.9,.085,16,64),gt()),qt([.66,-.66,0],[.95,-.95,0],.07,gt(),16),qt([.92,-.92,0],[1.75,-1.75,0],.125,Jt(j.navy),20));return s.rotation.z=.1,i.add(t,r),{group:i,size:[4.6,3.5],update(o){let a=Nt?.3:Math.sin(o.t*.6)*.75+o.mx*.3,l=Nt?.2:Math.cos(o.t*.43)*.35;r.position.set(a,l,.75),n.offset.set(a*.8,l*.8),i.rotation.set(-.3-o.my*.1,-.25+o.mx*.15,0)}}}function Cp(){let i=new tt,e=Rt(512,512,(r,o)=>{r.fillStyle="#fff",r.fillRect(0,0,o,o),r.translate(o/2,o/2),r.fillStyle=j.blue,r.beginPath(),r.moveTo(0,0),r.arc(0,0,205,-Math.PI/2,-Math.PI/2+1.35),r.fill();for(let a=0;a<60;a++)r.save(),r.rotate(a*Math.PI/30),r.fillStyle=j.navy,r.fillRect(a%5?-2:-5,-238,a%5?4:10,a%5?16:36),r.restore()}),t=We(new Fi([[0,-.2],[1.2,-.2],[1.36,-.1],[1.4,.05],[1.36,.18],[1.24,.24],[1.2,.2],[1.2,.15],[0,.15]].map(r=>new ge(...r)),72),Jt(j.magenta));t.rotation.x=Math.PI/2;let n=Pt(be(.07,1.05,.04,Ae(j.navy),0,.42,.24,.015),ft(_t(.13,.08,gt()),0,0,.25,Math.PI/2)),s=new at(new li(1.2,64),zt(e,{side:Fn}));return s.position.z=.155,s.receiveShadow=!0,i.add(t,s,n,be(.34,.34,.3,gt(),0,1.5,0,.05),be(.56,.24,.42,Jt(j.navy),0,1.74,0,.08),ft(be(.24,.3,.26,Jt(j.navy),0,0,0,.06),1.05,1.1,0,0,0,-.76)),{group:i,size:[4.6,3.8],update(r){n.rotation.z=Nt?-.9:-r.t*1.05,i.position.y=-.25,i.rotation.set(-.18-r.my*.12,-.38+r.mx*.2+(Nt?0:Math.sin(r.t*.5)*.08),.08)}}}function Pp(){let i=new tt,e=["#de087c","#e3262e","#f58220","#ffe100","#96be2a","#12703a","#17a2a2","#35a2db","#0d4c9e","#5b2d8e"],t=new tt,n=0,s=e.map((o,a)=>{let l=Rt(150,440,(u,f,d)=>{u.fillStyle="#fff",u.fillRect(0,0,f,d);for(let m=0;m<5;m++)u.fillStyle=new ze(o).lerp(new ze("#ffffff"),m*.16).getStyle(),u.fillRect(8,8+m*74,f-16,66);u.fillStyle="#c3d0db",u.fillRect(14,390,80,9),u.fillRect(14,408,52,9)}),c=be(.86,2.6,.035,Ae("#fff"),0,1.05,0,.015);c.add(kn(.84,2.56,zt(l),0,0,.0185));let h=Pt(c);return h.position.z=a*.042,t.add(h),h}),r=_t(.09,.55,gt(),0,0,.2);return r.rotation.x=Math.PI/2,t.add(r),t.position.set(0,-1.35,0),i.add(t),{group:i,size:[4.8,3.6],update(o){n=Nt?1:Kt(n,Ke(o.vis*1.8-.2),3,o.dt),s.forEach((a,l)=>{a.rotation.z=-(l-(e.length-1)/2)*(.225+(Nt?0:Math.sin(o.t*.8)*.012))*n}),i.rotation.set(-.25-o.my*.1,-.2+o.mx*.2,0)}}}function Ip(i,{phone:e,email:t}){let n=new tt,s=4.6,r=2.7,o=Rt(1380,810,(u,f,d)=>{u.fillStyle="#fff",u.fillRect(0,0,f,d),mp(u,f,d,d*.8,[j.yellow,j.magenta,j.green,j.navy],34,34,.4),Tn(u,300,190,430,j.navy),u.fillStyle=j.navy,u.font='900 72px "JP Wide"',u.fillText(e,88,452),u.font='700 47px "JP Display"',u.fillText(t,90,530)}),a=Rt(1380,810,(u,f,d)=>{u.fillStyle=j.navy,u.fillRect(0,0,f,d),Br(u,0,d*.4,f,d*.6,j.blue,40),Tn(u,f/2,d/2-20,760)}),l=u=>Pt(be(s,r,.07,Ae("#fff"),0,0,0,.01),kn(s-.02,r-.02,zt(u),0,0,.037)),c=[a,a,o].map(u=>{let f=l(u);return n.add(f),f}),h=0;return{group:n,size:[6.2,5],update(u){h=Nt?1:Kt(h,Ke(u.vis*1.5),2.5,u.dt),[[-.55,1,-.7,.2],[.5,.35,-.25,-.07],[0,-.55,.5,.09]].forEach(([f,d,m,v],p)=>{c[p].position.set(f*h,d*h,m),c[p].rotation.z=v*h}),n.rotation.set(-.2-u.my*.16,-.28+u.mx*.28,0)}}}function Lp(i,{id:e}){let t=Rs(e),n=Pt(yp(),t),s=Pt(n);n.position.y=-1.5;let r=-.4,o=-.4;return Ic(i,{onMove(a){o+=a*.009},onEnd(a){o+=a*.6}}),{group:s,size:[5,4.5],update(a){r=Kt(r,o,9,a.dt),n.rotation.y=r+(Nt?0:Math.sin(a.t*.5)*.14),s.rotation.x=.17,t.userData.tick?.(a.t,a.night)}}}var la=F,bn=(i,e,t)=>Ke((i-e)/(t-e)),Eu=i=>1+(1.6+1)*Math.pow(i-1,3)+1.6*Math.pow(i-1,2),Dp=3,Np=8,Xv=[2.2,2.2,1.2];function*Up(i,{still:e,onStep:t}){let n=new tt,s=4.5,r=2.85,o=3.6,a=o/856,l=L=>(L%3+3)%3,c=0,h=0,u=0,f=Dp,d=e?.9:0,m=(L,K)=>{h+=L,u=0,f=K,t(l(h))},v={go(L){m(L-l(h),Np)},step(L){m(L,Np)}},p=new tt,g=Pt(p),x=new tt,S=Pt(x);n.add(g,S);let y=Rt(1125,712,(L,K,ee)=>{L.fillStyle="#fff",L.fillRect(0,0,K,ee),L.strokeStyle="#cfe3f2",L.lineWidth=2;for(let ue=0;ue<=K;ue+=37.5)L.globalAlpha=Math.round(ue/37.5)%5?.5:1,L.beginPath(),L.moveTo(ue,0),L.lineTo(ue,ee),L.moveTo(0,ue),L.lineTo(K,ue),L.stroke()});p.add(be(s,r,.08,Ae("#fff"),0,0,0,.02),ft(We(new Ct(s-.04,r-.04),zt(y)),0,0,.042));let b=Su(),E=[],_=new Dt({color:j.navy}),M={white:j.navy,magenta:j.magenta,yellow:j.yellow,green:j.green,cyan:j.blue},A=0;for(let{shape:L}of b)for(let K of[L,...L.holes]){let ee=new Mi(K.getPoints().map(Fe=>new la(Fe.x*a,Fe.y*a,.07)),!0,"catmullrom",.1),ue=ee.getLength(),fe=new at(new bi(ee,Math.min(200,Math.round(ue*40)),.013,5,!0),_);E.push({m:fe,c:ee,a:A,l:ue,n:fe.geometry.index.count}),A+=ue,p.add(fe)}yield;let R=b.map(({color:L,shape:K})=>{let ee=new bo(K,6);ee.computeBoundingBox();let ue=ee.boundingBox.getCenter(new la);ee.translate(-ue.x,-ue.y,0);let fe=new at(ee,new Ht({color:M[L],roughness:.7}));return fe.position.set(ue.x*a,ue.y*a,.058),fe.scale.setScalar(.001),fe.receiveShadow=!0,p.add(fe),{m:fe,x:ue.x}}).sort((L,K)=>L.x-K.x),I=[j.navy,j.magenta,j.yellow,j.green,j.blue].map((L,K)=>{let ee=_t(.17,.06,Jt(L),s/2+.38,.9-K*.45,.05);return ee.rotation.x=Math.PI/2,p.add(ee),ee}),O=Pt(_t(.085,1.35,Jt(j.navy),0,1,0),_t(.087,.16,Jt(j.yellow),0,.52,0),_t(.085,.3,Hi(),0,.3,0,.03),_t(.03,.16,gt(),0,.08,0,.004),_t(.06,.1,gt(),0,1.72,0));O.rotation.set(.7,0,-.55);let k=Pt(O);p.add(k),yield;let P=zr(6.3,1.2),V=P.userData;n.add(P);let Y=Rt(1800,1140,(L,K,ee)=>{L.fillStyle=j.blue,L.fillRect(0,0,K,ee),Br(L,0,ee*.3,K,ee*.7,"#1c7fba",30),Tn(L,K/2,ee/2,K*o/s)});yield;let B=44,Q=aa(s,B,zt(Y),8),N=Q.geometry.attributes.position,X=Q.geometry.attributes.uv;x.add(Q);let W=be(s,r,.08,Ae("#fff"),0,0,-.045,.015);x.add(W),yield;let ce=ta(7),ve=L=>Rt(1024,704,(K,ee,ue)=>{K.fillStyle=L?"#333":"#c9d3dc",K.fillRect(0,0,ee,ue);let fe=102.4,Fe=44;for(let Ce=0;Ce<16;Ce++)for(let et=-1;et<11;et++){let ke=ce();K.fillStyle=L?`hsl(0 0% ${62+ke*28}%)`:`hsl(${205+ke*14} ${18+ke*16}% ${84+ke*9}%)`,K.beginPath(),K.roundRect(et*fe+(Ce%2?fe/2:0)+3,Ce*Fe+3,fe-6,Fe-6,5),K.fill()}}),J=ve(!0);J.colorSpace=Ei;let ye=Pt(be(6.7,4.6,.3,di("#e4ebf1"),0,0,-.42,.04),We(new Ct(6.6,4.5),new Ht({map:ve(!1),bumpMap:J,bumpScale:3,roughness:.85}),0,0,-.265));n.add(ye),yield;let pe=ki(o,{depth:62,halo:"#fff0b8"}),Be=[...pe.userData.inner.children].map(L=>(L.geometry.computeBoundingBox(),{m:L,x:L.geometry.boundingBox.getCenter(new la).x})).sort((L,K)=>L.x-K.x);pe.position.z=.012,x.add(pe);let me=[];for(let L of[-1,1])for(let K of[1,-1]){let ee=Pt(_t(.075,.07,gt(),0,0,0,.075,24),_t(.045,.03,Ae("#5b6875"),0,.035,0,.045,6));ee.rotation.x=Math.PI/2,ee.userData={x:L*(s/2-.18),y:K*(r/2-.18)},me.push(ee),x.add(ee)}let Ee=Rt(128,256,(L,K,ee)=>{let ue=L.createLinearGradient(0,0,0,ee);ue.addColorStop(0,"rgba(255,240,190,.85)"),ue.addColorStop(1,"rgba(255,240,190,0)"),L.fillStyle=ue,L.beginPath(),L.moveTo(K*.4,0),L.lineTo(K*.6,0),L.lineTo(K,ee),L.lineTo(0,ee),L.fill()}),it=[-1.35,0,1.35].map(L=>{let K=new Mi([[0,0,-.25],[0,.12,.1],[0,.2,.5],[0,.1,.78],[0,-.02,.82]].map(Ce=>new la(...Ce))),ee=We(new Fi([[.045,.16],[.07,.12],[.1,.07],[.25,-.06],[.24,-.07],[.08,.05]].map(Ce=>new ge(...Ce)),32),Jt(j.yellow),0,-.12,.82);ee.material=ee.material.clone(),ee.material.side=Lt;let ue=new at(new Zt(.07,16,12),new Dt({color:"#8d99a5"}));ue.position.set(0,-.14,.82);let fe=new at(new Ct(1.7,2.5),new Dt({map:Ee,transparent:!0,opacity:0,depthWrite:!1}));fe.position.set(0,-1.4,.5),fe.rotation.x=-.24;let Fe=Pt(We(new bi(K,24,.026,8),gt()),_t(.1,.04,gt(),0,0,-.25).rotateX(Math.PI/2),ee,ue,fe);return Fe.position.set(L,r/2+.3,0),Fe.userData={bulb:ue,beam:fe},ye.add(Fe),Fe}),Ne=new la(s/2-.2,-r/2+.25,.1),$e=new ze("#8d99a5"),Ze=new ze("#fff6d6");return{group:n,size:[7.2,5.3],api:v,update(L){!e&&L.vis>.25&&(u+=L.dt)>=f&&m(1,Dp);let K=h-c,ee=L.dt/Xv[Math.floor(l(c+Math.sign(K)*1e-6))]*Math.max(1,Math.abs(K))*(K<0?1.8:1);e||Math.abs(K)<=ee?c=h=l(h):c+=Math.sign(K)*ee;let ue=l(c),fe=Ke(ue),Fe=Ke(ue-1),Ce=Ke(ue-2),et=fn(Ce),ke=fn(bn(Ce,.06,.9));d=e?.9:Ce>0&&Ce<.5?0:Math.min(.9,d+L.dt*.41);let je=d,G=fn(bn(je,0,.55)),yt=fn(bn(fe,0,.3))*(1-et),st=Ce>0?1-fn(bn(Ce,.6,1)):yt,pt=null;for(let de of E){let ae=Ke((G*A-de.a)/de.l);de.m.visible=ae>0,de.m.geometry.setDrawRange(0,Math.floor(de.n*ae/30)*30),ae>0&&ae<1&&(pt=de.c.getPointAt(ae))}R.forEach((de,ae)=>{let Se=Eu(bn(je,.52+ae*.018,.62+ae*.018));de.m.visible=Se>0,de.m.scale.setScalar(Math.max(1e-5,Se*a))}),I.forEach((de,ae)=>{let Se=Eu(bn(je,.5+ae*.05,.6+ae*.05));de.visible=Se>0,de.scale.setScalar(Math.max(.001,Se))}),k.position.lerp(pt||Ne,e?1:1-Math.exp(-L.dt*(pt?40:5))),k.position.z=.08+(pt?0:.12)+st*3,k.visible=st<.9,p.visible=fe<.34||Ce>0,g.position.set(0,Ce>0?0:yt*3.1,Ce>0?0:-yt),g.rotation.set(-.4*(1-yt),-.38*(1-yt),.05*(1-yt)),p.rotation.y=Ce>0?(ke-1)*Math.PI:0;let Ie=Math.sin(ke*Math.PI)*.13,Mt=Math.cos(ke*Math.PI)*.13;Ce>0?p.position.set(Ie*(ke-1),0,Mt*(ke-1)):p.position.set(0,0,0),Ce>0?S.rotation.copy(g.rotation):S.rotation.set(0,0,0);let Xe=bn(ke,.5,1);x.rotation.y=ke*Math.PI,x.position.set(Ie*ke,0,Mt*ke),x.scale.set(1-Xe*.03,1-Xe*.03,1-Xe*.97);let he=fi(bn(fe,.04,.3)),C=fn(bn(Fe,0,.26)),T=bn(fe,.32,1),z=9,oe=T*z,te=T>=1?1:(Math.floor(oe)+fn(Ke(oe%1*1.5-.25)))/z,xe=1.62,Te=Math.max(.02,(r+.12)*te);P.visible=he>.001&&C<1,P.position.set(0,1.78+(1-he)*4.6+C*5,.1),V.head.position.x=Math.cos(T<1?oe*Math.PI:z*Math.PI+L.t*.7)*V.range,V.beam.material.opacity=T>0&&T<1?.95:.2;let ie=fn(bn(Fe,.08,.34));Q.visible=te>.02;for(let de=0;de<=B;de++){let ae=Te*de/B,Se=Te-ae,qe=Math.min(ae,.5)/.5,ht=e?0:Math.sin(L.t*1.3-ae)*.03*ae,Le=Math.max(0,.45-Se)**2*.55,Qe=xe-ae,lt=.32+Math.sin(qe*1.57)*.3+ht+Le,He=r/2-r*de/B,Tt=Math.min(1,Se/r);for(let kt=0;kt<9;kt++){let Yn=de*9+kt;N.setXYZ(Yn,(kt/8-.5)*s,Qe+(He-Qe)*ie,lt+(.004-lt)*ie),X.setXY(Yn,kt/8,Tt+(1-de/B-Tt)*ie)}}N.needsUpdate=X.needsUpdate=!0,Q.geometry.computeVertexNormals(),W.visible=ie>.6,W.scale.z=Math.max(.01,bn(ie,.6,1));let re=fi(bn(Fe,.02,.32)),Re=fn(bn(Ce,0,.5));ye.visible=Fe>.001&&Re<1,ye.position.set(0,Re*.3-(1-re)*5.6,-Re*4),ye.scale.setScalar(Math.max(.001,1-Re)),me.forEach((de,ae)=>{let Se=bn(Fe,.34+ae*.035,.46+ae*.035);de.visible=Se>0,de.position.set(de.userData.x,de.userData.y,.03+(1-fi(Se))*1.8),de.rotation.y=fi(Se)*14}),pe.visible=Fe>.44,Be.forEach((de,ae)=>{let Se=bn(Fe,.45+ae*.022,.6+ae*.022),qe=Eu(Se);de.m.visible=Se>0,de.m.position.z=(1-qe)*900,de.m.position.y=(1-fi(Se))*160,de.m.rotation.x=(1-fi(Se))*-.7});let U=bn(Fe,.84,1),ne=U<=0?0:U>=1?1:[.9,.1,.7,.15,1,.5,1][Math.floor(U*6.9)]*(1-bn(Ce,0,.15));pe.userData.glow(ne*(.55+L.night*.4)),it.forEach(de=>{de.userData.beam.material.opacity=ne*(.3+L.night*.3),de.userData.bulb.material.color.copy($e).lerp(Ze,ne)});let se=fn(Ke(Fe*1.4))*(1-et);n.rotation.set(-L.my*.06,-.2*yt+se*-.02+L.mx*.1,0),n.position.y=.05}}}function Fp(i,{onSize:e,still:t}){let n=new tt,s=1.25,r=36,o=20,a=new Et,l=new Gn,c=new F,h=new F,u=new F(0,0,1),f=9,d=6,m=1,v=.3,p=3,g=1.8,x=3,S=1.8,y=0,b=0,E=!1,_=!1,M=0,A=!1,R=new Ro().load(sa+"story-printer.webp",()=>{A=!0,b=0});R.colorSpace=rn,R.anisotropy=8;let I=new Ct(1,1,r,o),O=I.attributes.position.array.slice(),k=We(I,zt(R));k.frustumCulled=!1,n.add(k);let P=(L,K,ee)=>{let ue=new xs(L,K,ee);return ue.castShadow=ue.receiveShadow=!0,ue.frustumCulled=!1,n.add(ue),ue},V=P(new Un(.055,.02,10,22),gt(),70),Y=P(new en(.014,.014,1,8),Ae("#1a2532",{roughness:.7}),70),B=P(new Zt(.05,16,12),Jt(j.yellow),70),Q=[0,1,2,3].map(()=>{let L=We(new en(.075,.075,1,24),Hi());return n.add(L),L}),N=Rt(256,256,(L,K)=>{L.fillStyle=j.yellow,L.fillRect(0,0,K,K),L.strokeStyle=L.fillStyle=j.navy,L.lineWidth=22,L.lineCap=L.lineJoin="round",L.beginPath(),L.moveTo(82,174),L.lineTo(174,82),L.moveTo(116,78),L.lineTo(178,78),L.lineTo(178,140),L.moveTo(78,116),L.lineTo(78,178),L.lineTo(140,178),L.stroke()}),X=new hn;X.moveTo(.15,.15),X.lineTo(-.62,.15),X.absarc(-.62,0,.15,Math.PI/2,Math.PI*1.5,!1),X.lineTo(-.3,-.15),X.quadraticCurveTo(-.15,-.15,-.15,-.3),X.lineTo(-.15,-.62),X.absarc(0,-.62,.15,Math.PI,Math.PI*2,!1),X.closePath();let W=new Sn(X,{depth:.05,bevelSize:.012,bevelThickness:.012,bevelSegments:2,curveSegments:14}),ce=[[1,1],[1,-1],[-1,1],[-1,-1]].map(([L,K])=>{let ee=We(W,Jt(j.navy),0,0,.075),ue=Pt(ee);ee.rotation.z=Math.atan2(K,L)-Math.PI/4;for(let et of[[-.6,0],[0,-.6]]){let ke=ft(_t(.055,.05,gt(),0,0,0,.055,6),et[0],et[1],.065,Math.PI/2);ee.add(ke)}let fe=We(new Un(.2,.04,12,40),gt()),Fe=new at(new li(.185,40),new tn({map:N,roughness:.35,clearcoat:1}));Fe.rotation.z=L*K>0?0:Math.PI/2,Fe.position.z=.045;let Ce=Pt(ft(_t(.2,.12,gt(),0,0,0,.2,40),0,0,-.02,Math.PI/2),fe,Fe);return Ce.position.z=.22,ue.add(Ce),n.add(ue),{o:ue,knob:Ce,x:L,y:K}}),ve=L=>{let K=Rt(1e3,100,(ee,ue,fe)=>{ee.fillStyle="#ffd400",ee.fillRect(0,0,ue,fe),ee.fillStyle="#10233c";for(let Fe=0;Fe<100;Fe++)ee.fillRect(Fe*10,0,Fe%10?1.6:3,Fe%10===0?62:Fe%5===0?40:24);ee.font='700 40px "JP Display"';for(let Fe=1;Fe<10;Fe++)ee.fillText(Fe*10,Fe*100+8,90);ee.fillStyle=j.magenta,ee.fillRect(0,0,6,fe),ee.fillRect(6,58,44,36),ee.fillStyle="#fff",ee.fillText("m",12,90)});return K.wrapS=Dn,K},J=[0,1].map(()=>{let L=ve(),K=We(new Ct(1,.24),new tn({map:L,roughness:.35,clearcoat:.6,side:Lt,shadowSide:Lt})),ee=be(.035,.3,.1,gt(),0,0,0,.008);return n.add(K,ee),{t:L,o:K,hook:ee}}),ye=Rt(256,256,(L,K)=>{L.fillStyle=j.navy,L.beginPath(),L.arc(K/2,K/2,K/2,0,7),L.fill(),Tn(L,K/2,K/2,K*.72)}),pe=Pt(be(.74,.74,.34,di(j.yellow),0,0,0,.12),be(.8,.16,.37,Ae("#1a2532",{roughness:.85}),0,-.3,0,.06),be(.16,.8,.37,Ae("#1a2532",{roughness:.85}),-.3,0,0,.06),ft(new at(new li(.24,48),new tn({map:ye,transparent:!0,roughness:.4,clearcoat:1})),.05,.06,.175),be(.16,.1,.2,Jt(j.magenta),.24,.4,0,.03));n.add(pe);let Be=()=>[Math.max(.9,(f-2.5*m)/s),Math.max(.7,(d-2.1*m)/s)],me=(L,K)=>{let[ee,ue]=Be();x=Ke(L,.8,ee),S=Ke(K,.6,ue)},Ee=L=>{let K=i.getBoundingClientRect();return[Math.abs(L.clientX-K.left-K.width/2-.22*m*100)/100,Math.abs(L.clientY-K.top-K.height/2-.22*m*100)/100]},it=([L,K])=>Math.hypot(L-p*s/2-v,K-g*s/2-v)<.55;i.addEventListener("pointerdown",L=>{it(Ee(L))&&(_=E=!0,i.setPointerCapture(L.pointerId),i.classList.add("is-grabbing"),L.preventDefault())}),i.addEventListener("touchstart",L=>{_&&L.preventDefault()},{passive:!1}),i.addEventListener("pointermove",L=>{let K=Ee(L);M=it(K)?1:0,_?me((K[0]-v)*2/s,(K[1]-v)*2/s):i.classList.toggle("is-handle",!!M)});let Ne=()=>{_=!1,i.classList.remove("is-grabbing")};i.addEventListener("pointerup",Ne),i.addEventListener("pointercancel",Ne),i.addEventListener("pointerleave",()=>{M=0});let $e={nudge(L,K){E=!0,me(x+L,S+K)}},Ze=0;return{group:n,size:null,api:$e,layout(L,K){f=L,d=K,m=Ke(L/8,.5,1),v=.34*m,E&&me(x,S)},update(L){if(!E){let[T,z]=Be(),oe=t?1:fn(Ke(L.vis*1.4-.2));x=T*(.45+.55*oe),S=Math.min(z*(.55+.45*oe),x*.62)}let K=p,ee=g;p=t?x:Kt(p,x,10,L.dt),g=t?S:Kt(g,S,10,L.dt),y=Kt(y,Ke((Math.abs(p-K)+Math.abs(g-ee))*12),3,L.dt),Ze=Kt(Ze,_?1:M*.6,10,L.dt);let ue=p*s,fe=g*s,Fe=I.attributes.position,Ce=ue/2+v,et=fe/2+v;n.position.set(.22*m,-.22*m,0);for(let T=0;T<Fe.count;T++){let z=O[T*3],oe=O[T*3+1],te=(1-4*z*z)*(1-4*oe*oe);Fe.setXYZ(T,z*ue,oe*fe,.06+te*(.08+(t?0:Math.sin(z*9+L.t*2.2)*.025+Math.sin(oe*8-L.t*3+z*6)*(.015+y*.2))))}Fe.needsUpdate=!0,I.computeVertexNormals(),A&&Math.abs(ue/fe-b)>.002&&(b=ue/fe,Mu(R,b)),[[0,et,Ce*2,1],[0,-et,Ce*2,1],[-Ce,0,et*2,0],[Ce,0,et*2,0]].forEach(([T,z,oe,te],xe)=>{Q[xe].position.set(T,z,0),Q[xe].scale.set(m,oe,m),Q[xe].rotation.z=te?Math.PI/2:0});let ke=0,je=Math.max(2,Math.round(ue/(.8*m))),G=Math.max(1,Math.round(fe/(.8*m))),yt=.12*m,st=(T,z,oe,te)=>{if(ke>=70)return;let xe=v+yt;V.setMatrixAt(ke,a.compose(h.set(T,z,.085),l.identity(),c.setScalar(m)));let Te=Math.sin(L.t*18+ke)*y*.03;Y.setMatrixAt(ke,a.compose(h.set(T+oe*xe/2,z+te*xe/2+Te,.09),l.setFromAxisAngle(u,oe?Math.PI/2:0),c.set(m,xe,m))),B.setMatrixAt(ke,a.compose(h.set(T+oe*xe,z+te*xe,.09+.05*m),l.identity(),c.setScalar(m))),ke++};for(let T of[-1,1]){for(let z=0;z<=je;z++){let oe=(z/je-.5)*(ue-yt*2-.5*m);st(oe,T*(fe/2-yt),0,T)}for(let z=0;z<=G;z++)st(T*(ue/2-yt),(z/G-.5)*(fe-yt*2-.5*m),T,0)}for(let T of[V,Y,B])T.count=ke,T.instanceMatrix.needsUpdate=!0;ce.forEach(T=>{T.o.position.set(T.x*Ce,T.y*et,0),T.o.scale.setScalar(m),T.knob.scale.setScalar(1+Ze*.22),T.knob.position.z=.22+Ze*.05});let pt=et+.42*m,Ie=-Ce-.42*m;pe.position.set(Ie-.05*m,pt+.05*m,.06),pe.scale.setScalar(m*.95),pe.rotation.z=y*.12;let Mt=J[0],Xe=J[1],he=ue/2-Ie,C=pt+fe/2;Mt.o.position.set(Ie+he/2,pt,.02),Mt.o.scale.set(he,m,1),Mt.t.repeat.x=he/s,Mt.t.offset.x=-(he-ue)/s,Mt.hook.position.set(ue/2,pt-.02,.03),Mt.hook.scale.setScalar(m),Mt.hook.rotation.z=0,Xe.o.position.set(Ie,pt-C/2,.01),Xe.o.scale.set(C,m,1),Xe.o.rotation.z=-Math.PI/2,Xe.t.repeat.x=C/s,Xe.t.offset.x=-(C-fe)/s,Xe.hook.position.set(Ie,-fe/2,.03),Xe.hook.scale.setScalar(m),Xe.hook.rotation.z=Math.PI/2,e(p,g,.22*m,pt-.22*m+.2*m,Ie+.22*m-.2*m,-.22*m)}}}function Op(i,{still:e}){let s=["#00a3e0","#e6007e","#ffd800","#7ab800","#ff6a13","#5b2d8e"].map(d=>new F(...new ze(d).convertLinearToSRGB().toArray())),r=[...Array(12)].map(()=>new Ft),o=5,a=4.6,l=innerWidth<720,c={b:{value:r},col:{value:s},t:{value:0},night:{value:0},px:{value:.01}},h=new at(new Ct(o+1.6,a+1.6),new un({transparent:!0,depthWrite:!1,uniforms:c,vertexShader:"varying vec2 p; void main(){ p = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1. ); }",fragmentShader:`varying vec2 p; uniform vec4 b[12]; uniform vec3 col[6]; uniform float t, night, px;
      float smin( float a, float c, float k ){ float h = max( k - abs( a - c ), 0. ) / k; return min( a, c ) - h * h * k * .25; }
      float wob( vec3 q, float i ){ return sin( q.x * 2.6 + t * 1.5 + i ) * sin( q.y * 2.9 - t * 1.2 + i * 2. ) * .05 + sin( q.x * 6.1 - q.y * 4.7 + t * 2.3 + i * 3. ) * .011 + sin( q.z * 5. + q.y * 5.3 + t * 1.9 ) * .01; }
      vec2 map( vec3 q ){ vec2 r = vec2( 9., 0. ); for ( int i = 0; i < 6; i ++ ) { vec4 u = b[ i * 2 ], v = b[ i * 2 + 1 ]; float d = smin( length( q - u.xyz ) - u.w, length( q - v.xyz ) - v.w, .42 ) + wob( q, float( i ) ); if ( d < r.x ) r = vec2( d, float( i ) ); } return r; }
      float bx( vec2 v, vec2 c, vec2 s, float e ){ vec2 d = abs( v - c ) - s; return smoothstep( e, -e, max( d.x, d.y ) ); }
      vec3 env( vec3 r ){                                                          // estudio: caja de luz, tira lateral y piso claro
        vec3 c = mix( vec3( 1.05, 1.08, 1.12 ), vec3( .16, .2, .28 ), smoothstep( -.16, .02, r.y ) ); c += vec3( .5, .55, .62 ) * smoothstep( .25, 1., r.y ); vec2 v = r.xy / ( abs( r.z ) + .35 );
        float fr = step( -.35, r.z ); c += vec3( 15. ) * bx( v, vec2( -.6, .74 ), vec2( .3, .23 ), .03 ) * ( 1. - .85 * bx( v, vec2( -.6, .74 ), vec2( .012, .4 ), .01 ) ) * fr; c += vec3( 7., 7.4, 8. ) * bx( v, vec2( 1.0, .12 ), vec2( .07, .75 ), .025 ) * fr; c += vec3( 4. ) * bx( v, vec2( -.1, -1.1 ), vec2( .62, .06 ), .04 ) * fr; return c * ( 1. - night * .35 ); }
      void main(){
        float near = 9.; vec3 sh = vec3( 0. ); float sa = 0., near2 = .0001; vec3 L = normalize( vec3( -.42, .62, .85 ) );
        for ( int i = 0; i < 12; i ++ ) { vec4 u = b[ i ]; near = min( near, length( p - u.xy ) - u.w ); if ( u.w < .02 ) continue;
          vec2 c = u.xy - L.xy / L.z * ( u.z + 1.5 ); float d = length( p - c ) / u.w, a = smoothstep( 1.5, .45, d ); if ( a > sa ) sa = a; vec3 k = col[ i / 2 ]; sh += k * a; near2 += a; }
        vec4 o = vec4( mix( vec3( .012, .08, .17 ), sh / near2, .42 ), sa * .34 );
        if ( near < .22 ) {
          vec3 q = vec3( p, 2.2 ), D = vec3( 0., 0., -1. ); float d = 1., m = 9.; vec2 h; vec3 best = q;
          for ( int i = 0; i < 44; i ++ ) { h = map( q ); d = h.x; if ( d < m ) { m = d; best = q; } if ( d < .002 || q.z < -1.6 ) break; q += D * d * .92; }
          float a = 1. - smoothstep( 0., px * 1.5, m );
          if ( a > .003 ) {
            q = best; vec2 e = vec2( .006, -.006 ); vec3 N = normalize( e.xyy * map( q + e.xyy ).x + e.yyx * map( q + e.yyx ).x + e.yxy * map( q + e.yxy ).x + e.xxx * map( q + e.xxx ).x );
            vec3 c = col[ int( map( q ).y + .5 ) ]; float nv = clamp( N.z, 0., 1. ), F = .055 + .945 * pow( 1. - nv, 4.2 ), nl = dot( N, L );
            float ao = clamp( .35 + 2.2 * map( q + N * .28 ).x, 0., 1. );
            vec3 deep = c * c * ( .38 + .22 * c ), body = mix( deep, c, smoothstep( -.4, .8, nl ) ) * mix( .5, 1., smoothstep( 0., .7, nv ) );                       // pigmento denso
            body += c * pow( clamp( dot( N, normalize( vec3( .5, -.72, .35 ) ) ), 0., 1. ), 2.4 ) * .85;                       // luz que atraviesa la gota
            vec3 r = reflect( D, N ), f = body * mix( .62, 1.05, ao ) * ( 1. - night * .25 ) + env( r ) * F;
            vec3 hv = normalize( L + vec3( 0., 0., 1. ) ); f += vec3( 1.7 ) * smoothstep( .9965, .9985, dot( N, hv ) ) + vec3( .35 ) * pow( max( dot( N, hv ), 0. ), 90. );
            o = mix( o, vec4( f, 1. ), a );
          }
        }
        if ( o.a < .004 ) discard; gl_FragColor = o; }`}));h.frustumCulled=!1;let u=Pt(h),f=s.map((d,m)=>{let v=m/6*6.28;return{x:Math.cos(v)*1.3,y:Math.sin(v)*1.1,z:0,vx:0,vy:0,vz:0,r:[.66,.58,.62,.44,.5,.4][m]}});return{group:u,size:[o,a],update(d){let m=u.parent.scale.x||1,v=d.wx/m,p=d.wy/m,g=Math.abs(v)<2.8&&Math.abs(p)<2.6,x=e?0:2,S=d.dt/2,y=d.t;c.t.value=e?1:y,c.night.value=d.night,c.px.value=.01/m*(l?1:.8);for(let b=0;b<x;b++)for(let E=0;E<6;E++){let _=f[E],M=-_.x*1.1+Math.cos(y*.5+E*1.9)*.85-_.y*.28,A=-_.y*1.25+Math.sin(y*.43+E*2.3)*.85+_.x*.28,R=-_.z*2.5;for(let I=0;I<6;I++)if(I!==E){let O=f[I],k=_.x-O.x,P=_.y-O.y,V=_.z-O.z+(E-I)*.001,Y=Math.hypot(k,P,V)||.01,B=_.r+O.r+.1-Y;B>0&&(M+=k/Y*B*34,A+=P/Y*B*34,R+=V/Y*B*12)}if(g){let I=_.x-v,O=_.y-p,k=Math.hypot(I,O)||.01,P=1.15-k;P>0&&(M+=I/k*P*16,A+=O/k*P*16)}_.vx=(_.vx+M*S)*(1-1.6*S),_.vy=(_.vy+A*S)*(1-1.6*S),_.vz=(_.vz+R*S)*(1-2.5*S),_.x=Ke(_.x+_.vx*S,-2.1,2.1),_.y=Ke(_.y+_.vy*S,-1.9,1.9),_.z=Ke(_.z+_.vz*S,-.5,.5)}f.forEach((b,E)=>{let _=y*(.7+E*.07)+E*2,M=.8+.62*Math.sin(y*.6+E*1.7);r[E*2].set(b.x,b.y,b.z,b.r),r[E*2+1].set(b.x+Math.cos(_)*b.r*M*1.15,b.y+Math.sin(_)*b.r*M*1.15,b.z+Math.sin(_*.7)*.15,b.r*.46)})}}}var Yv={type:ni,format:ii},$v={type:Fo,format:Oo},wu=new Xs(-1,1,1,-1,0,1),Bp=new Bt;Bp.setAttribute("position",new ot([-1,-1,0,3,-1,0,-1,3,0],3));var Lc=(i,e,t={})=>new on(i,e,{...$v,depthBuffer:!1,...t});function Dc(i,e,t={}){let n={};for(let o in e)n[o]={value:e[o]};let s=new at(Bp,new un({uniforms:n,fragmentShader:`varying vec2 q;
`+i,vertexShader:"varying vec2 q; void main(){ q = position.xy * .5 + .5; gl_Position = vec4( position.xy, 0., 1. ); }",depthTest:!1,depthWrite:!1,toneMapped:!1,...t}));s.frustumCulled=!1;let r=new yi;return r.add(s),{s:r,u:n,m:s}}var Cs={mTex:{value:null},mMat:{value:new Et},mY:{value:0},mOn:{value:0},mWet:{value:0}},zp=[],Hp=[];function Hr(i,{base:e=.04,gain:t=.6,puddle:n=0,blur:s=2,bend:r=.05}={}){return i.onBeforeCompile=o=>{Object.assign(o.uniforms,Cs),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 mMat; uniform float mY; varying vec4 vMir; varying vec3 vWp;`).replace("#include <project_vertex>",`#include <project_vertex>
vWp = ( modelMatrix * vec4( transformed, 1. ) ).xyz; vMir = mMat * vec4( vWp.x, 2. * mY - vWp.y, vWp.z, 1. );`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
      uniform sampler2D mTex; uniform float mOn, mWet; varying vec4 vMir; varying vec3 vWp;
      float mh( vec2 v ){ return fract( sin( dot( v, vec2( 127.1, 311.7 ) ) ) * 43758.5453 ); }
      float mn( vec2 v ){ vec2 i = floor( v ), f = fract( v ); f = f * f * ( 3. - 2. * f ); return mix( mix( mh( i ), mh( i + vec2( 1, 0 ) ), f.x ), mix( mh( i + vec2( 0, 1 ) ), mh( i + 1. ), f.x ), f.y ); }`).replace("#include <opaque_fragment>",`if ( mOn > 0. && vMir.w > 0. ) {
        float nv = saturate( dot( nonPerturbedNormal, normalize( vViewPosition ) ) ), fr = ${e.toFixed(3)} + ${t.toFixed(3)} * pow( 1. - nv, 3. );
        float pool = ${n?`smoothstep( .5, .66, mn( vWp.xz * 1.3 ) * .65 + mn( vWp.xz * 4.1 ) * .35 ) * ${n.toFixed(3)} * mWet`:"0."};
        vec2 st = vMir.xy / vMir.w + ( normal - nonPerturbedNormal ).xy * ${r.toFixed(3)} * ( 1. - pool * .9 ); float lod = ${s.toFixed(2)} * ( 1. - pool * .5 ); vec2 e = exp2( lod ) / vec2( textureSize( mTex, 0 ) );
        vec3 rf = textureLod( mTex, st, lod ).rgb * .36 + ( textureLod( mTex, st + e, lod ).rgb + textureLod( mTex, st - e, lod ).rgb + textureLod( mTex, st + vec2( e.x, -e.y ), lod ).rgb + textureLod( mTex, st + vec2( -e.x, e.y ), lod ).rgb ) * .16;
        outgoingLight = mix( outgoingLight * ( 1. - pool * .4 ), min( rf, vec3( 4. ) ), saturate( mix( fr, .22 + fr * 1.1, pool ) ) * mOn );
      }
      #include <opaque_fragment>`)},i.customProgramCacheKey=()=>["mir",e,t,n,s,r].join(),i}var kr=i=>(zp.push(i),i),Tu=i=>(Hp.push(i),i),Zv=`uniform sampler2D t; uniform vec2 px; uniform float cut;
  vec3 s( vec2 o ){ return clamp( textureLod( t, q + o * px, 0. ).rgb, 0., 12. ); }
  void main(){ vec3 c = s( vec2( 0 ) ) * .125 + ( s( vec2( -1, -1 ) ) + s( vec2( 1, -1 ) ) + s( vec2( -1, 1 ) ) + s( vec2( 1, 1 ) ) ) * .125 + ( s( vec2( -2, 0 ) ) + s( vec2( 2, 0 ) ) + s( vec2( 0, -2 ) ) + s( vec2( 0, 2 ) ) ) * .0625 + ( s( vec2( -2, -2 ) ) + s( vec2( 2, -2 ) ) + s( vec2( -2, 2 ) ) + s( vec2( 2, 2 ) ) ) * .03125;
    if ( cut > 0. ) { float b = max( c.r, max( c.g, c.b ) ), k = clamp( b - cut + .25, 0., .5 ); c *= max( k * k, b - cut ) / max( b, 1e-4 ); }
    gl_FragColor = vec4( c, 1. ); }`,Jv=`uniform sampler2D t; uniform vec2 px; uniform float k;
  vec3 s( float x, float y ){ return textureLod( t, q + vec2( x, y ) * px, 0. ).rgb; }
  void main(){ gl_FragColor = vec4( ( s( 0., 0. ) * 4. + ( s( -1., 0. ) + s( 1., 0. ) + s( 0., -1. ) + s( 0., 1. ) ) * 2. + s( -1., -1. ) + s( 1., -1. ) + s( -1., 1. ) + s( 1., 1. ) ) / 16. * k, 1. ); }`,Kv=`precision highp sampler2DShadow; uniform sampler2D dep; uniform sampler2DShadow sh; uniform mat4 inv, sm; uniform vec3 eye, col; uniform float reach, y0, fall;
  void main(){ vec4 w = inv * vec4( vec3( q, textureLod( dep, q, 0. ).r ) * 2. - 1., 1. ); vec3 d = w.xyz / w.w - eye; float L = length( d ); d /= L; L = min( L, reach );
    float j = fract( 52.9829189 * fract( dot( floor( mod( gl_FragCoord.xy, 4. ) ), vec2( .7548777, .5698403 ) ) ) ), dt = L / float( N ), a = 0.;
    for ( int i = 0; i < N; i ++ ) { vec3 p = eye + d * ( float( i ) + j ) * dt; vec3 s = ( sm * vec4( p, 1. ) ).xyz; a += textureLod( sh, vec3( s.xy, s.z - .0006 ), 0. ) * exp( - max( p.y - y0, 0. ) * fall ); }
    gl_FragColor = vec4( col * a * dt / reach, 1. ); }`,jv=`uniform sampler2D t, bl, vo; uniform vec2 vpx; uniform float bloom, n, rays, asp, sharp;
  void main(){ vec3 c = textureLod( t, q, 0. ).rgb;
    if ( sharp > 0. ) { vec2 x = 1. / vec2( textureSize( t, 0 ) ); vec3 a = textureLod( t, q + vec2( x.x, 0. ), 0. ).rgb, b = textureLod( t, q - vec2( x.x, 0. ), 0. ).rgb, d = textureLod( t, q + vec2( 0., x.y ), 0. ).rgb, e = textureLod( t, q - vec2( 0., x.y ), 0. ).rgb;
      c = clamp( c + ( c - ( a + b + d + e ) * .25 ) * sharp, min( c, min( min( a, b ), min( d, e ) ) ), max( c, max( max( a, b ), max( d, e ) ) ) ); }   // nitidez al ampliar, sin halos
    if ( rays > 0. ) { vec3 v = vec3( 0. ); for ( int i = 0; i < 2; i ++ ) for ( int k = 0; k < 2; k ++ ) v += textureLod( vo, q + ( vec2( i, k ) * 2. - 1. ) * vpx, 0. ).rgb; c += v * .25; }
    c += textureLod( bl, q, 0. ).rgb * bloom;
    // hombro suave: las tintas quedan iguales y solo se comprimen las luces altas
    c = max( c, 0. ); c = mix( c, .72 + .28 * ( 1. - exp( ( .72 - c ) / .28 ) ), step( .72, c ) );
    c = mix( c * 12.92, 1.055 * pow( c, vec3( 1. / 2.4 ) ) - .055, step( .0031308, c ) );
    // gradaci\xF3n: sombras fr\xEDas, luces c\xE1lidas; al atardecer m\xE1s dorado y de noche m\xE1s azul
    float dusk = 1. - abs( n - .5 ) * 2., nt = max( n * 2. - 1., 0. ), l = dot( c, vec3( .2126, .7152, .0722 ) );
    vec3 lo = mix( mix( vec3( -.012, .0, .018 ), vec3( .012, -.012, .03 ), dusk ), vec3( -.018, -.002, .034 ), nt ), hi = mix( mix( vec3( .012, .006, -.012 ), vec3( .05, .012, -.04 ), dusk ), vec3( .016, .008, -.006 ), nt );
    c += mix( lo, hi, smoothstep( .1, .85, l ) ) * smoothstep( 0., .06, l ); c = clamp( c, 0., 1. );
    c = mix( c, c * c * ( 3. - 2. * c ), .2 ); c = mix( vec3( dot( c, vec3( .2126, .7152, .0722 ) ) ), c, 1.07 );
    vec2 e = ( q - .5 ) * vec2( min( asp, 1.6 ), 1. ); c *= 1. - .3 * smoothstep( .35, 1.15, length( e ) );
    c += ( fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( .06711056, .00583715 ) ) ) ) - .5 ) / 160.;    // grano fijo: evita las bandas del cielo sin hormiguear
    gl_FragColor = vec4( clamp( c, 0., 1. ), 1. ); }`;function kp(i){let e=i?4:5,t=Lc(4,4,{...Yv,depthBuffer:!0,samples:4,depthTexture:new jn(4,4,Hn)}),n=Lc(4,4,{depthBuffer:!0,generateMipmaps:!0,minFilter:ti}),s=Lc(4,4),r=[...Array(e)].map(()=>Lc(4,4)),o=Dc(Zv,{t:null,px:new ge,cut:0}),a=Dc(Jv,{t:null,px:new ge,k:1},{blending:Lr,blendSrc:Ss,blendDst:Ss,blendEquation:ns,transparent:!0}),l=Dc(Kv,{dep:t.depthTexture,sh:null,inv:new Et,sm:null,eye:new F,col:new ze,reach:1,y0:0,fall:1},{defines:{N:14}}),c=Dc(jv,{t:t.texture,bl:r[0].texture,vo:s.texture,vpx:new ge,bloom:1,n:0,rays:0,asp:1.8,sharp:0}),h=new cn,u=new F,f=new F,d=new Jn,m=new Ft,v=new Ft,p=[],g=(N,X,W)=>{N.setRenderTarget(W),N.render(X.s,wu)},x=N=>{N.state.buffers.depth.setMask(!0),N.state.buffers.color.setMask(!0),N.clear()},S=0,y=0,b=i?1:0,E=0,_=0,M=0,A=null,R=0,I=!1,O=!1,k=0,P=-1;function V(N){if(!I){if(R&&N>R*.96&&Math.abs(N-33.3)<1.6){b--,S=0,I=!0;return}N>21&&b<3?(R=N,b++,S=0):R=0}}function Y(N,X){let W=[24e5,95e4,75e4,6e5][b],ce=Math.min(1,Math.sqrt(W/(N*X)));if(N=Math.max(8,Math.round(N*ce)),X=Math.max(8,Math.round(X*ce)),N===S&&X===y)return;S=N,y=X;let ve=[.5,.36,.3,.3][b];O=!1,P=-1,t.setSize(N,X),n.setSize(Math.round(N*ve),Math.round(X*ve)),s.setSize(N>>1,X>>1),r.forEach((J,ye)=>J.setSize(Math.max(2,N>>ye+1),Math.max(2,X>>ye+1))),c.u.vpx.value.set(1/(N>>1),1/(X>>1)),c.u.asp.value=N/X}function B(N,X,W,ce){W.updateMatrixWorld(),h.position.setFromMatrixPosition(W.matrixWorld),u.set(0,0,-1).transformDirection(W.matrixWorld).add(h.position),f.set(0,1,0).transformDirection(W.matrixWorld),h.position.y=2*ce-h.position.y,u.y=2*ce-u.y,f.y*=-1,h.up.copy(f),h.lookAt(u),h.near=W.near,h.far=W.far,h.updateMatrixWorld();let ve=h.projectionMatrix.copy(W.projectionMatrix),J=ve.elements;J[8]*=-1,Cs.mMat.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(ve).multiply(h.matrixWorldInverse),Cs.mY.value=ce,d.set(u.set(0,1,0),-ce-.001).applyMatrix4(h.matrixWorldInverse),m.set(d.normal.x,d.normal.y,d.normal.z,d.constant),v.set((Math.sign(m.x)+J[8])/J[0],(Math.sign(m.y)+J[9])/J[5],-1,(1+J[10])/J[14]),m.multiplyScalar(2/m.dot(v)),J[2]=m.x,J[6]=m.y,J[10]=m.z+1,J[14]=m.w,h.projectionMatrixInverse.copy(ve).invert(),p.length=0;for(let pe of[...zp,...Hp])pe.visible&&(pe.visible=!1,p.push(pe));let ye=N.shadowMap.autoUpdate;N.shadowMap.autoUpdate=!1,N.setRenderTarget(n),x(N),N.render(X,h),N.shadowMap.autoUpdate=ye;for(let pe of p)pe.visible=!0}let Q=(N,X,W,ce,ve)=>{N.setRenderTarget(null),N.setScissorTest(!0),N.setScissor(X,W,ce,ve-1),N.setViewport(X,W,ce,ve),N.render(c.s,wu)};return{target:t,get tier(){return b},set tier(N){b=N,S=0},choose(N){let X=N.getContext(),W=X.getExtension("WEBGL_debug_renderer_info"),ce=String(X.getParameter(W?W.UNMASKED_RENDERER_WEBGL:X.RENDERER));/swiftshader|llvmpipe|basic render/i.test(ce)?b=3:b<1&&/intel|iris|uhd|radeon\(tm\) graphics|vega|mali|adreno|powervr/i.test(ce)&&!/arc\b/i.test(ce)&&(b=1)},lock(N){b=N,S=0,I=!0},supported(N){return A??=N.extensions.has("EXT_color_buffer_float")||N.extensions.has("EXT_color_buffer_half_float")},warm(N){for(let[X,W]of[[o,s],[a,s],[l,s],[c,null]])N.setRenderTarget(W),N.compile(X.s,wu);N.setRenderTarget(null)},render(N,X,W,ce,ve,J,ye,pe){let Be=N.getPixelRatio();if(Y(J*Be,ye*Be),pe.hold&&O){Q(N,ce,ve,J,ye);return}let me=performance.now(),Ee=me-M;M=me,!pe.busy&&Ee<90?(E+=Ee,++_===75&&(V(E/_),E=_=0)):E=_=0,N.setScissorTest(!1),Cs.mOn.value=0,b<3&&pe.mirror>.004&&((!b||pe.y!==P||k++%2===0)&&(Cs.mTex.value=null,B(N,X,W,pe.y),P=pe.y),Cs.mTex.value=n.texture,Cs.mOn.value=pe.mirror,Cs.mWet.value=pe.wet),N.setRenderTarget(t),x(N),N.render(X,W);let it=b<2&&pe.rays>.001;if(it){let Ne=l.u;Ne.sh.value=pe.sun.shadow.map.depthTexture,Ne.sm.value=pe.sun.shadow.matrix,Ne.inv.value.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse).invert(),Ne.eye.value.setFromMatrixPosition(W.matrixWorld),Ne.col.value.copy(pe.tone).multiplyScalar(pe.rays),Ne.reach.value=pe.reach,Ne.y0.value=pe.y,Ne.fall.value=pe.fall,g(N,l,s)}for(let Ne=0;Ne<e;Ne++){let $e=Ne?r[Ne-1]:t;o.u.t.value=$e.texture,o.u.px.value.set(1/$e.width,1/$e.height),o.u.cut.value=Ne?0:1.05,g(N,o,r[Ne])}for(let Ne=e-1;Ne>0;Ne--)a.u.t.value=r[Ne].texture,a.u.px.value.set(1/r[Ne].width,1/r[Ne].height),a.u.k.value=.82,g(N,a,r[Ne-1]);c.u.n.value=pe.n,c.u.bloom.value=.16+.1*pe.n,c.u.rays.value=it?1:0,c.u.sharp.value=b?.5:0,O=!0,Q(N,ce,ve,J,ye)}}}var Gi=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.i=[]}quad(e,t,n,s=[0,0,1,1],r=null,o=r){let a=this.p.length/3,l=new F().crossVectors(new F(...t),new F(...n)).normalize();for(let[c,h]of[[0,0],[1,0],[1,1],[0,1]]){this.p.push(e[0]+t[0]*c+n[0]*h,e[1]+t[1]*c+n[1]*h,e[2]+t[2]*c+n[2]*h),this.n.push(l.x,l.y,l.z),this.u.push(s[0]+(s[2]-s[0])*c,s[1]+(s[3]-s[1])*h);let u=h?r:o;r&&this.c.push(u.r,u.g,u.b)}this.i.push(a,a+1,a+2,a,a+2,a+3)}box(e,t,n,s,r,o,a,{sides:l=!0,top:c=!0,uv:h=null,ao:u=1}={}){let f=e-s/2,d=n-o/2,m=(p,g)=>h?[0,0,p*h,g*h]:void 0,v=u<1?a.clone().multiplyScalar(u):a;l&&(this.quad([f,t,d+o],[s,0,0],[0,r,0],m(s,r),a,v),this.quad([f+s,t,d+o],[0,0,-o],[0,r,0],m(o,r),a,v),this.quad([f+s,t,d],[-s,0,0],[0,r,0],m(s,r),a,v),this.quad([f,t,d],[0,0,o],[0,r,0],m(o,r),a,v)),c&&this.quad([f,t+r,d+o],[s,0,0],[0,0,-o],m(s,o),a)}mesh(e){let t=new Bt,n=(s,r,o)=>t.setAttribute(s,new ot(r,o));return n("position",this.p,3),n("normal",this.n,3),n("uv",this.u,2),this.c.length&&n("color",this.c,3),t.setIndex(this.i),We(t,e)}};function*Qv(i,e){let r=[...Array(64)].map(()=>e()<.46?.4+e()*.6:0),o=(g,x)=>{for(let S=0;S<8;S++)for(let y=0;y<8;y++)x(g,y*64,S*64,S*8+y)},a=[[[14,12,36,40]],[[2,16,60,30]],[[10,6,18,52],[36,6,18,52]],[[3,3,58,58]]][i],l=(g,x,S,y=0)=>a.forEach(([b,E,_,M])=>g.fillRect(x+b-y,S+E-y,_+y*2,M+y*2)),c=Rt(512,512,g=>{g.fillStyle="#fff",g.fillRect(0,0,512,512),o(g,(x,S,y,b)=>{let E=x.createLinearGradient(0,y,0,y+64),_=40+b*37%30;E.addColorStop(0,`rgb(${_+40},${_+84},${_+122})`),E.addColorStop(1,`rgb(${_},${_+34},${_+66})`),x.fillStyle="rgba(6,47,94,.2)",l(x,S,y,2),x.fillStyle=E,l(x,S,y),x.fillStyle="rgba(235,242,248,.5)";for(let[M,A,R,I]of a)b%3===0&&x.fillRect(S+M,y+A,R,I*(.2+b%5*.09)),i!==2&&x.fillRect(S+M+R/2-1,y+A,2,I);x.fillStyle="rgba(6,47,94,.18)",x.fillRect(S,y+64-3,64,3)})});yield;let h=Rt(512,512,g=>{g.fillStyle="#000",g.fillRect(0,0,512,512),o(g,(x,S,y,b)=>{if(!r[b])return;let E=x.createLinearGradient(0,y,0,y+64),_=`255,${196+b%5*10},${112+b%7*12}`;E.addColorStop(0,`rgba(${_},${r[b]})`),E.addColorStop(1,`rgba(${_},${r[b]*.5})`),x.fillStyle=E,l(x,S,y)})});yield;let u=document.createElement("canvas");u.width=u.height=512;let f=u.getContext("2d",{willReadFrequently:!0});f.fillStyle="#b4b4b4",f.fillRect(0,0,512,512),o(f,(g,x,S)=>{g.fillStyle="#7c7c7c",g.fillRect(x,S+64-3,64,3),g.fillStyle="#fff";for(let[y,b,E,_]of a)g.fillRect(x+y-3,S+b+_,E+6,4);g.fillStyle="#000",l(g,x,S)});let d=f.getImageData(0,0,512,512).data,m=new Float32Array(512*512);for(let g=0;g<512;g++)for(let x=0;x<512;x++)m[(511-g)*512+x]=d[(g*512+x)*4]/255;yield;let v=pu(512,m,1.5);yield;let p=tp(512,(g,x,S)=>m[S]<.05?[0,34,150]:[0,200+(Bn(g*.12,x*.12,i)-.5)*60,0]);return c.wrapS=c.wrapT=h.wrapS=h.wrapT=Dn,new Ht({map:c,emissiveMap:h,emissive:"#fff",emissiveIntensity:0,vertexColors:!0,roughness:1,metalness:1,roughnessMap:p,metalnessMap:p,normalMap:v})}var Au=i=>new un({uniforms:{c:{value:new ze(i)},k:{value:0}},transparent:!0,depthWrite:!1,fog:!1,blending:Lr,blendSrc:Ss,blendDst:Ss,vertexShader:`varying vec3 vN, vE; varying float h; void main(){ vec4 p = vec4( position, 1. ); vec3 n = normal;
    #ifdef USE_INSTANCING
      p = instanceMatrix * p; n = mat3( instanceMatrix ) * n;
    #endif
    p = modelViewMatrix * p; vN = normalMatrix * n; vE = - p.xyz; h = uv.y; gl_Position = projectionMatrix * p; }`,fragmentShader:"uniform vec3 c; uniform float k; varying vec3 vN, vE; varying float h; void main(){ float L = length( vE ), f = pow( abs( dot( normalize( vN ), vE / L ) ), 2.5 ) * pow( max( h, 0. ), 2.2 ) * smoothstep( .05, .5, L ) * exp( - L * .05 ); gl_FragColor = vec4( c * f * k, 0. ); }"});function*Gp(i,e,{NX:t=7,NZ:n=5,reserve:s={},slab:r=!0,skip:o={x:[],z:[]}}={}){let a=ta(i),l=new tt,c=1.5,h=.62,u=c+h,f=t*u+h,d=n*u+h,m=[];for(let H=0;H<4;H++)m.push(yield*Qv(H,a)),yield;let v=m.map(()=>new Gi),p=new Gi,g=new Gi,x=new Gi,S=new Gi,y=new Gi,b=[...Array(6)].map(()=>new Gi),E=H=>new ze(H),_=E("#ffffff"),M=["#ffffff","#ffffff","#eaf4fb","#fdf3d8","#fbe3ee","#e9f3d3","#d5ebf8"].map(E),A=[j.magenta,j.yellow,j.blue,j.green,"#f58220",j.navy].map(E),R=E("#b9c7d4"),I=E("#dfe8ef"),O=E("#a9cf4a"),k=H=>-f/2+h+c/2+H*u,P=H=>-d/2+h+c/2+H*u,V=be(f+.3,.34,d+.3,Ae("#ffffff",{roughness:.5}),0,-.19,0,.08),Y=np(),B=We(new Ct(f,d),Hr(new Ht({color:"#3a4f67",...Y,normalScale:new ge(.7,.7)}),{base:.03,gain:.5,puddle:1,blur:2.6,bend:.025}),0,.001,0);kr(B);for(let H=0,le=B.geometry.attributes.uv;H<le.count;H++)le.setXY(H,le.getX(H)*f/.9,le.getY(H)*d/.9);B.rotation.x=-Math.PI/2,B.castShadow=!1,l.add(B),r&&l.add(V);let Q=E("#f4f7fa");for(let H=0;H<=t;H++)for(let le=-d/2+.15;le<d/2;le+=.42)p.quad([-f/2+h/2+H*u-.015,.004,le+.2],[.03,0,0],[0,0,-.2],void 0,Q);for(let H=0;H<=n;H++)for(let le=-f/2+.15;le<f/2;le+=.42)p.quad([le,.004,-d/2+h/2+H*u+.015],[.2,0,0],[0,0,-.03],void 0,Q);for(let H=1;H<t;H++)for(let le=1;le<n;le++)for(let _e=-2.5;_e<3;_e++)for(let Pe of[-1,1]){let De=-f/2+h/2+H*u,w=-d/2+h/2+le*u,D=Pe*(h/2+.08);p.quad([De+_e*.095-.025,.0045,w+D+.055],[.05,0,0],[0,0,-.11],void 0,Q),p.quad([De+D-.055,.0045,w+_e*.095+.025],[.11,0,0],[0,0,-.05],void 0,Q)}let N=[],X=[],W=[],ce=[],ve=[],J=[],ye=[],pe=[],Be=[],me=[],Ee={h:0},it=(H,le,_e)=>{let Pe=a.int(0,5);b[Pe].quad(H,le,_e)};function Ne(H,le,_e,Pe,De){let w=a.int(0,3),D=a.pick(M),$=.3,q=.05;p.box(H,q,le,_e,$,Pe,a.pick(A),{top:!1,uv:2.2,ao:.55});for(let[Oe,Me,Ue,Ge,rt]of[[H-_e/2+.05,le+Pe/2+.004,1,0,_e-.1],[H+_e/2+.004,le+Pe/2-.05,0,-1,Pe-.1]]){y.quad([Oe,q+.03,Me],[Ue*rt,0,Ge*rt],[0,.17,0]);let St=a.pick(A);p.quad([Oe,q+.2,Me+(Ue?.13:0)].map((Ye,bt)=>bt===0&&!Ue?Ye+.13:Ye),[Ue*rt,0,Ge*rt],[Ue?0:-.13,.07,Ue?-.13:0],void 0,St)}v[w].box(H,q+$,le,_e,De,Pe,D,{top:!1,uv:w===3?.55:.7,ao:.74});let Z=q+$+De;p.box(H,Z,le,_e+.04,.05,Pe+.04,D,{uv:2.2});for(let Oe of[-1,1])p.box(H,Z+.05,le+Oe*(Pe/2+.004),_e+.04,.045,.032,D),p.box(H+Oe*(_e/2+.004),Z+.05,le,.032,.045,Pe-.024,D);for(let Oe=0;Oe<Math.min(6,De*3);Oe++)a()<.6&&pe.push([H-_e/2-.028,q+$+.12+a.int(0,Math.max(0,Math.floor((De-.3)/.178)))*.178,le+a.in(-.38,.38)*Pe]);De>Ee.h&&(Ee={h:De,x:H,z:le,w:_e,d:Pe,t:Z+.05});let we=a();if(De>.7&&we<.5){let Oe=_e*.74,Me=Math.min(De*.62,Oe*1.3),Ue=a()<.55,Ge=Z-.1-Me;if(Ue)it([H-Oe/2,Ge,le+Pe/2+.02],[Oe,0,0],[0,Me,0]);else{let rt=Pe*.74;it([H+_e/2+.02,Ge,le+rt/2],[0,0,-rt],[0,Me,0])}}me.push([H,le,_e,Pe,Z])}function $e(H,le,_e,Pe,De){if(H===Ee.x&&le===Ee.z)return;let w=Math.abs(H-Ee.x)<1.6&&le-Ee.z>-.8&&le-Ee.z<1.9&&De+1>Ee.t,D=a();if(D<.34&&!w){let $=a()<.6,q=Math.min(1.25,($?_e:Pe)*1.1),Z=q*.5,we=De+.24;for(let Oe of[-.36,.36])p.box(H+($?Oe*q:0),De,le+($?0:Oe*q),.035,.26,.035,R);$?(it([H-q/2,we,le+.03],[q,0,0],[0,Z,0]),p.box(H,we-.02,le,q+.05,Z+.04,.05,E(j.navy))):(it([H+.03,we,le+q/2],[0,0,-q],[0,Z,0]),p.box(H,we-.02,le,.05,Z+.04,q+.05,E(j.navy)))}else D<.8&&(p.box(H+_e*a.in(-.2,.2),De+.05,le+Pe*a.in(-.2,.1),.24,.13,.2,R),p.box(H+_e*.22,De+.05,le-Pe*.22,.16,.1,.16,_)),!w&&De>1.5&&Be.push([H+_e*.3,De+.05,le+Pe*.25,a.in(.8,1.3)]),a()<.5&&ce.push([H-_e*.25,De+.05,le-Pe*.2])}for(let H=0;H<t;H++)for(let le=0;le<n;le++){yield;let _e=k(H),Pe=P(le),De=(H-(t-1)/2)/t,w=(le-(n-1)/2)/n,D=Math.exp(-(De*De*9+(w+.12)*(w+.12)*9)),$=Bn(H*1.3,le*1.3,i%991),q=s[H+","+le],Z=q?q==="park":$<.2&&D<.8;if((Z?x:g).box(_e,0,Pe,c,.05,c,Z?O:I,{uv:1/.75,ao:.6}),W.push([_e+c/2-.06,Pe+c/2-.06]),q==="empty"||q==="plaza"){if(q==="plaza"){for(let Me of[-.66,.66])N.push([_e+Me,Pe-.66,.7]);for(let Me=-4;Me<5;Me++)ve.push([_e+Me*.12,Pe-.67,a.in(.5,.62)])}continue}if(Z){for(let Me=0;Me<6;Me++)(a()<.55?N:X).push([_e+a.in(-.6,.6),Pe+a.in(-.6,.6),a.in(.75,1.25)]);g.box(_e,.05,Pe,.6,.022,.6,_,{uv:1/.75}),S.box(_e,.072,Pe,.5,.003,.5,_,{sides:!1,uv:2});for(let Me=0;Me<7;Me++){let Ue=a.in(0,6.283),Ge=a.in(.5,.68);ve.push([_e+Math.cos(Ue)*Ge,Pe+Math.sin(Ue)*Ge,a.in(.45,.9)])}for(let Me=0;Me<4;Me++)J.push([_e+[.4,0,-.4,0][Me],Pe+[0,.4,0,-.4][Me],Me*Math.PI/2+Math.PI/2]);for(let Me=0;Me<(e?60:160);Me++){let Ue=a.in(-.72,.72),Ge=a.in(-.72,.72);Math.max(Math.abs(Ue),Math.abs(Ge))>.34&&ye.push([_e+Ue,Pe+Ge,a.in(.6,1.3)])}continue}let we=Me=>Math.max(.35,(.35+D*2.9*a.in(.55,1.1))*Me)*(1-le/n*.42),Oe=a();Oe<.38?Ne(_e,Pe,1.24,1.2,we(1)):Oe<.7?(Ne(_e-.33,Pe,.6,1.22,we(1.1)),Ne(_e+.33,Pe,.6,1.22,we(.72))):(Ne(_e-.32,Pe-.32,.6,.6,we(1.2)),Ne(_e+.33,Pe-.32,.58,.6,we(.8)),Ne(_e,Pe+.34,1.24,.54,we(.5))),a()<.6&&N.push([_e-c/2+.07,Pe+c/2-.07,a.in(.6,.85)])}for(let H of me)$e(...H);v.forEach((H,le)=>H.i.length&&l.add(H.mesh(m[le])));let Ze=sp();l.add(p.mesh(new Ht({vertexColors:!0,roughness:.9,roughnessMap:Ze.roughnessMap,normalMap:Ze.normalMap,normalScale:new ge(.3,.3),side:Lt,shadowSide:Lt}))),yield,l.add(kr(g.mesh(Hr(new Ht({vertexColors:!0,...ip()}),{base:.015,gain:.3,puddle:.3,blur:3})))),yield,x.i.length&&l.add(x.mesh(new Ht({vertexColors:!0,...na()})));let L=new Ht({color:"#4fb4dd",roughness:.12,normalMap:Ze.normalMap,normalScale:new ge(.25,.25)});if(S.i.length){let H=kr(S.mesh(Hr(L,{base:.3,gain:.7,blur:.6,bend:.12})));H.castShadow=!1,l.add(H)}let K=Rt(512,96,(H,le,_e)=>{let Pe=H.createLinearGradient(0,0,0,_e);Pe.addColorStop(0,"#fff0c8"),Pe.addColorStop(.35,"#e8b765"),Pe.addColorStop(1,"#7a4c22"),H.fillStyle=Pe,H.fillRect(0,0,le,_e);for(let De=0;De<26;De++){let w=14+De*97%38;H.fillStyle=["#5a3216","#8a4a1c","#3a2230","#b06a2a","#24324a"][De%5],H.globalAlpha=.8,H.fillRect(De*20+3,_e-w,9+De*7%8,w)}H.globalAlpha=1,H.fillStyle="#0a1420";for(let De=0;De<=8;De++)H.fillRect(De*64-2,0,4,_e);H.fillRect(0,0,le,4)}),ee=new Ht({color:"#12263c",roughness:.12,metalness:.3,emissive:"#fff",emissiveMap:K,emissiveIntensity:0});l.add(y.mesh(ee));let ue=[];for(let[H,le]of b.entries()){yield;let _e=dn(1.7,H,H%2?.42:null),Pe=new Ht({map:_e,emissiveMap:_e,emissive:"#fff",emissiveIntensity:0,roughness:.6});le.i.length&&l.add(le.mesh(Pe)),ue.push(Pe)}yield;let fe=new Et,Fe=new Gn,Ce=new ai,et=new ze,ke=(H,le,_e,Pe,De=0)=>{if(!_e.length)return null;let w=new xs(H,le,_e.length);return _e.forEach((D,$)=>{Pe(D,$),w.setMatrixAt($,fe),De&&w.setColorAt($,et.setHSL(0,0,1-De*Bn($*7.3,1,4)))}),w.castShadow=w.receiveShadow=!0,w.frustumCulled=!1,l.add(w),w},je=(H,le,_e,Pe,De=0)=>fe.compose(new F(H,le,_e),Fe.setFromEuler(Ce.set(0,De,0)),new F(Pe,Pe,Pe)),G=new en(.018,.032,.62,6);G.translate(0,.31,0),ke(G,Ae("#9a7350",{roughness:.9}),N,(H,le)=>je(H[0],.05,H[1],H[2],le));let yt=new Gi;for(let H=0;H<9;H++){let le=H/9*6.283,_e=Math.cos(le),Pe=Math.sin(le),De=0,w=.62;for(let D=0;D<4;D++){let $=[.05,.1,.085,.045,0][D],q=De+.1,Z=w+[.05,.005,-.05,-.1][D];yt.quad([_e*De-Pe*$/2,w,Pe*De+_e*$/2],[Pe*$,0,-_e*$],[_e*.1,Z-w,Pe*.1]),De=q,w=Z}}let st=yt.mesh(Ae("#fff")).geometry;ke(st,Ae("#5c9a1e",{roughness:.7,side:Lt}),N,(H,le)=>je(H[0],.05,H[1],H[2],le*1.7),.35);let pt=(H,le,_e)=>{let Pe=new So(H,2),De=Pe.attributes.position,w=new F;for(let D=0;D<De.count;D++)w.fromBufferAttribute(De,D).normalize(),w.multiplyScalar(H*(1-_e+_e*2*Bn(w.x*3+7,w.y*3+w.z*4+7,3))),De.setXYZ(D,w.x,w.y+le,w.z);return Pe.computeVertexNormals(),Pe},Ie=na(),Mt=H=>new Ht({color:H,...Ie});ke(pt(.19,.31,.15),Mt("#86bd2e"),X,(H,le)=>je(H[0],.05,H[1],H[2],le),.4),ke(pt(.1,.06,.16),Mt("#6fa829"),ve,(H,le)=>je(H[0],.05,H[1],H[2],le*2.1),.4);let Xe=H=>{H.updateMatrix();let le=H.geometry.clone().applyMatrix4(H.matrix);return le.index?le.toNonIndexed():le},he=H=>Sc(H.map(Xe)),C=(H,le,_e,Pe,De,w)=>We(new nn(H,le,_e),null,Pe,De,w),T=(H,le,_e,Pe,De)=>{let w=We(new Vs(H,le,3),null,_e,le/2,Pe);return w.rotation.z=De,w};if(ke(he([T(.006,.05,0,0,.1),T(.006,.04,.012,.008,-.35),T(.005,.045,-.01,.01,.4),T(.005,.035,.002,-.012,-.1)]),Ae("#8fc23a",{roughness:.9}),ye,(H,le)=>je(H[0],.05,H[1],H[2],le*1.3),.45),ye.length){let H=Tu(l.children[l.children.length-1]);H.castShadow=!1}ke(he([C(.19,.012,.06,0,.05,0),C(.19,.05,.01,0,.085,-.032),C(.012,.05,.055,-.075,.025,0),C(.012,.05,.055,.075,.025,0)]),Ae("#a8794c",{roughness:.7}),J,H=>je(H[0],.072,H[1],1,H[2])),yield,ke(he([C(.055,.07,.1,0,0,0)]),Ae("#e6ebef",{roughness:.5}),pe,H=>je(H[0],H[1],H[2],1),.25),ke(new en(.024,.024,.004,14).rotateZ(Math.PI/2).translate(-.029,0,.014),Ae("#26323f",{roughness:.8}),pe,H=>je(H[0],H[1],H[2],1)),ke(new en(.004,.009,.5,6).translate(0,.25,0),Ae("#8b98a6",{roughness:.4,metalness:.7}),Be,H=>je(H[0],H[1],H[2],H[3]));let z=new Dt({color:"#d3122b"});ke(new Zt(.018,10,8).translate(0,.51,0),z,Be,H=>je(H[0],H[1],H[2],H[3]));let oe=new en(.02,.025,.2,6);oe.translate(0,.1,0),ke(oe,Ae("#9a7350"),X,H=>je(H[0],.05,H[1],H[2]));let te=new en(.07,.075,.16,14);te.translate(0,.08,0),ke(te,Ae("#1d2a38",{roughness:.4}),ce,H=>je(H[0],H[1],H[2],1));let xe=new en(.01,.012,.5,6);xe.translate(0,.25,0),ke(xe,Ae("#5b6d80"),W,H=>je(H[0],.05,H[1],1));let Te=new Dt({color:"#dfe6ec"});ke(new Zt(.032,10,8).translate(0,.57,0),Te,W,H=>je(H[0],.05,H[1],1));let ie=new Dt({color:"#ffd98a",transparent:!0,opacity:0,depthWrite:!1,map:Rt(64,64,H=>{let le=H.createRadialGradient(32,32,0,32,32,32);le.addColorStop(0,"rgba(255,255,255,.75)"),le.addColorStop(1,"rgba(255,255,255,0)"),H.fillStyle=le,H.fillRect(0,0,64,64)})}),re=ke(new Ct(1.1,1.1).rotateX(-Math.PI/2),ie,W,H=>je(H[0],.062,H[1],1));re.castShadow=re.receiveShadow=!1;let Re=Au("#ffcf86"),U=ke(new en(.03,.34,.56,20,1,!0).translate(0,.29,0),Re,W,H=>je(H[0],.05,H[1],1));U.castShadow=U.receiveShadow=!1,yield;let ne=ki(1.35,{depth:60,halo:"#fff0b8"}),se=Se(Math.min(1.3,(Ee.w/2-.05)/.4),Ee);ne.position.set(Ee.x,Ee.t+.55,Ee.z+.05),l.add(as(ne),as(se));let de=Au("#a9cfff"),ae=[-1,1].map(H=>{let le=new at(new en(.75,.035,7,28,1,!0).translate(0,3.5,0),de);for(let _e=0,Pe=le.geometry.attributes.uv;_e<Pe.count;_e++)Pe.setY(_e,1-Pe.getY(_e));return le.position.set(Ee.x+H*Ee.w*.42,Ee.t+.02,Ee.z-Ee.d*.3),l.add(le),le});function Se(H,le){let _e=new tt;for(let Pe of[-.4,0,.4])_e.add(be(.03,.7,.03,Ae("#5b6d80"),le.x+Pe*H,le.t+.3,le.z,.005));return _e}let qe=[],ht=new Set,Le=["#ffffff",j.yellow,j.magenta,j.blue,j.green,"#f58220","#ffffff"],Qe=Ae("#0c1a2c",{roughness:.08,metalness:.4}),lt=new Dt({color:"#fff7d6"}),He=new Dt({color:"#c0152b"});for(let H=0;H<(e?12:26);H++){let le=H%3===0,_e=le?.42:.34,Pe=H%2===0,De=Pe?f:d,w=Pe?t:n,D=[...Array((Pe?n:t)+1).keys()].filter(Oe=>!(Pe?o.x:o.z).includes(Oe)),$,q,Z,we;do $=a.pick(D),q=a()<.5?1:-1,Z=a.int(0,w-1),we=[Pe,$,q,Z].join();while(ht.has(we));ht.add(we),qe.push({m:new Et,kind:le?"van"+H%2:"car",paint:Le[H%7],alongX:Pe,dir:q,L:De,n:w,half:_e/2+.03,s:-De/2+h/2+(Z+.5)*u,v:a.in(.5,.75),sp:.5,c:(Pe?-d:-f)/2+h/2+$*u})}let Tt=[],kt=new tn({color:"#fff",roughness:.35,clearcoat:1,clearcoatRoughness:.08}),Yn=Ae("#15181c",{roughness:.85}),ma=Ae("#cfd6dc",{roughness:.3,metalness:.8}),Ls=Au("#ffe9bd"),Hc=new Dt({color:"#050d18",transparent:!0,opacity:.5,depthWrite:!1,map:ie.map}),si=(H,le,_e,{paint:Pe=!1,cast:De=!0}={})=>{let w=qe.filter($=>$.kind.startsWith(H));if(!w.length)return;let D=new xs(he(le),_e,w.length);D.castShadow=D.receiveShadow=De,D.frustumCulled=!1,Pe&&w.forEach(($,q)=>D.setColorAt(q,et.set($.paint))),l.add(D),Tt.push([D,w]),!Pe&&_e!==lt&&_e!==He&&Tu(D)},Gr=(H,le,_e,Pe)=>{let De=We(new en(_e,_e,Pe,18),null,H,.042,le);return De.rotation.x=Math.PI/2,De},Ci=(H,le,_e,Pe,De,w)=>{let D=We(new Ct(H,le),null,_e,Pe,De);return D.rotation.y=w,D},Vr=(H,le,_e)=>We(new Zt(.014,8,6),null,H,le,_e),ga=(H,le)=>We(new Ct(H,le).rotateX(-Math.PI/2),null,0,.004,0),xa=H=>We(new en(.13,.018,.8,16,1,!0).translate(0,.4,0).rotateZ(-Math.PI/2-.07),null,H,.1,0);for(let[H,le,_e,Pe]of[["van",.42,[be(.302,.2,.188,null,-.05,.15,0,.014),be(.126,.144,.18,null,.143,.122,0,.025)],[be(.05,.07,.165,null,.181,.155,0,.01)]],["car",.34,[be(.34,.1,.17,null,0,.09,0,.035),be(.15,.012,.13,null,-.02,.204,0,.005)],[be(.177,.075,.15,null,-.02,.165,0,.03)]]]){si(H,_e,kt,{paint:!0}),si(H,Pe,Qe);let De=[-.3*le,.3*le],w=[-.082,.082];si(H,De.flatMap($=>w.map(q=>Gr($,q,.04,.034))),Yn),si(H,De.flatMap($=>w.map(q=>Gr($,q*1.03,.022,.034))),ma),yield,si(H,[-.055,.055].map($=>Vr(le/2+(H==="van"?-.002:-.004),.1,$)),lt,{cast:!1}),si(H,[-.06,.06].map($=>C(.008,.022,.03,-le/2+(H==="van"?.008:.002),.1,$)),He,{cast:!1}),si(H,[ga(le*1.45,.34)],Hc,{cast:!1});let D=xa(le/2);D.geometry.attributes.uv.array.forEach(($,q,Z)=>{q%2&&(Z[q]=1-$)}),si(H,[D],Ls,{cast:!1})}for(let H of[0,1])si("van"+H,[Ci(.29,.185,-.05,.15,.0955,0),Ci(.29,.185,-.05,.15,-.0955,Math.PI)],new tn({map:dn(1.9,H*3,.4),roughness:.4,clearcoat:.6}));yield;let Xi=5.5,Wr=2.2,qr=0,Ds=qe.map(H=>qe.filter(le=>le!==H&&le.alongX===H.alongX&&le.dir===H.dir&&le.c===H.c));function _a(H,le){qr+=H;let _e=qr%(Xi*2),Pe=_e<Xi,De=Xi-_e%Xi;qe.forEach((w,D)=>{let $=1/0,q=1/0;for(let Z of Ds[D]){let we=(Z.s-w.s+w.L)%w.L-Z.half;we<$&&($=we)}q=Math.max(0,$-w.half-.1);for(let Z=1;Z<=w.n;Z++){let we=-w.L/2+h/2+Z*u,Oe=we-h/2-w.half-.03;if(Oe<w.s-1e-6)continue;let Me=we+h/2+w.half+(Z===w.n?h:0),Ue=(Me-w.s)/w.v+.5,Ge=we*w.dir;(w.alongX!==Pe||De<Ue||$<Me-w.s+w.half+.1||le?.(w.alongX?Ge:w.c,w.alongX?w.c:Ge,Ue))&&(q=Math.min(q,Math.max(0,Oe-w.s)));break}w.sp=Math.min(w.v,w.sp+Wr*H,Math.sqrt(2*Wr*q)),w.s+=Math.min(w.sp*H,q),w.s>=w.L/2&&(w.s-=w.L)})}let va=new ge(f,d);return{group:l,size:va,tallest:Ee,drive:_a,fleet:Tt.map(H=>H[0]),glassy:[...m,Qe,kt,ee],tick(H,le,_e,Pe){_a(le,Pe);for(let De of qe){let w=De.s*De.dir,D=De.dir*.14,$=Ke((De.L/2-Math.abs(w))*5);De.m.copy(je(De.alongX?w:De.c-D,.005,De.alongX?De.c+D:w,Math.max(.001,$),De.alongX?De.dir>0?0:Math.PI:De.dir>0?-Math.PI/2:Math.PI/2))}for(let[De,w]of Tt)w.forEach((D,$)=>De.setMatrixAt($,D.m)),De.instanceMatrix.needsUpdate=!0,De.material===Ls&&(De.visible=_e>.02);U.visible=_e>.02;for(let De of ae)De.visible=_e>.3;ae.forEach((De,w)=>{let D=w?1:-1;De.rotation.set(-.22+Math.sin(H*.31+w*2)*.12,0,-D*(.3+Math.sin(H*.23+w)*.22))}),Re.uniforms.k.value=_e*1.3,Ls.uniforms.k.value=_e,de.uniforms.k.value=Math.max(0,_e-.3)*.6,lt.color.set("#fff7d6").multiplyScalar(1+_e*5),He.color.set("#c0152b").multiplyScalar(1+_e*4),z.color.set("#d3122b").multiplyScalar(1+_e*7*Math.pow(.5+.5*Math.sin(H*2.6),3)),m.forEach(De=>{De.emissiveIntensity=_e*2.6}),ue.forEach(De=>{De.emissiveIntensity=_e*.8}),ee.emissiveIntensity=.1+_e*1.3,ie.opacity=_e*.55,Te.color.set("#dfe6ec").lerp(new ze("#ffe9b0"),_e).multiplyScalar(1+_e*4),ne.userData.glow(.35+_e*.65,1+_e*1.6)}}}var Vp=[[0,-9,5,11,0,.3,0,9,0,36],[4.6,-5.6,1.75,6.6,-4.24,.95,2.12,2.6,0,36],[8,-4,.8,4.75,-4.2,.88,2.12,2,0,34],[11.4,-2.45,.4,2.12,-2.62,.2,1.2,1,0,36],[14.8,-.42,.24,1.98,-.66,.19,1.2,.9,0,36],[17.6,.02,.4,2.35,0,.5,.73,1.2,0,34],[20,0,.36,1.62,0,.5,.7,1,0,36],[22.4,.1,.27,1.08,-.4,.24,.34,.8,0,42],[24.8,.02,.25,.92,-.43,.23,.34,.7,0,42],[27.2,.08,.27,.12,-.62,.27,-.14,.8,0,42],[29.4,0,.25,-.02,-.64,.26,-.14,.8,0,42],[31.8,-.1,.27,.16,-.12,.2,-.52,.7,0,40],[34,-.02,.22,.04,-.1,.19,-.52,.7,0,40],[36.4,.2,.25,.04,.43,.18,-.46,.7,0,40],[38.6,.27,.2,-.04,.44,.16,-.46,.7,0,40],[41,.17,.28,-.12,.54,.21,-.17,.6,0,38],[43.4,.19,.26,.06,.54,.2,.06,.6,0,38],[45.8,.19,.26,.29,.54,.2,.29,.6,0,38],[48.4,.17,.26,.52,.54,.2,.52,.6,0,38],[50.6,.1,.3,.56,.5,.22,.5,.7,.05,38],[52.8,.04,.84,.22,.04,.4,-.8,1.4,.2,38],[55,.12,1.14,-.08,0,.66,-2.12,1.5,.4,38],[57.2,.22,1,-.62,0,.62,-2.12,1.4,.55,42],[59.4,-.25,.86,-.84,0,.6,-2.12,1.4,.68,46]],ca=[["lona",3.6],["viniles",9.6],["letras",16],["display",21.4],["canvas",26],["muebleria",30.6],["gran-formato",35.2],["acrilicos",39.8],["offset",42.3],["copiado",44.7],["promocionales",47.2],["estructuras",54.6]],ey=61.5,Wp=2.5;function ty(){let i={n:{value:0},t:{value:0}},e=new at(new Zt(48,32,20),new un({side:Wt,depthWrite:!1,fog:!1,uniforms:i,vertexShader:"varying vec3 d; void main(){ d = normalize( position ); gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1. ); }",fragmentShader:`varying vec3 d; uniform float n, t;
      float h( vec2 v ){ return fract( sin( dot( v, vec2( 127.1, 311.7 ) ) ) * 43758.5453 ); }
      float no( vec2 v ){ vec2 i = floor( v ), f = fract( v ); f = f * f * ( 3. - 2. * f ); return mix( mix( h( i ), h( i + vec2( 1, 0 ) ), f.x ), mix( h( i + vec2( 0, 1 ) ), h( i + 1. ), f.x ), f.y ); }
      float f( vec2 v ){ return no( v ) * .5 + no( v * 2.1 ) * .27 + no( v * 4.3 ) * .15 + no( v * 8.7 ) * .08; }
      vec3 mix3( vec3 a, vec3 b, vec3 c, float k ){ return k < .5 ? mix( a, b, k * 2. ) : mix( b, c, k * 2. - 1. ); }
      void main(){ vec3 e = normalize( d ); float y = max( e.y, 0. );
        vec3 low = mix3( vec3( .85, .95, 1. ), vec3( 1., .66, .4 ), vec3( .27, .38, .7 ), n ), top = mix3( vec3( .16, .56, .86 ), vec3( .3, .3, .68 ), vec3( .04, .09, .26 ), n ); float vi = max( 0., 1. - abs( n - .74 ) * 4. ); low += vec3( .1, - .05, .2 ) * vi; top += vec3( .06, - .03, .12 ) * vi;   // violeta entre el naranja y la noche
        vec3 c = mix( low, top, pow( clamp( y * 1.5, 0., 1. ), .55 ) );
        vec2 q = e.xz / ( e.y + .16 ); float cl = smoothstep( .47, .78, f( q * 1.1 + t * .02 ) ) * smoothstep( .02, .2, e.y );
        c = mix( c, mix3( vec3( 1. ), vec3( 1., .75, .66 ), vec3( .16, .2, .36 ), n ), cl * .85 );
        float s = pow( max( dot( e, normalize( vec3( -.75, .22, -.62 ) ) ), 0. ), 60. ); c += vec3( 1., .75, .4 ) * s * ( 1. - abs( n - .45 ) * 1.6 ) * .7;
        c += step( .9975, h( floor( e.xz / ( e.y + .4 ) * 150. ) ) ) * smoothstep( .7, 1., n ) * y;
        gl_FragColor = vec4( pow( max( c, 0. ), vec3( 2.2 ) ) * ( 1. + s * .8 ), 1. ); }`}));return e.renderOrder=-5,e.userData.u=i,e}function*ny(i){let n=[15.5,19,24],s=new tt,r=new ze,o=new ze("#5f8f3c");for(let a=0;a<3;a++){let l=n[a],c=[],h=[],u=[];for(let d=0;d<=220;d++){let m=d/220*Math.PI*2,v=.55+.45*Math.max(0,-Math.sin(m)),p=(1+a*.9+Ts(Math.cos(m)*3+9,Math.sin(m)*3+a*7,i,5)*(3+a*1.5))*v;for(let g=0;g<=9;g++){let x=g/9,S=l-3*(1-x),y=Math.cos(m)*S,b=Math.sin(m)*S,E=Math.sin(x*Math.PI),_=Ts(y*.9+40,b*.9+40,i+5,4);if(c.push(y,-.3+(p+.3)*x*(.72+.28*x)+(_-.47)*.55*E*v,b),r.set("#ffffff").lerp(o,Math.min(1,Math.max(0,(_-.45)*2.2))),h.push(r.r,r.g,r.b),d<220&&g<9){let M=d*10+g;u.push(M,M+1,M+9+1,M+1,M+9+2,M+9+1)}}}let f=new Bt;f.setAttribute("position",new ot(c,3)),f.setAttribute("color",new ot(h,3)),f.setIndex(u),f.computeVertexNormals(),s.add(new at(f,new wo({color:["#8dbd43","#5a9f4e","#458c78"][a],vertexColors:!0,side:Lt}))),yield}return s}function*iy(){let i=new tt,e=di("#f7f9fb"),t=di(j.navy),n=1.46,s=.6,r=kr(be(n,.03,n,Hr(js().clone(),{base:.1,gain:.55,blur:1.6}),0,.06,0,.006));i.add(r,be(n,s,.04,e,0,.06+s/2,-n/2+.02,.008),be(.04,s,n,e,-n/2+.02,.06+s/2,0,.008),be(.04,s,n,e,n/2-.02,.06+s/2,0,.008)),i.add(be(n+.06,.23,.07,t,0,.57,n/2,.012),be(n+.02,.018,.1,Ae(j.yellow),0,.452,n/2+.01,.004));for(let h of[-.71,.71])i.add(be(.05,.42,.05,t,h,.26,n/2,.008));let o=ki(.34,{depth:70,halo:"#fff0b8"});o.position.set(0,.575,n/2+.037),i.add(o),yield;let a=(h,u,f,d,m,v)=>{let p=Rs(h);return p.scale.setScalar(u),p.position.set(f,d,m),p.rotation.y=v,i.add(p),p},l=.077,c=[];for(let h of[["display",.1,-.43,l,.34,.55],["canvas",.125,-.62,l,-.14,Math.PI/2],["muebleria",.115,-.12,l,-.55,0],["gran-formato",.1,.44,l,-.48,-.45]])c.push(a(...h)),yield;for(let[h,u]of[["acrilicos",-.17],["offset",.06],["copiado",.29],["promocionales",.52]])i.add(be(.206,.08,.2,e,.575,l+.04,u,.006),be(.212,.008,.207,Ae(j.yellow),.575,l+.086,u,.003)),c.push(a(h,.046,.575,l+.092,u,-Math.PI/2+.18)),yield;return as(i,c.flatMap(h=>h.userData.moving||[])),{g:i,items:c,logo:o}}function sy(i,e,t){let n=new Es(i),s=new at(new li(40,40).rotateX(-Math.PI/2),new Dt({color:"#7d8c99",fog:!1})),r=new at(new Zt(2.4,16,12),new Dt({color:new ze(14,12.6,10),fog:!1}));s.position.y=-1.5,r.position.set(-24,26,22);let o=e.children.map(l=>[l,l.visible]);for(let[l]of o)l.visible=l===t||!!l.isLight;e.add(s,r);let a=n.fromScene(e,.01).texture;n.dispose(),e.remove(s,r);for(let[l,c]of o)l.visible=c;return a}function*qp(i,e){let{onCue:t,still:n,env:s}=e,r=innerWidth<720,o=new yi,a=new cn(36,2,.02,110),l=Math.random()*1e9|0,h=yield*Gp(l,r,{NX:9,NZ:7,reserve:{"4,3":"empty","4,2":"plaza","2,4":"plaza","3,4":"empty","4,4":"empty","2,5":"plaza","1,5":"park","3,5":"park"},slab:!1,skip:{x:[4],z:[4,5]}});o.add(h.group),o.environment=s,o.fog=new lo("#d5edf9",9,27);let u=We(new li(40,48),new Ht({color:"#9cc64a",roughness:.95}),0,-.03,0);u.rotation.x=-Math.PI/2,u.castShadow=!1;let f=na();for(let he of["map","normalMap","roughnessMap"])u.material[he]=f[he].clone(),u.material[he].repeat.set(60,60);yield;let d=kp(r);d.supported(e.renderer)&&(d.choose(e.renderer),d.warm(e.renderer)),yield;let m=ty(),v=new ts("#fff3df",2.1),p=new Po("#ffffff","#cfd6dd",.55),g=yield*ny(l%999),x=g.children.map(he=>he.material.color.clone()),S=new ze("#1d3f6e");o.add(u,m,g,p),yield;let y=yield*iy();o.add(y.g);let b=Rs("lona");b.scale.setScalar(.45),b.position.set(-4.24,.05,2.12),as(b),o.add(b),yield;let E=Rs("estructuras");E.scale.setScalar(.33),E.position.set(0,.05,-2.12),as(E,E.userData.moving),o.add(E),yield;let _=Rs("viniles");_.scale.setScalar(.115),as(_,_.userData.wheels),_.userData.wheels.forEach(he=>as(he)),o.add(_),yield;let M=new F(-.62,.72,.58).normalize(),A=r?.5:1,R=2.2,I=[],O=[new Set,new Set,new Set],k=new F(0,1,0).cross(M).normalize(),P=M.clone().cross(k),V=new ts("#fff",0),Y=new ts("#fff",0);Cc(v,4096*A,3072*A),Cc(V,2048*A,2048*A),Cc(Y,d.tier?1024:2048,d.tier?1024:2048);let B=(he,C,T,z,oe,te,xe)=>{let Te=he.shadow.camera;he.target.position.set(C,T,z),he.position.copy(he.target.position).addScaledVector(M,xe),Object.assign(Te,{left:-oe,right:oe,top:te,bottom:-te,near:.1,far:xe*2}),Te.updateProjectionMatrix(),he.updateMatrixWorld(),he.target.updateMatrixWorld()};{let he=h.size.x/2,C=h.size.y/2,T=Math.abs(k.x)*he+Math.abs(k.z)*C+.3,z=Math.abs(P.x)*he+Math.abs(P.z)*C+Math.abs(P.y)*2.6+.3;B(v,0,2,0,T,z,16)}B(V,0,.3,.1,1.35,1.35,4),B(Y,0,0,0,R,R,8),v.shadow.bias=-6e-4,v.shadow.normalBias=.012,V.shadow.bias=-6e-4,V.shadow.normalBias=.003,Y.shadow.bias=-5e-4,Y.shadow.normalBias=.004,o.add(v,v.target,V,V.target,Y,Y.target);let Q=(he,C,T)=>he.traverse(z=>{z.isMesh&&z.castShadow&&!(T&&T.includes(z))&&(I.push(z),O[C].add(z))});Q(h.group,0,h.fleet),Q(b,0),Q(y.g,1);for(let he of[_,E,...h.fleet])Q(he,2);function N(he){let C=new on(4,4),T=new cn(20,1,.1,.2);T.position.y=90,T.lookAt(0,200,0),T.updateMatrixWorld();let z=I.map(te=>te.visible);I.forEach(te=>{te.visible=!0}),[v,V,Y].forEach((te,xe)=>{I.forEach(Te=>{Te.castShadow=O[xe].has(Te)}),te.shadow.needsUpdate=!0,he.setRenderTarget(C),he.render(o,T)}),I.forEach((te,xe)=>{te.visible=z[xe]});let oe=sy(he,o,m);for(let te of h.glassy)te.envMap=oe;he.setRenderTarget(null),C.dispose(),Y.shadow.autoUpdate=!0}let X=(he,C,T)=>{let z=Ke((T-he)/(C-he));return z*z*(3-2*z)};yield;let W=h.tallest,ce=W.x>0?-1:1,ve=[...Vp,[62,W.x*.5+ce*.8,W.t+1.5,W.z*.5+3.2,W.x,W.t-.1,W.z,4,.85,38],[66,W.x+ce*2.4,W.t+2.3,W.z+5.2,W.x,W.t-.25,W.z,5.5,1,38],[70,W.x+ce*.9,W.t+1.7,W.z+4.5,W.x,W.t-.05,W.z,5,1,34],[78,-9,5,11,0,.3,0,9,0,36]],J=ve[ve.length-1][0],ye=new Array(9),pe=he=>he===Vp.length-1?.12:.8;function Be(he){let C=0;for(;C<ve.length-2&&he>=ve[C+1][0];)C++;let T=ve[C],z=ve[C+1],oe=ve[C-1]||ve[ve.length-2],te=ve[C+2]||ve[1],xe=z[0]-T[0],Te=C?T[0]-oe[0]:xe,ie=ve[C+2]?te[0]-z[0]:xe,re=Ke((he-T[0])/xe),Re=re*re,U=Re*re;for(let ne=1;ne<10;ne++){let se=(z[ne]-oe[ne])/(xe+Te)*xe*pe(C),de=(te[ne]-T[ne])/(xe+ie)*xe*pe(C+1);ye[ne-1]=(2*U-3*Re+1)*T[ne]+(U-2*Re+re)*se+(-2*U+3*Re)*z[ne]+(U-Re)*de}return ye}let me=0,Ee=-2,it=!n,Ne=null,$e=1,Ze=1,L=new F,K=new ze("#d5edf9"),ee=new ze("#f2a08f"),ue=new ze("#a0628a"),fe=new ze("#2f4f8c"),Fe=new ze("#fff3df"),Ce=new ze("#ff9d5c"),et=new ze("#86a8f0"),ke=new ze("#8a5fa8"),je=new F,G={y:0,wet:0,n:0,sun:v,rays:0,reach:1,fall:1,mirror:1,hold:!1,get busy(){return e.busy}},yt={get playing(){return it},toggle(){return it=!it,it},at(he){me=he,st=!0},seek(he){me=Math.max(0,ca[he][1]+1.2),Ee=-2,st=!0}},st=!1,pt=he=>Math.abs(he-1.06)<.1,Ie=.7,Mt=(he,C,T)=>{if(!pt(C))return!1;let z=6+(he+6.4)/.655;return z<31&&((z+Ie-me)%J+J)%J<T*Wp+Ie*2};n&&(me=6.5);let Xe=0;return{group:new tt,size:null,api:yt,film:!0,scene:o,cam:a,target:d.supported(e.renderer)?d.target:null,post:d,bake:N,layout(he,C){$e=he,Ze=C,a.aspect=he/C},update(he){if(G.hold=!!he.hold&&!st,G.hold){Xe=he.dt;return}he={...he,dt:Math.min(.05,he.dt+Xe)},Xe=0,it&&he.vis>.18&&(me=(me+he.dt*Wp)%J);let C=-1;me<ey&&ca.forEach(([,ae],Se)=>{me>=ae&&(C=Se)}),C!==Ee&&(Ee=C,t(C));let T=Be(me),z=Ke(Math.max(T[7],he.night)),oe=Ke((1.5-a.aspect)*.9);a.position.set(T[0],T[1],T[2]),L.set(T[3],T[4],T[5]),a.position.sub(L).multiplyScalar(1+oe*.28).add(L),a.position.y=Math.max(.12,a.position.y),a.position.x+=he.mx*.03*T[6],a.position.y+=he.my*.02*T[6],a.fov=T[8]+oe*16,a.lookAt(L),a.aspect>1.3?a.setViewOffset($e,Ze,-$e*.1,-Ze*.01,$e,Ze):a.setViewOffset($e,Ze,0,Ze*.1,$e,Ze);let te=-6.4+(me-6)*.655,xe=Ke((9.6-Math.abs(te))*4);_.visible=xe>.01,_.scale.setScalar(.115*Math.max(.01,xe)),_.position.set(te,.005,1.2);for(let ae of _.userData.wheels)ae.rotation.z=-ae.userData.side*te/(.445*.115)*.5;let Te=2*R/Y.shadow.mapSize.x,ie=Math.round(L.dot(k)/Te)*Te,re=Math.round(L.dot(P)/Te)*Te;je.copy(k).multiplyScalar(ie).addScaledVector(P,re).addScaledVector(M,L.dot(M)),B(Y,je.x,je.y,je.z,R,R,8);let Re=(ae,Se,qe,ht)=>z<.5?ae.copy(Se).lerp(qe,z*2):ae.copy(qe).lerp(ht,z*2-1);Re(v.color,Fe,Ce,et),Re(o.fog.color,K,ee,fe),o.fog.color.lerp(ke,Math.max(0,.55-Math.abs(z-.74)*2.2)),v.intensity=3-1.9*z,p.intensity=.24-.02*z,u.material.color.set("#9cc64a").lerp(S,z*.8),o.environmentIntensity=.4-.2*z;for(let ae of h.glassy)ae.envMap&&(ae.envMapIntensity=1.35-1.15*z);g.children.forEach((ae,Se)=>ae.material.color.copy(x[Se]).lerp(ue,Math.max(0,.7-Math.abs(z-.42)*1.6)).lerp(S,Math.max(0,z-.3)*1.1)),m.userData.u.n.value=z,m.userData.u.t.value=he.t;let U=L.distanceTo(a.position);if(o.fog.near=7+U,o.fog.far=24+U+12*z,st){st=!1;for(let ae=0;ae<80;ae++)h.drive(.05,(Se,qe)=>pt(qe))}h.tick(he.t,n||!it?0:he.dt,Ke((z-.25)*1.5),Mt),y.logo.userData.glow(.55+z*.45,1+z*1.4);let ne=me>15.6&&me<52.4,se=Math.min(Math.abs(me-15.6),Math.abs(me-52.4)),de=X(0,1.6,se);G.y=ne?.075:.001,G.mirror=de,G.wet=.3+.7*Math.min(1,z*1.6),G.n=z,G.sun=ne?V:v,G.tone=v.color,G.reach=ne?2.6:12,G.fall=ne?1.2:.5,G.rays=de*(ne?.12:.05+.08*(1-Math.abs(z-.5)*2));for(let ae of[...y.items,b,E])ae.userData.tick?.(he.t,z)},render(he,C,T,z){let oe=z-C.bottom,te=he.state.buffers.depth;this.target?d.render(he,o,a,C.left,oe,C.width,C.height,G):(he.setScissorTest(!0),he.setScissor(C.left,oe,C.width,C.height),he.setViewport(C.left,oe,C.width,C.height),he.render(o,a)),te.setMask(!0),te.setClear(0),he.clearDepth(),te.setClear(1),he.setScissorTest(!1),he.setViewport(0,0,T,z)}}}var ut=(i,e=document)=>e.querySelector(i),qn=(i,e=document)=>[...e.querySelectorAll(i)],Xt=i=>String(i).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),wi=SERVICES,gn=CONFIG,Ai=document.documentElement,Wi=Nt,Fu=document.body.dataset.page==="home",ha=i=>`${vu}servicios/${i}.html`,Nc=i=>{let e=t=>t<=.04045?t/12.92:((t+.055)/1.055)**2.4;return .2126*e(i[0])+.7152*e(i[1])+.0722*e(i[2])},Xp=i=>[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)/255),Ru=(i,e)=>(Math.max(i,e)+.05)/(Math.min(i,e)+.05);function ry(i){let e=Nc(Xp(j.navy)),t=Xp(i),n=Ru(1,Nc(t))>=Ru(Nc(t),e);for(let s=0;s<30&&Ru(n?1:e,Nc(t))<4.6;s++)t=t.map(r=>n?r*.97:r+(1-r)*.05);return{bg:"#"+t.map(s=>Math.round(s*255).toString(16).padStart(2,"0")).join(""),ink:n?"#ffffff":j.navy}}function Du(i,e){let t=ry(e);i.id==="servicios"&&Ai.style.setProperty("--svc",t.bg),i.style.setProperty("--c",t.bg),i.style.setProperty("--day-ink",t.ink),i.style.setProperty("--day-inv",t.ink==="#ffffff"?j.navy:"#ffffff");let n=i.nextElementSibling||i.parentElement.tagName==="MAIN"&&ut("footer.foot");n&&n.matches?.("section,footer")&&n.style.setProperty("--prev",t.bg)}if(Fu)for(let[i,e,t]of[[typeof TESTIMONIALS>"u"?[]:TESTIMONIALS,"Lo que dicen nuestros clientes.",n=>`<blockquote><p>\u201C${Xt(n.text)}\u201D</p><footer>${Xt(n.name)}${n.role?", "+Xt(n.role):""}</footer></blockquote>`],[typeof CLIENTS>"u"?[]:CLIENTS,"Conf\xEDan en nosotros",n=>n.logo?`<img src="${Xt(n.logo)}" alt="${Xt(n.name)}" loading="lazy">`:`<strong>${Xt(n.name)}</strong>`]])i.length&&ut("#nosotros").insertAdjacentHTML("afterend",`<section class="extra" style="--c:#ffffff"><div class="wrap up"><h2>${e}</h2><div class="extra__g">${i.map(t).join("")}</div></div></section>`);qn("section,footer.foot").forEach(i=>{let e=i.style.getPropertyValue("--c");e&&Du(i,e.trim())});var er=Wi?null:new $f({lerp:.12,anchors:!0,prevent:i=>!!i.closest?.("dialog")}),oy=(i,e={})=>er?er.scrollTo(i,e):i.scrollIntoView({block:"center"}),An=.01,Ou=32,Is=[],Vi={},Wn={x:0,y:0,tx:0,ty:0},tm=new ze("#fffaf2"),ay=new ze("#c4dcff"),wt,Ri,Ti,Xn,ls,Qs=Ai.dataset.theme==="dark"?1:0,pi=0,Yt=0,ua=1.75;function ly(){try{wt=new gc({canvas:ut("#gl"),alpha:!0,antialias:!0,powerPreference:"high-performance"})}catch{return Ai.classList.add("no-gl"),!1}lp(innerWidth<720?10:18),dp(Math.min(8,wt.capabilities.getMaxAnisotropy())),wt.setClearColor(0,0),wt.autoClear=!1,wt.debug.checkShaderErrors=!1,pp(async e=>{await pa(),wt.initTexture(e)}),wt.toneMapping=ci,wt.shadowMap.enabled=!0,wt.shadowMap.type=bh,Ri=new yi,Ti=new cn(Ou,1,1,120);let i=new Es(wt);return Ri.environment=i.fromScene(ap(),.03).texture,i.dispose(),Xn=new ts(tm,2.2),Xn.position.set(-5,8,13),Xn.castShadow=!0,Xn.shadow.bias=-.0011,Xn.shadow.normalBias=.035,ls=new at(new Ct(90,60),new Eo({color:"#03152b",opacity:.3,depthWrite:!1})),ls.material.defines=innerWidth<720?{JP_S:20,JP_B:12}:{JP_S:40,JP_B:18},ls.position.z=-1.5,ls.receiveShadow=!0,ls.renderOrder=-10,Ri.add(Xn,Xn.target,ls),!0}function Yp(){let i=Ai.clientWidth,e=innerHeight;if(i===pi&&Yt&&Math.abs(e-Yt)<130&&matchMedia("(pointer: coarse)").matches)return;pi=i,Yt=e,wt.setPixelRatio(Math.min(devicePixelRatio,ua)),wt.setSize(pi,Yt),Ti.aspect=pi/Yt,Ti.position.z=Yt*An/2/Math.tan(Ou*Math.PI/360),Ti.far=Ti.position.z+40,Ti.updateProjectionMatrix();let t=pi*An/2+2,n=Yt*An/2+3,s=Xn.shadow.camera;Object.assign(s,{left:-t,right:t,top:n,bottom:-n,near:1,far:34}),s.updateProjectionMatrix();let r=(pi<720?1280:2048)/2/Math.max(t,n);Xn.shadow.mapSize.set(Math.round(t*2*r),Math.round(n*2*r)),Xn.shadow.radius=33*.15*r,Xn.shadow.map?.dispose(),Xn.shadow.map=null}function En(i,e,t={}){let n={el:i,def:null,w:0,h:0,live:!1,group:new tt};return n.build=async()=>{let s=e(i,t);if(s.next){let r;for(;!(r=s.next()).done;)await Uu();s=r.value}n.group.add(s.group),n.group.visible=!1,Ri.add(n.group),n.def=s},n.prep=()=>n.job||=hy(n),Is.push(n),n}var pa=()=>new Promise(i=>window.requestIdleCallback?requestIdleCallback(i,{timeout:16}):setTimeout(i,8)),nm=[],Nu=[],zc=!1,da=!1,$p=0,im=!1,sm=()=>new Promise(i=>setTimeout(i,24)),Uu=async()=>{performance.now()-$p>(im?16:Ps?4:7)&&(await(Ps?sm():pa()),$p=performance.now())},cy=new on(4,4);async function Cu(i,e=Ri,t=Ti,n=null){let s=new Set,r=[],o=[];i.traverse(p=>{p.isMesh&&o.push(p)});let a=p=>[p.isInstancedMesh,!!p.instanceColor,p.receiveShadow,Object.keys(p.geometry.attributes)].join(),l=p=>{let g=a(p),x=[p.material].flat().map(S=>S.uuid+g).filter(S=>!s.has(S));return x.forEach(S=>s.add(S)),x.length},c={[Fn]:Wt,[Wt]:Fn,[Lt]:Lt},h=p=>{let g=p.material,x=[g].flat();for(let S of x){let y=S.shadowSide??c[S.side],b=[y,!!S.map,a(p)].join();if(s.has(b))continue;s.add(b);let E=new Rr({side:y,map:S.map||null});p.material=E,wt.setRenderTarget(cy),r.push(wt.compileAsync(p,t,e)),wt.setRenderTarget(null)}p.material=g},u=async()=>{Ps&&(await Promise.race([r[r.length-1],new Promise(p=>setTimeout(p,500))]),await sm())};for(let p of o)l(p)&&(await Uu(),await u(),wt.setRenderTarget(n),r.push(wt.compileAsync(p,t,e)),wt.setRenderTarget(null),p.castShadow&&h(p));await Promise.race([Promise.all(r),new Promise(p=>setTimeout(p,4e3))]);for(let p=0;p<400&&wt.info.programs.some(g=>!g.isReady());p++)await new Promise(g=>setTimeout(g,15));let f=new Set;i.traverse(p=>{for(let g of[p.material].flat())if(g)for(let x of Object.values(g))x?.isTexture&&x.image?.width&&f.add(x)});for(let p of f)wt.properties.get(p).__version!==p.version&&(await Uu(),wt.initTexture(p));if(!Is.some(p=>p.live))return;s.clear();let d=new Set,m=0,v=()=>new Promise(p=>{nm.push({set:d,root:i,sc:e,cam:t,rt:n,r:p}),d=new Set,m=0});for(let p of o)d.add(p),m+=l(p),(m>1||d.size>23)&&await v();d.size&&await v()}async function hy(i){await i.build();let e=i.el.getBoundingClientRect();i.w=e.width*An,i.h=e.height*An,i.def.layout?.(i.w,i.h);let{parts:t=[],need:n=0}=i.def;for(let s of t.slice(0,n))await pa(),s();await(i.def.film?Cu(i.def.scene,i.def.scene,i.def.cam,i.def.target):Cu(i.group)),i.def.bake&&(await pa(),i.def.bake(wt)),i.live=!0;for(let s of t.slice(n))Nu.push(async()=>{let r=s();await Cu(r)})}function uy(){let i=nm.shift();if(!i)return;let e=[],t=[],n=[];for(let s of Is)s.group.visible&&(t.push(s.group),s.group.visible=!1);for(let s=i.root;s&&s!==Ri;s=s.parent)e.push([s,s.visible,s.frustumCulled]),s.visible=!0;i.root.traverse(s=>{e.push([s,s.visible,s.frustumCulled]),s.visible=!0,s.frustumCulled=!1,s.isMesh&&!i.set.has(s)&&(s.layers.disableAll(),n.push(s))}),i.rt?(wt.setRenderTarget(i.rt),wt.render(i.sc,i.cam),wt.setRenderTarget(null)):(wt.setScissorTest(!0),wt.setScissor(0,0,1,1),wt.render(i.sc,i.cam),wt.setScissorTest(!1));for(let[s,r,o]of e.reverse())s.visible=r,s.frustumCulled=o;for(let s of n)s.layers.set(0);for(let s of t)s.visible=!0;i.r()}async function rm(){if(da)return;da=!0;let i=e=>{let t=e.el.getBoundingClientRect();return t.top>Yt?t.top-Yt:t.bottom<0?-t.bottom*1.5:0};for(;;){let e=Is.filter(t=>!t.job&&t.el.getClientRects().length).sort((t,n)=>i(t)-i(n))[0];if(!e&&!Nu.length)break;if(Ps&&!(e&&i(e)<Yt*.9)){zc=!0,await new Promise(t=>setTimeout(t,250)),zc=!1;continue}im=!!e&&!i(e),await pa();try{await(e?e.prep():Nu.shift()())}catch(t){console.error(t)}}da=!1}var qi=null,fa=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});fa.canvas.width=fa.canvas.height=1;var dy=i=>(fa.fillStyle=i,fa.fillRect(0,0,1,1),[...fa.getImageData(0,0,1,1).data].slice(0,3).map(e=>e/255));function fy(i,e,t){let n=i.getBoundingClientRect();if(qi?.end(),!wt||Wi||!Yt||n.bottom<0||n.top>Yt){Du(i,t);return}let s=getComputedStyle(i).backgroundColor;Du(i,t);let r=getComputedStyle(i).backgroundColor;if(s===r)return;i.style.backgroundColor=s;let o=new at(new Ct(1,1),new un({depthWrite:!1,depthTest:!1,uniforms:{uP:{value:new Ft},uT:{value:0},uC:{value:new F(...dy(r))},uS:{value:new ge},uO:{value:new ge},uR:{value:1},uZ:{value:Math.random()*50}},vertexShader:"uniform vec2 uS; uniform vec4 uP; varying vec2 p; void main(){ p = position.xy * uS; gl_Position = vec4( uP.xy + position.xy * uP.zw, 0., 1. ); }",fragmentShader:`uniform float uT, uR, uZ; uniform vec3 uC; uniform vec2 uO; varying vec2 p;
      float h( vec2 v ){ return fract( sin( dot( v, vec2( 127.1, 311.7 ) ) ) * 43758.5453 ); }
      float n( vec2 v ){ vec2 i = floor( v ), f = fract( v ); f = f * f * ( 3. - 2. * f ); return mix( mix( h( i ), h( i + vec2( 1, 0 ) ), f.x ), mix( h( i + vec2( 0, 1 ) ), h( i + 1. ), f.x ), f.y ); }
      void main(){ vec2 d = p - uO; float r = length( d ), e = uT * uR * 1.25; float w = ( n( d * .75 + uZ ) - .5 ) * 2.6 + ( n( d * 2.1 + uZ ) - .5 ) * 1.1; float k = e + w * min( 1., e * .5 ) - r;
        vec2 c = fract( d * 5.5 ) - .5; float drop = smoothstep( .0, .06, clamp( k + 1.5, 0., 1.5 ) * .5 - length( c ) );
        float a = max( smoothstep( 0., .02, k ), drop ); if ( a < .5 ) discard; gl_FragColor = vec4( uC, 1. ); }`}));o.renderOrder=-20,o.frustumCulled=!1,Ri.add(o),qi={m:o,el:i,stage:e,t:0,end(){i.style.backgroundColor="",Ri.remove(o),o.geometry.dispose(),o.material.dispose(),qi=null}}}function py(i){if(!qi)return;let{m:e,el:t,stage:n}=qi,s=e.material.uniforms,r=t.getBoundingClientRect(),o=n.getBoundingClientRect(),a=r.left+r.width/2,l=r.top+r.height/2;if(qi.t+=i/.75,qi.t>=1){qi.end();return}s.uP.value.set(a/pi*2-1,1-l/Yt*2,r.width/pi*2,r.height/Yt*2),s.uS.value.set(r.width*An,r.height*An),s.uO.value.set(0,-(o.top+o.height*.55-l)*An),s.uR.value=Math.hypot(pi/2,Yt)*An,s.uT.value=1-Math.pow(1-qi.t,2.2)}var Zp=0,Uc=0,Pu=0,Iu=!1,Jp=0,Kp=.0167,Fc=!1,jp=0,Ps=null,Oc=[];function my(i){Oc.push(i-Jp),Jp=i,Oc.length===40&&(Kp=Oc.sort((h,u)=>h-u)[8]/1e3,Oc.length=0);let e=Ps?.target&&Ps.post.tier>0&&Kp<.0112,t=scrollY,n=t!==jp;if(jp=t,Fc=e&&!Fc,Fc&&!n){er?.raf(i);return}let s=i/1e3,r=Math.min(.05,Math.max(.001,s-Zp));Zp=s,Iu&&(Iu=!1,ua=Math.max(1,ua-.3),wt.setPixelRatio(Math.min(devicePixelRatio,ua))),er?.raf(i),uy(),Qs=Kt(Qs,Ai.dataset.theme==="dark"?1:0,5,r),Wn.x=Kt(Wn.x,Wn.tx,4,r),Wn.y=Kt(Wn.y,Wn.ty,4,r),Xn.intensity=1.9-.75*Qs,Ri.environmentIntensity=.58-.33*Qs,Xn.color.copy(tm).lerp(ay,Qs),ls.material.opacity=.3+.25*Qs,Ti.position.x=Wn.x*.5,Ti.position.y=Wn.y*.3,Ti.lookAt(0,0,0);let o=Wn.tx*pi*An/2,a=Wn.ty*Yt*An/2;py(r);let l=null;Ps=null;for(let h of Is){let u=h.el.getBoundingClientRect(),f=u.width>0&&u.bottom>-Yt*.14&&u.top<Yt*1.14;if(!f||!h.live){h.def&&(h.group.visible=!1),f&&u.top<Yt&&u.bottom>0&&rm();continue}h.group.visible=!0;let d=u.width*An,m=u.height*An,v=u.top+u.height/2;(Math.abs(d-h.w)>.02||Math.abs(m-h.h)>.02)&&(h.w=d,h.h=m,h.def.layout?.(d,m)),h.def.size&&h.group.scale.setScalar(Math.min(d/h.def.size[0],m/h.def.size[1])),h.group.position.set((u.left+u.width/2-pi/2)*An,-(v-Yt/2)*An,0),h.def.update({t:s,dt:r,night:Qs,hold:Fc,wx:o-h.group.position.x,wy:a-h.group.position.y,mx:Wn.x,my:Wn.y,vis:Ke(1-Math.abs(v-Yt/2)/(Yt*.5+u.height*.3)),p:Ke((Yt-u.top)/(Yt+u.height))}),h.def.film&&u.bottom>0&&u.top<Yt&&(l=[h.def,u],Ps=h.def)}let c=wt.state.buffers;c.depth.setMask(!0),c.color.setMask(!0),wt.clear(),l&&l[0].render(wt,l[1],pi,Yt),ls.visible=Is.some(h=>h.live&&!h.def.film&&h.group.visible),(ls.visible||qi)&&wt.render(Ri,Ti),l?.[0].target?Uc=Pu=0:(!da||zc)&&r<.05&&devicePixelRatio>1&&ua>1&&(Uc+=r,++Pu===45&&(Iu=Uc/45>.0195,Uc=Pu=0))}var om=(i="")=>`Hola, quiero pedir una cotizaci\xF3n${i?` de: ${i}`:""}.

Qu\xE9 necesito: 
Medidas: 
Cantidad: 
Para qu\xE9 fecha: 
Ciudad: `,gy=i=>`https://wa.me/${gn.whatsapp}?text=${encodeURIComponent(om(i))}`,xy=i=>`mailto:${gn.email}?subject=${encodeURIComponent(`Cotizaci\xF3n${i?`: ${i}`:""}`)}&body=${encodeURIComponent(om(i)+`

Mi nombre: 
Mi tel\xE9fono: `)}`;function am(i=document){qn("[data-wa]",i).forEach(e=>{if(!gn.whatsapp){e.hidden=!0;return}e.href=gy(e.dataset.wa),e.target="_blank",e.rel="noopener"}),qn("[data-mailq]",i).forEach(e=>{e.href=xy(e.dataset.mailq)})}function _y(){am(),qn("[data-year]").forEach(o=>{o.textContent=new Date().getFullYear()});let i={facebook:"Facebook",instagram:"Instagram"};ut("[data-social]").innerHTML=Object.entries(SOCIAL).filter(([,o])=>o).map(([o,a])=>`<a class="link" href="${Xt(a)}" target="_blank" rel="noopener">${i[o]||Xt(o)}</a>`).join("");let e=ut("#burger"),t=ut("#navLinks"),n=o=>{t.classList.toggle("is-open",o),e.setAttribute("aria-expanded",o),e.setAttribute("aria-label",o?"Cerrar men\xFA":"Abrir men\xFA")};e.addEventListener("click",()=>n(!t.classList.contains("is-open"))),t.addEventListener("click",()=>n(!1)),addEventListener("keydown",o=>{o.key==="Escape"&&t.classList.contains("is-open")&&(n(!1),e.focus())});let s=ut("#lamp"),r=()=>s.setAttribute("aria-label",Ai.dataset.theme==="dark"?"Cambiar a modo claro":"Cambiar a modo oscuro");s.addEventListener("click",()=>{Ai.dataset.theme=Ai.dataset.theme==="dark"?"light":"dark",r();try{localStorage.setItem("jp-theme",Ai.dataset.theme)}catch{}}),r()}var Qp,em=i=>{let e=ut("#toast");e.textContent=i,e.classList.add("is-on"),clearTimeout(Qp),Qp=setTimeout(()=>e.classList.remove("is-on"),2200)},Bc=(i,e)=>qn(`[data-${i}]`).forEach(t=>t.addEventListener("click",()=>e(+t.dataset[i]))),vy={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1],Enter:[0,0]},Lu=(i,e)=>i.addEventListener("keydown",t=>{let n=vy[t.key];n&&t.target===i&&e(n[0],n[1],t.key)!==!1&&t.preventDefault()}),sn=i=>Vi[i]?.def?.api;function yy(){let i=M=>ut(`[data-scene="${M}"]`),e=innerWidth<720,t=M=>wi.findIndex(A=>A.id===M);ut("#reprint").addEventListener("click",()=>Vi.hero?.def?.api.reprint());let n=ut("#say"),s=n.textContent.trim();n.innerHTML=`<span class="sr">${Xt(s)}</span>`+s.split(/\s+/).map(M=>`<i aria-hidden="true">${Xt(M)}</i>`).join(" ");let r=qn("i",n),o=()=>{let M=n.getBoundingClientRect(),A=Wi?1e3:Ke((innerHeight*.86-M.top)/(M.height+innerHeight*.2))*r.length*1.1;r.forEach((R,I)=>R.classList.toggle("on",I<A))};addEventListener("scroll",o,{passive:!0}),o(),Vi.hero=En(i("hero"),_p,{lines:e?["Expertos","en lo que","hacemos."]:["Expertos en","lo que hacemos."],zoom:M=>{let A=innerHeight*An/2/Math.tan(Ou*Math.PI/360);return A/(A-M)},onLayout(M){let A=ut("#inicio").style;A.setProperty("--x",M.left*100+"px"),A.setProperty("--y",M.top*100+"px"),A.setProperty("--w",M.width*100+"px");let R=ut("#heroCopy").offsetHeight;return A.setProperty("--need",Math.round(M.top*100+R+250)+"px"),R*An},onFeed(M,A,R){let I=ut("#heroCopy").style;I.transform=M?`translateY(${-M}px)`:"",I.clipPath=M?`inset(${A}px -40px -40px -40px)`:"",ut("#inicio").classList.add("is-live"),ut("#inicio").classList.toggle("is-printed",R)}}),En(i("ribbon"),vp,{words:["Gran formato","Lonas","Viniles","Canvas","Offset","Letras encajueladas","Estructuras met\xE1licas","Muebler\xEDa","Acr\xEDlicos","Centro de copiado","Display publicitario","Promocionales"]});let a=ut("#servicios"),l=ut("#svcList");l.innerHTML=wi.map(M=>`<li><a href="${ha(M.id)}" data-id="${M.id}"><strong>${Xt(M.title)}</strong><span>${Xt(M.sub)}</span></a></li>`).join("");let c=M=>{let A=wi[M];fy(a,i("ring"),A.color),ut("#svcName").textContent=A.title,ut("#svcSub").textContent=A.sub,qn("a",l).forEach((R,I)=>I===M?R.setAttribute("aria-current","true"):R.removeAttribute("aria-current"))};c(0),Vi.ring=En(i("ring"),Mp,{services:wi,onChange:c,onOpen:M=>u(M)}),Bc("ring",M=>sn("ring")?.step(M)),Lu(i("ring"),(M,A,R)=>{if(R==="Enter")u(sn("ring")?.index??0);else if(M)sn("ring")?.step(M);else return!1}),ut("#svcOpen").addEventListener("click",()=>u(Math.max(0,sn("ring")?.index??0))),l.addEventListener("click",M=>{let A=M.target.closest("a");!A||M.ctrlKey||M.metaKey||M.shiftKey||(M.preventDefault(),u(t(A.dataset.id)))}),l.addEventListener("focusin",M=>{let A=M.target.closest("a");A&&sn("ring")?.go(t(A.dataset.id))});let h=ut("#sheet");function u(M){let A=wi[M],R=i("ring"),I=R.getBoundingClientRect();sn("ring")?.go(M),h.style.setProperty("--tag",A.color),ut("#sheetBody").innerHTML=`<p class="kicker">${Xt(A.tag)}</p><h2 id="sheetTitle">${Xt(A.title)}</h2>${A.text.map(O=>`<p>${Xt(O)}</p>`).join("")}
      <ul>${A.list.map(O=>`<li>${Xt(O)}</li>`).join("")}</ul>
      <div class="row"><a class="btn" data-wa="${Xt(A.title)}" href="#contacto">Cotizar por WhatsApp</a><a class="btn btn--line" data-mailq="${Xt(A.title)}" href="#contacto">Cotizar por correo</a><a class="link" href="${ha(A.id)}">Ver p\xE1gina completa</a></div>
      <img src="${sa}m-${A.img}.webp" alt="${Xt(A.title)}" width="800" height="1245" loading="lazy">`,am(h),oy(R,{offset:innerWidth<820?0:-(innerHeight-64-I.height)/2,duration:.7}),sn("ring")&&(sn("ring").detail=1),h.showModal(),ut("#sheetBody").scrollTop=0}h.addEventListener("close",()=>{sn("ring")&&(sn("ring").detail=0)}),h.addEventListener("click",M=>{let A=h.getBoundingClientRect();(M.target.closest("[data-close]")||M.target===h&&(M.clientX<A.left||M.clientY<A.top))&&h.close()});let f=qn("#steps li"),d=0,m=M=>{d=M,f.forEach((A,R)=>{A.classList.toggle("is-on",R===d),ut("button",A).setAttribute("aria-expanded",R===d)})};Vi.process=En(i("process"),Up,{still:Wi,onStep:m}),f.forEach((M,A)=>ut("button",M).addEventListener("click",()=>sn("process")?sn("process").go(A):m(A))),Bc("step",M=>sn("process")?sn("process").step(M):m((d+M+3)%3)),En(i("honduras"),Sp),En(i("twelve"),bp,{colors:wi.map(M=>M.color)}),ut("[data-count]").textContent=wi.length;let v=ut("#sizeW"),p=ut("#sizeH"),g="";Vi.measure=En(i("measure"),Fp,{still:Wi,onSize(M,A,R,I,O,k){let P=[M,A,R,I,O].map(V=>V.toFixed(2)).join();P!==g&&(g=P,v.textContent=M.toFixed(2)+" m",p.textContent=A.toFixed(2)+" m",v.style.transform=`translate(-50%,-50%) translate(${R*100}px,${-I*100-18}px)`,p.style.transform=`translate(-50%,-50%) translate(${O*100-18}px,${-k*100}px) rotate(-90deg)`)}}),Lu(i("measure"),(M,A,R)=>{if(R==="Enter")return!1;sn("measure")?.nudge(M*.1,A*.1)}),Vi.gallery=En(i("gallery"),Ep,{items:GALLERY,onChange(M){let A=GALLERY[M],R=wi.find(I=>I.id===A.service);ut("#workTitle").textContent=A.title,ut("#workTag").textContent=R?R.title:"",ut("#workLink").href=ha(A.service)}}),Bc("work",M=>sn("gallery")?.step(M)),Lu(i("gallery"),M=>{if(!M)return!1;sn("gallery")?.step(M)}),En(i("frames"),wp,{images:["lona","letras","canvas","acrilicos","muebleria"].map(M=>`c-${M}.webp`)}),Vi.book=En(i("book"),Tp),Bc("book",M=>sn("book")?.step(M)),ut("#catIdx").innerHTML=[["gran-formato",1],["letras",2],["viniles",2],["muebleria",3],["acrilicos",3],["promocionales",4]].map(([M,A])=>`<li><a class="link" href="${ha(M)}" data-p="${A}">${Xt(wi[t(M)].title)}</a></li>`).join("");for(let M of["pointerover","focusin"])ut("#catIdx").addEventListener(M,A=>{let R=A.target.closest("a");R&&sn("book")?.go(+R.dataset.p)});ut("#catMail").href=`mailto:${gn.email}?subject=${encodeURIComponent("Solicitud del cat\xE1logo 2026")}&body=${encodeURIComponent(`Hola, me gustar\xEDa recibir el cat\xE1logo 2026 de Just Print.

Nombre:
Empresa:
Tel\xE9fono:`)}`,ut("#faqList").innerHTML=FAQS.map(M=>`<details name="faq"><summary>${Xt(M.q)}</summary><p>${Xt(M.a)}</p></details>`).join(""),ut("[data-tel]").textContent=gn.phoneLabel,ut("[data-mail]").textContent=gn.email,qn("[data-tel],[data-tel-btn]").forEach(M=>{M.href=`tel:+${gn.phone}`}),qn("[data-mail]").forEach(M=>{M.href=`mailto:${gn.email}`}),ut("[data-address]").textContent=gn.address,ut("[data-hours]").innerHTML=gn.hours.map(Xt).join("<br>"),ut("[data-maps]").href=gn.mapsLink||`https://www.google.com/maps/search/?api=1&query=${gn.mapsLat},${gn.mapsLng}`,ut("[data-map]").src=`https://maps.google.com/maps?q=${gn.mapsLat},${gn.mapsLng}&z=16&output=embed&hl=es`,qn("[data-copy]").forEach(M=>M.addEventListener("click",async()=>{let A=M.dataset.copy==="tel"?gn.phoneLabel:gn.email;try{await navigator.clipboard.writeText(A),em(`Copiado: ${A}`)}catch{em("No se pudo copiar")}}));let x=ut("#filmCap"),S=ut("#filmTicks"),y=ut("#filmPause");S.innerHTML=ca.map(([M],A)=>`<button type="button" data-i="${A}" aria-label="${Xt(wi[t(M)].title)}"></button>`).join(""),Vi.film=En(i("film"),qp,{still:Wi,get env(){return Ri.environment},get renderer(){return wt},get busy(){return da&&!zc},onCue(M){if(x.classList.toggle("is-on",M>=0),qn("button",S).forEach((R,I)=>R.classList.toggle("is-on",I===M)),M<0)return;let A=wi[t(ca[M][0])];x.href=ha(A.id),x.innerHTML=`<strong>${Xt(A.title)}</strong><span>${Xt(A.sub)}</span>`,x.style.setProperty("--tag",A.color),x.getAnimations().forEach(R=>R.cancel()),Wi||x.animate([{transform:"translateY(16px)",opacity:0},{transform:"none",opacity:1}],{duration:320,easing:"cubic-bezier(.22,1,.36,1)"})}}),S.addEventListener("click",M=>{let A=M.target.closest("button");A&&sn("film")?.seek(+A.dataset.i)});let b=M=>{y.classList.toggle("is-paused",M),y.setAttribute("aria-label",M?"Reproducir":"Pausar")};b(Wi),y.addEventListener("click",()=>{sn("film")&&b(!sn("film").toggle())}),En(i("loupe"),Rp),En(i("watch"),Cp),En(i("swatches"),Pp),En(i("ink"),Op,{still:Wi}),En(i("card"),Ip,{phone:gn.phoneLabel,email:gn.email});let E=qn("#navLinks a"),_=new IntersectionObserver(M=>M.forEach(A=>{A.isIntersecting&&E.forEach(R=>R.hash==="#"+A.target.id?R.setAttribute("aria-current","true"):R.removeAttribute("aria-current"))}),{rootMargin:"-45% 0px -50% 0px"});qn("main section[id]").forEach(M=>_.observe(M))}(function(){let n="";for(let s=0;s<12;s++){let r=s*26/2,o=26*.74*Math.pow(1-s/12,.8);for(let a of s%2?[26/2]:[0,26])n+=`<circle cx='${a}' cy='${r}' r='${o.toFixed(2)}'/>`}Ai.style.setProperty("--dots",`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='26' height='156'>${n}</svg>`)}")`),Ai.style.setProperty("--dots-h","156px")})();_y();Fu?yy():document.body.dataset.service&&En(ut('[data-scene="single"]'),Lp,{id:document.body.dataset.service});En(ut('[data-scene="sign"]'),Ap);if(ly()){Yp(),addEventListener("resize",Yp),addEventListener("pointermove",e=>{e.pointerType==="mouse"&&(Wn.tx=e.clientX/innerWidth*2-1,Wn.ty=1-e.clientY/innerHeight*2)});let i=async()=>{await Is[0].prep(),wt.setAnimationLoop(my),setTimeout(rm,Wi||!Fu?100:1200)};Promise.race([Promise.all([document.fonts.load('900 100px "JP Wide"',"Expertos"),document.fonts.load('700 40px "JP Display"',"a")]),new Promise(e=>setTimeout(e,2500))]).then(i,i)}else er&&requestAnimationFrame(function i(e){er.raf(e),requestAnimationFrame(i)});window.__jp={apis:Vi,stages:Is,lenis:er,get renderer(){return wt}};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
