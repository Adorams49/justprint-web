var Vu=0,Oc=1,Wu=2;var Bc=0,co=1,qu=2,cr=3,Vn=0,Ze=1,Ce=2,bs=0,hr=1,zc=2,Hc=3,kc=4,Xu=5;var Es=100,Yu=101,Zu=102,$u=103,Ju=104,Ku=200,Qu=201,ju=202,td=203,Gc=204,Vc=205,ed=206,nd=207,id=208,sd=209,rd=210,od=211,ad=212,ld=213,cd=214,da=0,fa=1,pa=2,Ks=3,ma=4,ga=5,xa=6,_a=7,Za=0,hd=1,ud=2,Zn=0,Wc=1,qc=2,Xc=3,Yc=4,Zc=5,$c=6,Jc=7;var Kc=300,ws=301,ur=302,$a=303,Ja=304,Cn=1e3,yi=1001,va=1002,cn=1003,dd=1004;var ho=1005;var Pn=1006,Ka=1007;var Vi=1008;var Nn=1009,Qc=1010,jc=1011,dr=1012,Qa=1013,ui=1014,$n=1015,di=1016,ja=1017,tl=1018,Ts=1020,th=35902,eh=35899,nh=1021,ih=1022,fi=1023,zi=1026,Wi=1027,el=1028,nl=1029,ss=1030,il=1031;var sl=1033,uo=33776,fo=33777,po=33778,mo=33779,rl=35840,ol=35841,al=35842,ll=35843,cl=36196,hl=37492,ul=37496,dl=37488,fl=37489,go=37490,pl=37491,ml=37808,gl=37809,xl=37810,_l=37811,vl=37812,yl=37813,Ml=37814,Sl=37815,bl=37816,El=37817,wl=37818,Tl=37819,Al=37820,Rl=37821,Cl=36492,Pl=36494,Il=36495,Ll=36283,Nl=36284,xo=36285,Dl=36286;var Lr=2300,ya=2301,ha=2302,Tc=2303,Ac=2400,Rc=2401,Cc=2402;var fd=3200;var _o=0,pd=1,pi="",je="srgb",Nr="srgb-linear",Dr="linear",Re="srgb";var ua=7680;var md=519,gd=512,xd=513,_d=514,sh=515,vd=516,yd=517,rh=518,oh=519,Md=35044;var ah="300 es",Xn=2e3,Qs=2001;function wp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Tp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function js(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sd(){let i=js("canvas");return i.style.display="block",i}var cu={},tr=null;function lh(...i){let t="THREE."+i.shift();tr?tr("log",t,...i):console.log(t,...i)}function bd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function jt(...i){i=bd(i);let t="THREE."+i.shift();if(tr)tr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ie(...i){i=bd(i);let t="THREE."+i.shift();if(tr)tr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function gs(...i){let t=i.join(" ");t in cu||(cu[t]=!0,jt(...i))}function Ed(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var wd={[da]:da,[pa]:xa,[ma]:ma,[Ks]:ga,[fa]:fa,[xa]:pa,[_a]:_a,[ga]:Ks},Mi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hu=1234567,Rr=Math.PI/180,er=180/Math.PI;function As(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]+"-"+yn[t&255]+yn[t>>8&255]+"-"+yn[t>>16&15|64]+yn[t>>24&255]+"-"+yn[e&63|128]+yn[e>>8&255]+"-"+yn[e>>16&255]+yn[e>>24&255]+yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]).toLowerCase()}function me(i,t,e){return Math.max(t,Math.min(e,i))}function ch(i,t){return(i%t+t)%t}function Ap(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Rp(i,t,e){return i!==t?(e-i)/(t-i):0}function Cr(i,t,e){return(1-e)*i+e*t}function Cp(i,t,e,n){return Cr(i,t,1-Math.exp(-e*n))}function Pp(i,t=1){return t-Math.abs(ch(i,t*2)-t)}function Ip(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Lp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Np(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Dp(i,t){return i+Math.random()*(t-i)}function Up(i){return i*(.5-Math.random())}function Fp(i){i!==void 0&&(hu=i);let t=hu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Op(i){return i*Rr}function Bp(i){return i*er}function zp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Hp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function hh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function kp(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),f=o((t-n)/2),u=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*d,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*u,a*c);break;case"YXY":i.set(l*u,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*u,a*h,a*c);break;default:jt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function uh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Td(i,t){if(t.constructor===Float32Array)return i;let e=uh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Ad(i,t){if(t.constructor===Float32Array)return i;let e=uh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var vo={DEG2RAD:Rr,RAD2DEG:er,generateUUID:As,clamp:me,euclideanModulo:ch,mapLinear:Ap,inverseLerp:Rp,lerp:Cr,damp:Cp,pingpong:Pp,smoothstep:Ip,smootherstep:Lp,randInt:Np,randFloat:Dp,randFloatSpread:Up,seededRandom:Fp,degToRad:Op,radToDeg:Bp,isPowerOfTwo:zp,ceilPowerOfTwo:Hp,floorPowerOfTwo:hh,setQuaternionFromProperEuler:kp,normalize:Ad,denormalize:Td},mt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ln=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],f=r[o+0],u=r[o+1],m=r[o+2],y=r[o+3];if(d!==y||l!==f||c!==u||h!==m){let p=l*f+c*u+h*m+d*y;p<0&&(f=-f,u=-u,m=-m,y=-y,p=-p);let g=1-a;if(p<.9995){let x=Math.acos(p),S=Math.sin(x);g=Math.sin(g*x)/S,a=Math.sin(a*x)/S,l=l*g+f*a,c=c*g+u*a,h=h*g+m*a,d=d*g+y*a}else{l=l*g+f*a,c=c*g+u*a,h=h*g+m*a,d=d*g+y*a;let x=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=x,c*=x,h*=x,d*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],f=r[o+1],u=r[o+2],m=r[o+3];return t[e]=a*m+h*d+l*u-c*f,t[e+1]=l*m+h*f+c*d-a*u,t[e+2]=c*m+h*u+a*f-l*d,t[e+3]=h*m-a*d-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),f=l(n/2),u=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*d+c*u*m,this._y=c*u*d-f*h*m,this._z=c*h*m+f*u*d,this._w=c*h*d-f*u*m;break;case"YXZ":this._x=f*h*d+c*u*m,this._y=c*u*d-f*h*m,this._z=c*h*m-f*u*d,this._w=c*h*d+f*u*m;break;case"ZXY":this._x=f*h*d-c*u*m,this._y=c*u*d+f*h*m,this._z=c*h*m+f*u*d,this._w=c*h*d-f*u*m;break;case"ZYX":this._x=f*h*d-c*u*m,this._y=c*u*d+f*h*m,this._z=c*h*m-f*u*d,this._w=c*h*d+f*u*m;break;case"YZX":this._x=f*h*d+c*u*m,this._y=c*u*d+f*h*m,this._z=c*h*m-f*u*d,this._w=c*h*d-f*u*m;break;case"XZY":this._x=f*h*d-c*u*m,this._y=c*u*d-f*h*m,this._z=c*h*m+f*u*d,this._w=c*h*d+f*u*m;break;default:jt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=n+a+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(n>a&&n>d){let u=2*Math.sqrt(1+n-a-d);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>d){let u=2*Math.sqrt(1+a-n-d);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-n-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(me(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(uu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(uu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ic.copy(this).projectOnVector(t),this.sub(ic)}reflect(t){return this.sub(ic.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ic=new F,uu=new Ln,oe=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],u=n[5],m=n[8],y=s[0],p=s[3],g=s[6],x=s[1],S=s[4],v=s[7],b=s[2],E=s[5],_=s[8];return r[0]=o*y+a*x+l*b,r[3]=o*p+a*S+l*E,r[6]=o*g+a*v+l*_,r[1]=c*y+h*x+d*b,r[4]=c*p+h*S+d*E,r[7]=c*g+h*v+d*_,r[2]=f*y+u*x+m*b,r[5]=f*p+u*S+m*E,r[8]=f*g+u*v+m*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,f=a*l-h*r,u=c*r-o*l,m=e*d+n*f+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return t[0]=d*y,t[1]=(s*c-h*n)*y,t[2]=(a*n-s*o)*y,t[3]=f*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=u*y,t[7]=(n*l-c*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return gs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(sc.makeScale(t,e)),this}rotate(t){return gs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(sc.makeRotation(-t)),this}translate(t,e){return gs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(sc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},sc=new oe,du=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fu=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gp(){let i={enabled:!0,workingColorSpace:Nr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Re&&(s.r=Bi(s.r),s.g=Bi(s.g),s.b=Bi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Re&&(s.r=$s(s.r),s.g=$s(s.g),s.b=$s(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===pi?Dr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Nr]:{primaries:t,whitePoint:n,transfer:Dr,toXYZ:du,fromXYZ:fu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:je},outputColorSpaceConfig:{drawingBufferColorSpace:je}},[je]:{primaries:t,whitePoint:n,transfer:Re,toXYZ:du,fromXYZ:fu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:je}}}),i}var ve=Gp();function Bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $s(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ds,Ma=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ds===void 0&&(Ds=js("canvas")),Ds.width=t.width,Ds.height=t.height;let s=Ds.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ds}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=js("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Bi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Bi(e[n]/255)*255):e[n]=Bi(e[n]);return{data:e,width:t.width,height:t.height}}else return jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Vp=0,nr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=As(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(rc(s[o].image)):r.push(rc(s[o]))}else r=rc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function rc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ma.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(jt("Texture: Unable to serialize Texture."),{})}var Wp=0,oc=new F,Sn=class i extends Mi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=yi,s=yi,r=Pn,o=Vi,a=fi,l=Nn,c=i.DEFAULT_ANISOTROPY,h=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=As(),this.name="",this.source=new nr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(oc).x}get height(){return this.source.getSize(oc).y}get depth(){return this.source.getSize(oc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Cn:t.x=t.x-Math.floor(t.x);break;case yi:t.x=t.x<0?0:1;break;case va:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Cn:t.y=t.y-Math.floor(t.y);break;case yi:t.y=t.y<0?0:1;break;case va:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=Kc;Sn.DEFAULT_ANISOTROPY=1;var Ie=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],m=l[9],y=l[2],p=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-y)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+y)<.1&&Math.abs(m+p)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,v=(u+1)/2,b=(g+1)/2,E=(h+f)/4,_=(d+y)/4,M=(m+p)/4;return S>v&&S>b?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=E/n,r=_/n):v>b?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=E/s,r=M/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=_/r,s=M/r),this.set(n,s,r,e),this}let x=Math.sqrt((p-m)*(p-m)+(d-y)*(d-y)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(p-m)/x,this.y=(d-y)/x,this.z=(f-h)/x,this.w=Math.acos((c+u+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this.w=me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this.w=me(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Sa=class extends Mi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Sn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new nr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hn=class extends Sa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ur=class extends Sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ba=class extends Sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ee=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,d,f,u,m,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,f,u,m,y,p)}set(t,e,n,s,r,o,a,l,c,h,d,f,u,m,y,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=f,g[3]=u,g[7]=m,g[11]=y,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Us.setFromMatrixColumn(t,0).length(),r=1/Us.setFromMatrixColumn(t,1).length(),o=1/Us.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=o*h,u=o*d,m=a*h,y=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+m*c,e[5]=f-y*c,e[9]=-a*l,e[2]=y-f*c,e[6]=m+u*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,u=l*d,m=c*h,y=c*d;e[0]=f+y*a,e[4]=m*a-u,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=u*a-m,e[6]=y+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,u=l*d,m=c*h,y=c*d;e[0]=f-y*a,e[4]=-o*d,e[8]=m+u*a,e[1]=u+m*a,e[5]=o*h,e[9]=y-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,u=o*d,m=a*h,y=a*d;e[0]=l*h,e[4]=m*c-u,e[8]=f*c+y,e[1]=l*d,e[5]=y*c+f,e[9]=u*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,u=o*c,m=a*l,y=a*c;e[0]=l*h,e[4]=y-f*d,e[8]=m*d+u,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*d+m,e[10]=f-y*d}else if(t.order==="XZY"){let f=o*l,u=o*c,m=a*l,y=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+y,e[5]=o*h,e[9]=u*d-m,e[2]=m*d-u,e[6]=a*h,e[10]=y*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(qp,t,Xp)}lookAt(t,e,n){let s=this.elements;return Fn.subVectors(t,e),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),Yi.crossVectors(n,Fn),Yi.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),Yi.crossVectors(n,Fn)),Yi.normalize(),ko.crossVectors(Fn,Yi),s[0]=Yi.x,s[4]=ko.x,s[8]=Fn.x,s[1]=Yi.y,s[5]=ko.y,s[9]=Fn.y,s[2]=Yi.z,s[6]=ko.z,s[10]=Fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],u=n[13],m=n[2],y=n[6],p=n[10],g=n[14],x=n[3],S=n[7],v=n[11],b=n[15],E=s[0],_=s[4],M=s[8],T=s[12],R=s[1],L=s[5],D=s[9],O=s[13],C=s[2],H=s[6],V=s[10],U=s[14],et=s[3],Y=s[7],$=s[11],Z=s[15];return r[0]=o*E+a*R+l*C+c*et,r[4]=o*_+a*L+l*H+c*Y,r[8]=o*M+a*D+l*V+c*$,r[12]=o*T+a*O+l*U+c*Z,r[1]=h*E+d*R+f*C+u*et,r[5]=h*_+d*L+f*H+u*Y,r[9]=h*M+d*D+f*V+u*$,r[13]=h*T+d*O+f*U+u*Z,r[2]=m*E+y*R+p*C+g*et,r[6]=m*_+y*L+p*H+g*Y,r[10]=m*M+y*D+p*V+g*$,r[14]=m*T+y*O+p*U+g*Z,r[3]=x*E+S*R+v*C+b*et,r[7]=x*_+S*L+v*H+b*Y,r[11]=x*M+S*D+v*V+b*$,r[15]=x*T+S*O+v*U+b*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],u=t[14],m=t[3],y=t[7],p=t[11],g=t[15],x=l*u-c*f,S=a*u-c*d,v=a*f-l*d,b=o*u-c*h,E=o*f-l*h,_=o*d-a*h;return e*(y*x-p*S+g*v)-n*(m*x-p*b+g*E)+s*(m*S-y*b+g*_)-r*(m*v-y*E+p*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],u=t[11],m=t[12],y=t[13],p=t[14],g=t[15],x=e*a-n*o,S=e*l-s*o,v=e*c-r*o,b=n*l-s*a,E=n*c-r*a,_=s*c-r*l,M=h*y-d*m,T=h*p-f*m,R=h*g-u*m,L=d*p-f*y,D=d*g-u*y,O=f*g-u*p,C=x*O-S*D+v*L+b*R-E*T+_*M;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/C;return t[0]=(a*O-l*D+c*L)*H,t[1]=(s*D-n*O-r*L)*H,t[2]=(y*_-p*E+g*b)*H,t[3]=(f*E-d*_-u*b)*H,t[4]=(l*R-o*O-c*T)*H,t[5]=(e*O-s*R+r*T)*H,t[6]=(p*v-m*_-g*S)*H,t[7]=(h*_-f*v+u*S)*H,t[8]=(o*D-a*R+c*M)*H,t[9]=(n*R-e*D-r*M)*H,t[10]=(m*E-y*v+g*x)*H,t[11]=(d*v-h*E-u*x)*H,t[12]=(a*T-o*L-l*M)*H,t[13]=(e*L-n*T+s*M)*H,t[14]=(y*S-m*b-p*x)*H,t[15]=(h*b-d*S+f*x)*H,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,f=r*c,u=r*h,m=r*d,y=o*h,p=o*d,g=a*d,x=l*c,S=l*h,v=l*d,b=n.x,E=n.y,_=n.z;return s[0]=(1-(y+g))*b,s[1]=(u+v)*b,s[2]=(m-S)*b,s[3]=0,s[4]=(u-v)*E,s[5]=(1-(f+g))*E,s[6]=(p+x)*E,s[7]=0,s[8]=(m+S)*_,s[9]=(p-x)*_,s[10]=(1-(f+y))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Us.set(s[0],s[1],s[2]).length(),a=Us.set(s[4],s[5],s[6]).length(),l=Us.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ii.copy(this);let c=1/o,h=1/a,d=1/l;return ii.elements[0]*=c,ii.elements[1]*=c,ii.elements[2]*=c,ii.elements[4]*=h,ii.elements[5]*=h,ii.elements[6]*=h,ii.elements[8]*=d,ii.elements[9]*=d,ii.elements[10]*=d,e.setFromRotationMatrix(ii),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Xn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s),m,y;if(l)m=r/(o-r),y=o*r/(o-r);else if(a===Xn)m=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Qs)m=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Xn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),f=-(e+t)/(e-t),u=-(n+s)/(n-s),m,y;if(l)m=1/(o-r),y=o/(o-r);else if(a===Xn)m=-2/(o-r),y=-(o+r)/(o-r);else if(a===Qs)m=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Us=new F,ii=new Ee,qp=new F(0,0,0),Xp=new F(1,1,1),Yi=new F,ko=new F,Fn=new F,pu=new Ee,mu=new Ln,Yn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-me(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(me(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-me(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(me(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return pu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mu.setFromEuler(this),this.setFromQuaternion(mu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yn.DEFAULT_ORDER="XYZ";var Fr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Yp=0,gu=new F,Fs=new Ln,Li=new Ee,Go=new F,Mr=new F,Zp=new F,$p=new Ln,xu=new F(1,0,0),_u=new F(0,1,0),vu=new F(0,0,1),yu={type:"added"},Jp={type:"removed"},Os={type:"childadded",child:null},ac={type:"childremoved",child:null},bn=class i extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=As(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new Yn,n=new Ln,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ee},normalMatrix:{value:new oe}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Fs.setFromAxisAngle(t,e),this.quaternion.multiply(Fs),this}rotateOnWorldAxis(t,e){return Fs.setFromAxisAngle(t,e),this.quaternion.premultiply(Fs),this}rotateX(t){return this.rotateOnAxis(xu,t)}rotateY(t){return this.rotateOnAxis(_u,t)}rotateZ(t){return this.rotateOnAxis(vu,t)}translateOnAxis(t,e){return gu.copy(t).applyQuaternion(this.quaternion),this.position.add(gu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xu,t)}translateY(t){return this.translateOnAxis(_u,t)}translateZ(t){return this.translateOnAxis(vu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Go.copy(t):Go.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(Mr,Go,this.up):Li.lookAt(Go,Mr,this.up),this.quaternion.setFromRotationMatrix(Li),s&&(Li.extractRotation(s.matrixWorld),Fs.setFromRotationMatrix(Li),this.quaternion.premultiply(Fs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ie("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yu),Os.child=t,this.dispatchEvent(Os),Os.child=null):ie("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Jp),ac.child=t,this.dispatchEvent(ac),ac.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Li.multiply(t.parent.matrixWorld)),t.applyMatrix4(Li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yu),Os.child=t,this.dispatchEvent(Os),Os.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,t,Zp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,$p,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),f=o(t.skeletons),u=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};bn.DEFAULT_UP=new F(0,1,0);bn.DEFAULT_MATRIX_AUTO_UPDATE=!0;bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Kt=class extends bn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Kp={type:"move"},ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let p=e.getJointPose(y,n),g=this._getHandJoint(c,y);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,m=.005;c.inputState.pinching&&f>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Kp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Kt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Rd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zi={h:0,s:0,l:0},Vo={h:0,s:0,l:0};function lc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ot=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,ve.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ve.workingColorSpace){if(t=ch(t,1),e=me(e,0,1),n=me(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=lc(o,r,t+1/3),this.g=lc(o,r,t),this.b=lc(o,r,t-1/3)}return ve.colorSpaceToWorking(this,s),this}setStyle(t,e=je){function n(r){r!==void 0&&parseFloat(r)<1&&jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=je){let n=Rd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bi(t.r),this.g=Bi(t.g),this.b=Bi(t.b),this}copyLinearToSRGB(t){return this.r=$s(t.r),this.g=$s(t.g),this.b=$s(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=je){return ve.workingToColorSpace(Mn.copy(this),t),Math.round(me(Mn.r*255,0,255))*65536+Math.round(me(Mn.g*255,0,255))*256+Math.round(me(Mn.b*255,0,255))}getHexString(t=je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.workingToColorSpace(Mn.copy(this),e);let n=Mn.r,s=Mn.g,r=Mn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ve.workingColorSpace){return ve.workingToColorSpace(Mn.copy(this),e),t.r=Mn.r,t.g=Mn.g,t.b=Mn.b,t}getStyle(t=je){ve.workingToColorSpace(Mn.copy(this),t);let e=Mn.r,n=Mn.g,s=Mn.b;return t!==je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Zi),this.setHSL(Zi.h+t,Zi.s+e,Zi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Zi),t.getHSL(Vo);let n=Cr(Zi.h,Vo.h,e),s=Cr(Zi.s,Vo.s,e),r=Cr(Zi.l,Vo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new Ot;Ot.NAMES=Rd;var Or=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ot(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Hi=class extends bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},si=new F,Ni=new F,cc=new F,Di=new F,Bs=new F,zs=new F,Mu=new F,hc=new F,uc=new F,dc=new F,fc=new Ie,pc=new Ie,mc=new Ie,Qi=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),si.subVectors(t,e),s.cross(si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){si.subVectors(s,e),Ni.subVectors(n,e),cc.subVectors(t,e);let o=si.dot(si),a=si.dot(Ni),l=si.dot(cc),c=Ni.dot(Ni),h=Ni.dot(cc),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,u=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-u-m,m,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Di.x),l.addScaledVector(o,Di.y),l.addScaledVector(a,Di.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return fc.setScalar(0),pc.setScalar(0),mc.setScalar(0),fc.fromBufferAttribute(t,e),pc.fromBufferAttribute(t,n),mc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(fc,r.x),o.addScaledVector(pc,r.y),o.addScaledVector(mc,r.z),o}static isFrontFacing(t,e,n,s){return si.subVectors(n,e),Ni.subVectors(t,e),si.cross(Ni).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return si.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),si.cross(Ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Bs.subVectors(s,n),zs.subVectors(r,n),hc.subVectors(t,n);let l=Bs.dot(hc),c=zs.dot(hc);if(l<=0&&c<=0)return e.copy(n);uc.subVectors(t,s);let h=Bs.dot(uc),d=zs.dot(uc);if(h>=0&&d<=h)return e.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Bs,o);dc.subVectors(t,r);let u=Bs.dot(dc),m=zs.dot(dc);if(m>=0&&u<=m)return e.copy(r);let y=u*c-l*m;if(y<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(zs,a);let p=h*m-u*d;if(p<=0&&d-h>=0&&u-m>=0)return Mu.subVectors(r,s),a=(d-h)/(d-h+(u-m)),e.copy(s).addScaledVector(Mu,a);let g=1/(p+y+f);return o=y*g,a=f*g,e.copy(n).addScaledVector(Bs,o).addScaledVector(zs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Si=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ri.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ri.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ri.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ri):ri.fromBufferAttribute(r,o),ri.applyMatrix4(t.matrixWorld),this.expandByPoint(ri);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Wo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wo.copy(n.boundingBox)),Wo.applyMatrix4(t.matrixWorld),this.union(Wo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ri),ri.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Sr),qo.subVectors(this.max,Sr),Hs.subVectors(t.a,Sr),ks.subVectors(t.b,Sr),Gs.subVectors(t.c,Sr),$i.subVectors(ks,Hs),Ji.subVectors(Gs,ks),ds.subVectors(Hs,Gs);let e=[0,-$i.z,$i.y,0,-Ji.z,Ji.y,0,-ds.z,ds.y,$i.z,0,-$i.x,Ji.z,0,-Ji.x,ds.z,0,-ds.x,-$i.y,$i.x,0,-Ji.y,Ji.x,0,-ds.y,ds.x,0];return!gc(e,Hs,ks,Gs,qo)||(e=[1,0,0,0,1,0,0,0,1],!gc(e,Hs,ks,Gs,qo))?!1:(Xo.crossVectors($i,Ji),e=[Xo.x,Xo.y,Xo.z],gc(e,Hs,ks,Gs,qo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ri).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ri).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ui=[new F,new F,new F,new F,new F,new F,new F,new F],ri=new F,Wo=new Si,Hs=new F,ks=new F,Gs=new F,$i=new F,Ji=new F,ds=new F,Sr=new F,qo=new F,Xo=new F,fs=new F;function gc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){fs.fromArray(i,r);let a=s.x*Math.abs(fs.x)+s.y*Math.abs(fs.y)+s.z*Math.abs(fs.z),l=t.dot(fs),c=e.dot(fs),h=n.dot(fs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Qe=new F,Yo=new mt,Qp=0,zn=class extends Mi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Md,this.updateRanges=[],this.gpuType=$n,this.version=0,this._normalizationScale=t!==void 0?uh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Yo.fromBufferAttribute(this,e),Yo.applyMatrix3(t),this.setXY(e,Yo.x,Yo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix3(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Td(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ad(t,this.array)}};var Br=class extends zn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var zr=class extends zn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ee=class extends zn{constructor(t,e,n){super(new Float32Array(t),e,n)}},jp=new Si,br=new F,xc=new F,ji=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):jp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;br.subVectors(t,this.center);let e=br.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(br,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(br.copy(t.center).add(xc)),this.expandByPoint(br.copy(t.center).sub(xc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},tm=0,qn=new Ee,_c=new bn,Vs=new F,On=new Si,Er=new Si,ln=new F,ze=class i extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=As(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wp(t)?zr:Br)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new oe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return qn.makeRotationFromQuaternion(t),this.applyMatrix4(qn),this}rotateX(t){return qn.makeRotationX(t),this.applyMatrix4(qn),this}rotateY(t){return qn.makeRotationY(t),this.applyMatrix4(qn),this}rotateZ(t){return qn.makeRotationZ(t),this.applyMatrix4(qn),this}translate(t,e,n){return qn.makeTranslation(t,e,n),this.applyMatrix4(qn),this}scale(t,e,n){return qn.makeScale(t,e,n),this.applyMatrix4(qn),this}lookAt(t){return _c.lookAt(t),_c.updateMatrix(),this.applyMatrix4(_c.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vs).negate(),this.translate(Vs.x,Vs.y,Vs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ee(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ie("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];On.setFromBufferAttribute(r),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,On.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ie('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ji);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ie("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(On.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Er.setFromBufferAttribute(a),this.morphTargetsRelative?(ln.addVectors(On.min,Er.min),On.expandByPoint(ln),ln.addVectors(On.max,Er.max),On.expandByPoint(ln)):(On.expandByPoint(Er.min),On.expandByPoint(Er.max))}On.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ln.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ln));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ln.fromBufferAttribute(a,c),l&&(Vs.fromBufferAttribute(t,c),ln.add(Vs)),s=Math.max(s,n.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ie('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ie("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new zn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let T=0;T<n.count;T++)a[T]=new F,l[T]=new F;let h=new F,d=new F,f=new F,u=new mt,m=new mt,y=new mt,p=new F,g=new F;function x(T,R,L){c[T]=c[R]=c[L]=1,h.fromBufferAttribute(n,T),d.fromBufferAttribute(n,R),f.fromBufferAttribute(n,L),u.fromBufferAttribute(r,T),m.fromBufferAttribute(r,R),y.fromBufferAttribute(r,L),d.sub(h),f.sub(h),m.sub(u),y.sub(u);let D=1/(m.x*y.y-y.x*m.y);isFinite(D)&&(p.copy(d).multiplyScalar(y.y).addScaledVector(f,-m.y).multiplyScalar(D),g.copy(f).multiplyScalar(m.x).addScaledVector(d,-y.x).multiplyScalar(D),a[T].add(p),a[R].add(p),a[L].add(p),l[T].add(g),l[R].add(g),l[L].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let T=0,R=S.length;T<R;++T){let L=S[T],D=L.start,O=L.count;for(let C=D,H=D+O;C<H;C+=3)x(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let v=new F,b=new F,E=new F,_=new F;function M(T){E.fromBufferAttribute(s,T),_.copy(E);let R=a[T];v.copy(R),v.sub(E.multiplyScalar(E.dot(R))).normalize(),b.crossVectors(_,R);let D=b.dot(l[T])<0?-1:1;o.setXYZW(T,v.x,v.y,v.z,D)}for(let T=0,R=n.count;T<R;++T)c[T]&&M(T);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new zn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,h=new F,d=new F;if(t)for(let f=0,u=t.count;f<u;f+=3){let m=t.getX(f+0),y=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,p),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ln.fromBufferAttribute(t,e),ln.normalize(),t.setXYZ(e,ln.x,ln.y,ln.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,f=new c.constructor(l.length*h),u=0,m=0;for(let y=0,p=l.length;y<p;y++){a.isInterleavedBufferAttribute?u=l[y]*a.data.stride+a.offset:u=l[y]*h;for(let g=0;g<h;g++)f[m++]=c[u++]}return new zn(f,h,d)}if(this.index===null)return jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let f=c[h],u=t(f,n);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var vc=new F,em=new F,nm=new oe,oi=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=vc.subVectors(n,e).cross(em.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(vc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||nm.getNormalMatrix(t),s=this.coplanarPoint(vc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},im=0,bi=class extends Mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=As(),this.name="",this.type="Material",this.blending=hr,this.side=Vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gc,this.blendDst=Vc,this.blendEquation=Es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=Ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=md,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ua,this.stencilZFail=ua,this.stencilZPass=ua,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ot().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new oi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new mt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new mt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Fi=new F,yc=new F,Zo=new F,$o=new F,Ea=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Fi.copy(this.origin).addScaledVector(this.direction,e),Fi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){yc.copy(t).add(e).multiplyScalar(.5),Zo.copy(e).sub(t).normalize(),$o.copy(this.origin).sub(yc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Zo),a=$o.dot(this.direction),l=-$o.dot(Zo),c=$o.lengthSq(),h=Math.abs(1-o*o),d,f,u,m;if(h>0)if(d=o*l-a,f=o*a-l,m=r*h,d>=0)if(f>=-m)if(f<=m){let y=1/h;d*=y,f*=y,u=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f<=-m?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c):f<=m?(d=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(yc).addScaledVector(Zo,f),u}intersectSphere(t,e){if(t.radius<0)return null;Fi.subVectors(t.center,this.origin);let n=Fi.dot(this.direction),s=Fi.dot(Fi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Fi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=t.x-o.x,f=t.y-o.y,u=t.z-o.z,m=e.x-o.x,y=e.y-o.y,p=e.z-o.z,g=n.x-o.x,x=n.y-o.y,S=n.z-o.z,v=Math.abs(l),b=Math.abs(c),E=Math.abs(h),_,M,T,R,L,D,O,C,H,V,U,et;if(v>=b&&v>=E?(T=l,D=d,H=m,et=g,l>=0?(_=c,M=h,R=f,L=u,O=y,C=p,V=x,U=S):(_=h,M=c,R=u,L=f,O=p,C=y,V=S,U=x)):b>=E?(T=c,D=f,H=y,et=x,c>=0?(_=h,M=l,R=u,L=d,O=p,C=m,V=S,U=g):(_=l,M=h,R=d,L=u,O=m,C=p,V=g,U=S)):(T=h,D=u,H=p,et=S,h>=0?(_=l,M=c,R=d,L=f,O=m,C=y,V=g,U=x):(_=c,M=l,R=f,L=d,O=y,C=m,V=x,U=g)),T===0)return null;let Y=_/T,$=M/T,Z=1/T,pt=R-Y*D,Et=L-$*D,st=O-Y*H,Mt=C-$*H,bt=V-Y*et,Ct=U-$*et,yt=bt*Mt-Ct*st,Rt=pt*Ct-Et*bt,ne=st*Et-Mt*pt;if(s){if(yt<0||Rt<0||ne<0)return null}else if((yt<0||Rt<0||ne<0)&&(yt>0||Rt>0||ne>0))return null;let xt=yt+Rt+ne;if(xt===0)return null;let At=Z*(yt*D+Rt*H+ne*et);return(xt>0?At<0:At>0)?null:this.at(At/xt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fe=class extends bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=Za,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Su=new Ee,ps=new Ea,Jo=new ji,bu=new F,Ko=new F,Qo=new F,jo=new F,Mc=new F,ta=new F,Eu=new F,ea=new F,le=class extends bn{constructor(t=new ze,e=new Fe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ta.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(Mc.fromBufferAttribute(d,t),o?ta.addScaledVector(Mc,h):ta.addScaledVector(Mc.sub(e),h))}e.add(ta)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Jo.copy(n.boundingSphere),Jo.applyMatrix4(r),ps.copy(t.ray).recast(t.near),!(Jo.containsPoint(ps.origin)===!1&&(ps.intersectSphere(Jo,bu)===null||ps.origin.distanceToSquared(bu)>(t.far-t.near)**2))&&(Su.copy(r).invert(),ps.copy(t.ray).applyMatrix4(Su),!(n.boundingBox!==null&&ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ps)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=f.length;m<y;m++){let p=f[m],g=o[p.materialIndex],x=Math.max(p.start,u.start),S=Math.min(a.count,Math.min(p.start+p.count,u.start+u.count));for(let v=x,b=S;v<b;v+=3){let E=a.getX(v),_=a.getX(v+1),M=a.getX(v+2);s=na(this,g,t,n,c,h,d,E,_,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),y=Math.min(a.count,u.start+u.count);for(let p=m,g=y;p<g;p+=3){let x=a.getX(p),S=a.getX(p+1),v=a.getX(p+2);s=na(this,o,t,n,c,h,d,x,S,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,y=f.length;m<y;m++){let p=f[m],g=o[p.materialIndex],x=Math.max(p.start,u.start),S=Math.min(l.count,Math.min(p.start+p.count,u.start+u.count));for(let v=x,b=S;v<b;v+=3){let E=v,_=v+1,M=v+2;s=na(this,g,t,n,c,h,d,E,_,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),y=Math.min(l.count,u.start+u.count);for(let p=m,g=y;p<g;p+=3){let x=p,S=p+1,v=p+2;s=na(this,o,t,n,c,h,d,x,S,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function sm(i,t,e,n,s,r,o,a){let l;if(t.side===Ze?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Vn,a),l===null)return null;ea.copy(a),ea.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ea);return c<e.near||c>e.far?null:{distance:c,point:ea.clone(),object:i}}function na(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Ko),i.getVertexPosition(l,Qo),i.getVertexPosition(c,jo);let h=sm(i,t,e,n,Ko,Qo,jo,Eu);if(h){let d=new F;Qi.getBarycoord(Eu,Ko,Qo,jo,d),s&&(h.uv=Qi.getInterpolatedAttribute(s,a,l,c,d,new mt)),r&&(h.uv1=Qi.getInterpolatedAttribute(r,a,l,c,d,new mt)),o&&(h.normal=Qi.getInterpolatedAttribute(o,a,l,c,d,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new F,materialIndex:0};Qi.getNormal(Ko,Qo,jo,f.normal),h.face=f,h.barycoord=d}return h}var Hr=class extends Sn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=cn,h=cn,d,f){super(null,o,a,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var sr=class extends zn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ws=new Ee,wu=new Ee,ia=[],Tu=new Si,rm=new Ee,wr=new le,Tr=new ji,xs=class extends le{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new sr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,rm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ws),Tu.copy(t.boundingBox).applyMatrix4(Ws),this.boundingBox.union(Tu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ji),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ws),Tr.copy(t.boundingSphere).applyMatrix4(Ws),this.boundingSphere.union(Tr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(wr.geometry=this.geometry,wr.material=this.material,wr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tr.copy(this.boundingSphere),Tr.applyMatrix4(n),t.ray.intersectsSphere(Tr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ws),wu.multiplyMatrices(n,Ws),wr.matrixWorld=wu,wr.raycast(t,ia);for(let o=0,a=ia.length;o<a;o++){let l=ia[o];l.instanceId=r,l.object=this,e.push(l)}ia.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new sr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Hr(new Float32Array(s*this.count),s,this.count,el,$n));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ms=new ji,om=new mt(.5,.5),sa=new F,ts=class{constructor(t=new oi,e=new oi,n=new oi,s=new oi,r=new oi,o=new oi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Xn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],u=r[7],m=r[8],y=r[9],p=r[10],g=r[11],x=r[12],S=r[13],v=r[14],b=r[15];if(s[0].setComponents(c-o,u-h,g-m,b-x).normalize(),s[1].setComponents(c+o,u+h,g+m,b+x).normalize(),s[2].setComponents(c+a,u+d,g+y,b+S).normalize(),s[3].setComponents(c-a,u-d,g-y,b-S).normalize(),n)s[4].setComponents(l,f,p,v).normalize(),s[5].setComponents(c-l,u-f,g-p,b-v).normalize();else if(s[4].setComponents(c-l,u-f,g-p,b-v).normalize(),e===Xn)s[5].setComponents(c+l,u+f,g+p,b+v).normalize();else if(e===Qs)s[5].setComponents(l,f,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(t){ms.center.set(0,0,0);let e=om.distanceTo(t.center);return ms.radius=.7071067811865476+e,ms.applyMatrix4(t.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(sa.x=s.normal.x>0?t.max.x:t.min.x,sa.y=s.normal.y>0?t.max.y:t.min.y,sa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(sa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Au=new Ee,wa=class i{constructor(){this.coordinateSystem=Xn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Au.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ts),n[s].setFromProjectionMatrix(Au,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ts),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var kr=class extends Sn{constructor(t=[],e=ws,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},_s=class extends Sn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ki=class extends Sn{constructor(t,e,n=ui,s,r,o,a=cn,l=cn,c,h=zi,d=1){if(h!==zi&&h!==Wi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new nr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Gr=class extends ki{constructor(t,e=ui,n=ws,s,r,o=cn,a=cn,l,c=zi){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Vr=class extends Sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},$e=class i extends ze{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],f=0,u=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(d,2));function m(y,p,g,x,S,v,b,E,_,M,T){let R=v/_,L=b/M,D=v/2,O=b/2,C=E/2,H=_+1,V=M+1,U=0,et=0,Y=new F;for(let $=0;$<V;$++){let Z=$*L-O;for(let pt=0;pt<H;pt++){let Et=pt*R-D;Y[y]=Et*x,Y[p]=Z*S,Y[g]=C,c.push(Y.x,Y.y,Y.z),Y[y]=0,Y[p]=0,Y[g]=E>0?1:-1,h.push(Y.x,Y.y,Y.z),d.push(pt/_),d.push(1-$/M),U+=1}}for(let $=0;$<M;$++)for(let Z=0;Z<_;Z++){let pt=f+Z+H*$,Et=f+Z+H*($+1),st=f+(Z+1)+H*($+1),Mt=f+(Z+1)+H*$;l.push(pt,Et,Mt),l.push(Et,st,Mt),et+=6}a.addGroup(u,et,T),u+=et,f+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},rr=class i extends ze{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,d=Math.PI/2*t,f=e,u=2*d+f,m=n*2+r,y=s+1,p=new F,g=new F;for(let x=0;x<=m;x++){let S=0,v=0,b=0,E=0;if(x<=n){let T=x/n,R=T*Math.PI/2;v=-h-t*Math.cos(R),b=t*Math.sin(R),E=-t*Math.cos(R),S=T*d}else if(x<=n+r){let T=(x-n)/r;v=-h+T*e,b=t,E=0,S=d+T*f}else{let T=(x-n-r)/n,R=T*Math.PI/2;v=h+t*Math.sin(R),b=t*Math.cos(R),E=t*Math.sin(R),S=d+f+T*d}let _=Math.max(0,Math.min(1,S/u)),M=0;x===0?M=.5/s:x===m&&(M=-.5/s);for(let T=0;T<=s;T++){let R=T/s,L=R*Math.PI*2,D=Math.sin(L),O=Math.cos(L);g.x=-b*O,g.y=v,g.z=b*D,a.push(g.x,g.y,g.z),p.set(-b*O,E,b*D),p.normalize(),l.push(p.x,p.y,p.z),c.push(R+M,_)}if(x>0){let T=(x-1)*y;for(let R=0;R<s;R++){let L=T+R,D=T+R+1,O=x*y+R,C=x*y+R+1;o.push(L,D,O),o.push(D,C,O)}}}this.setIndex(o),this.setAttribute("position",new ee(a,3)),this.setAttribute("normal",new ee(l,3)),this.setAttribute("uv",new ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},ai=class i extends ze{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new F,h=new mt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){let u=n+d/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ee(o,3)),this.setAttribute("normal",new ee(a,3)),this.setAttribute("uv",new ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},mn=class i extends ze{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],u=[],m=0,y=[],p=n/2,g=0;x(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new ee(d,3)),this.setAttribute("normal",new ee(f,3)),this.setAttribute("uv",new ee(u,2));function x(){let v=new F,b=new F,E=0,_=(e-t)/n;for(let M=0;M<=r;M++){let T=[],R=M/r,L=R*(e-t)+t;for(let D=0;D<=s;D++){let O=D/s,C=O*l+a,H=Math.sin(C),V=Math.cos(C);b.x=L*H,b.y=-R*n+p,b.z=L*V,d.push(b.x,b.y,b.z),v.set(H,_,V).normalize(),f.push(v.x,v.y,v.z),u.push(O,1-R),T.push(m++)}y.push(T)}for(let M=0;M<s;M++)for(let T=0;T<r;T++){let R=y[T][M],L=y[T+1][M],D=y[T+1][M+1],O=y[T][M+1];(t>0||T!==0)&&(h.push(R,L,O),E+=3),(e>0||T!==r-1)&&(h.push(L,D,O),E+=3)}c.addGroup(g,E,0),g+=E}function S(v){let b=m,E=new mt,_=new F,M=0,T=v===!0?t:e,R=v===!0?1:-1;for(let D=1;D<=s;D++)d.push(0,p*R,0),f.push(0,R,0),u.push(.5,.5),m++;let L=m;for(let D=0;D<=s;D++){let C=D/s*l+a,H=Math.cos(C),V=Math.sin(C);_.x=T*V,_.y=p*R,_.z=T*H,d.push(_.x,_.y,_.z),f.push(0,R,0),E.x=H*.5+.5,E.y=V*.5*R+.5,u.push(E.x,E.y),m++}for(let D=0;D<s;D++){let O=b+D,C=L+D;v===!0?h.push(C,C+1,O):h.push(C+1,C,O),M+=3}c.addGroup(g,M,v===!0?1:2),g+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Wr=class i extends mn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ta=class i extends ze{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(r.slice(),3)),this.setAttribute("uv",new ee(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let S=new F,v=new F,b=new F;for(let E=0;E<e.length;E+=3)u(e[E+0],S),u(e[E+1],v),u(e[E+2],b),l(S,v,b,x)}function l(x,S,v,b){let E=b+1,_=[];for(let M=0;M<=E;M++){_[M]=[];let T=x.clone().lerp(v,M/E),R=S.clone().lerp(v,M/E),L=E-M;for(let D=0;D<=L;D++)D===0&&M===E?_[M][D]=T:_[M][D]=T.clone().lerp(R,D/L)}for(let M=0;M<E;M++)for(let T=0;T<2*(E-M)-1;T++){let R=Math.floor(T/2);T%2===0?(f(_[M][R+1]),f(_[M+1][R]),f(_[M][R])):(f(_[M][R+1]),f(_[M+1][R+1]),f(_[M+1][R]))}}function c(x){let S=new F;for(let v=0;v<r.length;v+=3)S.x=r[v+0],S.y=r[v+1],S.z=r[v+2],S.normalize().multiplyScalar(x),r[v+0]=S.x,r[v+1]=S.y,r[v+2]=S.z}function h(){let x=new F;for(let S=0;S<r.length;S+=3){x.x=r[S+0],x.y=r[S+1],x.z=r[S+2];let v=p(x)/2/Math.PI+.5,b=g(x)/Math.PI+.5;o.push(v,1-b)}m(),d()}function d(){for(let x=0;x<o.length;x+=6){let S=o[x+0],v=o[x+2],b=o[x+4],E=Math.max(S,v,b),_=Math.min(S,v,b);E>.9&&_<.1&&(S<.2&&(o[x+0]+=1),v<.2&&(o[x+2]+=1),b<.2&&(o[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function u(x,S){let v=x*3;S.x=t[v+0],S.y=t[v+1],S.z=t[v+2]}function m(){let x=new F,S=new F,v=new F,b=new F,E=new mt,_=new mt,M=new mt;for(let T=0,R=0;T<r.length;T+=9,R+=6){x.set(r[T+0],r[T+1],r[T+2]),S.set(r[T+3],r[T+4],r[T+5]),v.set(r[T+6],r[T+7],r[T+8]),E.set(o[R+0],o[R+1]),_.set(o[R+2],o[R+3]),M.set(o[R+4],o[R+5]),b.copy(x).add(S).add(v).divideScalar(3);let L=p(b);y(E,R+0,x,L),y(_,R+2,S,L),y(M,R+4,v,L)}}function y(x,S,v,b){b<0&&x.x===1&&(o[S]=x.x-1),v.x===0&&v.z===0&&(o[S]=b/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,u=(o-h)/f;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new mt:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new F,s=[],r=[],o=[],a=new F,l=new Ee;for(let u=0;u<=t;u++){let m=u/t;s[u]=this.getTangentAt(m,new F)}r[0]=new F,o[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(me(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,m))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(me(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],u*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},or=class extends kn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new mt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*d+this.aX,c=f*d+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Aa=class extends or{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function dh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+d)+(l-a)/d;f*=h,u*=h,s(o,a,f,u)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Ru=new F,Cu=new F,Sc=new dh,bc=new dh,Ec=new dh,li=class extends kn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Cu.subVectors(s[0],s[1]).add(s[0]),c=Cu);let d=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ru.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ru),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),u),y=Math.pow(d.distanceToSquared(f),u),p=Math.pow(f.distanceToSquared(h),u);y<1e-4&&(y=1),m<1e-4&&(m=y),p<1e-4&&(p=y),Sc.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,m,y,p),bc.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,m,y,p),Ec.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,m,y,p)}else this.curveType==="catmullrom"&&(Sc.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),bc.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),Ec.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(Sc.calc(l),bc.calc(l),Ec.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Pu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function am(i,t){let e=1-i;return e*e*t}function lm(i,t){return 2*(1-i)*i*t}function cm(i,t){return i*i*t}function Pr(i,t,e,n){return am(i,t)+lm(i,e)+cm(i,n)}function hm(i,t){let e=1-i;return e*e*e*t}function um(i,t){let e=1-i;return 3*e*e*i*t}function dm(i,t){return 3*(1-i)*i*i*t}function fm(i,t){return i*i*i*t}function Ir(i,t,e,n,s){return hm(i,t)+um(i,e)+dm(i,n)+fm(i,s)}var qr=class extends kn{constructor(t=new mt,e=new mt,n=new mt,s=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new mt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ir(t,s.x,r.x,o.x,a.x),Ir(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ra=class extends kn{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ir(t,s.x,r.x,o.x,a.x),Ir(t,s.y,r.y,o.y,a.y),Ir(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xr=class extends kn{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ca=class extends kn{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yr=class extends kn{constructor(t=new mt,e=new mt,n=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new mt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Pr(t,s.x,r.x,o.x),Pr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vs=class extends kn{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Pr(t,s.x,r.x,o.x),Pr(t,s.y,r.y,o.y),Pr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zr=class extends kn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Pu(a,l.x,c.x,h.x,d.x),Pu(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new mt().fromArray(s))}return this}},Pa=Object.freeze({__proto__:null,ArcCurve:Aa,CatmullRomCurve3:li,CubicBezierCurve:qr,CubicBezierCurve3:Ra,EllipseCurve:or,LineCurve:Xr,LineCurve3:Ca,QuadraticBezierCurve:Yr,QuadraticBezierCurve3:vs,SplineCurve:Zr}),Ia=class extends kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Pa[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Pa[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ci=class extends Ia{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Xr(this.currentPoint.clone(),new mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Yr(this.currentPoint.clone(),new mt(t,e),new mt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new qr(this.currentPoint.clone(),new mt(t,e),new mt(n,s),new mt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Zr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new or(t,e,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},tn=class extends ci{constructor(t){super(t),this.uuid=As(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ci().fromJSON(s))}return this}};function pm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Cd(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=vm(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,d=l;for(let f=e;f<s;f+=e){let u=i[f],m=i[f+1];u<a&&(a=u),m<l&&(l=m),u>h&&(h=u),m>d&&(d=m)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return $r(r,o,e,a,l,c,0),o}function Cd(i,t,e,n,s){let r;if(s===Pm(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Iu(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Iu(o/n|0,i[o],i[o+1],r);return r&&ar(r,r.next)&&(Kr(r),r=r.next),r}function ys(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ar(e,e.next)||Xe(e.prev,e,e.next)===0)){if(Kr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function $r(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Em(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?gm(i,n,s,r):mm(i)){t.push(l.i,i.i,c.i),Kr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=xm(ys(i),t),$r(i,t,e,n,s,r,2)):o===2&&_m(i,t,e,n,s,r):$r(ys(i),t,e,n,s,r,1);break}}}function mm(i){let t=i.prev,e=i,n=i.next;if(Xe(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),d=Math.min(a,l,c),f=Math.max(s,r,o),u=Math.max(a,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=d&&m.y<=u&&Ar(s,a,r,l,o,c,m.x,m.y)&&Xe(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function gm(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Xe(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,f=o.y,u=Math.min(a,l,c),m=Math.min(h,d,f),y=Math.max(a,l,c),p=Math.max(h,d,f),g=Pc(u,m,t,e,n),x=Pc(y,p,t,e,n),S=i.prevZ,v=i.nextZ;for(;S&&S.z>=g&&v&&v.z<=x;){if(S.x>=u&&S.x<=y&&S.y>=m&&S.y<=p&&S!==s&&S!==o&&Ar(a,h,l,d,c,f,S.x,S.y)&&Xe(S.prev,S,S.next)>=0||(S=S.prevZ,v.x>=u&&v.x<=y&&v.y>=m&&v.y<=p&&v!==s&&v!==o&&Ar(a,h,l,d,c,f,v.x,v.y)&&Xe(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;S&&S.z>=g;){if(S.x>=u&&S.x<=y&&S.y>=m&&S.y<=p&&S!==s&&S!==o&&Ar(a,h,l,d,c,f,S.x,S.y)&&Xe(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;v&&v.z<=x;){if(v.x>=u&&v.x<=y&&v.y>=m&&v.y<=p&&v!==s&&v!==o&&Ar(a,h,l,d,c,f,v.x,v.y)&&Xe(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function xm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!ar(n,s)&&Id(n,e,e.next,s)&&Jr(n,s)&&Jr(s,n)&&(t.push(n.i,e.i,s.i),Kr(e),Kr(e.next),e=i=s),e=e.next}while(e!==i);return ys(e)}function _m(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Am(o,a)){let l=Ld(o,a);o=ys(o,o.next),l=ys(l,l.next),$r(o,t,e,n,s,r,0),$r(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function vm(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Cd(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Tm(c))}s.sort(ym);for(let r=0;r<s.length;r++)e=Mm(s[r],e);return e}function ym(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Mm(i,t){let e=Sm(i,t);if(!e)return t;let n=Ld(e,i);return ys(n,n.next),ys(e,e.next)}function Sm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(ar(i,e))return e;do{if(ar(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Pd(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);Jr(e,i)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&bm(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function bm(i,t){return Xe(i.prev,i,t.prev)<0&&Xe(t.next,i,i.next)<0}function Em(i,t,e,n){let s=i;do s.z===0&&(s.z=Pc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,wm(s)}function wm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Pc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Tm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Pd(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Ar(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Pd(i,t,e,n,s,r,o,a)}function Am(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Rm(i,t)&&(Jr(i,t)&&Jr(t,i)&&Cm(i,t)&&(Xe(i.prev,i,t.prev)||Xe(i,t.prev,t))||ar(i,t)&&Xe(i.prev,i,i.next)>0&&Xe(t.prev,t,t.next)>0)}function Xe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ar(i,t){return i.x===t.x&&i.y===t.y}function Id(i,t,e,n){let s=oa(Xe(i,t,e)),r=oa(Xe(i,t,n)),o=oa(Xe(e,n,i)),a=oa(Xe(e,n,t));return!!(s!==r&&o!==a||s===0&&ra(i,e,t)||r===0&&ra(i,n,t)||o===0&&ra(e,i,n)||a===0&&ra(e,t,n))}function ra(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function oa(i){return i>0?1:i<0?-1:0}function Rm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Id(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Jr(i,t){return Xe(i.prev,i,i.next)<0?Xe(i,t,i.next)>=0&&Xe(i,i.prev,t)>=0:Xe(i,t,i.prev)<0||Xe(i,i.next,t)<0}function Cm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Ld(i,t){let e=Ic(i.i,i.x,i.y),n=Ic(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Iu(i,t,e,n){let s=Ic(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Kr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ic(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Pm(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Lc=class{static triangulate(t,e,n=2){return pm(t,e,n)}},Bn=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Lu(t),Nu(n,t);let o=t.length;e.forEach(Lu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Nu(n,e[l]);let a=Lc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Lu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Nu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var hn=class i extends ze{constructor(t=new tn([new mt(.5,.5),new mt(-.5,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ee(s,3)),this.setAttribute("uv",new ee(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:u-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:Im,S,v=!1,b,E,_,M;if(g){S=g.getSpacedPoints(h),v=!0,f=!1;let N=g.isCatmullRomCurve3?g.closed:!1;b=g.computeFrenetFrames(h,N),E=new F,_=new F,M=new F}f||(p=0,u=0,m=0,y=0);let T=a.extractPoints(c),R=T.shape,L=T.holes;if(!Bn.isClockWise(R)){R=R.reverse();for(let N=0,X=L.length;N<X;N++){let tt=L[N];Bn.isClockWise(tt)&&(L[N]=tt.reverse())}}function O(N){let tt=10000000000000001e-36,lt=N[0];for(let ht=1;ht<=N.length;ht++){let Tt=ht%N.length,vt=N[Tt],Vt=vt.x-lt.x,Bt=vt.y-lt.y,Ht=Vt*Vt+Bt*Bt,B=Math.max(Math.abs(vt.x),Math.abs(vt.y),Math.abs(lt.x),Math.abs(lt.y)),se=tt*B*B;if(Ht<=se){N.splice(Tt,1),ht--;continue}lt=vt}}O(R),L.forEach(O);let C=L.length,H=R;for(let N=0;N<C;N++){let X=L[N];R=R.concat(X)}function V(N,X,tt){return X||ie("ExtrudeGeometry: vec does not exist"),N.clone().addScaledVector(X,tt)}let U=R.length;function et(N,X,tt){let lt,ht,Tt,vt=N.x-X.x,Vt=N.y-X.y,Bt=tt.x-N.x,Ht=tt.y-N.y,B=vt*vt+Vt*Vt,se=vt*Ht-Vt*Bt;if(Math.abs(se)>Number.EPSILON){let te=Math.sqrt(B),de=Math.sqrt(Bt*Bt+Ht*Ht),wt=X.x-Vt/te,ge=X.y+vt/te,kt=tt.x-Ht/de,$t=tt.y+Bt/de,P=((kt-wt)*Ht-($t-ge)*Bt)/(vt*Ht-Vt*Bt);lt=wt+vt*P-N.x,ht=ge+Vt*P-N.y;let w=lt*lt+ht*ht;if(w<=2)return new mt(lt,ht);Tt=Math.sqrt(w/2)}else{let te=!1;vt>Number.EPSILON?Bt>Number.EPSILON&&(te=!0):vt<-Number.EPSILON?Bt<-Number.EPSILON&&(te=!0):Math.sign(Vt)===Math.sign(Ht)&&(te=!0),te?(lt=-Vt,ht=vt,Tt=Math.sqrt(B)):(lt=vt,ht=Vt,Tt=Math.sqrt(B/2))}return new mt(lt/Tt,ht/Tt)}let Y=[];for(let N=0,X=H.length,tt=X-1,lt=N+1;N<X;N++,tt++,lt++)tt===X&&(tt=0),lt===X&&(lt=0),Y[N]=et(H[N],H[tt],H[lt]);let $=[],Z,pt=Y.concat();for(let N=0,X=C;N<X;N++){let tt=L[N];Z=[];for(let lt=0,ht=tt.length,Tt=ht-1,vt=lt+1;lt<ht;lt++,Tt++,vt++)Tt===ht&&(Tt=0),vt===ht&&(vt=0),Z[lt]=et(tt[lt],tt[Tt],tt[vt]);$.push(Z),pt=pt.concat(Z)}let Et;if(p===0)Et=Bn.triangulateShape(H,L);else{let N=[],X=[];for(let tt=0;tt<p;tt++){let lt=tt/p,ht=u*Math.cos(lt*Math.PI/2),Tt=m*Math.sin(lt*Math.PI/2)+y;for(let vt=0,Vt=H.length;vt<Vt;vt++){let Bt=V(H[vt],Y[vt],Tt);Rt(Bt.x,Bt.y,-ht),lt===0&&N.push(Bt)}for(let vt=0,Vt=C;vt<Vt;vt++){let Bt=L[vt];Z=$[vt];let Ht=[];for(let B=0,se=Bt.length;B<se;B++){let te=V(Bt[B],Z[B],Tt);Rt(te.x,te.y,-ht),lt===0&&Ht.push(te)}lt===0&&X.push(Ht)}}Et=Bn.triangulateShape(N,X)}let st=Et.length,Mt=m+y;for(let N=0;N<U;N++){let X=f?V(R[N],pt[N],Mt):R[N];v?(_.copy(b.normals[0]).multiplyScalar(X.x),E.copy(b.binormals[0]).multiplyScalar(X.y),M.copy(S[0]).add(_).add(E),Rt(M.x,M.y,M.z)):Rt(X.x,X.y,0)}for(let N=1;N<=h;N++)for(let X=0;X<U;X++){let tt=f?V(R[X],pt[X],Mt):R[X];v?(_.copy(b.normals[N]).multiplyScalar(tt.x),E.copy(b.binormals[N]).multiplyScalar(tt.y),M.copy(S[N]).add(_).add(E),Rt(M.x,M.y,M.z)):Rt(tt.x,tt.y,d/h*N)}for(let N=p-1;N>=0;N--){let X=N/p,tt=u*Math.cos(X*Math.PI/2),lt=m*Math.sin(X*Math.PI/2)+y;for(let ht=0,Tt=H.length;ht<Tt;ht++){let vt=V(H[ht],Y[ht],lt);Rt(vt.x,vt.y,d+tt)}for(let ht=0,Tt=L.length;ht<Tt;ht++){let vt=L[ht];Z=$[ht];for(let Vt=0,Bt=vt.length;Vt<Bt;Vt++){let Ht=V(vt[Vt],Z[Vt],lt);v?Rt(Ht.x,Ht.y+S[h-1].y,S[h-1].x+tt):Rt(Ht.x,Ht.y,d+tt)}}}bt(),Ct();function bt(){let N=s.length/3;if(f){let X=0,tt=U*X;for(let lt=0;lt<st;lt++){let ht=Et[lt];ne(ht[2]+tt,ht[1]+tt,ht[0]+tt)}X=h+p*2,tt=U*X;for(let lt=0;lt<st;lt++){let ht=Et[lt];ne(ht[0]+tt,ht[1]+tt,ht[2]+tt)}}else{for(let X=0;X<st;X++){let tt=Et[X];ne(tt[2],tt[1],tt[0])}for(let X=0;X<st;X++){let tt=Et[X];ne(tt[0]+U*h,tt[1]+U*h,tt[2]+U*h)}}n.addGroup(N,s.length/3-N,0)}function Ct(){let N=s.length/3,X=0;yt(H,X),X+=H.length;for(let tt=0,lt=L.length;tt<lt;tt++){let ht=L[tt];yt(ht,X),X+=ht.length}n.addGroup(N,s.length/3-N,1)}function yt(N,X){let tt=N.length;for(;--tt>=0;){let lt=tt,ht=tt-1;ht<0&&(ht=N.length-1);for(let Tt=0,vt=h+p*2;Tt<vt;Tt++){let Vt=U*Tt,Bt=U*(Tt+1),Ht=X+lt+Vt,B=X+ht+Vt,se=X+ht+Bt,te=X+lt+Bt;xt(Ht,B,se,te)}}}function Rt(N,X,tt){l.push(N),l.push(X),l.push(tt)}function ne(N,X,tt){At(N),At(X),At(tt);let lt=s.length/3,ht=x.generateTopUV(n,s,lt-3,lt-2,lt-1);Dt(ht[0]),Dt(ht[1]),Dt(ht[2])}function xt(N,X,tt,lt){At(N),At(X),At(lt),At(X),At(tt),At(lt);let ht=s.length/3,Tt=x.generateSideWallUV(n,s,ht-6,ht-3,ht-2,ht-1);Dt(Tt[0]),Dt(Tt[1]),Dt(Tt[3]),Dt(Tt[1]),Dt(Tt[2]),Dt(Tt[3])}function At(N){s.push(l[N*3+0]),s.push(l[N*3+1]),s.push(l[N*3+2])}function Dt(N){r.push(N.x),r.push(N.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Lm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Pa[s.type]().fromJSON(s)),new i(n,t.options)}},Im={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new mt(r,o),new mt(a,l),new mt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],f=t[s*3],u=t[s*3+1],m=t[s*3+2],y=t[r*3],p=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new mt(o,1-l),new mt(c,1-d),new mt(f,1-m),new mt(y,1-g)]:[new mt(a,1-l),new mt(h,1-d),new mt(u,1-m),new mt(p,1-g)]}};function Lm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Qr=class i extends Ta{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ei=class i extends ze{constructor(t=[new mt(0,-.5),new mt(.5,0),new mt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=me(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,d=new F,f=new mt,u=new F,m=new F,y=new F,p=0,g=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:p=t[x+1].x-t[x].x,g=t[x+1].y-t[x].y,u.x=g*1,u.y=-p,u.z=g*0,y.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:p=t[x+1].x-t[x].x,g=t[x+1].y-t[x].y,u.x=g*1,u.y=-p,u.z=g*0,m.copy(u),u.x+=y.x,u.y+=y.y,u.z+=y.z,u.normalize(),l.push(u.x,u.y,u.z),y.copy(m)}for(let x=0;x<=e;x++){let S=n+x*h*s,v=Math.sin(S),b=Math.cos(S);for(let E=0;E<=t.length-1;E++){d.x=t[E].x*v,d.y=t[E].y,d.z=t[E].x*b,o.push(d.x,d.y,d.z),f.x=x/e,f.y=E/(t.length-1),a.push(f.x,f.y);let _=l[3*E+0]*v,M=l[3*E+1],T=l[3*E+0]*b;c.push(_,M,T)}}for(let x=0;x<e;x++)for(let S=0;S<t.length-1;S++){let v=S+x*t.length,b=v,E=v+t.length,_=v+t.length+1,M=v+1;r.push(b,E,M),r.push(_,M,E)}this.setIndex(r),this.setAttribute("position",new ee(o,3)),this.setAttribute("uv",new ee(a,2)),this.setAttribute("normal",new ee(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var we=class i extends ze{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,f=e/l,u=[],m=[],y=[],p=[];for(let g=0;g<h;g++){let x=g*f-o;for(let S=0;S<c;S++){let v=S*d-r;m.push(v,-x,0),y.push(0,0,1),p.push(S/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<a;x++){let S=x+c*g,v=x+c*(g+1),b=x+1+c*(g+1),E=x+1+c*g;u.push(S,v,E),u.push(v,b,E)}this.setIndex(u),this.setAttribute("position",new ee(m,3)),this.setAttribute("normal",new ee(y,3)),this.setAttribute("uv",new ee(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var jr=class i extends ze{constructor(t=new tn([new mt(0,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new ee(s,3)),this.setAttribute("normal",new ee(r,3)),this.setAttribute("uv",new ee(o,2));function c(h){let d=s.length/3,f=h.extractPoints(e),u=f.shape,m=f.holes;Bn.isClockWise(u)===!1&&(u=u.reverse());for(let p=0,g=m.length;p<g;p++){let x=m[p];Bn.isClockWise(x)===!0&&(m[p]=x.reverse())}let y=Bn.triangulateShape(u,m);for(let p=0,g=m.length;p<g;p++){let x=m[p];u=u.concat(x)}for(let p=0,g=u.length;p<g;p++){let x=u[p];s.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let p=0,g=y.length;p<g;p++){let x=y[p],S=x[0]+d,v=x[1]+d,b=x[2]+d;n.push(S,v,b),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Nm(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Nm(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Ye=class i extends ze{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new F,f=new F,u=[],m=[],y=[],p=[];for(let g=0;g<=n;g++){let x=[],S=g/n,v=o+S*a,b=t*Math.cos(v),E=Math.sqrt(t*t-b*b),_=0;g===0&&o===0?_=.5/e:g===n&&l===Math.PI&&(_=-.5/e);for(let M=0;M<=e;M++){let T=M/e,R=s+T*r;d.x=-E*Math.cos(R),d.y=b,d.z=E*Math.sin(R),m.push(d.x,d.y,d.z),f.copy(d).normalize(),y.push(f.x,f.y,f.z),p.push(T+_,1-S),x.push(c++)}h.push(x)}for(let g=0;g<n;g++)for(let x=0;x<e;x++){let S=h[g][x+1],v=h[g][x],b=h[g+1][x],E=h[g+1][x+1];(g!==0||o>0)&&u.push(S,v,E),(g!==n-1||l<Math.PI)&&u.push(v,b,E)}this.setIndex(u),this.setAttribute("position",new ee(m,3)),this.setAttribute("normal",new ee(y,3)),this.setAttribute("uv",new ee(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var En=class i extends ze{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],f=new F,u=new F,m=new F;for(let y=0;y<=n;y++){let p=o+y/n*a;for(let g=0;g<=s;g++){let x=g/s*r;u.x=(t+e*Math.cos(p))*Math.cos(x),u.y=(t+e*Math.cos(p))*Math.sin(x),u.z=e*Math.sin(p),c.push(u.x,u.y,u.z),f.x=t*Math.cos(x),f.y=t*Math.sin(x),m.subVectors(u,f).normalize(),h.push(m.x,m.y,m.z),d.push(g/s),d.push(y/n)}}for(let y=1;y<=n;y++)for(let p=1;p<=s;p++){let g=(s+1)*y+p-1,x=(s+1)*(y-1)+p-1,S=(s+1)*(y-1)+p,v=(s+1)*y+p;l.push(g,x,v),l.push(x,S,v)}this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var hi=class i extends ze{constructor(t=new vs(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new F,l=new F,c=new mt,h=new F,d=[],f=[],u=[],m=[];y(),this.setIndex(m),this.setAttribute("position",new ee(d,3)),this.setAttribute("normal",new ee(f,3)),this.setAttribute("uv",new ee(u,2));function y(){for(let S=0;S<e;S++)p(S);p(r===!1?e:0),x(),g()}function p(S){h=t.getPointAt(S/e,h);let v=o.normals[S],b=o.binormals[S];for(let E=0;E<=s;E++){let _=E/s*Math.PI*2,M=Math.sin(_),T=-Math.cos(_);l.x=T*v.x+M*b.x,l.y=T*v.y+M*b.y,l.z=T*v.z+M*b.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function g(){for(let S=1;S<=e;S++)for(let v=1;v<=s;v++){let b=(s+1)*(S-1)+(v-1),E=(s+1)*S+(v-1),_=(s+1)*S+v,M=(s+1)*(S-1)+v;m.push(b,E,M),m.push(E,_,M)}}function x(){for(let S=0;S<=e;S++)for(let v=0;v<=s;v++)c.x=S/e,c.y=v/s,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Pa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var to=class extends bi{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ot(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function Rs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Du(s))s.isRenderTargetTexture?(jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Du(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Tn(i){let t={};for(let e=0;e<i.length;e++){let n=Rs(i[e]);for(let s in n)t[s]=n[s]}return t}function Du(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Dm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function fh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}var Nd={clone:Rs,merge:Tn},Um=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wn=class extends bi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Um,this.fragmentShader=Fm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Rs(t.uniforms),this.uniformsGroups=Dm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ot().setHex(s.value);break;case"v2":this.uniforms[n].value=new mt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ie().fromArray(s.value);break;case"m3":this.uniforms[n].value=new oe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ee().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},La=class extends wn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ve=class extends bi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_o,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},en=class extends Ve{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new mt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return me(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ot(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ot(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ot(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return gs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){gs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var eo=class extends bi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_o,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=Za,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Na=class extends bi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Da=class extends bi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function qs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function aa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var es=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ua=class extends es{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ac,endingEnd:Ac}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Rc:r=t,a=2*e-n;break;case Cc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Rc:o=t,l=2*n-e;break;case Cc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,m=(n-e)/(s-e),y=m*m,p=y*m,g=-f*p+2*f*y-f*m,x=(1+f)*p+(-1.5-2*f)*y+(-.5+f)*m+1,S=(-1-u)*p+(1.5+u)*y+.5*m,v=u*p-u*y;for(let b=0;b!==a;++b)r[b]=g*o[h+b]+x*o[c+b]+S*o[l+b]+v*o[d+b];return r}},Fa=class extends es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),d=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*d+o[l+f]*h;return r}},Oa=class extends es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ba=class extends es{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(n-e)/(s-e),y=1-m;for(let p=0;p!==a;++p)r[p]=o[c+p]*y+o[l+p]*m;return r}let f=a*2,u=t-1;for(let m=0;m!==a;++m){let y=o[c+m],p=o[l+m],g=u*f+m*2,x=d[g],S=d[g+1],v=t*f+m*2,b=h[v],E=h[v+1],_=Bm(n,e,x,b,s);r[m]=Dd(_,y,S,E,p)}return r}};function Dd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Om(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Bm(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Dd(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Om(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Gn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=qs(e,this.TimeBufferType),this.values=qs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:qs(t.times,Array),values:qs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),aa(t.settings)&&(n.settings={inTangents:qs(t.settings.inTangents,Array),outTangents:qs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Oa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ua(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ba(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Lr:e=this.InterpolantFactoryMethodDiscrete;break;case ya:e=this.InterpolantFactoryMethodLinear;break;case ha:e=this.InterpolantFactoryMethodSmooth;break;case Tc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Lr;case this.InterpolantFactoryMethodLinear:return ya;case this.InterpolantFactoryMethodSmooth:return ha;case this.InterpolantFactoryMethodBezier:return Tc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;aa(this.settings)&&(Uu(this.settings.inTangents,t),Uu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;aa(this.settings)&&(Fu(this.settings.inTangents,t),Fu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ie("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ie("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ie("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ie("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Tp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ie("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ha,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,f=d-n,u=d+n;for(let m=0;m!==n;++m){let y=e[d+m];if(y!==e[f+m]||y!==e[u+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,f=o*n;for(let u=0;u!==n;++u)e[f+u]=e[d+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,aa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Uu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Fu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Gn.prototype.ValueTypeName="";Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=ya;var ns=class extends Gn{constructor(t,e,n){super(t,e,n)}};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=Lr;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var za=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}};za.prototype.ValueTypeName="color";var Ha=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}};Ha.prototype.ValueTypeName="number";var ka=class extends es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ln.slerpFlat(r,0,o,c-a,o,c,l);return r}},no=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ka(this.times,this.values,this.getValueSize(),t)}};no.prototype.ValueTypeName="quaternion";no.prototype.InterpolantFactoryMethodSmooth=void 0;var is=class extends Gn{constructor(t,e,n){super(t,e,n)}};is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=Lr;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var Ga=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}};Ga.prototype.ValueTypeName="vector";var Js={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Ou(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Ou(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Ou(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Va=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let u=c[d],m=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ud=new Va,Gi=class{constructor(t){this.manager=t!==void 0?t:Ud,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Gi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Oi={},Nc=class extends Error{constructor(t,e){super(t),this.response=e}},io=class extends Gi{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Js.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(Oi[t]!==void 0){Oi[t].push({onLoad:e,onProgress:n,onError:s});return}Oi[t]=[],Oi[t].push({onLoad:e,onProgress:n,onError:s});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&jt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Oi[t],d=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),u=f?parseInt(f):0,m=u!==0,y=0,p=new ReadableStream({start(g){x();function x(){d.read().then(({done:S,value:v})=>{if(S)g.close();else{y+=v.byteLength;let b=new ProgressEvent("progress",{lengthComputable:m,loaded:y,total:u});for(let E=0,_=h.length;E<_;E++){let M=h[E];M.onProgress&&M.onProgress(b)}g.enqueue(v),x()}},S=>{g.error(S)})}}});return new Response(p)}else throw new Nc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let d=/charset="?([^;"\s]*)"?/i.exec(a),f=d&&d[1]?d[1].toLowerCase():void 0,u=new TextDecoder(f);return c.arrayBuffer().then(m=>u.decode(m))}}}).then(c=>{Js.add(`file:${t}`,c);let h=Oi[t];delete Oi[t];for(let d=0,f=h.length;d<f;d++){let u=h[d];u.onLoad&&u.onLoad(c)}}).catch(c=>{let h=Oi[t];if(h===void 0)throw this.manager.itemError(t),c;delete Oi[t];for(let d=0,f=h.length;d<f;d++){let u=h[d];u.onError&&u.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Xs=new WeakMap,Wa=class extends Gi{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Js.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let d=Xs.get(o);d===void 0&&(d=[],Xs.set(o,d)),d.push({onLoad:e,onError:s})}return o}let a=js("img");function l(){h(),e&&e(this);let d=Xs.get(this)||[];for(let f=0;f<d.length;f++){let u=d[f];u.onLoad&&u.onLoad(this)}Xs.delete(this),r.manager.itemEnd(t)}function c(d){h(),s&&s(d),Js.remove(`image:${t}`);let f=Xs.get(this)||[];for(let u=0;u<f.length;u++){let m=f[u];m.onError&&m.onError(d)}Xs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Js.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var Ms=class extends Gi{constructor(t){super(t)}load(t,e,n,s){let r=new Sn,o=new Wa(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},so=class extends bn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ro=class extends so{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},wc=new Ee,Bu=new F,zu=new F,qa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.mapType=Nn,this.map=null,this.mapPass=null,this.matrix=new Ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ts,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Bu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Bu),zu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(zu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){wc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(wc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Qs||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(wc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},la=new F,ca=new Ln,vi=new F,oo=class extends bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(la,ca,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(la,ca,vi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(la,ca,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(la,ca,vi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ki=new F,Hu=new mt,ku=new mt,pn=class extends oo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=er*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Rr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return er*2*Math.atan(Math.tan(Rr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z),Ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z)}getViewSize(t,e){return this.getViewBounds(t,Hu,ku),e.subVectors(ku,Hu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Rr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ao=class extends oo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Dc=class extends qa{constructor(){super(new ao(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ss=class extends so{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.target=new bn,this.shadow=new Dc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ys=-90,Zs=1,lr=class extends bn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new pn(Ys,Zs,t,e);s.layers=this.layers,this.add(s);let r=new pn(Ys,Zs,t,e);r.layers=this.layers,this.add(r);let o=new pn(Ys,Zs,t,e);o.layers=this.layers,this.add(o);let a=new pn(Ys,Zs,t,e);a.layers=this.layers,this.add(a);let l=new pn(Ys,Zs,t,e);l.layers=this.layers,this.add(l);let c=new pn(Ys,Zs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Qs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Xa=class extends pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ph="\\[\\]\\.:\\/",zm=new RegExp("["+ph+"]","g"),mh="[^"+ph+"]",Hm="[^"+ph.replace("\\.","")+"]",km=/((?:WC+[\/:])*)/.source.replace("WC",mh),Gm=/(WCOD+)?/.source.replace("WCOD",Hm),Vm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mh),Wm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mh),qm=new RegExp("^"+km+Gm+Vm+Wm+"$"),Xm=["material","materials","bones","map"],Uc=class{constructor(t,e,n){let s=n||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Be=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(zm,"")}static parseTrackName(t){let e=qm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Xm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ie("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ie("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ie("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ie("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ie("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ie("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=Uc;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Tv=new Float32Array(1);var Fc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}},Gu=new mt,Ya=class{constructor(t=new mt(1/0,1/0),e=new mt(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Gu.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Gu).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}};var lo=class{constructor(){this.type="ShapePath",this.color=new Ot,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(t,e){return this.currentPath=new ci,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,s){return this.currentPath.quadraticCurveTo(t,e,n,s),this}bezierCurveTo(t,e,n,s,r,o){return this.currentPath.bezierCurveTo(t,e,n,s,r,o),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(){function t(l,c){let h=!1,d=c.length;for(let f=0,u=d-1;f<d;u=f++){let m=c[f],y=c[u];m.y>l.y!=y.y>l.y&&l.x<(y.x-m.x)*(l.y-m.y)/(y.y-m.y)+m.x&&(h=!h)}return h}function e(l,c){let h=c.getCenter(new mt);if(t(h,l))return h;let d=h.y,f=[],u=l.length;for(let m=0;m<u;m++){let y=l[m],p=l[(m+1)%u];if(y.y>d!=p.y>d){let g=y.x+(d-y.y)*(p.x-y.x)/(p.y-y.y);f.push(g)}}return f.length>1&&(f.sort((m,y)=>m-y),h.x=(f[0]+f[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(jt('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let s=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=Bn.area(c);if(h===0)continue;let d=new Ya;for(let f=0;f<c.length;f++)d.expandByPoint(c[f]);r.push({subPath:l,points:c,boundingBox:d,interiorPoint:e(c,d),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let d=l-1;d>=0;d--){let f=r[d];if(f.boundingBox.containsBox(c.boundingBox)&&t(c.interiorPoint,f.points)){c.container=f.exclude?f.container:f,h=f.winding,c.winding+=h;break}}s(c.winding)===s(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let o=[],a=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new tn;c.curves=l.subPath.curves,o.push(c),a.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=a.get(l.container);if(!c)continue;let h=new ci;h.curves=l.subPath.curves,c.holes.push(h)}return o}};function gh(i,t,e,n){let s=Ym(n);switch(e){case nh:return i*t;case el:return i*t/s.components*s.byteLength;case nl:return i*t/s.components*s.byteLength;case ss:return i*t*2/s.components*s.byteLength;case il:return i*t*2/s.components*s.byteLength;case ih:return i*t*3/s.components*s.byteLength;case fi:return i*t*4/s.components*s.byteLength;case sl:return i*t*4/s.components*s.byteLength;case uo:case fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case po:case mo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ol:case ll:return Math.max(i,16)*Math.max(t,8)/4;case rl:case al:return Math.max(i,8)*Math.max(t,8)/2;case cl:case hl:case dl:case fl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ul:case go:case pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case xl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case _l:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case vl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case yl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Sl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case bl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case El:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case wl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Al:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Rl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Cl:case Pl:case Il:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ll:case Nl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case xo:case Dl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ym(i){switch(i){case Nn:case Qc:return{byteLength:1,components:1};case dr:case jc:case di:return{byteLength:2,components:1};case ja:case tl:return{byteLength:2,components:4};case ui:case Qa:case $n:return{byteLength:4,components:1};case th:case eh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function sf(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function t0(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((u,m)=>u.start-m.start);let f=0;for(let u=1;u<d.length;u++){let m=d[f],y=d[u];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++f,d[f]=y)}d.length=f+1;for(let u=0,m=d.length;u<m;u++){let y=d[u];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var e0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,n0=`#ifdef USE_ALPHAHASH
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
#endif`,i0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,s0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,r0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,o0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,a0=`#ifdef USE_AOMAP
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
#endif`,l0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,c0=`#ifdef USE_BATCHING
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
#endif`,h0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,u0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,d0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,f0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,p0=`#ifdef USE_IRIDESCENCE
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
#endif`,m0=`#ifdef USE_BUMPMAP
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
#endif`,g0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,x0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,y0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,M0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,S0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,b0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,E0=`#define PI 3.141592653589793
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
} // validated`,w0=`vec3 transformedNormal = objectNormal;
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
#endif`,T0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,A0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,R0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,C0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,P0="gl_FragColor = linearToOutputTexel( gl_FragColor );",I0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,L0=`#ifdef USE_ENVMAP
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
#endif`,N0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,D0=`#ifdef USE_ENVMAP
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
#endif`,U0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,F0=`#ifdef USE_ENVMAP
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
#endif`,O0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,B0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,z0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,H0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,k0=`#ifdef USE_GRADIENTMAP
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
}`,G0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,V0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,W0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,q0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,X0=`#ifdef USE_ENVMAP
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
#endif`,Y0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,J0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,K0=`PhysicalMaterial material;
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
#endif`,Q0=`uniform sampler2D dfgLUT;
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
}`,j0=`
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
#endif`,tg=`#if defined( RE_IndirectDiffuse )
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
#endif`,eg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ng=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ig=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,og=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ag=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hg=`#if defined( USE_POINTS_UV )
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
#endif`,ug=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pg=`#if defined( USE_MORPHCOLORS )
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
#endif`,mg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gg=`#ifdef USE_MORPHTARGETS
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
#endif`,xg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_g=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,bg=`#ifdef USE_NORMALMAP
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
#endif`,Eg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ag=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Pg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ig=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ng=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ug=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Og=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zg=`float getShadowMask() {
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
}`,Hg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kg=`#ifdef USE_SKINNING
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
#endif`,Gg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vg=`#ifdef USE_SKINNING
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
#endif`,Wg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zg=`#ifdef USE_TRANSMISSION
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
#endif`,$g=`#ifdef USE_TRANSMISSION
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
#endif`,Jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,t1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,e1=`uniform sampler2D t2D;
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
}`,n1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i1=`uniform float backgroundBlurriness;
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
}`,s1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o1=`#include <common>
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
}`,a1=`#if DEPTH_PACKING == 3200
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
}`,l1=`#define DISTANCE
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
}`,c1=`#define DISTANCE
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
}`,h1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,u1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d1=`uniform float scale;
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
}`,f1=`uniform vec3 diffuse;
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
}`,p1=`#include <common>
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
}`,m1=`uniform vec3 diffuse;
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
}`,g1=`#define LAMBERT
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
}`,x1=`#define LAMBERT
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
}`,_1=`#define MATCAP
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
}`,v1=`#define MATCAP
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
}`,y1=`#define NORMAL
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
}`,M1=`#define NORMAL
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
}`,S1=`#define PHONG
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
}`,b1=`#define PHONG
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
}`,E1=`#define STANDARD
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
}`,w1=`#define STANDARD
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
}`,T1=`#define TOON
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
}`,A1=`#define TOON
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
}`,R1=`uniform float size;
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
}`,C1=`uniform vec3 diffuse;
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
}`,P1=`#include <common>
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
}`,I1=`uniform vec3 color;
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
}`,L1=`uniform float rotation;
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
}`,N1=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:e0,alphahash_pars_fragment:n0,alphamap_fragment:i0,alphamap_pars_fragment:s0,alphatest_fragment:r0,alphatest_pars_fragment:o0,aomap_fragment:a0,aomap_pars_fragment:l0,batching_pars_vertex:c0,batching_vertex:h0,begin_vertex:u0,beginnormal_vertex:d0,bsdfs:f0,iridescence_fragment:p0,bumpmap_pars_fragment:m0,clipping_planes_fragment:g0,clipping_planes_pars_fragment:x0,clipping_planes_pars_vertex:_0,clipping_planes_vertex:v0,color_fragment:y0,color_pars_fragment:M0,color_pars_vertex:S0,color_vertex:b0,common:E0,defaultnormal_vertex:w0,displacementmap_pars_vertex:T0,displacementmap_vertex:A0,emissivemap_fragment:R0,emissivemap_pars_fragment:C0,colorspace_fragment:P0,colorspace_pars_fragment:I0,envmap_fragment:L0,envmap_common_pars_fragment:N0,envmap_pars_fragment:D0,envmap_pars_vertex:U0,envmap_physical_pars_fragment:X0,envmap_vertex:F0,fog_vertex:O0,fog_pars_vertex:B0,fog_fragment:z0,fog_pars_fragment:H0,gradientmap_pars_fragment:k0,lightmap_pars_fragment:G0,lights_lambert_fragment:V0,lights_lambert_pars_fragment:W0,lights_pars_begin:q0,lights_toon_fragment:Y0,lights_toon_pars_fragment:Z0,lights_phong_fragment:$0,lights_phong_pars_fragment:J0,lights_physical_fragment:K0,lights_physical_pars_fragment:Q0,lights_fragment_begin:j0,lights_fragment_maps:tg,lights_fragment_end:eg,lightprobes_pars_fragment:ng,logdepthbuf_fragment:ig,logdepthbuf_pars_fragment:sg,logdepthbuf_pars_vertex:rg,logdepthbuf_vertex:og,map_fragment:ag,map_pars_fragment:lg,map_particle_fragment:cg,map_particle_pars_fragment:hg,metalnessmap_fragment:ug,metalnessmap_pars_fragment:dg,morphinstance_vertex:fg,morphcolor_vertex:pg,morphnormal_vertex:mg,morphtarget_pars_vertex:gg,morphtarget_vertex:xg,normal_fragment_begin:_g,normal_fragment_maps:vg,normal_pars_fragment:yg,normal_pars_vertex:Mg,normal_vertex:Sg,normalmap_pars_fragment:bg,clearcoat_normal_fragment_begin:Eg,clearcoat_normal_fragment_maps:wg,clearcoat_pars_fragment:Tg,iridescence_pars_fragment:Ag,opaque_fragment:Rg,packing:Cg,premultiplied_alpha_fragment:Pg,project_vertex:Ig,dithering_fragment:Lg,dithering_pars_fragment:Ng,roughnessmap_fragment:Dg,roughnessmap_pars_fragment:Ug,shadowmap_pars_fragment:Fg,shadowmap_pars_vertex:Og,shadowmap_vertex:Bg,shadowmask_pars_fragment:zg,skinbase_vertex:Hg,skinning_pars_vertex:kg,skinning_vertex:Gg,skinnormal_vertex:Vg,specularmap_fragment:Wg,specularmap_pars_fragment:qg,tonemapping_fragment:Xg,tonemapping_pars_fragment:Yg,transmission_fragment:Zg,transmission_pars_fragment:$g,uv_pars_fragment:Jg,uv_pars_vertex:Kg,uv_vertex:Qg,worldpos_vertex:jg,background_vert:t1,background_frag:e1,backgroundCube_vert:n1,backgroundCube_frag:i1,cube_vert:s1,cube_frag:r1,depth_vert:o1,depth_frag:a1,distance_vert:l1,distance_frag:c1,equirect_vert:h1,equirect_frag:u1,linedashed_vert:d1,linedashed_frag:f1,meshbasic_vert:p1,meshbasic_frag:m1,meshlambert_vert:g1,meshlambert_frag:x1,meshmatcap_vert:_1,meshmatcap_frag:v1,meshnormal_vert:y1,meshnormal_frag:M1,meshphong_vert:S1,meshphong_frag:b1,meshphysical_vert:E1,meshphysical_frag:w1,meshtoon_vert:T1,meshtoon_frag:A1,points_vert:R1,points_frag:C1,shadow_vert:P1,shadow_frag:I1,sprite_vert:L1,sprite_frag:N1},Ft={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},Ti={basic:{uniforms:Tn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:Tn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new Ot(0)},envMapIntensity:{value:1}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:Tn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:Tn([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:Tn([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new Ot(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:Tn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:Tn([Ft.points,Ft.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:Tn([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:Tn([Ft.common,Ft.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:Tn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:Tn([Ft.sprite,Ft.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distance:{uniforms:Tn([Ft.common,Ft.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distance_vert,fragmentShader:he.distance_frag},shadow:{uniforms:Tn([Ft.lights,Ft.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};Ti.physical={uniforms:Tn([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};var Ul={r:0,b:0,g:0},D1=new Ee,rf=new oe;rf.set(-1,0,0,0,1,0,0,0,1);function U1(i,t,e,n,s,r){let o=new Ot(0),a=s===!0?0:1,l,c,h=null,d=0,f=null;function u(x){let S=x.isScene===!0?x.background:null;if(S&&S.isTexture){let v=x.backgroundBlurriness>0;S=t.get(S,v)}return S}function m(x){let S=!1,v=u(x);v===null?p(o,a):v&&v.isColor&&(p(v,1),S=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(x,S){let v=u(S);v&&v.isCubeTexture?(c===void 0&&(c=new le(new $e(1,1,1),new wn({name:"BackgroundCubeMaterial",uniforms:Rs(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,E,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(D1.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(rf),c.material.toneMapped=ve.getTransfer(v.colorSpace)!==Re,(h!==v||d!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,f=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new le(new we(2,2),new wn({name:"BackgroundMaterial",uniforms:Rs(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ve.getTransfer(v.colorSpace)!==Re,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,f=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,S){x.getRGB(Ul,fh(i)),e.buffers.color.setClear(Ul.r,Ul.g,Ul.b,S,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,S=1){o.set(x),a=S,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,p(o,a)},render:m,addToRenderList:y,dispose:g}}function F1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(L,D,O,C,H){let V=!1,U=d(L,C,O,D);r!==U&&(r=U,c(r.object)),V=u(L,C,O,H),V&&m(L,C,O,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,v(L,D,O,C),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function d(L,D,O,C){let H=C.wireframe===!0,V=n[D.id];V===void 0&&(V={},n[D.id]=V);let U=L.isInstancedMesh===!0?L.id:0,et=V[U];et===void 0&&(et={},V[U]=et);let Y=et[O.id];Y===void 0&&(Y={},et[O.id]=Y);let $=Y[H];return $===void 0&&($=f(l()),Y[H]=$),$}function f(L){let D=[],O=[],C=[];for(let H=0;H<e;H++)D[H]=0,O[H]=0,C[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:O,attributeDivisors:C,object:L,attributes:{},index:null}}function u(L,D,O,C){let H=r.attributes,V=D.attributes,U=0,et=O.getAttributes();for(let Y in et)if(et[Y].location>=0){let Z=H[Y],pt=V[Y];if(pt===void 0&&(Y==="instanceMatrix"&&L.instanceMatrix&&(pt=L.instanceMatrix),Y==="instanceColor"&&L.instanceColor&&(pt=L.instanceColor)),Z===void 0||Z.attribute!==pt||pt&&Z.data!==pt.data)return!0;U++}return r.attributesNum!==U||r.index!==C}function m(L,D,O,C){let H={},V=D.attributes,U=0,et=O.getAttributes();for(let Y in et)if(et[Y].location>=0){let Z=V[Y];Z===void 0&&(Y==="instanceMatrix"&&L.instanceMatrix&&(Z=L.instanceMatrix),Y==="instanceColor"&&L.instanceColor&&(Z=L.instanceColor));let pt={};pt.attribute=Z,Z&&Z.data&&(pt.data=Z.data),H[Y]=pt,U++}r.attributes=H,r.attributesNum=U,r.index=C}function y(){let L=r.newAttributes;for(let D=0,O=L.length;D<O;D++)L[D]=0}function p(L){g(L,0)}function g(L,D){let O=r.newAttributes,C=r.enabledAttributes,H=r.attributeDivisors;O[L]=1,C[L]===0&&(i.enableVertexAttribArray(L),C[L]=1),H[L]!==D&&(i.vertexAttribDivisor(L,D),H[L]=D)}function x(){let L=r.newAttributes,D=r.enabledAttributes;for(let O=0,C=D.length;O<C;O++)D[O]!==L[O]&&(i.disableVertexAttribArray(O),D[O]=0)}function S(L,D,O,C,H,V,U){U===!0?i.vertexAttribIPointer(L,D,O,H,V):i.vertexAttribPointer(L,D,O,C,H,V)}function v(L,D,O,C){y();let H=C.attributes,V=O.getAttributes(),U=D.defaultAttributeValues;for(let et in V){let Y=V[et];if(Y.location>=0){let $=H[et];if($===void 0&&(et==="instanceMatrix"&&L.instanceMatrix&&($=L.instanceMatrix),et==="instanceColor"&&L.instanceColor&&($=L.instanceColor)),$!==void 0){let Z=$.normalized,pt=$.itemSize,Et=t.get($);if(Et===void 0)continue;let st=Et.buffer,Mt=Et.type,bt=Et.bytesPerElement,Ct=Mt===i.INT||Mt===i.UNSIGNED_INT||$.gpuType===Qa;if($.isInterleavedBufferAttribute){let yt=$.data,Rt=yt.isInterleavedBuffer===!0?yt.stride:yt.itemSize,ne=$.offset;if(yt.isInstancedInterleavedBuffer||yt.isInstancedBufferAttribute){for(let xt=0;xt<Y.locationSize;xt++)g(Y.location+xt,yt.meshPerAttribute);L.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let xt=0;xt<Y.locationSize;xt++)p(Y.location+xt);i.bindBuffer(i.ARRAY_BUFFER,st);for(let xt=0;xt<Y.locationSize;xt++)S(Y.location+xt,pt/Y.locationSize,Mt,Z,Rt*bt,(ne+pt/Y.locationSize*xt)*bt,Ct)}else{if($.isInstancedBufferAttribute){for(let yt=0;yt<Y.locationSize;yt++)g(Y.location+yt,$.meshPerAttribute);L.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let yt=0;yt<Y.locationSize;yt++)p(Y.location+yt);i.bindBuffer(i.ARRAY_BUFFER,st);for(let yt=0;yt<Y.locationSize;yt++)S(Y.location+yt,pt/Y.locationSize,Mt,Z,pt*bt,pt/Y.locationSize*yt*bt,Ct)}}else if(U!==void 0){let Z=U[et];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(Y.location,Z);break;case 3:i.vertexAttrib3fv(Y.location,Z);break;case 4:i.vertexAttrib4fv(Y.location,Z);break;default:i.vertexAttrib1fv(Y.location,Z)}}}}x()}function b(){T();for(let L in n){let D=n[L];for(let O in D){let C=D[O];for(let H in C){let V=C[H];for(let U in V)h(V[U].object),delete V[U];delete C[H]}}delete n[L]}}function E(L){if(n[L.id]===void 0)return;let D=n[L.id];for(let O in D){let C=D[O];for(let H in C){let V=C[H];for(let U in V)h(V[U].object),delete V[U];delete C[H]}}delete n[L.id]}function _(L){for(let D in n){let O=n[D];for(let C in O){let H=O[C];if(H[L.id]===void 0)continue;let V=H[L.id];for(let U in V)h(V[U].object),delete V[U];delete H[L.id]}}}function M(L){for(let D in n){let O=n[D],C=L.isInstancedMesh===!0?L.id:0,H=O[C];if(H!==void 0){for(let V in H){let U=H[V];for(let et in U)h(U[et].object),delete U[et];delete H[V]}delete O[C],Object.keys(O).length===0&&delete n[D]}}}function T(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:R,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:p,disableUnusedAttributes:x}}function O1(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function B1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==fi&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let M=_===di&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Nn&&_!==$n&&!M&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(jt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:v,maxSamples:b,samples:E}}function z1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new oi,a=new oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||n!==0||s;return s=f,n=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){let m=d.clippingPlanes,y=d.clipIntersection,p=d.clipShadows,g=i.get(d);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let x=r?0:n,S=x*4,v=g.clippingState||null;l.value=v,v=h(m,f,S,u);for(let b=0;b!==S;++b)v[b]=e[b];g.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,u,m){let y=d!==null?d.length:0,p=null;if(y!==0){if(p=l.value,m!==!0||p===null){let g=u+y*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<g)&&(p=new Float32Array(g));for(let S=0,v=u;S!==y;++S,v+=4)o.copy(d[S]).applyMatrix4(x,a),o.normal.toArray(p,v),p[v+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,p}}var So=class extends Hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new kr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $e(5,5,5),r=new wn({name:"CubemapFromEquirect",uniforms:Rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ze,blending:bs});r.uniforms.tEquirect.value=e;let o=new le(s,r),a=e.minFilter;return e.minFilter===Vi&&(e.minFilter=Pn),new lr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Fd=256,H1=3,k1=20,of=256,af=16,G1=3,V1=new F,W1=new Ot,pr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new lr(1,10,null),this._boxMesh=new le(new $e(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=V1}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,m=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(W1));let p=new lr(n,s,h);return p.position.copy(a),p.update(l,t),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=m,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Fd,hh(t))}_fromTexture(t,e){t.mapping===ws||t.mapping===ur?this._setSize(t.image.length===0?Fd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Od(t,!1,!1),n=Math.log2(t)-H1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Od(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ws||t.mapping===ur?(this._cubemapMaterial===null&&(this._cubemapMaterial=zd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Bd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=q1(),this._integrationMaterial=X1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/af);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-G1)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(of*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Y1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Od(i,t,e){return new So(i,{minFilter:Vi,generateMipmaps:t,type:di,colorSpace:Nr,depthBuffer:e})}function bo(i,t,e){return new wn({name:i,uniforms:t,vertexShader:he.cube_vert,fragmentShader:e,side:Ze,blending:bs,depthTest:!1,depthWrite:!1})}function q1(){return bo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${of}u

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
	`)}function X1(){return bo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:af}},`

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
	`)}function Y1(){return bo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${k1}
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
	`)}function Bd(){return bo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function zd(){return bo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Z1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,u=!1){return f==null?null:u?o(f):r(f)}function r(f){if(f&&f.isTexture){let u=f.mapping;if(u===$a||u===Ja)if(t.has(f)){let m=t.get(f).texture;return a(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let y=new So(m.height);return y.fromEquirectangularTexture(i,f),t.set(f,y),f.addEventListener("dispose",c),a(y.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,m=u===$a||u===Ja,y=u===ws||u===ur;if(m||y){let p=e.get(f),g=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new pr(i)),p=m?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let x=f.image;return m&&x&&x.height>0||y&&x&&l(x)?(n===null&&(n=new pr(i)),p=m?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function a(f,u){return u===$a?f.mapping=ws:u===Ja&&(f.mapping=ur),f}function l(f){let u=0,m=6;for(let y=0;y<m;y++)f[y]!==void 0&&u++;return u===m}function c(f){let u=f.target;u.removeEventListener("dispose",c);let m=t.get(u);m!==void 0&&(t.delete(u),m.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let m=e.get(u);m!==void 0&&(e.delete(u),m.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function $1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&gs("WebGLRenderer: "+n+" extension not supported."),s}}}function J1(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let y=r.get(m);y&&(t.remove(y),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function h(m){let y=m.attributes;for(let p in y)t.update(y[p],i.ARRAY_BUFFER)}function d(m){let y=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let x=y!==null?y.array.length:p.array.length/3-1,S=p.count>=65535?zr:Br,v=new S(Math.ceil(x/3)*6,1),b=v.array;if(y!==null){let _=y.array;g=y.version;for(let M=0,T=0;M<x;M+=3){let R=_[M+0],L=_[M+1],D=_[M+2];b[T++]=R,b[T++]=L,b[T++]=L,b[T++]=D,b[T++]=D,b[T++]=R}}else{g=p.version;for(let _=0,M=0;_<x;_+=3){let T=_+0,R=_+1,L=_+2;b[M++]=T,b[M++]=R,b[M++]=R,b[M++]=L,b[M++]=L,b[M++]=T}}v.version=g;let E=r.get(m);E&&t.remove(E),r.set(m,v)}function f(m){let y=r.get(m);if(y){let p=m.index;p!==null&&y.version<p.version&&d(m)}else d(m);return r.get(m)}function u(){for(let m in s){let y=s[m].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:f,dispose:u}}function K1(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,u){u!==0&&(i.drawElementsInstanced(n,f,r,d*o,u),e.update(f,n,u))}function h(d,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,u);let y=0;for(let p=0;p<u;p++)y+=f[p];e.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Q1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:ie("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function j1(i,t,e){let n=new WeakMap,s=new Ie;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==d){let T=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();let u=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],S=0;u===!0&&(S=1),m===!0&&(S=2),y===!0&&(S=3);let v=a.attributes.position.count*S,b=1;v>t.maxTextureSize&&(b=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let E=new Float32Array(v*b*4*d),_=new Ur(E,v,b,d);_.type=$n,_.needsUpdate=!0;let M=S*4;for(let R=0;R<d;R++){let L=p[R],D=g[R],O=x[R],C=v*b*4*R;for(let H=0;H<L.count;H++){let V=H*M;u===!0&&(s.fromBufferAttribute(L,H),E[C+V+0]=s.x,E[C+V+1]=s.y,E[C+V+2]=s.z,E[C+V+3]=0),m===!0&&(s.fromBufferAttribute(D,H),E[C+V+4]=s.x,E[C+V+5]=s.y,E[C+V+6]=s.z,E[C+V+7]=0),y===!0&&(s.fromBufferAttribute(O,H),E[C+V+8]=s.x,E[C+V+9]=s.y,E[C+V+10]=s.z,E[C+V+11]=O.itemSize===4?s.w:1)}}f={count:d,texture:_,size:new mt(v,b)},n.set(a,f),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let u=0;for(let y=0;y<c.length;y++)u+=c[y];let m=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function tx(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,f=t.get(c,d);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var ex={[Wc]:"LINEAR_TONE_MAPPING",[qc]:"REINHARD_TONE_MAPPING",[Xc]:"CINEON_TONE_MAPPING",[Yc]:"ACES_FILMIC_TONE_MAPPING",[$c]:"AGX_TONE_MAPPING",[Jc]:"NEUTRAL_TONE_MAPPING",[Zc]:"CUSTOM_TONE_MAPPING"};function nx(i,t,e,n,s,r){let o=new Hn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new ze;h.setAttribute("position",new ee([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ee([0,2,0,0,2,0],2));let d=new La({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new le(h,d),u=new ao(-1,1,1,-1,0,1),m=null,y=null,p=!1,g,x=null,S=[],v=!1;this.setSize=function(b,E){o.setSize(b,E),a!==null&&a.setSize(b,E),l!==null&&l.setSize(b,E);for(let _=0;_<S.length;_++){let M=S[_];M.setSize&&M.setSize(b,E)}},this.setEffects=function(b){S=b,v=S.length>0&&S[0].isRenderPass===!0;let E=o.width,_=o.height;S.length>0&&a===null&&(a=new Hn(E,_,{type:di,depthBuffer:!1,stencilBuffer:!1}),l=new Hn(E,_,{type:di,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&S.some(T=>T.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&c===null&&(c=new ki(E,_),r===!0&&(c.format=Wi,c.type=Ts)),o.dispose(),o.depthTexture=M?c:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let T=0;T<S.length;T++){let R=S[T];R.setSize&&R.setSize(E,_),M&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(b,E){if(p||b.toneMapping===Zn&&S.length===0)return!1;if(x=E,E!==null){let _=E.width,M=E.height;(o.width!==_||o.height!==M)&&this.setSize(_,M)}return v===!1&&b.setRenderTarget(o),g=b.toneMapping,b.toneMapping=Zn,!0},this.hasRenderPass=function(){return v},this.end=function(b,E){b.toneMapping=g,p=!0;let _=o,M=a;for(let T=0;T<S.length;T++){let R=S[T];R.enabled!==!1&&(R.render(b,M,_,E),R.needsSwap!==!1&&(_=M,M=M===a?l:a))}if(m!==b.outputColorSpace||y!==b.toneMapping){m=b.outputColorSpace,y=b.toneMapping,d.defines={},ve.getTransfer(m)===Re&&(d.defines.SRGB_TRANSFER="");let T=ex[y];T&&(d.defines[T]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,b.setRenderTarget(x),b.render(f,u),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var lf=new Sn,cf=new ki(1,1),hf=new Gr(1),uf=new Ur,df=new ba,ff=new kr,Hd=[],kd=[],Gd=new Float32Array(16),Vd=new Float32Array(9),Wd=new Float32Array(4);function mr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Hd[s];if(r===void 0&&(r=new Float32Array(s),Hd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function rn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function on(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Bl(i,t){let e=kd[t];e===void 0&&(e=new Int32Array(t),kd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ix(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function sx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2fv(this.addr,t),on(e,t)}}function rx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(rn(e,t))return;i.uniform3fv(this.addr,t),on(e,t)}}function ox(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4fv(this.addr,t),on(e,t)}}function ax(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),on(e,t)}else{if(rn(e,n))return;Wd.set(n),i.uniformMatrix2fv(this.addr,!1,Wd),on(e,n)}}function lx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),on(e,t)}else{if(rn(e,n))return;Vd.set(n),i.uniformMatrix3fv(this.addr,!1,Vd),on(e,n)}}function cx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),on(e,t)}else{if(rn(e,n))return;Gd.set(n),i.uniformMatrix4fv(this.addr,!1,Gd),on(e,n)}}function hx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function ux(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2iv(this.addr,t),on(e,t)}}function dx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;i.uniform3iv(this.addr,t),on(e,t)}}function fx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4iv(this.addr,t),on(e,t)}}function px(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function mx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2uiv(this.addr,t),on(e,t)}}function gx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;i.uniform3uiv(this.addr,t),on(e,t)}}function xx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4uiv(this.addr,t),on(e,t)}}function zl(i){return i.version===0&&(i.compareFunction=oh,i.needsUpdate=!0),i}function _x(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=zl(cf):r=lf,e.setTexture2D(t||r,s)}function vx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||df,s)}function yx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=zl(hf):r=ff,e.setTextureCube(t||r,s)}function Mx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||uf,s)}function Sx(i){switch(i){case 5126:return ix;case 35664:return sx;case 35665:return rx;case 35666:return ox;case 35674:return ax;case 35675:return lx;case 35676:return cx;case 5124:case 35670:return hx;case 35667:case 35671:return ux;case 35668:case 35672:return dx;case 35669:case 35673:return fx;case 5125:return px;case 36294:return mx;case 36295:return gx;case 36296:return xx;case 35678:case 36198:case 36298:case 36306:case 35682:return _x;case 35679:case 36299:case 36307:return vx;case 35680:case 36300:case 36308:case 36293:return yx;case 36289:case 36303:case 36311:case 36292:return Mx}}function bx(i,t){i.uniform1fv(this.addr,t)}function Ex(i,t){let e=mr(t,this.size,2);i.uniform2fv(this.addr,e)}function wx(i,t){let e=mr(t,this.size,3);i.uniform3fv(this.addr,e)}function Tx(i,t){let e=mr(t,this.size,4);i.uniform4fv(this.addr,e)}function Ax(i,t){let e=mr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Rx(i,t){let e=mr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Cx(i,t){let e=mr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Px(i,t){i.uniform1iv(this.addr,t)}function Ix(i,t){i.uniform2iv(this.addr,t)}function Lx(i,t){i.uniform3iv(this.addr,t)}function Nx(i,t){i.uniform4iv(this.addr,t)}function Dx(i,t){i.uniform1uiv(this.addr,t)}function Ux(i,t){i.uniform2uiv(this.addr,t)}function Fx(i,t){i.uniform3uiv(this.addr,t)}function Ox(i,t){i.uniform4uiv(this.addr,t)}function Bx(i,t,e){let n=this.cache,s=t.length,r=Bl(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=zl(cf):o=lf;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function zx(i,t,e){let n=this.cache,s=t.length,r=Bl(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||df,r[o])}function Hx(i,t,e){let n=this.cache,s=t.length,r=Bl(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=zl(hf):o=ff;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function kx(i,t,e){let n=this.cache,s=t.length,r=Bl(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||uf,r[o])}function Gx(i){switch(i){case 5126:return bx;case 35664:return Ex;case 35665:return wx;case 35666:return Tx;case 35674:return Ax;case 35675:return Rx;case 35676:return Cx;case 5124:case 35670:return Px;case 35667:case 35671:return Ix;case 35668:case 35672:return Lx;case 35669:case 35673:return Nx;case 5125:return Dx;case 36294:return Ux;case 36295:return Fx;case 36296:return Ox;case 35678:case 36198:case 36298:case 36306:case 35682:return Bx;case 35679:case 36299:case 36307:return zx;case 35680:case 36300:case 36308:case 36293:return Hx;case 36289:case 36303:case 36311:case 36292:return kx}}var vh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Sx(e.type)}},yh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Gx(e.type)}},Mh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},xh=/(\w+)(\])?(\[|\.)?/g;function qd(i,t){i.seq.push(t),i.map[t.id]=t}function Vx(i,t,e){let n=i.name,s=n.length;for(xh.lastIndex=0;;){let r=xh.exec(n),o=xh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){qd(e,c===void 0?new vh(a,i,t):new yh(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Mh(a),qd(e,d)),e=d}}}var fr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Vx(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Xd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Wx=37297,qx=0;function Xx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Yd=new oe;function Yx(i){ve._getMatrix(Yd,ve.workingColorSpace,i);let t=`mat3( ${Yd.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(i)){case Dr:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return jt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Zd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Xx(i.getShaderSource(t),a)}else return r}function Zx(i,t){let e=Yx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var $x={[Wc]:"Linear",[qc]:"Reinhard",[Xc]:"Cineon",[Yc]:"ACESFilmic",[$c]:"AgX",[Jc]:"Neutral",[Zc]:"Custom"};function Jx(i,t){let e=$x[t];return e===void 0?(jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Fl=new F;function Kx(){ve.getLuminanceCoefficients(Fl);let i=Fl.x.toFixed(4),t=Fl.y.toFixed(4),e=Fl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mo).join(`
`)}function jx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function t_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Mo(i){return i!==""}function $d(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Jd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var e_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sh(i){return i.replace(e_,n_)}function n_(i,t){let e=he[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Sh(e)}var i_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kd(i){return i.replace(i_,s_)}function s_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qd(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var r_={[co]:"SHADOWMAP_TYPE_PCF",[cr]:"SHADOWMAP_TYPE_VSM"};function o_(i){return r_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var a_={[ur]:"ENVMAP_MODE_REFRACTION"};function l_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":a_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var c_={[Za]:"ENVMAP_BLENDING_MULTIPLY",[hd]:"ENVMAP_BLENDING_MIX",[ud]:"ENVMAP_BLENDING_ADD"};function h_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":c_[i.combine]||"ENVMAP_BLENDING_NONE"}function u_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=o_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=l_(e),d=h_(e),f=Qx(e),u=jx(r),m=s.createProgram(),y,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Mo).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Mo).join(`
`),p.length>0&&(p+=`
`)):(y=[Qd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mo).join(`
`),p=[Qd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zn?"#define TONE_MAPPING":"",e.toneMapping!==Zn?he.tonemapping_pars_fragment:"",e.toneMapping!==Zn?Jx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,Zx("linearToOutputTexel",e.outputColorSpace),Kx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Mo).join(`
`)),o=Sh(o),o=$d(o,e),o=Jd(o,e),a=Sh(a),a=$d(a,e),a=Jd(a,e),o=Kd(o),a=Kd(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",e.glslVersion===ah?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ah?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=g+y+o,S=g+p+a,v=Xd(s,s.VERTEX_SHADER,x),b=Xd(s,s.FRAGMENT_SHADER,S);s.attachShader(m,v),s.attachShader(m,b),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function E(R){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(m)||"",D=s.getShaderInfoLog(v)||"",O=s.getShaderInfoLog(b)||"",C=L.trim(),H=D.trim(),V=O.trim(),U=!0,et=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,v,b);else{let Y=Zd(s,v,"vertex"),$=Zd(s,b,"fragment");ie("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+C+`
`+Y+`
`+$)}else C!==""?jt("WebGLProgram: Program Info Log:",C):(H===""||V==="")&&(et=!1);et&&(R.diagnostics={runnable:U,programLog:C,vertexShader:{log:H,prefix:y},fragmentShader:{log:V,prefix:p}})}s.deleteShader(v),s.deleteShader(b),_=new fr(s,m),M=t_(s,m)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(m,Wx)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=qx++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=v,this.fragmentShader=b,this}var d_=0,bh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Eh(t),e.set(t,n)),n}},Eh=class{constructor(t){this.id=d_++,this.code=t,this.usedTimes=0}};function f_(i){return i===ss||i===go||i===xo}function p_(i,t,e,n,s,r){let o=new Fr,a=new bh,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,M,T,R,L,D){let O=R.fog,C=L.geometry,H=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,U=t.get(_.envMap||H,V),et=f[_.type],Y=n.precision;_.precision!==null&&(Y=n.getMaxPrecision(_.precision),Y!==_.precision&&jt("WebGLProgram.getParameters:",_.precision,"not supported, using",Y,"instead."));let $=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,Z=$!==void 0?$.length:0,pt=0;C.morphAttributes.position!==void 0&&(pt=1),C.morphAttributes.normal!==void 0&&(pt=2),C.morphAttributes.color!==void 0&&(pt=3);let Et,st,Mt,bt;if(et){let Nt=Ti[et];Et=Nt.vertexShader,st=Nt.fragmentShader}else{Et=_.vertexShader,st=_.fragmentShader;let Nt=a.getVertexShaderStage(_),ye=a.getFragmentShaderStage(_);a.update(_,Nt,ye),Mt=Nt.id,bt=ye.id}let Ct=i.getRenderTarget(),yt=i.state.buffers.depth.getReversed(),Rt=L.isInstancedMesh===!0,ne=L.isBatchedMesh===!0,xt=!!_.map,At=!!_.matcap,Dt=!!U,N=Dt&&U.isPMREMTexture===!0,X=!!_.aoMap,tt=!!_.lightMap,lt=!!_.bumpMap&&_.wireframe===!1,ht=!!_.normalMap,Tt=!!_.displacementMap,vt=!!_.emissiveMap,Vt=!!_.metalnessMap,Bt=!!_.roughnessMap,Ht=_.anisotropy>0,B=_.clearcoat>0,se=_.diffuseRoughness>0,te=_.dispersion>0,de=_.retroreflectivity>0,wt=_.iridescence>0,ge=_.sheen>0,kt=_.transmission>0,$t=Ht&&!!_.anisotropyMap,P=B&&!!_.clearcoatMap,w=B&&!!_.clearcoatNormalMap,W=B&&!!_.clearcoatRoughnessMap,ft=se&&!!_.diffuseRoughnessMap,ut=wt&&!!_.iridescenceMap,z=wt&&!!_.iridescenceThicknessMap,K=ge&&!!_.sheenColorMap,G=ge&&!!_.sheenRoughnessMap,q=!!_.specularMap,at=!!_.specularColorMap,I=!!_.specularIntensityMap,it=kt&&!!_.transmissionMap,j=kt&&!!_.thicknessMap,rt=!!_.gradientMap,ct=!!_.alphaMap,dt=_.alphaTest>0,It=!!_.alphaHash,qt=!!_.extensions,gt=Zn;_.toneMapped&&(Ct===null||Ct.isXRRenderTarget===!0)&&(gt=i.toneMapping);let Ut=N?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Qt={shaderID:et,shaderType:_.type,shaderName:_.name,vertexShader:Et,fragmentShader:st,defines:_.defines,customVertexShaderID:Mt,customFragmentShaderID:bt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:Y,batching:ne,batchingColor:ne&&L._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&L.instanceColor!==null,instancingMorph:Rt&&L.morphTexture!==null,outputColorSpace:Ct===null?i.outputColorSpace:Ct.isXRRenderTarget===!0?Ct.texture.colorSpace:ve.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:xt,matcap:At,envMap:Dt,envMapMode:Dt&&U.mapping,envMapPMREM:N,envMapMaxLod:N?Ut.length-1:null,envMapSize:N?Ut[0].width:null,aoMap:X,lightMap:tt,bumpMap:lt,normalMap:ht,displacementMap:Tt,emissiveMap:vt,normalMapObjectSpace:ht&&_.normalMapType===pd,normalMapTangentSpace:ht&&_.normalMapType===_o,packedNormalMap:ht&&_.normalMapType===_o&&f_(_.normalMap.format),metalnessMap:Vt,roughnessMap:Bt,anisotropy:Ht,anisotropyMap:$t,clearcoat:B,clearcoatMap:P,clearcoatNormalMap:w,clearcoatRoughnessMap:W,diffuseRoughness:se,diffuseRoughnessMap:ft,dispersion:te,retroreflection:de,iridescence:wt,iridescenceMap:ut,iridescenceThicknessMap:z,sheen:ge,sheenColorMap:K,sheenRoughnessMap:G,specularMap:q,specularColorMap:at,specularIntensityMap:I,transmission:kt,transmissionMap:it,thicknessMap:j,gradientMap:rt,opaque:_.transparent===!1&&_.blending===hr&&_.alphaToCoverage===!1,alphaMap:ct,alphaTest:dt,alphaHash:It,combine:_.combine,mapUv:xt&&u(_.map.channel),aoMapUv:X&&u(_.aoMap.channel),lightMapUv:tt&&u(_.lightMap.channel),bumpMapUv:lt&&u(_.bumpMap.channel),normalMapUv:ht&&u(_.normalMap.channel),displacementMapUv:Tt&&u(_.displacementMap.channel),emissiveMapUv:vt&&u(_.emissiveMap.channel),metalnessMapUv:Vt&&u(_.metalnessMap.channel),roughnessMapUv:Bt&&u(_.roughnessMap.channel),anisotropyMapUv:$t&&u(_.anisotropyMap.channel),clearcoatMapUv:P&&u(_.clearcoatMap.channel),clearcoatNormalMapUv:w&&u(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&u(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ft&&u(_.diffuseRoughnessMap.channel),iridescenceMapUv:ut&&u(_.iridescenceMap.channel),iridescenceThicknessMapUv:z&&u(_.iridescenceThicknessMap.channel),sheenColorMapUv:K&&u(_.sheenColorMap.channel),sheenRoughnessMapUv:G&&u(_.sheenRoughnessMap.channel),specularMapUv:q&&u(_.specularMap.channel),specularColorMapUv:at&&u(_.specularColorMap.channel),specularIntensityMapUv:I&&u(_.specularIntensityMap.channel),transmissionMapUv:it&&u(_.transmissionMap.channel),thicknessMapUv:j&&u(_.thicknessMap.channel),alphaMapUv:ct&&u(_.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(ht||Ht),vertexNormals:!!C.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!C.attributes.uv&&(xt||ct),fog:!!O,useFog:_.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||C.attributes.normal===void 0&&ht===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:yt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:pt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:D.filter(Nt=>Nt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:gt,decodeVideoTexture:xt&&_.map.isVideoTexture===!0&&ve.getTransfer(_.map.colorSpace)===Re,decodeVideoTextureEmissive:vt&&_.emissiveMap.isVideoTexture===!0&&ve.getTransfer(_.emissiveMap.colorSpace)===Re,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ce,flipSided:_.side===Ze,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:qt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&_.extensions.multiDraw===!0||ne)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Qt.vertexUv1s=l.has(1),Qt.vertexUv2s=l.has(2),Qt.vertexUv3s=l.has(3),l.clear(),Qt}function y(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let T in _.defines)M.push(T),M.push(_.defines[T]);return _.isRawShaderMaterial===!1&&(p(M,_),g(M,_),M.push(i.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function p(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function g(_,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function x(_){let M=f[_.type],T;if(M){let R=Ti[M];T=Nd.clone(R.uniforms)}else T=_.uniforms;return T}function S(_,M){let T=h.get(M);return T!==void 0?++T.usedTimes:(T=new u_(i,M,_,s),c.push(T),h.set(M,T)),T}function v(_){if(--_.usedTimes===0){let M=c.indexOf(_);c[M]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function b(_){a.remove(_)}function E(){a.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:x,acquireProgram:S,releaseProgram:v,releaseShaderCache:b,programs:c,dispose:E}}function m_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function g_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function jd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function tf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function a(f,u,m,y,p,g){let x=i[t];return x===void 0?(x={id:f.id,object:f,geometry:u,material:m,materialVariant:o(f),groupOrder:y,renderOrder:f.renderOrder,z:p,group:g},i[t]=x):(x.id=f.id,x.object=f,x.geometry=u,x.material=m,x.materialVariant=o(f),x.groupOrder=y,x.renderOrder=f.renderOrder,x.z=p,x.group=g),t++,x}function l(f,u,m,y,p,g,x){x.reversedDepth===!0&&(p=-p);let S=a(f,u,m,y,p,g);m.transmission>0?n.push(S):m.transparent===!0?s.push(S):e.push(S)}function c(f,u,m,y,p,g){let x=a(f,u,m,y,p,g);m.transmission>0?n.unshift(x):m.transparent===!0?s.unshift(x):e.unshift(x)}function h(f,u){e.length>1&&e.sort(f||g_),n.length>1&&n.sort(u||jd),s.length>1&&s.sort(u||jd)}function d(){for(let f=t,u=i.length;f<u;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function x_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new tf,i.set(n,[o])):s>=r.length?(o=new tf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function __(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new Ot};break;case"SpotLight":e={position:new F,direction:new F,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function v_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var y_=0;function M_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function S_(i){let t=new __,e=v_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let s=new F,r=new Ee,o=new Ee;function a(c){let h=0,d=0,f=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let u=0,m=0,y=0,p=0,g=0,x=0,S=0,v=0,b=0,E=0,_=0,M=0,T=0,R=0;c.sort(M_);for(let D=0,O=c.length;D<O;D++){let C=c[D],H=C.color,V=C.intensity,U=C.distance,et=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===ss?et=C.shadow.map.texture:et=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=H.r*V,d+=H.g*V,f+=H.b*V;else if(C.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(C.sh.coefficients[Y],V);R++}else if(C.isSunLight){let Y=t.get(C);if(Y.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let $=C.shadow,Z=e.get(C);Z.shadowIntensity=$.intensity,Z.shadowBias=$.bias,Z.shadowNormalBias=$.normalBias,Z.shadowRadius=$.radius,Z.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[m]=Z,n.sunShadowMap[m]=et;let pt=$.getViewportCount();for(let Et=0;Et<pt;Et++)n.sunShadowMatrix[y+Et]=$.getMatrix(Et),n.sunShadowCascade[y+Et]=$._cascadeData[Et];y+=pt,m++}n.sun[u]=Y,u++}else if(C.isDirectionalLight){let Y=t.get(C);if(Y.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let $=C.shadow,Z=e.get(C);Z.shadowIntensity=$.intensity,Z.shadowBias=$.bias,Z.shadowNormalBias=$.normalBias,Z.shadowRadius=$.radius,Z.shadowMapSize=$.mapSize,n.directionalShadow[p]=Z,n.directionalShadowMap[p]=et,n.directionalShadowMatrix[p]=C.shadow.matrix,b++}n.directional[p]=Y,p++}else if(C.isSpotLight){let Y=t.get(C);Y.position.setFromMatrixPosition(C.matrixWorld),Y.color.copy(H).multiplyScalar(V),Y.distance=U,Y.coneCos=Math.cos(C.angle),Y.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),Y.decay=C.decay,n.spot[x]=Y;let $=C.shadow;if(C.map&&(n.spotLightMap[M]=C.map,M++,$.updateMatrices(C),C.castShadow&&T++),n.spotLightMatrix[x]=$.matrix,C.castShadow){let Z=e.get(C);Z.shadowIntensity=$.intensity,Z.shadowBias=$.bias,Z.shadowNormalBias=$.normalBias,Z.shadowRadius=$.radius,Z.shadowMapSize=$.mapSize,n.spotShadow[x]=Z,n.spotShadowMap[x]=et,_++}x++}else if(C.isRectAreaLight){let Y=t.get(C);Y.color.copy(H).multiplyScalar(V),Y.halfWidth.set(C.width*.5,0,0),Y.halfHeight.set(0,C.height*.5,0),n.rectArea[S]=Y,S++}else if(C.isPointLight){let Y=t.get(C);if(Y.color.copy(C.color).multiplyScalar(C.intensity),Y.distance=C.distance,Y.decay=C.decay,C.castShadow){let $=C.shadow,Z=e.get(C);Z.shadowIntensity=$.intensity,Z.shadowBias=$.bias,Z.shadowNormalBias=$.normalBias,Z.shadowRadius=$.radius,Z.shadowMapSize=$.mapSize,Z.shadowCameraNear=$.camera.near,Z.shadowCameraFar=$.camera.far,n.pointShadow[g]=Z,n.pointShadowMap[g]=et,n.pointShadowMatrix[g]=C.shadow.matrix,E++}n.point[g]=Y,g++}else if(C.isHemisphereLight){let Y=t.get(C);Y.skyColor.copy(C.color).multiplyScalar(V),Y.groundColor.copy(C.groundColor).multiplyScalar(V),n.hemi[v]=Y,v++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ft.LTC_FLOAT_1,n.rectAreaLTC2=Ft.LTC_FLOAT_2):(n.rectAreaLTC1=Ft.LTC_HALF_1,n.rectAreaLTC2=Ft.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let L=n.hash;(L.sunLength!==u||L.directionalLength!==p||L.pointLength!==g||L.spotLength!==x||L.rectAreaLength!==S||L.hemiLength!==v||L.numSunShadows!==m||L.numDirectionalShadows!==b||L.numPointShadows!==E||L.numSpotShadows!==_||L.numSpotMaps!==M||L.numLightProbes!==R)&&(n.sun.length=u,n.directional.length=p,n.spot.length=x,n.rectArea.length=S,n.point.length=g,n.hemi.length=v,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+M-T,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=R,L.sunLength=u,L.directionalLength=p,L.pointLength=g,L.spotLength=x,L.rectAreaLength=S,L.hemiLength=v,L.numSunShadows=m,L.numDirectionalShadows=b,L.numPointShadows=E,L.numSpotShadows=_,L.numSpotMaps=M,L.numLightProbes=R,n.version=y_++)}function l(c,h){let d=0,f=0,u=0,m=0,y=0,p=0,g=h.matrixWorldInverse;for(let x=0,S=c.length;x<S;x++){let v=c[x];if(v.isSunLight){let b=n.sun[d];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(g),d++}else if(v.isDirectionalLight){let b=n.directional[f];b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),f++}else if(v.isSpotLight){let b=n.spot[m];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),m++}else if(v.isRectAreaLight){let b=n.rectArea[y];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),y++}else if(v.isPointLight){let b=n.point[u];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),u++}else if(v.isHemisphereLight){let b=n.hemi[p];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:n}}function ef(i){let t=new S_(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){n.push(d)}function l(){t.setup(e),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function b_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new ef(i),t.set(s,[a])):r>=o.length?(a=new ef(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var E_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,w_=`uniform sampler2D shadow_pass;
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
}`,T_=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],A_=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],nf=new Ee,yo=new F,_h=new F;function R_(i,t,e){let n=new ts,s=new mt,r=new mt,o=new Ie,a=new Na,l=new Da,c={},h=e.maxTextureSize,d={[Vn]:Ze,[Ze]:Vn,[Ce]:Ce},f=new wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:E_,fragmentShader:w_}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let m=new ze;m.setAttribute("position",new zn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new le(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=co;let g=this.type;this.render=function(E,_,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===qu&&(jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=co);let T=i.getRenderTarget(),R=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),D=i.state;D.setBlending(bs),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let O=g!==this.type;O&&_.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(H=>H.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,H=E.length;C<H;C++){let V=E[C],U=V.shadow;if(U===void 0){jt("WebGLShadowMap:",V,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let et=U.getFrameExtents();s.multiply(et),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/et.x),s.x=r.x*et.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/et.y),s.y=r.y*et.y,U.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=Y,U.map===null||O===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===cr){if(V.isPointLight){jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Hn(s.x,s.y,{format:ss,type:di,minFilter:Pn,magFilter:Pn,generateMipmaps:!1}),U.map.texture.name=V.name+".shadowMap",U.map.depthTexture=new ki(s.x,s.y,$n),U.map.depthTexture.name=V.name+".shadowMapDepth",U.map.depthTexture.format=zi,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=cn,U.map.depthTexture.magFilter=cn}else V.isPointLight?(U.map=new So(s.x),U.map.depthTexture=new Gr(s.x,ui)):(U.map=new Hn(s.x,s.y),U.map.depthTexture=new ki(s.x,s.y,ui)),U.map.depthTexture.name=V.name+".shadowMap",U.map.depthTexture.format=zi,this.type===co?(U.map.depthTexture.compareFunction=Y?rh:sh,U.map.depthTexture.minFilter=Pn,U.map.depthTexture.magFilter=Pn):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=cn,U.map.depthTexture.magFilter=cn);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let $=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();V.isPointLight!==!0&&U.updateMatrices(V,M);let Z=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:M.layers;for(let pt=0;pt<$;pt++){let Et=U.getCamera(pt);if(V.isPointLight){let st=U.camera,Mt=U.matrix,bt=V.distance||st.far;bt!==st.far&&(st.far=bt,st.updateProjectionMatrix()),yo.setFromMatrixPosition(V.matrixWorld),st.position.copy(yo),_h.copy(st.position),_h.add(T_[pt]),st.up.copy(A_[pt]),st.lookAt(_h),st.updateMatrixWorld(),Mt.makeTranslation(-yo.x,-yo.y,-yo.z),nf.multiplyMatrices(st.projectionMatrix,st.matrixWorldInverse),U._frustum.setFromProjectionMatrix(nf,st.coordinateSystem,st.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,pt),i.clear();else{pt===0&&(i.setRenderTarget(U.map),i.clear());let st=U.getViewport(pt);o.set(r.x*st.x,r.y*st.y,r.x*st.z,r.y*st.w),D.viewport(o)}n=U.getFrustum(pt),v(_,M,Et,V,Z,this.type)}U.isPointLightShadow!==!0&&this.type===cr&&x(U,M),U.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(T,R,L)};function x(E,_){let M=t.update(y);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,u.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),E.mapPass===null?E.mapPass=new Hn(s.x,s.y,{format:ss,type:di}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(_,null,M,f,y,null),u.uniforms.shadow_pass.value=E.mapPass.texture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(_,null,M,u,y,null)}function S(E,_,M,T){let R=null,L=M.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)R=L;else if(R=M.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let D=R.uuid,O=_.uuid,C=c[D];C===void 0&&(C={},c[D]=C);let H=C[O];H===void 0&&(H=R.clone(),C[O]=H,_.addEventListener("dispose",b)),R=H}if(R.visible=_.visible,R.wireframe=_.wireframe,T===cr?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:d[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let D=i.properties.get(R);D.light=M}return R}function v(E,_,M,T,R,L){if(E.visible===!1)return;if(E.layers.test(R)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&L===cr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,E.matrixWorld);let C=t.update(E),H=E.material;if(Array.isArray(H)){let V=C.groups;for(let U=0,et=V.length;U<et;U++){let Y=V[U],$=H[Y.materialIndex];if($&&$.visible){let Z=S(E,$,T,L);E.onBeforeShadow(i,E,_,M,C,Z,Y),i.renderBufferDirect(M,null,C,Z,E,Y),E.onAfterShadow(i,E,_,M,C,Z,Y)}}}else if(H.visible){let V=S(E,H,T,L);E.onBeforeShadow(i,E,_,M,C,V,null),i.renderBufferDirect(M,null,C,V,E,null),E.onAfterShadow(i,E,_,M,C,V,null)}}let O=E.children;for(let C=0,H=O.length;C<H;C++)v(O[C],_,M,T,R,L)}function b(E){E.target.removeEventListener("dispose",b);for(let M in c){let T=c[M],R=E.target.uuid;R in T&&(T[R].dispose(),delete T[R])}}}function C_(i,t){function e(){let I=!1,it=new Ie,j=null,rt=new Ie(0,0,0,0);return{setMask:function(ct){j!==ct&&!I&&(i.colorMask(ct,ct,ct,ct),j=ct)},setLocked:function(ct){I=ct},setClear:function(ct,dt,It,qt,gt){gt===!0&&(ct*=qt,dt*=qt,It*=qt),it.set(ct,dt,It,qt),rt.equals(it)===!1&&(i.clearColor(ct,dt,It,qt),rt.copy(it))},reset:function(){I=!1,j=null,rt.set(-1,0,0,0)}}}function n(){let I=!1,it=!1,j=null,rt=null,ct=null;return{setReversed:function(dt){if(it!==dt){let It=t.get("EXT_clip_control");dt?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT),it=dt;let qt=ct;ct=null,this.setClear(qt)}},getReversed:function(){return it},setTest:function(dt){dt?yt(i.DEPTH_TEST):Rt(i.DEPTH_TEST)},setMask:function(dt){j!==dt&&!I&&(i.depthMask(dt),j=dt)},setFunc:function(dt){if(it&&(dt=wd[dt]),rt!==dt){switch(dt){case da:i.depthFunc(i.NEVER);break;case fa:i.depthFunc(i.ALWAYS);break;case pa:i.depthFunc(i.LESS);break;case Ks:i.depthFunc(i.LEQUAL);break;case ma:i.depthFunc(i.EQUAL);break;case ga:i.depthFunc(i.GEQUAL);break;case xa:i.depthFunc(i.GREATER);break;case _a:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}rt=dt}},setLocked:function(dt){I=dt},setClear:function(dt){ct!==dt&&(ct=dt,it&&(dt=1-dt),i.clearDepth(dt))},reset:function(){I=!1,j=null,rt=null,ct=null,it=!1}}}function s(){let I=!1,it=null,j=null,rt=null,ct=null,dt=null,It=null,qt=null,gt=null;return{setTest:function(Ut){I||(Ut?yt(i.STENCIL_TEST):Rt(i.STENCIL_TEST))},setMask:function(Ut){it!==Ut&&!I&&(i.stencilMask(Ut),it=Ut)},setFunc:function(Ut,Qt,Nt){(j!==Ut||rt!==Qt||ct!==Nt)&&(i.stencilFunc(Ut,Qt,Nt),j=Ut,rt=Qt,ct=Nt)},setOp:function(Ut,Qt,Nt){(dt!==Ut||It!==Qt||qt!==Nt)&&(i.stencilOp(Ut,Qt,Nt),dt=Ut,It=Qt,qt=Nt)},setLocked:function(Ut){I=Ut},setClear:function(Ut){gt!==Ut&&(i.clearStencil(Ut),gt=Ut)},reset:function(){I=!1,it=null,j=null,rt=null,ct=null,dt=null,It=null,qt=null,gt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},d={},f={},u=new WeakMap,m=[],y=null,p=!1,g=null,x=null,S=null,v=null,b=null,E=null,_=null,M=new Ot(0,0,0),T=0,R=!1,L=null,D=null,O=null,C=null,H=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,et=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(Y)[1]),U=et>=1):Y.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),U=et>=2);let $=null,Z={},pt=i.getParameter(i.SCISSOR_BOX),Et=i.getParameter(i.VIEWPORT),st=new Ie().fromArray(pt),Mt=new Ie().fromArray(Et);function bt(I,it,j,rt){let ct=new Uint8Array(4),dt=i.createTexture();i.bindTexture(I,dt),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let It=0;It<j;It++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(it,0,i.RGBA,1,1,rt,0,i.RGBA,i.UNSIGNED_BYTE,ct):i.texImage2D(it+It,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ct);return dt}let Ct={};Ct[i.TEXTURE_2D]=bt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ct[i.TEXTURE_CUBE_MAP]=bt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[i.TEXTURE_2D_ARRAY]=bt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ct[i.TEXTURE_3D]=bt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),yt(i.DEPTH_TEST),o.setFunc(Ks),lt(!1),ht(Oc),yt(i.CULL_FACE),X(bs);function yt(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function Rt(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function ne(I,it){return f[I]!==it?(i.bindFramebuffer(I,it),f[I]=it,I===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=it),I===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=it),!0):!1}function xt(I,it){let j=m,rt=!1;if(I){j=u.get(it),j===void 0&&(j=[],u.set(it,j));let ct=I.textures;if(j.length!==ct.length||j[0]!==i.COLOR_ATTACHMENT0){for(let dt=0,It=ct.length;dt<It;dt++)j[dt]=i.COLOR_ATTACHMENT0+dt;j.length=ct.length,rt=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,rt=!0);rt&&i.drawBuffers(j)}function At(I){return y!==I?(i.useProgram(I),y=I,!0):!1}let Dt={[Es]:i.FUNC_ADD,[Yu]:i.FUNC_SUBTRACT,[Zu]:i.FUNC_REVERSE_SUBTRACT};Dt[$u]=i.MIN,Dt[Ju]=i.MAX;let N={[Ku]:i.ZERO,[Qu]:i.ONE,[ju]:i.SRC_COLOR,[Gc]:i.SRC_ALPHA,[rd]:i.SRC_ALPHA_SATURATE,[id]:i.DST_COLOR,[ed]:i.DST_ALPHA,[td]:i.ONE_MINUS_SRC_COLOR,[Vc]:i.ONE_MINUS_SRC_ALPHA,[sd]:i.ONE_MINUS_DST_COLOR,[nd]:i.ONE_MINUS_DST_ALPHA,[od]:i.CONSTANT_COLOR,[ad]:i.ONE_MINUS_CONSTANT_COLOR,[ld]:i.CONSTANT_ALPHA,[cd]:i.ONE_MINUS_CONSTANT_ALPHA};function X(I,it,j,rt,ct,dt,It,qt,gt,Ut){if(I===bs){p===!0&&(Rt(i.BLEND),p=!1);return}if(p===!1&&(yt(i.BLEND),p=!0),I!==Xu){if(I!==g||Ut!==R){if((x!==Es||b!==Es)&&(i.blendEquation(i.FUNC_ADD),x=Es,b=Es),Ut)switch(I){case hr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zc:i.blendFunc(i.ONE,i.ONE);break;case Hc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case kc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ie("WebGLState: Invalid blending: ",I);break}else switch(I){case hr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Hc:ie("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kc:ie("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ie("WebGLState: Invalid blending: ",I);break}S=null,v=null,E=null,_=null,M.set(0,0,0),T=0,g=I,R=Ut}return}ct=ct||it,dt=dt||j,It=It||rt,(it!==x||ct!==b)&&(i.blendEquationSeparate(Dt[it],Dt[ct]),x=it,b=ct),(j!==S||rt!==v||dt!==E||It!==_)&&(i.blendFuncSeparate(N[j],N[rt],N[dt],N[It]),S=j,v=rt,E=dt,_=It),(qt.equals(M)===!1||gt!==T)&&(i.blendColor(qt.r,qt.g,qt.b,gt),M.copy(qt),T=gt),g=I,R=!1}function tt(I,it){I.side===Ce?Rt(i.CULL_FACE):yt(i.CULL_FACE);let j=I.side===Ze;it&&(j=!j),lt(j),I.blending===hr&&I.transparent===!1?X(bs):X(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);let rt=I.stencilWrite;a.setTest(rt),rt&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),vt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?yt(i.SAMPLE_ALPHA_TO_COVERAGE):Rt(i.SAMPLE_ALPHA_TO_COVERAGE)}function lt(I){L!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),L=I)}function ht(I){I!==Vu?(yt(i.CULL_FACE),I!==D&&(I===Oc?i.cullFace(i.BACK):I===Wu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Rt(i.CULL_FACE),D=I}function Tt(I){I!==O&&(U&&i.lineWidth(I),O=I)}function vt(I,it,j){I?(yt(i.POLYGON_OFFSET_FILL),(C!==it||H!==j)&&(C=it,H=j,o.getReversed()&&(it=-it,j=-j),i.polygonOffset(it,j))):Rt(i.POLYGON_OFFSET_FILL)}function Vt(I){I?yt(i.SCISSOR_TEST):Rt(i.SCISSOR_TEST)}function Bt(I){I===void 0&&(I=i.TEXTURE0+V-1),$!==I&&(i.activeTexture(I),$=I)}function Ht(I,it,j){j===void 0&&($===null?j=i.TEXTURE0+V-1:j=$);let rt=Z[j];rt===void 0&&(rt={type:void 0,texture:void 0},Z[j]=rt),(rt.type!==I||rt.texture!==it)&&($!==j&&(i.activeTexture(j),$=j),i.bindTexture(I,it||Ct[I]),rt.type=I,rt.texture=it)}function B(){let I=Z[$];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function se(){try{i.compressedTexImage2D(...arguments)}catch(I){ie("WebGLState:",I)}}function te(){try{i.compressedTexImage3D(...arguments)}catch(I){ie("WebGLState:",I)}}function de(){try{i.texSubImage2D(...arguments)}catch(I){ie("WebGLState:",I)}}function wt(){try{i.texSubImage3D(...arguments)}catch(I){ie("WebGLState:",I)}}function ge(){try{i.compressedTexSubImage2D(...arguments)}catch(I){ie("WebGLState:",I)}}function kt(){try{i.compressedTexSubImage3D(...arguments)}catch(I){ie("WebGLState:",I)}}function $t(){try{i.texStorage2D(...arguments)}catch(I){ie("WebGLState:",I)}}function P(){try{i.texStorage3D(...arguments)}catch(I){ie("WebGLState:",I)}}function w(){try{i.texImage2D(...arguments)}catch(I){ie("WebGLState:",I)}}function W(){try{i.texImage3D(...arguments)}catch(I){ie("WebGLState:",I)}}function ft(I){return d[I]!==void 0?d[I]:i.getParameter(I)}function ut(I,it){d[I]!==it&&(i.pixelStorei(I,it),d[I]=it)}function z(I){st.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),st.copy(I))}function K(I){Mt.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),Mt.copy(I))}function G(I,it){let j=c.get(it);j===void 0&&(j=new WeakMap,c.set(it,j));let rt=j.get(I);rt===void 0&&(rt=i.getUniformBlockIndex(it,I.name),i.uniformBlockBinding(it,rt,rt),j.set(I,rt))}function q(I,it,j){let ct=c.get(it).get(I);l[ct]!==j&&(i.bindBufferBase(i.UNIFORM_BUFFER,ct,j),l[ct]=j)}function at(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},$=null,Z={},f={},l={},u=new WeakMap,m=[],y=null,p=!1,g=null,x=null,S=null,v=null,b=null,E=null,_=null,M=new Ot(0,0,0),T=0,R=!1,L=null,D=null,O=null,C=null,H=null,st.set(0,0,i.canvas.width,i.canvas.height),Mt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:yt,disable:Rt,bindFramebuffer:ne,drawBuffers:xt,useProgram:At,setBlending:X,setMaterial:tt,setFlipSided:lt,setCullFace:ht,setLineWidth:Tt,setPolygonOffset:vt,setScissorTest:Vt,activeTexture:Bt,bindTexture:Ht,unbindTexture:B,compressedTexImage2D:se,compressedTexImage3D:te,texImage2D:w,texImage3D:W,pixelStorei:ut,getParameter:ft,updateUBOMapping:G,uniformBlockBinding:q,texStorage2D:$t,texStorage3D:P,texSubImage2D:de,texSubImage3D:wt,compressedTexSubImage2D:ge,compressedTexSubImage3D:kt,scissor:z,viewport:K,reset:at}}function P_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new mt,h=new WeakMap,d=new Set,f,u=new WeakMap,m=new Set,y=new FinalizationRegistry(P=>m.delete(P)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,w){return p?new OffscreenCanvas(P,w):js("canvas")}function x(P,w,W){let ft=1,ut=$t(P);if((ut.width>W||ut.height>W)&&(ft=W/Math.max(ut.width,ut.height)),ft<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let z=Math.floor(ft*ut.width),K=Math.floor(ft*ut.height);f===void 0&&(f=g(z,K));let G=w?g(z,K):f;return G.width=z,G.height=K,G.getContext("2d").drawImage(P,0,0,z,K),jt("WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+z+"x"+K+")."),G}else return"data"in P&&jt("WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),P;return P}function S(P){return P.generateMipmaps}function v(P){i.generateMipmap(P)}function b(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(P,w,W,ft,ut,z=!1){if(P!==null){if(i[P]!==void 0)return i[P];jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let K;ft&&(K=t.get("EXT_texture_norm16"),K||jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let G=w;if(w===i.RED&&(W===i.FLOAT&&(G=i.R32F),W===i.HALF_FLOAT&&(G=i.R16F),W===i.UNSIGNED_BYTE&&(G=i.R8),W===i.UNSIGNED_SHORT&&K&&(G=K.R16_EXT),W===i.SHORT&&K&&(G=K.R16_SNORM_EXT)),w===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(G=i.R8UI),W===i.UNSIGNED_SHORT&&(G=i.R16UI),W===i.UNSIGNED_INT&&(G=i.R32UI),W===i.BYTE&&(G=i.R8I),W===i.SHORT&&(G=i.R16I),W===i.INT&&(G=i.R32I)),w===i.RG&&(W===i.FLOAT&&(G=i.RG32F),W===i.HALF_FLOAT&&(G=i.RG16F),W===i.UNSIGNED_BYTE&&(G=i.RG8),W===i.UNSIGNED_SHORT&&K&&(G=K.RG16_EXT),W===i.SHORT&&K&&(G=K.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(G=i.RG8UI),W===i.UNSIGNED_SHORT&&(G=i.RG16UI),W===i.UNSIGNED_INT&&(G=i.RG32UI),W===i.BYTE&&(G=i.RG8I),W===i.SHORT&&(G=i.RG16I),W===i.INT&&(G=i.RG32I)),w===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(G=i.RGB8UI),W===i.UNSIGNED_SHORT&&(G=i.RGB16UI),W===i.UNSIGNED_INT&&(G=i.RGB32UI),W===i.BYTE&&(G=i.RGB8I),W===i.SHORT&&(G=i.RGB16I),W===i.INT&&(G=i.RGB32I)),w===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(G=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(G=i.RGBA16UI),W===i.UNSIGNED_INT&&(G=i.RGBA32UI),W===i.BYTE&&(G=i.RGBA8I),W===i.SHORT&&(G=i.RGBA16I),W===i.INT&&(G=i.RGBA32I)),w===i.RGB&&(W===i.UNSIGNED_SHORT&&K&&(G=K.RGB16_EXT),W===i.SHORT&&K&&(G=K.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(G=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(G=i.R11F_G11F_B10F)),w===i.RGBA){let q=z?Dr:ve.getTransfer(ut);W===i.FLOAT&&(G=i.RGBA32F),W===i.HALF_FLOAT&&(G=i.RGBA16F),W===i.UNSIGNED_BYTE&&(G=q===Re?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&K&&(G=K.RGBA16_EXT),W===i.SHORT&&K&&(G=K.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(G=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(G=i.RGB5_A1)}return(G===i.R16F||G===i.R32F||G===i.RG16F||G===i.RG32F||G===i.RGBA16F||G===i.RGBA32F)&&t.get("EXT_color_buffer_float"),G}function _(P,w){let W;return P?w===null||w===ui||w===Ts?W=i.DEPTH24_STENCIL8:w===$n?W=i.DEPTH32F_STENCIL8:w===dr&&(W=i.DEPTH24_STENCIL8,jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ui||w===Ts?W=i.DEPTH_COMPONENT24:w===$n?W=i.DEPTH_COMPONENT32F:w===dr&&(W=i.DEPTH_COMPONENT16),W}function M(P,w){return S(P)===!0||P.isFramebufferTexture&&P.minFilter!==cn&&P.minFilter!==Pn?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function T(P){let w=new WeakRef(P);n.get(P).__ref=w,m.add(w),y.register(P,w,w)}function R(P){let w=n.get(P).__ref;w!==void 0&&(m.delete(w),y.unregister(w))}function L(P){O(P.target)}function D(P){C(P.target)}function O(P){P.removeEventListener("dispose",L),R(P),V(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&d.delete(P)}function C(P){P.removeEventListener("dispose",D),R(P),et(P)}function H(){for(let P of m){let w=P.deref();w!==void 0&&(w.isRenderTarget===!0?C(w):O(w))}m.clear(),d.clear()}function V(P){let w=n.get(P);if(w.__webglInit===void 0)return;let W=P.source,ft=u.get(W);if(ft){let ut=ft[w.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&U(P),Object.keys(ft).length===0&&u.delete(W)}n.remove(P)}function U(P){let w=n.get(P);i.deleteTexture(w.__webglTexture);let W=P.source,ft=u.get(W);delete ft[w.__cacheKey],o.memory.textures--}function et(P){let w=n.get(P);w.__depthDisposeCallback&&w.__depthDisposeCallback();let W=P.depthTexture;if(W&&W.renderTarget===P&&O(W),P.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++){if(Array.isArray(w.__webglFramebuffer[ut]))for(let z=0;z<w.__webglFramebuffer[ut].length;z++)i.deleteFramebuffer(w.__webglFramebuffer[ut][z]);else i.deleteFramebuffer(w.__webglFramebuffer[ut]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ut])}else{if(Array.isArray(w.__webglFramebuffer))for(let ut=0;ut<w.__webglFramebuffer.length;ut++)i.deleteFramebuffer(w.__webglFramebuffer[ut]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ut=0;ut<w.__webglColorRenderbuffer.length;ut++)w.__webglColorRenderbuffer[ut]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ut]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ft=P.textures;for(let ut=0,z=ft.length;ut<z;ut++){let K=n.get(ft[ut]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(ft[ut])}n.remove(P)}let Y=0;function $(){Y=0}function Z(){return Y}function pt(P){Y=P}function Et(){let P=Y;return P>=s.maxTextures&&jt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,P}function st(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.mipmapsAutoUpdate),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function Mt(P,w){let W=n.get(P);if(P.isVideoTexture&&ge(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&W.__version!==P.version){let ft=P.image;if(ft===null)jt("WebGLRenderer: Texture marked for update but no image data found.");else if(ft.complete===!1)jt("WebGLRenderer: Texture marked for update but image is incomplete");else{tt(W,P,w);return}}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+w)}function bt(P,w){let W=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){tt(W,P,w);return}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+w)}function Ct(P,w){let W=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){tt(W,P,w);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+w)}function yt(P,w){let W=n.get(P);if(P.version>0&&W.__version!==P.version){lt(W,P,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+w)}let Rt={[Cn]:i.REPEAT,[yi]:i.CLAMP_TO_EDGE,[va]:i.MIRRORED_REPEAT},ne={[cn]:i.NEAREST,[dd]:i.NEAREST_MIPMAP_NEAREST,[ho]:i.NEAREST_MIPMAP_LINEAR,[Pn]:i.LINEAR,[Ka]:i.LINEAR_MIPMAP_NEAREST,[Vi]:i.LINEAR_MIPMAP_LINEAR},xt={[gd]:i.NEVER,[oh]:i.ALWAYS,[xd]:i.LESS,[sh]:i.LEQUAL,[_d]:i.EQUAL,[rh]:i.GEQUAL,[vd]:i.GREATER,[yd]:i.NOTEQUAL};function At(P,w){if(w.type===$n&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Pn||w.magFilter===Ka||w.magFilter===ho||w.magFilter===Vi||w.minFilter===Pn||w.minFilter===Ka||w.minFilter===ho||w.minFilter===Vi)&&jt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,Rt[w.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Rt[w.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Rt[w.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,ne[w.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,ne[w.minFilter]),w.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,xt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===cn||w.minFilter!==ho&&w.minFilter!==Vi||w.type===$n&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Dt(P,w){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",L),T(w));let ft=w.source,ut=u.get(ft);ut===void 0&&(ut={},u.set(ft,ut));let z=st(w);if(z!==P.__cacheKey){ut[z]===void 0&&(ut[z]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),ut[z].usedTimes++;let K=ut[P.__cacheKey];K!==void 0&&(ut[P.__cacheKey].usedTimes--,K.usedTimes===0&&U(w)),P.__cacheKey=z,P.__webglTexture=ut[z].texture}return W}function N(P,w,W){return Math.floor(Math.floor(P/W)/w)}function X(P,w,W,ft){let z=P.updateRanges;if(z.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,W,ft,w.data);else{z.sort((I,it)=>I.start-it.start);let K=0;for(let I=1;I<z.length;I++){let it=z[K],j=z[I],rt=it.start+it.count,ct=N(j.start,w.width,4),dt=N(it.start,w.width,4);j.start<=rt+1&&ct===dt&&N(j.start+j.count-1,w.width,4)===ct?it.count=Math.max(it.count,j.start+j.count-it.start):(++K,z[K]=j)}z.length=K+1;let G=e.getParameter(i.UNPACK_ROW_LENGTH),q=e.getParameter(i.UNPACK_SKIP_PIXELS),at=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let I=0,it=z.length;I<it;I++){let j=z[I],rt=Math.floor(j.start/4),ct=Math.ceil(j.count/4),dt=rt%w.width,It=Math.floor(rt/w.width),qt=ct,gt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(i.UNPACK_SKIP_ROWS,It),e.texSubImage2D(i.TEXTURE_2D,0,dt,It,qt,gt,W,ft,w.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,G),e.pixelStorei(i.UNPACK_SKIP_PIXELS,q),e.pixelStorei(i.UNPACK_SKIP_ROWS,at)}}function tt(P,w,W){let ft=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ft=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ft=i.TEXTURE_3D);let ut=Dt(P,w),z=w.source;e.bindTexture(ft,P.__webglTexture,i.TEXTURE0+W);let K=n.get(z);if(z.version!==K.__version||ut===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let gt=ve.getPrimaries(ve.workingColorSpace),Ut=w.colorSpace===pi?null:ve.getPrimaries(w.colorSpace),Qt=w.colorSpace===pi||gt===Ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let q=x(w.image,!1,s.maxTextureSize);q=kt(w,q);let at=r.convert(w.format,w.colorSpace),I=r.convert(w.type),it=E(w.internalFormat,at,I,w.normalized,w.colorSpace,w.isVideoTexture);At(ft,w);let j,rt=w.mipmaps,ct=w.isVideoTexture!==!0,dt=K.__version===void 0||ut===!0,It=z.dataReady,qt=M(w,q);if(w.isDepthTexture)it=_(w.format===Wi,w.type),dt&&(ct?e.texStorage2D(i.TEXTURE_2D,1,it,q.width,q.height):e.texImage2D(i.TEXTURE_2D,0,it,q.width,q.height,0,at,I,null));else if(w.isDataTexture)if(rt.length>0){ct&&dt&&e.texStorage2D(i.TEXTURE_2D,qt,it,rt[0].width,rt[0].height);for(let gt=0,Ut=rt.length;gt<Ut;gt++)j=rt[gt],ct?It&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,j.width,j.height,at,I,j.data):e.texImage2D(i.TEXTURE_2D,gt,it,j.width,j.height,0,at,I,j.data);w.generateMipmaps=!1}else ct?(dt&&e.texStorage2D(i.TEXTURE_2D,qt,it,q.width,q.height),It&&X(w,q,at,I)):e.texImage2D(i.TEXTURE_2D,0,it,q.width,q.height,0,at,I,q.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ct&&dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,qt,it,rt[0].width,rt[0].height,q.depth);for(let gt=0,Ut=rt.length;gt<Ut;gt++)if(j=rt[gt],w.format!==fi)if(at!==null)if(ct){if(It)if(w.layerUpdates.size>0){let Qt=gh(j.width,j.height,w.format,w.type);for(let Nt of w.layerUpdates){let ye=j.data.subarray(Nt*Qt/j.data.BYTES_PER_ELEMENT,(Nt+1)*Qt/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,Nt,j.width,j.height,1,at,ye)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,j.width,j.height,q.depth,at,j.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,gt,it,j.width,j.height,q.depth,0,j.data,0,0);else jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?It&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,j.width,j.height,q.depth,at,I,j.data):e.texImage3D(i.TEXTURE_2D_ARRAY,gt,it,j.width,j.height,q.depth,0,at,I,j.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ct&&dt&&e.texStorage2D(i.TEXTURE_2D,qt,it,rt[0].width,rt[0].height);for(let gt=0,Ut=rt.length;gt<Ut;gt++)j=rt[gt],w.format!==fi?at!==null?ct?It&&e.compressedTexSubImage2D(i.TEXTURE_2D,gt,0,0,j.width,j.height,at,j.data):e.compressedTexImage2D(i.TEXTURE_2D,gt,it,j.width,j.height,0,j.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?It&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,j.width,j.height,at,I,j.data):e.texImage2D(i.TEXTURE_2D,gt,it,j.width,j.height,0,at,I,j.data)}else if(w.isDataArrayTexture)if(ct){if(dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,qt,it,q.width,q.height,q.depth),It)if(w.layerUpdates.size>0){let gt=gh(q.width,q.height,w.format,w.type);for(let Ut of w.layerUpdates){let Qt=q.data.subarray(Ut*gt/q.data.BYTES_PER_ELEMENT,(Ut+1)*gt/q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ut,q.width,q.height,1,at,I,Qt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,q.width,q.height,q.depth,at,I,q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,it,q.width,q.height,q.depth,0,at,I,q.data);else if(w.isData3DTexture)ct?(dt&&e.texStorage3D(i.TEXTURE_3D,qt,it,q.width,q.height,q.depth),It&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,q.width,q.height,q.depth,at,I,q.data)):e.texImage3D(i.TEXTURE_3D,0,it,q.width,q.height,q.depth,0,at,I,q.data);else if(w.isFramebufferTexture){if(dt)if(ct)e.texStorage2D(i.TEXTURE_2D,qt,it,q.width,q.height);else{let gt=q.width,Ut=q.height;for(let Qt=0;Qt<qt;Qt++)e.texImage2D(i.TEXTURE_2D,Qt,it,gt,Ut,0,at,I,null),gt>>=1,Ut>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){let gt=i.canvas;if(gt.hasAttribute("layoutsubtree")||gt.setAttribute("layoutsubtree","true"),q.parentNode!==gt){gt.appendChild(q),d.add(w),gt.onpaint=Ut=>{let Qt=Ut.changedElements;for(let Nt of d)Qt.includes(Nt.image)&&(Nt.needsUpdate=!0)},gt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,q);else{let Qt=i.RGBA,Nt=i.RGBA,ye=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Qt,Nt,ye,q)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(rt.length>0){if(ct&&dt){let gt=$t(rt[0]);e.texStorage2D(i.TEXTURE_2D,qt,it,gt.width,gt.height)}for(let gt=0,Ut=rt.length;gt<Ut;gt++)j=rt[gt],ct?It&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,at,I,j):e.texImage2D(i.TEXTURE_2D,gt,it,at,I,j);w.generateMipmaps=!1}else if(ct){if(dt){let gt=$t(q);e.texStorage2D(i.TEXTURE_2D,qt,it,gt.width,gt.height)}It&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at,I,q)}else e.texImage2D(i.TEXTURE_2D,0,it,at,I,q);S(w)&&w.mipmapsAutoUpdate===!0&&v(ft),K.__version=z.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function lt(P,w,W){if(w.image.length!==6)return;let ft=Dt(P,w),ut=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+W);let z=n.get(ut);if(ut.version!==z.__version||ft===!0){e.activeTexture(i.TEXTURE0+W);let K=ve.getPrimaries(ve.workingColorSpace),G=w.colorSpace===pi?null:ve.getPrimaries(w.colorSpace),q=w.colorSpace===pi||K===G?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,q);let at=w.isCompressedTexture||w.image[0].isCompressedTexture,I=w.image[0]&&w.image[0].isDataTexture,it=[];for(let Nt=0;Nt<6;Nt++)!at&&!I?it[Nt]=x(w.image[Nt],!0,s.maxCubemapSize):it[Nt]=I?w.image[Nt].image:w.image[Nt],it[Nt]=kt(w,it[Nt]);let j=it[0],rt=r.convert(w.format,w.colorSpace),ct=r.convert(w.type),dt=E(w.internalFormat,rt,ct,w.normalized,w.colorSpace),It=w.isVideoTexture!==!0,qt=z.__version===void 0||ft===!0,gt=ut.dataReady,Ut=M(w,j);At(i.TEXTURE_CUBE_MAP,w);let Qt;if(w.isDepthTexture){if(dt=_(w.format===Wi,w.type),qt)if(It)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,dt,j.width,j.height);else for(let Nt=0;Nt<6;Nt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,dt,j.width,j.height,0,rt,ct,null)}else if(at){It&&qt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,dt,j.width,j.height);for(let Nt=0;Nt<6;Nt++){Qt=it[Nt].mipmaps;for(let ye=0;ye<Qt.length;ye++){let De=Qt[ye];w.format!==fi?rt!==null?It?gt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ye,0,0,De.width,De.height,rt,De.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ye,dt,De.width,De.height,0,De.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):It?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ye,0,0,De.width,De.height,rt,ct,De.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ye,dt,De.width,De.height,0,rt,ct,De.data)}}}else{if(Qt=w.mipmaps,It&&qt){Qt.length>0&&Ut++;let Nt=$t(it[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,dt,Nt.width,Nt.height)}for(let Nt=0;Nt<6;Nt++)if(I){It?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,it[Nt].width,it[Nt].height,rt,ct,it[Nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,dt,it[Nt].width,it[Nt].height,0,rt,ct,it[Nt].data);for(let ye=0;ye<Qt.length;ye++){let ei=Qt[ye].image[Nt].image;It?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ye+1,0,0,ei.width,ei.height,rt,ct,ei.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ye+1,dt,ei.width,ei.height,0,rt,ct,ei.data)}}else{It?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,rt,ct,it[Nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,dt,rt,ct,it[Nt]);for(let ye=0;ye<Qt.length;ye++){let De=Qt[ye];It?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ye+1,0,0,rt,ct,De.image[Nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ye+1,dt,rt,ct,De.image[Nt])}}}S(w)&&w.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),z.__version=ut.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function ht(P,w,W,ft,ut,z){let K=r.convert(W.format,W.colorSpace),G=r.convert(W.type),q=E(W.internalFormat,K,G,W.normalized,W.colorSpace),at=n.get(w),I=n.get(W);if(I.__renderTarget=w,!at.__hasExternalTextures){let it=Math.max(1,w.width>>z),j=Math.max(1,w.height>>z);ut===i.TEXTURE_3D||ut===i.TEXTURE_2D_ARRAY?e.texImage3D(ut,z,q,it,j,w.depth,0,K,G,null):e.texImage2D(ut,z,q,it,j,0,K,G,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),wt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,ut,I.__webglTexture,0,de(w)):(ut===i.TEXTURE_2D||ut>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ft,ut,I.__webglTexture,z),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Tt(P,w,W){if(i.bindRenderbuffer(i.RENDERBUFFER,P),w.depthBuffer){let ft=w.depthTexture,ut=ft&&ft.isDepthTexture?ft.type:null,z=_(w.stencilBuffer,ut),K=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;wt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de(w),z,w.width,w.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,de(w),z,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,z,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,P)}else{let ft=w.textures;for(let ut=0;ut<ft.length;ut++){let z=ft[ut],K=r.convert(z.format,z.colorSpace),G=r.convert(z.type),q=E(z.internalFormat,K,G,z.normalized,z.colorSpace);wt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de(w),q,w.width,w.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,de(w),q,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,q,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function vt(P,w,W){let ft=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ut=n.get(w.depthTexture);ut.__renderTarget=w;let z=ft?w.depthTexture.image[0]:w.depthTexture.image;(!ut.__webglTexture||z.width!==w.width||z.height!==w.height)&&(z.width=w.width,z.height=w.height,w.depthTexture.needsUpdate=!0),ft?yt(w.depthTexture,0):Mt(w.depthTexture,0);let K=ut.__webglTexture,G=de(w),q=ft?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,at=w.depthTexture.format===Wi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===zi)wt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,q,K,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,at,q,K,0);else if(w.depthTexture.format===Wi)wt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,q,K,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,at,q,K,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Vt(P){let w=n.get(P),W=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let ft=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ft){let ut=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ft.removeEventListener("dispose",ut)};ft.addEventListener("dispose",ut),w.__depthDisposeCallback=ut}w.__boundDepthTexture=ft}if(P.depthTexture&&!w.__autoAllocateDepthBuffer)if(W)for(let ft=0;ft<6;ft++)vt(w.__webglFramebuffer[ft],P,ft);else P.texture.mipmaps.length>0?vt(w.__webglFramebuffer[0],P,0):vt(w.__webglFramebuffer,P,0);else if(W){w.__webglDepthbuffer=[];for(let ft=0;ft<6;ft++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ft]),w.__webglDepthbuffer[ft]===void 0)w.__webglDepthbuffer[ft]=i.createRenderbuffer(),Tt(w.__webglDepthbuffer[ft],P,!1);else{let ut=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,z=w.__webglDepthbuffer[ft];i.bindRenderbuffer(i.RENDERBUFFER,z),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,z)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Tt(w.__webglDepthbuffer,P,!1);else{let ut=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,z=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,z),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,z)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Bt(P,w,W){let ft=n.get(P);w!==void 0&&ht(ft.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Vt(P)}function Ht(P){let w=P.texture,W=n.get(P),ft=n.get(w);P.addEventListener("dispose",D),T(P);let ut=P.textures,z=P.isWebGLCubeRenderTarget===!0,K=ut.length>1;if(K||(ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture()),ft.__version=w.version,o.memory.textures++),z){W.__webglFramebuffer=[];for(let G=0;G<6;G++)if(w.mipmaps.length>0){W.__webglFramebuffer[G]=[];for(let q=0;q<w.mipmaps.length;q++)W.__webglFramebuffer[G][q]=i.createFramebuffer()}else W.__webglFramebuffer[G]=i.createFramebuffer()}else{if(w.mipmaps.length>0){W.__webglFramebuffer=[];for(let G=0;G<w.mipmaps.length;G++)W.__webglFramebuffer[G]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(K)for(let G=0,q=ut.length;G<q;G++){let at=n.get(ut[G]);at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&wt(P)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let G=0;G<ut.length;G++){let q=ut[G];W.__webglColorRenderbuffer[G]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[G]);let at=r.convert(q.format,q.colorSpace),I=r.convert(q.type),it=E(q.internalFormat,at,I,q.normalized,q.colorSpace,P.isXRRenderTarget===!0),j=de(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,it,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+G,i.RENDERBUFFER,W.__webglColorRenderbuffer[G])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Tt(W.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(z){e.bindTexture(i.TEXTURE_CUBE_MAP,ft.__webglTexture),At(i.TEXTURE_CUBE_MAP,w);for(let G=0;G<6;G++)if(w.mipmaps.length>0)for(let q=0;q<w.mipmaps.length;q++)ht(W.__webglFramebuffer[G][q],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+G,q);else ht(W.__webglFramebuffer[G],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+G,0);S(w)?v(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(K){for(let G=0,q=ut.length;G<q;G++){let at=ut[G],I=n.get(at),it=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(it=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,I.__webglTexture),At(it,at),ht(W.__webglFramebuffer,P,at,i.COLOR_ATTACHMENT0+G,it,0),S(at)&&v(it)}e.unbindTexture()}else{let G=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(G=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(G,ft.__webglTexture),At(G,w),w.mipmaps.length>0)for(let q=0;q<w.mipmaps.length;q++)ht(W.__webglFramebuffer[q],P,w,i.COLOR_ATTACHMENT0,G,q);else ht(W.__webglFramebuffer,P,w,i.COLOR_ATTACHMENT0,G,0);S(w)?v(G):w.mipmaps.length>0&&i.texParameteri(G,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&Vt(P)}function B(P){let w=P.textures;for(let W=0,ft=w.length;W<ft;W++){let ut=w[W];if(S(ut)&&ut.mipmapsAutoUpdate===!0){let z=b(P),K=n.get(ut).__webglTexture;e.bindTexture(z,K),v(z),e.unbindTexture()}}}let se=[];function te(P){if(P.samples>0){if(wt(P)===!1){let w=P.textures,W=P.width,ft=P.height,ut=i.COLOR_BUFFER_BIT,z=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=n.get(P),G=w.length>1;if(G)for(let at=0;at<w.length;at++)e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,K.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,K.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,K.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,K.__webglFramebuffer);for(let at=0;at<w.length;at++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ut|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ut|=i.STENCIL_BUFFER_BIT)),G){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,K.__webglColorRenderbuffer[at]);let I=n.get(w[at]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,I,0)}i.blitFramebuffer(0,0,W,ft,0,0,W,ft,ut,i.NEAREST),l===!0&&(se.length=0,se.push(i.COLOR_ATTACHMENT0+at),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&se.push(z),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,se))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),G)for(let at=0;at<w.length;at++){e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,K.__webglColorRenderbuffer[at]);let I=n.get(w[at]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,K.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,I,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,K.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let w=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function de(P){return Math.min(s.maxSamples,P.samples)}function wt(P){let w=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ge(P){let w=o.render.frame;h.get(P)!==w&&(h.set(P,w),P.update())}function kt(P,w){let W=P.colorSpace,ft=P.format,ut=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||W!==Nr&&W!==pi&&(ve.getTransfer(W)===Re?(ft!==fi||ut!==Nn)&&jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ie("WebGLTextures: Unsupported texture color space:",W)),w}function $t(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Et,this.resetTextureUnits=$,this.getTextureUnits=Z,this.setTextureUnits=pt,this.setTexture2D=Mt,this.setTexture2DArray=bt,this.setTexture3D=Ct,this.setTextureCube=yt,this.rebindTextures=Bt,this.setupRenderTarget=Ht,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=Vt,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=wt,this.dispose=H}function I_(i,t){function e(n,s=pi){let r,o=ve.getTransfer(s);if(n===Nn)return i.UNSIGNED_BYTE;if(n===ja)return i.UNSIGNED_SHORT_4_4_4_4;if(n===tl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===th)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===eh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Qc)return i.BYTE;if(n===jc)return i.SHORT;if(n===dr)return i.UNSIGNED_SHORT;if(n===Qa)return i.INT;if(n===ui)return i.UNSIGNED_INT;if(n===$n)return i.FLOAT;if(n===di)return i.HALF_FLOAT;if(n===nh)return i.ALPHA;if(n===ih)return i.RGB;if(n===fi)return i.RGBA;if(n===zi)return i.DEPTH_COMPONENT;if(n===Wi)return i.DEPTH_STENCIL;if(n===el)return i.RED;if(n===nl)return i.RED_INTEGER;if(n===ss)return i.RG;if(n===il)return i.RG_INTEGER;if(n===sl)return i.RGBA_INTEGER;if(n===uo||n===fo||n===po||n===mo)if(o===Re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===uo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===uo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===mo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===rl||n===ol||n===al||n===ll)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===rl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ol)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===al)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ll)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===cl||n===hl||n===ul||n===dl||n===fl||n===go||n===pl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===cl||n===hl)return o===Re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ul)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===dl)return r.COMPRESSED_R11_EAC;if(n===fl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===go)return r.COMPRESSED_RG11_EAC;if(n===pl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ml||n===gl||n===xl||n===_l||n===vl||n===yl||n===Ml||n===Sl||n===bl||n===El||n===wl||n===Tl||n===Al||n===Rl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ml)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===gl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_l)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===vl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ml)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===El)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Tl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Al)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Rl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Cl||n===Pl||n===Il)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Cl)return o===Re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Il)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ll||n===Nl||n===xo||n===Dl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ll)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Nl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ts?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var L_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,N_=`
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

}`,wh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Vr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new wn({vertexShader:L_,fragmentShader:N_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new le(new we(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Th=class extends Mi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,m=null,y=typeof XRWebGLBinding<"u",p=new wh,g={},x=e.getContextAttributes(),S=null,v=null,b=[],E=[],_=new mt,M=null,T=null,R=new pn;R.viewport=new Ie;let L=new pn;L.viewport=new Ie;let D=[R,L],O=new Xa,C=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(st){let Mt=b[st];return Mt===void 0&&(Mt=new ir,b[st]=Mt),Mt.getTargetRaySpace()},this.getControllerGrip=function(st){let Mt=b[st];return Mt===void 0&&(Mt=new ir,b[st]=Mt),Mt.getGripSpace()},this.getHand=function(st){let Mt=b[st];return Mt===void 0&&(Mt=new ir,b[st]=Mt),Mt.getHandSpace()};function V(st){let Mt=E.indexOf(st.inputSource);if(Mt===-1)return;let bt=b[Mt];bt!==void 0&&(bt.update(st.inputSource,st.frame,c||o),bt.dispatchEvent({type:st.type,data:st.inputSource}))}function U(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",et);for(let st=0;st<b.length;st++){let Mt=E[st];Mt!==null&&(E[st]=null,b[st].disconnect(Mt))}C=null,H=null,p.reset();for(let st in g)delete g[st];if(t.setRenderTarget(S),u=null,f=null,d=null,s=null,v=null,Et.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(_.width,_.height,!1),T!==null){let st=T.camera;st.fov=T.fov,st.zoom=T.zoom,st.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(st){r=st,n.isPresenting===!0&&jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(st){a=st,n.isPresenting===!0&&jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(st){c=st},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(st){if(s=st,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",U),s.addEventListener("inputsourceschange",et),x.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,Ct=null,yt=null;x.depth&&(yt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=x.stencil?Wi:zi,Ct=x.stencil?Ts:ui);let Rt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(Rt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Hn(f.textureWidth,f.textureHeight,{format:fi,type:Nn,depthTexture:new ki(f.textureWidth,f.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let bt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,bt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new Hn(u.framebufferWidth,u.framebufferHeight,{format:fi,type:Nn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Et.setContext(s),Et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function et(st){for(let Mt=0;Mt<st.removed.length;Mt++){let bt=st.removed[Mt],Ct=E.indexOf(bt);Ct>=0&&(E[Ct]=null,b[Ct].disconnect(bt))}for(let Mt=0;Mt<st.added.length;Mt++){let bt=st.added[Mt],Ct=E.indexOf(bt);if(Ct===-1){for(let Rt=0;Rt<b.length;Rt++)if(Rt>=E.length){E.push(bt),Ct=Rt;break}else if(E[Rt]===null){E[Rt]=bt,Ct=Rt;break}if(Ct===-1)break}let yt=b[Ct];yt&&yt.connect(bt)}}function Y(st,Mt){Mt===null?st.matrixWorld.copy(st.matrix):st.matrixWorld.multiplyMatrices(Mt.matrixWorld,st.matrix),st.matrixWorldInverse.copy(st.matrixWorld).invert()}this.updateCamera=function(st){if(s===null)return;let Mt=st.near,bt=st.far;p.texture!==null&&(p.depthNear>0&&(Mt=p.depthNear),p.depthFar>0&&(bt=p.depthFar)),O.near=L.near=R.near=Mt,O.far=L.far=R.far=bt,(C!==O.near||H!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),C=O.near,H=O.far),O.layers.mask=st.layers.mask|6,R.layers.mask=O.layers.mask&-5,L.layers.mask=O.layers.mask&-3;let Ct=st.parent,yt=O.cameras;Y(O,Ct);for(let Rt=0;Rt<yt.length;Rt++)Y(yt[Rt],Ct);O.projectionMatrix.copy(R.projectionMatrix),O.projectionMatrixInverse.copy(R.projectionMatrixInverse),T===null&&st.isPerspectiveCamera&&(T={camera:st,fov:st.fov,zoom:st.zoom}),$(st,O,Ct)};function $(st,Mt,bt){bt===null?st.matrix.copy(Mt.matrixWorld):(st.matrix.copy(bt.matrixWorld),st.matrix.invert(),st.matrix.multiply(Mt.matrixWorld)),st.matrix.decompose(st.position,st.quaternion,st.scale),st.updateMatrixWorld(!0),st.projectionMatrix.copy(Mt.projectionMatrix),st.projectionMatrixInverse.copy(Mt.projectionMatrixInverse),st.isPerspectiveCamera&&(st.fov=er*2*Math.atan(1/st.projectionMatrix.elements[5]),st.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(st){l=st,f!==null&&(f.fixedFoveation=st),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=st)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(O)},this.getCameraTexture=function(st){return g[st]};let Z=null;function pt(st,Mt){if(h=Mt.getViewerPose(c||o),m=Mt,h!==null){let bt=h.views;u!==null&&(t.setRenderTargetFramebuffer(v,u.framebuffer),t.setRenderTarget(v));let Ct=!1;bt.length!==O.cameras.length&&(O.cameras.length=0,Ct=!0);for(let xt=0;xt<bt.length;xt++){let At=bt[xt],Dt=null;if(u!==null)Dt=u.getViewport(At);else{let X=d.getViewSubImage(f,At);Dt=X.viewport,xt===0&&(t.setRenderTargetTextures(v,X.colorTexture,X.depthStencilTexture),t.setRenderTarget(v))}let N=D[xt];N===void 0&&(N=new pn,N.layers.enable(xt),N.viewport=new Ie,D[xt]=N),N.matrix.fromArray(At.transform.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale),N.projectionMatrix.fromArray(At.projectionMatrix),N.projectionMatrixInverse.copy(N.projectionMatrix).invert(),N.viewport.set(Dt.x,Dt.y,Dt.width,Dt.height),xt===0&&(O.matrix.copy(N.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Ct===!0&&O.cameras.push(N)}let yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let xt=d.getDepthInformation(bt[0]);xt&&xt.isValid&&xt.texture&&p.init(xt,s.renderState)}if(yt&&yt.includes("camera-access")&&y){t.state.unbindTexture(),d=n.getBinding();for(let xt=0;xt<bt.length;xt++){let At=bt[xt].camera;if(At){let Dt=g[At];Dt||(Dt=new Vr,g[At]=Dt);let N=d.getCameraImage(At);Dt.sourceTexture=N}}}}for(let bt=0;bt<b.length;bt++){let Ct=E[bt],yt=b[bt];Ct!==null&&yt!==void 0&&yt.update(Ct,Mt,c||o)}Z&&Z(st,Mt),Mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Mt}),m=null}let Et=new sf;Et.setAnimationLoop(pt),this.setAnimationLoop=function(st){Z=st},this.dispose=function(){}}},D_=new Ee,pf=new oe;pf.set(-1,0,0,0,1,0,0,0,1);function U_(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,fh(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,x,S,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),d(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),f(p,g),g.isMeshPhysicalMaterial&&u(p,g,v)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),y(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,x,S):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Ze&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Ze&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let x=t.get(g),S=x.envMap,v=x.envMapRotation;S&&(p.envMap.value=S,p.envMapRotation.value.setFromMatrix4(D_.makeRotationFromEuler(v)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(pf),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,x,S){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*x,p.scale.value=S*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function d(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function u(p,g,x){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ze&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function y(p,g){let x=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function F_(i,t,e,n){let s={},r={};function o(x,S){let v=S.program;n.uniformBlockBinding(x,v,s[x.id])}function a(x,S){let v=s[x.id];v===void 0&&(m(x),v=l(x),s[x.id]=v,x.addEventListener("dispose",p));let b=S.program;n.updateUBOMapping(x,b);let E=t.render.frame;r[x.id]!==E&&(c(x),r[x.id]=E)}function l(x){let S=i.createBuffer(),v=x.__size,b=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,v,b),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(x){let S=s[x.id],v=x.uniforms,b=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let E=0,_=v.length;E<_;E++){let M=v[E];if(Array.isArray(M))for(let T=0,R=M.length;T<R;T++)h(M[T],E,T,b);else h(M,E,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,S,v,b){if(f(x,S,v,b)===!0){let E=x.__offset,_=x.value;if(Array.isArray(_)){let M=0;for(let T=0;T<_.length;T++){let R=_[T],L=y(R,!0);d(R,x.__data,M),M+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,x.__data)}}function d(x,S,v){typeof x=="number"||typeof x=="boolean"?S[v]=x:x.isMatrix3?(S[v]=x.elements[0],S[v+1]=x.elements[1],S[v+2]=x.elements[2],S[v+3]=0,S[v+4]=x.elements[3],S[v+5]=x.elements[4],S[v+6]=x.elements[5],S[v+7]=0,S[v+8]=x.elements[6],S[v+9]=x.elements[7],S[v+10]=x.elements[8],S[v+11]=0):ArrayBuffer.isView(x)?S.set(x.subarray(0,S.length-v),v):x.toArray(S,v)}function f(x,S,v,b){let E=x.value,_=S+"_"+v;if(Array.isArray(E)){b[_]===void 0&&(b[_]=[]);let M=b[_],T=!1;for(let R=0;R<E.length;R++)u(E[R],M,R)===!0&&(T=!0);return T}return u(E,b,_)}function u(x,S,v){if(S[v]===void 0)return typeof x=="number"||typeof x=="boolean"?S[v]=x:ArrayBuffer.isView(x)?S[v]=x.slice():S[v]=x.clone(),!0;{let b=S[v];if(typeof x=="number"||typeof x=="boolean"){if(b!==x)return S[v]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(b.equals(x)===!1)return b.copy(x),!0}}return!1}function m(x){let S=x.uniforms,v=0,b=16;for(let _=0,M=S.length;_<M;_++){let T=Array.isArray(S[_])?S[_]:[S[_]];for(let R=0,L=T.length;R<L;R++){let D=T[R],O=Array.isArray(D.value)?D.value:[D.value],C=Array.isArray(S[_])||Array.isArray(D.value),H=v;for(let U=0,et=O.length;U<et;U++){let Y=O[U],$=y(Y,C),Z=v%b,pt=Z%$.boundary,Et=Z+pt;v+=pt,Et!==0&&b-Et<$.storage&&(v+=b-Et),U===0&&(H=v),v+=$.storage}let V=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new V((v-H)/Float32Array.BYTES_PER_ELEMENT),D.__offset=H}}let E=v%b;return E>0&&(v+=b-E),x.__size=v,x.__cache={},this}function y(x,S){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=16,v.storage=48):x.isMatrix4?(v.boundary=16,v.storage=64):x.isTexture?jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(v.boundary=16,v.storage=x.byteLength):jt("WebGLRenderer: Unsupported uniform value type.",x),S===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function p(x){let S=x.target;S.removeEventListener("dispose",p),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:g}}var O_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),wi=null;function B_(){return wi===null&&(wi=new Hr(O_,16,16,ss,di),wi.name="DFG_LUT",wi.minFilter=Pn,wi.magFilter=Pn,wi.wrapS=yi,wi.wrapT=yi,wi.generateMipmaps=!1,wi.needsUpdate=!0),wi}var Ol=class{constructor(t={}){let{canvas:e=Sd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:u=Nn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let y=u,p=new Set([sl,il,nl]),g=new Set([Nn,ui,dr,Ts,ja,tl]),x=new Uint32Array(4),S=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},b=null,E=null,_=[],M=[],T=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,D=null,O=null,C=null,H=null;this._outputColorSpace=je;let V=0,U=0,et=null,Y=-1,$=null,Z=new Ie,pt=new Ie,Et=null,st=new Ot(0),Mt=0,bt=e.width,Ct=e.height,yt=1,Rt=null,ne=null,xt=new Ie(0,0,bt,Ct),At=new Ie(0,0,bt,Ct),Dt=!1,N=new ts,X=new wa,tt=!1,lt=!1,ht=new Ee,Tt=new F,vt=new Ie,Vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Bt=!1;function Ht(){return et===null?yt:1}let B=n;function se(A,k){return e.getContext(A,k)}let te,de,wt,ge,kt,$t,P,w,W,ft,ut,z,K,G,q,at,I,it,j,rt,ct,dt,It;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ut,!1),e.addEventListener("webglcontextrestored",Qt,!1),e.addEventListener("webglcontextcreationerror",Nt,!1),B===null){let k="webgl2";if(B=se(k,A),B===null)throw se(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qt()}catch(A){throw e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),ie("WebGLRenderer: "+A.message),A}function qt(){te=new $1(B),te.init(),ct=new I_(B,te),de=new B1(B,te,t,ct),wt=new C_(B,te),de.reversedDepthBuffer&&f&&wt.buffers.depth.setReversed(!0),O=B.createFramebuffer(),C=B.createFramebuffer(),H=B.createFramebuffer(),ge=new Q1(B),kt=new m_,$t=new P_(B,te,wt,kt,de,ct,ge),P=new Z1(R),w=new t0(B),dt=new F1(B,w),W=new J1(B,w,ge,dt),ft=new tx(B,W,w,dt,ge),it=new j1(B,de,$t),q=new z1(kt),ut=new p_(R,P,te,de,dt,q),z=new U_(R,kt),K=new x_,G=new b_(te),I=new U1(R,P,wt,ft,m,l),at=new R_(R,ft,de),It=new F_(B,ge,de,wt),j=new O1(B,te,ge),rt=new K1(B,te,ge),ge.programs=ut.programs,R.capabilities=de,R.extensions=te,R.properties=kt,R.renderLists=K,R.shadowMap=at,R.state=wt,R.info=ge}y!==Nn&&(T=new nx(y,e.width,e.height,a,s,r));let gt=new Th(R,B);this.xr=gt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let A=te.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=te.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return yt},this.setPixelRatio=function(A){A!==void 0&&(yt=A,this.setSize(bt,Ct,!1))},this.getSize=function(A){return A.set(bt,Ct)},this.setSize=function(A,k,ot=!0){if(gt.isPresenting){jt("WebGLRenderer: Can't change size while VR device is presenting.");return}bt=A,Ct=k,e.width=Math.floor(A*yt),e.height=Math.floor(k*yt),ot===!0&&(e.style.width=A+"px",e.style.height=k+"px"),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,A,k)},this.getDrawingBufferSize=function(A){return A.set(bt*yt,Ct*yt).floor()},this.setDrawingBufferSize=function(A,k,ot){bt=A,Ct=k,yt=ot,e.width=Math.floor(A*ot),e.height=Math.floor(k*ot),this.setViewport(0,0,A,k)},this.setEffects=function(A){if(y===Nn){ie("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let k=0;k<A.length;k++)if(A[k].isOutputPass===!0){jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Z)},this.getViewport=function(A){return A.copy(xt)},this.setViewport=function(A,k,ot,Q){A.isVector4?xt.set(A.x,A.y,A.z,A.w):xt.set(A,k,ot,Q),wt.viewport(Z.copy(xt).multiplyScalar(Ht()).round())},this.getScissor=function(A){return A.copy(At)},this.setScissor=function(A,k,ot,Q){A.isVector4?At.set(A.x,A.y,A.z,A.w):At.set(A,k,ot,Q),wt.scissor(pt.copy(At).multiplyScalar(Ht()).round())},this.getScissorTest=function(){return Dt},this.setScissorTest=function(A){wt.setScissorTest(Dt=A)},this.setOpaqueSort=function(A){Rt=A},this.setTransparentSort=function(A){ne=A},this.getClearColor=function(A){return A.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(A=!0,k=!0,ot=!0){let Q=0;if(A){let nt=!1;if(et!==null){let Lt=et.texture.format;nt=p.has(Lt)}if(nt){let Lt=et.texture.type,Wt=g.has(Lt),Pt=I.getClearColor(),zt=I.getClearAlpha(),Jt=Pt.r,ce=Pt.g,xe=Pt.b;Wt?(x[0]=Jt,x[1]=ce,x[2]=xe,x[3]=zt,B.clearBufferuiv(B.COLOR,0,x)):(S[0]=Jt,S[1]=ce,S[2]=xe,S[3]=zt,B.clearBufferiv(B.COLOR,0,S))}else Q|=B.COLOR_BUFFER_BIT}k&&(Q|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ot&&(Q|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&B.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),D=A},this.dispose=function(){e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),I.dispose(),K.dispose(),G.dispose(),$t.dispose(),kt.dispose(),P.dispose(),ft.dispose(),W.dispose(),dt.dispose(),It.dispose(),ut.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",jh),gt.removeEventListener("sessionend",tu),cs.stop()};function Ut(A){A.preventDefault(),lh("WebGLRenderer: Context Lost."),L=!0}function Qt(){lh("WebGLRenderer: Context Restored."),L=!1;let A=ge.autoReset,k=at.enabled,ot=at.autoUpdate,Q=at.needsUpdate,nt=at.type;qt(),ge.autoReset=A,at.enabled=k,at.autoUpdate=ot,at.needsUpdate=Q,at.type=nt}function Nt(A){ie("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ye(A){let k=A.target;k.removeEventListener("dispose",ye),De(k)}function De(A){ei(A),kt.remove(A)}function ei(A){let k=kt.get(A).programs;k!==void 0&&(k.forEach(function(ot){ut.releaseProgram(ot)}),A.isShaderMaterial&&ut.releaseShaderCache(A))}this.renderBufferDirect=function(A,k,ot,Q,nt,Lt){k===null&&(k=Vt);let Wt=nt.isMesh&&nt.matrixWorld.determinantAffine()<0,Pt=Sp(A,k,ot,Q,nt);wt.setMaterial(Q,Wt);let zt=ot.index,Jt=1;if(Q.wireframe===!0){if(zt=W.getWireframeAttribute(ot),zt===void 0)return;Jt=2}let ce=ot.drawRange,xe=ot.attributes.position,Xt=ce.start*Jt,_e=(ce.start+ce.count)*Jt;Lt!==null&&(Xt=Math.max(Xt,Lt.start*Jt),_e=Math.min(_e,(Lt.start+Lt.count)*Jt)),zt!==null?(Xt=Math.max(Xt,0),_e=Math.min(_e,zt.count)):xe!=null&&(Xt=Math.max(Xt,0),_e=Math.min(_e,xe.count));let Ke=_e-Xt;if(Ke<0||Ke===1/0)return;dt.setup(nt,Q,Pt,ot,zt);let Ue,Le=j;if(zt!==null&&(Ue=w.get(zt),Le=rt,Le.setIndex(Ue)),nt.isMesh)Q.wireframe===!0?(wt.setLineWidth(Q.wireframeLinewidth*Ht()),Le.setMode(B.LINES)):Le.setMode(B.TRIANGLES);else if(nt.isLine){let _n=Q.linewidth;_n===void 0&&(_n=1),wt.setLineWidth(_n*Ht()),nt.isLineSegments?Le.setMode(B.LINES):nt.isLineLoop?Le.setMode(B.LINE_LOOP):Le.setMode(B.LINE_STRIP)}else nt.isPoints?Le.setMode(B.POINTS):nt.isSprite&&Le.setMode(B.TRIANGLES);if(nt.isBatchedMesh)if(te.get("WEBGL_multi_draw"))Le.renderMultiDraw(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount);else{let _n=nt._multiDrawStarts,Yt=nt._multiDrawCounts,Rn=nt._multiDrawCount,Ae=zt?w.get(zt).bytesPerElement:1,hs=kt.get(Q).currentProgram.getUniforms();for(let vn=0;vn<Rn;vn++)hs.setValue(B,"_gl_DrawID",vn),Le.render(_n[vn]/Ae,Yt[vn])}else if(nt.isInstancedMesh)Le.renderInstances(Xt,Ke,nt.count);else if(ot.isInstancedBufferGeometry){let _n=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,Yt=Math.min(ot.instanceCount,_n);Le.renderInstances(Xt,Ke,Yt)}else Le.render(Xt,Ke)};function Qh(A,k,ot,Q){D!==null&&A.isNodeMaterial&&D.setObject(Q,A),tt===!0&&q.setState(A,ot,!1),A.transparent===!0&&A.side===Ce&&A.forceSinglePass===!1?(A.side=Ze,A.needsUpdate=!0,yr(A,k,Q),A.side=Vn,A.needsUpdate=!0,yr(A,k,Q),A.side=Ce):yr(A,k,Q)}this.compile=function(A,k,ot=null){ot===null&&(ot=A),D!==null&&D.renderStart(A,k,ot),E=G.get(ot),E.init(k),M.push(E),ot.traverseVisible(function(nt){nt.isLight&&nt.layers.test(k.layers)&&(E.pushLight(nt),nt.castShadow&&E.pushShadow(nt))}),A!==ot&&A.traverseVisible(function(nt){nt.isLight&&nt.layers.test(k.layers)&&(E.pushLight(nt),nt.castShadow&&E.pushShadow(nt))}),E.setupLights(),D!==null&&D.updateLights(E.state.lightsArray),lt=this.localClippingEnabled,tt=q.init(this.clippingPlanes,lt),tt===!0&&q.setGlobalState(this.clippingPlanes,k),D!==null&&at.render(E.state.shadowsArray,ot,k);let Q=new Set;return A.traverse(function(nt){if(!(nt.isMesh||nt.isPoints||nt.isLine||nt.isSprite))return;let Lt=nt.material;if(Lt)if(Array.isArray(Lt))for(let Wt=0;Wt<Lt.length;Wt++){let Pt=Lt[Wt];Qh(Pt,ot,k,nt),Q.add(Pt)}else Qh(Lt,ot,k,nt),Q.add(Lt)}),E=M.pop(),D!==null&&D.renderEnd(),Q},this.compileAsync=function(A,k,ot=null){let Q=this.compile(A,k,ot);return new Promise(nt=>{function Lt(){if(Q.forEach(function(Wt){let zt=kt.get(Wt).currentProgram;(zt===void 0||zt.isReady())&&Q.delete(Wt)}),Q.size===0){nt(A);return}setTimeout(Lt,10)}te.get("KHR_parallel_shader_compile")!==null?Lt():setTimeout(Lt,10)})};let ec=null;function yp(A){ec&&ec(A)}function jh(){cs.stop()}function tu(){cs.start()}let cs=new sf;cs.setAnimationLoop(yp),typeof self<"u"&&cs.setContext(self),this.setAnimationLoop=function(A){ec=A,gt.setAnimationLoop(A),A===null?cs.stop():cs.start()},gt.addEventListener("sessionstart",jh),gt.addEventListener("sessionend",tu),this.render=function(A,k){if(k!==void 0&&k.isCamera!==!0){ie("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;D!==null&&D.renderStart(A,k);let ot=gt.enabled===!0&&gt.isPresenting===!0,Q=T!==null&&(et===null||ot)&&T.begin(R,et);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(k),k=gt.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,k,et),E=G.get(A,M.length),E.init(k),E.state.textureUnits=$t.getTextureUnits(),M.push(E),ht.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?X.setFromArrayCamera(k):N.setFromProjectionMatrix(ht,Xn,k.reversedDepth),lt=this.localClippingEnabled,tt=q.init(this.clippingPlanes,lt),b=K.get(A,_.length),b.init(),_.push(b),this.info.render.frame++,gt.enabled===!0&&gt.isPresenting===!0){let Wt=R.xr.getDepthSensingMesh();Wt!==null&&nc(Wt,k,-1/0,R.sortObjects)}nc(A,k,0,R.sortObjects),b.finish(),D!==null&&D.updateLights(E.state.lightsArray),R.sortObjects===!0&&b.sort(Rt,ne),Bt=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,Bt&&I.addToRenderList(b,A),this.info.autoReset===!0&&this.info.reset(),tt===!0&&q.beginShadows();let nt=E.state.shadowsArray;if(at.render(nt,A,k),tt===!0&&q.endShadows(),(Q&&T.hasRenderPass())===!1){let Wt=b.opaque,Pt=b.transmissive;if(E.setupLights(),k.isArrayCamera){let zt=k.cameras;if(Pt.length>0)for(let Jt=0,ce=zt.length;Jt<ce;Jt++){let xe=zt[Jt];nu(Wt,Pt,A,xe)}Bt&&I.render(A);for(let Jt=0,ce=zt.length;Jt<ce;Jt++){let xe=zt[Jt];eu(b,A,xe,xe.viewport)}}else Pt.length>0&&nu(Wt,Pt,A,k),Bt&&I.render(A),eu(b,A,k)}et!==null&&U===0&&($t.updateMultisampleRenderTarget(et),$t.updateRenderTargetMipmap(et)),Q&&T.end(R),A.isScene===!0&&A.onAfterRender(R,A,k),dt.resetDefaultState(),Y=-1,$=null,M.pop(),M.length>0?(E=M[M.length-1],$t.setTextureUnits(E.state.textureUnits),tt===!0&&q.setGlobalState(R.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?b=_[_.length-1]:b=null,D!==null&&D.renderEnd()};function nc(A,k,ot,Q){if(A.visible===!1)return;if(A.layers.test(k.layers)){if(A.isGroup)ot=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(k);else if(A.isLight)E.pushLight(A),A.castShadow&&E.pushShadow(A);else if(A.isSprite){let Wt=k.isArrayCamera?X:N;if(!A.frustumCulled||A.intersectsFrustum(Wt)){Q&&vt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ht);let Pt=ft.update(A),zt=A.material;zt.visible&&b.push(A,Pt,zt,ot,vt.z,null,k)}}else if(A.isMesh||A.isLine||A.isPoints){let Wt=k.isArrayCamera?X:N;if(!A.frustumCulled||A.intersectsFrustum(Wt)){let Pt=ft.update(A),zt=A.material;if(Q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),vt.copy(A.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),vt.copy(Pt.boundingSphere.center)),vt.applyMatrix4(A.matrixWorld).applyMatrix4(ht)),Array.isArray(zt)){let Jt=Pt.groups;for(let ce=0,xe=Jt.length;ce<xe;ce++){let Xt=Jt[ce],_e=zt[Xt.materialIndex];_e&&_e.visible&&b.push(A,Pt,_e,ot,vt.z,Xt,k)}}else zt.visible&&b.push(A,Pt,zt,ot,vt.z,null,k)}}}let Lt=A.children;for(let Wt=0,Pt=Lt.length;Wt<Pt;Wt++)nc(Lt[Wt],k,ot,Q)}function eu(A,k,ot,Q){let{opaque:nt,transmissive:Lt,transparent:Wt}=A;E.setupLightsView(ot),tt===!0&&q.setGlobalState(R.clippingPlanes,ot),Q&&wt.viewport(Z.copy(Q)),nt.length>0&&zo(nt,k,ot),Lt.length>0&&zo(Lt,k,ot),Wt.length>0&&zo(Wt,k,ot),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function nu(A,k,ot,Q){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[Q.id]===void 0){let Xt=te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[Q.id]=new Hn(1,1,{generateMipmaps:!0,type:Xt?di:Nn,minFilter:Vi,samples:Math.max(4,de.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ve.workingColorSpace})}let Lt=E.state.transmissionRenderTarget[Q.id],Wt=Q.viewport||Z;Lt.setSize(Wt.z*R.transmissionResolutionScale,Wt.w*R.transmissionResolutionScale);let Pt=R.getRenderTarget(),zt=R.getActiveCubeFace(),Jt=R.getActiveMipmapLevel();R.setRenderTarget(Lt),R.getClearColor(st),Mt=R.getClearAlpha(),Mt<1&&R.setClearColor(16777215,.5),R.clear(),Bt&&I.render(ot);let ce=R.toneMapping;R.toneMapping=Zn;let xe=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),E.setupLightsView(Q),tt===!0&&q.setGlobalState(R.clippingPlanes,Q),zo(A,ot,Q),$t.updateMultisampleRenderTarget(Lt),$t.updateRenderTargetMipmap(Lt),te.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let _e=0,Ke=k.length;_e<Ke;_e++){let Ue=k[_e],{object:Le,geometry:_n,material:Yt,group:Rn}=Ue;if(Yt.side===Ce&&Le.layers.test(Q.layers)){let Ae=Yt.side;Yt.side=Ze,Yt.needsUpdate=!0,iu(Le,ot,Q,_n,Yt,Rn),Yt.side=Ae,Yt.needsUpdate=!0,Xt=!0}}Xt===!0&&($t.updateMultisampleRenderTarget(Lt),$t.updateRenderTargetMipmap(Lt))}R.setRenderTarget(Pt,zt,Jt),R.setClearColor(st,Mt),xe!==void 0&&(Q.viewport=xe),R.toneMapping=ce}function zo(A,k,ot){let Q=k.isScene===!0?k.overrideMaterial:null;for(let nt=0,Lt=A.length;nt<Lt;nt++){let Wt=A[nt],{object:Pt,geometry:zt,group:Jt}=Wt,ce=Wt.material;ce.allowOverride===!0&&Q!==null&&(ce=Q),Pt.layers.test(ot.layers)&&iu(Pt,k,ot,zt,ce,Jt)}}function iu(A,k,ot,Q,nt,Lt){D!==null&&nt.isNodeMaterial&&D.setObject(A,nt),A.onBeforeRender(R,k,ot,Q,nt,Lt),A.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),nt.onBeforeRender(R,k,ot,Q,A,Lt),nt.transparent===!0&&nt.side===Ce&&nt.forceSinglePass===!1?(nt.side=Ze,nt.needsUpdate=!0,R.renderBufferDirect(ot,k,Q,nt,A,Lt),nt.side=Vn,nt.needsUpdate=!0,R.renderBufferDirect(ot,k,Q,nt,A,Lt),nt.side=Ce):R.renderBufferDirect(ot,k,Q,nt,A,Lt),A.onAfterRender(R,k,ot,Q,nt,Lt)}function su(A){let k=0;for(let ot of A)ot.texture!==null&&k++;return k}function yr(A,k,ot){k.isScene!==!0&&(k=Vt);let Q=kt.get(A),nt=E.state.lights,Lt=E.state.shadowsArray,Wt=nt.state.version,Pt=ut.getParameters(A,nt.state,Lt,k,ot,E.state.lightProbeGridArray),zt=ut.getProgramCacheKey(Pt),Jt=Q.programs;Q.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?k.environment:null,Q.fog=k.fog;let ce=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Q.envMap=P.get(A.envMap||Q.environment,ce),Q.envMapRotation=Q.environment!==null&&A.envMap===null?k.environmentRotation:A.envMapRotation,Jt===void 0&&(A.addEventListener("dispose",ye),Jt=new Map,Q.programs=Jt,Q.programVariants=new Map);let xe=Jt.get(zt);if(xe!==void 0){if(Q.currentProgram===xe&&Q.lightsStateVersion===Wt)return ou(A,Pt),xe}else Pt.uniforms=ut.getUniforms(A),D!==null&&A.isNodeMaterial&&D.build(A,ot,Pt),A.onBeforeCompile(Pt,R),xe=ut.acquireProgram(Pt,zt),Jt.set(zt,xe),Q.uniforms=Pt.uniforms;let Xt=Q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Xt.clippingPlanes=q.uniform),ou(A,Pt),Q.needsLights=Ep(A),Q.lightsStateVersion=Wt,Q.needsLights&&(Xt.ambientLightColor.value=nt.state.ambient,Xt.lightProbe.value=nt.state.probe,Xt.sunLights.value=nt.state.sun,Xt.sunLightShadows.value=nt.state.sunShadow,Xt.directionalLights.value=nt.state.directional,Xt.directionalLightShadows.value=nt.state.directionalShadow,Xt.spotLights.value=nt.state.spot,Xt.spotLightShadows.value=nt.state.spotShadow,Xt.rectAreaLights.value=nt.state.rectArea,Xt.ltc_1.value=nt.state.rectAreaLTC1,Xt.ltc_2.value=nt.state.rectAreaLTC2,Xt.pointLights.value=nt.state.point,Xt.pointLightShadows.value=nt.state.pointShadow,Xt.hemisphereLights.value=nt.state.hemi,Xt.sunShadowMatrix.value=nt.state.sunShadowMatrix,Xt.sunShadowCascade.value=nt.state.sunShadowCascade,Xt.directionalShadowMatrix.value=nt.state.directionalShadowMatrix,Xt.spotLightMatrix.value=nt.state.spotLightMatrix,Xt.spotLightMap.value=nt.state.spotLightMap,Xt.pointShadowMatrix.value=nt.state.pointShadowMatrix),Q.numLightProbeGrids=su(E.state.lightProbeGridArray),Q.currentProgram=xe,Q.uniformsList=null,xe}function Mp(A,k,ot,Q,nt){let Lt=kt.get(A),Wt=Lt.currentProgram.id+","+Q+","+nt,Pt=Lt.programVariants.get(Wt);return Pt===void 0?(Pt=yr(A,k,ot),Lt.programVariants.set(Wt,Pt)):(Lt.currentProgram=Pt,Lt.uniformsList=null,Lt.outputColorSpace=Q,Lt.toneMapping=nt),Pt}function ru(A){if(A.uniformsList===null){let k=A.currentProgram.getUniforms();A.uniformsList=fr.seqWithValue(k.seq,A.uniforms)}return A.uniformsList}function ou(A,k){let ot=kt.get(A);ot.outputColorSpace=k.outputColorSpace,ot.batching=k.batching,ot.batchingColor=k.batchingColor,ot.instancing=k.instancing,ot.instancingColor=k.instancingColor,ot.instancingMorph=k.instancingMorph,ot.skinning=k.skinning,ot.morphTargets=k.morphTargets,ot.morphNormals=k.morphNormals,ot.morphColors=k.morphColors,ot.morphTargetsCount=k.morphTargetsCount,ot.numClippingPlanes=k.numClippingPlanes,ot.numIntersection=k.numClipIntersection,ot.vertexAlphas=k.vertexAlphas,ot.vertexTangents=k.vertexTangents,ot.toneMapping=k.toneMapping}function Sp(A,k,ot,Q,nt){k.isScene!==!0&&(k=Vt),$t.resetTextureUnits();let Lt=k.fog,Wt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?k.environment:null,Pt=et===null?R.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:ve.workingColorSpace,zt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Jt=P.get(Q.envMap||Wt,zt),ce=Q.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,xe=!!ot.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Xt=!!ot.morphAttributes.position,_e=!!ot.morphAttributes.normal,Ke=!!ot.morphAttributes.color,Ue=Zn;Q.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(Ue=R.toneMapping);let Le=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,_n=Le!==void 0?Le.length:0,Yt=kt.get(Q),Rn=E.state.lights;if(tt===!0&&(lt===!0||A!==$)){let qe=A===$&&Q.id===Y;q.setState(Q,A,qe)}let Ae=!1,hs=!1;Q.version===Yt.__version?Yt.needsLights&&Yt.lightsStateVersion!==Rn.state.version||nt.isBatchedMesh&&Yt.batching===!1||!nt.isBatchedMesh&&Yt.batching===!0||nt.isBatchedMesh&&Yt.batchingColor===!0&&nt._colorsTexture===null||nt.isBatchedMesh&&Yt.batchingColor===!1&&nt._colorsTexture!==null||nt.isInstancedMesh&&Yt.instancing===!1||!nt.isInstancedMesh&&Yt.instancing===!0||nt.isSkinnedMesh&&Yt.skinning===!1||!nt.isSkinnedMesh&&Yt.skinning===!0||nt.isInstancedMesh&&Yt.instancingColor===!0&&nt.instanceColor===null||nt.isInstancedMesh&&Yt.instancingColor===!1&&nt.instanceColor!==null||nt.isInstancedMesh&&Yt.instancingMorph===!0&&nt.morphTexture===null||nt.isInstancedMesh&&Yt.instancingMorph===!1&&nt.morphTexture!==null||Yt.envMap!==Jt||Q.fog===!0&&Yt.fog!==Lt||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==q.numPlanes||Yt.numIntersection!==q.numIntersection)||Yt.vertexAlphas!==ce||Yt.vertexTangents!==xe||Yt.morphTargets!==Xt||Yt.morphNormals!==_e||Yt.morphColors!==Ke||Yt.morphTargetsCount!==_n||Yt.numLightProbeGrids!==su(E.state.lightProbeGridArray)?Ae=!0:(Yt.outputColorSpace!==Pt||Yt.toneMapping!==Ue)&&(hs=!0):(Ae=!0,Yt.__version=Q.version);let vn=Yt.currentProgram;(Ae===!0||hs===!0)&&(vn=hs===!0?Mp(Q,k,nt,Pt,Ue):yr(Q,k,nt),D&&Q.isNodeMaterial&&D.onUpdateProgram(Q,vn,Yt));let Ho=!1,Xi=!1,us=!1,be=vn.getUniforms(),fn=Yt.uniforms;if(wt.useProgram(vn.program)&&(Ho=!0,Xi=!0,us=!0),Q.id!==Y&&(Y=Q.id,Xi=!0),Ho||$!==A){wt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),be.setValue(B,"projectionMatrix",A.projectionMatrix),be.setValue(B,"viewMatrix",A.matrixWorldInverse);let an=be.map.cameraPosition;an!==void 0&&an.setValue(B,Tt.setFromMatrixPosition(A.matrixWorld)),de.logarithmicDepthBuffer&&be.setValue(B,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&be.setValue(B,"isOrthographic",A.isOrthographicCamera===!0),$!==A&&($=A,Xi=!0,us=!0)}if(Yt.needsLights&&(Rn.state.sunShadowMap.length>0&&be.setValue(B,"sunShadowMap",Rn.state.sunShadowMap,$t),Rn.state.directionalShadowMap.length>0&&be.setValue(B,"directionalShadowMap",Rn.state.directionalShadowMap,$t),Rn.state.spotShadowMap.length>0&&be.setValue(B,"spotShadowMap",Rn.state.spotShadowMap,$t),Rn.state.pointShadowMap.length>0&&be.setValue(B,"pointShadowMap",Rn.state.pointShadowMap,$t)),nt.isSkinnedMesh){be.setOptional(B,nt,"bindMatrix"),be.setOptional(B,nt,"bindMatrixInverse");let qe=nt.skeleton;qe&&(qe.boneTexture===null&&qe.computeBoneTexture(),be.setValue(B,"boneTexture",qe.boneTexture,$t))}nt.isBatchedMesh&&(be.setOptional(B,nt,"batchingTexture"),be.setValue(B,"batchingTexture",nt._matricesTexture,$t),be.setOptional(B,nt,"batchingIdTexture"),be.setValue(B,"batchingIdTexture",nt._indirectTexture,$t),be.setOptional(B,nt,"batchingColorTexture"),nt._colorsTexture!==null&&be.setValue(B,"batchingColorTexture",nt._colorsTexture,$t));let ni=ot.morphAttributes;if((ni.position!==void 0||ni.normal!==void 0||ni.color!==void 0)&&it.update(nt,ot,vn),(Xi||Yt.receiveShadow!==nt.receiveShadow)&&(Yt.receiveShadow=nt.receiveShadow,be.setValue(B,"receiveShadow",nt.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&k.environment!==null&&(fn.envMapIntensity.value=k.environmentIntensity),fn.dfgLUT!==void 0&&(fn.dfgLUT.value=B_()),Xi){if(be.setValue(B,"toneMappingExposure",R.toneMappingExposure),Yt.needsLights&&bp(fn,us),Lt&&Q.fog===!0&&z.refreshFogUniforms(fn,Lt),z.refreshMaterialUniforms(fn,Q,yt,Ct,E.state.transmissionRenderTarget[A.id]),Yt.needsLights&&Yt.numLightProbeGrids>0){let qe=v,an=0;for(let Ii of E.state.lightProbeGridArray)Ii.texture!==null&&(qe.textures[an]=Ii.texture,qe.min[an]=Ii.boundingBox.min,qe.max[an]=Ii.boundingBox.max,qe.resolution[an]=Ii.resolution,an++);for(let Ii in qe)qe[Ii].length=an;fn.probesSH.value=qe.textures,fn.probesMin.value=qe.min,fn.probesMax.value=qe.max,fn.probesResolution.value=qe.resolution}fr.upload(B,ru(Yt),fn,$t)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(fr.upload(B,ru(Yt),fn,$t),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&be.setValue(B,"center",nt.center),be.setValue(B,"modelViewMatrix",nt.modelViewMatrix),be.setValue(B,"normalMatrix",nt.normalMatrix),be.setValue(B,"modelMatrix",nt.matrixWorld),Q.uniformsGroups!==void 0){let qe=Q.uniformsGroups;for(let an=0,Ii=qe.length;an<Ii;an++){let lu=qe[an];It.update(lu,vn),It.bind(lu,vn)}}return vn}function bp(A,k){A.ambientLightColor.needsUpdate=k,A.lightProbe.needsUpdate=k,A.sunLights.needsUpdate=k,A.sunLightShadows.needsUpdate=k,A.directionalLights.needsUpdate=k,A.directionalLightShadows.needsUpdate=k,A.pointLights.needsUpdate=k,A.pointLightShadows.needsUpdate=k,A.spotLights.needsUpdate=k,A.spotLightShadows.needsUpdate=k,A.rectAreaLights.needsUpdate=k,A.hemisphereLights.needsUpdate=k}function Ep(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return et},this.setRenderTargetTextures=function(A,k,ot){let Q=kt.get(A);Q.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),kt.get(A.texture).__webglTexture=k,kt.get(A.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:ot,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,k){let ot=kt.get(A);ot.__webglFramebuffer=k,ot.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(A,k=0,ot=0){et=A,V=k,U=ot;let Q=null,nt=!1,Lt=!1;if(A){let Pt=kt.get(A);if(Pt.__useDefaultFramebuffer!==void 0){wt.bindFramebuffer(B.FRAMEBUFFER,Pt.__webglFramebuffer),Z.copy(A.viewport),pt.copy(A.scissor),Et=A.scissorTest,wt.viewport(Z),wt.scissor(pt),wt.setScissorTest(Et),Y=-1;return}else if(Pt.__webglFramebuffer===void 0)$t.setupRenderTarget(A);else if(Pt.__hasExternalTextures)$t.rebindTextures(A,kt.get(A.texture).__webglTexture,kt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let ce=A.depthTexture;if(Pt.__boundDepthTexture!==ce){if(ce!==null&&kt.has(ce)&&(A.width!==ce.image.width||A.height!==ce.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$t.setupDepthRenderbuffer(A)}}let zt=A.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(Lt=!0);let Jt=kt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Jt[k])?Q=Jt[k][ot]:Q=Jt[k],nt=!0):A.samples>0&&$t.useMultisampledRTT(A)===!1?Q=kt.get(A).__webglMultisampledFramebuffer:Array.isArray(Jt)?Q=Jt[ot]:Q=Jt,Z.copy(A.viewport),pt.copy(A.scissor),Et=A.scissorTest}else Z.copy(xt).multiplyScalar(yt).floor(),pt.copy(At).multiplyScalar(yt).floor(),Et=Dt;if(ot!==0&&(Q=O),wt.bindFramebuffer(B.FRAMEBUFFER,Q)&&wt.drawBuffers(A,Q),wt.viewport(Z),wt.scissor(pt),wt.setScissorTest(Et),nt){let Pt=kt.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+k,Pt.__webglTexture,ot)}else if(Lt){let Pt=k;for(let zt=0;zt<A.textures.length;zt++){let Jt=kt.get(A.textures[zt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+zt,Jt.__webglTexture,ot,Pt)}}else if(A!==null&&ot!==0){let Pt=kt.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Pt.__webglTexture,ot)}Y=-1};function au(A){let k=kt.get(A);return(k.__readFormat!==A.format||k.__readType!==A.type)&&(k.__readFormat=A.format,k.__readType=A.type,k.__formatReadable=de.textureFormatReadable(A.format),k.__typeReadable=de.textureTypeReadable(A.type)),k}this.readRenderTargetPixels=function(A,k,ot,Q,nt,Lt,Wt,Pt=0){if(!(A&&A.isWebGLRenderTarget)){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=kt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Wt!==void 0&&(zt=zt[Wt],Array.isArray(zt)&&(zt=zt[0])),zt){wt.bindFramebuffer(B.FRAMEBUFFER,zt);try{let Jt=A.textures[Pt],ce=Jt.format,xe=Jt.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Pt);let Xt=au(Jt);if(Xt.__formatReadable===!1){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xt.__typeReadable===!1){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=A.width-Q&&ot>=0&&ot<=A.height-nt&&B.readPixels(k,ot,Q,nt,ct.convert(ce),ct.convert(xe),Lt)}finally{let Jt=et!==null?kt.get(et).__webglFramebuffer:null;wt.bindFramebuffer(B.FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(A,k,ot,Q,nt,Lt,Wt,Pt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=kt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Wt!==void 0&&(zt=zt[Wt],Array.isArray(zt)&&(zt=zt[0])),zt)if(k>=0&&k<=A.width-Q&&ot>=0&&ot<=A.height-nt){wt.bindFramebuffer(B.FRAMEBUFFER,zt);let Jt=A.textures[Pt],ce=Jt.format,xe=Jt.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Pt);let Xt=au(Jt);if(Xt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _e=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,_e),B.bufferData(B.PIXEL_PACK_BUFFER,Lt.byteLength,B.STREAM_READ),B.readPixels(k,ot,Q,nt,ct.convert(ce),ct.convert(xe),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let Ke=et!==null?kt.get(et).__webglFramebuffer:null;wt.bindFramebuffer(B.FRAMEBUFFER,Ke);let Ue=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Ed(B,Ue,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,_e),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Lt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(_e),B.deleteSync(Ue),Lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,k=null,ot=0){let Q=Math.pow(2,-ot),nt=Math.floor(A.image.width*Q),Lt=Math.floor(A.image.height*Q),Wt=k!==null?k.x:0,Pt=k!==null?k.y:0;$t.setTexture2D(A,0),B.copyTexSubImage2D(B.TEXTURE_2D,ot,0,0,Wt,Pt,nt,Lt),wt.unbindTexture()},this.copyTextureToTexture=function(A,k,ot=null,Q=null,nt=0,Lt=0){let Wt,Pt,zt,Jt,ce,xe,Xt,_e,Ke,Ue=A.isCompressedTexture?A.mipmaps[Lt]:A.image;if(ot!==null)Wt=ot.max.x-ot.min.x,Pt=ot.max.y-ot.min.y,zt=ot.isBox3?ot.max.z-ot.min.z:1,Jt=ot.min.x,ce=ot.min.y,xe=ot.isBox3?ot.min.z:0;else{let be=Math.pow(2,-nt);Wt=Math.floor(Ue.width*be),Pt=Math.floor(Ue.height*be),A.isDataArrayTexture?zt=Ue.depth:A.isData3DTexture?zt=Math.floor(Ue.depth*be):zt=1,Jt=0,ce=0,xe=0}Q!==null?(Xt=Q.x,_e=Q.y,Ke=Q.z):(Xt=0,_e=0,Ke=0);let Le=ct.convert(k.format),_n=ct.convert(k.type),Yt;k.isData3DTexture?($t.setTexture3D(k,0),Yt=B.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?($t.setTexture2DArray(k,0),Yt=B.TEXTURE_2D_ARRAY):($t.setTexture2D(k,0),Yt=B.TEXTURE_2D),wt.activeTexture(B.TEXTURE0),wt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,k.flipY),wt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),wt.pixelStorei(B.UNPACK_ALIGNMENT,k.unpackAlignment);let Rn=wt.getParameter(B.UNPACK_ROW_LENGTH),Ae=wt.getParameter(B.UNPACK_IMAGE_HEIGHT),hs=wt.getParameter(B.UNPACK_SKIP_PIXELS),vn=wt.getParameter(B.UNPACK_SKIP_ROWS),Ho=wt.getParameter(B.UNPACK_SKIP_IMAGES);wt.pixelStorei(B.UNPACK_ROW_LENGTH,Ue.width),wt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ue.height),wt.pixelStorei(B.UNPACK_SKIP_PIXELS,Jt),wt.pixelStorei(B.UNPACK_SKIP_ROWS,ce),wt.pixelStorei(B.UNPACK_SKIP_IMAGES,xe);let Xi=A.isDataArrayTexture||A.isData3DTexture,us=k.isDataArrayTexture||k.isData3DTexture;if(A.isDepthTexture){let be=kt.get(A),fn=kt.get(k),ni=kt.get(be.__renderTarget),qe=kt.get(fn.__renderTarget);wt.bindFramebuffer(B.READ_FRAMEBUFFER,ni.__webglFramebuffer),wt.bindFramebuffer(B.DRAW_FRAMEBUFFER,qe.__webglFramebuffer);for(let an=0;an<zt;an++)Xi&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,kt.get(A).__webglTexture,nt,xe+an),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,kt.get(k).__webglTexture,Lt,Ke+an)),B.blitFramebuffer(Jt,ce,Jt+Wt,ce+Pt,Xt,_e,Xt+Wt,_e+Pt,B.DEPTH_BUFFER_BIT,B.NEAREST);wt.bindFramebuffer(B.READ_FRAMEBUFFER,null),wt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(nt!==0||A.isRenderTargetTexture||kt.has(A)){let be=kt.get(A),fn=kt.get(k);wt.bindFramebuffer(B.READ_FRAMEBUFFER,C),wt.bindFramebuffer(B.DRAW_FRAMEBUFFER,H);for(let ni=0;ni<zt;ni++)Xi?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,be.__webglTexture,nt,xe+ni):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,be.__webglTexture,nt),us?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,fn.__webglTexture,Lt,Ke+ni):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,fn.__webglTexture,Lt),nt!==0?B.blitFramebuffer(Jt,ce,Jt+Wt,ce+Pt,Xt,_e,Xt+Wt,_e+Pt,B.COLOR_BUFFER_BIT,B.NEAREST):us?B.copyTexSubImage3D(Yt,Lt,Xt,_e,Ke+ni,Jt,ce,Wt,Pt):B.copyTexSubImage2D(Yt,Lt,Xt,_e,Jt,ce,Wt,Pt);wt.bindFramebuffer(B.READ_FRAMEBUFFER,null),wt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else us?A.isDataTexture||A.isData3DTexture?B.texSubImage3D(Yt,Lt,Xt,_e,Ke,Wt,Pt,zt,Le,_n,Ue.data):k.isCompressedArrayTexture?B.compressedTexSubImage3D(Yt,Lt,Xt,_e,Ke,Wt,Pt,zt,Le,Ue.data):B.texSubImage3D(Yt,Lt,Xt,_e,Ke,Wt,Pt,zt,Le,_n,Ue):A.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Lt,Xt,_e,Wt,Pt,Le,_n,Ue.data):A.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Lt,Xt,_e,Ue.width,Ue.height,Le,Ue.data):B.texSubImage2D(B.TEXTURE_2D,Lt,Xt,_e,Wt,Pt,Le,_n,Ue);wt.pixelStorei(B.UNPACK_ROW_LENGTH,Rn),wt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ae),wt.pixelStorei(B.UNPACK_SKIP_PIXELS,hs),wt.pixelStorei(B.UNPACK_SKIP_ROWS,vn),wt.pixelStorei(B.UNPACK_SKIP_IMAGES,Ho),Lt===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&B.generateMipmap(Yt),wt.unbindTexture()},this.initRenderTarget=function(A){kt.get(A).__webglFramebuffer===void 0&&$t.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?$t.setTextureCube(A,0):A.isData3DTexture?$t.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?$t.setTexture2DArray(A,0):$t.setTexture2D(A,0),wt.unbindTexture()},this.resetState=function(){V=0,U=0,et=null,wt.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}};var mf="1.3.30";function _f(i,t,e){return Math.max(i,Math.min(t,e))}function z_(i,t,e){return(1-e)*i+e*t}function H_(i,t,e,n){return z_(i,t,1-Math.exp(-e*n))}function k_(i,t){return(i%t+t)%t}var G_=.05,V_=class{isRunning=!1;value=0;from=0;to=0;currentTime=0;lerp;duration;easing;onUpdate;advance(i){if(!this.isRunning)return;let t=!1;if(this.duration&&this.easing){this.currentTime+=i;let e=_f(0,this.currentTime/this.duration,1);t=e>=1;let n=t?1:this.easing(e);this.value=this.from+(this.to-this.from)*n}else this.lerp?(this.value=H_(this.value,this.to,this.lerp*60,i),Math.abs(this.to-this.value)<G_&&(this.value=this.to,t=!0)):(this.value=this.to,t=!0);t&&this.stop(),this.onUpdate?.(this.value,t)}stop(){this.isRunning=!1}fromTo(i,t,{lerp:e,duration:n,easing:s,onStart:r,onUpdate:o}){this.from=this.value=i,this.to=t,this.lerp=e,this.duration=n,this.easing=s,this.currentTime=0,this.isRunning=!0,r?.(),this.onUpdate=o}};function W_(i,t){let e;return function(...n){clearTimeout(e),e=setTimeout(()=>{e=void 0,i.apply(this,n)},t)}}var q_=class{wrapper;content;width=0;height=0;scrollHeight=0;scrollWidth=0;debouncedResize;wrapperResizeObserver;contentResizeObserver;constructor(i,t,{autoResize:e=!0,debounce:n=250}={}){this.wrapper=i,this.content=t,e&&(this.debouncedResize=W_(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}resize=()=>{this.onWrapperResize(),this.onContentResize()};onWrapperResize=()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)};onContentResize=()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)};get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},vf=class{events={};emit(i,...t){let e=this.events[i]||[];for(let n=0,s=e.length;n<s;n++)e[n]?.(...t)}on(i,t){return this.events[i]?this.events[i].push(t):this.events[i]=[t],()=>{this.events[i]=this.events[i]?.filter(e=>t!==e)}}off(i,t){this.events[i]=this.events[i]?.filter(e=>t!==e)}destroy(){this.events={}}},X_=100/6,os={passive:!1};function gf(i,t){return i===1?X_:i===2?t:1}var Y_=class{element;options;touchStart={x:0,y:0};lastDelta={x:0,y:0};window={width:0,height:0};emitter=new vf;constructor(i,t={wheelMultiplier:1,touchMultiplier:1}){this.element=i,this.options=t,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,os),this.element.addEventListener("touchstart",this.onTouchStart,os),this.element.addEventListener("touchmove",this.onTouchMove,os),this.element.addEventListener("touchend",this.onTouchEnd,os)}on(i,t){return this.emitter.on(i,t)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,os),this.element.removeEventListener("touchstart",this.onTouchStart,os),this.element.removeEventListener("touchmove",this.onTouchMove,os),this.element.removeEventListener("touchend",this.onTouchEnd,os)}onTouchStart=i=>{let{clientX:t,clientY:e}=i.targetTouches?i.targetTouches[0]:i;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:i})};onTouchMove=i=>{let{clientX:t,clientY:e}=i.targetTouches?i.targetTouches[0]:i,n=-(t-this.touchStart.x)*this.options.touchMultiplier,s=-(e-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:n,y:s},this.emitter.emit("scroll",{deltaX:n,deltaY:s,event:i})};onTouchEnd=i=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:i})};onWheel=i=>{let{deltaX:t,deltaY:e,deltaMode:n}=i,s=gf(n,this.window.width),r=gf(n,this.window.height);t*=s,e*=r,t*=this.options.wheelMultiplier,e*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:t,deltaY:e,event:i})};onWindowResize=()=>{this.window={width:window.innerWidth,height:window.innerHeight}}},xf=i=>Math.min(1,1.001-2**(-10*i)),Eo=new WeakMap,yf=class Mf{_isScrolling=!1;_isStopped=!1;_isLocked=!1;_isManuallyLocked=!1;_preventNextNativeScrollEvent=!1;_resetVelocityTimeout=null;_rafId=null;_isDraggingSelection=!1;nestedInstances=new Set;_nestedSweepFrame=0;_adopter=null;reducedMotionMediaQuery=window.matchMedia("(prefers-reduced-motion: reduce)");isTouching;isIos;time=0;userData={};lastVelocity=0;velocity=0;direction=0;options;targetScroll;animatedScroll;animate=new V_;emitter=new vf;dimensions;virtualScroll;static get(t){return Eo.get(t)}constructor({wrapper:t=window,content:e=document.documentElement,eventsTarget:n=t,smoothWheel:s=!0,syncTouch:r=!1,syncTouchLerp:o=.075,touchInertiaExponent:a=1.7,duration:l,easing:c,lerp:h=.1,infinite:d=!1,orientation:f="vertical",gestureOrientation:u=f==="horizontal"?"both":"vertical",touchMultiplier:m=1,wheelMultiplier:y=1,autoResize:p=!0,prevent:g,virtualScroll:x,overscroll:S=!0,autoRaf:v=!1,anchors:b=!1,autoToggle:E=!1,allowNestedScroll:_=!1,__experimental__naiveDimensions:M=!1,naiveDimensions:T=M,stopInertiaOnNavigate:R=!1,respectReducedMotion:L=!0}={}){window.lenisVersion=mf,window.lenis||(window.lenis={}),window.lenis.version=mf,f==="horizontal"&&(window.lenis.horizontal=!0),r===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!t||t===document.documentElement)&&(t=window),typeof l=="number"&&typeof c!="function"?c=xf:typeof c=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:t,content:e,eventsTarget:n,smoothWheel:s,syncTouch:r,syncTouchLerp:o,touchInertiaExponent:a,duration:l,easing:c,lerp:h,infinite:d,gestureOrientation:u,orientation:f,touchMultiplier:m,wheelMultiplier:y,autoResize:p,prevent:g,virtualScroll:x,overscroll:S,autoRaf:v,anchors:b,autoToggle:E,allowNestedScroll:_,naiveDimensions:T,stopInertiaOnNavigate:R,respectReducedMotion:L},this.dimensions=new q_(t,e,{autoResize:p}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new Y_(n,{touchMultiplier:m,wheelMultiplier:y}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),Eo.set(this.rootElement,this)}destroy(){for(let t of this.nestedInstances)t.destroy();this.nestedInstances.clear(),Eo.get(this.rootElement)===this&&Eo.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(t,e){return this.emitter.on(t,e)}off(t,e){return this.emitter.off(t,e)}onScrollEnd=t=>{t instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&t.stopPropagation()};dispatchScrollendEvent=()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))};get overflow(){let t=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[t]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}onTransitionEnd=t=>{t.propertyName?.includes("overflow")&&t.target===this.rootElement&&this.checkOverflow()};setScroll(t){this.isHorizontal?this.options.wrapper.scrollTo({left:t,behavior:"instant"}):this.options.wrapper.scrollTo({top:t,behavior:"instant"})}onClick=t=>{let e=t.composedPath().filter(s=>s instanceof HTMLAnchorElement&&s.href).map(s=>new URL(s.href)),n=new URL(window.location.href);if(this.options.anchors){let s=e.find(r=>n.host===r.host&&n.pathname===r.pathname&&r.hash);if(s){let r=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,o=decodeURIComponent(s.hash);this.scrollTo(o,r);return}}if(this.options.stopInertiaOnNavigate&&e.some(s=>n.host===s.host&&n.pathname!==s.pathname)){this.internalReset();return}};onPointerDown=t=>{t.button===1&&this.internalReset()};isTouchOnSelectionHandle(t){let e=window.getSelection();if(!e||e.isCollapsed||e.rangeCount===0)return!1;let n=t.targetTouches[0]??t.changedTouches[0];if(!n)return!1;let s=e.getRangeAt(0).getClientRects();if(s.length===0)return!1;let r=s[0],o=s[s.length-1],a=40,l=Math.hypot(n.clientX-r.left,n.clientY-r.top)<=a,c=Math.hypot(n.clientX-o.right,n.clientY-o.bottom)<=a;return l||c}onVirtualScroll=t=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(t)===!1)return;let{deltaX:e,deltaY:n,event:s}=t;if(this.emitter.emit("virtual-scroll",{deltaX:e,deltaY:n,event:s}),s.ctrlKey||s.lenisStopPropagation)return;let r=s.type.includes("touch"),o=s.type.includes("wheel");if(r&&this.isIos&&(s.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(s)),this._isDraggingSelection)){s.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=s.type==="touchstart"||s.type==="touchmove";let a=e===0&&n===0;if(this.options.syncTouch&&r&&s.type==="touchstart"&&a&&!this.isStopped&&!this.isLocked){this.internalReset();return}let l=this.options.gestureOrientation==="vertical"&&n===0||this.options.gestureOrientation==="horizontal"&&e===0,c=this.options.allowNestedScroll==="smooth";if(a||l&&!c)return;let h=Math.abs(e)>=Math.abs(n)?"horizontal":"vertical";if(this._adopter&&h!==(this.isHorizontal?"horizontal":"vertical"))return;let d=s.composedPath();d=d.slice(0,d.indexOf(this.rootElement));let f=this.options.prevent,u=v=>typeof f=="function"&&f?.(v)||v.hasAttribute?.("data-lenis-prevent")||h==="vertical"&&v.hasAttribute?.("data-lenis-prevent-vertical")||h==="horizontal"&&v.hasAttribute?.("data-lenis-prevent-horizontal")||r&&v.hasAttribute?.("data-lenis-prevent-touch")||o&&v.hasAttribute?.("data-lenis-prevent-wheel"),m=d.find(v=>v instanceof HTMLElement&&(u(v)||this.options.allowNestedScroll&&this.hasNestedScroll(v,{deltaX:e,deltaY:n})));if(m){c&&(o&&this.options.smoothWheel||r&&this.options.syncTouch)&&!d.slice(d.indexOf(m)).some(v=>v instanceof HTMLElement&&u(v))&&this.isNestedAdoptable(m)&&this.adoptNestedScroller(m,t);return}if(l)return;let y=this.options.syncTouch&&r||this.options.smoothWheel&&o,p=!y&&s.type==="touchmove"&&!s.cancelable;if(this.isStopped||this.isLocked&&!p){s.cancelable&&s.preventDefault();return}if(!y){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),s.lenisStopPropagation=!0;return}let g=n;this.options.gestureOrientation==="both"?g=Math.abs(n)>Math.abs(e)?n:e:this.options.gestureOrientation==="horizontal"&&(g=e),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?g:n)>0||this.animatedScroll===this.limit&&(this._adopter?g:n)<0))&&(s.lenisStopPropagation=!0),s.cancelable&&s.preventDefault();let x=r&&this.options.syncTouch,S=r&&s.type==="touchend";S&&(g=Math.sign(g)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+g,{programmatic:!1,...x?{lerp:S?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})};resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}onNativeScroll=()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let t=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-t,this.direction=Math.sign(this.animatedScroll-t),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}};settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}raf=t=>{let e=this.time||t;if(this.time=t,this.animate.advance((t-e)*.001),this.nestedInstances.size>0){for(let n of this.nestedInstances)n.time=e,n.raf(t);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)};get isAnimating(){if(this.animate.isRunning)return!0;for(let t of this.nestedInstances)if(t.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(t=>{this.time=t-1e3/60,this.raf(t)}))}scrollTo(t,{offset:e=0,immediate:n=!1,lock:s=!1,programmatic:r=!0,lerp:o=r?this.options.lerp:void 0,duration:a=r?this.options.duration:void 0,easing:l=r?this.options.easing:void 0,onStart:c,onComplete:h,force:d=!1,userData:f}={}){if(this.prefersReducedMotion&&(r?n=!0:(o=1,a=void 0,l=void 0)),(this.isStopped||this._isLocked)&&!d)return;let u=t,m=e;if(typeof u=="string"&&["top","left","start","#"].includes(u))u=0;else if(typeof u=="string"&&["bottom","right","end"].includes(u))u=this.limit;else{let y=null;if(typeof u=="string"?(y=u.startsWith("#")?document.getElementById(u.slice(1)):document.querySelector(u),y||(u==="#top"?u=0:console.warn("Lenis: Target not found",u))):u instanceof Element&&(y=u),y){if(this.options.wrapper!==window){let b=this.rootElement.getBoundingClientRect();m-=this.isHorizontal?b.left:b.top}let p=y.getBoundingClientRect(),g=getComputedStyle(y),x=this.isHorizontal?Number.parseFloat(g.scrollMarginLeft):Number.parseFloat(g.scrollMarginTop),S=getComputedStyle(this.rootElement),v=this.isHorizontal?Number.parseFloat(S.scrollPaddingLeft):Number.parseFloat(S.scrollPaddingTop);u=(this.isHorizontal?p.left:p.top)+this.animatedScroll-(Number.isNaN(x)?0:x)-(Number.isNaN(v)?0:v)}}if(typeof u=="number"){if(u+=m,this.options.infinite){if(r){this.targetScroll=this.animatedScroll=this.scroll;let y=u-this.animatedScroll;y>this.limit/2?u-=this.limit:y<-this.limit/2&&(u+=this.limit)}}else u=_f(0,u,this.limit);if(u===this.targetScroll){c?.(this),h?.(this);return}if(this.userData=f??{},n){this.animatedScroll=this.targetScroll=u,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}r||(this.targetScroll=u),typeof a=="number"&&typeof l!="function"?l=xf:typeof l=="function"&&typeof a!="number"&&(a=1),this.animate.fromTo(this.animatedScroll,u,{duration:a,easing:l,lerp:o,onStart:()=>{s&&(this.isLocked=!0),this.isScrolling="smooth",c?.(this)},onUpdate:(y,p)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=y-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=y,this.setScroll(this.scroll),r&&(this.targetScroll=y),p||this.emit(),p&&(this.internalReset(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let t of this.nestedInstances)t.rootElement.isConnected||(this.nestedInstances.delete(t),t.destroy())}isNestedAdoptable(t){return!(Eo.has(t)||t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement||t.isContentEditable)}adoptNestedScroller(t,e){let n=getComputedStyle(t),s=["auto","overlay","scroll"].includes(n.overflowX)&&t.scrollWidth>t.clientWidth,r=["auto","overlay","scroll"].includes(n.overflowY)&&t.scrollHeight>t.clientHeight,o=s&&!r?"horizontal":"vertical",a=window.lenis?.horizontal,l=new Mf({wrapper:t,content:t.firstElementChild??t,eventsTarget:t,orientation:o,gestureOrientation:o,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._adopter=this,window.lenis&&(window.lenis.horizontal=a),this.nestedInstances.add(l),e.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(e)}hasNestedScroll(t,{deltaX:e,deltaY:n}){let s=Date.now();t._lenis||(t._lenis={});let r=t._lenis,o,a,l,c,h,d,f,u,m,y;if(s-(r.time??0)>2e3){r.time=Date.now();let _=window.getComputedStyle(t);if(r.computedStyle=_,o=["auto","overlay","scroll"].includes(_.overflowX),a=["auto","overlay","scroll"].includes(_.overflowY),h=["auto"].includes(_.overscrollBehaviorX),d=["auto"].includes(_.overscrollBehaviorY),r.hasOverflowX=o,r.hasOverflowY=a,!(o||a))return!1;f=t.scrollWidth,u=t.scrollHeight,m=t.clientWidth,y=t.clientHeight,l=f>m,c=u>y,r.isScrollableX=l,r.isScrollableY=c,r.scrollWidth=f,r.scrollHeight=u,r.clientWidth=m,r.clientHeight=y,r.hasOverscrollBehaviorX=h,r.hasOverscrollBehaviorY=d}else l=r.isScrollableX,c=r.isScrollableY,o=r.hasOverflowX,a=r.hasOverflowY,f=r.scrollWidth,u=r.scrollHeight,m=r.clientWidth,y=r.clientHeight,h=r.hasOverscrollBehaviorX,d=r.hasOverscrollBehaviorY;if(!(o&&l||a&&c))return!1;let p=Math.abs(e)>=Math.abs(n)?"horizontal":"vertical",g,x,S,v,b,E;if(p==="horizontal")g=Math.round(t.scrollLeft),x=f-m,S=e,v=o,b=l,E=h;else if(p==="vertical")g=Math.round(t.scrollTop),x=u-y,S=n,v=a,b=c,E=d;else return!1;return!E&&(g>=x||g<=0)?!0:(S>0?g<x:g>0)&&v&&b}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let t=this.options.wrapper;return this.isHorizontal?t.scrollX??t.scrollLeft:t.scrollY??t.scrollTop}get scroll(){return this.options.infinite?k_(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(t){this._isScrolling!==t&&(this._isScrolling=t,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(t){this._isStopped!==t&&(this._isStopped=t,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(t){this._isLocked!==t&&(this._isLocked=t,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let t="lenis";return this.options.autoToggle&&(t+=" lenis-autoToggle"),this.isStopped&&(t+=" lenis-stopped"),this.isLocked&&(t+=" lenis-locked"),this.isScrolling&&(t+=" lenis-scrolling"),this.isScrolling==="smooth"&&(t+=" lenis-smooth"),t}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(t=>{this.rootElement.classList.add(t)})}cleanUpClassName(){for(let t of Array.from(this.rootElement.classList))(t==="lenis"||t.startsWith("lenis-"))&&this.rootElement.classList.remove(t)}};var Hl=class extends Gi{constructor(t){super(t)}load(t,e,n,s){let r=this,o=new io(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(a){let l=r.parse(JSON.parse(a));e&&e(l)},n,s)}parse(t){return new wo(t)}},wo=class{constructor(t){this.isFont=!0,this.type="Font",this.data=t}generateShapes(t,e=100,n="ltr"){let s=[],r=Z_(t,e,this.data,n);for(let o=0,a=r.length;o<a;o++)s.push(...r[o].toShapes());return s}};function Z_(i,t,e,n){let s=Array.from(i),r=t/e.resolution,o=(e.boundingBox.yMax-e.boundingBox.yMin+e.underlineThickness)*r,a=[],l=0,c=0;(n=="rtl"||n=="tb")&&s.reverse();for(let h=0;h<s.length;h++){let d=s[h];if(d===`
`)l=0,c-=o;else{let f=$_(d,r,l,c,e);n=="tb"?(l=0,c+=e.ascender*r):l+=f.offsetX,a.push(f.path)}}return a}function $_(i,t,e,n,s){let r=s.glyphs[i]||s.glyphs["?"];if(!r){console.error('THREE.Font: character "'+i+'" does not exists in font family '+s.familyName+".");return}let o=new lo,a,l,c,h,d,f,u,m;if(r.o){let y=r._cachedOutline||(r._cachedOutline=r.o.split(" "));for(let p=0,g=y.length;p<g;)switch(y[p++]){case"m":a=y[p++]*t+e,l=y[p++]*t+n,o.moveTo(a,l);break;case"l":a=y[p++]*t+e,l=y[p++]*t+n,o.lineTo(a,l);break;case"q":c=y[p++]*t+e,h=y[p++]*t+n,d=y[p++]*t+e,f=y[p++]*t+n,o.quadraticCurveTo(d,f,c,h);break;case"b":c=y[p++]*t+e,h=y[p++]*t+n,d=y[p++]*t+e,f=y[p++]*t+n,u=y[p++]*t+e,m=y[p++]*t+n,o.bezierCurveTo(d,f,u,m,c,h);break}}return{offsetX:r.ha*t,path:o}}var kl=class i extends hn{constructor(t,e={}){let n=e.font;if(n===void 0)super();else{let s=n.generateShapes(t,e.size,e.direction);e.depth===void 0&&(e.depth=50),e.bevelThickness===void 0&&(e.bevelThickness=10),e.bevelSize===void 0&&(e.bevelSize=8),e.bevelEnabled===void 0&&(e.bevelEnabled=!1),super(s,e)}this.type="TextGeometry"}toJSON(){return super.toJSON()}static fromJSON(t){let e=t.options;return e.font=new wo(e.font.data),new i(e.text,e)}};var Sf={glyphs:{0:{ha:776,x_min:0,x_max:0,o:"m 381 -8 q 640 48 555 -8 q 725 224 725 103 l 725 449 q 640 625 725 570 q 381 681 555 681 q 121 625 206 681 q 35 449 35 570 l 35 224 q 120 48 35 103 q 381 -8 205 -8 m 381 148 q 294 168 319 148 q 269 229 269 188 l 269 444 q 294 506 269 486 q 381 525 319 525 q 465 505 440 525 q 491 444 491 485 l 491 229 q 465 168 491 188 q 381 148 439 148"},1:{ha:742,x_min:0,x_max:0,o:"m 38 0 l 706 0 l 706 155 l 493 155 l 493 676 l 302 676 l 38 603 l 38 435 l 260 489 l 260 155 l 38 155"},2:{ha:798,x_min:0,x_max:0,o:"m 48 0 l 747 0 l 747 155 l 293 155 q 340 187 293 172 q 487 227 387 201 q 675 316 601 261 q 748 466 748 370 q 680 613 748 546 q 410 681 612 681 q 128 610 211 681 q 45 435 45 540 l 278 435 q 314 507 278 488 q 409 525 349 525 q 486 512 459 525 q 513 460 513 498 q 487 410 513 428 q 323 359 461 393 q 115 270 181 322 q 48 138 48 219"},3:{ha:797,x_min:0,x_max:0,o:"m 399 -8 q 678 51 602 -8 q 754 200 754 110 q 705 302 754 266 q 570 340 656 337 q 705 381 656 344 q 754 486 754 419 q 678 628 754 574 q 399 681 602 681 q 123 614 205 681 q 40 434 40 547 l 273 434 q 307 513 273 497 q 400 529 341 529 q 488 517 456 529 q 521 456 521 504 q 487 418 521 429 q 365 405 454 406 l 365 268 q 487 257 454 267 q 521 219 521 246 q 489 158 521 172 q 400 144 456 144 q 308 160 343 144 q 273 235 273 176 l 40 235 q 122 56 40 121 q 399 -8 205 -8"},4:{ha:775,x_min:0,x_max:0,o:"m 407 0 l 640 0 l 640 133 l 741 133 l 741 277 l 640 277 l 640 675 l 313 675 l 27 282 l 27 133 l 407 133 m 261 277 l 406 512 l 407 512 l 407 277"},5:{ha:786,x_min:0,x_max:0,o:"m 370 -7 q 649 54 562 -7 q 735 241 735 116 q 667 400 735 347 q 470 452 598 452 q 250 410 351 452 q 133 281 148 368 l 267 276 q 302 309 270 297 q 384 321 333 321 q 466 305 437 321 q 496 235 496 289 q 467 159 496 176 q 383 142 437 142 q 300 153 330 142 q 267 210 269 165 l 34 210 q 120 51 34 109 q 370 -7 206 -7 m 34 276 l 267 276 l 267 520 l 712 520 l 712 675 l 34 675"},6:{ha:796,x_min:0,x_max:0,o:"m 379 -7 q 668 61 591 -7 q 745 241 745 130 q 678 397 745 345 q 471 449 611 449 q 254 396 344 449 q 157 303 164 344 l 266 250 q 308 300 274 281 q 396 319 341 319 q 479 302 451 319 q 506 230 506 285 q 479 159 506 177 q 395 141 451 141 q 304 167 340 141 q 267 312 267 193 q 306 498 267 462 q 402 535 344 535 q 468 520 447 535 q 493 474 489 506 l 728 474 q 657 615 728 550 q 402 681 586 681 q 111 584 189 681 q 33 325 33 488 q 103 79 33 164 q 379 -7 174 -7"},7:{ha:716,x_min:0,x_max:0,o:"m 154 0 l 406 0 q 489 295 405 172 q 702 522 573 418 l 702 675 l 13 675 l 13 520 l 452 520 l 451 518 q 241 311 328 444 q 154 0 154 179"},8:{ha:784,x_min:0,x_max:0,o:"m 391 -8 q 652 56 566 -8 q 737 216 737 120 q 644 356 737 308 q 391 405 551 405 q 137 357 230 405 q 43 216 43 309 q 122 56 43 120 q 391 -8 201 -8 m 390 144 q 305 160 334 144 q 275 219 275 177 q 306 278 275 263 q 390 293 336 293 q 475 278 445 293 q 505 219 505 263 q 476 160 505 177 q 390 144 446 144 m 391 313 q 639 355 554 313 q 723 484 723 396 q 640 626 723 571 q 391 681 557 681 q 134 626 212 681 q 57 484 57 571 q 142 355 57 396 q 391 313 227 313 m 390 418 q 308 431 336 418 q 280 479 280 444 q 309 521 280 507 q 390 534 338 534 q 472 521 443 534 q 501 479 501 507 q 473 431 501 444 q 390 418 444 418"},9:{ha:799,x_min:0,x_max:0,o:"m 390 -7 q 681 92 603 -7 q 759 349 759 191 q 688 593 759 504 q 414 681 618 681 q 123 616 201 681 q 46 444 46 552 q 113 282 46 339 q 320 225 180 225 q 538 278 447 225 q 635 371 628 330 l 526 424 q 486 377 521 393 q 396 361 450 361 q 310 378 340 361 q 280 446 280 394 q 313 512 280 495 q 403 529 346 529 q 491 503 458 529 q 524 362 524 477 q 488 174 524 208 q 390 139 451 139 q 324 154 345 139 q 298 198 302 168 l 64 198 q 129 64 64 136 q 390 -7 195 -7"},J:{ha:858,x_min:0,x_max:0,o:"m 411 -6 q 696 55 601 -6 q 791 228 791 117 l 791 675 l 555 675 l 555 256 q 524 175 555 201 q 411 148 493 148 q 299 178 328 148 q 270 263 270 207 l 270 309 l 34 309 l 34 244 q 129 56 34 118 q 411 -6 224 -6"},U:{ha:898,x_min:0,x_max:0,o:"m 444 -3 q 740 61 642 -3 q 838 276 838 125 l 838 675 l 602 675 l 602 298 q 566 186 602 220 q 444 152 530 152 q 322 186 358 152 q 286 298 286 221 l 286 675 l 50 675 l 50 276 q 148 61 50 125 q 444 -3 246 -3"},S:{ha:870,x_min:0,x_max:0,o:"m 432 -3 q 726 58 634 -3 q 818 227 818 119 q 751 351 818 315 q 501 412 685 388 q 331 435 400 424 q 262 477 262 445 q 308 514 262 501 q 423 527 355 527 q 533 510 484 527 q 581 440 581 494 l 817 440 q 722 616 817 550 q 426 682 627 682 q 131 621 225 682 q 37 457 37 560 q 106 326 37 366 q 349 263 175 286 q 521 241 453 251 q 588 200 588 231 q 542 162 588 173 q 430 151 495 151 q 318 168 365 151 q 271 240 271 186 l 36 240 q 129 61 36 125 q 432 -3 222 -3"},T:{ha:832,x_min:0,x_max:0,o:"m 298 0 l 534 0 l 534 520 l 785 520 l 785 675 l 46 675 l 46 520 l 298 520"},P:{ha:823,x_min:0,x_max:0,o:"m 51 0 l 287 0 l 287 165 l 528 165 q 731 235 674 165 q 788 421 788 305 q 732 606 788 536 q 528 675 675 675 l 51 675 m 287 321 l 287 520 l 463 520 q 532 498 510 520 q 555 420 555 477 q 533 342 555 364 q 463 321 511 321"},R:{ha:852,x_min:0,x_max:0,o:"m 51 0 l 287 0 l 287 241 l 542 241 q 735 298 675 241 q 795 455 795 356 q 738 615 795 556 q 555 675 682 675 l 51 675 m 553 0 l 814 0 l 587 318 l 351 314 m 287 384 l 287 520 l 481 520 q 541 503 523 520 q 558 451 558 486 q 541 400 558 417 q 481 384 524 384"},I:{ha:406,x_min:0,x_max:0,o:"m 82 0 l 316 0 l 316 675 l 82 675"},N:{ha:1007,x_min:0,x_max:0,o:"m 51 0 l 286 0 l 286 511 l 288 511 l 565 0 l 935 0 l 935 675 l 700 675 l 699 178 l 698 178 l 428 675 l 51 675"},a:{ha:854,x_min:0,x_max:0,o:"m 327 -8 q 409 -1 370 -8 q 481 16 449 5 q 537 42 514 27 q 573 72 561 56 l 592 0 l 791 0 l 791 355 q 748 492 791 439 q 621 571 705 545 q 414 596 537 596 q 297 588 356 596 q 188 565 239 580 q 99 524 137 549 q 44 466 61 500 l 267 384 q 301 420 279 406 q 355 440 324 434 q 416 446 385 446 q 492 439 460 446 q 541 415 523 431 q 558 372 558 399 l 558 361 l 337 361 q 205 351 262 361 q 110 318 148 340 q 53 262 72 296 q 34 181 34 228 q 53 95 34 131 q 111 36 73 59 q 203 3 149 14 q 327 -8 257 -8 m 374 133 q 330 136 350 133 q 297 145 311 139 q 276 162 283 151 q 269 188 269 172 q 275 215 269 204 q 295 231 282 225 q 328 239 308 237 q 375 242 348 242 l 553 242 l 553 194 q 511 163 539 177 q 447 141 483 149 q 374 133 411 133"},b:{ha:854,x_min:0,x_max:0,o:"m 51 0 l 269 0 l 284 83 l 284 785 l 51 785 m 515 -4 q 735 75 657 -4 q 812 297 812 155 q 735 517 812 439 q 515 595 657 595 q 282 540 380 595 q 183 433 183 486 l 284 336 q 331 409 284 377 q 438 440 378 440 q 540 408 504 440 q 576 295 576 377 q 540 182 576 213 q 438 151 504 151 q 331 182 378 151 q 284 256 284 213 l 183 157 q 282 50 183 105 q 515 -4 380 -4"},c:{ha:796,x_min:0,x_max:0,o:"m 409 -6 q 652 45 567 -6 q 753 146 736 97 l 555 243 q 508 174 548 200 q 409 149 468 149 q 307 179 351 149 q 263 294 263 209 q 306 410 263 379 q 409 440 350 440 q 509 414 469 440 q 555 343 548 389 l 753 437 q 652 541 736 487 q 409 596 567 596 q 121 518 218 596 q 24 294 24 441 q 121 70 24 146 q 409 -6 218 -6"},A:{ha:940,x_min:0,x_max:0,o:"m 37 0 l 281 0 l 331 144 l 610 144 l 660 0 l 904 0 l 631 676 l 310 676 m 380 293 l 470 548 l 472 548 l 562 293"},B:{ha:870,x_min:0,x_max:0,o:"m 51 0 l 565 0 q 765 53 721 0 q 809 191 809 107 q 761 309 809 267 q 649 354 713 351 q 749 401 713 357 q 785 510 785 445 q 739 626 785 577 q 538 675 693 675 l 51 675 m 287 155 l 287 284 l 509 284 q 562 269 552 284 q 573 219 573 253 q 563 170 573 185 q 512 155 553 155 m 287 417 l 287 520 l 491 520 q 536 508 525 520 q 547 472 547 497 q 536 431 547 446 q 489 417 525 417"},C:{ha:862,x_min:0,x_max:0,o:"m 429 -4 q 730 82 642 -4 q 818 275 818 168 l 578 275 q 537 181 578 210 q 426 151 496 151 q 307 186 354 151 q 261 339 261 221 q 308 492 261 457 q 426 526 354 526 q 537 498 496 526 q 578 403 578 469 l 818 403 q 730 597 818 512 q 428 682 643 682 q 119 592 217 682 q 21 339 21 502 q 119 86 21 177 q 429 -4 217 -4"}," ":{ha:326,x_min:0,x_max:0,o:""}},familyName:"Anybody",ascender:900,descender:-200,underlinePosition:-100,underlineThickness:50,boundingBox:{yMin:-200,xMin:0,yMax:900,xMax:1e3},resolution:1e3,original_font_information:{}},Ah=[{c:"white",p:[354.5,-78.5,210,-78.8,203,-111.8,203.5,-114.2,254,-115,230,-225.8,229.2,-234.5,270.8,-234.2,296,-115.5,297.5,-114.2,346.5,-114.2,350.8,-100.2],h:[]},{c:"white",p:[24.2,-78.5,-17,-78.8,-46,-218.8,-48,-223.5,-48.8,-234.5,-7.2,-233.8,12.8,-135,24.8,-83.2],h:[]},{c:"white",p:[-209.5,-87.5,-218,-81.5,-228.2,-78.5,-348.8,-78.5,-382,-234.2,-340.2,-234.5,-332.2,-198,-330.2,-196.2,-252.5,-196.2,-239,-192.2,-228.5,-185.2,-223.2,-179,-217.2,-166.2,-205.2,-110.2,-205.2,-97.8],h:[[-315.2,-116,-313.5,-114.2,-257.8,-114.2,-253.8,-116.2,-251,-120.8,-251.2,-129,-256,-151.8,-260,-159.8,-268,-164.5,-324,-164.5,-325,-163.2,-324.2,-158,-322.2,-153.2]]},{c:"white",p:[184.8,-91,177.2,-83.5,167.8,-79.5,158.2,-77.5,154,-78.5,45.2,-78.5,12,-234.2,53.5,-234.5,54.8,-233,76.8,-125,78.8,-120.2,78.8,-116,80.5,-114.2,135.2,-114.2,138.5,-115.2,143,-120,143,-128.8,120,-234.2,161.5,-234.5,164.8,-224.2,186.8,-116,188.8,-111.8,187.8,-108,188.8,-103],h:[]},{c:"white",p:[-42.2,-90,-51.8,-81.5,-67.8,-77.5,-72.5,-78.5,-182.8,-78.5,-185,-83.8,-192,-120.8,-194,-125,-196,-139.8,-198,-144.5,-203,-172.8,-215,-224.5,-216,-234.2,-174.8,-234.5,-162.2,-176.2,-161.2,-175.2,-149.8,-175.2,-120.5,-234.5,-73.5,-234.5,-74.2,-229.2,-100,-175.8,-83.2,-173.2,-69.8,-169.2,-58,-162.2,-53.5,-157.5,-46.2,-141.8,-44.2,-127,-40.2,-112,-40,-98],h:[[-155,-142.8,-148.5,-114.2,-90.8,-114.2,-87,-117,-85,-122.2,-86.2,-129.8,-89.2,-136.8,-93.8,-141.2,-98.5,-143.2]]},{c:"white",p:[221.5,98.5,78,98.5,77,97.5,70,64.2,70.5,61.8,121,61,96,-53.8,96.2,-58.2,137.8,-57.8,162.8,62,213.8,62,220.8,89.8],h:[]},{c:"white",p:[65.8,98,-46.8,98.5,-62,96.5,-76.5,90.5,-86,81,-90,72.5,-97,43.5,-98,27.8,-97,23,-91.8,13.8,-87,9,-80.8,5.8,-69,2.8,-6.2,2.8,0,-1,1,-3.8,-1,-16.8,-5.5,-21.5,-14,-24.5,-111,-24.5,-118,-58,-1.5,-58.2,12.8,-54.2,25.8,-46,31.8,-39.8,37.8,-30,45.8,2,46,16.5,44.8,22,40.8,27.2,34.5,31.5,17.8,35.5,-48.5,35.5,-53.2,39.2,-54.2,46.8,-50,56.5,-44.5,61.8,-41.5,62.8,57.2,61.8,59.8,67],h:[]},{c:"white",p:[-251.8,98.5,-254,94.5,-255,85.2,-257,80.5,-259,66.2,-263,53,-265,38.2,-267,33.5,-279,-24.8,-278,-39.2,-274,-47,-267.2,-53,-260.8,-56.2,-252,-58.2,-136.5,-58.2,-135.2,-57,-124.2,-1,-119.2,17.8,-103.2,98.2,-143.8,98.5,-145,97.2,-170.2,-21.8,-222,-22.5,-230.8,-19.5,-234.2,-13.8,-211,98.2],h:[]},{c:"white",p:[-272.5,98.5,-312.8,98.5,-314,97.2,-331,14.2,-333,9.5,-335,-4.8,-337,-11.8,-340.2,-16.8,-348.5,-22.5,-357,-24.5,-420,-24.5,-424,-39.5,-426.8,-58.2,-338.5,-58.2,-329.2,-56.2,-313.5,-48.2,-306.2,-41,-299.2,-29.2,-295.2,-15.2,-294.2,-6,-292.2,-1.2,-287.2,27,-274.2,84],h:[]},{c:"magenta",p:[418.5,100.2,410,106.8,406.8,106.2,403.5,102.5,397.8,102.5,390.5,104.2,378,114.2,357.2,115.5,346,108,344,85.5,341.5,81.5,338.2,81,329.8,84,332.8,90.8,333.5,96.5,329,101.2,324.8,101.5,318,94.2,312,67.8,307,56,297,47.5,285,32.5,278,32.5,276.2,31,271,21.5,268.8,8.5,250.5,-9.8,243.2,-14.5,243.2,-17.2,247.2,-19.8,249.2,-24.5,250.8,-24.5,257,-20.5,267.2,-16.8,275.2,-10.2,290.5,-3,297.2,1.8,305,1.8,311,6.8,321.5,8.8,334.5,14.5,346,15.8,351.5,23.2,364.2,23.2,375.2,32.8,380,34.5,384.5,39.5,394.2,38.2,406.8,49.8,422.5,56,425.8,59.8,425.8,63.5,423.8,67,414.8,74.8,411.8,81.5,412.2,86,418.8,96.8],h:[]},{c:"yellow",p:[351.5,178,349.2,177,346.8,168.2,341.2,163.8,336.5,162.8,323.8,177.8,318.8,181.5,280,190.2,272,159.5,277,142.8,268,121.2,258.2,78.5,254.8,54.2,228,-10.5,228.2,-12.8,238.8,-13.5,244,4,249.5,12.5,253,23.8,288.5,73.2,296,95.2,305.8,102.5,317.2,107,316.2,111.2,306,114.8,304.8,117.8,308.5,120.5,322.2,125,333,139.5,347,147.2,352.8,153.8,355.8,161.2,356,166.2],h:[]},{c:"yellow",p:[331.2,195,334.5,184.5,343.5,186.8,343,197.2,336,197.5],h:[]},{c:"yellow",p:[324.2,229.8,311,235.5,307,235.5,295,228.8,295,218.5,301.5,212.8,308.5,212.2,317.2,223.8,324.2,226.8],h:[]},{c:"green",p:[427.8,-19.5,423.8,-12.2,421.8,-3.8,412.5,12.8,407,15.5,396,15.5,390.8,13.5,380.2,12.5,370.8,6.5,332,-3.5,313.8,-4.8,309,-8.2,303,-8.5,296.2,-14.8,288.5,-27.5,278,-30.5,264.2,-30.5,253,-35.5,250.2,-40.2,250,-43.5,252,-45.2,273.2,-45,295.8,-40.2,313,-40.5,325.5,-43,368,-43.2,395.8,-46.2,401.8,-48.5,408,-53.5,410.8,-53.5,420.8,-46.5],h:[]},{c:"cyan",p:[221.5,-20,216,-36.5,214.8,-44.5,213,-47,213.5,-50.5,238.5,-47,244,-41.2,243.8,-37.2,241.8,-33.8,232.2,-24.8,225.2,-20.5],h:[]}],Rh=[[-89.362,14.415,-89.355,14.475,-89.246,14.573,-89.16,14.581,-89.144,14.708,-89.232,14.848,-89.169,14.952,-89.189,14.996,-89.161,15.06,-88.973,15.14,-88.399,15.573,-88.317,15.675,-88.242,15.688,-88.221,15.726,-88.145,15.684,-88.036,15.771,-88.042,15.787,-87.992,15.785,-87.934,15.819,-87.924,15.842,-87.951,15.867,-87.76,15.899,-87.722,15.923,-87.626,15.888,-87.636,15.903,-87.591,15.935,-87.617,15.895,-87.479,15.786,-87.345,15.85,-86.953,15.763,-86.879,15.764,-86.771,15.806,-86.699,15.789,-86.471,15.804,-86.375,15.771,-86.172,15.887,-85.995,15.901,-85.933,15.937,-85.903,15.983,-85.919,16.004,-86.008,16.031,-85.703,15.976,-85.687,15.935,-85.656,15.949,-85.608,15.907,-85.489,15.87,-85.254,15.884,-85.076,15.986,-85,15.988,-84.662,15.866,-84.681,15.794,-84.66,15.774,-84.616,15.78,-84.609,15.809,-84.575,15.784,-84.477,15.779,-84.453,15.796,-84.578,15.822,-84.642,15.863,-84.295,15.811,-83.894,15.485,-83.73,15.402,-83.751,15.387,-83.863,15.449,-83.906,15.452,-83.946,15.518,-84.004,15.537,-84.055,15.511,-84.089,15.525,-84.069,15.548,-84.104,15.551,-84.076,15.49,-84.089,15.483,-84.13,15.551,-84.213,15.551,-84.18,15.514,-84.186,15.483,-84.147,15.535,-84.128,15.533,-84.092,15.451,-84.124,15.43,-84.082,15.36,-84.035,15.342,-84.035,15.38,-84,15.309,-83.932,15.312,-83.959,15.292,-83.922,15.248,-83.822,15.271,-83.892,15.323,-84.001,15.36,-84.035,15.401,-83.994,15.421,-83.814,15.322,-83.795,15.298,-83.816,15.278,-83.775,15.286,-83.76,15.202,-83.747,15.223,-83.731,15.203,-83.69,15.246,-83.634,15.256,-83.623,15.296,-83.528,15.284,-83.533,15.211,-83.593,15.237,-83.621,15.176,-83.596,15.209,-83.574,15.16,-83.482,15.216,-83.53,15.301,-83.61,15.305,-83.61,15.325,-83.725,15.376,-83.703,15.402,-83.408,15.266,-83.356,15.23,-83.284,15.068,-83.13,14.997,-83.266,14.982,-83.286,14.992,-83.273,15.003,-83.349,14.997,-83.39,15.031,-83.415,14.997,-83.459,14.982,-83.509,15.011,-83.527,14.948,-83.547,14.955,-83.54,14.941,-83.604,14.909,-83.616,14.873,-83.692,14.887,-83.714,14.867,-83.705,14.838,-83.746,14.852,-83.765,14.829,-83.821,14.825,-83.801,14.804,-83.869,14.777,-83.925,14.804,-83.925,14.763,-84.041,14.76,-84.112,14.793,-84.123,14.784,-84.095,14.736,-84.168,14.715,-84.262,14.758,-84.267,14.678,-84.338,14.675,-84.363,14.716,-84.408,14.649,-84.483,14.619,-84.534,14.634,-84.527,14.66,-84.699,14.675,-84.792,14.821,-84.904,14.817,-85.016,14.728,-85.033,14.669,-85.054,14.663,-85.02,14.634,-85.048,14.606,-85.022,14.606,-85.086,14.544,-85.119,14.574,-85.145,14.564,-85.152,14.486,-85.206,14.407,-85.159,14.361,-85.17,14.322,-85.321,14.281,-85.384,14.226,-85.432,14.133,-85.511,14.094,-85.528,14.051,-85.594,14.033,-85.651,13.982,-85.727,13.965,-85.747,13.888,-85.723,13.863,-85.742,13.824,-85.824,13.848,-85.862,13.904,-85.929,13.912,-86.028,13.996,-86.02,14.055,-86.122,14.027,-86.34,13.757,-86.41,13.749,-86.448,13.773,-86.491,13.759,-86.542,13.782,-86.727,13.768,-86.761,13.749,-86.774,13.655,-86.751,13.624,-86.757,13.559,-86.724,13.439,-86.74,13.382,-86.71,13.349,-86.704,13.299,-86.749,13.261,-86.85,13.289,-86.911,13.239,-86.935,13.185,-86.923,13.086,-87.035,12.98,-87.085,12.996,-87.314,12.982,-87.269,13.029,-87.317,13.034,-87.353,13.072,-87.351,13.088,-87.304,13.098,-87.419,13.111,-87.436,13.189,-87.512,13.287,-87.44,13.359,-87.379,13.372,-87.401,13.411,-87.447,13.42,-87.482,13.359,-87.547,13.355,-87.543,13.372,-87.581,13.383,-87.618,13.372,-87.606,13.407,-87.624,13.466,-87.66,13.441,-87.651,13.412,-87.693,13.366,-87.739,13.362,-87.817,13.406,-87.721,13.461,-87.733,13.508,-87.779,13.51,-87.79,13.533,-87.704,13.815,-87.791,13.87,-87.818,13.916,-87.861,13.89,-87.955,13.892,-88.015,13.866,-88.099,13.99,-88.235,13.993,-88.236,13.938,-88.285,13.906,-88.355,13.891,-88.36,13.872,-88.497,13.851,-88.504,13.984,-88.691,14.01,-88.705,14.038,-88.747,14.052,-88.746,14.111,-88.839,14.1,-88.881,14.184,-88.906,14.2,-88.966,14.191,-89.033,14.324,-89.094,14.345,-89.107,14.396,-89.154,14.351],[-86.606,16.285,-86.57,16.332,-86.44,16.396,-86.332,16.429,-86.182,16.428,-86.312,16.413,-86.548,16.313,-86.6,16.269],[-85.947,16.403,-85.884,16.503,-85.851,16.517,-85.817,16.498],[-87.615,13.29,-87.624,13.253,-87.667,13.256,-87.674,13.284]];var To=new F;function Jn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;To.copy(t),To[n]=0,To.normalize();let c=.5*o/(o+a),h=1-To.angleTo(i)/l;return Math.sign(To[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Gl=class i extends $e{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new F,c=new F,h=new F(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,m=d.length/6,y=new F,p=.5/o;for(let g=0,x=0;g<d.length;g+=3,x+=2)switch(l.fromArray(d,g),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),d[g+0]=h.x*Math.sign(l.x)+c.x*r,d[g+1]=h.y*Math.sign(l.y)+c.y*r,d[g+2]=h.z*Math.sign(l.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/m)){case 0:y.set(1,0,0),u[x+0]=Jn(y,c,"z","y",r,n),u[x+1]=1-Jn(y,c,"y","z",r,e);break;case 1:y.set(-1,0,0),u[x+0]=1-Jn(y,c,"z","y",r,n),u[x+1]=1-Jn(y,c,"y","z",r,e);break;case 2:y.set(0,1,0),u[x+0]=1-Jn(y,c,"x","z",r,t),u[x+1]=Jn(y,c,"z","x",r,n);break;case 3:y.set(0,-1,0),u[x+0]=1-Jn(y,c,"x","z",r,t),u[x+1]=1-Jn(y,c,"z","x",r,n);break;case 4:y.set(0,0,1),u[x+0]=1-Jn(y,c,"x","y",r,t),u[x+1]=1-Jn(y,c,"y","x",r,e);break;case 5:y.set(0,0,-1),u[x+0]=Jn(y,c,"x","y",r,t),u[x+1]=1-Jn(y,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function bf(i,t=Math.PI/3){let e=i.index?i.toNonIndexed():i,n=e.attributes.position,s=n.count,r;if(n.isBufferAttribute===!0&&n.itemSize===3&&n.normalized===!1)r=n.array;else{r=new Float64Array(s*3);for(let v=0;v<s;v++)r[3*v+0]=n.getX(v),r[3*v+1]=n.getY(v),r[3*v+2]=n.getZ(v)}let o=Math.cos(t),a=(1+1e-10)*100,l=s/3,c=new Float64Array(l*3);for(let v=0;v<l;v++){let b=9*v,E=r[b+0],_=r[b+1],M=r[b+2],T=r[b+3],R=r[b+4],L=r[b+5],D=r[b+6],O=r[b+7],C=r[b+8],H=D-T,V=O-R,U=C-L,et=E-T,Y=_-R,$=M-L,Z=V*$-U*Y,pt=U*et-H*$,Et=H*Y-V*et,st=1/(Math.sqrt(Z*Z+pt*pt+Et*Et)||1);c[3*v+0]=Z*st,c[3*v+1]=pt*st,c[3*v+2]=Et*st}let h=new Int32Array(s),d=new Float64Array(s*3),f=1;for(;f<s*2;)f<<=1;let u=f-1,m=new Int32Array(f),y=0;for(let v=0;v<s;v++){let b=3*v,E=Math.trunc(r[b+0]*a),_=Math.trunc(r[b+1]*a),M=Math.trunc(r[b+2]*a),T=(Math.imul(E,73856093)^Math.imul(_,19349663)^Math.imul(M,83492791))&u;for(;;){let R=m[T];if(R===0){let D=3*y;d[D+0]=E,d[D+1]=_,d[D+2]=M,m[T]=y+1,h[v]=y++;break}let L=3*(R-1);if(d[L+0]===E&&d[L+1]===_&&d[L+2]===M){h[v]=R-1;break}T=T+1&u}}let p=new Int32Array(y+1);for(let v=0;v<s;v++)p[h[v]+1]++;for(let v=0;v<y;v++)p[v+1]+=p[v];let g=new Int32Array(s),x=p.slice(0,y);for(let v=0;v<l;v++){let b=3*v;g[x[h[b+0]]++]=v,g[x[h[b+1]]++]=v,g[x[h[b+2]]++]=v}let S=new Float32Array(s*3);for(let v=0;v<l;v++){let b=3*v,E=c[b+0],_=c[b+1],M=c[b+2];for(let T=0;T<3;T++){let R=b+T,L=h[R],D=0,O=0,C=0;for(let V=p[L],U=p[L+1];V<U;V++){let et=3*g[V],Y=c[et+0],$=c[et+1],Z=c[et+2];E*Y+_*$+M*Z>o&&(D+=Y,O+=$,C+=Z)}let H=1/(Math.sqrt(D*D+O*O+C*C)||1);S[3*R+0]=D*H,S[3*R+1]=O*H,S[3*R+2]=C*H}}return e.setAttribute("normal",new zn(S,3,!1)),e}function Ro(i){let t=i>>>0,e=()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296};return e.in=(n,s)=>n+(s-n)*e(),e.int=(n,s)=>Math.floor(e.in(n,s+1)),e.pick=n=>n[Math.floor(e()*n.length)],e.shuffle=n=>{let s=[...n];for(let r=s.length-1;r>0;r--){let o=Math.floor(e()*(r+1));[s[r],s[o]]=[s[o],s[r]]}return s},e}var Vl=(i,t,e)=>{let n=Math.imul(i,374761393)+Math.imul(t,668265263)+Math.imul(e,1274126177);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296};function Wn(i,t,e=0){let n=Math.floor(i),s=Math.floor(t),r=i-n,o=t-s,a=r*r*(3-2*r),l=o*o*(3-2*o),c=Vl(n,s,e),h=Vl(n+1,s,e),d=Vl(n,s+1,e),f=Vl(n+1,s+1,e);return c+(h-c)*a+(d-c)*l+(c-h-d+f)*a*l}var Cs=(i,t,e=0,n=4)=>{let s=0,r=.5;for(let o=0;o<n;o++)s+=r*Wn(i,t,e+o*17),i*=2.03,t*=2.03,r*=.5;return s},Ch=new Map,ql=(i,t)=>(Ch.has(i)||Ch.set(i,t()),Ch.get(i));function Xl(i,t,e,{color:n,rep:s=[1,1]}={}){let r=document.createElement("canvas");r.width=i,r.height=t;let o=r.getContext("2d"),a=o.createImageData(i,t);for(let c=0;c<t;c++)for(let h=0;h<i;h++){let d=e(h,c),f=(c*i+h)*4;if(n){let u=n(d,h,c);a.data[f]=u[0],a.data[f+1]=u[1],a.data[f+2]=u[2]}else a.data[f]=a.data[f+1]=a.data[f+2]=Math.max(0,Math.min(255,d*255));a.data[f+3]=255}o.putImageData(a,0,0);let l=new _s(r);return l.wrapS=l.wrapT=Cn,l.repeat.set(...s),l.anisotropy=4,n&&(l.colorSpace=je),l}var Ph=(i,t)=>(e,n)=>{let s=e/t,r=n/t,o=i(e,n),a=i(e-t,n),l=i(e,n-t),c=i(e-t,n-t);return(o*(1-s)+a*s)*(1-r)+(l*(1-s)+c*s)*r},Ef=(i=14)=>ql("weave"+i,()=>Xl(64,64,(t,e)=>{let n=Math.floor(t/8),s=Math.floor(e/8),r=(n+s)%2,o=t%8/8,a=e%8/8;return .25+.6*Math.sin((r?o:a)*Math.PI)*(.75+.25*Math.sin((r?a:o)*Math.PI))+Wn(t*.7,e*.7)*.12},{rep:[i,i]})),wf=(i=4)=>ql("grain"+i,()=>Xl(128,128,Ph((t,e)=>Cs(t*.22,e*.22,5)*.7+Wn(t,e,8)*.3,128),{rep:[i,i]})),Yl=(i=2)=>ql("brush"+i,()=>Xl(256,64,Ph((t,e)=>.35+Wn(t*.035,e*1.7,3)*.4+Wn(t*.12,e*3.1,9)*.25,256),{rep:[i,i*2]})),Ih=()=>ql("wood",()=>Xl(256,256,Ph((t,e)=>{let n=t/256,s=e/256,r=Cs(n*2.2,s*9,2)*1.8;return(Math.sin((s*9+r)*6.283)*.5+.5)*.55+Wn(t*.05,e*1.4,4)*.3+Wn(t*.3,e*.9,6)*.15},256),{color:t=>[214-t*62,160-t*62,104-t*52]})),fe={navy:"#062f5e",blue:"#35a2db",yellow:"#ffe100",magenta:"#de087c",green:"#96be2a",orange:"#f58220",white:"#ffffff"},J_=[[fe.yellow,fe.magenta,fe.green,fe.blue,fe.navy],[fe.blue,fe.yellow,fe.orange,fe.magenta,fe.navy],[fe.green,fe.yellow,fe.blue,fe.magenta,fe.navy],[fe.magenta,fe.orange,fe.yellow,fe.blue,fe.navy],[fe.orange,fe.yellow,fe.magenta,fe.blue,fe.navy]];function Wl(i,t,e,n,s,r,o){i.fillStyle=r;for(let a=0,l=0;a<=s;a+=o*.5,l++)for(let c=l%2*o/2;c<n+o;c+=o){let h=o*.5*(a/s);h>.5&&(i.beginPath(),i.arc(t+c,e+a,h,0,7),i.fill())}}var Tf={olas(i,t,e,n,s,r,o){let a=u=>u.in(0,6.28),l=o.in(4.5,7.5),c=s*o.in(.3,.5),h=a(o),d=o()<.5?-1:1;Wl(i,0,n-s*1.4,t,s*1.9,r[3],s*.15);let f=(e-n)/5.4;r.forEach((u,m)=>{i.fillStyle=u,i.beginPath(),i.moveTo(0,e);for(let y=0;y<=90;y++){let p=y/90;i.lineTo(p*t,n+m*f*(1+.25*Math.sin(p*5+m))+Math.sin(d*p*l+h+m*.25)*c+Math.sin(p*l*1.8+h*2+m*.45)*c*.25)}i.lineTo(t,e),i.fill()})},mosaico(i,t,e,n,s,r,o){let a=Math.max(5,Math.round(t/s/.92)),l=t/a,c=n-l*.9,h=Math.ceil((e-c)/l),d=[...r,fe.white];for(let f=0;f<a;f++)for(let u=0;u<h;u++){if(u<2&&Wn(f*.9,u*2,o.seed)>(u?.72:.42))continue;let m=f*l,y=c+u*l,[p,g,x]=o.shuffle(d),S=o.int(0,7),v=o.int(0,3);i.save(),i.beginPath(),i.rect(m-.5,y-.5,l+1,l+1),i.clip(),i.translate(m+l/2,y+l/2),i.rotate(v*Math.PI/2),i.translate(-l/2,-l/2),i.fillStyle=p,i.fillRect(-1,-1,l+2,l+2),i.fillStyle=g;let b=(E,_,M)=>{i.beginPath(),i.arc(E,_,M,0,7),i.fill()};if(S===0)b(0,0,l);else if(S===1)b(l/2,l/2,l*.4),i.fillStyle=x,b(l/2,l/2,l*.18);else if(S===2)for(let[E,_]of[[1,g],[.75,p],[.5,x],[.25,p]])i.fillStyle=_,b(0,0,l*E);else if(S===3)i.beginPath(),i.moveTo(0,0),i.lineTo(l,0),i.lineTo(0,l),i.fill();else if(S===4)for(let E=0;E<4;E++)for(let _=0;_<4;_++)(E+_)%2&&i.fillRect(E*l/4,_*l/4,l/4+.5,l/4+.5);else if(S===5)for(let E=0;E<4;E++)i.fillRect(0,E*l/4,l,l/8);else S===6?(b(l/2,0,l/2),i.fillStyle=x,b(l/2,l,l/2)):Wl(i,0,0,l,l,g,l/5);i.restore()}},relieve(i,t,e,n,s,r,o){Wl(i,0,n-s*1.1,t,s*1.6,r[0],s*.15),i.save(),i.beginPath(),i.moveTo(0,e);let a=o.in(0,6);for(let c=0;c<=80;c++)i.lineTo(c/80*t,n+Math.sin(c/80*5+a)*s*.3);i.lineTo(t,e),i.clip(),i.fillStyle=r[4],i.fillRect(0,0,t,e);let l=[r[3],fe.white,r[1],r[0],r[2],r[4],r[3],r[0]];for(let c=0;c<4;c++){let h=t*(c+o.in(.1,.9))/4,d=o.in(n+s*.3,e),f=o.int(0,9999),u=s*o.in(1.5,2.4);for(let m=0;m<9;m++){let y=u*(1-m/9);i.fillStyle=l[(m+c)%l.length],i.beginPath();for(let p=0;p<=100;p++){let g=p/100*6.2832,x=y*(.72+.6*Wn(Math.cos(g)*1.3+5+m*.05,Math.sin(g)*1.3+5,f));i.lineTo(h+Math.cos(g)*x*1.35,d+Math.sin(g)*x)}i.fill()}}i.restore()},corrientes(i,t,e,n,s,r,o){let a=o.int(0,9999),l=Math.round(t/s*15);i.lineCap="round";for(let c=0;c<l*2;c++){let h=o.in(-.1,1.05)*t,d=n+Math.pow(o(),.8)*(e-n+s*.4),f=Math.floor(Wn(h/t*3.2,d/e*4,a+3)*6.4);i.strokeStyle=[...r,fe.magenta,fe.yellow][f%7],i.lineWidth=s*o.in(.035,.12),i.beginPath(),i.moveTo(h,d);for(let u=0;u<46;u++){let m=(Wn(h/s*.32,d/s*.42,a)-.5)*3.4;if(h+=Math.cos(m)*s*.06,d+=Math.sin(m)*s*.06,d<n-s*.75)break;i.lineTo(h,d)}i.stroke()}},tropico(i,t,e,n,s,r,o){let a=i.createLinearGradient(0,n-s*.2,0,e),l=o.pick([[fe.yellow,fe.orange,fe.magenta],[fe.blue,"#8fd3f5",fe.yellow],[fe.magenta,"#ff7a3c",fe.yellow]]);l.forEach((m,y)=>a.addColorStop(y/2,m)),Wl(i,0,n-s*1.2,t,s*1.25,l[0],s*.15),i.fillStyle=a,i.fillRect(0,n-1,t,e);let c=o.in(.3,.75)*t,h=s*o.in(.75,1.05),d=n+(e-n)*.42;i.fillStyle=fe.white,i.beginPath(),i.arc(c,d,h,0,7),i.fill();let f=o.int(0,9999);[fe.blue,fe.green,"#0e5aa0",fe.navy].forEach((m,y)=>{i.fillStyle=m,i.beginPath(),i.moveTo(0,e);for(let p=0;p<=120;p++){let g=p/120;i.lineTo(g*t,n+(e-n)*(.42+y*.16)-(Cs(g*(3+y),y*7,f)-.4)*s*1.8)}i.lineTo(t,e),i.fill()});let u=(m,y,p,g)=>{i.strokeStyle=i.fillStyle=g,i.lineWidth=p*.07,i.lineCap="round";let x=o.in(-.25,.25)*p;i.beginPath(),i.moveTo(m,y),i.quadraticCurveTo(m+x*.2,y-p*.5,m+x,y-p),i.stroke();for(let S=0;S<11;S++){let v=-Math.PI*(S/10)+o.in(-.1,.1),b=p*o.in(.5,.68),E=m+x+Math.cos(v)*b,_=y-p+Math.sin(v)*b*.62+b*.42;i.beginPath(),i.moveTo(m+x,y-p),i.quadraticCurveTo(m+x+Math.cos(v)*b*.55,y-p+Math.sin(v)*b*.9-p*.05,E,_),i.quadraticCurveTo(m+x+Math.cos(v)*b*.45,y-p+Math.sin(v)*b*.78+p*.015,m+x,y-p),i.fill()}};for(let m=0;m<7;m++)u(t*(m+o.in(.15,.85))/7,e+s*.1,s*o.in(1.1,1.9),m%2?"#04224a":fe.navy)}},Ao=Object.keys(Tf);function Zl(i,t,e,n,s,r){let o=Ro(r);o.seed=r%997;let a=Ao[r%Ao.length];i.save(),Tf[a](i,t,e,n,s,o.pick(J_),o),i.restore()}function Af(i,t,e,n,s){let r=new Map,o=(p,g)=>Math.round(p*512)+"_"+Math.round(g*512),a=(p,g)=>p<0||g<0||p>=t||g>=e?-1:i[g*t+p],l=(p,g)=>{let x=o(...p);r.has(x)||r.set(x,[]),r.get(x).push([p,g])};for(let p=-1;p<e;p++)for(let g=-1;g<t;g++){let x=a(g,p),S=a(g+1,p),v=a(g+1,p+1),b=a(g,p+1),E=x>n|(S>n)<<1|(v>n)<<2|(b>n)<<3;if(!E||E===15)continue;let _=(D,O)=>(n-D)/(O-D),M=[g+_(x,S),p],T=[g+1,p+_(S,v)],R=[g+_(b,v),p+1],L=[g,p+_(x,b)];({1:[[M,L]],2:[[T,M]],3:[[T,L]],4:[[R,T]],5:[[M,L],[R,T]],6:[[R,M]],7:[[R,L]],8:[[L,R]],9:[[M,R]],10:[[T,M],[L,R]],11:[[T,R]],12:[[L,T]],13:[[M,T]],14:[[L,M]]})[E].forEach(D=>l(...D))}let c=[];for(;r.size;){let[p,g]=r.entries().next().value,x=[],S=g[0][0],v=p;for(let b=0;b<2e4;b++){let E=r.get(v);if(!E)break;let _=E.pop();if(E.length||r.delete(v),x.push(S),S=_[1],v=o(...S),v===p)break}x.length>7&&c.push(x)}let h=p=>p.map((g,x)=>{let S=p[(x+p.length-1)%p.length],v=p[(x+1)%p.length];return new mt(...s((S[0]+g[0]*2+v[0])/4,(S[1]+g[1]*2+v[1])/4))}),d=c.map(h).map(p=>({p,a:Bn.area(p)})),f=d.reduce((p,g)=>Math.abs(g.a)>Math.abs(p)?g.a:p,0),u=Math.sign(f),m=d.filter(p=>p.a*u>.012).map(p=>({shape:new tn(p.p),p:p.p})),y=(p,g)=>{let x=!1;for(let S=0,v=g.length-1;S<g.length;v=S++)g[S].y>p.y!=g[v].y>p.y&&p.x<(g[v].x-g[S].x)*(p.y-g[S].y)/(g[v].y-g[S].y)+g[S].x&&(x=!x);return x};return d.filter(p=>p.a*u<-.012).forEach(p=>{let g=m.find(x=>y(p.p[0],x.p));g&&g.shape.holes.push(new ci(p.p))}),m.map(p=>p.shape)}function Rf(){let i=new Hi,t=(e,n,s,r,o,a,l,c="#fff")=>{let h=new le(new $e(e,n,s),new Fe({color:new Ot(c).multiplyScalar(l)}));return h.position.set(r,o,a),h.lookAt(0,0,0),i.add(h),h};return i.add(new le(new Ye(30,32,16),new Fe({color:new Ot(.62,.65,.7),side:Ze}))),t(11,7,.2,-9,13,9,7),t(2.2,14,.2,15,2,6,5,"#e8f3ff"),t(2,12,.2,-16,0,4,3.2,"#fff4e2"),t(9,2,.2,5,15,-6,4),t(16,16,.2,0,-14,4,.75,"#dfeaf5"),i}function Cf(i){let t="shadowmap_pars_fragment",e=he[t],n="float getShadow( sampler2D shadowMap",s=e.lastIndexOf(n);if(s<0)return!1;let r=e.indexOf("{",s),o=1,a=r+1;for(;o&&a<e.length;)e[a]==="{"&&o++,e[a]==="}"&&o--,a++;let l=`{
    shadowCoord.xyz /= shadowCoord.w; shadowCoord.z += shadowBias;
    if ( shadowCoord.x < 0. || shadowCoord.x > 1. || shadowCoord.y < 0. || shadowCoord.y > 1. || shadowCoord.z > 1. ) return 1.;
    vec2 px = 1. / shadowMapSize; const int TB = JP_B, TS = JP_S; float bias = .15 / shadowRadius; float phi = 6.2832 * fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( .06711056, .00583715 ) ) ) );
    float sum = 0., n = 0., search = shadowRadius * .055;
    for ( int i = 0; i < TB; i ++ ) { float f = float( i ), r = sqrt( ( f + .5 ) / float( TB ) ), a = f * 2.39996 + phi; float z = textureLod( shadowMap, shadowCoord.xy + vec2( cos( a ), sin( a ) ) * r * search * px, 0. ).r; if ( z < shadowCoord.z - r * search * bias ) { sum += z; n += 1.; } }
    if ( n < .5 ) return 1.;
    float pen = clamp( ( shadowCoord.z - sum / n ) * shadowRadius, 1.3, search ), lit = 0.;
    for ( int i = 0; i < TS; i ++ ) { float f = float( i ), r = sqrt( ( f + .5 ) / float( TS ) ), a = f * 2.39996 + phi; lit += step( shadowCoord.z - r * pen * bias, textureLod( shadowMap, shadowCoord.xy + vec2( cos( a ), sin( a ) ) * r * pen * px, 0. ).r ); }
    return mix( 1., lit / float( TS ), shadowIntensity );
  }`;return he[t]=`#ifndef JP_S
#define JP_S ${i}
#define JP_B 10
#endif
`+e.slice(0,r)+l+e.slice(a),!0}var J={navy:"#062f5e",blue:"#35a2db",yellow:"#ffe100",magenta:"#de087c",green:"#96be2a",white:"#ffffff"},$l=856,If=471,Fh=document.documentElement.dataset.base||"",Po=Fh+"assets/img/",Lh=new Map;function St(i,t={}){let e=i+JSON.stringify(t);return Lh.has(e)||Lh.set(e,new Ve({color:i,roughness:.55,metalness:0,...t})),Lh.get(e)}var K_={},Io=(i,t)=>K_[i]||=t(),ue=()=>Io("steel",()=>new Ve({color:"#c3ccd4",metalness:1,roughness:.34,roughnessMap:Yl(),bumpMap:Yl(),bumpScale:.25})),Ai=()=>Io("alu",()=>new Ve({color:"#e6ebef",metalness:.9,roughness:.42,bumpMap:Yl(3),bumpScale:.3})),Ps=()=>Io("wood",()=>new en({map:Ih(),roughness:.6,bumpMap:Ih(),bumpScale:.6,clearcoat:.25,clearcoatRoughness:.5})),Kn=i=>Io("p"+i,()=>new en({color:i,roughness:.42,clearcoat:.7,clearcoatRoughness:.22,bumpMap:wf(6),bumpScale:.12})),He=i=>Io("l"+i,()=>new en({color:i,roughness:.28,clearcoat:1,clearcoatRoughness:.06})),Lf=i=>new en({map:i,roughness:.9,specularIntensity:.2,bumpMap:Ef(16),bumpScale:.9}),Pe=(i,t={})=>new en({map:i,roughness:.8,specularIntensity:.12,side:Ce,shadowSide:Ce,...t}),gr=(i="#dff3ff",t=.3)=>new en({color:i,transparent:!0,opacity:t,roughness:.04,clearcoat:1,side:Ce,depthWrite:!1});function Gt(i,t,e=0,n=0,s=0){let r=new le(i,t);return r.position.set(e,n,s),r.castShadow=r.receiveShadow=!0,r}var _t=(i,t,e,n,s,r,o,a=Math.min(i,t,e)*.12)=>Gt(new Gl(i,t,e,3,a),n,s,r,o),pe=(i,t,e,n,s,r,o=i,a=32)=>Gt(new mn(i,o,t,a),e,n,s,r),In=(i,t,e,n,s,r,o=1,a=1)=>Gt(new we(i,t,o,a),e,n,s,r);function Oe(i,t,e,n,s=8){let r=new F(...i),o=new F(...t),a=o.clone().sub(r),l=Gt(new mn(e,e,a.length(),s),n);return l.position.copy(r).addScaledVector(a,.5),l.quaternion.setFromUnitVectors(new F(0,1,0),a.normalize()),l}function Se(...i){let t=new Kt;return t.add(...i.flat()),t}var ae=(i,t=0,e=0,n=0,s=0,r=0,o=0)=>(i.position.set(t,e,n),i.rotation.set(s,r,o),i),Oh=8,Nf=i=>{Oh=i};function Me(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new _s(n);return s.colorSpace=je,s.anisotropy=Oh,s}var Q_=new Ms,Nh=new Map,Df=()=>{},Uf=i=>{Df=i};function Lo(i,t){let e=i+(t||"");if(Nh.has(e))return Nh.get(e);let n=Q_.load(Po+i,s=>{t&&Bh(s,t),s.image.decode?.().then(()=>Df(s),()=>{})});return n.colorSpace=je,n.anisotropy=Oh,Nh.set(e,n),n}function Bh(i,t){if(!i.image)return;let e=i.image.width/i.image.height;i.repeat.set(Math.min(1,t/e),Math.min(1,e/t)),i.offset.set((1-i.repeat.x)/2,(1-i.repeat.y)/2)}function gn(i,t,e,n,s=J.white,r){let o=n/$l;i.save(),i.translate(t,e),i.scale(o,-o);for(let a of Ah){i.beginPath();for(let l of[a.p,...a.h]){for(let c=0;c<l.length;c+=2)i[c?"lineTo":"moveTo"](l[c],l[c+1]);i.closePath()}i.fillStyle=r||(a.c==="white"?s:{magenta:J.magenta,yellow:J.yellow,green:J.green,cyan:J.blue}[a.c]),i.fill("evenodd")}i.restore()}function zh(){return Ah.map(i=>{let t=n=>{let s=[];for(let r=0;r<n.length;r+=2)s.push(new mt(n[r],n[r+1]));return s},e=new tn(t(i.p));return e.holes=i.h.map(n=>new ci(t(n))),{color:i.c,shape:e}})}function xr(i,t,e,n,s,r,o,a=1){i.fillStyle=r;for(let l=0,c=0;l<s+o;l+=o*.5,c++)for(let h=c%2*o/2;h<n+o;h+=o){let d=a>0?l/s:1-l/s,f=o*.52*Math.max(0,Math.min(1,d));f>.4&&(i.beginPath(),i.arc(t+h,e+l,f,0,7),i.fill())}}function Ff(i,t,e,n,s,r,o,a=0){s.forEach((l,c)=>{i.fillStyle=l,i.beginPath(),i.moveTo(0,e);for(let h=0;h<=60;h++){let d=h/60,f=d*t;i.lineTo(f,n+c*r*(1+.25*Math.sin(d*5+c))+Math.sin(d*6.3+a+c*.22)*o+Math.sin(d*11+a*2+c*.4)*o*.25)}i.lineTo(t,e),i.fill()})}var Pf=[["#ffffff",[J.yellow,J.magenta,J.navy,J.blue]],[J.yellow,[J.magenta,"#ffffff",J.blue,J.navy]],[J.magenta,[J.yellow,J.green,"#ffffff",J.navy]],[J.navy,[J.blue,"#ffffff",J.yellow,J.magenta]],[J.green,[J.navy,J.yellow,"#ffffff",J.magenta]],[J.blue,["#ffffff",J.navy,J.yellow,J.magenta]]],Dh=new Map;function nn(i=1,t=0,e=null){let n=[i,t,e].join();if(Dh.has(n))return Dh.get(n);let s=i>=1?1024:Math.round(1024*i),r=Math.round(s/i),o=Me(s,r,(a,l,c)=>{let[h,d]=Pf[t%Pf.length],f=Math.min(l,c);if(a.fillStyle=h,a.fillRect(0,0,l,c),xr(a,0,0,l,c*.4,d[0],f/22,-1),Zl(a,l,c,c*.34,f/3.1,[240,101,502,13,84,60][t%6]+Math.round(i*100)*5),e){let u=Math.min(l*.78,c*1.1),m=u*If/$l;a.fillStyle=J.navy,a.beginPath(),a.roundRect(l/2-u*.56,c*e-m*.66,u*1.12,m*1.32,u*.06),a.fill(),gn(a,l/2,c*e,u)}});return Dh.set(n,o),o}var Co=null,Uh=new Map;function j_(i){return Co||(Co=new Map),Co.has(i)||Co.set(i,zh().map(({color:t,shape:e})=>({color:t,geo:bf(new hn(e,{depth:i,bevelEnabled:!0,bevelThickness:4,bevelSize:3,bevelOffset:-3,bevelSegments:2,curveSegments:1}),.6)}))),Co.get(i)}function Ri(i,{depth:t=46,side:e="#dfe6ec",halo:n="#bfe6ff",metal:s=.6}={}){let r=new Kt,o=new Kt,a=i/$l,l={},c=new Ve({color:e,metalness:s,roughness:.35});for(let{color:m,geo:y}of j_(t)){let p={white:"#ffffff",magenta:J.magenta,yellow:J.yellow,green:J.green,cyan:J.blue}[m];l[m]||=new Ve({color:p,emissive:p,emissiveIntensity:0,roughness:.35}),o.add(Gt(y,[l[m],c]))}o.scale.setScalar(a),r.add(o);let h=i*1.5,d=h*.75;Uh.has(n)||Uh.set(n,Me(384,288,(m,y,p)=>{let g=y/1.5;m.shadowColor=n;for(let x of[45,25,12])m.shadowBlur=x,m.globalAlpha=.75,gn(m,y/2,p/2,g,n,n)}));let f=new Fe({map:Uh.get(n),transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}),u=new le(new we(h,d),f);return u.position.z=-.03,r.add(u),r.userData={inner:o,k:a,halo:u,glow(m){f.opacity=m,u.visible=m>.01;for(let y in l)l[y].emissiveIntensity=m*(y==="white"?.9:.3)}},r.userData.glow(0),r}function _r(i,t=1.5){let e=new Kt,n=Kn(J.navy),s=Kn("#f4f7f9"),r=St("#0a1626",{roughness:.6}),o=St("#1a2532",{roughness:.8}),a=Math.min(i*.12,1.25),l=i-a*2,c=t/1.5;e.add(_t(l+.1,t*.46,1.5,s,0,t*.25,-.1,.12*c),_t(l+.1,t*.3,1.5,n,0,-t*.36,-.1,.12*c),_t(l,t*.4,.9,r,0,-t*.08,-.45,.02)),e.add(_t(l*.985,t*.012,1.3,o,0,t*.485,-.1,.005),_t(l+.08,t*.02,.02,o,0,t*.09,.655,.005));for(let b of[-.02,-.075])e.add(Oe([-l/2,t*b,.16],[l/2,t*b,.16],.022*c+.008,ue(),16));let h=_t(l,t*.045,.012,o,0,t*.045,.13,.004);e.add(h);let d=Math.max(4,Math.round(l/(.55*c)));for(let b=0;b<d;b++){let E=pe(.055*c,.16*c,o,(b+.5-d/2)*l/d,-t*.17,.22,.055*c,16);E.rotation.z=Math.PI/2,e.add(E)}let f=new le(new $e(l*.97,t*.014,.012),new Fe({color:"#bfeaff"}));f.position.set(0,t*.115,.652),e.add(f);for(let b of[-1,1]){let E=b*(i/2-a/2);e.add(_t(a,t,1.75,b<0?n:s,E,0,-.05,.17*c),_t(a*.9,t*.03,.02,b<0?Kn(J.blue):n,E,-t*.33,.83,.005));for(let _=0;_<5;_++)e.add(_t(a*.5,t*.012,.015,o,E,-t*(.385+_*.022),.81-_*.004,.003))}let u=["#00a0dc",J.magenta,J.yellow,"#16181d"],m=[.8,.62,.9,.5];e.add(_t(a*.76,t*.86,.06,r,i/2-a/2,t*.02,.81,.05*c)),u.forEach((b,E)=>{let _=t*.33-E*t*.19,M=i/2-a/2,T=a*.64;e.add(Gt(new rr(t*.062,T-t*.124,6,20).rotateZ(Math.PI/2),gr("#f2fbff",.28),M,_,.86)),e.add(Gt(new rr(t*.05,Math.max(.01,(T-t*.124)*m[E]),6,20).rotateZ(Math.PI/2),He(b),M-(T-t*.124)*(1-m[E])/2,_,.86))});let y=Math.min(a*.78,t*.9),p=new le(new we(y,y*If/$l),new Fe({transparent:!0,map:Me(512,282,(b,E,_)=>gn(b,E/2,_/2,E*.98))}));p.position.set(-i/2+a/2,t*.24,.835),e.add(p);let g=Me(256,150,(b,E,_)=>{b.fillStyle="#0b2740",b.fillRect(0,0,E,_),u.forEach((M,T)=>{b.fillStyle=M==="#16181d"?"#e9eef2":M,b.fillRect(24,26+T*27,200*m[T],15)})});e.add(_t(a*.62,a*.38,.05,o,-i/2+a/2,-t*.12,.82,.03*c));let x=new le(new we(a*.54,a*.31),new Fe({map:g}));x.position.set(-i/2+a/2,-t*.12,.85),e.add(x);let S=Se(_t(t*.5,t*.42,.5,n,0,0,0,.06*c),_t(t*.5,t*.07,.52,He(J.yellow),0,t*.1,0,.02),_t(t*.3,t*.05,.3,o,0,t*.22,-.05,.02));u.forEach((b,E)=>S.add(_t(t*.075,t*.08,.03,He(b==="#16181d"?"#e9eef2":b),(E-1.5)*t*.105,-t*.06,.255,.01)));let v=new le(new we(t*.46,t*.05),new Fe({color:"#a9e6ff",transparent:!0,opacity:.8}));return v.position.set(0,-t*.2,.256),S.add(v),S.position.set(0,t*-.02,.34),e.add(S),e.userData={head:S,beam:v,range:l/2-t*.3,w:i,h:t},e}function No(i,t,e,n=10){let s=new we(i,1,n,t),r=Gt(s,e);return r.frustumCulled=!1,r}var sn=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,Qn=i=>1-Math.pow(1-i,4),Zt=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),ke=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n));function tv(){let e=[],n=[],s=[],r=new Ot("#2f6b1f"),o=new Ot("#79b23a"),a=new Ot("#b9d97a"),l=new Ot;for(let d=0;d<17;d++){let f=d/16,u=d*2.39996+.5,m=Math.cos(u),y=Math.sin(u),p=.98-f*.42+d%3*.05,g=.1+f*.62,x=.35+f*.95,S=.085+d%4*.008,v=e.length/3,b=.02+f*.07,E=.33;for(let _=0;_<=16;_++){let M=_/16,T=g+x*M*M,R=Math.max(0,(M-.26)/.74),L=.009*(1-M)+S*Math.pow(Math.sin(Math.PI*Math.pow(R,.8)),.8);_&&(b+=Math.sin(T)*p/16,E+=Math.cos(T)*p/16);for(let D=-2;D<=2;D++){let O=D/2,C=Math.abs(O)*L*.38,H=b-Math.cos(T)*C,V=E+Math.sin(T)*C;if(e.push(m*H-y*O*L,V,y*H+m*O*L),l.copy(r).lerp(o,.15+M*.5+d%3*.14),D||l.lerp(a,.55),n.push(l.r,l.g,l.b),_<16&&D<2){let U=v+_*5+D+2;s.push(U,U+5,U+1,U+1,U+5,U+6)}}}}let c=new ze;c.setAttribute("position",new ee(e,3)),c.setAttribute("color",new ee(n,3)),c.setIndex(s),c.computeVertexNormals();let h=Gt(new Ei([[0,0],[.145,0],[.16,.015],[.205,.34],[.222,.345],[.226,.385],[.2,.39],[.192,.33]].map(d=>new mt(...d)),40),St("#ffffff",{roughness:.4,side:Ce}));return Se(h,pe(.196,.02,St("#4a3423",{roughness:1}),0,.335,0),Gt(c,new Ve({vertexColors:!0,roughness:.5,side:Ce,shadowSide:Ce})))}var Of=(i,t,e,n=!1)=>Gt(new hi(new li(i.map(s=>new F(...s)),n),40,t,8,n),e);function ev(i,t,e){let n=new li(t.map(([l,c])=>new F(0,l,c))),s=50,r=new we(i,1,1,s),o=r.attributes.position,a=new F;for(let l=0;l<=s;l++){n.getPointAt(l/s,a);for(let c=0;c<2;c++)o.setXYZ(l*2+c,c?i/2:-i/2,a.y,a.z)}return r.computeVertexNormals(),Gt(r,e)}var Bf={"gran-formato"(){let i=_r(4.1,.95);i.position.y=2.35;let t=[-1,1].flatMap(r=>[_t(.16,1.9,.16,St(J.navy),r*1.6,.98,-.1),_t(.2,.12,1.3,St(J.navy),r*1.6,.08,0)]),e=ev(2.7,[[2.2,.2],[2.16,.55],[1.8,.74],[1.1,.76],[.45,.8],[.16,.98],[.08,1.3],[.07,1.75]],Pe(nn(2.7/3.2,0))),n=pe(.2,3,St("#fff"),0,1.2,-.5);n.rotation.z=Math.PI/2;let s=Se(i,t,e,n);return s.userData.tick=r=>{i.userData.head.position.x=Math.sin(r*1.6)*i.userData.range},s},lona(){let i=new Kt;i.add(_t(4.1,2.05,.16,St(J.navy),0,2.3,0,.04),In(3.94,1.9,Pe(nn(2.07,1,.4)),0,2.3,.09)),i.add(pe(.11,1.4,ue(),0,.7,-.12),_t(1,.1,.7,ue(),0,.06,-.1),_t(4.3,.07,.5,ue(),0,1.2,.2));for(let t of[-1.4,0,1.4])i.add(Oe([t,1.22,.1],[t,1.12,.75],.025,ue()),ae(_t(.3,.1,.16,St("#1b2836")),t,1.15,.8,-.7));for(let t of[-1.92,1.92])for(let e of[1.42,3.18])i.add(ae(Gt(new En(.04,.016,8,16),ue()),t,e,.1));return i},viniles(){let t=new tn,e=.52,n=St("#141b24",{roughness:.8}),s=ue(),r=new en({color:"#0d1c2e",roughness:.05,metalness:.2,clearcoat:1});t.moveTo(-1.95,.42),t.lineTo(-1.95,1.8),t.quadraticCurveTo(-1.93,2.12,-1.62,2.14),t.lineTo(.5,2.12),t.quadraticCurveTo(.86,2.1,1.06,1.82),t.lineTo(1.4,1.32),t.quadraticCurveTo(1.9,1.22,1.95,.92),t.lineTo(1.95,.42),t.lineTo(1.22+e,.42),t.absarc(1.22,.42,e,0,Math.PI,!1),t.lineTo(-1.2+e,.42),t.absarc(-1.2,.42,e,0,Math.PI,!1),t.closePath();let o=Me(2048,1120,(u,m,y)=>{u.drawImage(nn(1.83,1).image,0,0,m,y);let p=x=>(x/3.9+.5)*m,g=x=>y-x/2.13*y;u.fillStyle=J.navy,u.beginPath(),u.roundRect(p(-1.72),g(1.93),m*.4,y*.42,40),u.fill(),gn(u,p(-.94),g(1.48),m*.35),u.strokeStyle="rgba(4,20,42,.55)",u.lineWidth=5;for(let[x,S]of[[-.02,.98],[-.62,.02]])u.strokeRect(p(x),g(2),(S-x)/3.9*m,y*.7)});o.wrapS=o.wrapT=Cn,o.repeat.set(1/3.9,1/2.13),o.offset.set(.5,0);let a=new en({map:o,roughness:.3,clearcoat:1,clearcoatRoughness:.08}),l=new Kt;l.add(Gt(new hn(t,{depth:1.44,bevelSize:.07,bevelThickness:.11,bevelSegments:6,curveSegments:20}),[a,He(J.yellow)],0,0,-.72),_t(3.7,.75,1.3,n,0,.82,0,.05));let c=new tn;c.moveTo(.08,1.32),c.lineTo(.08,1.9),c.lineTo(.6,1.9),c.quadraticCurveTo(.78,1.88,.88,1.72),c.lineTo(1.13,1.32),c.closePath();for(let u of[.84,-.86])l.add(Gt(new hn(c,{depth:.02,bevelEnabled:!0,bevelSize:.015,bevelThickness:.008,bevelSegments:1}),r,0,0,u));let h=_t(.04,.7,1.36,r,1.3,1.62,0,.02);h.rotation.z=.6,l.add(h,_t(.02,.5,1.1,r,-2.02,1.55,0,.01));for(let u of[-1.2,1.22])for(let m of[-1,1]){let y=new Kt,p=Gt(new En(.33,.115,18,44),St("#15181c",{roughness:.92})),g=pe(.25,.16,Ai(),0,0,0,.25,40);p.scale.z=1.25,g.rotation.x=Math.PI/2,y.add(p,g,ae(pe(.2,.02,n,0,0,0),0,0,.085,Math.PI/2));for(let x=0;x<5;x++){let S=x*1.2566;y.add(ae(_t(.065,.22,.03,s),Math.sin(S)*.11,Math.cos(S)*.11,.1,0,0,-S))}y.add(ae(pe(.05,.04,s),0,0,.11,Math.PI/2)),ae(y,u,.43,m*.74,0,m<0?Math.PI:0),y.userData.side=m,(l.userData.wheels||=[]).push(y),l.add(y)}let d=St("#ffffff",{emissive:"#fff3cc",emissiveIntensity:.7,roughness:.1}),f=St("#d3122b",{emissive:"#d3122b",emissiveIntensity:.35,roughness:.2});l.add(_t(.18,.22,1.62,n,1.98,.5,0,.07),_t(.05,.2,.8,n,2.03,.86,0,.03),_t(.16,.2,1.6,n,-2,.5,0,.06),_t(.02,.13,.42,St("#fff"),2.075,.52,0,.01));for(let u=0;u<4;u++)l.add(_t(.03,.012,.76,s,2.055,.8+u*.04,0,.004));for(let u of[-1,1])l.add(_t(.1,.17,.3,d,1.98,.92,u*.57,.05),_t(.05,.42,.12,f,-2.02,1.12,u*.7,.02),_t(.16,.2,.09,n,1.06,1.42,u*.98,.04),Oe([1,1.36,u*.84],[1.05,1.38,u*.95],.02,n),_t(.16,.035,.03,s,.16,1.16,u*.84,.012),_t(.16,.035,.03,s,-.14,1.16,u*.84,.012),Oe([-1.6,2.24,u*.6],[.3,2.24,u*.6],.025,s),Oe([-1.4,2.12,u*.6],[-1.4,2.24,u*.6],.02,s),Oe([.1,2.12,u*.6],[.1,2.24,u*.6],.02,s));for(let u of[-1.2,-.5,.1])l.add(Oe([u,2.25,-.6],[u,2.25,.6],.02,s));return l},canvas(){let e=Me(2200,1400,(h,d,f)=>{let u=h.createLinearGradient(0,0,0,f*.7);u.addColorStop(0,"#2b2a78"),u.addColorStop(.45,"#e0417a"),u.addColorStop(.8,"#ff9d3c"),u.addColorStop(1,"#ffe08a"),h.fillStyle=u,h.fillRect(0,0,d,f),h.fillStyle="#fff3c4",h.beginPath(),h.arc(d*.53,f*.45,f*.13,0,7),h.fill(),["#8a2f86","#54287f","#2a2166","#0f1d4a"].forEach((m,y)=>{h.fillStyle=m,h.beginPath(),h.moveTo(0,f);for(let p=0;p<=d;p+=12)h.lineTo(p,f*(.52+y*.12)-Math.abs(Math.sin(p*.0025*(1+y*.35)+y*2))*f*(.2-y*.035)-Math.sin(p*.013+y)*12);h.lineTo(d,f),h.fill()})}),n=new Kt,s=St("#f3ead9",{roughness:.9}),r=3.5,o=2,a=.15;n.add(_t(4.1,3.3,.14,s,0,1.65,-.72,.03),_t(4.1,.16,.06,St("#fff"),0,.1,-.62,.015),_t(4.1,.05,1.7,Ps(),0,.025,.1,.015)),[[-1.2,.98,1.55],[0,1.18,2],[1.2,.98,1.55]].forEach(([h,d,f])=>{let u=(v,b,E,_)=>{let M=e.clone();return M.repeat.set(b-v,_-E),M.offset.set(v,E),M.needsUpdate=!0,Lf(M)},m=(h-d/2+r/2)/r,y=(h+d/2+r/2)/r,p=(o-f)/2/o,g=1-p,x=.02,S=Gt(new $e(d,f,a),[u(y-x,y,p,g),u(m,m+x,p,g),u(m,y,g-x,g),u(m,y,p,p+x),u(m,y,p,g),St("#fff")],h,2.02,-.65+a/2+.02);n.add(S)}),n.add(Oe([-1.7,3.2,-.2],[1.7,3.2,-.2],.025,St("#1b2836")));for(let h of[-1.2,0,1.2])n.add(ae(pe(.07,.2,St("#1b2836"),0,0,0,.09),h,3.12,-.22,.7),Oe([h,3.2,-.2],[h,3.2,-.62],.018,St("#1b2836")));let l=St("#35a2db",{roughness:.95}),c=Ps();n.add(_t(2.2,.26,.72,l,-.35,.3,.1,.1),_t(2.2,.42,.2,l,-.35,.52,-.2,.09),_t(.22,.42,.74,l,-1.42,.38,.1,.09),_t(.22,.42,.74,l,.72,.38,.1,.09));for(let h of[-1.35,.65])for(let d of[-.15,.38])n.add(pe(.03,.16,c,h,.11,d,.02));return n.add(ae(_t(.42,.36,.14,St(J.yellow,{roughness:.9}),0,0,0,.06),-.95,.56,.06,-.25,.15,.1),ae(_t(.4,.34,.14,St(J.magenta,{roughness:.9}),0,0,0,.06),.3,.55,.06,-.25,-.2,-.12)),n.add(ae(tv(),1.55,.05,.02)),n},offset(){let i=new Kt;for(let s=0;s<16;s++)i.add(ae(_t(1.7,.035,1.25,St(["#fff","#fff",J.blue,"#fff",J.yellow,"#fff",J.magenta,"#fff"][s%8]),0,0,0,.008),-1,.04+s*.04,.35,0,Math.sin(s*2.1)*.06+.25));i.add(ae(In(1.66,1.2,Pe(nn(1.38,5,.42))),-1,.68,.35,-Math.PI/2,0,.25)),[[-.62,.5,2],[0,-.5,0],[.62,.5,3]].forEach(([s,r,o],a)=>i.add(ae(Gt(new $e(.72,2.1,.02),Pe(nn(.34,o,a===1?.4:null))),-.55+s,1.72,-.75,0,r))),i.add(_t(2.3,.64,.7,St("#fff"),-.55,.33,-.75));let t=Me(800,620,(s,r,o)=>{s.fillStyle="#fff",s.fillRect(0,0,r,o),s.drawImage(nn(1.9,2).image,0,0,r,o*.42);for(let a=0;a<5;a++)for(let l=0;l<7;l++)s.fillStyle=l===6?J.magenta:J.navy,s.beginPath(),s.roundRect(60+l*100,o*.5+a*56,70,34,8),s.globalAlpha=l===6||a*7+l===17?1:.45,s.fill();s.globalAlpha=1}),e=ae(_t(1.75,1.4,.03,St(J.navy),0,0,0,.01),1.15,.7,.35,-.35),n=ae(In(1.7,1.32,Pe(t)),0,0,.02);e.add(n),i.add(e,ae(_t(1.75,1.4,.03,St(J.navy),0,0,0,.01),1.15,.7,-.14,.35));for(let s=0;s<12;s++)i.add(ae(Gt(new En(.06,.012,6,14),ue()),.4+s*.136,1.37,.11,0,Math.PI/2));return i},estructuras(){let i=new Kt,t=ue(),e=.16,n=(r,o,a,l)=>{let c=l==="y"?[[-e,0,-e],[e,0,-e],[e,0,e],[-e,0,e]]:[[0,-e,-e],[0,e,-e],[0,e,e],[0,-e,e]],h=(d,f)=>[0,1,2].map(u=>r[u]+(o[u]-r[u])*f+d[u]);c.forEach((d,f)=>{i.add(Oe(h(d,0),h(d,1),.035,t));let u=c[(f+1)%4];for(let m=0;m<a;m++)i.add(Oe(h(m%2?d:u,m/a),h(m%2?u:d,(m+1)/a),.016,t,5))})};n([-1.75,.1,0],[-1.75,3.1,0],9,"y"),n([1.75,.1,0],[1.75,3.1,0],9,"y"),n([-1.9,3.1,0],[1.9,3.1,0],11,"x");for(let r of[-1.75,1.75])i.add(_t(.8,.08,.9,St(J.navy),r,.05,0));let s=Se(_t(2.5,1.5,.18,St("#fff"),0,-.95,0,.05),In(2.36,1.36,Pe(nn(1.73,4,.42)),0,-.95,.1),Oe([-.9,0,0],[-.9,-.25,0],.02,t),Oe([.9,0,0],[.9,-.25,0],.02,t));return s.position.y=2.95,i.add(s),i.userData.tick=r=>{s.rotation.x=Math.sin(r*1.3)*.05},i},letras(){let i=new Kt,t=Ri(3.7,{depth:60,halo:"#fff0b8"});return t.position.set(0,1.85,.14),i.add(_t(4.3,2.75,.14,St(J.navy,{roughness:.4}),0,1.85,0,.05),t,_t(.12,.6,.12,ue(),-1.5,.3,-.05),_t(.12,.6,.12,ue(),1.5,.3,-.05)),i.userData.tick=(e,n)=>t.userData.glow(.55+n*.45),i},muebleria(){let i=new Kt,t=St("#fbfcfd",{roughness:.3}),e=Ps(),n=St("#17a2a2");i.add(_t(3.4,1.05,1,t,0,.6,.35,.05),_t(3.55,.1,1.15,e,0,1.17,.35,.03),_t(3.4,.1,1,St(J.navy),0,.06,.35)),i.add(In(3.2,.8,Pe(nn(4,5)),0,.6,.86));for(let o of[-1.65,1.65])i.add(_t(.12,3.1,.5,e,o,1.6,-.5));for(let o of[1.5,2.1])i.add(_t(3.3,.07,.5,e,0,o,-.5,.02));let s=[J.magenta,J.yellow,J.green,J.blue,"#f58220","#fff"];for(let o=0;o<2;o++)for(let a=0;a<9;a++){let l=.26+(a*7+o*5)%4*.05,c=-1.36+a*.34,h=1.54+o*.6,d=s[(a*5+o)%6];if(a%3===1)i.add(pe(.095,l*.72,He(d),c,h+l*.36,-.45),pe(.045,l*.18,He(d),c,h+l*.8,-.45),pe(.055,l*.12,St("#fff"),c,h+l*.94,-.45),pe(.097,l*.3,St("#fff"),c,h+l*.36,-.45));else{let f=new en({map:nn(.8,(a+o*2)%6),roughness:.45,clearcoat:.5}),u=St(d);i.add(Gt(new $e(.24,l,.2),[u,u,u,u,f,u],c,h+l/2,-.45))}}let r=Me(1024,190,(o,a,l)=>{o.fillStyle=J.navy,o.fillRect(0,0,a,l),gn(o,a/2,l/2,270)});i.add(_t(3.7,.74,.62,n,0,3.05,-.45,.05),In(3.5,.64,Pe(r),0,3.05,-.13)),i.add(Gt(new $e(1.5,.5,.8),gr("#e8f7ff",.1),.8,1.47,.35));for(let o of[.05,1.55])for(let a of[-.05,.75])i.add(Oe([o,1.22,a],[o,1.72,a],.016,ue()));for(let o of[-.05,.75])i.add(Oe([.05,1.72,o],[1.55,1.72,o],.016,ue()));for(let o of[.05,1.55])i.add(Oe([o,1.72,-.05],[o,1.72,.75],.016,ue()));for(let o=0;o<4;o++)i.add(pe(.12,.13,He(s[o]),.32+o*.32,1.29,.38,.09),Gt(new Ye(.125,20,12,0,7,0,1.57),St("#fff",{roughness:.6}),.32+o*.32,1.35,.38),Gt(new Ye(.035,12,8),He(J.magenta),.32+o*.32,1.48,.38));return i},acrilicos(){let i=new Kt,t=new tn;t.moveTo(-.62,0),t.lineTo(-.62,1.25),t.absarc(0,1.25,.62,Math.PI,0,!0),t.lineTo(.62,0),t.closePath();let e=new hn(t,{depth:.1,bevelSize:.015,bevelThickness:.015,bevelSegments:2,curveSegments:24});return[[-1.35,-.35,J.blue,.78],[1.35,-.35,J.green,.78],[0,.25,"#f58220",1.05]].forEach(([n,s,r,o])=>{let a=new li(t.getPoints(24).slice(1).map(d=>new F(d.x,d.y,.1)),!1,"catmullrom",.05),l=Se(Gt(e,gr("#e8f7ff",.16),0,.62,0),Gt(new hi(a,90,.02,6),St("#ffffff",{emissive:r,emissiveIntensity:.35,roughness:.2}),0,.62,0),_t(1.45,.62,.5,Ps(),0,.31,.05,.05)),c=pe(.46,.05,St(r,{roughness:.25}),0,1.86,.05);c.rotation.x=Math.PI/2;let h=new tn;for(let d=0;d<10;d++){let f=d*Math.PI/5+Math.PI/2,u=d%2?.12:.28;h[d?"lineTo":"moveTo"](Math.cos(f)*u,Math.sin(f)*u)}l.add(c,Gt(new hn(h,{depth:.03,bevelEnabled:!1}),St("#fff"),0,1.86,.08),_t(.8,.16,.02,ue(),0,.32,.31)),ae(l,n,0,s,0,-n*.22),l.scale.setScalar(o*1.2),i.add(l)}),i},copiado(){let i=new Kt;for(let e=0;e<7;e++)i.add(ae(Gt(new $e(1.75,.025,1),[...Array(2).fill(St("#fff")),Pe(e===6?nn(1.75,2,.42):nn(1.75,2)),...Array(3).fill(St("#fff"))]),-.95+Math.sin(e*.16)*.4,.05+e*.03,.55,0,.75-e*.13));let t=(e,n,s,r,o)=>{let a=Me(400,620,(c,h,d)=>{c.drawImage(nn(.645,e).image,0,0,h,d),c.fillStyle="#fff",c.beginPath(),c.roundRect(40,190,h-80,360,24),c.fill(),c.fillStyle=J.blue,c.beginPath(),c.arc(h/2,300,72,0,7),c.fill(),c.fillStyle="#fff",c.beginPath(),c.arc(h/2,284,26,0,7),c.fill(),c.beginPath(),c.arc(h/2,362,46,Math.PI,0),c.fill(),c.fillStyle=J.navy,c.fillRect(100,400,200,22),c.globalAlpha=.4,c.fillRect(130,438,140,12),c.globalAlpha=1;for(let f=0;f<24;f++)f%3&&c.fillRect(110+f*7.6,480,4,44);gn(c,h/2,98,190,e===1?J.navy:"#fff")}),l=ae(_t(1.25,1.94,.05,St("#fff"),0,0,0,.02),n,s,r,-.12,o,o*-.3);return l.add(ae(In(1.2,1.88,Pe(a)),0,0,.028),ae(_t(.32,.07,.06,ue()),0,.9,.01)),l};i.add(t(3,.25,1.35,-.35,.22),t(1,1.35,1.2,0,-.18)),i.add(Of([[1.25,2.1,0],[.9,3,-.4],[.1,3.3,-.7],[-.5,2.9,-.6],[.05,2.25,-.35]],.035,St(J.magenta))),i.add(ae(_t(1.5,2,.16,St(J.navy),0,0,0,.04),-1.15,1.05,-.6,-.15,.25));for(let e=0;e<13;e++)i.add(ae(Gt(new En(.1,.016,6,14),ue()),-1.85,.2+e*.14,-.42,Math.PI/2,0,.2));return i},display(){let i=(e,n)=>{let s=In(1.3,3.05,Pe(nn(.42622950819672134,e,n)),0,1.68,0,8,1),r=s.geometry.attributes.position;for(let o=0;o<r.count;o++)r.setZ(o,-Math.pow(r.getX(o)*1.1,2)*.12);return s.geometry.computeVertexNormals(),Se(_t(1.45,.2,.42,Ai(),0,.12,0,.07),s,_t(1.36,.06,.07,Ai(),0,3.22,0),Oe([0,.2,-.12],[0,3.2,-.06],.02,Ai()),_t(.1,.04,.8,Ai(),-.5,.02,0),_t(.1,.04,.8,Ai(),.5,.02,0))},t=Se(In(1.15,2.6,Pe(nn(.44,2)),0,1.5,.05),Oe([-.56,.25,0],[.56,2.78,-.02],.022,St("#222b36")),Oe([.56,.25,0],[-.56,2.78,-.02],.022,St("#222b36")),Oe([0,1.5,-.02],[0,.02,-.8],.022,St("#222b36")));return Se(ae(i(5,.3),-.85,0,.35,0,.18),ae(i(3,.3),.75,0,-.15,0,-.12),ae(t,1.75,0,.5,0,-.45))},promocionales(){let i=new Kt,t=St("#fff",{roughness:.25}),e=St("#5b2d8e"),n=new Kt;for(let l=0;l<8;l++){let c=Gt(new Ye(1.55,6,10,l*Math.PI/4,Math.PI/4,0,1.15),St([J.magenta,J.yellow,J.blue,"#fff"][l%4],{side:Ce,roughness:.6}));c.scale.y=.72,n.add(c)}n.add(pe(.025,2.6,ue(),0,-.1,0),pe(.03,.25,ue(),0,1.2,0),Of([[0,-1.3,0],[0,-1.6,0],[.14,-1.76,0],[.28,-1.6,0]],.05,e)),ae(n,-.55,2.05,-.5,-.3,0,.28),i.add(n);let s=Me(1024,420,(l,c,h)=>{l.fillStyle="#fff",l.fillRect(0,0,c,h),r(l,c,h),gn(l,c*.25,h*.45,330,J.navy),gn(l,c*.75,h*.45,330,J.navy)});function r(l,c,h){l.fillStyle=J.magenta,l.fillRect(0,h*.86,c,h),l.fillStyle=J.yellow,l.fillRect(0,h*.82,c,h*.05)}let o=Se(Gt(new mn(.5,.5,1.1,48,1,!0),new Ve({map:s,roughness:.2,side:Ce}),0,.55,0),pe(.49,.04,t,0,.03,0),pe(.46,.02,St("#4a2511",{roughness:.15}),0,.92,0),ae(Gt(new En(.5,.025,8,48),t),0,1.1,0,Math.PI/2),ae(Gt(new En(.3,.07,10,24,Math.PI),t),.48,.55,0,0,0,-Math.PI/2));ae(o,.95,0,.75,0,.25),o.children[0].rotation.y=-1.6,i.add(o);let a=ae(_t(1.15,1.6,.16,St(J.navy),0,0,0,.04),1.35,.82,-.4,-.18,-.3);return a.add(ae(_t(.09,1.62,.18,St(J.magenta),0,0,0,.02),.36),ae(new le(new we(.66,.36),new Fe({transparent:!0,map:Me(400,220,(l,c,h)=>gn(l,c/2,h/2,c*.96))})),-.16,.2,.085)),i.add(a),i.add(ae(nv(),-1.15,.02,1,0,.35)),[J.magenta,J.green,J.blue].forEach((l,c)=>i.add(ae(Se(pe(.05,1.1,St(l),0,0,0),pe(.05,.14,ue(),0,-.62,0,.01),pe(.03,.1,ue(),0,.6,0)),-.18+c*.2,.07,1.35+c*.06,Math.PI/2,0,-.4+c*.2))),i}};function nv(){let i=J.magenta,t=St(i,{roughness:.85}),e=new Kt,n=Gt(new Ye(.52,40,20,0,Math.PI*2,0,Math.PI/2),t);n.scale.set(1,.88,1.08);let s=new tn;s.absarc(0,0,.5,Math.PI*1.08,Math.PI*1.92,!1),s.bezierCurveTo(.5,-.75,.3,-.98,0,-.98),s.bezierCurveTo(-.3,-.98,-.5,-.75,-.476,-.12);let r=Gt(new hn(s,{depth:.03,bevelSize:.015,bevelThickness:.012,bevelSegments:2,curveSegments:24}),St(J.navy,{roughness:.8}));r.rotation.x=-Math.PI/2+.12,r.position.y=.03,r.rotation.z=0;let o=new le(new Ye(.53,24,12,Math.PI*.5-.5,1,.62,.62),new Fe({transparent:!0,map:Me(400,260,(a,l,c)=>gn(a,l/2,c/2,l*.8))}));return o.scale.set(1,.88,1.08),o.rotation.y=0,e.add(n,r,o,pe(.05,.03,St(J.navy),0,.47,0)),e}function as(i){return(Bf[i]||Bf.lona)()}var Te=matchMedia("(prefers-reduced-motion: reduce)").matches,Hh=F;function Jl(i,{onMove:t,onEnd:e,onTap:n}){let s=null;i.addEventListener("pointerdown",o=>{o.button||o.target.closest("a,button")||(s={x:o.clientX,lx:o.clientX,lt:o.timeStamp,v:0,moved:!1})}),addEventListener("pointermove",o=>{if(!s)return;if(!s.moved&&Math.abs(o.clientX-s.x)>6){s.moved=!0,i.classList.add("is-grabbing");try{i.setPointerCapture(o.pointerId)}catch{}}if(!s.moved)return;let a=o.clientX-s.lx,l=Math.max(1,o.timeStamp-s.lt);s.v=s.v*.6+a/l*.4,s.lx=o.clientX,s.lt=o.timeStamp,t(a)});let r=o=>{if(!s)return;let a=s;s=null,i.classList.remove("is-grabbing"),a.moved?e(o.timeStamp-a.lt>80?0:Zt(a.v,-1.6,1.6)):o.type==="pointerup"&&n?.(o)};addEventListener("pointerup",r),addEventListener("pointercancel",r)}function zf(i,{lines:t,onLayout:e,onFeed:n,zoom:s}){let r=new Kt,o=120,a=30,l=.85,c={y:0,z:0},h={map2:{value:null},uMix:{value:0},uCells:{value:new mt(90,70)}},d,f,u,m,y,p=null,g=null,x=0,S=Math.random()*1e6|0,v=0,b=null,E=0,_=0,M=0,T=0,R=null,L=-1,D={reprint(){if(h.uMix.value||!b)return;let U=S%Ao.length;do S=Math.random()*1e6|0;while(S%Ao.length===U);h.map2.value=H(...b),h.uMix.value=.001}},O=(U,et)=>{let Y=document.createElement("canvas").getContext("2d");Y.font='900 100px "JP Wide"';let $=et?.86:.95,Z=Math.min(...t.map(pt=>(U-(et?.5:.9))/(Y.measureText(pt).width/100)),1.5);return{pad:$,size:Z,textH:$+Z*t.length}},C=0;function H(U,et,Y){let $=Math.min(2048,Math.round(U*200))/U;return Me(Math.round(U*$),Math.round(et*$),(Z,pt,Et)=>{let{pad:st,size:Mt}=O(U,Y);Z.fillStyle="#fff",Z.fillRect(0,0,pt,Et);let bt=C*$;Zl(Z,pt,Et,bt,Y?.62*$:$,S),["#00a0dc",J.magenta,J.yellow,"#16181d",J.green,J.navy].forEach((At,Dt)=>{Z.fillStyle=At,Z.fillRect((.22+Dt*.2)*$,.26*$,.2*$,.13*$)}),Z.strokeStyle=J.navy,Z.lineWidth=.012*$;let Ct=pt-.32*$,yt=.33*$,Rt=.09*$;Z.beginPath(),Z.arc(Ct,yt,Rt,0,7),Z.moveTo(Ct-Rt*1.6,yt),Z.lineTo(Ct+Rt*1.6,yt),Z.moveTo(Ct,yt-Rt*1.6),Z.lineTo(Ct,yt+Rt*1.6),Z.stroke();let ne=At=>`900 ${At}px "JP Wide"`,xt=Mt*$;Z.font=ne(xt),Z.fillStyle=J.navy,Z.textBaseline="alphabetic",t.forEach((At,Dt)=>Z.fillText(At,(Y?.25:.45)*$,st*$+xt*(.78+Dt)))})}function V(U,et,Y){let Z=Math.min(U,.8640500000000001),pt=m-.55*(1-Math.cos(Z/.55)),Et=.2+.55*Math.sin(Z/.55);if(U>Z&&(pt-=U-Z,Et+=(U-Z)*.02),et<l&&U>Z){let Mt=(l-et)/.3;pt+=l-et-.3*Math.sin(Mt),Et+=.3*(1-Math.cos(Mt))}Y.y=pt,Y.z=Et}return{group:r,size:null,api:D,layout(U,et){r.clear();let Y=U<7,$=Math.min(U*(Y?.98:.88),14),Z=Y?.95:Zt(et*.16,1.1,1.6);d=_r($,Z),d.position.set(0,et/2-.78-Z/2,0),r.add(d),y=($-Math.min($*.12,1.25)*2)*.96,m=d.position.y-Z*.1,u=m+et/2+(Y?.2:.55),x=O(y,Y).textH;let pt=s(.78),Et=y/2-(Y?.25:.45),st=m+.24-x,Mt=e({left:U/2-Et*pt,top:et/2-st*pt,width:Et*2*pt})/pt;R={m:pt,y1:st,slot:et/2-(m-.3)*pt,top:et/2-st*pt};let bt=Y?.62:1;C=Math.max(u*(Y?.74:.66),x+Mt+1.32*bt),g?.dispose(),h.map2.value?.dispose(),h.map2.value=null,h.uMix.value=0,b=[y,u,Y],g=H(y,u,Y),h.uCells.value.set(y*11,u*11);let Ct=Pe(g,{side:Vn,specularIntensity:.04});Ct.onBeforeCompile=Rt=>{Object.assign(Rt.uniforms,h),Rt.fragmentShader=`uniform sampler2D map2; uniform float uMix; uniform vec2 uCells;
`+Rt.fragmentShader.replace("#include <map_fragment>",`
          vec4 A = texture2D( map, vMapUv );
          if ( uMix > 0. ) { vec4 B = texture2D( map2, vMapUv ); vec2 q = mat2( .7071, -.7071, .7071, .7071 ) * ( vMapUv * uCells ); float k = clamp( uMix * 1.6 - ( 1. - vMapUv.y ) * .6, 0., 1. ); A = mix( A, B, smoothstep( 0., .05, k * .8 - length( fract( q ) - .5 ) ) ); }
          diffuseColor *= A;`)},f=No(y,o,Ct,a);let yt=new le(f.geometry,St(J.navy,{side:Ze,roughness:.6}));yt.frustumCulled=!1,f.add(yt),r.add(f)},update(U){p??=U.t;let et=Te?1:Zt((U.t-p-.15)/2.2),Y=7,$=et*Y,Z=et>=1?1:(Math.floor($)+sn(Zt($%1*1.5-.25)))/Y,pt=Math.max(.35,u*Z),Et=d.userData;h.uMix.value&&(h.uMix.value=Math.min(1,h.uMix.value+U.dt/(Te?.01:2.1)),h.uMix.value>=1&&(g.dispose(),g=h.map2.value,f.material.map=g,h.map2.value=null,h.uMix.value=0)),T=et<1?$*Math.PI:Math.max(T,Y*Math.PI)+U.dt*(Te?0:h.uMix.value?7.5:.8),Et.head.position.x=Math.cos(T)*Et.range,Et.beam.material.opacity=et<1||h.uMix.value?.95:.25,E=ke(E,Zt(Math.hypot(U.wx-_,U.wy-M)/Math.max(U.dt,.004)*.012,0,.2),3,U.dt),_=ke(_,U.wx,9,U.dt),M=ke(M,U.wy,9,U.dt);let st=f.geometry.attributes.position,Mt=f.geometry.attributes.uv;for(let yt=0;yt<=o;yt++){let Rt=pt*yt/o;V(Rt,pt-Rt,c);let ne=Te?0:Math.sin(U.t*1.1-Rt*.9)*.035*Zt(Rt/3);for(let xt=0;xt<=a;xt++){let At=yt*(a+1)+xt,Dt=xt/a-.5,N=Dt*y,X=Math.hypot(N-_,c.y-M);st.setXYZ(At,N,c.y,c.z+ne+U.mx*.02*Rt*Dt+(Te||X>3?0:E*Zt(Rt/1.5)*Math.exp(-X*X*.55)*Math.cos(X*3.2-U.t*8))),Mt.setXY(At,Dt+.5,(pt-Rt)/u)}}st.needsUpdate=Mt.needsUpdate=!0,f.geometry.computeVertexNormals();let bt=Math.max(0,u-pt)*R.m*100,Ct=Math.max(0,R.slot*100-R.top*100+bt);bt!==L&&(L=bt,n(bt,bt?Ct:0,et>=1))}}}function Hf(i,{words:t}){let e=new Kt,n=260,s=1.25,r=[J.magenta,J.blue,J.navy,J.green],o,a,l=Me(4096,160,(h,d,f)=>{h.fillStyle=J.yellow,h.fillRect(0,0,d,f);let u=74,m=()=>t.reduce((S,v)=>S+h.measureText(v).width,0);h.font='900 92px "JP Wide"';let y=Math.min(92,Math.floor(92*(d-u*t.length)/m()));h.font=`900 ${y}px "JP Wide"`;let p=m()+u*t.length,g=(d-p)/t.length,x=u/2;h.textBaseline="middle",t.forEach((S,v)=>{h.fillStyle=J.navy,h.fillText(S,x,f/2+y*.04),x+=h.measureText(S).width,h.fillStyle=r[v%4],h.beginPath(),h.arc(x+(u+g)/2,f/2,13,0,7),h.fill(),x+=u+g}),h.fillStyle=J.navy,h.fillRect(0,0,d,5),h.fillRect(0,f-5,d,5)}),c=Me(1024,64,(h,d,f)=>{h.fillStyle=J.magenta,h.fillRect(0,0,d,f),xr(h,0,0,d,f,J.yellow,14)});return l.wrapS=c.wrapS=Cn,c.repeat.x=3,{group:e,size:null,layout(h){a=h+3,e.clear(),o=No(1,n,Pe(l,{side:Vn}),4);let d=new le(o.geometry,Pe(c,{side:Ze}));d.frustumCulled=!1,o.add(d),e.add(o);let f=o.geometry.index.array;for(let u=0;u<f.length;u+=3){let m=f[u];f[u]=f[u+1],f[u+1]=m}},update(h){let d=o.geometry.attributes.position,f=o.geometry.attributes.uv,u=Te?0:h.t,m=Math.min(1,a/11),y=25.6*1.25*m,p=s*m/2,g=(Zt(h.p*1.25-.1)*2-1)*a*.62;for(let x=0;x<=n;x++){let S=(x/n-.5)*a,v=(S-g)/(1.5*m+.5),b=(Te?0:(Math.tanh(v)+1)*Math.PI)+Math.sin(S*.55+u*.7)*.28,E=Math.sin(S*.5+u*.5)*.42*m,_=Math.sin(S*.8+u*.4)*.4+Math.exp(-v*v)*.5;for(let M=0;M<5;M++){let T=1-M/2,R=x*5+M;d.setXYZ(R,S,E+Math.cos(b)*T*p,_+Math.sin(b)*T*p),f.setXY(R,S/y+u*.012+h.p*.28,1-M/4)}}d.needsUpdate=f.needsUpdate=!0,o.geometry.computeVertexNormals()}}}var iv=()=>new Ei([[0,0],[2.24,0],[2.31,-.015],[2.35,-.06],[2.35,-.12],[2.31,-.165],[2.24,-.18],[2.12,-.18],[2.12,-.27],[2.2,-.3],[2.2,-.36],[0,-.36]].map(i=>new mt(...i)).reverse(),96),sv,rv=new Fe({color:"#ffffff"}),kf=()=>{let i=new le(new En(2.135,.035,8,96),rv);return i.rotation.x=Math.PI/2,i.position.y=-.225,Se(Gt(sv||=iv(),Kn("#f6f8fa")),i)};function Gf(i,{services:t,onChange:e,onOpen:n}){let s=new Kt,r=t.length,o=0,a=0,l=!1,c=-1,h=10,d=6,f=1,u=0,m=0,y=x=>(x%r+r*1.5)%r-r/2,p={detail:0,go(x){a=Math.round(a+y(x-a)),l=!1},step(x){a=Math.round(a)+x},get index(){return c}},g=t.map(x=>{let S=new Kt,v=new Kt;return S.add(v),S.visible=!1,s.add(S),{h:S,turn:v,ready:null,load(){this.ready||(this.ready=as(x.id),v.add(kf(),this.ready),this.tick=this.ready.userData.tick)}}});return Jl(i,{onMove(x){l=!0,o-=x/(h*100)*2.6,a=o},onEnd(x){l=!1,a=Math.round(o-x*.9)},onTap(x){if(!i.contains(x.target))return;let S=i.getBoundingClientRect(),v=(x.clientX-S.left)/S.width;v<.27?p.step(-1):v>.73?p.step(1):n(c)}}),i.addEventListener("pointermove",x=>{x.pointerType==="mouse"&&(m=(x.clientX-i.getBoundingClientRect().left)/i.clientWidth-.5)}),i.addEventListener("pointerleave",()=>{m=0}),{group:s,size:null,api:p,layout(x,S){h=x,d=S,f=Math.min(S/5.3,x/4.9),g[0].load()},parts:[0,1,r-1,2,r-2,...[...Array(r-5).keys()].map(x=>x+3)].map(x=>()=>(g[x].load(),g[x].h)),need:5,update(x){l||(o=Te?a:ke(o,a,6,x.dt));let S=(Math.round(o)%r+r)%r;S!==c&&(c=S,e(c)),u=Te?p.detail:ke(u,p.detail,6,x.dt);let v=h>8;g.forEach((b,E)=>{let _=y(E-o),M=Math.abs(_);if(b.h.visible=M<2.45,!b.h.visible)return;b.load();let T=_*.62,R=Math.max(h*.46,5.2),L=Zt(1-M),D=f*(.42+.58*sn(L))*Zt((2.45-M)*2)*(1-u*Zt(M*1.6))*(1-u*(v?.04:.28));b.h.position.set(Math.sin(T)*R-u*(v?h*.24:0),-d*.27+(1-L)*.25*f+u*(v?0:d*.4),(Math.cos(T)-1)*R*.5+L*.6),b.h.scale.setScalar(Math.max(.001,D)),b.h.rotation.x=.17,b.turn.rotation.y=-.32-_*.7+L*(m*1.5+(Te?0:Math.sin(x.t*.5)*.16)),b.tick?.(x.t,x.night)})}}}function*Vf(){let i=new Kt,t=new Kt,e=.3;i.add(t);let n=Te?1.25:0,s=(O,C)=>[(O+86.25)*1.03,(C-14.85)*1.06],r=[J.magenta,J.blue,"#f58220"],o=[Kn("#ffffff"),St(J.navy)];for(let O of Rh){let C=[];for(let H=0;H<O.length;H+=2)C.push(new mt(...s(O[H],O[H+1])));t.add(Gt(new hn(new tn(C),{depth:e-.04,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:2}),o))}let a=Rh[0],l=190,c=104,h=-89.45,d=-83.05,f=12.9,u=16.1,m=new Float32Array(l*c),y=a.length/2,p=(O,C)=>{let H=!1,V=81;for(let $=0,Z=y-1;$<y;Z=$++){let pt=a[$*2],Et=a[$*2+1],st=a[Z*2],Mt=a[Z*2+1];Et>C!=Mt>C&&O<(st-pt)*(C-Et)/(Mt-Et)+pt&&(H=!H);let bt=st-pt,Ct=Mt-Et,yt=Zt(((O-pt)*bt+(C-Et)*Ct)/(bt*bt+Ct*Ct||1)),Rt=O-pt-bt*yt,ne=C-Et-Ct*yt;V=Math.min(V,Rt*Rt+ne*ne)}if(!H)return 0;V=Math.sqrt(V);let U=1-Math.abs(2*Cs(O*1.5+60,C*1.9+20,11,4)-.95)*1.5,et=Zt((-84.1-O)/1.7),Y=1-.85*Math.exp(-((O+87.9)**2*14+(C-15.45)**2*5));return Zt((V-.035)/.24)*(.25+.75*U)*(.12+.88*et)*Y};for(let O=0;O<c;O++){yield;for(let C=0;C<l;C++)m[O*l+C]=p(h+(d-h)*C/(l-1),f+(u-f)*O/(c-1))}let g=[.2,.34,.48,.6,.71,.81],x=["#e4f1c3","#c6e07f","#a3cb3e","#7fae1f","#5b8d1c","#2f6b2b"],S=.075,v=[];for(let[O,C]of g.entries()){yield;let H=Af(m,l,c,C,(U,et)=>s(h+(d-h)*U/(l-1),f+(u-f)*et/(c-1)));if(!H.length)continue;let V=Gt(new hn(H,{depth:S,bevelEnabled:!1,curveSegments:1}),St(x[O],{roughness:.75}));V.userData.z=e+O*S,v.push(V),t.add(V)}yield;let b=(O,C)=>e+g.filter(H=>p(O,C)>H).length*S+.01,[E,_]=s(-88.025,15.525),M=b(-88.025,15.525),T=[[-87.2,14.1],[-86.8,15.75],[-87.2,13.3],[-88.6,14.6],[-86.2,14.8],[-85.9,15.9],[-84.4,15.4],[-85.6,14.2],[-86.5,16.33]].map(([O,C],H)=>{let[V,U]=s(O,C),et=b(O,C),Y=Math.hypot(V-E,U-_),$=new vs(new Hh(E,_,M),new Hh((V+E)/2,(U+_)/2,Math.max(et,M)+.7+Y*.5),new Hh(V,U,et)),Z=Gt(new hi($,48,.032,10),He(r[H%3])),pt=pe(.12,.1,He(r[H%3]),V,U,et+.03),Et=Gt(new Ye(.07,16,12),St("#fff"));return pt.rotation.x=Math.PI/2,t.add(Z,pt,Et),{t:Z,dot:pt,go:Et,c:$,n:Z.geometry.index.count,o:H*.37}}),R=He(J.magenta),L=Gt(new Wr(.3,.85,40),R,0,0,.48);L.rotation.x=-Math.PI/2;let D=Se(Gt(new Ye(.36,40,28),R,0,0,1.05),Gt(new Ye(.15,24,16),St("#fff"),0,-.1,1.33),L);return t.add(D),{group:i,size:[7.2,4.8],update(O){!Te&&O.vis>.35&&(n=ke(n,1.25,1.1,O.dt)),v.forEach((C,H)=>{let V=Qn(Zt(n*2.4-H*.16));C.position.z=C.userData.z+(1-V)*(1.2+H*.5),C.visible=V>.01}),T.forEach((C,H)=>{let V=sn(Zt(n*2-1-H*.08));C.t.geometry.setDrawRange(0,Math.floor(C.n*V/60)*60),C.dot.scale.setScalar(Math.max(.001,Qn(Zt(V*3-2))));let U=(O.t*.32+C.o)%1.6;C.go.visible=!Te&&V>.98&&U<1,C.go.visible&&C.c.getPoint(U,C.go.position)}),D.position.set(E,_,M-.05+(1-Qn(Zt(n*2.2-.5)))*4+(Te?0:Math.abs(Math.sin(O.t*1.8))*.06)),t.rotation.set(-.78-O.my*.1,0,O.mx*.12+(O.p-.5)*-.3)}}}function Wf(i,{colors:t}){let e=new Kt,n=new Hl().parse(Sf),s=0,r=0,o=new kl(String(t.length),{font:n,size:3.1,depth:.1,curveSegments:12,bevelEnabled:!1});o.center();let a=t.map(l=>{let c=Gt(o,St(l,{roughness:.4}));return e.add(c),c});return i.addEventListener("pointerenter",()=>{r=1}),i.addEventListener("pointerleave",()=>{r=0}),{group:e,size:[5.8,4.4],update(l){s=Te?.5:ke(s,.35+l.vis*.35+r*.6,3,l.dt),a.forEach((c,h)=>{let d=h-(a.length-1)/2;c.position.set(d*.088*s,d*-.064*s,d*.24*s)}),e.rotation.set(.16-l.my*.15,-.5+l.mx*.25,0)}}}function qf(i,{items:t,onChange:e}){let n=new Kt,s=t.length,r=22,o=12,a=0,l=0,c=0,h=-1,d=14,f=6,u=!1,m={step(x){l=Zt(Math.round(l)+x,0,s-1)}},y=new we(1,1,r,o).attributes.position.array,p=Oe([-30,0,0],[30,0,0],.03,ue());n.add(p);let g=t.map(x=>{let S=new Kt,v=new we(1,1,r,o),b=Gt(v,Pe(Lo(x.img,1.975)));b.frustumCulled=!1;let E=[-1,1].map(()=>_t(.16,.34,.16,St(J.yellow),0,.02,.02,.03));return S.add(b,...E),n.add(S),{h:S,geo:v,clips:E}});return Jl(i,{onMove(x){u=!0,a=Zt(a-x/(f*112),-.4,s-.6),l=a},onEnd(x){u=!1,l=Zt(Math.round(a-x*1.1),0,s-1)},onTap(x){if(!i.contains(x.target))return;let S=i.getBoundingClientRect(),v=Math.round((x.clientX-S.left-S.width/2)/100/(f*1.1));v&&m.step(v)}}),{group:n,size:null,api:m,layout(x,S){d=x,f=Math.min(x*.84,(S-1.5)*1.98,9.4)},update(x){let S=a;u||(a=Te?l:ke(a,l,5,x.dt)),c=ke(c,Zt((a-S)/Math.max(x.dt,.004),-5,5),7,x.dt);let v=Zt(Math.round(a),0,s-1);v!==h&&(h=v,e(v));let b=f/1.975,E=b/2+.12,_=Te?0:x.t;p.position.y=E,g.forEach((M,T)=>{let R=T-a,L=Math.abs(R);if(M.h.visible=L<d/f/2+1.1,!M.h.visible)return;let D=Zt(1-L)*.5,O=M.geo.attributes.position;M.h.position.set(R*f*1.1,E,0),M.clips.forEach((C,H)=>{C.position.x=(H?.4:-.4)*f});for(let C=0;C<O.count;C++){let H=y[C*3],V=y[C*3+1],U=.5-V,et=U*U;O.setXYZ(C,H*f+c*et*.22,-U*b,et*(D+Math.abs(c)*.28)+U*(Math.sin(H*7+_*1.3+T)*.07+Math.sin(H*12+_*3+T+c)*.05*Math.min(2,Math.abs(c)))+Math.abs(Math.sin((H+.1)*Math.PI*2.5))*.03)}O.needsUpdate=!0,M.geo.computeVertexNormals()})}}}function Xf(i,{images:t}){let e=new Kt,n=t.length,s=[.1,.95,-.95,.55,-.4],r=[0,.05,-.06,.035,-.03],o=m=>-1.15+m*.62,a=m=>1.5-m*.55,l=vo.lerp,c=0,h=0,d=1,f=0,u=t.map(m=>{let y=Se(_t(4.3,2.35,.1,St("#fff"),0,0,0,.03),In(4.1,2.15,Pe(Lo(m,1.9069767441860463)),0,0,.056),Gt(new $e(4.5,2.55,.05),gr("#eaf7ff",.05),0,0,.16));y.children[2].castShadow=!1;for(let p of[-1,1])for(let g of[-1,1]){let x=pe(.085,.34,ue(),p*2.1,g*1.12,.08);x.rotation.x=Math.PI/2,y.add(x)}return e.add(y),y});return i.addEventListener("click",()=>{f=Math.min(f+1,2)}),{group:e,size:[6.9,5.4],update(m){h=Te?1:ke(h,Zt(m.vis*1.6),3,m.dt),d=Math.min(1,d+m.dt/(f?.65:1.05)),d>=1&&f&&(f--,c=(c+1)%n,d=Te?1:0),u.forEach((y,p)=>{let g=((p-c)%n+n)%n,x,S,v,b;if(g===n-1){let E=sn(Zt(d/.46)),_=sn(Zt((d-.54)/.46));x=d<.5?l(s[0],-6.1,E):l(-6.1,s[g],_),S=l(o(0),o(g),sn(d)),b=l(r[0],r[g],d)+Math.sin(d*Math.PI)*.07,v=l(a(0)+.35*Qn(Zt(d/.2)),a(g),Zt((d-.46)/.08))}else{let E=sn(Zt((d-.04-g*.04)/.42));x=l(s[g+1],s[g],E),S=l(o(g+1),o(g),E),v=l(a(g+1),a(g),E),b=l(r[g+1],r[g],E)}y.position.set(x*h,S*h,v),y.rotation.z=b*h}),e.rotation.set(-m.my*.08+.06,m.mx*.14-.26,0)}}}function Yf(i,{onTurn:t}){let e=new Kt,n=new Kt,s=2.75,r=3.82,o=s/r,a=24;e.add(n);let l=[["cat-1","cat-2"],["m-granformato","m-letras"],["m-viniles","m-muebleria"],["m-acrilicos","m-promo"],["m-canvas","cat-3"]],c=l.length,h=0,d=!1,f=-s/2,u={go(g){d=!0,h=Zt(g,0,c),t?.(h,c)},step(g){u.go(h+g)}},m=l.map(([g,x],S)=>{let v=new we(1,r,a,1),b=S===0||S===c-1,E=v.attributes.uv,_=v.clone();for(let R=0;R<E.count;R++)_.attributes.uv.setX(R,1-E.getX(R));_.setAttribute("position",v.attributes.position);let M=Gt(v,Pe(Lo(g+".webp",o),{side:Vn,roughness:.5})),T=Gt(_,Pe(Lo(x+".webp",o),{side:Ze,roughness:.5}));return M.frustumCulled=T.frustumCulled=!1,n.add(M,T),{geo:v,back:_,a:0,hard:b}}),y=_t(s-.08,r-.1,.1,St("#f4f7fa"),s/2,0,-.1,.01),p=_t(s-.08,r-.1,.1,St("#f4f7fa"),-s/2,0,-.1,.01);return n.add(y,p),Jl(i,{onMove(){},onEnd(g){Math.abs(g)>.05&&u.step(g<0?1:-1)},onTap(g){if(!i.contains(g.target))return;let x=i.getBoundingClientRect();u.step(g.clientX>x.left+x.width/2?1:-1)}}),{group:e,size:[6.7,4.9],api:u,update(g){!d&&g.vis>.75&&u.go(1),m.forEach((x,S)=>{let v=S<h?1:0;x.a=Te?v:ke(x.a,v,3.2+S*.15,g.dt),Math.abs(x.a-v)<8e-4&&(x.a=v);let b=x.a*Math.PI,E=Math.sin(b)*(x.hard?.35:1.15)*(v?1:-1),_=x.geo.attributes.position,M=s/a,T=0,R=vo.lerp((c-S)*.022,S*.022,x.a);for(let L=0;L<=a;L++){_.setXYZ(L,T,r/2,R),_.setXYZ(L+a+1,T,-r/2,R);let D=L/a,O=b-E*(D-.35)+.16*Math.cos(b)*(1-D)*(1-D);T+=Math.cos(O)*M,R+=Math.sin(O)*M}_.needsUpdate=!0,x.geo.computeVertexNormals(),x.back.setAttribute("normal",x.geo.attributes.normal)}),y.visible=h<c,p.visible=h>0&&m[0].a>.9,f=ke(f,h===0?-s/2:h===c?s/2:0,Te?1e3:3,g.dt),n.position.x=f,e.rotation.set(-.42-g.my*.08,g.mx*.1+.1,.04)}}}function Zf(){let i=Ri(5.4,{depth:70,halo:"#8fd3ff"}),t=Se(i),e=0;for(let n of[-1.5,1.5])t.add(Oe([n,-.2,-1.2],[n,-.2,-.02],.05,ue()));return{group:t,size:[6.4,4],update(n){!e&&n.vis>.45&&(e=n.t),e&&n.vis<.05&&(e=0);let s=e?n.t-e:0;i.userData.glow(Te?1:e?s<.9?[0,.7,.1,0,.9,.2,1][Math.floor(s*7.7)]??1:1:0),t.rotation.set(-n.my*.1,-.22+n.mx*.22,0)}}}function $f(){let i=new Kt,t=nn(1.5,2),e=ae(_t(3.5,2.35,.06,St("#fff"),0,0,0,.02),-.1,-.1,0,0,0,-.06);e.add(In(3.4,2.25,Pe(t),0,0,.032));let n=Me(512,512,(o,a,l)=>{o.fillStyle="#fff",o.fillRect(0,0,a,l),o.globalCompositeOperation="multiply",[["#00a0dc",.26,15],[J.magenta,1.31,13],[J.yellow,0,17],["#30343c",.785,7]].forEach(([c,h,d])=>{o.save(),o.translate(a/2,l/2),o.rotate(h),o.fillStyle=c;for(let f=-10;f<11;f++)for(let u=-10;u<11;u++)o.beginPath(),o.arc(f*44,u*44,d*(1+.35*Math.sin(f*.5+u*.3)),0,7),o.fill();o.restore()})});n.wrapS=n.wrapT=Cn;let s=new le(new ai(.86,48),new en({map:n,roughness:.1,clearcoat:1})),r=Se(s,Gt(new En(.9,.085,16,64),ue()),Oe([.66,-.66,0],[.95,-.95,0],.07,ue(),16),Oe([.92,-.92,0],[1.75,-1.75,0],.125,He(J.navy),20));return s.rotation.z=.1,i.add(e,r),{group:i,size:[4.6,3.5],update(o){let a=Te?.3:Math.sin(o.t*.6)*.75+o.mx*.3,l=Te?.2:Math.cos(o.t*.43)*.35;r.position.set(a,l,.75),n.offset.set(a*.8,l*.8),i.rotation.set(-.3-o.my*.1,-.25+o.mx*.15,0)}}}function Jf(){let i=new Kt,t=Me(512,512,(r,o)=>{r.fillStyle="#fff",r.fillRect(0,0,o,o),r.translate(o/2,o/2),r.fillStyle=J.blue,r.beginPath(),r.moveTo(0,0),r.arc(0,0,205,-Math.PI/2,-Math.PI/2+1.35),r.fill();for(let a=0;a<60;a++)r.save(),r.rotate(a*Math.PI/30),r.fillStyle=J.navy,r.fillRect(a%5?-2:-5,-238,a%5?4:10,a%5?16:36),r.restore()}),e=Gt(new Ei([[0,-.2],[1.2,-.2],[1.36,-.1],[1.4,.05],[1.36,.18],[1.24,.24],[1.2,.2],[1.2,.15],[0,.15]].map(r=>new mt(...r)),72),He(J.magenta));e.rotation.x=Math.PI/2;let n=Se(_t(.07,1.05,.04,St(J.navy),0,.42,.24,.015),ae(pe(.13,.08,ue()),0,0,.25,Math.PI/2)),s=new le(new ai(1.2,64),Pe(t,{side:Vn}));return s.position.z=.155,s.receiveShadow=!0,i.add(e,s,n,_t(.34,.34,.3,ue(),0,1.5,0,.05),_t(.56,.24,.42,He(J.navy),0,1.74,0,.08),ae(_t(.24,.3,.26,He(J.navy),0,0,0,.06),1.05,1.1,0,0,0,-.76)),{group:i,size:[4.6,3.8],update(r){n.rotation.z=Te?-.9:-r.t*1.05,i.position.y=-.25,i.rotation.set(-.18-r.my*.12,-.38+r.mx*.2+(Te?0:Math.sin(r.t*.5)*.08),.08)}}}function Kf(){let i=new Kt,t=["#de087c","#e3262e","#f58220","#ffe100","#96be2a","#12703a","#17a2a2","#35a2db","#0d4c9e","#5b2d8e"],e=new Kt,n=0,s=t.map((o,a)=>{let l=Me(150,440,(d,f,u)=>{d.fillStyle="#fff",d.fillRect(0,0,f,u);for(let m=0;m<5;m++)d.fillStyle=new Ot(o).lerp(new Ot("#ffffff"),m*.16).getStyle(),d.fillRect(8,8+m*74,f-16,66);d.fillStyle="#c3d0db",d.fillRect(14,390,80,9),d.fillRect(14,408,52,9)}),c=_t(.86,2.6,.035,St("#fff"),0,1.05,0,.015);c.add(In(.84,2.56,Pe(l),0,0,.0185));let h=Se(c);return h.position.z=a*.042,e.add(h),h}),r=pe(.09,.55,ue(),0,0,.2);return r.rotation.x=Math.PI/2,e.add(r),e.position.set(0,-1.35,0),i.add(e),{group:i,size:[4.8,3.6],update(o){n=Te?1:ke(n,Zt(o.vis*1.8-.2),3,o.dt),s.forEach((a,l)=>{a.rotation.z=-(l-(t.length-1)/2)*(.225+(Te?0:Math.sin(o.t*.8)*.012))*n}),i.rotation.set(-.25-o.my*.1,-.2+o.mx*.2,0)}}}function Qf(i,{phone:t,email:e}){let n=new Kt,s=4.6,r=2.7,o=Me(1380,810,(d,f,u)=>{d.fillStyle="#fff",d.fillRect(0,0,f,u),Ff(d,f,u,u*.8,[J.yellow,J.magenta,J.green,J.navy],34,34,.4),gn(d,300,190,430,J.navy),d.fillStyle=J.navy,d.font='900 72px "JP Wide"',d.fillText(t,88,452),d.font='700 47px "JP Display"',d.fillText(e,90,530)}),a=Me(1380,810,(d,f,u)=>{d.fillStyle=J.navy,d.fillRect(0,0,f,u),xr(d,0,u*.4,f,u*.6,J.blue,40),gn(d,f/2,u/2-20,760)}),l=d=>Se(_t(s,r,.07,St("#fff"),0,0,0,.01),In(s-.02,r-.02,Pe(d),0,0,.037)),c=[a,a,o].map(d=>{let f=l(d);return n.add(f),f}),h=0;return{group:n,size:[6.2,5],update(d){h=Te?1:ke(h,Zt(d.vis*1.5),2.5,d.dt),[[-.55,1,-.7,.2],[.5,.35,-.25,-.07],[0,-.55,.5,.09]].forEach(([f,u,m,y],p)=>{c[p].position.set(f*h,u*h,m),c[p].rotation.z=y*h}),n.rotation.set(-.2-d.my*.16,-.28+d.mx*.28,0)}}}function jf(i,{id:t}){let e=as(t),n=Se(kf(),e),s=Se(n);n.position.y=-1.5;let r=-.4,o=-.4;return Jl(i,{onMove(a){o+=a*.009},onEnd(a){o+=a*.6}}),{group:s,size:[5,4.5],update(a){r=ke(r,o,9,a.dt),n.rotation.y=r+(Te?0:Math.sin(a.t*.5)*.14),s.rotation.x=.17,e.userData.tick?.(a.t,a.night)}}}var Do=F,un=(i,t,e)=>Zt((i-t)/(e-t)),kh=i=>1+(1.6+1)*Math.pow(i-1,3)+1.6*Math.pow(i-1,2),tp=3,ep=8,av=[2.2,2.2,1.2];function*np(i,{still:t,onStep:e}){let n=new Kt,s=4.5,r=2.85,o=3.6,a=o/856,l=N=>(N%3+3)%3,c=0,h=0,d=0,f=tp,u=t?.9:0,m=(N,X)=>{h+=N,d=0,f=X,e(l(h))},y={go(N){m(N-l(h),ep)},step(N){m(N,ep)}},p=new Kt,g=Se(p),x=new Kt,S=Se(x);n.add(g,S);let v=Me(1125,712,(N,X,tt)=>{N.fillStyle="#fff",N.fillRect(0,0,X,tt),N.strokeStyle="#cfe3f2",N.lineWidth=2;for(let lt=0;lt<=X;lt+=37.5)N.globalAlpha=Math.round(lt/37.5)%5?.5:1,N.beginPath(),N.moveTo(lt,0),N.lineTo(lt,tt),N.moveTo(0,lt),N.lineTo(X,lt),N.stroke()});p.add(_t(s,r,.08,St("#fff"),0,0,0,.02),ae(Gt(new we(s-.04,r-.04),Pe(v)),0,0,.042));let b=zh(),E=[],_=new Fe({color:J.navy}),M={white:J.navy,magenta:J.magenta,yellow:J.yellow,green:J.green,cyan:J.blue},T=0;for(let{shape:N}of b)for(let X of[N,...N.holes]){let tt=new li(X.getPoints().map(Tt=>new Do(Tt.x*a,Tt.y*a,.07)),!0,"catmullrom",.1),lt=tt.getLength(),ht=new le(new hi(tt,Math.min(200,Math.round(lt*40)),.013,5,!0),_);E.push({m:ht,c:tt,a:T,l:lt,n:ht.geometry.index.count}),T+=lt,p.add(ht)}yield;let R=b.map(({color:N,shape:X})=>{let tt=new jr(X,6);tt.computeBoundingBox();let lt=tt.boundingBox.getCenter(new Do);tt.translate(-lt.x,-lt.y,0);let ht=new le(tt,new Ve({color:M[N],roughness:.7}));return ht.position.set(lt.x*a,lt.y*a,.058),ht.scale.setScalar(.001),ht.receiveShadow=!0,p.add(ht),{m:ht,x:lt.x}}).sort((N,X)=>N.x-X.x),L=[J.navy,J.magenta,J.yellow,J.green,J.blue].map((N,X)=>{let tt=pe(.17,.06,He(N),s/2+.38,.9-X*.45,.05);return tt.rotation.x=Math.PI/2,p.add(tt),tt}),D=Se(pe(.085,1.35,He(J.navy),0,1,0),pe(.087,.16,He(J.yellow),0,.52,0),pe(.085,.3,Ai(),0,.3,0,.03),pe(.03,.16,ue(),0,.08,0,.004),pe(.06,.1,ue(),0,1.72,0));D.rotation.set(.7,0,-.55);let O=Se(D);p.add(O),yield;let C=_r(6.3,1.2),H=C.userData;n.add(C);let V=Me(1800,1140,(N,X,tt)=>{N.fillStyle=J.blue,N.fillRect(0,0,X,tt),xr(N,0,tt*.3,X,tt*.7,"#1c7fba",30),gn(N,X/2,tt/2,X*o/s)});yield;let U=44,et=No(s,U,Pe(V),8),Y=et.geometry.attributes.position,$=et.geometry.attributes.uv;x.add(et);let Z=_t(s,r,.08,St("#fff"),0,0,-.045,.015);x.add(Z),yield;let pt=Ro(7),Et=N=>Me(1024,704,(X,tt,lt)=>{X.fillStyle=N?"#333":"#c9d3dc",X.fillRect(0,0,tt,lt);let ht=102.4,Tt=44;for(let vt=0;vt<16;vt++)for(let Vt=-1;Vt<11;Vt++){let Bt=pt();X.fillStyle=N?`hsl(0 0% ${62+Bt*28}%)`:`hsl(${205+Bt*14} ${18+Bt*16}% ${84+Bt*9}%)`,X.beginPath(),X.roundRect(Vt*ht+(vt%2?ht/2:0)+3,vt*Tt+3,ht-6,Tt-6,5),X.fill()}}),st=Et(!0);st.colorSpace=pi;let Mt=Se(_t(6.7,4.6,.3,Kn("#e4ebf1"),0,0,-.42,.04),Gt(new we(6.6,4.5),new Ve({map:Et(!1),bumpMap:st,bumpScale:3,roughness:.85}),0,0,-.265));n.add(Mt),yield;let bt=Ri(o,{depth:62,halo:"#fff0b8"}),Ct=[...bt.userData.inner.children].map(N=>(N.geometry.computeBoundingBox(),{m:N,x:N.geometry.boundingBox.getCenter(new Do).x})).sort((N,X)=>N.x-X.x);bt.position.z=.012,x.add(bt);let yt=[];for(let N of[-1,1])for(let X of[1,-1]){let tt=Se(pe(.075,.07,ue(),0,0,0,.075,24),pe(.045,.03,St("#5b6875"),0,.035,0,.045,6));tt.rotation.x=Math.PI/2,tt.userData={x:N*(s/2-.18),y:X*(r/2-.18)},yt.push(tt),x.add(tt)}let Rt=Me(128,256,(N,X,tt)=>{let lt=N.createLinearGradient(0,0,0,tt);lt.addColorStop(0,"rgba(255,240,190,.85)"),lt.addColorStop(1,"rgba(255,240,190,0)"),N.fillStyle=lt,N.beginPath(),N.moveTo(X*.4,0),N.lineTo(X*.6,0),N.lineTo(X,tt),N.lineTo(0,tt),N.fill()}),ne=[-1.35,0,1.35].map(N=>{let X=new li([[0,0,-.25],[0,.12,.1],[0,.2,.5],[0,.1,.78],[0,-.02,.82]].map(vt=>new Do(...vt))),tt=Gt(new Ei([[.045,.16],[.07,.12],[.1,.07],[.25,-.06],[.24,-.07],[.08,.05]].map(vt=>new mt(...vt)),32),He(J.yellow),0,-.12,.82);tt.material.side=Ce;let lt=new le(new Ye(.07,16,12),new Fe({color:"#8d99a5"}));lt.position.set(0,-.14,.82);let ht=new le(new we(1.7,2.5),new Fe({map:Rt,transparent:!0,opacity:0,depthWrite:!1}));ht.position.set(0,-1.4,.5),ht.rotation.x=-.24;let Tt=Se(Gt(new hi(X,24,.026,8),ue()),pe(.1,.04,ue(),0,0,-.25).rotateX(Math.PI/2),tt,lt,ht);return Tt.position.set(N,r/2+.3,0),Tt.userData={bulb:lt,beam:ht},Mt.add(Tt),Tt}),xt=new Do(s/2-.2,-r/2+.25,.1),At=new Ot("#8d99a5"),Dt=new Ot("#fff6d6");return{group:n,size:[7.2,5.3],api:y,update(N){!t&&N.vis>.25&&(d+=N.dt)>=f&&m(1,tp);let X=h-c,tt=N.dt/av[Math.floor(l(c+Math.sign(X)*1e-6))]*Math.max(1,Math.abs(X))*(X<0?1.8:1);t||Math.abs(X)<=tt?c=h=l(h):c+=Math.sign(X)*tt;let lt=l(c),ht=Zt(lt),Tt=Zt(lt-1),vt=Zt(lt-2),Vt=sn(vt),Bt=sn(un(vt,.06,.9));u=t?.9:vt>0&&vt<.5?0:Math.min(.9,u+N.dt*.41);let Ht=u,B=sn(un(Ht,0,.55)),se=sn(un(ht,0,.3))*(1-Vt),te=vt>0?1-sn(un(vt,.6,1)):se,de=null;for(let rt of E){let ct=Zt((B*T-rt.a)/rt.l);rt.m.visible=ct>0,rt.m.geometry.setDrawRange(0,Math.floor(rt.n*ct/30)*30),ct>0&&ct<1&&(de=rt.c.getPointAt(ct))}R.forEach((rt,ct)=>{let dt=kh(un(Ht,.52+ct*.018,.62+ct*.018));rt.m.visible=dt>0,rt.m.scale.setScalar(Math.max(1e-5,dt*a))}),L.forEach((rt,ct)=>{let dt=kh(un(Ht,.5+ct*.05,.6+ct*.05));rt.visible=dt>0,rt.scale.setScalar(Math.max(.001,dt))}),O.position.lerp(de||xt,t?1:1-Math.exp(-N.dt*(de?40:5))),O.position.z=.08+(de?0:.12)+te*3,O.visible=te<.9,p.visible=ht<.34||vt>0,g.position.set(0,vt>0?0:se*3.1,vt>0?0:-se),g.rotation.set(-.4*(1-se),-.38*(1-se),.05*(1-se)),p.rotation.y=vt>0?(Bt-1)*Math.PI:0;let wt=Math.sin(Bt*Math.PI)*.13,ge=Math.cos(Bt*Math.PI)*.13;vt>0?p.position.set(wt*(Bt-1),0,ge*(Bt-1)):p.position.set(0,0,0),vt>0?S.rotation.copy(g.rotation):S.rotation.set(0,0,0);let kt=un(Bt,.5,1);x.rotation.y=Bt*Math.PI,x.position.set(wt*Bt,0,ge*Bt),x.scale.set(1-kt*.03,1-kt*.03,1-kt*.97);let $t=Qn(un(ht,.04,.3)),P=sn(un(Tt,0,.26)),w=un(ht,.32,1),W=9,ft=w*W,ut=w>=1?1:(Math.floor(ft)+sn(Zt(ft%1*1.5-.25)))/W,z=1.62,K=Math.max(.02,(r+.12)*ut);C.visible=$t>.001&&P<1,C.position.set(0,1.78+(1-$t)*4.6+P*5,.1),H.head.position.x=Math.cos(w<1?ft*Math.PI:W*Math.PI+N.t*.7)*H.range,H.beam.material.opacity=w>0&&w<1?.95:.2;let G=sn(un(Tt,.08,.34));et.visible=ut>.02;for(let rt=0;rt<=U;rt++){let ct=K*rt/U,dt=K-ct,It=Math.min(ct,.5)/.5,qt=t?0:Math.sin(N.t*1.3-ct)*.03*ct,gt=Math.max(0,.45-dt)**2*.55,Ut=z-ct,Qt=.32+Math.sin(It*1.57)*.3+qt+gt,Nt=r/2-r*rt/U,ye=Math.min(1,dt/r);for(let De=0;De<9;De++){let ei=rt*9+De;Y.setXYZ(ei,(De/8-.5)*s,Ut+(Nt-Ut)*G,Qt+(.004-Qt)*G),$.setXY(ei,De/8,ye+(1-rt/U-ye)*G)}}Y.needsUpdate=$.needsUpdate=!0,et.geometry.computeVertexNormals(),Z.visible=G>.6,Z.scale.z=Math.max(.01,un(G,.6,1));let q=Qn(un(Tt,.02,.32)),at=sn(un(vt,0,.5));Mt.visible=Tt>.001&&at<1,Mt.position.set(0,at*.3-(1-q)*5.6,-at*4),Mt.scale.setScalar(Math.max(.001,1-at)),yt.forEach((rt,ct)=>{let dt=un(Tt,.34+ct*.035,.46+ct*.035);rt.visible=dt>0,rt.position.set(rt.userData.x,rt.userData.y,.03+(1-Qn(dt))*1.8),rt.rotation.y=Qn(dt)*14}),bt.visible=Tt>.44,Ct.forEach((rt,ct)=>{let dt=un(Tt,.45+ct*.022,.6+ct*.022),It=kh(dt);rt.m.visible=dt>0,rt.m.position.z=(1-It)*900,rt.m.position.y=(1-Qn(dt))*160,rt.m.rotation.x=(1-Qn(dt))*-.7});let I=un(Tt,.84,1),it=I<=0?0:I>=1?1:[.9,.1,.7,.15,1,.5,1][Math.floor(I*6.9)]*(1-un(vt,0,.15));bt.userData.glow(it*(.55+N.night*.4)),ne.forEach(rt=>{rt.userData.beam.material.opacity=it*(.3+N.night*.3),rt.userData.bulb.material.color.copy(At).lerp(Dt,it)});let j=sn(Zt(Tt*1.4))*(1-Vt);n.rotation.set(-N.my*.06,-.2*se+j*-.02+N.mx*.1,0),n.position.y=.05}}}function ip(i,{onSize:t,still:e}){let n=new Kt,s=1.25,r=36,o=20,a=new Ee,l=new Ln,c=new F,h=new F,d=new F(0,0,1),f=9,u=6,m=1,y=.3,p=3,g=1.8,x=3,S=1.8,v=0,b=0,E=!1,_=!1,M=0,T=!1,R=new Ms().load(Po+"story-printer.webp",()=>{T=!0,b=0});R.colorSpace=je,R.anisotropy=8;let L=new we(1,1,r,o),D=L.attributes.position.array.slice(),O=Gt(L,Pe(R));O.frustumCulled=!1,n.add(O);let C=(N,X,tt)=>{let lt=new xs(N,X,tt);return lt.castShadow=lt.receiveShadow=!0,lt.frustumCulled=!1,n.add(lt),lt},H=C(new En(.055,.02,10,22),ue(),70),V=C(new mn(.014,.014,1,8),St("#1a2532",{roughness:.7}),70),U=C(new Ye(.05,16,12),He(J.yellow),70),et=[0,1,2,3].map(()=>{let N=Gt(new mn(.075,.075,1,24),Ai());return n.add(N),N}),Y=Me(256,256,(N,X)=>{N.fillStyle=J.yellow,N.fillRect(0,0,X,X),N.strokeStyle=N.fillStyle=J.navy,N.lineWidth=22,N.lineCap=N.lineJoin="round",N.beginPath(),N.moveTo(82,174),N.lineTo(174,82),N.moveTo(116,78),N.lineTo(178,78),N.lineTo(178,140),N.moveTo(78,116),N.lineTo(78,178),N.lineTo(140,178),N.stroke()}),$=new tn;$.moveTo(.15,.15),$.lineTo(-.62,.15),$.absarc(-.62,0,.15,Math.PI/2,Math.PI*1.5,!1),$.lineTo(-.3,-.15),$.quadraticCurveTo(-.15,-.15,-.15,-.3),$.lineTo(-.15,-.62),$.absarc(0,-.62,.15,Math.PI,Math.PI*2,!1),$.closePath();let Z=new hn($,{depth:.05,bevelSize:.012,bevelThickness:.012,bevelSegments:2,curveSegments:14}),pt=[[1,1],[1,-1],[-1,1],[-1,-1]].map(([N,X])=>{let tt=Gt(Z,He(J.navy),0,0,.075),lt=Se(tt);tt.rotation.z=Math.atan2(X,N)-Math.PI/4;for(let Vt of[[-.6,0],[0,-.6]]){let Bt=ae(pe(.055,.05,ue(),0,0,0,.055,6),Vt[0],Vt[1],.065,Math.PI/2);tt.add(Bt)}let ht=Gt(new En(.2,.04,12,40),ue()),Tt=new le(new ai(.185,40),new en({map:Y,roughness:.35,clearcoat:1}));Tt.rotation.z=N*X>0?0:Math.PI/2,Tt.position.z=.045;let vt=Se(ae(pe(.2,.12,ue(),0,0,0,.2,40),0,0,-.02,Math.PI/2),ht,Tt);return vt.position.z=.22,lt.add(vt),n.add(lt),{o:lt,knob:vt,x:N,y:X}}),Et=N=>{let X=Me(1e3,100,(tt,lt,ht)=>{tt.fillStyle="#ffd400",tt.fillRect(0,0,lt,ht),tt.fillStyle="#10233c";for(let Tt=0;Tt<100;Tt++)tt.fillRect(Tt*10,0,Tt%10?1.6:3,Tt%10===0?62:Tt%5===0?40:24);tt.font='700 40px "JP Display"';for(let Tt=1;Tt<10;Tt++)tt.fillText(Tt*10,Tt*100+8,90);tt.fillStyle=J.magenta,tt.fillRect(0,0,6,ht),tt.fillRect(6,58,44,36),tt.fillStyle="#fff",tt.fillText("m",12,90)});return X.wrapS=Cn,X},st=[0,1].map(()=>{let N=Et(),X=Gt(new we(1,.24),new en({map:N,roughness:.35,clearcoat:.6,side:Ce,shadowSide:Ce})),tt=_t(.035,.3,.1,ue(),0,0,0,.008);return n.add(X,tt),{t:N,o:X,hook:tt}}),Mt=Me(256,256,(N,X)=>{N.fillStyle=J.navy,N.beginPath(),N.arc(X/2,X/2,X/2,0,7),N.fill(),gn(N,X/2,X/2,X*.72)}),bt=Se(_t(.74,.74,.34,Kn(J.yellow),0,0,0,.12),_t(.8,.16,.37,St("#1a2532",{roughness:.85}),0,-.3,0,.06),_t(.16,.8,.37,St("#1a2532",{roughness:.85}),-.3,0,0,.06),ae(new le(new ai(.24,48),new en({map:Mt,transparent:!0,roughness:.4,clearcoat:1})),.05,.06,.175),_t(.16,.1,.2,He(J.magenta),.24,.4,0,.03));n.add(bt);let Ct=()=>[Math.max(.9,(f-2.5*m)/s),Math.max(.7,(u-2.1*m)/s)],yt=(N,X)=>{let[tt,lt]=Ct();x=Zt(N,.8,tt),S=Zt(X,.6,lt)},Rt=N=>{let X=i.getBoundingClientRect();return[Math.abs(N.clientX-X.left-X.width/2-.22*m*100)/100,Math.abs(N.clientY-X.top-X.height/2-.22*m*100)/100]},ne=([N,X])=>Math.hypot(N-p*s/2-y,X-g*s/2-y)<.55;i.addEventListener("pointerdown",N=>{ne(Rt(N))&&(_=E=!0,i.setPointerCapture(N.pointerId),i.classList.add("is-grabbing"),N.preventDefault())}),i.addEventListener("touchstart",N=>{_&&N.preventDefault()},{passive:!1}),i.addEventListener("pointermove",N=>{let X=Rt(N);M=ne(X)?1:0,_?yt((X[0]-y)*2/s,(X[1]-y)*2/s):i.classList.toggle("is-handle",!!M)});let xt=()=>{_=!1,i.classList.remove("is-grabbing")};i.addEventListener("pointerup",xt),i.addEventListener("pointercancel",xt),i.addEventListener("pointerleave",()=>{M=0});let At={nudge(N,X){E=!0,yt(x+N,S+X)}},Dt=0;return{group:n,size:null,api:At,layout(N,X){f=N,u=X,m=Zt(N/8,.5,1),y=.34*m,E&&yt(x,S)},update(N){if(!E){let[w,W]=Ct(),ft=e?1:sn(Zt(N.vis*1.4-.2));x=w*(.45+.55*ft),S=Math.min(W*(.55+.45*ft),x*.62)}let X=p,tt=g;p=e?x:ke(p,x,10,N.dt),g=e?S:ke(g,S,10,N.dt),v=ke(v,Zt((Math.abs(p-X)+Math.abs(g-tt))*12),3,N.dt),Dt=ke(Dt,_?1:M*.6,10,N.dt);let lt=p*s,ht=g*s,Tt=L.attributes.position,vt=lt/2+y,Vt=ht/2+y;n.position.set(.22*m,-.22*m,0);for(let w=0;w<Tt.count;w++){let W=D[w*3],ft=D[w*3+1],ut=(1-4*W*W)*(1-4*ft*ft);Tt.setXYZ(w,W*lt,ft*ht,.06+ut*(.08+(e?0:Math.sin(W*9+N.t*2.2)*.025+Math.sin(ft*8-N.t*3+W*6)*(.015+v*.2))))}Tt.needsUpdate=!0,L.computeVertexNormals(),T&&Math.abs(lt/ht-b)>.002&&(b=lt/ht,Bh(R,b)),[[0,Vt,vt*2,1],[0,-Vt,vt*2,1],[-vt,0,Vt*2,0],[vt,0,Vt*2,0]].forEach(([w,W,ft,ut],z)=>{et[z].position.set(w,W,0),et[z].scale.set(m,ft,m),et[z].rotation.z=ut?Math.PI/2:0});let Bt=0,Ht=Math.max(2,Math.round(lt/(.8*m))),B=Math.max(1,Math.round(ht/(.8*m))),se=.12*m,te=(w,W,ft,ut)=>{if(Bt>=70)return;let z=y+se;H.setMatrixAt(Bt,a.compose(h.set(w,W,.085),l.identity(),c.setScalar(m)));let K=Math.sin(N.t*18+Bt)*v*.03;V.setMatrixAt(Bt,a.compose(h.set(w+ft*z/2,W+ut*z/2+K,.09),l.setFromAxisAngle(d,ft?Math.PI/2:0),c.set(m,z,m))),U.setMatrixAt(Bt,a.compose(h.set(w+ft*z,W+ut*z,.09+.05*m),l.identity(),c.setScalar(m))),Bt++};for(let w of[-1,1]){for(let W=0;W<=Ht;W++){let ft=(W/Ht-.5)*(lt-se*2-.5*m);te(ft,w*(ht/2-se),0,w)}for(let W=0;W<=B;W++)te(w*(lt/2-se),(W/B-.5)*(ht-se*2-.5*m),w,0)}for(let w of[H,V,U])w.count=Bt,w.instanceMatrix.needsUpdate=!0;pt.forEach(w=>{w.o.position.set(w.x*vt,w.y*Vt,0),w.o.scale.setScalar(m),w.knob.scale.setScalar(1+Dt*.22),w.knob.position.z=.22+Dt*.05});let de=Vt+.42*m,wt=-vt-.42*m;bt.position.set(wt-.05*m,de+.05*m,.06),bt.scale.setScalar(m*.95),bt.rotation.z=v*.12;let ge=st[0],kt=st[1],$t=lt/2-wt,P=de+ht/2;ge.o.position.set(wt+$t/2,de,.02),ge.o.scale.set($t,m,1),ge.t.repeat.x=$t/s,ge.t.offset.x=-($t-lt)/s,ge.hook.position.set(lt/2,de-.02,.03),ge.hook.scale.setScalar(m),ge.hook.rotation.z=0,kt.o.position.set(wt,de-P/2,.01),kt.o.scale.set(P,m,1),kt.o.rotation.z=-Math.PI/2,kt.t.repeat.x=P/s,kt.t.offset.x=-(P-ht)/s,kt.hook.position.set(wt,-ht/2,.03),kt.hook.scale.setScalar(m),kt.hook.rotation.z=Math.PI/2,t(p,g,.22*m,de-.22*m+.2*m,wt+.22*m-.2*m,-.22*m)}}}function sp(i,{still:t}){let s=["#00a3e0","#e6007e","#ffd800","#7ab800","#ff6a13","#5b2d8e"].map(u=>new F(...new Ot(u).convertLinearToSRGB().toArray())),r=[...Array(12)].map(()=>new Ie),o=5,a=4.6,l=innerWidth<720,c={b:{value:r},col:{value:s},t:{value:0},night:{value:0},px:{value:.01}},h=new le(new we(o+1.6,a+1.6),new wn({transparent:!0,depthWrite:!1,uniforms:c,vertexShader:"varying vec2 p; void main(){ p = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1. ); }",fragmentShader:`varying vec2 p; uniform vec4 b[12]; uniform vec3 col[6]; uniform float t, night, px;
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
        if ( o.a < .004 ) discard; gl_FragColor = o; }`}));h.frustumCulled=!1;let d=Se(h),f=s.map((u,m)=>{let y=m/6*6.28;return{x:Math.cos(y)*1.3,y:Math.sin(y)*1.1,z:0,vx:0,vy:0,vz:0,r:[.66,.58,.62,.44,.5,.4][m]}});return{group:d,size:[o,a],update(u){let m=d.parent.scale.x||1,y=u.wx/m,p=u.wy/m,g=Math.abs(y)<2.8&&Math.abs(p)<2.6,x=t?0:2,S=u.dt/2,v=u.t;c.t.value=t?1:v,c.night.value=u.night,c.px.value=.01/m*(l?1:.8);for(let b=0;b<x;b++)for(let E=0;E<6;E++){let _=f[E],M=-_.x*1.1+Math.cos(v*.5+E*1.9)*.85-_.y*.28,T=-_.y*1.25+Math.sin(v*.43+E*2.3)*.85+_.x*.28,R=-_.z*2.5;for(let L=0;L<6;L++)if(L!==E){let D=f[L],O=_.x-D.x,C=_.y-D.y,H=_.z-D.z+(E-L)*.001,V=Math.hypot(O,C,H)||.01,U=_.r+D.r+.1-V;U>0&&(M+=O/V*U*34,T+=C/V*U*34,R+=H/V*U*12)}if(g){let L=_.x-y,D=_.y-p,O=Math.hypot(L,D)||.01,C=1.15-O;C>0&&(M+=L/O*C*16,T+=D/O*C*16)}_.vx=(_.vx+M*S)*(1-1.6*S),_.vy=(_.vy+T*S)*(1-1.6*S),_.vz=(_.vz+R*S)*(1-2.5*S),_.x=Zt(_.x+_.vx*S,-2.1,2.1),_.y=Zt(_.y+_.vy*S,-1.9,1.9),_.z=Zt(_.z+_.vz*S,-.5,.5)}f.forEach((b,E)=>{let _=v*(.7+E*.07)+E*2,M=.8+.62*Math.sin(v*.6+E*1.7);r[E*2].set(b.x,b.y,b.z,b.r),r[E*2+1].set(b.x+Math.cos(_)*b.r*M*1.15,b.y+Math.sin(_)*b.r*M*1.15,b.z+Math.sin(_*.7)*.15,b.r*.46)})}}}var ls=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.i=[]}quad(t,e,n,s=[0,0,1,1],r=null){let o=this.p.length/3,a=new F().crossVectors(new F(...e),new F(...n)).normalize();for(let[l,c]of[[0,0],[1,0],[1,1],[0,1]])this.p.push(t[0]+e[0]*l+n[0]*c,t[1]+e[1]*l+n[1]*c,t[2]+e[2]*l+n[2]*c),this.n.push(a.x,a.y,a.z),this.u.push(s[0]+(s[2]-s[0])*l,s[1]+(s[3]-s[1])*c),r&&this.c.push(r.r,r.g,r.b);this.i.push(o,o+1,o+2,o,o+2,o+3)}box(t,e,n,s,r,o,a,{sides:l=!0,top:c=!0,uv:h=null}={}){let d=t-s/2,f=n-o/2,u=(m,y)=>h?[0,0,m*h,y*h]:void 0;l&&(this.quad([d,e,f+o],[s,0,0],[0,r,0],u(s,r),a),this.quad([d+s,e,f+o],[0,0,-o],[0,r,0],u(o,r),a),this.quad([d+s,e,f],[-s,0,0],[0,r,0],u(s,r),a),this.quad([d,e,f],[0,0,o],[0,r,0],u(o,r),a)),c&&this.quad([d,e+r,f+o],[s,0,0],[0,0,-o],void 0,a)}mesh(t){let e=new ze,n=(s,r,o)=>e.setAttribute(s,new ee(r,o));return n("position",this.p,3),n("normal",this.n,3),n("uv",this.u,2),this.c.length&&n("color",this.c,3),e.setIndex(this.i),Gt(e,t)}};function lv(i,t){let r=[...Array(64)].map(()=>t()<.46?.4+t()*.6:0),o=(h,d)=>{for(let f=0;f<8;f++)for(let u=0;u<8;u++)d(h,u*32,f*32,f*8+u)},a=(h,d,f)=>i===0?h.fillRect(d+7,f+6,18,20):i===1?h.fillRect(d+1,f+8,30,15):i===2?h.fillRect(d+5,f+3,9,26)||h.fillRect(d+18,f+3,9,26):h.fillRect(d+1.5,f+1.5,29,29),l=Me(256,256,h=>{h.fillStyle="#fff",h.fillRect(0,0,256,256),o(h,(d,f,u,m)=>{let y=d.createLinearGradient(0,u,0,u+32),p=40+m*37%30;y.addColorStop(0,`rgb(${p+40},${p+84},${p+122})`),y.addColorStop(1,`rgb(${p},${p+34},${p+66})`),d.fillStyle=y,a(d,f,u),d.fillStyle="rgba(6,47,94,.18)",d.fillRect(f,u+32-1.5,32,1.5)})}),c=Me(256,256,h=>{h.fillStyle="#000",h.fillRect(0,0,256,256),o(h,(d,f,u,m)=>{r[m]&&(d.fillStyle=`rgba(255,${200+m%5*10},${120+m%7*12},${r[m]})`,a(d,f,u))})});return l.wrapS=l.wrapT=c.wrapS=c.wrapT=Cn,new Ve({map:l,emissiveMap:c,emissive:"#fff",emissiveIntensity:0,vertexColors:!0,roughness:.55})}function*rp(i,t,{NX:e=7,NZ:n=5,reserve:s={},slab:r=!0,skip:o={x:[],z:[]}}={}){let a=Ro(i),l=new Kt,c=1.5,h=.62,d=c+h,f=e*d+h,u=n*d+h,m=[];for(let z=0;z<4;z++)m.push(lv(z,a)),yield;let y=m.map(()=>new ls),p=new ls,g=new ls,x=[...Array(6)].map(()=>new ls),S=new ls,v=z=>new Ot(z),b=v("#ffffff"),E=["#ffffff","#ffffff","#eaf4fb","#fdf3d8","#fbe3ee","#e9f3d3","#d5ebf8"].map(v),_=[J.magenta,J.yellow,J.blue,J.green,"#f58220",J.navy].map(v),M=v("#b9c7d4"),T=v("#dfe8ef"),R=v("#a9cf4a"),L=z=>-f/2+h+c/2+z*d,D=z=>-u/2+h+c/2+z*d,O=_t(f+.3,.34,u+.3,St("#ffffff",{roughness:.5}),0,-.19,0,.08),C=Gt(new we(f,u),St("#33475e",{roughness:.85}),0,.001,0);C.rotation.x=-Math.PI/2,C.castShadow=!1,l.add(C),r&&l.add(O);let H=v("#f4f7fa");for(let z=0;z<=e;z++)for(let K=-u/2+.15;K<u/2;K+=.42)p.quad([-f/2+h/2+z*d-.015,.004,K+.2],[.03,0,0],[0,0,-.2],void 0,H);for(let z=0;z<=n;z++)for(let K=-f/2+.15;K<f/2;K+=.42)p.quad([K,.004,-u/2+h/2+z*d+.015],[.2,0,0],[0,0,-.03],void 0,H);let V=[],U=[],et=[],Y=[],$=[],Z={h:0},pt=(z,K,G)=>{let q=a.int(0,5);x[q].quad(z,K,G)};function Et(z,K,G,q,at){let I=a.int(0,3),it=a.pick(E),j=.3,rt=.05;p.box(z,rt,K,G,j,q,a.pick(_),{top:!1});for(let[It,qt,gt,Ut,Qt]of[[z-G/2+.05,K+q/2+.004,1,0,G-.1],[z+G/2+.004,K+q/2-.05,0,-1,q-.1]]){g.quad([It,rt+.03,qt],[gt*Qt,0,Ut*Qt],[0,.17,0]);let Nt=a.pick(_);p.quad([It,rt+.2,qt+(gt?.13:0)].map((ye,De)=>De===0&&!gt?ye+.13:ye),[gt*Qt,0,Ut*Qt],[gt?0:-.13,.07,gt?-.13:0],void 0,Nt)}y[I].box(z,rt+j,K,G,at,q,it,{top:!1,uv:I===3?.55:.7});let ct=rt+j+at;p.box(z,ct,K,G+.04,.05,q+.04,it),at>Z.h&&(Z={h:at,x:z,z:K,w:G,d:q,t:ct+.05});let dt=a();if(at>.7&&dt<.5){let It=G*.74,qt=Math.min(at*.62,It*1.3),gt=a()<.55,Ut=ct-.1-qt;if(gt)pt([z-It/2,Ut,K+q/2+.02],[It,0,0],[0,qt,0]);else{let Qt=q*.74;pt([z+G/2+.02,Ut,K+Qt/2],[0,0,-Qt],[0,qt,0])}}$.push([z,K,G,q,ct])}function st(z,K,G,q,at){if(z===Z.x&&K===Z.z)return;let I=Math.abs(z-Z.x)<1.6&&K-Z.z>-.8&&K-Z.z<1.9&&at+1>Z.t,it=a();if(it<.34&&!I){let j=a()<.6,rt=Math.min(1.25,(j?G:q)*1.1),ct=rt*.5,dt=at+.24;for(let It of[-.36,.36])p.box(z+(j?It*rt:0),at,K+(j?0:It*rt),.035,.26,.035,M);j?(pt([z-rt/2,dt,K+.03],[rt,0,0],[0,ct,0]),p.box(z,dt-.02,K,rt+.05,ct+.04,.05,v(J.navy))):(pt([z+.03,dt,K+rt/2],[0,0,-rt],[0,ct,0]),p.box(z,dt-.02,K,.05,ct+.04,rt+.05,v(J.navy)))}else it<.8&&(p.box(z+G*a.in(-.2,.2),at+.05,K+q*a.in(-.2,.1),.24,.13,.2,M),p.box(z+G*.22,at+.05,K-q*.22,.16,.1,.16,b)),a()<.5&&Y.push([z-G*.25,at+.05,K-q*.2])}for(let z=0;z<e;z++)for(let K=0;K<n;K++){yield;let G=L(z),q=D(K),at=(z-(e-1)/2)/e,I=(K-(n-1)/2)/n,it=Math.exp(-(at*at*9+(I+.12)*(I+.12)*9)),j=Wn(z*1.3,K*1.3,i%991),rt=s[z+","+K],ct=rt?rt==="park":j<.2&&it<.8;if(p.box(G,0,q,c,.05,c,ct?R:T),et.push([G+c/2-.06,q+c/2-.06]),rt==="empty"||rt==="plaza"){if(rt==="plaza")for(let[qt,gt]of[[-.66,-.66],[.66,-.66]])V.push([G+qt,q+gt,.7]);continue}if(ct){for(let qt=0;qt<6;qt++)(a()<.55?V:U).push([G+a.in(-.6,.6),q+a.in(-.6,.6),a.in(.75,1.25)]);p.box(G,.05,q,.5,.03,.5,v("#8fd0f0"));continue}let dt=qt=>Math.max(.35,(.35+it*2.9*a.in(.55,1.1))*qt)*(1-K/n*.42),It=a();It<.38?Et(G,q,1.24,1.2,dt(1)):It<.7?(Et(G-.33,q,.6,1.22,dt(1.1)),Et(G+.33,q,.6,1.22,dt(.72))):(Et(G-.32,q-.32,.6,.6,dt(1.2)),Et(G+.33,q-.32,.58,.6,dt(.8)),Et(G,q+.34,1.24,.54,dt(.5))),a()<.6&&V.push([G-c/2+.07,q+c/2-.07,a.in(.6,.85)])}for(let z of $)st(...z);y.forEach((z,K)=>z.i.length&&l.add(z.mesh(m[K]))),l.add(p.mesh(new Ve({vertexColors:!0,roughness:.6,side:Ce,shadowSide:Ce})));let Mt=new Ve({color:"#12263c",roughness:.15,metalness:.3,emissive:"#ffd58a",emissiveIntensity:0});l.add(g.mesh(Mt));let bt=[];for(let[z,K]of x.entries()){yield;let G=nn(1.7,z,z%2?.42:null),q=new Ve({map:G,emissiveMap:G,emissive:"#fff",emissiveIntensity:0,roughness:.6});K.i.length&&l.add(K.mesh(q)),bt.push(q)}yield;let Ct=new Ee,yt=new Ln,Rt=new Yn,ne=(z,K,G,q)=>{if(!G.length)return null;let at=new xs(z,K,G.length);return G.forEach((I,it)=>{q(I,it),at.setMatrixAt(it,Ct)}),at.castShadow=at.receiveShadow=!0,at.frustumCulled=!1,l.add(at),at},xt=(z,K,G,q,at=0)=>Ct.compose(new F(z,K,G),yt.setFromEuler(Rt.set(0,at,0)),new F(q,q,q)),At=new mn(.018,.032,.62,6);At.translate(0,.31,0),ne(At,St("#9a7350",{roughness:.9}),V,(z,K)=>xt(z[0],.05,z[1],z[2],K));let Dt=new ls;for(let z=0;z<9;z++){let K=z/9*6.283,G=Math.cos(K),q=Math.sin(K),at=0,I=.62;for(let it=0;it<4;it++){let j=[.05,.1,.085,.045,0][it],rt=at+.1,ct=I+[.05,.005,-.05,-.1][it];Dt.quad([G*at-q*j/2,I,q*at+G*j/2],[q*j,0,-G*j],[G*.1,ct-I,q*.1]),at=rt,I=ct}}let N=Dt.mesh(St("#fff")).geometry;ne(N,St("#5c9a1e",{roughness:.7,side:Ce}),V,(z,K)=>xt(z[0],.05,z[1],z[2],K*1.7));let X=new Qr(.17,1);X.translate(0,.3,0),ne(X,St("#7fb52a",{roughness:.85,flatShading:!0}),U,(z,K)=>xt(z[0],.05,z[1],z[2],K));let tt=new mn(.02,.025,.2,6);tt.translate(0,.1,0),ne(tt,St("#9a7350"),U,z=>xt(z[0],.05,z[1],z[2]));let lt=new mn(.07,.075,.16,14);lt.translate(0,.08,0),ne(lt,St("#1d2a38",{roughness:.4}),Y,z=>xt(z[0],z[1],z[2],1));let ht=new mn(.01,.012,.5,6);ht.translate(0,.25,0),ne(ht,St("#5b6d80"),et,z=>xt(z[0],.05,z[1],1));let Tt=new Fe({color:"#dfe6ec"});ne(new Ye(.032,10,8).translate(0,.57,0),Tt,et,z=>xt(z[0],.05,z[1],1));let vt=new Fe({color:"#ffd98a",transparent:!0,opacity:0,depthWrite:!1,map:Me(64,64,z=>{let K=z.createRadialGradient(32,32,0,32,32,32);K.addColorStop(0,"rgba(255,255,255,.75)"),K.addColorStop(1,"rgba(255,255,255,0)"),z.fillStyle=K,z.fillRect(0,0,64,64)})}),Vt=ne(new we(1.1,1.1).rotateX(-Math.PI/2),vt,et,z=>xt(z[0],.062,z[1],1));Vt.castShadow=Vt.receiveShadow=!1,yield;let Bt=Ri(1.35,{depth:60,halo:"#fff0b8"}),Ht=B(Math.min(1.3,(Z.w/2-.05)/.4),Z);Bt.position.set(Z.x,Z.t+.55,Z.z+.05),l.add(Bt,Ht);function B(z,K){let G=new Kt;for(let q of[-.4,0,.4])G.add(_t(.03,.7,.03,St("#5b6d80"),K.x+q*z,K.t+.3,K.z,.005));return G}let se=[],te=new Set,de=["#ffffff",J.yellow,J.magenta,J.blue,J.green,"#f58220","#ffffff"],wt=St("#15181c"),ge=St("#0c1a2c",{roughness:.1}),kt=new Fe({color:"#fff7d6"});for(let z=0;z<(t?10:18);z++){yield;let K=z%3===0,G=new Kt,q=K?.42:.34,at=K?.2:.1,I=St(de[z%7],{roughness:.3});if(K){let Ut=new Ve({map:nn(1.9,z%6,.4),roughness:.4});G.add(Gt(new $e(q*.72,at,.19),[I,I,I,I,Ut,Ut],-.05,.15,0),_t(q*.3,at*.72,.18,I,q*.34,.122,0,.025),_t(.05,.07,.165,ge,q*.43,.155,0,.01))}else G.add(_t(q,at,.17,I,0,.09,0,.035),_t(q*.52,.075,.15,ge,-.02,.165,0,.03));for(let Ut of[-.3,.3]){let Qt=_t(.075,.075,.2,wt,Ut*q,.042,0,.03);Qt.castShadow=!1,G.add(Qt)}for(let Ut of[-.055,.055])G.add(Gt(new Ye(.014,8,6),kt,q/2+(K?.015:0),.1,Ut));let it=z%2===0,j=it?f:u,rt=it?e:n,ct=[...Array((it?n:e)+1).keys()].filter(Ut=>!(it?o.x:o.z).includes(Ut)),dt,It,qt,gt;do dt=a.pick(ct),It=a()<.5?1:-1,qt=a.int(0,rt-1),gt=[it,dt,It,qt].join();while(te.has(gt));te.add(gt),l.add(G),se.push({o:G,alongX:it,dir:It,L:j,n:rt,half:q/2+.03,s:-j/2+h/2+(qt+.5)*d,v:a.in(.5,.75),sp:.5,c:(it?-u:-f)/2+h/2+dt*d})}let $t=5.5,P=2.2,w=0,W=se.map(z=>se.filter(K=>K!==z&&K.alongX===z.alongX&&K.dir===z.dir&&K.c===z.c));function ft(z,K){w+=z;let G=w%($t*2),q=G<$t,at=$t-G%$t;se.forEach((I,it)=>{let j=1/0,rt=1/0;for(let ct of W[it]){let dt=(ct.s-I.s+I.L)%I.L-ct.half;dt<j&&(j=dt)}rt=Math.max(0,j-I.half-.1);for(let ct=1;ct<=I.n;ct++){let dt=-I.L/2+h/2+ct*d,It=dt-h/2-I.half-.03;if(It<I.s-1e-6)continue;let qt=dt+h/2+I.half+(ct===I.n?h:0),gt=(qt-I.s)/I.v+.5,Ut=dt*I.dir;(I.alongX!==q||at<gt||j<qt-I.s+I.half+.1||K?.(I.alongX?Ut:I.c,I.alongX?I.c:Ut,gt))&&(rt=Math.min(rt,Math.max(0,It-I.s)));break}I.sp=Math.min(I.v,I.sp+P*z,Math.sqrt(2*P*rt)),I.s+=Math.min(I.sp*z,rt),I.s>=I.L/2&&(I.s-=I.L)})}let ut=new mt(f,u);return{group:l,size:ut,tallest:Z,drive:ft,tick(z,K,G,q){ft(K,q);for(let at of se){let I=at.s*at.dir,it=at.dir*.14,j=Zt((at.L/2-Math.abs(I))*5);at.o.position.set(at.alongX?I:at.c-it,.005,at.alongX?at.c+it:I),at.o.rotation.y=at.alongX?at.dir>0?0:Math.PI:at.dir>0?-Math.PI/2:Math.PI/2,at.o.scale.setScalar(Math.max(.001,j))}m.forEach(at=>{at.emissiveIntensity=G*1.7}),bt.forEach(at=>{at.emissiveIntensity=G*.62}),Mt.emissiveIntensity=G*.8,vt.opacity=G*.55,Tt.color.set("#dfe6ec").lerp(new Ot("#ffe9b0"),G),Bt.userData.glow(.35+G*.65)}}}var op=[[0,-9,5,11,0,.3,0,9,0,36],[4.6,-5.6,1.75,6.6,-4.24,.95,2.12,2.6,0,36],[8,-4,.8,4.75,-4.2,.88,2.12,2,0,34],[11.4,-2.45,.4,2.12,-2.62,.2,1.2,1,0,36],[14.8,-.42,.24,1.98,-.66,.19,1.2,.9,0,36],[17.6,.02,.4,2.35,0,.5,.73,1.2,0,34],[20,0,.36,1.62,0,.5,.7,1,0,36],[22.4,.1,.27,1.08,-.4,.24,.34,.8,0,42],[24.8,.02,.25,.92,-.43,.23,.34,.7,0,42],[27.2,.08,.27,.12,-.62,.27,-.14,.8,0,42],[29.4,0,.25,-.02,-.64,.26,-.14,.8,0,42],[31.8,-.1,.27,.16,-.12,.2,-.52,.7,0,40],[34,-.02,.22,.04,-.1,.19,-.52,.7,0,40],[36.4,.2,.25,.04,.43,.18,-.46,.7,0,40],[38.6,.27,.2,-.04,.44,.16,-.46,.7,0,40],[41,.17,.28,-.12,.54,.21,-.17,.6,0,38],[43.4,.19,.26,.06,.54,.2,.06,.6,0,38],[45.8,.19,.26,.29,.54,.2,.29,.6,0,38],[48.4,.17,.26,.52,.54,.2,.52,.6,0,38],[50.6,.1,.3,.56,.5,.22,.5,.7,.05,38],[52.8,.04,.84,.22,.04,.4,-.8,1.4,.2,38],[55,.12,1.14,-.08,0,.66,-2.12,1.5,.4,38],[57.2,.22,1,-.62,0,.62,-2.12,1.4,.55,42],[59.4,-.25,.86,-.84,0,.6,-2.12,1.4,.68,46]],Uo=[["lona",3.6],["viniles",9.6],["letras",16],["display",21.4],["canvas",26],["muebleria",30.6],["gran-formato",35.2],["acrilicos",39.8],["offset",42.3],["copiado",44.7],["promocionales",47.2],["estructuras",54.6]],cv=61.5,ap=2.5;function hv(){let i={n:{value:0},t:{value:0}},t=new le(new Ye(48,32,20),new wn({side:Ze,depthWrite:!1,fog:!1,uniforms:i,vertexShader:"varying vec3 d; void main(){ d = normalize( position ); gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1. ); }",fragmentShader:`varying vec3 d; uniform float n, t;
      float h( vec2 v ){ return fract( sin( dot( v, vec2( 127.1, 311.7 ) ) ) * 43758.5453 ); }
      float no( vec2 v ){ vec2 i = floor( v ), f = fract( v ); f = f * f * ( 3. - 2. * f ); return mix( mix( h( i ), h( i + vec2( 1, 0 ) ), f.x ), mix( h( i + vec2( 0, 1 ) ), h( i + 1. ), f.x ), f.y ); }
      float f( vec2 v ){ return no( v ) * .5 + no( v * 2.1 ) * .27 + no( v * 4.3 ) * .15 + no( v * 8.7 ) * .08; }
      vec3 mix3( vec3 a, vec3 b, vec3 c, float k ){ return k < .5 ? mix( a, b, k * 2. ) : mix( b, c, k * 2. - 1. ); }
      void main(){ vec3 e = normalize( d ); float y = max( e.y, 0. );
        vec3 low = mix3( vec3( .85, .95, 1. ), vec3( 1., .68, .45 ), vec3( .2, .27, .5 ), n ), top = mix3( vec3( .16, .56, .86 ), vec3( .25, .3, .62 ), vec3( .012, .035, .1 ), n );
        vec3 c = mix( low, top, pow( clamp( y * 1.5, 0., 1. ), .55 ) );
        vec2 q = e.xz / ( e.y + .16 ); float cl = smoothstep( .47, .78, f( q * 1.1 + t * .02 ) ) * smoothstep( .02, .2, e.y );
        c = mix( c, mix3( vec3( 1. ), vec3( 1., .75, .66 ), vec3( .16, .2, .36 ), n ), cl * .85 );
        float s = pow( max( dot( e, normalize( vec3( -.75, .22, -.62 ) ) ), 0. ), 60. ); c += vec3( 1., .75, .4 ) * s * ( 1. - abs( n - .45 ) * 1.6 ) * .7;
        c += step( .9975, h( floor( e.xz / ( e.y + .4 ) * 150. ) ) ) * smoothstep( .7, 1., n ) * y;
        gl_FragColor = vec4( c, 1. ); }`}));return t.renderOrder=-5,t.userData.u=i,t}function uv(i){let e=[15.5,19,24],n=new Kt;return e.forEach((s,r)=>{let o=[],a=[];for(let c=0;c<=160;c++){let h=c/160*Math.PI*2,d=.55+.45*Math.max(0,-Math.sin(h)),f=(1+r*.9+Cs(Math.cos(h)*3+9,Math.sin(h)*3+r*7,i,5)*(3+r*1.5))*d;if(o.push(Math.cos(h)*(s-3),-.3,Math.sin(h)*(s-3),Math.cos(h)*s,f,Math.sin(h)*s),c<160){let u=c*2;a.push(u,u+1,u+2,u+1,u+3,u+2)}}let l=new ze;l.setAttribute("position",new ee(o,3)),l.setIndex(a),l.computeVertexNormals(),n.add(new le(l,new eo({color:["#7fae3a","#4f8f45","#3b7a6a"][r],side:Ce})))}),n}function*dv(){let i=new Kt,t=Kn("#f7f9fb"),e=Kn(J.navy),n=1.46,s=.6;i.add(_t(n,.03,n,Ps(),0,.06,0,.006),_t(n,s,.04,t,0,.06+s/2,-n/2+.02,.008),_t(.04,s,n,t,-n/2+.02,.06+s/2,0,.008),_t(.04,s,n,t,n/2-.02,.06+s/2,0,.008)),i.add(_t(n+.06,.23,.07,e,0,.57,n/2,.012),_t(n+.02,.018,.1,St(J.yellow),0,.452,n/2+.01,.004));for(let c of[-.71,.71])i.add(_t(.05,.42,.05,e,c,.26,n/2,.008));let r=Ri(.34,{depth:70,halo:"#fff0b8"});r.position.set(0,.575,n/2+.037),i.add(r),yield;let o=(c,h,d,f,u,m)=>{let y=as(c);return y.scale.setScalar(h),y.position.set(d,f,u),y.rotation.y=m,i.add(y),y},a=.077,l=[];for(let c of[["display",.1,-.43,a,.34,.55],["canvas",.125,-.62,a,-.14,Math.PI/2],["muebleria",.115,-.12,a,-.55,0],["gran-formato",.1,.44,a,-.48,-.45]])l.push(o(...c)),yield;for(let[c,h]of[["acrilicos",-.17],["offset",.06],["copiado",.29],["promocionales",.52]])i.add(_t(.206,.08,.2,t,.575,a+.04,h,.006),_t(.212,.008,.207,St(J.yellow),.575,a+.086,h,.003)),l.push(o(c,.046,.575,a+.092,h,-Math.PI/2+.18)),yield;return{g:i,items:l,logo:r}}function*lp(i,{onCue:t,still:e,env:n}){let s=innerWidth<720,r=new Hi,o=new pn(36,2,.02,110),a=Math.random()*1e9|0,c=yield*rp(a,s,{NX:9,NZ:7,reserve:{"4,3":"empty","4,2":"plaza","2,4":"plaza","3,4":"empty","4,4":"empty","2,5":"plaza","1,5":"park","3,5":"park"},slab:!1,skip:{x:[4],z:[4,5]}});r.add(c.group),r.environment=n,r.fog=new Or("#d5edf9",9,27);let h=Gt(new ai(40,48),new Ve({color:"#9cc64a",roughness:.95}),0,-.03,0);h.rotation.x=-Math.PI/2,h.castShadow=!1,yield;let d=hv(),f=new Ss("#fff3df",2.1),u=new ro("#ffffff","#cfd6dd",.55),m=uv(a%999),y=m.children.map(xt=>xt.material.color.clone()),p=new Ot("#0e1f3a");f.castShadow=!0,f.shadow.mapSize.setScalar(s?1024:2048),r.add(h,d,m,f,f.target,u),yield;let g=yield*dv();r.add(g.g);let x=as("lona");x.scale.setScalar(.45),x.position.set(-4.24,.05,2.12),r.add(x),yield;let S=as("estructuras");S.scale.setScalar(.33),S.position.set(0,.05,-2.12),r.add(S),yield;let v=as("viniles");v.scale.setScalar(.115),r.add(v),yield;let b=c.tallest,E=b.x>0?-1:1,_=[...op,[62,b.x*.5+E*.8,b.t+1.5,b.z*.5+3.2,b.x,b.t-.1,b.z,4,.85,38],[66,b.x+E*2.4,b.t+2.3,b.z+5.2,b.x,b.t-.25,b.z,5.5,1,38],[70,b.x+E*.9,b.t+1.7,b.z+4.5,b.x,b.t-.05,b.z,5,1,34],[78,-9,5,11,0,.3,0,9,0,36]],M=_[_.length-1][0],T=new Array(9),R=xt=>xt===op.length-1?.12:.8;function L(xt){let At=0;for(;At<_.length-2&&xt>=_[At+1][0];)At++;let Dt=_[At],N=_[At+1],X=_[At-1]||_[_.length-2],tt=_[At+2]||_[1],lt=N[0]-Dt[0],ht=At?Dt[0]-X[0]:lt,Tt=_[At+2]?tt[0]-N[0]:lt,vt=Zt((xt-Dt[0])/lt),Vt=vt*vt,Bt=Vt*vt;for(let Ht=1;Ht<10;Ht++){let B=(N[Ht]-X[Ht])/(lt+ht)*lt*R(At),se=(tt[Ht]-Dt[Ht])/(lt+Tt)*lt*R(At+1);T[Ht-1]=(2*Bt-3*Vt+1)*Dt[Ht]+(Bt-2*Vt+vt)*B+(-2*Bt+3*Vt)*N[Ht]+(Bt-Vt)*se}return T}let D=0,O=-2,C=!e,H=null,V=1,U=1,et=new F,Y=new Ot("#d5edf9"),$=new Ot("#f0b08c"),Z=new Ot("#24365f"),pt=new Ot("#fff3df"),Et=new Ot("#ff9d5c"),st=new Ot("#7f9fe0"),Mt=new F(-.5,.75,.62).normalize(),bt={get playing(){return C},toggle(){return C=!C,C},at(xt){D=xt,Ct=!0},seek(xt){D=Math.max(0,Uo[xt][1]+1.2),O=-2,Ct=!0}},Ct=!1,yt=xt=>Math.abs(xt-1.06)<.1,Rt=.7,ne=(xt,At,Dt)=>{if(!yt(At))return!1;let N=6+(xt+6.4)/.655;return N<22&&((N+Rt-D)%M+M)%M<Dt*ap+Rt*2};return e&&(D=6.5),{group:new Kt,size:null,api:bt,film:!0,scene:r,cam:o,layout(xt,At){V=xt,U=At,o.aspect=xt/At},update(xt){C&&xt.vis>.18&&(D=(D+xt.dt*ap)%M);let At=-1;D<cv&&Uo.forEach(([,Ht],B)=>{D>=Ht&&(At=B)}),At!==O&&(O=At,t(At));let Dt=L(D),N=Zt(Math.max(Dt[7],xt.night)),X=Zt((1.5-o.aspect)*.9);o.position.set(Dt[0],Dt[1],Dt[2]),et.set(Dt[3],Dt[4],Dt[5]),o.position.sub(et).multiplyScalar(1+X*.28).add(et),o.position.y=Math.max(.12,o.position.y),o.position.x+=xt.mx*.03*Dt[6],o.position.y+=xt.my*.02*Dt[6],o.fov=Dt[8]+X*16,o.lookAt(et),o.aspect>1.3?o.setViewOffset(V,U,-V*.1,-U*.01,V,U):o.setViewOffset(V,U,0,U*.1,V,U);let tt=-6.4+(D-6)*.655;v.visible=D>5.5&&D<21;let lt=D>14&&D<60;for(let Ht of g.items)Ht.visible=lt;x.visible=D<22||D>58,S.visible=D<6||D>48,v.position.set(tt,.005,1.2);for(let Ht of v.userData.wheels)Ht.rotation.z=-Ht.userData.side*tt/(.445*.115)*.5;let ht=Math.max(.5,Dt[6])*1.15,Tt=f.shadow.mapSize.x/2/ht,vt=f.shadow.camera;f.target.position.copy(et),f.position.copy(et).addScaledVector(Mt,12),vt.left=vt.bottom=-ht,vt.right=vt.top=ht,vt.near=1,vt.far=26,vt.updateProjectionMatrix(),f.shadow.radius=25*.05*Tt,f.shadow.normalBias=ht*.004,f.shadow.bias=-4e-4;let Vt=(Ht,B,se,te)=>N<.5?Ht.copy(B).lerp(se,N*2):Ht.copy(se).lerp(te,N*2-1);Vt(f.color,pt,Et,st),Vt(r.fog.color,Y,$,Z),f.intensity=1.85-1.45*N,u.intensity=.45-.3*N,h.material.color.set("#9cc64a").lerp(p,N*.8),r.environmentIntensity=.62-.4*N,m.children.forEach((Ht,B)=>Ht.material.color.copy(y[B]).lerp(p,N*.8)),d.userData.u.n.value=N,d.userData.u.t.value=xt.t;let Bt=et.distanceTo(o.position);if(r.fog.near=7+Bt,r.fog.far=24+Bt,Ct){Ct=!1;for(let Ht=0;Ht<80;Ht++)c.drive(.05,(B,se)=>yt(se))}c.tick(xt.t,e||!C?0:xt.dt,Zt((N-.25)*1.5),ne),g.logo.userData.glow(.55+N*.45);for(let Ht of[...g.items,x,S])Ht.userData.tick?.(xt.t,N)},render(xt,At,Dt,N){let X=N-At.bottom,tt=xt.state.buffers.depth;xt.setScissorTest(!0),xt.setScissor(At.left,X,At.width,At.height),xt.setViewport(At.left,X,At.width,At.height),xt.render(r,o),tt.setMask(!0),tt.setClear(0),xt.clearDepth(),tt.setClear(1),xt.setScissorTest(!1),xt.setViewport(0,0,Dt,N)}}}var re=(i,t=document)=>t.querySelector(i),jn=(i,t=document)=>[...t.querySelectorAll(i)],We=i=>String(i).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),mi=SERVICES,An=CONFIG,xi=document.documentElement,Pi=Te,Jh=document.body.dataset.page==="home",Fo=i=>`${Fh}servicios/${i}.html`,Kl=i=>{let t=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4;return .2126*t(i[0])+.7152*t(i[1])+.0722*t(i[2])},cp=i=>[1,3,5].map(t=>parseInt(i.slice(t,t+2),16)/255),Gh=(i,t)=>(Math.max(i,t)+.05)/(Math.min(i,t)+.05);function fv(i){let t=Kl(cp(J.navy)),e=cp(i),n=Gh(1,Kl(e))>=Gh(Kl(e),t);for(let s=0;s<30&&Gh(n?1:t,Kl(e))<4.6;s++)e=e.map(r=>n?r*.97:r+(1-r)*.05);return{bg:"#"+e.map(s=>Math.round(s*255).toString(16).padStart(2,"0")).join(""),ink:n?"#ffffff":J.navy}}function Yh(i,t){let e=fv(t);i.id==="servicios"&&xi.style.setProperty("--svc",e.bg),i.style.setProperty("--c",e.bg),i.style.setProperty("--day-ink",e.ink),i.style.setProperty("--day-inv",e.ink==="#ffffff"?J.navy:"#ffffff");let n=i.nextElementSibling||i.parentElement.tagName==="MAIN"&&re("footer.foot");n&&n.matches?.("section,footer")&&n.style.setProperty("--prev",e.bg)}if(Jh)for(let[i,t,e]of[[typeof TESTIMONIALS>"u"?[]:TESTIMONIALS,"Lo que dicen nuestros clientes.",n=>`<blockquote><p>\u201C${We(n.text)}\u201D</p><footer>${We(n.name)}${n.role?", "+We(n.role):""}</footer></blockquote>`],[typeof CLIENTS>"u"?[]:CLIENTS,"Conf\xEDan en nosotros",n=>n.logo?`<img src="${We(n.logo)}" alt="${We(n.name)}" loading="lazy">`:`<strong>${We(n.name)}</strong>`]])i.length&&re("#nosotros").insertAdjacentHTML("afterend",`<section class="extra" style="--c:#ffffff"><div class="wrap up"><h2>${t}</h2><div class="extra__g">${i.map(e).join("")}</div></div></section>`);jn("section,footer.foot").forEach(i=>{let t=i.style.getPropertyValue("--c");t&&Yh(i,t.trim())});var vr=Pi?null:new yf({lerp:.12,anchors:!0,prevent:i=>!!i.closest?.("dialog")}),pv=(i,t={})=>vr?vr.scrollTo(i,t):i.scrollIntoView({block:"center"}),xn=.01,Kh=32,Ns=[],Ci={},Dn={x:0,y:0,tx:0,ty:0},gp=new Ot("#fffaf2"),mv=new Ot("#c4dcff"),Ne,_i,gi,Un,Ls,Is=xi.dataset.theme==="dark"?1:0,ti=0,Ge=0,Oo=1.75;function gv(){try{Ne=new Ol({canvas:re("#gl"),alpha:!0,antialias:!0,powerPreference:"high-performance"})}catch{return xi.classList.add("no-gl"),!1}Cf(innerWidth<720?10:18),Nf(Math.min(8,Ne.capabilities.getMaxAnisotropy())),Ne.setClearColor(0,0),Ne.autoClear=!1,Ne.debug.checkShaderErrors=!1,Uf(async t=>{await tc(),Ne.initTexture(t)}),Ne.toneMapping=Zn,Ne.shadowMap.enabled=!0,Ne.shadowMap.type=Bc,_i=new Hi,gi=new pn(Kh,1,1,120);let i=new pr(Ne);return _i.environment=i.fromScene(Rf(),.03).texture,i.dispose(),Un=new Ss(gp,2.2),Un.position.set(-5,8,13),Un.castShadow=!0,Un.shadow.bias=-.0011,Un.shadow.normalBias=.035,Ls=new le(new we(90,60),new to({color:"#03152b",opacity:.3,depthWrite:!1})),Ls.material.defines=innerWidth<720?{JP_S:20,JP_B:12}:{JP_S:40,JP_B:18},Ls.position.z=-1.5,Ls.receiveShadow=!0,Ls.renderOrder=-10,_i.add(Un,Un.target,Ls),!0}function hp(){let i=xi.clientWidth,t=innerHeight;if(i===ti&&Ge&&Math.abs(t-Ge)<130&&matchMedia("(pointer: coarse)").matches)return;ti=i,Ge=t,Ne.setPixelRatio(Math.min(devicePixelRatio,Oo)),Ne.setSize(ti,Ge),gi.aspect=ti/Ge,gi.position.z=Ge*xn/2/Math.tan(Kh*Math.PI/360),gi.far=gi.position.z+40,gi.updateProjectionMatrix();let e=ti*xn/2+2,n=Ge*xn/2+3,s=Un.shadow.camera;Object.assign(s,{left:-e,right:e,top:n,bottom:-n,near:1,far:34}),s.updateProjectionMatrix();let r=(ti<720?1280:2048)/2/Math.max(e,n);Un.shadow.mapSize.set(Math.round(e*2*r),Math.round(n*2*r)),Un.shadow.radius=33*.15*r,Un.shadow.map?.dispose(),Un.shadow.map=null}function dn(i,t,e={}){let n={el:i,def:null,w:0,h:0,live:!1,group:new Kt};return n.build=async()=>{let s=t(i,e);if(s.next){let r;for(;!(r=s.next()).done;)await $h();s=r.value}n.group.add(s.group),n.group.visible=!1,_i.add(n.group),n.def=s},n.prep=()=>n.job||=xv(n),Ns.push(n),n}var tc=()=>new Promise(i=>window.requestIdleCallback?requestIdleCallback(i,{timeout:16}):setTimeout(i,8)),xp=[],Zh=[],jl=!1,up=0,_p=!1,$h=async()=>{performance.now()-up>(_p?16:7)&&(await tc(),up=performance.now())};async function Vh(i,t=_i,e=gi){let n=new Set,s=[],r=[];i.traverse(d=>{d.isMesh&&r.push(d)});let o=d=>{let f=[d.material].flat().filter(u=>!n.has(u));return f.forEach(u=>n.add(u)),f.length};for(let d of r)o(d)&&(await $h(),s.push(Ne.compileAsync(d,e,t)));await Promise.race([Promise.all(s),new Promise(d=>setTimeout(d,4e3))]);let a=new Set;i.traverse(d=>{for(let f of[d.material].flat())if(f)for(let u of Object.values(f))u?.isTexture&&u.image?.width&&a.add(u)});for(let d of a)Ne.properties.get(d).__version!==d.version&&(await $h(),Ne.initTexture(d));if(!Ns.some(d=>d.live))return;n.clear();let l=new Set,c=0,h=()=>new Promise(d=>{xp.push({set:l,root:i,sc:t,cam:e,r:d}),l=new Set,c=0});for(let d of r)l.add(d),c+=o(d),(c>1||l.size>23)&&await h();l.size&&await h()}async function xv(i){await i.build();let t=i.el.getBoundingClientRect();i.w=t.width*xn,i.h=t.height*xn,i.def.layout?.(i.w,i.h);let{parts:e=[],need:n=0}=i.def;for(let s of e.slice(0,n))await tc(),s();await(i.def.film?Vh(i.def.scene,i.def.scene,i.def.cam):Vh(i.group)),i.live=!0;for(let s of e.slice(n))Zh.push(async()=>{let r=s();await Vh(r)})}function _v(){let i=xp.shift();if(!i)return;let t=[],e=[],n=[];for(let s of Ns)s.group.visible&&(e.push(s.group),s.group.visible=!1);for(let s=i.root;s&&s!==_i;s=s.parent)t.push([s,s.visible,s.frustumCulled]),s.visible=!0;i.root.traverse(s=>{t.push([s,s.visible,s.frustumCulled]),s.visible=!0,s.frustumCulled=!1,s.isMesh&&!i.set.has(s)&&(s.layers.disableAll(),n.push(s))}),Ne.setScissorTest(!0),Ne.setScissor(0,0,1,1),Ne.render(i.sc,i.cam),Ne.setScissorTest(!1);for(let[s,r,o]of t.reverse())s.visible=r,s.frustumCulled=o;for(let s of n)s.layers.set(0);for(let s of e)s.visible=!0;i.r()}async function vp(){if(jl)return;jl=!0;let i=t=>{let e=t.el.getBoundingClientRect();return e.top>Ge?e.top-Ge:e.bottom<0?-e.bottom*1.5:0};for(;;){let t=Ns.filter(e=>!e.job).sort((e,n)=>i(e)-i(n))[0];if(!t&&!Zh.length)break;_p=!!t&&!i(t),await tc();try{await(t?t.prep():Zh.shift()())}catch(e){console.error(e)}}jl=!1}var qi=null,Bo=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});Bo.canvas.width=Bo.canvas.height=1;var vv=i=>(Bo.fillStyle=i,Bo.fillRect(0,0,1,1),[...Bo.getImageData(0,0,1,1).data].slice(0,3).map(t=>t/255));function yv(i,t,e){let n=i.getBoundingClientRect();if(qi?.end(),!Ne||Pi||!Ge||n.bottom<0||n.top>Ge){Yh(i,e);return}let s=getComputedStyle(i).backgroundColor;Yh(i,e);let r=getComputedStyle(i).backgroundColor;if(s===r)return;i.style.backgroundColor=s;let o=new le(new we(1,1),new wn({depthWrite:!1,depthTest:!1,uniforms:{uP:{value:new Ie},uT:{value:0},uC:{value:new F(...vv(r))},uS:{value:new mt},uO:{value:new mt},uR:{value:1},uZ:{value:Math.random()*50}},vertexShader:"uniform vec2 uS; uniform vec4 uP; varying vec2 p; void main(){ p = position.xy * uS; gl_Position = vec4( uP.xy + position.xy * uP.zw, 0., 1. ); }",fragmentShader:`uniform float uT, uR, uZ; uniform vec3 uC; uniform vec2 uO; varying vec2 p;
      float h( vec2 v ){ return fract( sin( dot( v, vec2( 127.1, 311.7 ) ) ) * 43758.5453 ); }
      float n( vec2 v ){ vec2 i = floor( v ), f = fract( v ); f = f * f * ( 3. - 2. * f ); return mix( mix( h( i ), h( i + vec2( 1, 0 ) ), f.x ), mix( h( i + vec2( 0, 1 ) ), h( i + 1. ), f.x ), f.y ); }
      void main(){ vec2 d = p - uO; float r = length( d ), e = uT * uR * 1.25; float w = ( n( d * .75 + uZ ) - .5 ) * 2.6 + ( n( d * 2.1 + uZ ) - .5 ) * 1.1; float k = e + w * min( 1., e * .5 ) - r;
        vec2 c = fract( d * 5.5 ) - .5; float drop = smoothstep( .0, .06, clamp( k + 1.5, 0., 1.5 ) * .5 - length( c ) );
        float a = max( smoothstep( 0., .02, k ), drop ); if ( a < .5 ) discard; gl_FragColor = vec4( uC, 1. ); }`}));o.renderOrder=-20,o.frustumCulled=!1,_i.add(o),qi={m:o,el:i,stage:t,t:0,end(){i.style.backgroundColor="",_i.remove(o),o.geometry.dispose(),o.material.dispose(),qi=null}}}function Mv(i){if(!qi)return;let{m:t,el:e,stage:n}=qi,s=t.material.uniforms,r=e.getBoundingClientRect(),o=n.getBoundingClientRect(),a=r.left+r.width/2,l=r.top+r.height/2;if(qi.t+=i/.75,qi.t>=1){qi.end();return}s.uP.value.set(a/ti*2-1,1-l/Ge*2,r.width/ti*2,r.height/Ge*2),s.uS.value.set(r.width*xn,r.height*xn),s.uO.value.set(0,-(o.top+o.height*.55-l)*xn),s.uR.value=Math.hypot(ti/2,Ge)*xn,s.uT.value=1-Math.pow(1-qi.t,2.2)}var dp=0,Wh=0,fp=0,qh=!1;function Sv(i){let t=i/1e3,e=Math.min(.05,Math.max(.001,t-dp));dp=t,qh&&(qh=!1,Oo=Math.max(1,Oo-.3),Ne.setPixelRatio(Math.min(devicePixelRatio,Oo))),vr?.raf(i),_v(),Is=ke(Is,xi.dataset.theme==="dark"?1:0,5,e),Dn.x=ke(Dn.x,Dn.tx,4,e),Dn.y=ke(Dn.y,Dn.ty,4,e),Un.intensity=1.9-.75*Is,_i.environmentIntensity=.58-.33*Is,Un.color.copy(gp).lerp(mv,Is),Ls.material.opacity=.3+.25*Is,gi.position.x=Dn.x*.5,gi.position.y=Dn.y*.3,gi.lookAt(0,0,0);let n=Dn.tx*ti*xn/2,s=Dn.ty*Ge*xn/2;Mv(e);let r=null;for(let a of Ns){let l=a.el.getBoundingClientRect(),c=l.width>0&&l.bottom>-Ge*.14&&l.top<Ge*1.14;if(!c||!a.live){a.def&&(a.group.visible=!1),c&&l.top<Ge&&l.bottom>0&&vp();continue}a.group.visible=!0;let h=l.width*xn,d=l.height*xn,f=l.top+l.height/2;(Math.abs(h-a.w)>.02||Math.abs(d-a.h)>.02)&&(a.w=h,a.h=d,a.def.layout?.(h,d)),a.def.size&&a.group.scale.setScalar(Math.min(h/a.def.size[0],d/a.def.size[1])),a.group.position.set((l.left+l.width/2-ti/2)*xn,-(f-Ge/2)*xn,0),a.def.update({t,dt:e,night:Is,wx:n-a.group.position.x,wy:s-a.group.position.y,mx:Dn.x,my:Dn.y,vis:Zt(1-Math.abs(f-Ge/2)/(Ge*.5+l.height*.3)),p:Zt((Ge-l.top)/(Ge+l.height))}),a.def.film&&l.bottom>0&&l.top<Ge&&(r=[a.def,l])}let o=Ne.state.buffers;o.depth.setMask(!0),o.color.setMask(!0),Ne.clear(),r&&r[0].render(Ne,r[1],ti,Ge),Ne.render(_i,gi),!jl&&e<.05&&devicePixelRatio>1&&Oo>1&&(Wh+=e,++fp===45&&(qh=Wh/45>.0195,Wh=fp=0))}function bv(){jn("[data-year]").forEach(o=>{o.textContent=new Date().getFullYear()});let i={facebook:"Facebook",instagram:"Instagram"};re("[data-social]").innerHTML=Object.entries(SOCIAL).filter(([,o])=>o).map(([o,a])=>`<a class="link" href="${We(a)}" target="_blank" rel="noopener">${i[o]||We(o)}</a>`).join("");let t=re("#burger"),e=re("#navLinks"),n=o=>{e.classList.toggle("is-open",o),t.setAttribute("aria-expanded",o),t.setAttribute("aria-label",o?"Cerrar men\xFA":"Abrir men\xFA")};t.addEventListener("click",()=>n(!e.classList.contains("is-open"))),e.addEventListener("click",()=>n(!1)),addEventListener("keydown",o=>{o.key==="Escape"&&e.classList.contains("is-open")&&(n(!1),t.focus())});let s=re("#lamp"),r=()=>s.setAttribute("aria-label",xi.dataset.theme==="dark"?"Cambiar a modo claro":"Cambiar a modo oscuro");s.addEventListener("click",()=>{xi.dataset.theme=xi.dataset.theme==="dark"?"light":"dark",r();try{localStorage.setItem("jp-theme",xi.dataset.theme)}catch{}}),r()}var pp,mp=i=>{let t=re("#toast");t.textContent=i,t.classList.add("is-on"),clearTimeout(pp),pp=setTimeout(()=>t.classList.remove("is-on"),2200)},Ql=(i,t)=>jn(`[data-${i}]`).forEach(e=>e.addEventListener("click",()=>t(+e.dataset[i]))),Ev={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1],Enter:[0,0]},Xh=(i,t)=>i.addEventListener("keydown",e=>{let n=Ev[e.key];n&&e.target===i&&t(n[0],n[1],e.key)!==!1&&e.preventDefault()}),Je=i=>Ci[i]?.def?.api;function wv(){let i=M=>re(`[data-scene="${M}"]`),t=innerWidth<720,e=M=>mi.findIndex(T=>T.id===M);re("#reprint").addEventListener("click",()=>Ci.hero?.def?.api.reprint());let n=re("#say"),s=n.textContent.trim();n.innerHTML=`<span class="sr">${We(s)}</span>`+s.split(/\s+/).map(M=>`<i aria-hidden="true">${We(M)}</i>`).join(" ");let r=jn("i",n),o=()=>{let M=n.getBoundingClientRect(),T=Pi?1e3:Zt((innerHeight*.86-M.top)/(M.height+innerHeight*.2))*r.length*1.1;r.forEach((R,L)=>R.classList.toggle("on",L<T))};addEventListener("scroll",o,{passive:!0}),o(),Ci.hero=dn(i("hero"),zf,{lines:t?["Expertos","en lo que","hacemos."]:["Expertos en","lo que hacemos."],zoom:M=>{let T=innerHeight*xn/2/Math.tan(Kh*Math.PI/360);return T/(T-M)},onLayout(M){let T=re("#inicio").style;T.setProperty("--x",M.left*100+"px"),T.setProperty("--y",M.top*100+"px"),T.setProperty("--w",M.width*100+"px");let R=re("#heroCopy").offsetHeight;return T.setProperty("--need",Math.round(M.top*100+R+250)+"px"),R*xn},onFeed(M,T,R){let L=re("#heroCopy").style;L.transform=M?`translateY(${-M}px)`:"",L.clipPath=M?`inset(${T}px -40px -40px -40px)`:"",re("#inicio").classList.add("is-live"),re("#inicio").classList.toggle("is-printed",R)}}),dn(i("ribbon"),Hf,{words:["Gran formato","Lonas","Viniles","Canvas","Offset","Letras encajueladas","Estructuras met\xE1licas","Muebler\xEDa","Acr\xEDlicos","Centro de copiado","Display publicitario","Promocionales"]});let a=re("#servicios"),l=re("#svcList");l.innerHTML=mi.map(M=>`<li><a href="${Fo(M.id)}" data-id="${M.id}"><strong>${We(M.title)}</strong><span>${We(M.sub)}</span></a></li>`).join("");let c=M=>{let T=mi[M];yv(a,i("ring"),T.color),re("#svcName").textContent=T.title,re("#svcSub").textContent=T.sub,jn("a",l).forEach((R,L)=>L===M?R.setAttribute("aria-current","true"):R.removeAttribute("aria-current"))};c(0),Ci.ring=dn(i("ring"),Gf,{services:mi,onChange:c,onOpen:M=>d(M)}),Ql("ring",M=>Je("ring")?.step(M)),Xh(i("ring"),(M,T,R)=>{if(R==="Enter")d(Je("ring")?.index??0);else if(M)Je("ring")?.step(M);else return!1}),re("#svcOpen").addEventListener("click",()=>d(Math.max(0,Je("ring")?.index??0))),l.addEventListener("click",M=>{let T=M.target.closest("a");!T||M.ctrlKey||M.metaKey||M.shiftKey||(M.preventDefault(),d(e(T.dataset.id)))}),l.addEventListener("focusin",M=>{let T=M.target.closest("a");T&&Je("ring")?.go(e(T.dataset.id))});let h=re("#sheet");function d(M){let T=mi[M],R=i("ring"),L=R.getBoundingClientRect();Je("ring")?.go(M),h.style.setProperty("--tag",T.color),re("#sheetBody").innerHTML=`<p class="kicker">${We(T.tag)}</p><h2 id="sheetTitle">${We(T.title)}</h2>${T.text.map(D=>`<p>${We(D)}</p>`).join("")}
      <ul>${T.list.map(D=>`<li>${We(D)}</li>`).join("")}</ul>
      <div class="row"><a class="btn" href="#contacto" data-close>Pedir cotizaci\xF3n</a><a class="btn btn--line" href="${Fo(T.id)}">Ver p\xE1gina completa</a></div>
      <img src="${Po}m-${T.img}.webp" alt="${We(T.title)}" width="800" height="1245" loading="lazy">`,pv(R,{offset:innerWidth<820?0:-(innerHeight-64-L.height)/2,duration:.7}),Je("ring")&&(Je("ring").detail=1),h.showModal(),re("#sheetBody").scrollTop=0}h.addEventListener("close",()=>{Je("ring")&&(Je("ring").detail=0)}),h.addEventListener("click",M=>{let T=h.getBoundingClientRect();(M.target.closest("[data-close]")||M.target===h&&(M.clientX<T.left||M.clientY<T.top))&&h.close()});let f=jn("#steps li"),u=0,m=M=>{u=M,f.forEach((T,R)=>{T.classList.toggle("is-on",R===u),re("button",T).setAttribute("aria-expanded",R===u)})};Ci.process=dn(i("process"),np,{still:Pi,onStep:m}),f.forEach((M,T)=>re("button",M).addEventListener("click",()=>Je("process")?Je("process").go(T):m(T))),Ql("step",M=>Je("process")?Je("process").step(M):m((u+M+3)%3)),dn(i("honduras"),Vf),dn(i("twelve"),Wf,{colors:mi.map(M=>M.color)}),re("[data-count]").textContent=mi.length;let y=re("#sizeW"),p=re("#sizeH"),g="";Ci.measure=dn(i("measure"),ip,{still:Pi,onSize(M,T,R,L,D,O){let C=[M,T,R,L,D].map(H=>H.toFixed(2)).join();C!==g&&(g=C,y.textContent=M.toFixed(2)+" m",p.textContent=T.toFixed(2)+" m",y.style.transform=`translate(-50%,-50%) translate(${R*100}px,${-L*100-18}px)`,p.style.transform=`translate(-50%,-50%) translate(${D*100-18}px,${-O*100}px) rotate(-90deg)`)}}),Xh(i("measure"),(M,T,R)=>{if(R==="Enter")return!1;Je("measure")?.nudge(M*.1,T*.1)}),Ci.gallery=dn(i("gallery"),qf,{items:GALLERY,onChange(M){let T=GALLERY[M],R=mi.find(L=>L.id===T.service);re("#workTitle").textContent=T.title,re("#workTag").textContent=R?R.title:"",re("#workLink").href=Fo(T.service)}}),Ql("work",M=>Je("gallery")?.step(M)),Xh(i("gallery"),M=>{if(!M)return!1;Je("gallery")?.step(M)}),dn(i("frames"),Xf,{images:["lona","letras","canvas","acrilicos","muebleria"].map(M=>`c-${M}.webp`)}),Ci.book=dn(i("book"),Yf),Ql("book",M=>Je("book")?.step(M)),re("#catIdx").innerHTML=[["gran-formato",1],["letras",2],["viniles",2],["muebleria",3],["acrilicos",3],["promocionales",4]].map(([M,T])=>`<li><a class="link" href="${Fo(M)}" data-p="${T}">${We(mi[e(M)].title)}</a></li>`).join("");for(let M of["pointerover","focusin"])re("#catIdx").addEventListener(M,T=>{let R=T.target.closest("a");R&&Je("book")?.go(+R.dataset.p)});re("#catMail").href=`mailto:${An.email}?subject=${encodeURIComponent("Solicitud del cat\xE1logo 2026")}&body=${encodeURIComponent(`Hola, me gustar\xEDa recibir el cat\xE1logo 2026 de Just Print.

Nombre:
Empresa:
Tel\xE9fono:`)}`,re("#faqList").innerHTML=FAQS.map(M=>`<details name="faq"><summary>${We(M.q)}</summary><p>${We(M.a)}</p></details>`).join(""),re("[data-tel]").textContent=An.phoneLabel,re("[data-mail]").textContent=An.email,jn("[data-tel],[data-tel-btn]").forEach(M=>{M.href=`tel:+${An.phone}`}),jn("[data-mail],[data-mail-btn]").forEach(M=>{M.href=`mailto:${An.email}`}),re("[data-address]").textContent=An.address,re("[data-hours]").innerHTML=An.hours.map(We).join("<br>"),re("[data-maps]").href=An.mapsLink||`https://www.google.com/maps/search/?api=1&query=${An.mapsLat},${An.mapsLng}`,re("[data-map]").src=`https://maps.google.com/maps?q=${An.mapsLat},${An.mapsLng}&z=16&output=embed&hl=es`,jn("[data-copy]").forEach(M=>M.addEventListener("click",async()=>{let T=M.dataset.copy==="tel"?An.phoneLabel:An.email;try{await navigator.clipboard.writeText(T),mp(`Copiado: ${T}`)}catch{mp("No se pudo copiar")}}));let x=re("#filmCap"),S=re("#filmTicks"),v=re("#filmPause");S.innerHTML=Uo.map(([M],T)=>`<button type="button" data-i="${T}" aria-label="${We(mi[e(M)].title)}"></button>`).join(""),Ci.film=dn(i("film"),lp,{still:Pi,get env(){return _i.environment},onCue(M){if(x.classList.toggle("is-on",M>=0),jn("button",S).forEach((R,L)=>R.classList.toggle("is-on",L===M)),M<0)return;let T=mi[e(Uo[M][0])];x.href=Fo(T.id),x.innerHTML=`<strong>${We(T.title)}</strong><span>${We(T.sub)}</span>`,x.style.setProperty("--tag",T.color),x.getAnimations().forEach(R=>R.cancel()),Pi||x.animate([{transform:"translateY(16px)",opacity:0},{transform:"none",opacity:1}],{duration:320,easing:"cubic-bezier(.22,1,.36,1)"})}}),S.addEventListener("click",M=>{let T=M.target.closest("button");T&&Je("film")?.seek(+T.dataset.i)});let b=M=>{v.classList.toggle("is-paused",M),v.setAttribute("aria-label",M?"Reproducir":"Pausar")};b(Pi),v.addEventListener("click",()=>{Je("film")&&b(!Je("film").toggle())}),dn(i("loupe"),$f),dn(i("watch"),Jf),dn(i("swatches"),Kf),dn(i("ink"),sp,{still:Pi}),dn(i("card"),Qf,{phone:An.phoneLabel,email:An.email});let E=jn("#navLinks a"),_=new IntersectionObserver(M=>M.forEach(T=>{T.isIntersecting&&E.forEach(R=>R.hash==="#"+T.target.id?R.setAttribute("aria-current","true"):R.removeAttribute("aria-current"))}),{rootMargin:"-45% 0px -50% 0px"});jn("main section[id]").forEach(M=>_.observe(M))}(function(){let n="";for(let s=0;s<12;s++){let r=s*26/2,o=26*.74*Math.pow(1-s/12,.8);for(let a of s%2?[26/2]:[0,26])n+=`<circle cx='${a}' cy='${r}' r='${o.toFixed(2)}'/>`}xi.style.setProperty("--dots",`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='26' height='156'>${n}</svg>`)}")`),xi.style.setProperty("--dots-h","156px")})();bv();Jh?wv():document.body.dataset.service&&dn(re('[data-scene="single"]'),jf,{id:document.body.dataset.service});dn(re('[data-scene="sign"]'),Zf);if(gv()){hp(),addEventListener("resize",hp),addEventListener("pointermove",t=>{t.pointerType==="mouse"&&(Dn.tx=t.clientX/innerWidth*2-1,Dn.ty=1-t.clientY/innerHeight*2)});let i=async()=>{await Ns[0].prep(),Ne.setAnimationLoop(Sv),setTimeout(vp,Pi||!Jh?100:1200)};Promise.race([Promise.all([document.fonts.load('900 100px "JP Wide"',"Expertos"),document.fonts.load('700 40px "JP Display"',"a")]),new Promise(t=>setTimeout(t,2500))]).then(i,i)}else vr&&requestAnimationFrame(function i(t){vr.raf(t),requestAnimationFrame(i)});window.__jp={apis:Ci,stages:Ns,lenis:vr,get renderer(){return Ne}};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
