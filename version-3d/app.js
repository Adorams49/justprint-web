var Du=0,Dc=1,Uu=2;var Uc=0,co=1,Fu=2,cr=3,Vn=0,We=1,Ne=2,bs=0,hr=1,Fc=2,Oc=3,Bc=4,Ou=5;var Es=100,Bu=101,zu=102,Hu=103,ku=104,Gu=200,Vu=201,Wu=202,qu=203,zc=204,Hc=205,Xu=206,Yu=207,$u=208,Zu=209,Ju=210,Ku=211,Qu=212,ju=213,td=214,ca=0,ha=1,ua=2,Ks=3,da=4,fa=5,pa=6,ma=7,qa=0,ed=1,nd=2,$n=0,kc=1,Gc=2,Vc=3,Wc=4,qc=5,Xc=6,Yc=7;var $c=300,ws=301,ur=302,Xa=303,Ya=304,wn=1e3,vi=1001,ga=1002,an=1003,id=1004;var ho=1005;var Tn=1006,$a=1007;var Hi=1008;var Ln=1009,Zc=1010,Jc=1011,dr=1012,Za=1013,ui=1014,Zn=1015,di=1016,Ja=1017,Ka=1018,Ts=1020,Kc=35902,Qc=35899,jc=1021,th=1022,fi=1023,Fi=1026,ki=1027,Qa=1028,ja=1029,ss=1030,tl=1031;var el=1033,uo=33776,fo=33777,po=33778,mo=33779,nl=35840,il=35841,sl=35842,rl=35843,ol=36196,al=37492,ll=37496,cl=37488,hl=37489,go=37490,ul=37491,dl=37808,fl=37809,pl=37810,ml=37811,gl=37812,xl=37813,_l=37814,vl=37815,yl=37816,Ml=37817,Sl=37818,bl=37819,El=37820,wl=37821,Tl=36492,Al=36494,Rl=36495,Cl=36283,Pl=36284,xo=36285,Il=36286;var Lr=2300,xa=2301,aa=2302,bc=2303,Ec=2400,wc=2401,Tc=2402;var sd=3200;var _o=0,rd=1,pi="",Ze="srgb",Nr="srgb-linear",Dr="linear",Ae="srgb";var la=7680;var od=519,ad=512,ld=513,cd=514,eh=515,hd=516,ud=517,nh=518,ih=519,dd=35044;var sh="300 es",Xn=2e3,Qs=2001;function lp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function cp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function js(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function fd(){let i=js("canvas");return i.style.display="block",i}var tu={},tr=null;function rh(...i){let t="THREE."+i.shift();tr?tr("log",t,...i):console.log(t,...i)}function pd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function jt(...i){i=pd(i);let t="THREE."+i.shift();if(tr)tr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ee(...i){i=pd(i);let t="THREE."+i.shift();if(tr)tr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function gs(...i){let t=i.join(" ");t in tu||(tu[t]=!0,jt(...i))}function md(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var gd={[ca]:ca,[ua]:pa,[da]:da,[Ks]:fa,[ha]:ha,[pa]:ua,[ma]:ma,[fa]:Ks},yi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],eu=1234567,Rr=Math.PI/180,er=180/Math.PI;function As(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]+"-"+gn[t&255]+gn[t>>8&255]+"-"+gn[t>>16&15|64]+gn[t>>24&255]+"-"+gn[e&63|128]+gn[e>>8&255]+"-"+gn[e>>16&255]+gn[e>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function me(i,t,e){return Math.max(t,Math.min(e,i))}function oh(i,t){return(i%t+t)%t}function hp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function up(i,t,e){return i!==t?(e-i)/(t-i):0}function Cr(i,t,e){return(1-e)*i+e*t}function dp(i,t,e,n){return Cr(i,t,1-Math.exp(-e*n))}function fp(i,t=1){return t-Math.abs(oh(i,t*2)-t)}function pp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function mp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function gp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function xp(i,t){return i+Math.random()*(t-i)}function _p(i){return i*(.5-Math.random())}function vp(i){i!==void 0&&(eu=i);let t=eu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function yp(i){return i*Rr}function Mp(i){return i*er}function Sp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function bp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ah(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ep(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),f=o((t-n)/2),u=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*d,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*u,a*c);break;case"YXY":i.set(l*u,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*u,a*h,a*c);break;default:jt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function lh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xd(i,t){if(t.constructor===Float32Array)return i;let e=lh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function _d(i,t){if(t.constructor===Float32Array)return i;let e=lh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Ll={DEG2RAD:Rr,RAD2DEG:er,generateUUID:As,clamp:me,euclideanModulo:oh,mapLinear:hp,inverseLerp:up,lerp:Cr,damp:dp,pingpong:fp,smoothstep:pp,smootherstep:mp,randInt:gp,randFloat:xp,randFloatSpread:_p,seededRandom:vp,degToRad:yp,radToDeg:Mp,isPowerOfTwo:Sp,ceilPowerOfTwo:bp,floorPowerOfTwo:ah,setQuaternionFromProperEuler:Ep,normalize:_d,denormalize:xd},xt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},In=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],f=r[o+0],u=r[o+1],g=r[o+2],y=r[o+3];if(d!==y||l!==f||c!==u||h!==g){let p=l*f+c*u+h*g+d*y;p<0&&(f=-f,u=-u,g=-g,y=-y,p=-p);let m=1-a;if(p<.9995){let x=Math.acos(p),M=Math.sin(x);m=Math.sin(m*x)/M,a=Math.sin(a*x)/M,l=l*m+f*a,c=c*m+u*a,h=h*m+g*a,d=d*m+y*a}else{l=l*m+f*a,c=c*m+u*a,h=h*m+g*a,d=d*m+y*a;let x=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=x,c*=x,h*=x,d*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],f=r[o+1],u=r[o+2],g=r[o+3];return t[e]=a*g+h*d+l*u-c*f,t[e+1]=l*g+h*f+c*d-a*u,t[e+2]=c*g+h*u+a*f-l*d,t[e+3]=h*g-a*d-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),f=l(n/2),u=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*d+c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d-f*u*g;break;case"YXZ":this._x=f*h*d+c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d+f*u*g;break;case"ZXY":this._x=f*h*d-c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d-f*u*g;break;case"ZYX":this._x=f*h*d-c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d+f*u*g;break;case"YZX":this._x=f*h*d+c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d-f*u*g;break;case"XZY":this._x=f*h*d-c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d+f*u*g;break;default:jt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=n+a+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(n>a&&n>d){let u=2*Math.sqrt(1+n-a-d);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>d){let u=2*Math.sqrt(1+a-n-d);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-n-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(me(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(nu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(nu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return tc.copy(this).projectOnVector(t),this.sub(tc)}reflect(t){return this.sub(tc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},tc=new U,nu=new In,se=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],u=n[5],g=n[8],y=s[0],p=s[3],m=s[6],x=s[1],M=s[4],v=s[7],b=s[2],T=s[5],_=s[8];return r[0]=o*y+a*x+l*b,r[3]=o*p+a*M+l*T,r[6]=o*m+a*v+l*_,r[1]=c*y+h*x+d*b,r[4]=c*p+h*M+d*T,r[7]=c*m+h*v+d*_,r[2]=f*y+u*x+g*b,r[5]=f*p+u*M+g*T,r[8]=f*m+u*v+g*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,f=a*l-h*r,u=c*r-o*l,g=e*d+n*f+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=d*y,t[1]=(s*c-h*n)*y,t[2]=(a*n-s*o)*y,t[3]=f*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=u*y,t[7]=(n*l-c*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return gs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ec.makeScale(t,e)),this}rotate(t){return gs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ec.makeRotation(-t)),this}translate(t,e){return gs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ec.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ec=new se,iu=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),su=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wp(){let i={enabled:!0,workingColorSpace:Nr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ae&&(s.r=Ui(s.r),s.g=Ui(s.g),s.b=Ui(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ae&&(s.r=Zs(s.r),s.g=Zs(s.g),s.b=Zs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===pi?Dr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Nr]:{primaries:t,whitePoint:n,transfer:Dr,toXYZ:iu,fromXYZ:su,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ze},outputColorSpaceConfig:{drawingBufferColorSpace:Ze}},[Ze]:{primaries:t,whitePoint:n,transfer:Ae,toXYZ:iu,fromXYZ:su,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ze}}}),i}var _e=wp();function Ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ds,_a=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ds===void 0&&(Ds=js("canvas")),Ds.width=t.width,Ds.height=t.height;let s=Ds.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ds}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=js("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ui(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ui(e[n]/255)*255):e[n]=Ui(e[n]);return{data:e,width:t.width,height:t.height}}else return jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Tp=0,nr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=As(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(nc(s[o].image)):r.push(nc(s[o]))}else r=nc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function nc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?_a.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(jt("Texture: Unable to serialize Texture."),{})}var Ap=0,ic=new U,_n=class i extends yi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=vi,s=vi,r=Tn,o=Hi,a=fi,l=Ln,c=i.DEFAULT_ANISOTROPY,h=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=As(),this.name="",this.source=new nr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ic).x}get height(){return this.source.getSize(ic).y}get depth(){return this.source.getSize(ic).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$c)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case wn:t.x=t.x-Math.floor(t.x);break;case vi:t.x=t.x<0?0:1;break;case ga:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case wn:t.y=t.y-Math.floor(t.y);break;case vi:t.y=t.y<0?0:1;break;case ga:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=$c;_n.DEFAULT_ANISOTROPY=1;var Ie=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],g=l[9],y=l[2],p=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-y)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+y)<.1&&Math.abs(g+p)<.1&&Math.abs(c+u+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,v=(u+1)/2,b=(m+1)/2,T=(h+f)/4,_=(d+y)/4,E=(g+p)/4;return M>v&&M>b?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=T/n,r=_/n):v>b?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=T/s,r=E/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=_/r,s=E/r),this.set(n,s,r,e),this}let x=Math.sqrt((p-g)*(p-g)+(d-y)*(d-y)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(d-y)/x,this.z=(f-h)/x,this.w=Math.acos((c+u+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this.w=me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this.w=me(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},va=class extends yi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new _n({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Tn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new nr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hn=class extends va{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ur=class extends _n{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ya=class extends _n{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Me=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,d,f,u,g,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,f,u,g,y,p)}set(t,e,n,s,r,o,a,l,c,h,d,f,u,g,y,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=f,m[3]=u,m[7]=g,m[11]=y,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Us.setFromMatrixColumn(t,0).length(),r=1/Us.setFromMatrixColumn(t,1).length(),o=1/Us.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=o*h,u=o*d,g=a*h,y=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+g*c,e[5]=f-y*c,e[9]=-a*l,e[2]=y-f*c,e[6]=g+u*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,u=l*d,g=c*h,y=c*d;e[0]=f+y*a,e[4]=g*a-u,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=u*a-g,e[6]=y+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,u=l*d,g=c*h,y=c*d;e[0]=f-y*a,e[4]=-o*d,e[8]=g+u*a,e[1]=u+g*a,e[5]=o*h,e[9]=y-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,u=o*d,g=a*h,y=a*d;e[0]=l*h,e[4]=g*c-u,e[8]=f*c+y,e[1]=l*d,e[5]=y*c+f,e[9]=u*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,u=o*c,g=a*l,y=a*c;e[0]=l*h,e[4]=y-f*d,e[8]=g*d+u,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*d+g,e[10]=f-y*d}else if(t.order==="XZY"){let f=o*l,u=o*c,g=a*l,y=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+y,e[5]=o*h,e[9]=u*d-g,e[2]=g*d-u,e[6]=a*h,e[10]=y*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Rp,t,Cp)}lookAt(t,e,n){let s=this.elements;return Fn.subVectors(t,e),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),Xi.crossVectors(n,Fn),Xi.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),Xi.crossVectors(n,Fn)),Xi.normalize(),Bo.crossVectors(Fn,Xi),s[0]=Xi.x,s[4]=Bo.x,s[8]=Fn.x,s[1]=Xi.y,s[5]=Bo.y,s[9]=Fn.y,s[2]=Xi.z,s[6]=Bo.z,s[10]=Fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],u=n[13],g=n[2],y=n[6],p=n[10],m=n[14],x=n[3],M=n[7],v=n[11],b=n[15],T=s[0],_=s[4],E=s[8],I=s[12],w=s[1],C=s[5],L=s[9],F=s[13],P=s[2],O=s[6],G=s[10],D=s[14],j=s[3],W=s[7],q=s[11],X=s[15];return r[0]=o*T+a*w+l*P+c*j,r[4]=o*_+a*C+l*O+c*W,r[8]=o*E+a*L+l*G+c*q,r[12]=o*I+a*F+l*D+c*X,r[1]=h*T+d*w+f*P+u*j,r[5]=h*_+d*C+f*O+u*W,r[9]=h*E+d*L+f*G+u*q,r[13]=h*I+d*F+f*D+u*X,r[2]=g*T+y*w+p*P+m*j,r[6]=g*_+y*C+p*O+m*W,r[10]=g*E+y*L+p*G+m*q,r[14]=g*I+y*F+p*D+m*X,r[3]=x*T+M*w+v*P+b*j,r[7]=x*_+M*C+v*O+b*W,r[11]=x*E+M*L+v*G+b*q,r[15]=x*I+M*F+v*D+b*X,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],u=t[14],g=t[3],y=t[7],p=t[11],m=t[15],x=l*u-c*f,M=a*u-c*d,v=a*f-l*d,b=o*u-c*h,T=o*f-l*h,_=o*d-a*h;return e*(y*x-p*M+m*v)-n*(g*x-p*b+m*T)+s*(g*M-y*b+m*_)-r*(g*v-y*T+p*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],u=t[11],g=t[12],y=t[13],p=t[14],m=t[15],x=e*a-n*o,M=e*l-s*o,v=e*c-r*o,b=n*l-s*a,T=n*c-r*a,_=s*c-r*l,E=h*y-d*g,I=h*p-f*g,w=h*m-u*g,C=d*p-f*y,L=d*m-u*y,F=f*m-u*p,P=x*F-M*L+v*C+b*w-T*I+_*E;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/P;return t[0]=(a*F-l*L+c*C)*O,t[1]=(s*L-n*F-r*C)*O,t[2]=(y*_-p*T+m*b)*O,t[3]=(f*T-d*_-u*b)*O,t[4]=(l*w-o*F-c*I)*O,t[5]=(e*F-s*w+r*I)*O,t[6]=(p*v-g*_-m*M)*O,t[7]=(h*_-f*v+u*M)*O,t[8]=(o*L-a*w+c*E)*O,t[9]=(n*w-e*L-r*E)*O,t[10]=(g*T-y*v+m*x)*O,t[11]=(d*v-h*T-u*x)*O,t[12]=(a*I-o*C-l*E)*O,t[13]=(e*C-n*I+s*E)*O,t[14]=(y*M-g*b-p*x)*O,t[15]=(h*b-d*M+f*x)*O,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,f=r*c,u=r*h,g=r*d,y=o*h,p=o*d,m=a*d,x=l*c,M=l*h,v=l*d,b=n.x,T=n.y,_=n.z;return s[0]=(1-(y+m))*b,s[1]=(u+v)*b,s[2]=(g-M)*b,s[3]=0,s[4]=(u-v)*T,s[5]=(1-(f+m))*T,s[6]=(p+x)*T,s[7]=0,s[8]=(g+M)*_,s[9]=(p-x)*_,s[10]=(1-(f+y))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Us.set(s[0],s[1],s[2]).length(),a=Us.set(s[4],s[5],s[6]).length(),l=Us.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ii.copy(this);let c=1/o,h=1/a,d=1/l;return ii.elements[0]*=c,ii.elements[1]*=c,ii.elements[2]*=c,ii.elements[4]*=h,ii.elements[5]*=h,ii.elements[6]*=h,ii.elements[8]*=d,ii.elements[9]*=d,ii.elements[10]*=d,e.setFromRotationMatrix(ii),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Xn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s),g,y;if(l)g=r/(o-r),y=o*r/(o-r);else if(a===Xn)g=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Qs)g=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Xn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),f=-(e+t)/(e-t),u=-(n+s)/(n-s),g,y;if(l)g=1/(o-r),y=o/(o-r);else if(a===Xn)g=-2/(o-r),y=-(o+r)/(o-r);else if(a===Qs)g=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Us=new U,ii=new Me,Rp=new U(0,0,0),Cp=new U(1,1,1),Xi=new U,Bo=new U,Fn=new U,ru=new Me,ou=new In,Yn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-me(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(me(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-me(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(me(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ru.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ru,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ou.setFromEuler(this),this.setFromQuaternion(ou,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yn.DEFAULT_ORDER="XYZ";var Fr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Pp=0,au=new U,Fs=new In,Ci=new Me,zo=new U,Mr=new U,Ip=new U,Lp=new In,lu=new U(1,0,0),cu=new U(0,1,0),hu=new U(0,0,1),uu={type:"added"},Np={type:"removed"},Os={type:"childadded",child:null},sc={type:"childremoved",child:null},vn=class i extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=As(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new Yn,n=new In,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Me},normalMatrix:{value:new se}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Fs.setFromAxisAngle(t,e),this.quaternion.multiply(Fs),this}rotateOnWorldAxis(t,e){return Fs.setFromAxisAngle(t,e),this.quaternion.premultiply(Fs),this}rotateX(t){return this.rotateOnAxis(lu,t)}rotateY(t){return this.rotateOnAxis(cu,t)}rotateZ(t){return this.rotateOnAxis(hu,t)}translateOnAxis(t,e){return au.copy(t).applyQuaternion(this.quaternion),this.position.add(au.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(lu,t)}translateY(t){return this.translateOnAxis(cu,t)}translateZ(t){return this.translateOnAxis(hu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?zo.copy(t):zo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(Mr,zo,this.up):Ci.lookAt(zo,Mr,this.up),this.quaternion.setFromRotationMatrix(Ci),s&&(Ci.extractRotation(s.matrixWorld),Fs.setFromRotationMatrix(Ci),this.quaternion.premultiply(Fs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ee("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(uu),Os.child=t,this.dispatchEvent(Os),Os.child=null):ee("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Np),sc.child=t,this.dispatchEvent(sc),sc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(uu),Os.child=t,this.dispatchEvent(Os),Os.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,t,Ip),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,Lp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),f=o(t.skeletons),u=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};vn.DEFAULT_UP=new U(0,1,0);vn.DEFAULT_MATRIX_AUTO_UPDATE=!0;vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $t=class extends vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Dp={type:"move"},ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let p=e.getJointPose(y,n),m=this._getHandJoint(c,y);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,g=.005;c.inputState.pinching&&f>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Dp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new $t;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},vd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},Ho={h:0,s:0,l:0};function rc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=_e.workingColorSpace){return this.r=t,this.g=e,this.b=n,_e.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=_e.workingColorSpace){if(t=oh(t,1),e=me(e,0,1),n=me(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=rc(o,r,t+1/3),this.g=rc(o,r,t),this.b=rc(o,r,t-1/3)}return _e.colorSpaceToWorking(this,s),this}setStyle(t,e=Ze){function n(r){r!==void 0&&parseFloat(r)<1&&jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ze){let n=vd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ui(t.r),this.g=Ui(t.g),this.b=Ui(t.b),this}copyLinearToSRGB(t){return this.r=Zs(t.r),this.g=Zs(t.g),this.b=Zs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ze){return _e.workingToColorSpace(xn.copy(this),t),Math.round(me(xn.r*255,0,255))*65536+Math.round(me(xn.g*255,0,255))*256+Math.round(me(xn.b*255,0,255))}getHexString(t=Ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_e.workingColorSpace){_e.workingToColorSpace(xn.copy(this),e);let n=xn.r,s=xn.g,r=xn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=_e.workingColorSpace){return _e.workingToColorSpace(xn.copy(this),e),t.r=xn.r,t.g=xn.g,t.b=xn.b,t}getStyle(t=Ze){_e.workingToColorSpace(xn.copy(this),t);let e=xn.r,n=xn.g,s=xn.b;return t!==Ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Yi),this.setHSL(Yi.h+t,Yi.s+e,Yi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Yi),t.getHSL(Ho);let n=Cr(Yi.h,Ho.h,e),s=Cr(Yi.s,Ho.s,e),r=Cr(Yi.l,Ho.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new zt;zt.NAMES=vd;var Or=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new zt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Oi=class extends vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},si=new U,Pi=new U,oc=new U,Ii=new U,Bs=new U,zs=new U,du=new U,ac=new U,lc=new U,cc=new U,hc=new Ie,uc=new Ie,dc=new Ie,Ki=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),si.subVectors(t,e),s.cross(si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){si.subVectors(s,e),Pi.subVectors(n,e),oc.subVectors(t,e);let o=si.dot(si),a=si.dot(Pi),l=si.dot(oc),c=Pi.dot(Pi),h=Pi.dot(oc),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,u=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-u-g,g,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ii.x),l.addScaledVector(o,Ii.y),l.addScaledVector(a,Ii.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return hc.setScalar(0),uc.setScalar(0),dc.setScalar(0),hc.fromBufferAttribute(t,e),uc.fromBufferAttribute(t,n),dc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(hc,r.x),o.addScaledVector(uc,r.y),o.addScaledVector(dc,r.z),o}static isFrontFacing(t,e,n,s){return si.subVectors(n,e),Pi.subVectors(t,e),si.cross(Pi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return si.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),si.cross(Pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Bs.subVectors(s,n),zs.subVectors(r,n),ac.subVectors(t,n);let l=Bs.dot(ac),c=zs.dot(ac);if(l<=0&&c<=0)return e.copy(n);lc.subVectors(t,s);let h=Bs.dot(lc),d=zs.dot(lc);if(h>=0&&d<=h)return e.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Bs,o);cc.subVectors(t,r);let u=Bs.dot(cc),g=zs.dot(cc);if(g>=0&&u<=g)return e.copy(r);let y=u*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(zs,a);let p=h*g-u*d;if(p<=0&&d-h>=0&&u-g>=0)return du.subVectors(r,s),a=(d-h)/(d-h+(u-g)),e.copy(s).addScaledVector(du,a);let m=1/(p+y+f);return o=y*m,a=f*m,e.copy(n).addScaledVector(Bs,o).addScaledVector(zs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Mi=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ri.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ri.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ri.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ri):ri.fromBufferAttribute(r,o),ri.applyMatrix4(t.matrixWorld),this.expandByPoint(ri);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ko.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ko.copy(n.boundingBox)),ko.applyMatrix4(t.matrixWorld),this.union(ko)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ri),ri.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Sr),Go.subVectors(this.max,Sr),Hs.subVectors(t.a,Sr),ks.subVectors(t.b,Sr),Gs.subVectors(t.c,Sr),$i.subVectors(ks,Hs),Zi.subVectors(Gs,ks),ds.subVectors(Hs,Gs);let e=[0,-$i.z,$i.y,0,-Zi.z,Zi.y,0,-ds.z,ds.y,$i.z,0,-$i.x,Zi.z,0,-Zi.x,ds.z,0,-ds.x,-$i.y,$i.x,0,-Zi.y,Zi.x,0,-ds.y,ds.x,0];return!fc(e,Hs,ks,Gs,Go)||(e=[1,0,0,0,1,0,0,0,1],!fc(e,Hs,ks,Gs,Go))?!1:(Vo.crossVectors($i,Zi),e=[Vo.x,Vo.y,Vo.z],fc(e,Hs,ks,Gs,Go))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ri).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ri).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Li=[new U,new U,new U,new U,new U,new U,new U,new U],ri=new U,ko=new Mi,Hs=new U,ks=new U,Gs=new U,$i=new U,Zi=new U,ds=new U,Sr=new U,Go=new U,Vo=new U,fs=new U;function fc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){fs.fromArray(i,r);let a=s.x*Math.abs(fs.x)+s.y*Math.abs(fs.y)+s.z*Math.abs(fs.z),l=t.dot(fs),c=e.dot(fs),h=n.dot(fs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var $e=new U,Wo=new xt,Up=0,zn=class extends yi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Up++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=dd,this.updateRanges=[],this.gpuType=Zn,this.version=0,this._normalizationScale=t!==void 0?lh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Wo.fromBufferAttribute(this,e),Wo.applyMatrix3(t),this.setXY(e,Wo.x,Wo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):xd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):_d(t,this.array)}};var Br=class extends zn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var zr=class extends zn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ie=class extends zn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Fp=new Mi,br=new U,pc=new U,Qi=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Fp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;br.subVectors(t,this.center);let e=br.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(br,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(pc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(br.copy(t.center).add(pc)),this.expandByPoint(br.copy(t.center).sub(pc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Op=0,qn=new Me,mc=new vn,Vs=new U,On=new Mi,Er=new Mi,on=new U,Ge=class i extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=As(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(lp(t)?zr:Br)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return qn.makeRotationFromQuaternion(t),this.applyMatrix4(qn),this}rotateX(t){return qn.makeRotationX(t),this.applyMatrix4(qn),this}rotateY(t){return qn.makeRotationY(t),this.applyMatrix4(qn),this}rotateZ(t){return qn.makeRotationZ(t),this.applyMatrix4(qn),this}translate(t,e,n){return qn.makeTranslation(t,e,n),this.applyMatrix4(qn),this}scale(t,e,n){return qn.makeScale(t,e,n),this.applyMatrix4(qn),this}lookAt(t){return mc.lookAt(t),mc.updateMatrix(),this.applyMatrix4(mc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vs).negate(),this.translate(Vs.x,Vs.y,Vs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ie(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];On.setFromBufferAttribute(r),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,On.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ee('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(On.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Er.setFromBufferAttribute(a),this.morphTargetsRelative?(on.addVectors(On.min,Er.min),On.expandByPoint(on),on.addVectors(On.max,Er.max),On.expandByPoint(on)):(On.expandByPoint(Er.min),On.expandByPoint(Er.max))}On.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)on.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(on));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)on.fromBufferAttribute(a,c),l&&(Vs.fromBufferAttribute(t,c),on.add(Vs)),s=Math.max(s,n.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ee('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ee("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new zn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new U,l[I]=new U;let h=new U,d=new U,f=new U,u=new xt,g=new xt,y=new xt,p=new U,m=new U;function x(I,w,C){c[I]=c[w]=c[C]=1,h.fromBufferAttribute(n,I),d.fromBufferAttribute(n,w),f.fromBufferAttribute(n,C),u.fromBufferAttribute(r,I),g.fromBufferAttribute(r,w),y.fromBufferAttribute(r,C),d.sub(h),f.sub(h),g.sub(u),y.sub(u);let L=1/(g.x*y.y-y.x*g.y);isFinite(L)&&(p.copy(d).multiplyScalar(y.y).addScaledVector(f,-g.y).multiplyScalar(L),m.copy(f).multiplyScalar(g.x).addScaledVector(d,-y.x).multiplyScalar(L),a[I].add(p),a[w].add(p),a[C].add(p),l[I].add(m),l[w].add(m),l[C].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let I=0,w=M.length;I<w;++I){let C=M[I],L=C.start,F=C.count;for(let P=L,O=L+F;P<O;P+=3)x(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let v=new U,b=new U,T=new U,_=new U;function E(I){T.fromBufferAttribute(s,I),_.copy(T);let w=a[I];v.copy(w),v.sub(T.multiplyScalar(T.dot(w))).normalize(),b.crossVectors(_,w);let L=b.dot(l[I])<0?-1:1;o.setXYZW(I,v.x,v.y,v.z,L)}for(let I=0,w=n.count;I<w;++I)c[I]&&E(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new zn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,h=new U,d=new U;if(t)for(let f=0,u=t.count;f<u;f+=3){let g=t.getX(f+0),y=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,p),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)on.fromBufferAttribute(t,e),on.normalize(),t.setXYZ(e,on.x,on.y,on.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,f=new c.constructor(l.length*h),u=0,g=0;for(let y=0,p=l.length;y<p;y++){a.isInterleavedBufferAttribute?u=l[y]*a.data.stride+a.offset:u=l[y]*h;for(let m=0;m<h;m++)f[g++]=c[u++]}return new zn(f,h,d)}if(this.index===null)return jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let f=c[h],u=t(f,n);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var gc=new U,Bp=new U,zp=new se,oi=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=gc.subVectors(n,e).cross(Bp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(gc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||zp.getNormalMatrix(t),s=this.coplanarPoint(gc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Hp=0,Si=class extends yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=As(),this.name="",this.type="Material",this.blending=hr,this.side=Vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zc,this.blendDst=Hc,this.blendEquation=Es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=Ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=od,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=la,this.stencilZFail=la,this.stencilZPass=la,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new oi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new xt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ni=new U,xc=new U,qo=new U,Xo=new U,Ma=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ni)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ni.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ni.copy(this.origin).addScaledVector(this.direction,e),Ni.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){xc.copy(t).add(e).multiplyScalar(.5),qo.copy(e).sub(t).normalize(),Xo.copy(this.origin).sub(xc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(qo),a=Xo.dot(this.direction),l=-Xo.dot(qo),c=Xo.lengthSq(),h=Math.abs(1-o*o),d,f,u,g;if(h>0)if(d=o*l-a,f=o*a-l,g=r*h,d>=0)if(f>=-g)if(f<=g){let y=1/h;d*=y,f*=y,u=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(xc).addScaledVector(qo,f),u}intersectSphere(t,e){if(t.radius<0)return null;Ni.subVectors(t.center,this.origin);let n=Ni.dot(this.direction),s=Ni.dot(Ni)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ni)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=t.x-o.x,f=t.y-o.y,u=t.z-o.z,g=e.x-o.x,y=e.y-o.y,p=e.z-o.z,m=n.x-o.x,x=n.y-o.y,M=n.z-o.z,v=Math.abs(l),b=Math.abs(c),T=Math.abs(h),_,E,I,w,C,L,F,P,O,G,D,j;if(v>=b&&v>=T?(I=l,L=d,O=g,j=m,l>=0?(_=c,E=h,w=f,C=u,F=y,P=p,G=x,D=M):(_=h,E=c,w=u,C=f,F=p,P=y,G=M,D=x)):b>=T?(I=c,L=f,O=y,j=x,c>=0?(_=h,E=l,w=u,C=d,F=p,P=g,G=M,D=m):(_=l,E=h,w=d,C=u,F=g,P=p,G=m,D=M)):(I=h,L=u,O=p,j=M,h>=0?(_=l,E=c,w=d,C=f,F=g,P=y,G=m,D=x):(_=c,E=l,w=f,C=d,F=y,P=g,G=x,D=m)),I===0)return null;let W=_/I,q=E/I,X=1/I,pt=w-W*L,At=C-q*L,z=F-W*O,rt=P-q*O,J=G-W*j,lt=D-q*j,K=J*rt-lt*z,ft=pt*lt-At*J,Jt=z*At-rt*pt;if(s){if(K<0||ft<0||Jt<0)return null}else if((K<0||ft<0||Jt<0)&&(K>0||ft>0||Jt>0))return null;let Ct=K+ft+Jt;if(Ct===0)return null;let Bt=X*(K*L+ft*O+Jt*j);return(Ct>0?Bt<0:Bt>0)?null:this.at(Bt/Ct,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ue=class extends Si{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=qa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},fu=new Me,ps=new Ma,Yo=new Qi,pu=new U,$o=new U,Zo=new U,Jo=new U,_c=new U,Ko=new U,mu=new U,Qo=new U,oe=class extends vn{constructor(t=new Ge,e=new Ue){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ko.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(_c.fromBufferAttribute(d,t),o?Ko.addScaledVector(_c,h):Ko.addScaledVector(_c.sub(e),h))}e.add(Ko)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Yo.copy(n.boundingSphere),Yo.applyMatrix4(r),ps.copy(t.ray).recast(t.near),!(Yo.containsPoint(ps.origin)===!1&&(ps.intersectSphere(Yo,pu)===null||ps.origin.distanceToSquared(pu)>(t.far-t.near)**2))&&(fu.copy(r).invert(),ps.copy(t.ray).applyMatrix4(fu),!(n.boundingBox!==null&&ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ps)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let p=f[g],m=o[p.materialIndex],x=Math.max(p.start,u.start),M=Math.min(a.count,Math.min(p.start+p.count,u.start+u.count));for(let v=x,b=M;v<b;v+=3){let T=a.getX(v),_=a.getX(v+1),E=a.getX(v+2);s=jo(this,m,t,n,c,h,d,T,_,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),y=Math.min(a.count,u.start+u.count);for(let p=g,m=y;p<m;p+=3){let x=a.getX(p),M=a.getX(p+1),v=a.getX(p+2);s=jo(this,o,t,n,c,h,d,x,M,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let p=f[g],m=o[p.materialIndex],x=Math.max(p.start,u.start),M=Math.min(l.count,Math.min(p.start+p.count,u.start+u.count));for(let v=x,b=M;v<b;v+=3){let T=v,_=v+1,E=v+2;s=jo(this,m,t,n,c,h,d,T,_,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),y=Math.min(l.count,u.start+u.count);for(let p=g,m=y;p<m;p+=3){let x=p,M=p+1,v=p+2;s=jo(this,o,t,n,c,h,d,x,M,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function kp(i,t,e,n,s,r,o,a){let l;if(t.side===We?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Vn,a),l===null)return null;Qo.copy(a),Qo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Qo);return c<e.near||c>e.far?null:{distance:c,point:Qo.clone(),object:i}}function jo(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,$o),i.getVertexPosition(l,Zo),i.getVertexPosition(c,Jo);let h=kp(i,t,e,n,$o,Zo,Jo,mu);if(h){let d=new U;Ki.getBarycoord(mu,$o,Zo,Jo,d),s&&(h.uv=Ki.getInterpolatedAttribute(s,a,l,c,d,new xt)),r&&(h.uv1=Ki.getInterpolatedAttribute(r,a,l,c,d,new xt)),o&&(h.normal=Ki.getInterpolatedAttribute(o,a,l,c,d,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new U,materialIndex:0};Ki.getNormal($o,Zo,Jo,f.normal),h.face=f,h.barycoord=d}return h}var Hr=class extends _n{constructor(t=null,e=1,n=1,s,r,o,a,l,c=an,h=an,d,f){super(null,o,a,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var sr=class extends zn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ws=new Me,gu=new Me,ta=[],xu=new Mi,Gp=new Me,wr=new oe,Tr=new Qi,xs=class extends oe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new sr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Gp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Mi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ws),xu.copy(t.boundingBox).applyMatrix4(Ws),this.boundingBox.union(xu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ws),Tr.copy(t.boundingSphere).applyMatrix4(Ws),this.boundingSphere.union(Tr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(wr.geometry=this.geometry,wr.material=this.material,wr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tr.copy(this.boundingSphere),Tr.applyMatrix4(n),t.ray.intersectsSphere(Tr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ws),gu.multiplyMatrices(n,Ws),wr.matrixWorld=gu,wr.raycast(t,ta);for(let o=0,a=ta.length;o<a;o++){let l=ta[o];l.instanceId=r,l.object=this,e.push(l)}ta.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new sr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Hr(new Float32Array(s*this.count),s,this.count,Qa,Zn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ms=new Qi,Vp=new xt(.5,.5),ea=new U,ji=class{constructor(t=new oi,e=new oi,n=new oi,s=new oi,r=new oi,o=new oi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Xn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],u=r[7],g=r[8],y=r[9],p=r[10],m=r[11],x=r[12],M=r[13],v=r[14],b=r[15];if(s[0].setComponents(c-o,u-h,m-g,b-x).normalize(),s[1].setComponents(c+o,u+h,m+g,b+x).normalize(),s[2].setComponents(c+a,u+d,m+y,b+M).normalize(),s[3].setComponents(c-a,u-d,m-y,b-M).normalize(),n)s[4].setComponents(l,f,p,v).normalize(),s[5].setComponents(c-l,u-f,m-p,b-v).normalize();else if(s[4].setComponents(c-l,u-f,m-p,b-v).normalize(),e===Xn)s[5].setComponents(c+l,u+f,m+p,b+v).normalize();else if(e===Qs)s[5].setComponents(l,f,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(t){ms.center.set(0,0,0);let e=Vp.distanceTo(t.center);return ms.radius=.7071067811865476+e,ms.applyMatrix4(t.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ea.x=s.normal.x>0?t.max.x:t.min.x,ea.y=s.normal.y>0?t.max.y:t.min.y,ea.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ea)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_u=new Me,Sa=class i{constructor(){this.coordinateSystem=Xn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];_u.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ji),n[s].setFromProjectionMatrix(_u,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ji),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var kr=class extends _n{constructor(t=[],e=ws,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},_s=class extends _n{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Bi=class extends _n{constructor(t,e,n=ui,s,r,o,a=an,l=an,c,h=Fi,d=1){if(h!==Fi&&h!==ki)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new nr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Gr=class extends Bi{constructor(t,e=ui,n=ws,s,r,o=an,a=an,l,c=Fi){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Vr=class extends _n{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},qe=class i extends Ge{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],f=0,u=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ie(c,3)),this.setAttribute("normal",new ie(h,3)),this.setAttribute("uv",new ie(d,2));function g(y,p,m,x,M,v,b,T,_,E,I){let w=v/_,C=b/E,L=v/2,F=b/2,P=T/2,O=_+1,G=E+1,D=0,j=0,W=new U;for(let q=0;q<G;q++){let X=q*C-F;for(let pt=0;pt<O;pt++){let At=pt*w-L;W[y]=At*x,W[p]=X*M,W[m]=P,c.push(W.x,W.y,W.z),W[y]=0,W[p]=0,W[m]=T>0?1:-1,h.push(W.x,W.y,W.z),d.push(pt/_),d.push(1-q/E),D+=1}}for(let q=0;q<E;q++)for(let X=0;X<_;X++){let pt=f+X+O*q,At=f+X+O*(q+1),z=f+(X+1)+O*(q+1),rt=f+(X+1)+O*q;l.push(pt,At,rt),l.push(At,z,rt),j+=6}a.addGroup(u,j,I),u+=j,f+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},rr=class i extends Ge{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,d=Math.PI/2*t,f=e,u=2*d+f,g=n*2+r,y=s+1,p=new U,m=new U;for(let x=0;x<=g;x++){let M=0,v=0,b=0,T=0;if(x<=n){let I=x/n,w=I*Math.PI/2;v=-h-t*Math.cos(w),b=t*Math.sin(w),T=-t*Math.cos(w),M=I*d}else if(x<=n+r){let I=(x-n)/r;v=-h+I*e,b=t,T=0,M=d+I*f}else{let I=(x-n-r)/n,w=I*Math.PI/2;v=h+t*Math.sin(w),b=t*Math.cos(w),T=t*Math.sin(w),M=d+f+I*d}let _=Math.max(0,Math.min(1,M/u)),E=0;x===0?E=.5/s:x===g&&(E=-.5/s);for(let I=0;I<=s;I++){let w=I/s,C=w*Math.PI*2,L=Math.sin(C),F=Math.cos(C);m.x=-b*F,m.y=v,m.z=b*L,a.push(m.x,m.y,m.z),p.set(-b*F,T,b*L),p.normalize(),l.push(p.x,p.y,p.z),c.push(w+E,_)}if(x>0){let I=(x-1)*y;for(let w=0;w<s;w++){let C=I+w,L=I+w+1,F=x*y+w,P=x*y+w+1;o.push(C,L,F),o.push(L,P,F)}}}this.setIndex(o),this.setAttribute("position",new ie(a,3)),this.setAttribute("normal",new ie(l,3)),this.setAttribute("uv",new ie(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},ai=class i extends Ge{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new U,h=new xt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){let u=n+d/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ie(o,3)),this.setAttribute("normal",new ie(a,3)),this.setAttribute("uv",new ie(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},dn=class i extends Ge{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],u=[],g=0,y=[],p=n/2,m=0;x(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ie(d,3)),this.setAttribute("normal",new ie(f,3)),this.setAttribute("uv",new ie(u,2));function x(){let v=new U,b=new U,T=0,_=(e-t)/n;for(let E=0;E<=r;E++){let I=[],w=E/r,C=w*(e-t)+t;for(let L=0;L<=s;L++){let F=L/s,P=F*l+a,O=Math.sin(P),G=Math.cos(P);b.x=C*O,b.y=-w*n+p,b.z=C*G,d.push(b.x,b.y,b.z),v.set(O,_,G).normalize(),f.push(v.x,v.y,v.z),u.push(F,1-w),I.push(g++)}y.push(I)}for(let E=0;E<s;E++)for(let I=0;I<r;I++){let w=y[I][E],C=y[I+1][E],L=y[I+1][E+1],F=y[I][E+1];(t>0||I!==0)&&(h.push(w,C,F),T+=3),(e>0||I!==r-1)&&(h.push(C,L,F),T+=3)}c.addGroup(m,T,0),m+=T}function M(v){let b=g,T=new xt,_=new U,E=0,I=v===!0?t:e,w=v===!0?1:-1;for(let L=1;L<=s;L++)d.push(0,p*w,0),f.push(0,w,0),u.push(.5,.5),g++;let C=g;for(let L=0;L<=s;L++){let P=L/s*l+a,O=Math.cos(P),G=Math.sin(P);_.x=I*G,_.y=p*w,_.z=I*O,d.push(_.x,_.y,_.z),f.push(0,w,0),T.x=O*.5+.5,T.y=G*.5*w+.5,u.push(T.x,T.y),g++}for(let L=0;L<s;L++){let F=b+L,P=C+L;v===!0?h.push(P,P+1,F):h.push(P+1,P,F),E+=3}c.addGroup(m,E,v===!0?1:2),m+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Wr=class i extends dn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ba=class i extends Ge{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new ie(r,3)),this.setAttribute("normal",new ie(r.slice(),3)),this.setAttribute("uv",new ie(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let M=new U,v=new U,b=new U;for(let T=0;T<e.length;T+=3)u(e[T+0],M),u(e[T+1],v),u(e[T+2],b),l(M,v,b,x)}function l(x,M,v,b){let T=b+1,_=[];for(let E=0;E<=T;E++){_[E]=[];let I=x.clone().lerp(v,E/T),w=M.clone().lerp(v,E/T),C=T-E;for(let L=0;L<=C;L++)L===0&&E===T?_[E][L]=I:_[E][L]=I.clone().lerp(w,L/C)}for(let E=0;E<T;E++)for(let I=0;I<2*(T-E)-1;I++){let w=Math.floor(I/2);I%2===0?(f(_[E][w+1]),f(_[E+1][w]),f(_[E][w])):(f(_[E][w+1]),f(_[E+1][w+1]),f(_[E+1][w]))}}function c(x){let M=new U;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(x),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){let x=new U;for(let M=0;M<r.length;M+=3){x.x=r[M+0],x.y=r[M+1],x.z=r[M+2];let v=p(x)/2/Math.PI+.5,b=m(x)/Math.PI+.5;o.push(v,1-b)}g(),d()}function d(){for(let x=0;x<o.length;x+=6){let M=o[x+0],v=o[x+2],b=o[x+4],T=Math.max(M,v,b),_=Math.min(M,v,b);T>.9&&_<.1&&(M<.2&&(o[x+0]+=1),v<.2&&(o[x+2]+=1),b<.2&&(o[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function u(x,M){let v=x*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function g(){let x=new U,M=new U,v=new U,b=new U,T=new xt,_=new xt,E=new xt;for(let I=0,w=0;I<r.length;I+=9,w+=6){x.set(r[I+0],r[I+1],r[I+2]),M.set(r[I+3],r[I+4],r[I+5]),v.set(r[I+6],r[I+7],r[I+8]),T.set(o[w+0],o[w+1]),_.set(o[w+2],o[w+3]),E.set(o[w+4],o[w+5]),b.copy(x).add(M).add(v).divideScalar(3);let C=p(b);y(T,w+0,x,C),y(_,w+2,M,C),y(E,w+4,v,C)}}function y(x,M,v,b){b<0&&x.x===1&&(o[M]=x.x-1),v.x===0&&v.z===0&&(o[M]=b/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,u=(o-h)/f;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new xt:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new U,s=[],r=[],o=[],a=new U,l=new Me;for(let u=0;u<=t;u++){let g=u/t;s[u]=this.getTangentAt(g,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(me(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,g))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(me(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],u*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},or=class extends kn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new xt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*d+this.aX,c=f*d+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ea=class extends or{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ch(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+d)+(l-a)/d;f*=h,u*=h,s(o,a,f,u)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var vu=new U,yu=new U,vc=new ch,yc=new ch,Mc=new ch,li=class extends kn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(yu.subVectors(s[0],s[1]).add(s[0]),c=yu);let d=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(vu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=vu),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),u),y=Math.pow(d.distanceToSquared(f),u),p=Math.pow(f.distanceToSquared(h),u);y<1e-4&&(y=1),g<1e-4&&(g=y),p<1e-4&&(p=y),vc.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,g,y,p),yc.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,g,y,p),Mc.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,g,y,p)}else this.curveType==="catmullrom"&&(vc.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),yc.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),Mc.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(vc.calc(l),yc.calc(l),Mc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Mu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Wp(i,t){let e=1-i;return e*e*t}function qp(i,t){return 2*(1-i)*i*t}function Xp(i,t){return i*i*t}function Pr(i,t,e,n){return Wp(i,t)+qp(i,e)+Xp(i,n)}function Yp(i,t){let e=1-i;return e*e*e*t}function $p(i,t){let e=1-i;return 3*e*e*i*t}function Zp(i,t){return 3*(1-i)*i*i*t}function Jp(i,t){return i*i*i*t}function Ir(i,t,e,n,s){return Yp(i,t)+$p(i,e)+Zp(i,n)+Jp(i,s)}var qr=class extends kn{constructor(t=new xt,e=new xt,n=new xt,s=new xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new xt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ir(t,s.x,r.x,o.x,a.x),Ir(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},wa=class extends kn{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ir(t,s.x,r.x,o.x,a.x),Ir(t,s.y,r.y,o.y,a.y),Ir(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xr=class extends kn{constructor(t=new xt,e=new xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new xt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ta=class extends kn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yr=class extends kn{constructor(t=new xt,e=new xt,n=new xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new xt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Pr(t,s.x,r.x,o.x),Pr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vs=class extends kn{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Pr(t,s.x,r.x,o.x),Pr(t,s.y,r.y,o.y),Pr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$r=class extends kn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new xt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Mu(a,l.x,c.x,h.x,d.x),Mu(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new xt().fromArray(s))}return this}},Aa=Object.freeze({__proto__:null,ArcCurve:Ea,CatmullRomCurve3:li,CubicBezierCurve:qr,CubicBezierCurve3:wa,EllipseCurve:or,LineCurve:Xr,LineCurve3:Ta,QuadraticBezierCurve:Yr,QuadraticBezierCurve3:vs,SplineCurve:$r}),Ra=class extends kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Aa[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Aa[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ci=class extends Ra{constructor(t){super(),this.type="Path",this.currentPoint=new xt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Xr(this.currentPoint.clone(),new xt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Yr(this.currentPoint.clone(),new xt(t,e),new xt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new qr(this.currentPoint.clone(),new xt(t,e),new xt(n,s),new xt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new $r(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new or(t,e,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Je=class extends ci{constructor(t){super(t),this.uuid=As(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ci().fromJSON(s))}return this}};function Kp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=yd(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=nm(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,d=l;for(let f=e;f<s;f+=e){let u=i[f],g=i[f+1];u<a&&(a=u),g<l&&(l=g),u>h&&(h=u),g>d&&(d=g)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return Zr(r,o,e,a,l,c,0),o}function yd(i,t,e,n,s){let r;if(s===fm(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Su(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Su(o/n|0,i[o],i[o+1],r);return r&&ar(r,r.next)&&(Kr(r),r=r.next),r}function ys(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ar(e,e.next)||ke(e.prev,e,e.next)===0)){if(Kr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Zr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&am(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?jp(i,n,s,r):Qp(i)){t.push(l.i,i.i,c.i),Kr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=tm(ys(i),t),Zr(i,t,e,n,s,r,2)):o===2&&em(i,t,e,n,s,r):Zr(ys(i),t,e,n,s,r,1);break}}}function Qp(i){let t=i.prev,e=i,n=i.next;if(ke(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),d=Math.min(a,l,c),f=Math.max(s,r,o),u=Math.max(a,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=d&&g.y<=u&&Ar(s,a,r,l,o,c,g.x,g.y)&&ke(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function jp(i,t,e,n){let s=i.prev,r=i,o=i.next;if(ke(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,f=o.y,u=Math.min(a,l,c),g=Math.min(h,d,f),y=Math.max(a,l,c),p=Math.max(h,d,f),m=Ac(u,g,t,e,n),x=Ac(y,p,t,e,n),M=i.prevZ,v=i.nextZ;for(;M&&M.z>=m&&v&&v.z<=x;){if(M.x>=u&&M.x<=y&&M.y>=g&&M.y<=p&&M!==s&&M!==o&&Ar(a,h,l,d,c,f,M.x,M.y)&&ke(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=u&&v.x<=y&&v.y>=g&&v.y<=p&&v!==s&&v!==o&&Ar(a,h,l,d,c,f,v.x,v.y)&&ke(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=m;){if(M.x>=u&&M.x<=y&&M.y>=g&&M.y<=p&&M!==s&&M!==o&&Ar(a,h,l,d,c,f,M.x,M.y)&&ke(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=x;){if(v.x>=u&&v.x<=y&&v.y>=g&&v.y<=p&&v!==s&&v!==o&&Ar(a,h,l,d,c,f,v.x,v.y)&&ke(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function tm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!ar(n,s)&&Sd(n,e,e.next,s)&&Jr(n,s)&&Jr(s,n)&&(t.push(n.i,e.i,s.i),Kr(e),Kr(e.next),e=i=s),e=e.next}while(e!==i);return ys(e)}function em(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&hm(o,a)){let l=bd(o,a);o=ys(o,o.next),l=ys(l,l.next),Zr(o,t,e,n,s,r,0),Zr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function nm(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=yd(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(cm(c))}s.sort(im);for(let r=0;r<s.length;r++)e=sm(s[r],e);return e}function im(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function sm(i,t){let e=rm(i,t);if(!e)return t;let n=bd(e,i);return ys(n,n.next),ys(e,e.next)}function rm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(ar(i,e))return e;do{if(ar(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Md(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);Jr(e,i)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&om(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function om(i,t){return ke(i.prev,i,t.prev)<0&&ke(t.next,i,i.next)<0}function am(i,t,e,n){let s=i;do s.z===0&&(s.z=Ac(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,lm(s)}function lm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Ac(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function cm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Md(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Ar(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Md(i,t,e,n,s,r,o,a)}function hm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!um(i,t)&&(Jr(i,t)&&Jr(t,i)&&dm(i,t)&&(ke(i.prev,i,t.prev)||ke(i,t.prev,t))||ar(i,t)&&ke(i.prev,i,i.next)>0&&ke(t.prev,t,t.next)>0)}function ke(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ar(i,t){return i.x===t.x&&i.y===t.y}function Sd(i,t,e,n){let s=ia(ke(i,t,e)),r=ia(ke(i,t,n)),o=ia(ke(e,n,i)),a=ia(ke(e,n,t));return!!(s!==r&&o!==a||s===0&&na(i,e,t)||r===0&&na(i,n,t)||o===0&&na(e,i,n)||a===0&&na(e,t,n))}function na(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ia(i){return i>0?1:i<0?-1:0}function um(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Sd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Jr(i,t){return ke(i.prev,i,i.next)<0?ke(i,t,i.next)>=0&&ke(i,i.prev,t)>=0:ke(i,t,i.prev)<0||ke(i,i.next,t)<0}function dm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function bd(i,t){let e=Rc(i.i,i.x,i.y),n=Rc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Su(i,t,e,n){let s=Rc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Kr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Rc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function fm(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Cc=class{static triangulate(t,e,n=2){return Kp(t,e,n)}},Bn=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];bu(t),Eu(n,t);let o=t.length;e.forEach(bu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Eu(n,e[l]);let a=Cc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function bu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Eu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ln=class i extends Ge{constructor(t=new Je([new xt(.5,.5),new xt(-.5,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ie(s,3)),this.setAttribute("uv",new ie(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:u-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:pm,M,v=!1,b,T,_,E;if(m){M=m.getSpacedPoints(h),v=!0,f=!1;let V=m.isCatmullRomCurve3?m.closed:!1;b=m.computeFrenetFrames(h,V),T=new U,_=new U,E=new U}f||(p=0,u=0,g=0,y=0);let I=a.extractPoints(c),w=I.shape,C=I.holes;if(!Bn.isClockWise(w)){w=w.reverse();for(let V=0,Q=C.length;V<Q;V++){let ut=C[V];Bn.isClockWise(ut)&&(C[V]=ut.reverse())}}function F(V){let ut=10000000000000001e-36,vt=V[0];for(let dt=1;dt<=V.length;dt++){let Nt=dt%V.length,It=V[Nt],Zt=It.x-vt.x,te=It.y-vt.y,ce=Zt*Zt+te*te,B=Math.max(Math.abs(It.x),Math.abs(It.y),Math.abs(vt.x),Math.abs(vt.y)),Te=ut*B*B;if(ce<=Te){V.splice(Nt,1),dt--;continue}vt=It}}F(w),C.forEach(F);let P=C.length,O=w;for(let V=0;V<P;V++){let Q=C[V];w=w.concat(Q)}function G(V,Q,ut){return Q||ee("ExtrudeGeometry: vec does not exist"),V.clone().addScaledVector(Q,ut)}let D=w.length;function j(V,Q,ut){let vt,dt,Nt,It=V.x-Q.x,Zt=V.y-Q.y,te=ut.x-V.x,ce=ut.y-V.y,B=It*It+Zt*Zt,Te=It*ce-Zt*te;if(Math.abs(Te)>Number.EPSILON){let Dt=Math.sqrt(B),qt=Math.sqrt(te*te+ce*ce),yt=Q.x-Zt/Dt,ct=Q.y+It/Dt,ht=ut.x-ce/qt,mt=ut.y+te/qt,A=((ht-yt)*ce-(mt-ct)*te)/(It*ce-Zt*te);vt=yt+It*A-V.x,dt=ct+Zt*A-V.y;let S=vt*vt+dt*dt;if(S<=2)return new xt(vt,dt);Nt=Math.sqrt(S/2)}else{let Dt=!1;It>Number.EPSILON?te>Number.EPSILON&&(Dt=!0):It<-Number.EPSILON?te<-Number.EPSILON&&(Dt=!0):Math.sign(Zt)===Math.sign(ce)&&(Dt=!0),Dt?(vt=-Zt,dt=It,Nt=Math.sqrt(B)):(vt=It,dt=Zt,Nt=Math.sqrt(B/2))}return new xt(vt/Nt,dt/Nt)}let W=[];for(let V=0,Q=O.length,ut=Q-1,vt=V+1;V<Q;V++,ut++,vt++)ut===Q&&(ut=0),vt===Q&&(vt=0),W[V]=j(O[V],O[ut],O[vt]);let q=[],X,pt=W.concat();for(let V=0,Q=P;V<Q;V++){let ut=C[V];X=[];for(let vt=0,dt=ut.length,Nt=dt-1,It=vt+1;vt<dt;vt++,Nt++,It++)Nt===dt&&(Nt=0),It===dt&&(It=0),X[vt]=j(ut[vt],ut[Nt],ut[It]);q.push(X),pt=pt.concat(X)}let At;if(p===0)At=Bn.triangulateShape(O,C);else{let V=[],Q=[];for(let ut=0;ut<p;ut++){let vt=ut/p,dt=u*Math.cos(vt*Math.PI/2),Nt=g*Math.sin(vt*Math.PI/2)+y;for(let It=0,Zt=O.length;It<Zt;It++){let te=G(O[It],W[It],Nt);ft(te.x,te.y,-dt),vt===0&&V.push(te)}for(let It=0,Zt=P;It<Zt;It++){let te=C[It];X=q[It];let ce=[];for(let B=0,Te=te.length;B<Te;B++){let Dt=G(te[B],X[B],Nt);ft(Dt.x,Dt.y,-dt),vt===0&&ce.push(Dt)}vt===0&&Q.push(ce)}}At=Bn.triangulateShape(V,Q)}let z=At.length,rt=g+y;for(let V=0;V<D;V++){let Q=f?G(w[V],pt[V],rt):w[V];v?(_.copy(b.normals[0]).multiplyScalar(Q.x),T.copy(b.binormals[0]).multiplyScalar(Q.y),E.copy(M[0]).add(_).add(T),ft(E.x,E.y,E.z)):ft(Q.x,Q.y,0)}for(let V=1;V<=h;V++)for(let Q=0;Q<D;Q++){let ut=f?G(w[Q],pt[Q],rt):w[Q];v?(_.copy(b.normals[V]).multiplyScalar(ut.x),T.copy(b.binormals[V]).multiplyScalar(ut.y),E.copy(M[V]).add(_).add(T),ft(E.x,E.y,E.z)):ft(ut.x,ut.y,d/h*V)}for(let V=p-1;V>=0;V--){let Q=V/p,ut=u*Math.cos(Q*Math.PI/2),vt=g*Math.sin(Q*Math.PI/2)+y;for(let dt=0,Nt=O.length;dt<Nt;dt++){let It=G(O[dt],W[dt],vt);ft(It.x,It.y,d+ut)}for(let dt=0,Nt=C.length;dt<Nt;dt++){let It=C[dt];X=q[dt];for(let Zt=0,te=It.length;Zt<te;Zt++){let ce=G(It[Zt],X[Zt],vt);v?ft(ce.x,ce.y+M[h-1].y,M[h-1].x+ut):ft(ce.x,ce.y,d+ut)}}}J(),lt();function J(){let V=s.length/3;if(f){let Q=0,ut=D*Q;for(let vt=0;vt<z;vt++){let dt=At[vt];Jt(dt[2]+ut,dt[1]+ut,dt[0]+ut)}Q=h+p*2,ut=D*Q;for(let vt=0;vt<z;vt++){let dt=At[vt];Jt(dt[0]+ut,dt[1]+ut,dt[2]+ut)}}else{for(let Q=0;Q<z;Q++){let ut=At[Q];Jt(ut[2],ut[1],ut[0])}for(let Q=0;Q<z;Q++){let ut=At[Q];Jt(ut[0]+D*h,ut[1]+D*h,ut[2]+D*h)}}n.addGroup(V,s.length/3-V,0)}function lt(){let V=s.length/3,Q=0;K(O,Q),Q+=O.length;for(let ut=0,vt=C.length;ut<vt;ut++){let dt=C[ut];K(dt,Q),Q+=dt.length}n.addGroup(V,s.length/3-V,1)}function K(V,Q){let ut=V.length;for(;--ut>=0;){let vt=ut,dt=ut-1;dt<0&&(dt=V.length-1);for(let Nt=0,It=h+p*2;Nt<It;Nt++){let Zt=D*Nt,te=D*(Nt+1),ce=Q+vt+Zt,B=Q+dt+Zt,Te=Q+dt+te,Dt=Q+vt+te;Ct(ce,B,Te,Dt)}}}function ft(V,Q,ut){l.push(V),l.push(Q),l.push(ut)}function Jt(V,Q,ut){Bt(V),Bt(Q),Bt(ut);let vt=s.length/3,dt=x.generateTopUV(n,s,vt-3,vt-2,vt-1);Gt(dt[0]),Gt(dt[1]),Gt(dt[2])}function Ct(V,Q,ut,vt){Bt(V),Bt(Q),Bt(vt),Bt(Q),Bt(ut),Bt(vt);let dt=s.length/3,Nt=x.generateSideWallUV(n,s,dt-6,dt-3,dt-2,dt-1);Gt(Nt[0]),Gt(Nt[1]),Gt(Nt[3]),Gt(Nt[1]),Gt(Nt[2]),Gt(Nt[3])}function Bt(V){s.push(l[V*3+0]),s.push(l[V*3+1]),s.push(l[V*3+2])}function Gt(V){r.push(V.x),r.push(V.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return mm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Aa[s.type]().fromJSON(s)),new i(n,t.options)}},pm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new xt(r,o),new xt(a,l),new xt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],f=t[s*3],u=t[s*3+1],g=t[s*3+2],y=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new xt(o,1-l),new xt(c,1-d),new xt(f,1-g),new xt(y,1-m)]:[new xt(a,1-l),new xt(h,1-d),new xt(u,1-g),new xt(p,1-m)]}};function mm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Qr=class i extends ba{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},ts=class i extends Ge{constructor(t=[new xt(0,-.5),new xt(.5,0),new xt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=me(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,d=new U,f=new xt,u=new U,g=new U,y=new U,p=0,m=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:p=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,u.x=m*1,u.y=-p,u.z=m*0,y.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:p=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,u.x=m*1,u.y=-p,u.z=m*0,g.copy(u),u.x+=y.x,u.y+=y.y,u.z+=y.z,u.normalize(),l.push(u.x,u.y,u.z),y.copy(g)}for(let x=0;x<=e;x++){let M=n+x*h*s,v=Math.sin(M),b=Math.cos(M);for(let T=0;T<=t.length-1;T++){d.x=t[T].x*v,d.y=t[T].y,d.z=t[T].x*b,o.push(d.x,d.y,d.z),f.x=x/e,f.y=T/(t.length-1),a.push(f.x,f.y);let _=l[3*T+0]*v,E=l[3*T+1],I=l[3*T+0]*b;c.push(_,E,I)}}for(let x=0;x<e;x++)for(let M=0;M<t.length-1;M++){let v=M+x*t.length,b=v,T=v+t.length,_=v+t.length+1,E=v+1;r.push(b,T,E),r.push(_,E,T)}this.setIndex(r),this.setAttribute("position",new ie(o,3)),this.setAttribute("uv",new ie(a,2)),this.setAttribute("normal",new ie(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Se=class i extends Ge{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,f=e/l,u=[],g=[],y=[],p=[];for(let m=0;m<h;m++){let x=m*f-o;for(let M=0;M<c;M++){let v=M*d-r;g.push(v,-x,0),y.push(0,0,1),p.push(M/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<a;x++){let M=x+c*m,v=x+c*(m+1),b=x+1+c*(m+1),T=x+1+c*m;u.push(M,v,T),u.push(v,b,T)}this.setIndex(u),this.setAttribute("position",new ie(g,3)),this.setAttribute("normal",new ie(y,3)),this.setAttribute("uv",new ie(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var jr=class i extends Ge{constructor(t=new Je([new xt(0,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new ie(s,3)),this.setAttribute("normal",new ie(r,3)),this.setAttribute("uv",new ie(o,2));function c(h){let d=s.length/3,f=h.extractPoints(e),u=f.shape,g=f.holes;Bn.isClockWise(u)===!1&&(u=u.reverse());for(let p=0,m=g.length;p<m;p++){let x=g[p];Bn.isClockWise(x)===!0&&(g[p]=x.reverse())}let y=Bn.triangulateShape(u,g);for(let p=0,m=g.length;p<m;p++){let x=g[p];u=u.concat(x)}for(let p=0,m=u.length;p<m;p++){let x=u[p];s.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let p=0,m=y.length;p<m;p++){let x=y[p],M=x[0]+d,v=x[1]+d,b=x[2]+d;n.push(M,v,b),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return gm(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function gm(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var ze=class i extends Ge{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new U,f=new U,u=[],g=[],y=[],p=[];for(let m=0;m<=n;m++){let x=[],M=m/n,v=o+M*a,b=t*Math.cos(v),T=Math.sqrt(t*t-b*b),_=0;m===0&&o===0?_=.5/e:m===n&&l===Math.PI&&(_=-.5/e);for(let E=0;E<=e;E++){let I=E/e,w=s+I*r;d.x=-T*Math.cos(w),d.y=b,d.z=T*Math.sin(w),g.push(d.x,d.y,d.z),f.copy(d).normalize(),y.push(f.x,f.y,f.z),p.push(I+_,1-M),x.push(c++)}h.push(x)}for(let m=0;m<n;m++)for(let x=0;x<e;x++){let M=h[m][x+1],v=h[m][x],b=h[m+1][x],T=h[m+1][x+1];(m!==0||o>0)&&u.push(M,v,T),(m!==n-1||l<Math.PI)&&u.push(v,b,T)}this.setIndex(u),this.setAttribute("position",new ie(g,3)),this.setAttribute("normal",new ie(y,3)),this.setAttribute("uv",new ie(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var yn=class i extends Ge{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],f=new U,u=new U,g=new U;for(let y=0;y<=n;y++){let p=o+y/n*a;for(let m=0;m<=s;m++){let x=m/s*r;u.x=(t+e*Math.cos(p))*Math.cos(x),u.y=(t+e*Math.cos(p))*Math.sin(x),u.z=e*Math.sin(p),c.push(u.x,u.y,u.z),f.x=t*Math.cos(x),f.y=t*Math.sin(x),g.subVectors(u,f).normalize(),h.push(g.x,g.y,g.z),d.push(m/s),d.push(y/n)}}for(let y=1;y<=n;y++)for(let p=1;p<=s;p++){let m=(s+1)*y+p-1,x=(s+1)*(y-1)+p-1,M=(s+1)*(y-1)+p,v=(s+1)*y+p;l.push(m,x,v),l.push(x,M,v)}this.setIndex(l),this.setAttribute("position",new ie(c,3)),this.setAttribute("normal",new ie(h,3)),this.setAttribute("uv",new ie(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var hi=class i extends Ge{constructor(t=new vs(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new U,l=new U,c=new xt,h=new U,d=[],f=[],u=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new ie(d,3)),this.setAttribute("normal",new ie(f,3)),this.setAttribute("uv",new ie(u,2));function y(){for(let M=0;M<e;M++)p(M);p(r===!1?e:0),x(),m()}function p(M){h=t.getPointAt(M/e,h);let v=o.normals[M],b=o.binormals[M];for(let T=0;T<=s;T++){let _=T/s*Math.PI*2,E=Math.sin(_),I=-Math.cos(_);l.x=I*v.x+E*b.x,l.y=I*v.y+E*b.y,l.z=I*v.z+E*b.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function m(){for(let M=1;M<=e;M++)for(let v=1;v<=s;v++){let b=(s+1)*(M-1)+(v-1),T=(s+1)*M+(v-1),_=(s+1)*M+v,E=(s+1)*(M-1)+v;g.push(b,T,E),g.push(T,_,E)}}function x(){for(let M=0;M<=e;M++)for(let v=0;v<=s;v++)c.x=M/e,c.y=v/s,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Aa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var to=class extends Si{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new zt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function Rs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(wu(s))s.isRenderTargetTexture?(jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(wu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Sn(i){let t={};for(let e=0;e<i.length;e++){let n=Rs(i[e]);for(let s in n)t[s]=n[s]}return t}function wu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function xm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function hh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_e.workingColorSpace}var Ed={clone:Rs,merge:Sn},_m=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mn=class extends Si{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_m,this.fragmentShader=vm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Rs(t.uniforms),this.uniformsGroups=xm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new zt().setHex(s.value);break;case"v2":this.uniforms[n].value=new xt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ie().fromArray(s.value);break;case"m3":this.uniforms[n].value=new se().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Me().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ca=class extends Mn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ve=class extends Si{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_o,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ke=class extends Ve{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new xt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return me(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new zt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new zt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new zt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return gs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){gs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var eo=class extends Si{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_o,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=qa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Pa=class extends Si{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ia=class extends Si{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function qs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function sa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var es=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},La=class extends es{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ec,endingEnd:Ec}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case wc:r=t,a=2*e-n;break;case Tc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case wc:o=t,l=2*n-e;break;case Tc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,g=(n-e)/(s-e),y=g*g,p=y*g,m=-f*p+2*f*y-f*g,x=(1+f)*p+(-1.5-2*f)*y+(-.5+f)*g+1,M=(-1-u)*p+(1.5+u)*y+.5*g,v=u*p-u*y;for(let b=0;b!==a;++b)r[b]=m*o[h+b]+x*o[c+b]+M*o[l+b]+v*o[d+b];return r}},Na=class extends es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),d=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*d+o[l+f]*h;return r}},Da=class extends es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ua=class extends es{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-e)/(s-e),y=1-g;for(let p=0;p!==a;++p)r[p]=o[c+p]*y+o[l+p]*g;return r}let f=a*2,u=t-1;for(let g=0;g!==a;++g){let y=o[c+g],p=o[l+g],m=u*f+g*2,x=d[m],M=d[m+1],v=t*f+g*2,b=h[v],T=h[v+1],_=Mm(n,e,x,b,s);r[g]=wd(_,y,M,T,p)}return r}};function wd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function ym(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Mm(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=wd(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=ym(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Gn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=qs(e,this.TimeBufferType),this.values=qs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:qs(t.times,Array),values:qs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),sa(t.settings)&&(n.settings={inTangents:qs(t.settings.inTangents,Array),outTangents:qs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Da(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Na(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new La(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ua(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Lr:e=this.InterpolantFactoryMethodDiscrete;break;case xa:e=this.InterpolantFactoryMethodLinear;break;case aa:e=this.InterpolantFactoryMethodSmooth;break;case bc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Lr;case this.InterpolantFactoryMethodLinear:return xa;case this.InterpolantFactoryMethodSmooth:return aa;case this.InterpolantFactoryMethodBezier:return bc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;sa(this.settings)&&(Tu(this.settings.inTangents,t),Tu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;sa(this.settings)&&(Au(this.settings.inTangents,t),Au(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ee("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ee("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ee("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ee("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&cp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ee("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===aa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,f=d-n,u=d+n;for(let g=0;g!==n;++g){let y=e[d+g];if(y!==e[f+g]||y!==e[u+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,f=o*n;for(let u=0;u!==n;++u)e[f+u]=e[d+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,sa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Tu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Au(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Gn.prototype.ValueTypeName="";Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=xa;var ns=class extends Gn{constructor(t,e,n){super(t,e,n)}};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=Lr;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Fa=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}};Fa.prototype.ValueTypeName="color";var Oa=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}};Oa.prototype.ValueTypeName="number";var Ba=class extends es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)In.slerpFlat(r,0,o,c-a,o,c,l);return r}},no=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ba(this.times,this.values,this.getValueSize(),t)}};no.prototype.ValueTypeName="quaternion";no.prototype.InterpolantFactoryMethodSmooth=void 0;var is=class extends Gn{constructor(t,e,n){super(t,e,n)}};is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=Lr;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var za=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}};za.prototype.ValueTypeName="vector";var Js={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Ru(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Ru(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Ru(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Ha=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let u=c[d],g=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Td=new Ha,zi=class{constructor(t){this.manager=t!==void 0?t:Td,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};zi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Di={},Pc=class extends Error{constructor(t,e){super(t),this.response=e}},io=class extends zi{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Js.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(Di[t]!==void 0){Di[t].push({onLoad:e,onProgress:n,onError:s});return}Di[t]=[],Di[t].push({onLoad:e,onProgress:n,onError:s});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&jt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Di[t],d=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),u=f?parseInt(f):0,g=u!==0,y=0,p=new ReadableStream({start(m){x();function x(){d.read().then(({done:M,value:v})=>{if(M)m.close();else{y+=v.byteLength;let b=new ProgressEvent("progress",{lengthComputable:g,loaded:y,total:u});for(let T=0,_=h.length;T<_;T++){let E=h[T];E.onProgress&&E.onProgress(b)}m.enqueue(v),x()}},M=>{m.error(M)})}}});return new Response(p)}else throw new Pc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let d=/charset="?([^;"\s]*)"?/i.exec(a),f=d&&d[1]?d[1].toLowerCase():void 0,u=new TextDecoder(f);return c.arrayBuffer().then(g=>u.decode(g))}}}).then(c=>{Js.add(`file:${t}`,c);let h=Di[t];delete Di[t];for(let d=0,f=h.length;d<f;d++){let u=h[d];u.onLoad&&u.onLoad(c)}}).catch(c=>{let h=Di[t];if(h===void 0)throw this.manager.itemError(t),c;delete Di[t];for(let d=0,f=h.length;d<f;d++){let u=h[d];u.onError&&u.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Xs=new WeakMap,ka=class extends zi{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Js.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let d=Xs.get(o);d===void 0&&(d=[],Xs.set(o,d)),d.push({onLoad:e,onError:s})}return o}let a=js("img");function l(){h(),e&&e(this);let d=Xs.get(this)||[];for(let f=0;f<d.length;f++){let u=d[f];u.onLoad&&u.onLoad(this)}Xs.delete(this),r.manager.itemEnd(t)}function c(d){h(),s&&s(d),Js.remove(`image:${t}`);let f=Xs.get(this)||[];for(let u=0;u<f.length;u++){let g=f[u];g.onError&&g.onError(d)}Xs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Js.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var Ms=class extends zi{constructor(t){super(t)}load(t,e,n,s){let r=new _n,o=new ka(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},so=class extends vn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ro=class extends so{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Sc=new Me,Cu=new U,Pu=new U,Ga=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.mapType=Ln,this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ji,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Cu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Cu),Pu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Pu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Sc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Sc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Qs||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Sc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ra=new U,oa=new In,_i=new U,oo=class extends vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ra,oa,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ra,oa,_i.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(ra,oa,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ra,oa,_i.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ji=new U,Iu=new xt,Lu=new xt,un=class extends oo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=er*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Rr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return er*2*Math.atan(Math.tan(Rr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z)}getViewSize(t,e){return this.getViewBounds(t,Iu,Lu),e.subVectors(Lu,Iu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Rr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ao=class extends oo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ic=class extends Ga{constructor(){super(new ao(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ss=class extends so{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.target=new vn,this.shadow=new Ic}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ys=-90,$s=1,lr=class extends vn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new un(Ys,$s,t,e);s.layers=this.layers,this.add(s);let r=new un(Ys,$s,t,e);r.layers=this.layers,this.add(r);let o=new un(Ys,$s,t,e);o.layers=this.layers,this.add(o);let a=new un(Ys,$s,t,e);a.layers=this.layers,this.add(a);let l=new un(Ys,$s,t,e);l.layers=this.layers,this.add(l);let c=new un(Ys,$s,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Qs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Va=class extends un{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var uh="\\[\\]\\.:\\/",Sm=new RegExp("["+uh+"]","g"),dh="[^"+uh+"]",bm="[^"+uh.replace("\\.","")+"]",Em=/((?:WC+[\/:])*)/.source.replace("WC",dh),wm=/(WCOD+)?/.source.replace("WCOD",bm),Tm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dh),Am=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dh),Rm=new RegExp("^"+Em+wm+Tm+Am+"$"),Cm=["material","materials","bones","map"],Lc=class{constructor(t,e,n){let s=n||Oe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Oe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Sm,"")}static parseTrackName(t){let e=Rm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Cm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ee("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ee("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ee("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ee("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ee("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ee("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Oe.Composite=Lc;Oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Oe.prototype.GetterByBindingType=[Oe.prototype._getValue_direct,Oe.prototype._getValue_array,Oe.prototype._getValue_arrayElement,Oe.prototype._getValue_toArray];Oe.prototype.SetterByBindingTypeAndVersioning=[[Oe.prototype._setValue_direct,Oe.prototype._setValue_direct_setNeedsUpdate,Oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_array,Oe.prototype._setValue_array_setNeedsUpdate,Oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_arrayElement,Oe.prototype._setValue_arrayElement_setNeedsUpdate,Oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_fromArray,Oe.prototype._setValue_fromArray_setNeedsUpdate,Oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ov=new Float32Array(1);var Nc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}},Nu=new xt,Wa=class{constructor(t=new xt(1/0,1/0),e=new xt(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Nu.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Nu).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}};var lo=class{constructor(){this.type="ShapePath",this.color=new zt,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(t,e){return this.currentPath=new ci,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,s){return this.currentPath.quadraticCurveTo(t,e,n,s),this}bezierCurveTo(t,e,n,s,r,o){return this.currentPath.bezierCurveTo(t,e,n,s,r,o),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(){function t(l,c){let h=!1,d=c.length;for(let f=0,u=d-1;f<d;u=f++){let g=c[f],y=c[u];g.y>l.y!=y.y>l.y&&l.x<(y.x-g.x)*(l.y-g.y)/(y.y-g.y)+g.x&&(h=!h)}return h}function e(l,c){let h=c.getCenter(new xt);if(t(h,l))return h;let d=h.y,f=[],u=l.length;for(let g=0;g<u;g++){let y=l[g],p=l[(g+1)%u];if(y.y>d!=p.y>d){let m=y.x+(d-y.y)*(p.x-y.x)/(p.y-y.y);f.push(m)}}return f.length>1&&(f.sort((g,y)=>g-y),h.x=(f[0]+f[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(jt('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let s=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=Bn.area(c);if(h===0)continue;let d=new Wa;for(let f=0;f<c.length;f++)d.expandByPoint(c[f]);r.push({subPath:l,points:c,boundingBox:d,interiorPoint:e(c,d),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let d=l-1;d>=0;d--){let f=r[d];if(f.boundingBox.containsBox(c.boundingBox)&&t(c.interiorPoint,f.points)){c.container=f.exclude?f.container:f,h=f.winding,c.winding+=h;break}}s(c.winding)===s(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let o=[],a=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new Je;c.curves=l.subPath.curves,o.push(c),a.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=a.get(l.container);if(!c)continue;let h=new ci;h.curves=l.subPath.curves,c.holes.push(h)}return o}};function fh(i,t,e,n){let s=Pm(n);switch(e){case jc:return i*t;case Qa:return i*t/s.components*s.byteLength;case ja:return i*t/s.components*s.byteLength;case ss:return i*t*2/s.components*s.byteLength;case tl:return i*t*2/s.components*s.byteLength;case th:return i*t*3/s.components*s.byteLength;case fi:return i*t*4/s.components*s.byteLength;case el:return i*t*4/s.components*s.byteLength;case uo:case fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case po:case mo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case il:case rl:return Math.max(i,16)*Math.max(t,8)/4;case nl:case sl:return Math.max(i,8)*Math.max(t,8)/2;case ol:case al:case cl:case hl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ll:case go:case ul:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case dl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case pl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ml:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case gl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case xl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case _l:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case vl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case yl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case bl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case El:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case wl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Tl:case Al:case Rl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Cl:case Pl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case xo:case Il:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Pm(i){switch(i){case Ln:case Zc:return{byteLength:1,components:1};case dr:case Jc:case di:return{byteLength:2,components:1};case Ja:case Ka:return{byteLength:2,components:4};case ui:case Za:case Zn:return{byteLength:4,components:1};case Kc:case Qc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function $d(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Om(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((u,g)=>u.start-g.start);let f=0;for(let u=1;u<d.length;u++){let g=d[f],y=d[u];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++f,d[f]=y)}d.length=f+1;for(let u=0,g=d.length;u<g;u++){let y=d[u];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Bm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zm=`#ifdef USE_ALPHAHASH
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
#endif`,Hm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,km=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wm=`#ifdef USE_AOMAP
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
#endif`,qm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xm=`#ifdef USE_BATCHING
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
#endif`,Ym=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$m=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Km=`#ifdef USE_IRIDESCENCE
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
#endif`,Qm=`#ifdef USE_BUMPMAP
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
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,i0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,s0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,r0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,o0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,a0=`#define PI 3.141592653589793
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
} // validated`,l0=`vec3 transformedNormal = objectNormal;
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
#endif`,c0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,h0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,u0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,d0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,f0="gl_FragColor = linearToOutputTexel( gl_FragColor );",p0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,m0=`#ifdef USE_ENVMAP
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
#endif`,g0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,x0=`#ifdef USE_ENVMAP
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
#endif`,_0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,v0=`#ifdef USE_ENVMAP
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
#endif`,y0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,M0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,S0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,b0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,E0=`#ifdef USE_GRADIENTMAP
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
}`,w0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,T0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,A0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,R0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,C0=`#ifdef USE_ENVMAP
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
#endif`,P0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,I0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,L0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,N0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,D0=`PhysicalMaterial material;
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
#endif`,U0=`uniform sampler2D dfgLUT;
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
}`,F0=`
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
#endif`,O0=`#if defined( RE_IndirectDiffuse )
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
#endif`,B0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,z0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,H0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,k0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,V0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,W0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,q0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,X0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Y0=`#if defined( USE_POINTS_UV )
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
#endif`,$0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Z0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,J0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,K0=`#if defined( USE_MORPHCOLORS )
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
#endif`,Q0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,j0=`#ifdef USE_MORPHTARGETS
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
#endif`,tg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,eg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ng=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ig=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,og=`#ifdef USE_NORMALMAP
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
#endif`,ag=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ug=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_g=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sg=`float getShadowMask() {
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
}`,bg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Eg=`#ifdef USE_SKINNING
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
#endif`,wg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tg=`#ifdef USE_SKINNING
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
#endif`,Ag=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ig=`#ifdef USE_TRANSMISSION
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
#endif`,Lg=`#ifdef USE_TRANSMISSION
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
#endif`,Ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Og=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bg=`uniform sampler2D t2D;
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
}`,zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hg=`uniform float backgroundBlurriness;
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
}`,kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vg=`#include <common>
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
}`,Wg=`#if DEPTH_PACKING == 3200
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
}`,qg=`#define DISTANCE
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
}`,Xg=`#define DISTANCE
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
}`,Yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$g=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zg=`uniform float scale;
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
}`,Jg=`uniform vec3 diffuse;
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
}`,Kg=`#include <common>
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
}`,Qg=`uniform vec3 diffuse;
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
}`,jg=`#define LAMBERT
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
}`,t1=`#define LAMBERT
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
}`,e1=`#define MATCAP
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
}`,n1=`#define MATCAP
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
}`,i1=`#define NORMAL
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
}`,s1=`#define NORMAL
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
}`,r1=`#define PHONG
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
}`,o1=`#define PHONG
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
}`,a1=`#define STANDARD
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
}`,l1=`#define STANDARD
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
}`,c1=`#define TOON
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
}`,h1=`#define TOON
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
}`,u1=`uniform float size;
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
}`,d1=`uniform vec3 diffuse;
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
}`,f1=`#include <common>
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
}`,p1=`uniform vec3 color;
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
}`,m1=`uniform float rotation;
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
}`,g1=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:Bm,alphahash_pars_fragment:zm,alphamap_fragment:Hm,alphamap_pars_fragment:km,alphatest_fragment:Gm,alphatest_pars_fragment:Vm,aomap_fragment:Wm,aomap_pars_fragment:qm,batching_pars_vertex:Xm,batching_vertex:Ym,begin_vertex:$m,beginnormal_vertex:Zm,bsdfs:Jm,iridescence_fragment:Km,bumpmap_pars_fragment:Qm,clipping_planes_fragment:jm,clipping_planes_pars_fragment:t0,clipping_planes_pars_vertex:e0,clipping_planes_vertex:n0,color_fragment:i0,color_pars_fragment:s0,color_pars_vertex:r0,color_vertex:o0,common:a0,defaultnormal_vertex:l0,displacementmap_pars_vertex:c0,displacementmap_vertex:h0,emissivemap_fragment:u0,emissivemap_pars_fragment:d0,colorspace_fragment:f0,colorspace_pars_fragment:p0,envmap_fragment:m0,envmap_common_pars_fragment:g0,envmap_pars_fragment:x0,envmap_pars_vertex:_0,envmap_physical_pars_fragment:C0,envmap_vertex:v0,fog_vertex:y0,fog_pars_vertex:M0,fog_fragment:S0,fog_pars_fragment:b0,gradientmap_pars_fragment:E0,lightmap_pars_fragment:w0,lights_lambert_fragment:T0,lights_lambert_pars_fragment:A0,lights_pars_begin:R0,lights_toon_fragment:P0,lights_toon_pars_fragment:I0,lights_phong_fragment:L0,lights_phong_pars_fragment:N0,lights_physical_fragment:D0,lights_physical_pars_fragment:U0,lights_fragment_begin:F0,lights_fragment_maps:O0,lights_fragment_end:B0,lightprobes_pars_fragment:z0,logdepthbuf_fragment:H0,logdepthbuf_pars_fragment:k0,logdepthbuf_pars_vertex:G0,logdepthbuf_vertex:V0,map_fragment:W0,map_pars_fragment:q0,map_particle_fragment:X0,map_particle_pars_fragment:Y0,metalnessmap_fragment:$0,metalnessmap_pars_fragment:Z0,morphinstance_vertex:J0,morphcolor_vertex:K0,morphnormal_vertex:Q0,morphtarget_pars_vertex:j0,morphtarget_vertex:tg,normal_fragment_begin:eg,normal_fragment_maps:ng,normal_pars_fragment:ig,normal_pars_vertex:sg,normal_vertex:rg,normalmap_pars_fragment:og,clearcoat_normal_fragment_begin:ag,clearcoat_normal_fragment_maps:lg,clearcoat_pars_fragment:cg,iridescence_pars_fragment:hg,opaque_fragment:ug,packing:dg,premultiplied_alpha_fragment:fg,project_vertex:pg,dithering_fragment:mg,dithering_pars_fragment:gg,roughnessmap_fragment:xg,roughnessmap_pars_fragment:_g,shadowmap_pars_fragment:vg,shadowmap_pars_vertex:yg,shadowmap_vertex:Mg,shadowmask_pars_fragment:Sg,skinbase_vertex:bg,skinning_pars_vertex:Eg,skinning_vertex:wg,skinnormal_vertex:Tg,specularmap_fragment:Ag,specularmap_pars_fragment:Rg,tonemapping_fragment:Cg,tonemapping_pars_fragment:Pg,transmission_fragment:Ig,transmission_pars_fragment:Lg,uv_pars_fragment:Ng,uv_pars_vertex:Dg,uv_vertex:Ug,worldpos_vertex:Fg,background_vert:Og,background_frag:Bg,backgroundCube_vert:zg,backgroundCube_frag:Hg,cube_vert:kg,cube_frag:Gg,depth_vert:Vg,depth_frag:Wg,distance_vert:qg,distance_frag:Xg,equirect_vert:Yg,equirect_frag:$g,linedashed_vert:Zg,linedashed_frag:Jg,meshbasic_vert:Kg,meshbasic_frag:Qg,meshlambert_vert:jg,meshlambert_frag:t1,meshmatcap_vert:e1,meshmatcap_frag:n1,meshnormal_vert:i1,meshnormal_frag:s1,meshphong_vert:r1,meshphong_frag:o1,meshphysical_vert:a1,meshphysical_frag:l1,meshtoon_vert:c1,meshtoon_frag:h1,points_vert:u1,points_frag:d1,shadow_vert:f1,shadow_frag:p1,sprite_vert:m1,sprite_frag:g1},Ft={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},Ei={basic:{uniforms:Sn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:Sn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new zt(0)},envMapIntensity:{value:1}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:Sn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:Sn([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:Sn([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new zt(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:Sn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:Sn([Ft.points,Ft.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:Sn([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:Sn([Ft.common,Ft.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:Sn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:Sn([Ft.sprite,Ft.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distance:{uniforms:Sn([Ft.common,Ft.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distance_vert,fragmentShader:le.distance_frag},shadow:{uniforms:Sn([Ft.lights,Ft.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};Ei.physical={uniforms:Sn([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new se},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var Nl={r:0,b:0,g:0},x1=new Me,Zd=new se;Zd.set(-1,0,0,0,1,0,0,0,1);function _1(i,t,e,n,s,r){let o=new zt(0),a=s===!0?0:1,l,c,h=null,d=0,f=null;function u(x){let M=x.isScene===!0?x.background:null;if(M&&M.isTexture){let v=x.backgroundBlurriness>0;M=t.get(M,v)}return M}function g(x){let M=!1,v=u(x);v===null?p(o,a):v&&v.isColor&&(p(v,1),M=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(x,M){let v=u(M);v&&v.isCubeTexture?(c===void 0&&(c=new oe(new qe(1,1,1),new Mn({name:"BackgroundCubeMaterial",uniforms:Rs(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,T,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(x1.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Zd),c.material.toneMapped=_e.getTransfer(v.colorSpace)!==Ae,(h!==v||d!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,f=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new oe(new Se(2,2),new Mn({name:"BackgroundMaterial",uniforms:Rs(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=_e.getTransfer(v.colorSpace)!==Ae,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,f=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,M){x.getRGB(Nl,hh(i)),e.buffers.color.setClear(Nl.r,Nl.g,Nl.b,M,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,M=1){o.set(x),a=M,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,p(o,a)},render:g,addToRenderList:y,dispose:m}}function v1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(C,L,F,P,O){let G=!1,D=d(C,P,F,L);r!==D&&(r=D,c(r.object)),G=u(C,P,F,O),G&&g(C,P,F,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,v(C,L,F,P),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function d(C,L,F,P){let O=P.wireframe===!0,G=n[L.id];G===void 0&&(G={},n[L.id]=G);let D=C.isInstancedMesh===!0?C.id:0,j=G[D];j===void 0&&(j={},G[D]=j);let W=j[F.id];W===void 0&&(W={},j[F.id]=W);let q=W[O];return q===void 0&&(q=f(l()),W[O]=q),q}function f(C){let L=[],F=[],P=[];for(let O=0;O<e;O++)L[O]=0,F[O]=0,P[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:F,attributeDivisors:P,object:C,attributes:{},index:null}}function u(C,L,F,P){let O=r.attributes,G=L.attributes,D=0,j=F.getAttributes();for(let W in j)if(j[W].location>=0){let X=O[W],pt=G[W];if(pt===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(pt=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(pt=C.instanceColor)),X===void 0||X.attribute!==pt||pt&&X.data!==pt.data)return!0;D++}return r.attributesNum!==D||r.index!==P}function g(C,L,F,P){let O={},G=L.attributes,D=0,j=F.getAttributes();for(let W in j)if(j[W].location>=0){let X=G[W];X===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(X=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(X=C.instanceColor));let pt={};pt.attribute=X,X&&X.data&&(pt.data=X.data),O[W]=pt,D++}r.attributes=O,r.attributesNum=D,r.index=P}function y(){let C=r.newAttributes;for(let L=0,F=C.length;L<F;L++)C[L]=0}function p(C){m(C,0)}function m(C,L){let F=r.newAttributes,P=r.enabledAttributes,O=r.attributeDivisors;F[C]=1,P[C]===0&&(i.enableVertexAttribArray(C),P[C]=1),O[C]!==L&&(i.vertexAttribDivisor(C,L),O[C]=L)}function x(){let C=r.newAttributes,L=r.enabledAttributes;for(let F=0,P=L.length;F<P;F++)L[F]!==C[F]&&(i.disableVertexAttribArray(F),L[F]=0)}function M(C,L,F,P,O,G,D){D===!0?i.vertexAttribIPointer(C,L,F,O,G):i.vertexAttribPointer(C,L,F,P,O,G)}function v(C,L,F,P){y();let O=P.attributes,G=F.getAttributes(),D=L.defaultAttributeValues;for(let j in G){let W=G[j];if(W.location>=0){let q=O[j];if(q===void 0&&(j==="instanceMatrix"&&C.instanceMatrix&&(q=C.instanceMatrix),j==="instanceColor"&&C.instanceColor&&(q=C.instanceColor)),q!==void 0){let X=q.normalized,pt=q.itemSize,At=t.get(q);if(At===void 0)continue;let z=At.buffer,rt=At.type,J=At.bytesPerElement,lt=rt===i.INT||rt===i.UNSIGNED_INT||q.gpuType===Za;if(q.isInterleavedBufferAttribute){let K=q.data,ft=K.isInterleavedBuffer===!0?K.stride:K.itemSize,Jt=q.offset;if(K.isInstancedInterleavedBuffer||K.isInstancedBufferAttribute){for(let Ct=0;Ct<W.locationSize;Ct++)m(W.location+Ct,K.meshPerAttribute);C.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Ct=0;Ct<W.locationSize;Ct++)p(W.location+Ct);i.bindBuffer(i.ARRAY_BUFFER,z);for(let Ct=0;Ct<W.locationSize;Ct++)M(W.location+Ct,pt/W.locationSize,rt,X,ft*J,(Jt+pt/W.locationSize*Ct)*J,lt)}else{if(q.isInstancedBufferAttribute){for(let K=0;K<W.locationSize;K++)m(W.location+K,q.meshPerAttribute);C.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let K=0;K<W.locationSize;K++)p(W.location+K);i.bindBuffer(i.ARRAY_BUFFER,z);for(let K=0;K<W.locationSize;K++)M(W.location+K,pt/W.locationSize,rt,X,pt*J,pt/W.locationSize*K*J,lt)}}else if(D!==void 0){let X=D[j];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(W.location,X);break;case 3:i.vertexAttrib3fv(W.location,X);break;case 4:i.vertexAttrib4fv(W.location,X);break;default:i.vertexAttrib1fv(W.location,X)}}}}x()}function b(){I();for(let C in n){let L=n[C];for(let F in L){let P=L[F];for(let O in P){let G=P[O];for(let D in G)h(G[D].object),delete G[D];delete P[O]}}delete n[C]}}function T(C){if(n[C.id]===void 0)return;let L=n[C.id];for(let F in L){let P=L[F];for(let O in P){let G=P[O];for(let D in G)h(G[D].object),delete G[D];delete P[O]}}delete n[C.id]}function _(C){for(let L in n){let F=n[L];for(let P in F){let O=F[P];if(O[C.id]===void 0)continue;let G=O[C.id];for(let D in G)h(G[D].object),delete G[D];delete O[C.id]}}}function E(C){for(let L in n){let F=n[L],P=C.isInstancedMesh===!0?C.id:0,O=F[P];if(O!==void 0){for(let G in O){let D=O[G];for(let j in D)h(D[j].object),delete D[j];delete O[G]}delete F[P],Object.keys(F).length===0&&delete n[L]}}}function I(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:w,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfObject:E,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:p,disableUnusedAttributes:x}}function y1(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function M1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==fi&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let E=_===di&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Ln&&_!==Zn&&!E&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(jt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:v,maxSamples:b,samples:T}}function S1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new oi,a=new se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||n!==0||s;return s=f,n=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){let g=d.clippingPlanes,y=d.clipIntersection,p=d.clipShadows,m=i.get(d);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let x=r?0:n,M=x*4,v=m.clippingState||null;l.value=v,v=h(g,f,M,u);for(let b=0;b!==M;++b)v[b]=e[b];m.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,u,g){let y=d!==null?d.length:0,p=null;if(y!==0){if(p=l.value,g!==!0||p===null){let m=u+y*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<m)&&(p=new Float32Array(m));for(let M=0,v=u;M!==y;++M,v+=4)o.copy(d[M]).applyMatrix4(x,a),o.normal.toArray(p,v),p[v+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,p}}var Mo=class extends Hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new kr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qe(5,5,5),r=new Mn({name:"CubemapFromEquirect",uniforms:Rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:We,blending:bs});r.uniforms.tEquirect.value=e;let o=new oe(s,r),a=e.minFilter;return e.minFilter===Hi&&(e.minFilter=Tn),new lr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Ad=256,b1=3,E1=20,Jd=256,Kd=16,w1=3,T1=new U,A1=new zt,pr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new lr(1,10,null),this._boxMesh=new oe(new qe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=T1}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,g=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(A1));let p=new lr(n,s,h);return p.position.copy(a),p.update(l,t),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=g,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ad,ah(t))}_fromTexture(t,e){t.mapping===ws||t.mapping===ur?this._setSize(t.image.length===0?Ad:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Rd(t,!1,!1),n=Math.log2(t)-b1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Rd(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ws||t.mapping===ur?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Cd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=R1(),this._integrationMaterial=C1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Kd);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-w1)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Jd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=P1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Rd(i,t,e){return new Mo(i,{minFilter:Hi,generateMipmaps:t,type:di,colorSpace:Nr,depthBuffer:e})}function So(i,t,e){return new Mn({name:i,uniforms:t,vertexShader:le.cube_vert,fragmentShader:e,side:We,blending:bs,depthTest:!1,depthWrite:!1})}function R1(){return So("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Jd}u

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
	`)}function C1(){return So("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Kd}},`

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
	`)}function P1(){return So("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${E1}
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
	`)}function Cd(){return So("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Pd(){return So("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function I1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,u=!1){return f==null?null:u?o(f):r(f)}function r(f){if(f&&f.isTexture){let u=f.mapping;if(u===Xa||u===Ya)if(t.has(f)){let g=t.get(f).texture;return a(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let y=new Mo(g.height);return y.fromEquirectangularTexture(i,f),t.set(f,y),f.addEventListener("dispose",c),a(y.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,g=u===Xa||u===Ya,y=u===ws||u===ur;if(g||y){let p=e.get(f),m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new pr(i)),p=g?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let x=f.image;return g&&x&&x.height>0||y&&x&&l(x)?(n===null&&(n=new pr(i)),p=g?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function a(f,u){return u===Xa?f.mapping=ws:u===Ya&&(f.mapping=ur),f}function l(f){let u=0,g=6;for(let y=0;y<g;y++)f[y]!==void 0&&u++;return u===g}function c(f){let u=f.target;u.removeEventListener("dispose",c);let g=t.get(u);g!==void 0&&(t.delete(u),g.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let g=e.get(u);g!==void 0&&(e.delete(u),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function L1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&gs("WebGLRenderer: "+n+" extension not supported."),s}}}function N1(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let y=r.get(g);y&&(t.remove(y),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function h(g){let y=g.attributes;for(let p in y)t.update(y[p],i.ARRAY_BUFFER)}function d(g){let y=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let x=y!==null?y.array.length:p.array.length/3-1,M=p.count>=65535?zr:Br,v=new M(Math.ceil(x/3)*6,1),b=v.array;if(y!==null){let _=y.array;m=y.version;for(let E=0,I=0;E<x;E+=3){let w=_[E+0],C=_[E+1],L=_[E+2];b[I++]=w,b[I++]=C,b[I++]=C,b[I++]=L,b[I++]=L,b[I++]=w}}else{m=p.version;for(let _=0,E=0;_<x;_+=3){let I=_+0,w=_+1,C=_+2;b[E++]=I,b[E++]=w,b[E++]=w,b[E++]=C,b[E++]=C,b[E++]=I}}v.version=m;let T=r.get(g);T&&t.remove(T),r.set(g,v)}function f(g){let y=r.get(g);if(y){let p=g.index;p!==null&&y.version<p.version&&d(g)}else d(g);return r.get(g)}function u(){for(let g in s){let y=s[g].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:f,dispose:u}}function D1(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,u){u!==0&&(i.drawElementsInstanced(n,f,r,d*o,u),e.update(f,n,u))}function h(d,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,u);let y=0;for(let p=0;p<u;p++)y+=f[p];e.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function U1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:ee("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function F1(i,t,e){let n=new WeakMap,s=new Ie;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==d){let I=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",I)};f!==void 0&&f.texture.dispose();let u=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],M=0;u===!0&&(M=1),g===!0&&(M=2),y===!0&&(M=3);let v=a.attributes.position.count*M,b=1;v>t.maxTextureSize&&(b=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let T=new Float32Array(v*b*4*d),_=new Ur(T,v,b,d);_.type=Zn,_.needsUpdate=!0;let E=M*4;for(let w=0;w<d;w++){let C=p[w],L=m[w],F=x[w],P=v*b*4*w;for(let O=0;O<C.count;O++){let G=O*E;u===!0&&(s.fromBufferAttribute(C,O),T[P+G+0]=s.x,T[P+G+1]=s.y,T[P+G+2]=s.z,T[P+G+3]=0),g===!0&&(s.fromBufferAttribute(L,O),T[P+G+4]=s.x,T[P+G+5]=s.y,T[P+G+6]=s.z,T[P+G+7]=0),y===!0&&(s.fromBufferAttribute(F,O),T[P+G+8]=s.x,T[P+G+9]=s.y,T[P+G+10]=s.z,T[P+G+11]=F.itemSize===4?s.w:1)}}f={count:d,texture:_,size:new xt(v,b)},n.set(a,f),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let u=0;for(let y=0;y<c.length;y++)u+=c[y];let g=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function O1(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,f=t.get(c,d);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var B1={[kc]:"LINEAR_TONE_MAPPING",[Gc]:"REINHARD_TONE_MAPPING",[Vc]:"CINEON_TONE_MAPPING",[Wc]:"ACES_FILMIC_TONE_MAPPING",[Xc]:"AGX_TONE_MAPPING",[Yc]:"NEUTRAL_TONE_MAPPING",[qc]:"CUSTOM_TONE_MAPPING"};function z1(i,t,e,n,s,r){let o=new Hn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Ge;h.setAttribute("position",new ie([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ie([0,2,0,0,2,0],2));let d=new Ca({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new oe(h,d),u=new ao(-1,1,1,-1,0,1),g=null,y=null,p=!1,m,x=null,M=[],v=!1;this.setSize=function(b,T){o.setSize(b,T),a!==null&&a.setSize(b,T),l!==null&&l.setSize(b,T);for(let _=0;_<M.length;_++){let E=M[_];E.setSize&&E.setSize(b,T)}},this.setEffects=function(b){M=b,v=M.length>0&&M[0].isRenderPass===!0;let T=o.width,_=o.height;M.length>0&&a===null&&(a=new Hn(T,_,{type:di,depthBuffer:!1,stencilBuffer:!1}),l=new Hn(T,_,{type:di,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&M.some(I=>I.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&c===null&&(c=new Bi(T,_),r===!0&&(c.format=ki,c.type=Ts)),o.dispose(),o.depthTexture=E?c:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let I=0;I<M.length;I++){let w=M[I];w.setSize&&w.setSize(T,_),E&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(c)}},this.begin=function(b,T){if(p||b.toneMapping===$n&&M.length===0)return!1;if(x=T,T!==null){let _=T.width,E=T.height;(o.width!==_||o.height!==E)&&this.setSize(_,E)}return v===!1&&b.setRenderTarget(o),m=b.toneMapping,b.toneMapping=$n,!0},this.hasRenderPass=function(){return v},this.end=function(b,T){b.toneMapping=m,p=!0;let _=o,E=a;for(let I=0;I<M.length;I++){let w=M[I];w.enabled!==!1&&(w.render(b,E,_,T),w.needsSwap!==!1&&(_=E,E=E===a?l:a))}if(g!==b.outputColorSpace||y!==b.toneMapping){g=b.outputColorSpace,y=b.toneMapping,d.defines={},_e.getTransfer(g)===Ae&&(d.defines.SRGB_TRANSFER="");let I=B1[y];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,b.setRenderTarget(x),b.render(f,u),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var Qd=new _n,jd=new Bi(1,1),tf=new Gr(1),ef=new Ur,nf=new ya,sf=new kr,Id=[],Ld=[],Nd=new Float32Array(16),Dd=new Float32Array(9),Ud=new Float32Array(4);function mr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Id[s];if(r===void 0&&(r=new Float32Array(s),Id[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function en(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function nn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Fl(i,t){let e=Ld[t];e===void 0&&(e=new Int32Array(t),Ld[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function H1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function k1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2fv(this.addr,t),nn(e,t)}}function G1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(en(e,t))return;i.uniform3fv(this.addr,t),nn(e,t)}}function V1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4fv(this.addr,t),nn(e,t)}}function W1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;Ud.set(n),i.uniformMatrix2fv(this.addr,!1,Ud),nn(e,n)}}function q1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;Dd.set(n),i.uniformMatrix3fv(this.addr,!1,Dd),nn(e,n)}}function X1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;Nd.set(n),i.uniformMatrix4fv(this.addr,!1,Nd),nn(e,n)}}function Y1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function $1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2iv(this.addr,t),nn(e,t)}}function Z1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;i.uniform3iv(this.addr,t),nn(e,t)}}function J1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4iv(this.addr,t),nn(e,t)}}function K1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Q1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2uiv(this.addr,t),nn(e,t)}}function j1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;i.uniform3uiv(this.addr,t),nn(e,t)}}function tx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4uiv(this.addr,t),nn(e,t)}}function Ol(i){return i.version===0&&(i.compareFunction=ih,i.needsUpdate=!0),i}function ex(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ol(jd):r=Qd,e.setTexture2D(t||r,s)}function nx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||nf,s)}function ix(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ol(tf):r=sf,e.setTextureCube(t||r,s)}function sx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ef,s)}function rx(i){switch(i){case 5126:return H1;case 35664:return k1;case 35665:return G1;case 35666:return V1;case 35674:return W1;case 35675:return q1;case 35676:return X1;case 5124:case 35670:return Y1;case 35667:case 35671:return $1;case 35668:case 35672:return Z1;case 35669:case 35673:return J1;case 5125:return K1;case 36294:return Q1;case 36295:return j1;case 36296:return tx;case 35678:case 36198:case 36298:case 36306:case 35682:return ex;case 35679:case 36299:case 36307:return nx;case 35680:case 36300:case 36308:case 36293:return ix;case 36289:case 36303:case 36311:case 36292:return sx}}function ox(i,t){i.uniform1fv(this.addr,t)}function ax(i,t){let e=mr(t,this.size,2);i.uniform2fv(this.addr,e)}function lx(i,t){let e=mr(t,this.size,3);i.uniform3fv(this.addr,e)}function cx(i,t){let e=mr(t,this.size,4);i.uniform4fv(this.addr,e)}function hx(i,t){let e=mr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ux(i,t){let e=mr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function dx(i,t){let e=mr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function fx(i,t){i.uniform1iv(this.addr,t)}function px(i,t){i.uniform2iv(this.addr,t)}function mx(i,t){i.uniform3iv(this.addr,t)}function gx(i,t){i.uniform4iv(this.addr,t)}function xx(i,t){i.uniform1uiv(this.addr,t)}function _x(i,t){i.uniform2uiv(this.addr,t)}function vx(i,t){i.uniform3uiv(this.addr,t)}function yx(i,t){i.uniform4uiv(this.addr,t)}function Mx(i,t,e){let n=this.cache,s=t.length,r=Fl(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Ol(jd):o=Qd;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Sx(i,t,e){let n=this.cache,s=t.length,r=Fl(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||nf,r[o])}function bx(i,t,e){let n=this.cache,s=t.length,r=Fl(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Ol(tf):o=sf;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Ex(i,t,e){let n=this.cache,s=t.length,r=Fl(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ef,r[o])}function wx(i){switch(i){case 5126:return ox;case 35664:return ax;case 35665:return lx;case 35666:return cx;case 35674:return hx;case 35675:return ux;case 35676:return dx;case 5124:case 35670:return fx;case 35667:case 35671:return px;case 35668:case 35672:return mx;case 35669:case 35673:return gx;case 5125:return xx;case 36294:return _x;case 36295:return vx;case 36296:return yx;case 35678:case 36198:case 36298:case 36306:case 35682:return Mx;case 35679:case 36299:case 36307:return Sx;case 35680:case 36300:case 36308:case 36293:return bx;case 36289:case 36303:case 36311:case 36292:return Ex}}var gh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=rx(e.type)}},xh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=wx(e.type)}},_h=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},ph=/(\w+)(\])?(\[|\.)?/g;function Fd(i,t){i.seq.push(t),i.map[t.id]=t}function Tx(i,t,e){let n=i.name,s=n.length;for(ph.lastIndex=0;;){let r=ph.exec(n),o=ph.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Fd(e,c===void 0?new gh(a,i,t):new xh(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new _h(a),Fd(e,d)),e=d}}}var fr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Tx(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Od(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Ax=37297,Rx=0;function Cx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Bd=new se;function Px(i){_e._getMatrix(Bd,_e.workingColorSpace,i);let t=`mat3( ${Bd.elements.map(e=>e.toFixed(4))} )`;switch(_e.getTransfer(i)){case Dr:return[t,"LinearTransferOETF"];case Ae:return[t,"sRGBTransferOETF"];default:return jt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function zd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Cx(i.getShaderSource(t),a)}else return r}function Ix(i,t){let e=Px(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Lx={[kc]:"Linear",[Gc]:"Reinhard",[Vc]:"Cineon",[Wc]:"ACESFilmic",[Xc]:"AgX",[Yc]:"Neutral",[qc]:"Custom"};function Nx(i,t){let e=Lx[t];return e===void 0?(jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Dl=new U;function Dx(){_e.getLuminanceCoefficients(Dl);let i=Dl.x.toFixed(4),t=Dl.y.toFixed(4),e=Dl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ux(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yo).join(`
`)}function Fx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ox(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function yo(i){return i!==""}function Hd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function kd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Bx=/^[ \t]*#include +<([\w\d./]+)>/gm;function vh(i){return i.replace(Bx,zx)}function zx(i,t){let e=le[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return vh(e)}var Hx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gd(i){return i.replace(Hx,kx)}function kx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Gx={[co]:"SHADOWMAP_TYPE_PCF",[cr]:"SHADOWMAP_TYPE_VSM"};function Vx(i){return Gx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Wx={[ur]:"ENVMAP_MODE_REFRACTION"};function qx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Wx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Xx={[qa]:"ENVMAP_BLENDING_MULTIPLY",[ed]:"ENVMAP_BLENDING_MIX",[nd]:"ENVMAP_BLENDING_ADD"};function Yx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Xx[i.combine]||"ENVMAP_BLENDING_NONE"}function $x(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Vx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=qx(e),d=Yx(e),f=Ux(e),u=Fx(r),g=s.createProgram(),y,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(yo).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(yo).join(`
`),p.length>0&&(p+=`
`)):(y=[Vd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yo).join(`
`),p=[Vd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$n?"#define TONE_MAPPING":"",e.toneMapping!==$n?le.tonemapping_pars_fragment:"",e.toneMapping!==$n?Nx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,Ix("linearToOutputTexel",e.outputColorSpace),Dx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(yo).join(`
`)),o=vh(o),o=Hd(o,e),o=kd(o,e),a=vh(a),a=Hd(a,e),a=kd(a,e),o=Gd(o),a=Gd(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",e.glslVersion===sh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===sh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=m+y+o,M=m+p+a,v=Od(s,s.VERTEX_SHADER,x),b=Od(s,s.FRAGMENT_SHADER,M);s.attachShader(g,v),s.attachShader(g,b),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(w){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(g)||"",L=s.getShaderInfoLog(v)||"",F=s.getShaderInfoLog(b)||"",P=C.trim(),O=L.trim(),G=F.trim(),D=!0,j=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,v,b);else{let W=zd(s,v,"vertex"),q=zd(s,b,"fragment");ee("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+P+`
`+W+`
`+q)}else P!==""?jt("WebGLProgram: Program Info Log:",P):(O===""||G==="")&&(j=!1);j&&(w.diagnostics={runnable:D,programLog:P,vertexShader:{log:O,prefix:y},fragmentShader:{log:G,prefix:p}})}s.deleteShader(v),s.deleteShader(b),_=new fr(s,g),E=Ox(s,g)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let E;this.getAttributes=function(){return E===void 0&&T(this),E};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,Ax)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Rx++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=b,this}var Zx=0,yh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Mh(t),e.set(t,n)),n}},Mh=class{constructor(t){this.id=Zx++,this.code=t,this.usedTimes=0}};function Jx(i){return i===ss||i===go||i===xo}function Kx(i,t,e,n,s,r){let o=new Fr,a=new yh,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,E,I,w,C,L){let F=w.fog,P=C.geometry,O=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?w.environment:null,G=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,D=t.get(_.envMap||O,G),j=f[_.type],W=n.precision;_.precision!==null&&(W=n.getMaxPrecision(_.precision),W!==_.precision&&jt("WebGLProgram.getParameters:",_.precision,"not supported, using",W,"instead."));let q=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,X=q!==void 0?q.length:0,pt=0;P.morphAttributes.position!==void 0&&(pt=1),P.morphAttributes.normal!==void 0&&(pt=2),P.morphAttributes.color!==void 0&&(pt=3);let At,z,rt,J;if(j){let Ut=Ei[j];At=Ut.vertexShader,z=Ut.fragmentShader}else{At=_.vertexShader,z=_.fragmentShader;let Ut=a.getVertexShaderStage(_),Re=a.getFragmentShaderStage(_);a.update(_,Ut,Re),rt=Ut.id,J=Re.id}let lt=i.getRenderTarget(),K=i.state.buffers.depth.getReversed(),ft=C.isInstancedMesh===!0,Jt=C.isBatchedMesh===!0,Ct=!!_.map,Bt=!!_.matcap,Gt=!!D,V=Gt&&D.isPMREMTexture===!0,Q=!!_.aoMap,ut=!!_.lightMap,vt=!!_.bumpMap&&_.wireframe===!1,dt=!!_.normalMap,Nt=!!_.displacementMap,It=!!_.emissiveMap,Zt=!!_.metalnessMap,te=!!_.roughnessMap,ce=_.anisotropy>0,B=_.clearcoat>0,Te=_.diffuseRoughness>0,Dt=_.dispersion>0,qt=_.retroreflectivity>0,yt=_.iridescence>0,ct=_.sheen>0,ht=_.transmission>0,mt=ce&&!!_.anisotropyMap,A=B&&!!_.clearcoatMap,S=B&&!!_.clearcoatNormalMap,H=B&&!!_.clearcoatRoughnessMap,ot=Te&&!!_.diffuseRoughnessMap,nt=yt&&!!_.iridescenceMap,gt=yt&&!!_.iridescenceThicknessMap,St=ct&&!!_.sheenColorMap,it=ct&&!!_.sheenRoughnessMap,st=!!_.specularMap,Mt=!!_.specularColorMap,N=!!_.specularIntensityMap,at=ht&&!!_.transmissionMap,et=ht&&!!_.thicknessMap,Et=!!_.gradientMap,Tt=!!_.alphaMap,Rt=_.alphaTest>0,Yt=!!_.alphaHash,pe=!!_.extensions,wt=$n;_.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(wt=i.toneMapping);let Qt=V?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,ue={shaderID:j,shaderType:_.type,shaderName:_.name,vertexShader:At,fragmentShader:z,defines:_.defines,customVertexShaderID:rt,customFragmentShaderID:J,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:W,batching:Jt,batchingColor:Jt&&C._colorsTexture!==null,instancing:ft,instancingColor:ft&&C.instanceColor!==null,instancingMorph:ft&&C.morphTexture!==null,outputColorSpace:lt===null?i.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:_e.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ct,matcap:Bt,envMap:Gt,envMapMode:Gt&&D.mapping,envMapPMREM:V,envMapMaxLod:V?Qt.length-1:null,envMapSize:V?Qt[0].width:null,aoMap:Q,lightMap:ut,bumpMap:vt,normalMap:dt,displacementMap:Nt,emissiveMap:It,normalMapObjectSpace:dt&&_.normalMapType===rd,normalMapTangentSpace:dt&&_.normalMapType===_o,packedNormalMap:dt&&_.normalMapType===_o&&Jx(_.normalMap.format),metalnessMap:Zt,roughnessMap:te,anisotropy:ce,anisotropyMap:mt,clearcoat:B,clearcoatMap:A,clearcoatNormalMap:S,clearcoatRoughnessMap:H,diffuseRoughness:Te,diffuseRoughnessMap:ot,dispersion:Dt,retroreflection:qt,iridescence:yt,iridescenceMap:nt,iridescenceThicknessMap:gt,sheen:ct,sheenColorMap:St,sheenRoughnessMap:it,specularMap:st,specularColorMap:Mt,specularIntensityMap:N,transmission:ht,transmissionMap:at,thicknessMap:et,gradientMap:Et,opaque:_.transparent===!1&&_.blending===hr&&_.alphaToCoverage===!1,alphaMap:Tt,alphaTest:Rt,alphaHash:Yt,combine:_.combine,mapUv:Ct&&u(_.map.channel),aoMapUv:Q&&u(_.aoMap.channel),lightMapUv:ut&&u(_.lightMap.channel),bumpMapUv:vt&&u(_.bumpMap.channel),normalMapUv:dt&&u(_.normalMap.channel),displacementMapUv:Nt&&u(_.displacementMap.channel),emissiveMapUv:It&&u(_.emissiveMap.channel),metalnessMapUv:Zt&&u(_.metalnessMap.channel),roughnessMapUv:te&&u(_.roughnessMap.channel),anisotropyMapUv:mt&&u(_.anisotropyMap.channel),clearcoatMapUv:A&&u(_.clearcoatMap.channel),clearcoatNormalMapUv:S&&u(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&u(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&u(_.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&u(_.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&u(_.iridescenceThicknessMap.channel),sheenColorMapUv:St&&u(_.sheenColorMap.channel),sheenRoughnessMapUv:it&&u(_.sheenRoughnessMap.channel),specularMapUv:st&&u(_.specularMap.channel),specularColorMapUv:Mt&&u(_.specularColorMap.channel),specularIntensityMapUv:N&&u(_.specularIntensityMap.channel),transmissionMapUv:at&&u(_.transmissionMap.channel),thicknessMapUv:et&&u(_.thicknessMap.channel),alphaMapUv:Tt&&u(_.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(dt||ce),vertexNormals:!!P.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!P.attributes.uv&&(Ct||Tt),fog:!!F,useFog:_.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||P.attributes.normal===void 0&&dt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:K,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:pt,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:L.filter(Ut=>Ut.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:wt,decodeVideoTexture:Ct&&_.map.isVideoTexture===!0&&_e.getTransfer(_.map.colorSpace)===Ae,decodeVideoTextureEmissive:It&&_.emissiveMap.isVideoTexture===!0&&_e.getTransfer(_.emissiveMap.colorSpace)===Ae,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ne,flipSided:_.side===We,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:pe&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pe&&_.extensions.multiDraw===!0||Jt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ue.vertexUv1s=l.has(1),ue.vertexUv2s=l.has(2),ue.vertexUv3s=l.has(3),l.clear(),ue}function y(_){let E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(let I in _.defines)E.push(I),E.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(p(E,_),m(E,_),E.push(i.outputColorSpace)),E.push(_.customProgramCacheKey),E.join()}function p(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapPMREM),_.push(E.envMapMaxLod),_.push(E.envMapSize),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.diffuseRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.numSunLights),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numSunLightShadows),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbes),_.push(E.numLightProbeGrids),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function m(_,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function x(_){let E=f[_.type],I;if(E){let w=Ei[E];I=Ed.clone(w.uniforms)}else I=_.uniforms;return I}function M(_,E){let I=h.get(E);return I!==void 0?++I.usedTimes:(I=new $x(i,E,_,s),c.push(I),h.set(E,I)),I}function v(_){if(--_.usedTimes===0){let E=c.indexOf(_);c[E]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function b(_){a.remove(_)}function T(){a.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:x,acquireProgram:M,releaseProgram:v,releaseShaderCache:b,programs:c,dispose:T}}function Qx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function jx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Wd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function qd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function a(f,u,g,y,p,m){let x=i[t];return x===void 0?(x={id:f.id,object:f,geometry:u,material:g,materialVariant:o(f),groupOrder:y,renderOrder:f.renderOrder,z:p,group:m},i[t]=x):(x.id=f.id,x.object=f,x.geometry=u,x.material=g,x.materialVariant=o(f),x.groupOrder=y,x.renderOrder=f.renderOrder,x.z=p,x.group=m),t++,x}function l(f,u,g,y,p,m,x){x.reversedDepth===!0&&(p=-p);let M=a(f,u,g,y,p,m);g.transmission>0?n.push(M):g.transparent===!0?s.push(M):e.push(M)}function c(f,u,g,y,p,m){let x=a(f,u,g,y,p,m);g.transmission>0?n.unshift(x):g.transparent===!0?s.unshift(x):e.unshift(x)}function h(f,u){e.length>1&&e.sort(f||jx),n.length>1&&n.sort(u||Wd),s.length>1&&s.sort(u||Wd)}function d(){for(let f=t,u=i.length;f<u;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function t_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new qd,i.set(n,[o])):s>=r.length?(o=new qd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function e_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new zt};break;case"SpotLight":e={position:new U,direction:new U,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function n_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var i_=0;function s_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function r_(i){let t=new e_,e=n_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let s=new U,r=new Me,o=new Me;function a(c){let h=0,d=0,f=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let u=0,g=0,y=0,p=0,m=0,x=0,M=0,v=0,b=0,T=0,_=0,E=0,I=0,w=0;c.sort(s_);for(let L=0,F=c.length;L<F;L++){let P=c[L],O=P.color,G=P.intensity,D=P.distance,j=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===ss?j=P.shadow.map.texture:j=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=O.r*G,d+=O.g*G,f+=O.b*G;else if(P.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(P.sh.coefficients[W],G);w++}else if(P.isSunLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let q=P.shadow,X=e.get(P);X.shadowIntensity=q.intensity,X.shadowBias=q.bias,X.shadowNormalBias=q.normalBias,X.shadowRadius=q.radius,X.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[g]=X,n.sunShadowMap[g]=j;let pt=q.getViewportCount();for(let At=0;At<pt;At++)n.sunShadowMatrix[y+At]=q.getMatrix(At),n.sunShadowCascade[y+At]=q._cascadeData[At];y+=pt,g++}n.sun[u]=W,u++}else if(P.isDirectionalLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let q=P.shadow,X=e.get(P);X.shadowIntensity=q.intensity,X.shadowBias=q.bias,X.shadowNormalBias=q.normalBias,X.shadowRadius=q.radius,X.shadowMapSize=q.mapSize,n.directionalShadow[p]=X,n.directionalShadowMap[p]=j,n.directionalShadowMatrix[p]=P.shadow.matrix,b++}n.directional[p]=W,p++}else if(P.isSpotLight){let W=t.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(O).multiplyScalar(G),W.distance=D,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,n.spot[x]=W;let q=P.shadow;if(P.map&&(n.spotLightMap[E]=P.map,E++,q.updateMatrices(P),P.castShadow&&I++),n.spotLightMatrix[x]=q.matrix,P.castShadow){let X=e.get(P);X.shadowIntensity=q.intensity,X.shadowBias=q.bias,X.shadowNormalBias=q.normalBias,X.shadowRadius=q.radius,X.shadowMapSize=q.mapSize,n.spotShadow[x]=X,n.spotShadowMap[x]=j,_++}x++}else if(P.isRectAreaLight){let W=t.get(P);W.color.copy(O).multiplyScalar(G),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),n.rectArea[M]=W,M++}else if(P.isPointLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){let q=P.shadow,X=e.get(P);X.shadowIntensity=q.intensity,X.shadowBias=q.bias,X.shadowNormalBias=q.normalBias,X.shadowRadius=q.radius,X.shadowMapSize=q.mapSize,X.shadowCameraNear=q.camera.near,X.shadowCameraFar=q.camera.far,n.pointShadow[m]=X,n.pointShadowMap[m]=j,n.pointShadowMatrix[m]=P.shadow.matrix,T++}n.point[m]=W,m++}else if(P.isHemisphereLight){let W=t.get(P);W.skyColor.copy(P.color).multiplyScalar(G),W.groundColor.copy(P.groundColor).multiplyScalar(G),n.hemi[v]=W,v++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ft.LTC_FLOAT_1,n.rectAreaLTC2=Ft.LTC_FLOAT_2):(n.rectAreaLTC1=Ft.LTC_HALF_1,n.rectAreaLTC2=Ft.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let C=n.hash;(C.sunLength!==u||C.directionalLength!==p||C.pointLength!==m||C.spotLength!==x||C.rectAreaLength!==M||C.hemiLength!==v||C.numSunShadows!==g||C.numDirectionalShadows!==b||C.numPointShadows!==T||C.numSpotShadows!==_||C.numSpotMaps!==E||C.numLightProbes!==w)&&(n.sun.length=u,n.directional.length=p,n.spot.length=x,n.rectArea.length=M,n.point.length=m,n.hemi.length=v,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+E-I,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=w,C.sunLength=u,C.directionalLength=p,C.pointLength=m,C.spotLength=x,C.rectAreaLength=M,C.hemiLength=v,C.numSunShadows=g,C.numDirectionalShadows=b,C.numPointShadows=T,C.numSpotShadows=_,C.numSpotMaps=E,C.numLightProbes=w,n.version=i_++)}function l(c,h){let d=0,f=0,u=0,g=0,y=0,p=0,m=h.matrixWorldInverse;for(let x=0,M=c.length;x<M;x++){let v=c[x];if(v.isSunLight){let b=n.sun[d];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(m),d++}else if(v.isDirectionalLight){let b=n.directional[f];b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),f++}else if(v.isSpotLight){let b=n.spot[g];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),g++}else if(v.isRectAreaLight){let b=n.rectArea[y];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),y++}else if(v.isPointLight){let b=n.point[u];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),u++}else if(v.isHemisphereLight){let b=n.hemi[p];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:n}}function Xd(i){let t=new r_(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){n.push(d)}function l(){t.setup(e),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function o_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Xd(i),t.set(s,[a])):r>=o.length?(a=new Xd(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var a_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,l_=`uniform sampler2D shadow_pass;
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
}`,c_=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],h_=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Yd=new Me,vo=new U,mh=new U;function u_(i,t,e){let n=new ji,s=new xt,r=new xt,o=new Ie,a=new Pa,l=new Ia,c={},h=e.maxTextureSize,d={[Vn]:We,[We]:Vn,[Ne]:Ne},f=new Mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:a_,fragmentShader:l_}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let g=new Ge;g.setAttribute("position",new zn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new oe(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=co;let m=this.type;this.render=function(T,_,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===Fu&&(jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=co);let I=i.getRenderTarget(),w=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),L=i.state;L.setBlending(bs),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let F=m!==this.type;F&&_.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(O=>O.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,O=T.length;P<O;P++){let G=T[P],D=G.shadow;if(D===void 0){jt("WebGLShadowMap:",G,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let j=D.getFrameExtents();s.multiply(j),r.copy(D.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,D.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,D.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(D.camera._reversedDepth=W,D.map===null||F===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===cr){if(G.isPointLight){jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new Hn(s.x,s.y,{format:ss,type:di,minFilter:Tn,magFilter:Tn,generateMipmaps:!1}),D.map.texture.name=G.name+".shadowMap",D.map.depthTexture=new Bi(s.x,s.y,Zn),D.map.depthTexture.name=G.name+".shadowMapDepth",D.map.depthTexture.format=Fi,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=an,D.map.depthTexture.magFilter=an}else G.isPointLight?(D.map=new Mo(s.x),D.map.depthTexture=new Gr(s.x,ui)):(D.map=new Hn(s.x,s.y),D.map.depthTexture=new Bi(s.x,s.y,ui)),D.map.depthTexture.name=G.name+".shadowMap",D.map.depthTexture.format=Fi,this.type===co?(D.map.depthTexture.compareFunction=W?nh:eh,D.map.depthTexture.minFilter=Tn,D.map.depthTexture.magFilter=Tn):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=an,D.map.depthTexture.magFilter=an);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let q=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();G.isPointLight!==!0&&D.updateMatrices(G,E);let X=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:E.layers;for(let pt=0;pt<q;pt++){let At=D.getCamera(pt);if(G.isPointLight){let z=D.camera,rt=D.matrix,J=G.distance||z.far;J!==z.far&&(z.far=J,z.updateProjectionMatrix()),vo.setFromMatrixPosition(G.matrixWorld),z.position.copy(vo),mh.copy(z.position),mh.add(c_[pt]),z.up.copy(h_[pt]),z.lookAt(mh),z.updateMatrixWorld(),rt.makeTranslation(-vo.x,-vo.y,-vo.z),Yd.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),D._frustum.setFromProjectionMatrix(Yd,z.coordinateSystem,z.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)i.setRenderTarget(D.map,pt),i.clear();else{pt===0&&(i.setRenderTarget(D.map),i.clear());let z=D.getViewport(pt);o.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),L.viewport(o)}n=D.getFrustum(pt),v(_,E,At,G,X,this.type)}D.isPointLightShadow!==!0&&this.type===cr&&x(D,E),D.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(I,w,C)};function x(T,_){let E=t.update(y);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,u.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),T.mapPass===null?T.mapPass=new Hn(s.x,s.y,{format:ss,type:di}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(_,null,E,f,y,null),u.uniforms.shadow_pass.value=T.mapPass.texture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(_,null,E,u,y,null)}function M(T,_,E,I){let w=null,C=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)w=C;else if(w=E.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let L=w.uuid,F=_.uuid,P=c[L];P===void 0&&(P={},c[L]=P);let O=P[F];O===void 0&&(O=w.clone(),P[F]=O,_.addEventListener("dispose",b)),w=O}if(w.visible=_.visible,w.wireframe=_.wireframe,I===cr?w.side=_.shadowSide!==null?_.shadowSide:_.side:w.side=_.shadowSide!==null?_.shadowSide:d[_.side],w.alphaMap=_.alphaMap,w.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,w.map=_.map,w.clipShadows=_.clipShadows,w.clippingPlanes=_.clippingPlanes,w.clipIntersection=_.clipIntersection,w.displacementMap=_.displacementMap,w.displacementScale=_.displacementScale,w.displacementBias=_.displacementBias,w.wireframeLinewidth=_.wireframeLinewidth,w.linewidth=_.linewidth,E.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let L=i.properties.get(w);L.light=E}return w}function v(T,_,E,I,w,C){if(T.visible===!1)return;if(T.layers.test(w)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&C===cr)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);let P=t.update(T),O=T.material;if(Array.isArray(O)){let G=P.groups;for(let D=0,j=G.length;D<j;D++){let W=G[D],q=O[W.materialIndex];if(q&&q.visible){let X=M(T,q,I,C);T.onBeforeShadow(i,T,_,E,P,X,W),i.renderBufferDirect(E,null,P,X,T,W),T.onAfterShadow(i,T,_,E,P,X,W)}}}else if(O.visible){let G=M(T,O,I,C);T.onBeforeShadow(i,T,_,E,P,G,null),i.renderBufferDirect(E,null,P,G,T,null),T.onAfterShadow(i,T,_,E,P,G,null)}}let F=T.children;for(let P=0,O=F.length;P<O;P++)v(F[P],_,E,I,w,C)}function b(T){T.target.removeEventListener("dispose",b);for(let E in c){let I=c[E],w=T.target.uuid;w in I&&(I[w].dispose(),delete I[w])}}}function d_(i,t){function e(){let N=!1,at=new Ie,et=null,Et=new Ie(0,0,0,0);return{setMask:function(Tt){et!==Tt&&!N&&(i.colorMask(Tt,Tt,Tt,Tt),et=Tt)},setLocked:function(Tt){N=Tt},setClear:function(Tt,Rt,Yt,pe,wt){wt===!0&&(Tt*=pe,Rt*=pe,Yt*=pe),at.set(Tt,Rt,Yt,pe),Et.equals(at)===!1&&(i.clearColor(Tt,Rt,Yt,pe),Et.copy(at))},reset:function(){N=!1,et=null,Et.set(-1,0,0,0)}}}function n(){let N=!1,at=!1,et=null,Et=null,Tt=null;return{setReversed:function(Rt){if(at!==Rt){let Yt=t.get("EXT_clip_control");Rt?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT),at=Rt;let pe=Tt;Tt=null,this.setClear(pe)}},getReversed:function(){return at},setTest:function(Rt){Rt?K(i.DEPTH_TEST):ft(i.DEPTH_TEST)},setMask:function(Rt){et!==Rt&&!N&&(i.depthMask(Rt),et=Rt)},setFunc:function(Rt){if(at&&(Rt=gd[Rt]),Et!==Rt){switch(Rt){case ca:i.depthFunc(i.NEVER);break;case ha:i.depthFunc(i.ALWAYS);break;case ua:i.depthFunc(i.LESS);break;case Ks:i.depthFunc(i.LEQUAL);break;case da:i.depthFunc(i.EQUAL);break;case fa:i.depthFunc(i.GEQUAL);break;case pa:i.depthFunc(i.GREATER);break;case ma:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Et=Rt}},setLocked:function(Rt){N=Rt},setClear:function(Rt){Tt!==Rt&&(Tt=Rt,at&&(Rt=1-Rt),i.clearDepth(Rt))},reset:function(){N=!1,et=null,Et=null,Tt=null,at=!1}}}function s(){let N=!1,at=null,et=null,Et=null,Tt=null,Rt=null,Yt=null,pe=null,wt=null;return{setTest:function(Qt){N||(Qt?K(i.STENCIL_TEST):ft(i.STENCIL_TEST))},setMask:function(Qt){at!==Qt&&!N&&(i.stencilMask(Qt),at=Qt)},setFunc:function(Qt,ue,Ut){(et!==Qt||Et!==ue||Tt!==Ut)&&(i.stencilFunc(Qt,ue,Ut),et=Qt,Et=ue,Tt=Ut)},setOp:function(Qt,ue,Ut){(Rt!==Qt||Yt!==ue||pe!==Ut)&&(i.stencilOp(Qt,ue,Ut),Rt=Qt,Yt=ue,pe=Ut)},setLocked:function(Qt){N=Qt},setClear:function(Qt){wt!==Qt&&(i.clearStencil(Qt),wt=Qt)},reset:function(){N=!1,at=null,et=null,Et=null,Tt=null,Rt=null,Yt=null,pe=null,wt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},d={},f={},u=new WeakMap,g=[],y=null,p=!1,m=null,x=null,M=null,v=null,b=null,T=null,_=null,E=new zt(0,0,0),I=0,w=!1,C=null,L=null,F=null,P=null,O=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,j=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(W)[1]),D=j>=1):W.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),D=j>=2);let q=null,X={},pt=i.getParameter(i.SCISSOR_BOX),At=i.getParameter(i.VIEWPORT),z=new Ie().fromArray(pt),rt=new Ie().fromArray(At);function J(N,at,et,Et){let Tt=new Uint8Array(4),Rt=i.createTexture();i.bindTexture(N,Rt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Yt=0;Yt<et;Yt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(at,0,i.RGBA,1,1,Et,0,i.RGBA,i.UNSIGNED_BYTE,Tt):i.texImage2D(at+Yt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Tt);return Rt}let lt={};lt[i.TEXTURE_2D]=J(i.TEXTURE_2D,i.TEXTURE_2D,1),lt[i.TEXTURE_CUBE_MAP]=J(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),lt[i.TEXTURE_2D_ARRAY]=J(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),lt[i.TEXTURE_3D]=J(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(i.DEPTH_TEST),o.setFunc(Ks),vt(!1),dt(Dc),K(i.CULL_FACE),Q(bs);function K(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function ft(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Jt(N,at){return f[N]!==at?(i.bindFramebuffer(N,at),f[N]=at,N===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=at),N===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=at),!0):!1}function Ct(N,at){let et=g,Et=!1;if(N){et=u.get(at),et===void 0&&(et=[],u.set(at,et));let Tt=N.textures;if(et.length!==Tt.length||et[0]!==i.COLOR_ATTACHMENT0){for(let Rt=0,Yt=Tt.length;Rt<Yt;Rt++)et[Rt]=i.COLOR_ATTACHMENT0+Rt;et.length=Tt.length,Et=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,Et=!0);Et&&i.drawBuffers(et)}function Bt(N){return y!==N?(i.useProgram(N),y=N,!0):!1}let Gt={[Es]:i.FUNC_ADD,[Bu]:i.FUNC_SUBTRACT,[zu]:i.FUNC_REVERSE_SUBTRACT};Gt[Hu]=i.MIN,Gt[ku]=i.MAX;let V={[Gu]:i.ZERO,[Vu]:i.ONE,[Wu]:i.SRC_COLOR,[zc]:i.SRC_ALPHA,[Ju]:i.SRC_ALPHA_SATURATE,[$u]:i.DST_COLOR,[Xu]:i.DST_ALPHA,[qu]:i.ONE_MINUS_SRC_COLOR,[Hc]:i.ONE_MINUS_SRC_ALPHA,[Zu]:i.ONE_MINUS_DST_COLOR,[Yu]:i.ONE_MINUS_DST_ALPHA,[Ku]:i.CONSTANT_COLOR,[Qu]:i.ONE_MINUS_CONSTANT_COLOR,[ju]:i.CONSTANT_ALPHA,[td]:i.ONE_MINUS_CONSTANT_ALPHA};function Q(N,at,et,Et,Tt,Rt,Yt,pe,wt,Qt){if(N===bs){p===!0&&(ft(i.BLEND),p=!1);return}if(p===!1&&(K(i.BLEND),p=!0),N!==Ou){if(N!==m||Qt!==w){if((x!==Es||b!==Es)&&(i.blendEquation(i.FUNC_ADD),x=Es,b=Es),Qt)switch(N){case hr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fc:i.blendFunc(i.ONE,i.ONE);break;case Oc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ee("WebGLState: Invalid blending: ",N);break}else switch(N){case hr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Oc:ee("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bc:ee("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ee("WebGLState: Invalid blending: ",N);break}M=null,v=null,T=null,_=null,E.set(0,0,0),I=0,m=N,w=Qt}return}Tt=Tt||at,Rt=Rt||et,Yt=Yt||Et,(at!==x||Tt!==b)&&(i.blendEquationSeparate(Gt[at],Gt[Tt]),x=at,b=Tt),(et!==M||Et!==v||Rt!==T||Yt!==_)&&(i.blendFuncSeparate(V[et],V[Et],V[Rt],V[Yt]),M=et,v=Et,T=Rt,_=Yt),(pe.equals(E)===!1||wt!==I)&&(i.blendColor(pe.r,pe.g,pe.b,wt),E.copy(pe),I=wt),m=N,w=!1}function ut(N,at){N.side===Ne?ft(i.CULL_FACE):K(i.CULL_FACE);let et=N.side===We;at&&(et=!et),vt(et),N.blending===hr&&N.transparent===!1?Q(bs):Q(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let Et=N.stencilWrite;a.setTest(Et),Et&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),It(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function vt(N){C!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),C=N)}function dt(N){N!==Du?(K(i.CULL_FACE),N!==L&&(N===Dc?i.cullFace(i.BACK):N===Uu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ft(i.CULL_FACE),L=N}function Nt(N){N!==F&&(D&&i.lineWidth(N),F=N)}function It(N,at,et){N?(K(i.POLYGON_OFFSET_FILL),(P!==at||O!==et)&&(P=at,O=et,o.getReversed()&&(at=-at,et=-et),i.polygonOffset(at,et))):ft(i.POLYGON_OFFSET_FILL)}function Zt(N){N?K(i.SCISSOR_TEST):ft(i.SCISSOR_TEST)}function te(N){N===void 0&&(N=i.TEXTURE0+G-1),q!==N&&(i.activeTexture(N),q=N)}function ce(N,at,et){et===void 0&&(q===null?et=i.TEXTURE0+G-1:et=q);let Et=X[et];Et===void 0&&(Et={type:void 0,texture:void 0},X[et]=Et),(Et.type!==N||Et.texture!==at)&&(q!==et&&(i.activeTexture(et),q=et),i.bindTexture(N,at||lt[N]),Et.type=N,Et.texture=at)}function B(){let N=X[q];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Te(){try{i.compressedTexImage2D(...arguments)}catch(N){ee("WebGLState:",N)}}function Dt(){try{i.compressedTexImage3D(...arguments)}catch(N){ee("WebGLState:",N)}}function qt(){try{i.texSubImage2D(...arguments)}catch(N){ee("WebGLState:",N)}}function yt(){try{i.texSubImage3D(...arguments)}catch(N){ee("WebGLState:",N)}}function ct(){try{i.compressedTexSubImage2D(...arguments)}catch(N){ee("WebGLState:",N)}}function ht(){try{i.compressedTexSubImage3D(...arguments)}catch(N){ee("WebGLState:",N)}}function mt(){try{i.texStorage2D(...arguments)}catch(N){ee("WebGLState:",N)}}function A(){try{i.texStorage3D(...arguments)}catch(N){ee("WebGLState:",N)}}function S(){try{i.texImage2D(...arguments)}catch(N){ee("WebGLState:",N)}}function H(){try{i.texImage3D(...arguments)}catch(N){ee("WebGLState:",N)}}function ot(N){return d[N]!==void 0?d[N]:i.getParameter(N)}function nt(N,at){d[N]!==at&&(i.pixelStorei(N,at),d[N]=at)}function gt(N){z.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),z.copy(N))}function St(N){rt.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),rt.copy(N))}function it(N,at){let et=c.get(at);et===void 0&&(et=new WeakMap,c.set(at,et));let Et=et.get(N);Et===void 0&&(Et=i.getUniformBlockIndex(at,N.name),i.uniformBlockBinding(at,Et,Et),et.set(N,Et))}function st(N,at,et){let Tt=c.get(at).get(N);l[Tt]!==et&&(i.bindBufferBase(i.UNIFORM_BUFFER,Tt,et),l[Tt]=et)}function Mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},q=null,X={},f={},l={},u=new WeakMap,g=[],y=null,p=!1,m=null,x=null,M=null,v=null,b=null,T=null,_=null,E=new zt(0,0,0),I=0,w=!1,C=null,L=null,F=null,P=null,O=null,z.set(0,0,i.canvas.width,i.canvas.height),rt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:K,disable:ft,bindFramebuffer:Jt,drawBuffers:Ct,useProgram:Bt,setBlending:Q,setMaterial:ut,setFlipSided:vt,setCullFace:dt,setLineWidth:Nt,setPolygonOffset:It,setScissorTest:Zt,activeTexture:te,bindTexture:ce,unbindTexture:B,compressedTexImage2D:Te,compressedTexImage3D:Dt,texImage2D:S,texImage3D:H,pixelStorei:nt,getParameter:ot,updateUBOMapping:it,uniformBlockBinding:st,texStorage2D:mt,texStorage3D:A,texSubImage2D:qt,texSubImage3D:yt,compressedTexSubImage2D:ct,compressedTexSubImage3D:ht,scissor:gt,viewport:St,reset:Mt}}function f_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xt,h=new WeakMap,d=new Set,f,u=new WeakMap,g=new Set,y=new FinalizationRegistry(A=>g.delete(A)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,S){return p?new OffscreenCanvas(A,S):js("canvas")}function x(A,S,H){let ot=1,nt=mt(A);if((nt.width>H||nt.height>H)&&(ot=H/Math.max(nt.width,nt.height)),ot<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let gt=Math.floor(ot*nt.width),St=Math.floor(ot*nt.height);f===void 0&&(f=m(gt,St));let it=S?m(gt,St):f;return it.width=gt,it.height=St,it.getContext("2d").drawImage(A,0,0,gt,St),jt("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+gt+"x"+St+")."),it}else return"data"in A&&jt("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),A;return A}function M(A){return A.generateMipmaps}function v(A){i.generateMipmap(A)}function b(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(A,S,H,ot,nt,gt=!1){if(A!==null){if(i[A]!==void 0)return i[A];jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let St;ot&&(St=t.get("EXT_texture_norm16"),St||jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=S;if(S===i.RED&&(H===i.FLOAT&&(it=i.R32F),H===i.HALF_FLOAT&&(it=i.R16F),H===i.UNSIGNED_BYTE&&(it=i.R8),H===i.UNSIGNED_SHORT&&St&&(it=St.R16_EXT),H===i.SHORT&&St&&(it=St.R16_SNORM_EXT)),S===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(it=i.R8UI),H===i.UNSIGNED_SHORT&&(it=i.R16UI),H===i.UNSIGNED_INT&&(it=i.R32UI),H===i.BYTE&&(it=i.R8I),H===i.SHORT&&(it=i.R16I),H===i.INT&&(it=i.R32I)),S===i.RG&&(H===i.FLOAT&&(it=i.RG32F),H===i.HALF_FLOAT&&(it=i.RG16F),H===i.UNSIGNED_BYTE&&(it=i.RG8),H===i.UNSIGNED_SHORT&&St&&(it=St.RG16_EXT),H===i.SHORT&&St&&(it=St.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(it=i.RG8UI),H===i.UNSIGNED_SHORT&&(it=i.RG16UI),H===i.UNSIGNED_INT&&(it=i.RG32UI),H===i.BYTE&&(it=i.RG8I),H===i.SHORT&&(it=i.RG16I),H===i.INT&&(it=i.RG32I)),S===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(it=i.RGB8UI),H===i.UNSIGNED_SHORT&&(it=i.RGB16UI),H===i.UNSIGNED_INT&&(it=i.RGB32UI),H===i.BYTE&&(it=i.RGB8I),H===i.SHORT&&(it=i.RGB16I),H===i.INT&&(it=i.RGB32I)),S===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),H===i.UNSIGNED_INT&&(it=i.RGBA32UI),H===i.BYTE&&(it=i.RGBA8I),H===i.SHORT&&(it=i.RGBA16I),H===i.INT&&(it=i.RGBA32I)),S===i.RGB&&(H===i.UNSIGNED_SHORT&&St&&(it=St.RGB16_EXT),H===i.SHORT&&St&&(it=St.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(it=i.R11F_G11F_B10F)),S===i.RGBA){let st=gt?Dr:_e.getTransfer(nt);H===i.FLOAT&&(it=i.RGBA32F),H===i.HALF_FLOAT&&(it=i.RGBA16F),H===i.UNSIGNED_BYTE&&(it=st===Ae?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&St&&(it=St.RGBA16_EXT),H===i.SHORT&&St&&(it=St.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function _(A,S){let H;return A?S===null||S===ui||S===Ts?H=i.DEPTH24_STENCIL8:S===Zn?H=i.DEPTH32F_STENCIL8:S===dr&&(H=i.DEPTH24_STENCIL8,jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ui||S===Ts?H=i.DEPTH_COMPONENT24:S===Zn?H=i.DEPTH_COMPONENT32F:S===dr&&(H=i.DEPTH_COMPONENT16),H}function E(A,S){return M(A)===!0||A.isFramebufferTexture&&A.minFilter!==an&&A.minFilter!==Tn?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function I(A){let S=new WeakRef(A);n.get(A).__ref=S,g.add(S),y.register(A,S,S)}function w(A){let S=n.get(A).__ref;S!==void 0&&(g.delete(S),y.unregister(S))}function C(A){F(A.target)}function L(A){P(A.target)}function F(A){A.removeEventListener("dispose",C),w(A),G(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&d.delete(A)}function P(A){A.removeEventListener("dispose",L),w(A),j(A)}function O(){for(let A of g){let S=A.deref();S!==void 0&&(S.isRenderTarget===!0?P(S):F(S))}g.clear(),d.clear()}function G(A){let S=n.get(A);if(S.__webglInit===void 0)return;let H=A.source,ot=u.get(H);if(ot){let nt=ot[S.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&D(A),Object.keys(ot).length===0&&u.delete(H)}n.remove(A)}function D(A){let S=n.get(A);i.deleteTexture(S.__webglTexture);let H=A.source,ot=u.get(H);delete ot[S.__cacheKey],o.memory.textures--}function j(A){let S=n.get(A);S.__depthDisposeCallback&&S.__depthDisposeCallback();let H=A.depthTexture;if(H&&H.renderTarget===A&&F(H),A.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(S.__webglFramebuffer[nt]))for(let gt=0;gt<S.__webglFramebuffer[nt].length;gt++)i.deleteFramebuffer(S.__webglFramebuffer[nt][gt]);else i.deleteFramebuffer(S.__webglFramebuffer[nt]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[nt])}else{if(Array.isArray(S.__webglFramebuffer))for(let nt=0;nt<S.__webglFramebuffer.length;nt++)i.deleteFramebuffer(S.__webglFramebuffer[nt]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let nt=0;nt<S.__webglColorRenderbuffer.length;nt++)S.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[nt]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ot=A.textures;for(let nt=0,gt=ot.length;nt<gt;nt++){let St=n.get(ot[nt]);St.__webglTexture&&(i.deleteTexture(St.__webglTexture),o.memory.textures--),n.remove(ot[nt])}n.remove(A)}let W=0;function q(){W=0}function X(){return W}function pt(A){W=A}function At(){let A=W;return A>=s.maxTextures&&jt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,A}function z(A){let S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.mipmapsAutoUpdate),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function rt(A,S){let H=n.get(A);if(A.isVideoTexture&&ct(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&H.__version!==A.version){let ot=A.image;if(ot===null)jt("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)jt("WebGLRenderer: Texture marked for update but image is incomplete");else{ut(H,A,S);return}}else A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+S)}function J(A,S){let H=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){ut(H,A,S);return}else A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+S)}function lt(A,S){let H=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){ut(H,A,S);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+S)}function K(A,S){let H=n.get(A);if(A.version>0&&H.__version!==A.version){vt(H,A,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+S)}let ft={[wn]:i.REPEAT,[vi]:i.CLAMP_TO_EDGE,[ga]:i.MIRRORED_REPEAT},Jt={[an]:i.NEAREST,[id]:i.NEAREST_MIPMAP_NEAREST,[ho]:i.NEAREST_MIPMAP_LINEAR,[Tn]:i.LINEAR,[$a]:i.LINEAR_MIPMAP_NEAREST,[Hi]:i.LINEAR_MIPMAP_LINEAR},Ct={[ad]:i.NEVER,[ih]:i.ALWAYS,[ld]:i.LESS,[eh]:i.LEQUAL,[cd]:i.EQUAL,[nh]:i.GEQUAL,[hd]:i.GREATER,[ud]:i.NOTEQUAL};function Bt(A,S){if(S.type===Zn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Tn||S.magFilter===$a||S.magFilter===ho||S.magFilter===Hi||S.minFilter===Tn||S.minFilter===$a||S.minFilter===ho||S.minFilter===Hi)&&jt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,ft[S.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,ft[S.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,ft[S.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Jt[S.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Jt[S.minFilter]),S.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Ct[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===an||S.minFilter!==ho&&S.minFilter!==Hi||S.type===Zn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Gt(A,S){let H=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",C),I(S));let ot=S.source,nt=u.get(ot);nt===void 0&&(nt={},u.set(ot,nt));let gt=z(S);if(gt!==A.__cacheKey){nt[gt]===void 0&&(nt[gt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),nt[gt].usedTimes++;let St=nt[A.__cacheKey];St!==void 0&&(nt[A.__cacheKey].usedTimes--,St.usedTimes===0&&D(S)),A.__cacheKey=gt,A.__webglTexture=nt[gt].texture}return H}function V(A,S,H){return Math.floor(Math.floor(A/H)/S)}function Q(A,S,H,ot){let gt=A.updateRanges;if(gt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,H,ot,S.data);else{gt.sort((N,at)=>N.start-at.start);let St=0;for(let N=1;N<gt.length;N++){let at=gt[St],et=gt[N],Et=at.start+at.count,Tt=V(et.start,S.width,4),Rt=V(at.start,S.width,4);et.start<=Et+1&&Tt===Rt&&V(et.start+et.count-1,S.width,4)===Tt?at.count=Math.max(at.count,et.start+et.count-at.start):(++St,gt[St]=et)}gt.length=St+1;let it=e.getParameter(i.UNPACK_ROW_LENGTH),st=e.getParameter(i.UNPACK_SKIP_PIXELS),Mt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let N=0,at=gt.length;N<at;N++){let et=gt[N],Et=Math.floor(et.start/4),Tt=Math.ceil(et.count/4),Rt=Et%S.width,Yt=Math.floor(Et/S.width),pe=Tt,wt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Rt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Yt),e.texSubImage2D(i.TEXTURE_2D,0,Rt,Yt,pe,wt,H,ot,S.data)}A.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,it),e.pixelStorei(i.UNPACK_SKIP_PIXELS,st),e.pixelStorei(i.UNPACK_SKIP_ROWS,Mt)}}function ut(A,S,H){let ot=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ot=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ot=i.TEXTURE_3D);let nt=Gt(A,S),gt=S.source;e.bindTexture(ot,A.__webglTexture,i.TEXTURE0+H);let St=n.get(gt);if(gt.version!==St.__version||nt===!0){if(e.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let wt=_e.getPrimaries(_e.workingColorSpace),Qt=S.colorSpace===pi?null:_e.getPrimaries(S.colorSpace),ue=S.colorSpace===pi||wt===Qt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let st=x(S.image,!1,s.maxTextureSize);st=ht(S,st);let Mt=r.convert(S.format,S.colorSpace),N=r.convert(S.type),at=T(S.internalFormat,Mt,N,S.normalized,S.colorSpace,S.isVideoTexture);Bt(ot,S);let et,Et=S.mipmaps,Tt=S.isVideoTexture!==!0,Rt=St.__version===void 0||nt===!0,Yt=gt.dataReady,pe=E(S,st);if(S.isDepthTexture)at=_(S.format===ki,S.type),Rt&&(Tt?e.texStorage2D(i.TEXTURE_2D,1,at,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,at,st.width,st.height,0,Mt,N,null));else if(S.isDataTexture)if(Et.length>0){Tt&&Rt&&e.texStorage2D(i.TEXTURE_2D,pe,at,Et[0].width,Et[0].height);for(let wt=0,Qt=Et.length;wt<Qt;wt++)et=Et[wt],Tt?Yt&&e.texSubImage2D(i.TEXTURE_2D,wt,0,0,et.width,et.height,Mt,N,et.data):e.texImage2D(i.TEXTURE_2D,wt,at,et.width,et.height,0,Mt,N,et.data);S.generateMipmaps=!1}else Tt?(Rt&&e.texStorage2D(i.TEXTURE_2D,pe,at,st.width,st.height),Yt&&Q(S,st,Mt,N)):e.texImage2D(i.TEXTURE_2D,0,at,st.width,st.height,0,Mt,N,st.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Tt&&Rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,pe,at,Et[0].width,Et[0].height,st.depth);for(let wt=0,Qt=Et.length;wt<Qt;wt++)if(et=Et[wt],S.format!==fi)if(Mt!==null)if(Tt){if(Yt)if(S.layerUpdates.size>0){let ue=fh(et.width,et.height,S.format,S.type);for(let Ut of S.layerUpdates){let Re=et.data.subarray(Ut*ue/et.data.BYTES_PER_ELEMENT,(Ut+1)*ue/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,wt,0,0,Ut,et.width,et.height,1,Mt,Re)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,wt,0,0,0,et.width,et.height,st.depth,Mt,et.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,wt,at,et.width,et.height,st.depth,0,et.data,0,0);else jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Tt?Yt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,wt,0,0,0,et.width,et.height,st.depth,Mt,N,et.data):e.texImage3D(i.TEXTURE_2D_ARRAY,wt,at,et.width,et.height,st.depth,0,Mt,N,et.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Tt&&Rt&&e.texStorage2D(i.TEXTURE_2D,pe,at,Et[0].width,Et[0].height);for(let wt=0,Qt=Et.length;wt<Qt;wt++)et=Et[wt],S.format!==fi?Mt!==null?Tt?Yt&&e.compressedTexSubImage2D(i.TEXTURE_2D,wt,0,0,et.width,et.height,Mt,et.data):e.compressedTexImage2D(i.TEXTURE_2D,wt,at,et.width,et.height,0,et.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Tt?Yt&&e.texSubImage2D(i.TEXTURE_2D,wt,0,0,et.width,et.height,Mt,N,et.data):e.texImage2D(i.TEXTURE_2D,wt,at,et.width,et.height,0,Mt,N,et.data)}else if(S.isDataArrayTexture)if(Tt){if(Rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,pe,at,st.width,st.height,st.depth),Yt)if(S.layerUpdates.size>0){let wt=fh(st.width,st.height,S.format,S.type);for(let Qt of S.layerUpdates){let ue=st.data.subarray(Qt*wt/st.data.BYTES_PER_ELEMENT,(Qt+1)*wt/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Qt,st.width,st.height,1,Mt,N,ue)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,Mt,N,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,at,st.width,st.height,st.depth,0,Mt,N,st.data);else if(S.isData3DTexture)Tt?(Rt&&e.texStorage3D(i.TEXTURE_3D,pe,at,st.width,st.height,st.depth),Yt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,Mt,N,st.data)):e.texImage3D(i.TEXTURE_3D,0,at,st.width,st.height,st.depth,0,Mt,N,st.data);else if(S.isFramebufferTexture){if(Rt)if(Tt)e.texStorage2D(i.TEXTURE_2D,pe,at,st.width,st.height);else{let wt=st.width,Qt=st.height;for(let ue=0;ue<pe;ue++)e.texImage2D(i.TEXTURE_2D,ue,at,wt,Qt,0,Mt,N,null),wt>>=1,Qt>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let wt=i.canvas;if(wt.hasAttribute("layoutsubtree")||wt.setAttribute("layoutsubtree","true"),st.parentNode!==wt){wt.appendChild(st),d.add(S),wt.onpaint=Qt=>{let ue=Qt.changedElements;for(let Ut of d)ue.includes(Ut.image)&&(Ut.needsUpdate=!0)},wt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,st);else{let ue=i.RGBA,Ut=i.RGBA,Re=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ue,Ut,Re,st)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Et.length>0){if(Tt&&Rt){let wt=mt(Et[0]);e.texStorage2D(i.TEXTURE_2D,pe,at,wt.width,wt.height)}for(let wt=0,Qt=Et.length;wt<Qt;wt++)et=Et[wt],Tt?Yt&&e.texSubImage2D(i.TEXTURE_2D,wt,0,0,Mt,N,et):e.texImage2D(i.TEXTURE_2D,wt,at,Mt,N,et);S.generateMipmaps=!1}else if(Tt){if(Rt){let wt=mt(st);e.texStorage2D(i.TEXTURE_2D,pe,at,wt.width,wt.height)}Yt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt,N,st)}else e.texImage2D(i.TEXTURE_2D,0,at,Mt,N,st);M(S)&&S.mipmapsAutoUpdate===!0&&v(ot),St.__version=gt.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function vt(A,S,H){if(S.image.length!==6)return;let ot=Gt(A,S),nt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+H);let gt=n.get(nt);if(nt.version!==gt.__version||ot===!0){e.activeTexture(i.TEXTURE0+H);let St=_e.getPrimaries(_e.workingColorSpace),it=S.colorSpace===pi?null:_e.getPrimaries(S.colorSpace),st=S.colorSpace===pi||St===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let Mt=S.isCompressedTexture||S.image[0].isCompressedTexture,N=S.image[0]&&S.image[0].isDataTexture,at=[];for(let Ut=0;Ut<6;Ut++)!Mt&&!N?at[Ut]=x(S.image[Ut],!0,s.maxCubemapSize):at[Ut]=N?S.image[Ut].image:S.image[Ut],at[Ut]=ht(S,at[Ut]);let et=at[0],Et=r.convert(S.format,S.colorSpace),Tt=r.convert(S.type),Rt=T(S.internalFormat,Et,Tt,S.normalized,S.colorSpace),Yt=S.isVideoTexture!==!0,pe=gt.__version===void 0||ot===!0,wt=nt.dataReady,Qt=E(S,et);Bt(i.TEXTURE_CUBE_MAP,S);let ue;if(S.isDepthTexture){if(Rt=_(S.format===ki,S.type),pe)if(Yt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Rt,et.width,et.height);else for(let Ut=0;Ut<6;Ut++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,Rt,et.width,et.height,0,Et,Tt,null)}else if(Mt){Yt&&pe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Qt,Rt,et.width,et.height);for(let Ut=0;Ut<6;Ut++){ue=at[Ut].mipmaps;for(let Re=0;Re<ue.length;Re++){let sn=ue[Re];S.format!==fi?Et!==null?Yt?wt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Re,0,0,sn.width,sn.height,Et,sn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Re,Rt,sn.width,sn.height,0,sn.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Re,0,0,sn.width,sn.height,Et,Tt,sn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Re,Rt,sn.width,sn.height,0,Et,Tt,sn.data)}}}else{if(ue=S.mipmaps,Yt&&pe){ue.length>0&&Qt++;let Ut=mt(at[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Qt,Rt,Ut.width,Ut.height)}for(let Ut=0;Ut<6;Ut++)if(N){Yt?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,0,0,at[Ut].width,at[Ut].height,Et,Tt,at[Ut].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,Rt,at[Ut].width,at[Ut].height,0,Et,Tt,at[Ut].data);for(let Re=0;Re<ue.length;Re++){let Wi=ue[Re].image[Ut].image;Yt?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Re+1,0,0,Wi.width,Wi.height,Et,Tt,Wi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Re+1,Rt,Wi.width,Wi.height,0,Et,Tt,Wi.data)}}else{Yt?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,0,0,Et,Tt,at[Ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,Rt,Et,Tt,at[Ut]);for(let Re=0;Re<ue.length;Re++){let sn=ue[Re];Yt?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Re+1,0,0,Et,Tt,sn.image[Ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Re+1,Rt,Et,Tt,sn.image[Ut])}}}M(S)&&S.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),gt.__version=nt.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function dt(A,S,H,ot,nt,gt){let St=r.convert(H.format,H.colorSpace),it=r.convert(H.type),st=T(H.internalFormat,St,it,H.normalized,H.colorSpace),Mt=n.get(S),N=n.get(H);if(N.__renderTarget=S,!Mt.__hasExternalTextures){let at=Math.max(1,S.width>>gt),et=Math.max(1,S.height>>gt);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,gt,st,at,et,S.depth,0,St,it,null):e.texImage2D(nt,gt,st,at,et,0,St,it,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),yt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,nt,N.__webglTexture,0,qt(S)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ot,nt,N.__webglTexture,gt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Nt(A,S,H){if(i.bindRenderbuffer(i.RENDERBUFFER,A),S.depthBuffer){let ot=S.depthTexture,nt=ot&&ot.isDepthTexture?ot.type:null,gt=_(S.stencilBuffer,nt),St=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;yt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qt(S),gt,S.width,S.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,qt(S),gt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,gt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,A)}else{let ot=S.textures;for(let nt=0;nt<ot.length;nt++){let gt=ot[nt],St=r.convert(gt.format,gt.colorSpace),it=r.convert(gt.type),st=T(gt.internalFormat,St,it,gt.normalized,gt.colorSpace);yt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qt(S),st,S.width,S.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,qt(S),st,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,st,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function It(A,S,H){let ot=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=n.get(S.depthTexture);nt.__renderTarget=S;let gt=ot?S.depthTexture.image[0]:S.depthTexture.image;(!nt.__webglTexture||gt.width!==S.width||gt.height!==S.height)&&(gt.width=S.width,gt.height=S.height,S.depthTexture.needsUpdate=!0),ot?K(S.depthTexture,0):rt(S.depthTexture,0);let St=nt.__webglTexture,it=qt(S),st=ot?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,Mt=S.depthTexture.format===ki?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Fi)yt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Mt,st,St,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,Mt,st,St,0);else if(S.depthTexture.format===ki)yt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Mt,st,St,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,Mt,st,St,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Zt(A){let S=n.get(A),H=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){let ot=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ot){let nt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ot.removeEventListener("dispose",nt)};ot.addEventListener("dispose",nt),S.__depthDisposeCallback=nt}S.__boundDepthTexture=ot}if(A.depthTexture&&!S.__autoAllocateDepthBuffer)if(H)for(let ot=0;ot<6;ot++)It(S.__webglFramebuffer[ot],A,ot);else A.texture.mipmaps.length>0?It(S.__webglFramebuffer[0],A,0):It(S.__webglFramebuffer,A,0);else if(H){S.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ot]),S.__webglDepthbuffer[ot]===void 0)S.__webglDepthbuffer[ot]=i.createRenderbuffer(),Nt(S.__webglDepthbuffer[ot],A,!1);else{let nt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=S.__webglDepthbuffer[ot];i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,gt)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Nt(S.__webglDepthbuffer,A,!1);else{let nt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,gt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function te(A,S,H){let ot=n.get(A);S!==void 0&&dt(ot.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Zt(A)}function ce(A){let S=A.texture,H=n.get(A),ot=n.get(S);A.addEventListener("dispose",L),I(A);let nt=A.textures,gt=A.isWebGLCubeRenderTarget===!0,St=nt.length>1;if(St||(ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture()),ot.__version=S.version,o.memory.textures++),gt){H.__webglFramebuffer=[];for(let it=0;it<6;it++)if(S.mipmaps.length>0){H.__webglFramebuffer[it]=[];for(let st=0;st<S.mipmaps.length;st++)H.__webglFramebuffer[it][st]=i.createFramebuffer()}else H.__webglFramebuffer[it]=i.createFramebuffer()}else{if(S.mipmaps.length>0){H.__webglFramebuffer=[];for(let it=0;it<S.mipmaps.length;it++)H.__webglFramebuffer[it]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(St)for(let it=0,st=nt.length;it<st;it++){let Mt=n.get(nt[it]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&yt(A)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let it=0;it<nt.length;it++){let st=nt[it];H.__webglColorRenderbuffer[it]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[it]);let Mt=r.convert(st.format,st.colorSpace),N=r.convert(st.type),at=T(st.internalFormat,Mt,N,st.normalized,st.colorSpace,A.isXRRenderTarget===!0),et=qt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,et,at,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,H.__webglColorRenderbuffer[it])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Nt(H.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(gt){e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture),Bt(i.TEXTURE_CUBE_MAP,S);for(let it=0;it<6;it++)if(S.mipmaps.length>0)for(let st=0;st<S.mipmaps.length;st++)dt(H.__webglFramebuffer[it][st],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,st);else dt(H.__webglFramebuffer[it],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);M(S)?v(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(St){for(let it=0,st=nt.length;it<st;it++){let Mt=nt[it],N=n.get(Mt),at=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(at=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(at,N.__webglTexture),Bt(at,Mt),dt(H.__webglFramebuffer,A,Mt,i.COLOR_ATTACHMENT0+it,at,0),M(Mt)&&v(at)}e.unbindTexture()}else{let it=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(it=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,ot.__webglTexture),Bt(it,S),S.mipmaps.length>0)for(let st=0;st<S.mipmaps.length;st++)dt(H.__webglFramebuffer[st],A,S,i.COLOR_ATTACHMENT0,it,st);else dt(H.__webglFramebuffer,A,S,i.COLOR_ATTACHMENT0,it,0);M(S)?v(it):S.mipmaps.length>0&&i.texParameteri(it,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&Zt(A)}function B(A){let S=A.textures;for(let H=0,ot=S.length;H<ot;H++){let nt=S[H];if(M(nt)&&nt.mipmapsAutoUpdate===!0){let gt=b(A),St=n.get(nt).__webglTexture;e.bindTexture(gt,St),v(gt),e.unbindTexture()}}}let Te=[];function Dt(A){if(A.samples>0){if(yt(A)===!1){let S=A.textures,H=A.width,ot=A.height,nt=i.COLOR_BUFFER_BIT,gt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(A),it=S.length>1;if(it)for(let Mt=0;Mt<S.length;Mt++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Mt=0;Mt<S.length;Mt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),it){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[Mt]);let N=n.get(S[Mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,N,0)}i.blitFramebuffer(0,0,H,ot,0,0,H,ot,nt,i.NEAREST),l===!0&&(Te.length=0,Te.push(i.COLOR_ATTACHMENT0+Mt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Te.push(gt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Te))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),it)for(let Mt=0;Mt<S.length;Mt++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,St.__webglColorRenderbuffer[Mt]);let N=n.get(S[Mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,N,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let S=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function qt(A){return Math.min(s.maxSamples,A.samples)}function yt(A){let S=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ct(A){let S=o.render.frame;h.get(A)!==S&&(h.set(A,S),A.update())}function ht(A,S){let H=A.colorSpace,ot=A.format,nt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||H!==Nr&&H!==pi&&(_e.getTransfer(H)===Ae?(ot!==fi||nt!==Ln)&&jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ee("WebGLTextures: Unsupported texture color space:",H)),S}function mt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=At,this.resetTextureUnits=q,this.getTextureUnits=X,this.setTextureUnits=pt,this.setTexture2D=rt,this.setTexture2DArray=J,this.setTexture3D=lt,this.setTextureCube=K,this.rebindTextures=te,this.setupRenderTarget=ce,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Dt,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=yt,this.dispose=O}function p_(i,t){function e(n,s=pi){let r,o=_e.getTransfer(s);if(n===Ln)return i.UNSIGNED_BYTE;if(n===Ja)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ka)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Kc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Qc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Zc)return i.BYTE;if(n===Jc)return i.SHORT;if(n===dr)return i.UNSIGNED_SHORT;if(n===Za)return i.INT;if(n===ui)return i.UNSIGNED_INT;if(n===Zn)return i.FLOAT;if(n===di)return i.HALF_FLOAT;if(n===jc)return i.ALPHA;if(n===th)return i.RGB;if(n===fi)return i.RGBA;if(n===Fi)return i.DEPTH_COMPONENT;if(n===ki)return i.DEPTH_STENCIL;if(n===Qa)return i.RED;if(n===ja)return i.RED_INTEGER;if(n===ss)return i.RG;if(n===tl)return i.RG_INTEGER;if(n===el)return i.RGBA_INTEGER;if(n===uo||n===fo||n===po||n===mo)if(o===Ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===uo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===uo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===mo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===nl||n===il||n===sl||n===rl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===nl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===il)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===sl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===rl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ol||n===al||n===ll||n===cl||n===hl||n===go||n===ul)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ol||n===al)return o===Ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ll)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===cl)return r.COMPRESSED_R11_EAC;if(n===hl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===go)return r.COMPRESSED_RG11_EAC;if(n===ul)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===dl||n===fl||n===pl||n===ml||n===gl||n===xl||n===_l||n===vl||n===yl||n===Ml||n===Sl||n===bl||n===El||n===wl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===dl)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fl)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===pl)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ml)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===gl)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xl)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_l)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vl)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yl)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ml)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sl)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bl)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===El)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wl)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Tl||n===Al||n===Rl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Tl)return o===Ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Al)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Rl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Cl||n===Pl||n===xo||n===Il)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Cl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Pl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Il)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ts?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var m_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,g_=`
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

}`,Sh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Vr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Mn({vertexShader:m_,fragmentShader:g_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new oe(new Se(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bh=class extends yi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,g=null,y=typeof XRWebGLBinding<"u",p=new Sh,m={},x=e.getContextAttributes(),M=null,v=null,b=[],T=[],_=new xt,E=null,I=null,w=new un;w.viewport=new Ie;let C=new un;C.viewport=new Ie;let L=[w,C],F=new Va,P=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let rt=b[z];return rt===void 0&&(rt=new ir,b[z]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(z){let rt=b[z];return rt===void 0&&(rt=new ir,b[z]=rt),rt.getGripSpace()},this.getHand=function(z){let rt=b[z];return rt===void 0&&(rt=new ir,b[z]=rt),rt.getHandSpace()};function G(z){let rt=T.indexOf(z.inputSource);if(rt===-1)return;let J=b[rt];J!==void 0&&(J.update(z.inputSource,z.frame,c||o),J.dispatchEvent({type:z.type,data:z.inputSource}))}function D(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",j);for(let z=0;z<b.length;z++){let rt=T[z];rt!==null&&(T[z]=null,b[z].disconnect(rt))}P=null,O=null,p.reset();for(let z in m)delete m[z];if(t.setRenderTarget(M),u=null,f=null,d=null,s=null,v=null,At.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(_.width,_.height,!1),I!==null){let z=I.camera;z.fov=I.fov,z.zoom=I.zoom,z.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,n.isPresenting===!0&&jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",D),s.addEventListener("inputsourceschange",j),x.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,lt=null,K=null;x.depth&&(K=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=x.stencil?ki:Fi,lt=x.stencil?Ts:ui);let ft={colorFormat:e.RGBA8,depthFormat:K,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(ft),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Hn(f.textureWidth,f.textureHeight,{format:fi,type:Ln,depthTexture:new Bi(f.textureWidth,f.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let J={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,J),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new Hn(u.framebufferWidth,u.framebufferHeight,{format:fi,type:Ln,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),At.setContext(s),At.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function j(z){for(let rt=0;rt<z.removed.length;rt++){let J=z.removed[rt],lt=T.indexOf(J);lt>=0&&(T[lt]=null,b[lt].disconnect(J))}for(let rt=0;rt<z.added.length;rt++){let J=z.added[rt],lt=T.indexOf(J);if(lt===-1){for(let ft=0;ft<b.length;ft++)if(ft>=T.length){T.push(J),lt=ft;break}else if(T[ft]===null){T[ft]=J,lt=ft;break}if(lt===-1)break}let K=b[lt];K&&K.connect(J)}}function W(z,rt){rt===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(rt.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let rt=z.near,J=z.far;p.texture!==null&&(p.depthNear>0&&(rt=p.depthNear),p.depthFar>0&&(J=p.depthFar)),F.near=C.near=w.near=rt,F.far=C.far=w.far=J,(P!==F.near||O!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),P=F.near,O=F.far),F.layers.mask=z.layers.mask|6,w.layers.mask=F.layers.mask&-5,C.layers.mask=F.layers.mask&-3;let lt=z.parent,K=F.cameras;W(F,lt);for(let ft=0;ft<K.length;ft++)W(K[ft],lt);F.projectionMatrix.copy(w.projectionMatrix),F.projectionMatrixInverse.copy(w.projectionMatrixInverse),I===null&&z.isPerspectiveCamera&&(I={camera:z,fov:z.fov,zoom:z.zoom}),q(z,F,lt)};function q(z,rt,J){J===null?z.matrix.copy(rt.matrixWorld):(z.matrix.copy(J.matrixWorld),z.matrix.invert(),z.matrix.multiply(rt.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(rt.projectionMatrix),z.projectionMatrixInverse.copy(rt.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=er*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(z){l=z,f!==null&&(f.fixedFoveation=z),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(F)},this.getCameraTexture=function(z){return m[z]};let X=null;function pt(z,rt){if(h=rt.getViewerPose(c||o),g=rt,h!==null){let J=h.views;u!==null&&(t.setRenderTargetFramebuffer(v,u.framebuffer),t.setRenderTarget(v));let lt=!1;J.length!==F.cameras.length&&(F.cameras.length=0,lt=!0);for(let Ct=0;Ct<J.length;Ct++){let Bt=J[Ct],Gt=null;if(u!==null)Gt=u.getViewport(Bt);else{let Q=d.getViewSubImage(f,Bt);Gt=Q.viewport,Ct===0&&(t.setRenderTargetTextures(v,Q.colorTexture,Q.depthStencilTexture),t.setRenderTarget(v))}let V=L[Ct];V===void 0&&(V=new un,V.layers.enable(Ct),V.viewport=new Ie,L[Ct]=V),V.matrix.fromArray(Bt.transform.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale),V.projectionMatrix.fromArray(Bt.projectionMatrix),V.projectionMatrixInverse.copy(V.projectionMatrix).invert(),V.viewport.set(Gt.x,Gt.y,Gt.width,Gt.height),Ct===0&&(F.matrix.copy(V.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),lt===!0&&F.cameras.push(V)}let K=s.enabledFeatures;if(K&&K.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let Ct=d.getDepthInformation(J[0]);Ct&&Ct.isValid&&Ct.texture&&p.init(Ct,s.renderState)}if(K&&K.includes("camera-access")&&y){t.state.unbindTexture(),d=n.getBinding();for(let Ct=0;Ct<J.length;Ct++){let Bt=J[Ct].camera;if(Bt){let Gt=m[Bt];Gt||(Gt=new Vr,m[Bt]=Gt);let V=d.getCameraImage(Bt);Gt.sourceTexture=V}}}}for(let J=0;J<b.length;J++){let lt=T[J],K=b[J];lt!==null&&K!==void 0&&K.update(lt,rt,c||o)}X&&X(z,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),g=null}let At=new $d;At.setAnimationLoop(pt),this.setAnimationLoop=function(z){X=z},this.dispose=function(){}}},x_=new Me,rf=new se;rf.set(-1,0,0,0,1,0,0,0,1);function __(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,hh(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,x,M,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&u(p,m,v)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),y(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,x,M):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===We&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===We&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let x=t.get(m),M=x.envMap,v=x.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(x_.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(rf),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,x,M){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*x,p.scale.value=M*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function u(p,m,x){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===We&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function y(p,m){let x=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function v_(i,t,e,n){let s={},r={};function o(x,M){let v=M.program;n.uniformBlockBinding(x,v,s[x.id])}function a(x,M){let v=s[x.id];v===void 0&&(g(x),v=l(x),s[x.id]=v,x.addEventListener("dispose",p));let b=M.program;n.updateUBOMapping(x,b);let T=t.render.frame;r[x.id]!==T&&(c(x),r[x.id]=T)}function l(x){let M=i.createBuffer(),v=x.__size,b=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,v,b),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(x){let M=s[x.id],v=x.uniforms,b=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let T=0,_=v.length;T<_;T++){let E=v[T];if(Array.isArray(E))for(let I=0,w=E.length;I<w;I++)h(E[I],T,I,b);else h(E,T,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,M,v,b){if(f(x,M,v,b)===!0){let T=x.__offset,_=x.value;if(Array.isArray(_)){let E=0;for(let I=0;I<_.length;I++){let w=_[I],C=y(w,!0);d(w,x.__data,E),E+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,x.__data)}}function d(x,M,v){typeof x=="number"||typeof x=="boolean"?M[v]=x:x.isMatrix3?(M[v]=x.elements[0],M[v+1]=x.elements[1],M[v+2]=x.elements[2],M[v+3]=0,M[v+4]=x.elements[3],M[v+5]=x.elements[4],M[v+6]=x.elements[5],M[v+7]=0,M[v+8]=x.elements[6],M[v+9]=x.elements[7],M[v+10]=x.elements[8],M[v+11]=0):ArrayBuffer.isView(x)?M.set(x.subarray(0,M.length-v),v):x.toArray(M,v)}function f(x,M,v,b){let T=x.value,_=M+"_"+v;if(Array.isArray(T)){b[_]===void 0&&(b[_]=[]);let E=b[_],I=!1;for(let w=0;w<T.length;w++)u(T[w],E,w)===!0&&(I=!0);return I}return u(T,b,_)}function u(x,M,v){if(M[v]===void 0)return typeof x=="number"||typeof x=="boolean"?M[v]=x:ArrayBuffer.isView(x)?M[v]=x.slice():M[v]=x.clone(),!0;{let b=M[v];if(typeof x=="number"||typeof x=="boolean"){if(b!==x)return M[v]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(b.equals(x)===!1)return b.copy(x),!0}}return!1}function g(x){let M=x.uniforms,v=0,b=16;for(let _=0,E=M.length;_<E;_++){let I=Array.isArray(M[_])?M[_]:[M[_]];for(let w=0,C=I.length;w<C;w++){let L=I[w],F=Array.isArray(L.value)?L.value:[L.value],P=Array.isArray(M[_])||Array.isArray(L.value),O=v;for(let D=0,j=F.length;D<j;D++){let W=F[D],q=y(W,P),X=v%b,pt=X%q.boundary,At=X+pt;v+=pt,At!==0&&b-At<q.storage&&(v+=b-At),D===0&&(O=v),v+=q.storage}let G=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new G((v-O)/Float32Array.BYTES_PER_ELEMENT),L.__offset=O}}let T=v%b;return T>0&&(v+=b-T),x.__size=v,x.__cache={},this}function y(x,M){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=16,v.storage=48):x.isMatrix4?(v.boundary=16,v.storage=64):x.isTexture?jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(v.boundary=16,v.storage=x.byteLength):jt("WebGLRenderer: Unsupported uniform value type.",x),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function p(x){let M=x.target;M.removeEventListener("dispose",p),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:m}}var y_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),bi=null;function M_(){return bi===null&&(bi=new Hr(y_,16,16,ss,di),bi.name="DFG_LUT",bi.minFilter=Tn,bi.magFilter=Tn,bi.wrapS=vi,bi.wrapT=vi,bi.generateMipmaps=!1,bi.needsUpdate=!0),bi}var Ul=class{constructor(t={}){let{canvas:e=fd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:u=Ln}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let y=u,p=new Set([el,tl,ja]),m=new Set([Ln,ui,dr,Ts,Ja,Ka]),x=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},b=null,T=null,_=[],E=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,C=!1,L=null,F=null,P=null,O=null;this._outputColorSpace=Ze;let G=0,D=0,j=null,W=-1,q=null,X=new Ie,pt=new Ie,At=null,z=new zt(0),rt=0,J=e.width,lt=e.height,K=1,ft=null,Jt=null,Ct=new Ie(0,0,J,lt),Bt=new Ie(0,0,J,lt),Gt=!1,V=new ji,Q=new Sa,ut=!1,vt=!1,dt=new Me,Nt=new U,It=new Ie,Zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},te=!1;function ce(){return j===null?K:1}let B=n;function Te(R,k){return e.getContext(R,k)}let Dt,qt,yt,ct,ht,mt,A,S,H,ot,nt,gt,St,it,st,Mt,N,at,et,Et,Tt,Rt,Yt;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Qt,!1),e.addEventListener("webglcontextrestored",ue,!1),e.addEventListener("webglcontextcreationerror",Ut,!1),B===null){let k="webgl2";if(B=Te(k,R),B===null)throw Te(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}pe()}catch(R){throw e.removeEventListener("webglcontextlost",Qt,!1),e.removeEventListener("webglcontextrestored",ue,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),ee("WebGLRenderer: "+R.message),R}function pe(){Dt=new L1(B),Dt.init(),Tt=new p_(B,Dt),qt=new M1(B,Dt,t,Tt),yt=new d_(B,Dt),qt.reversedDepthBuffer&&f&&yt.buffers.depth.setReversed(!0),F=B.createFramebuffer(),P=B.createFramebuffer(),O=B.createFramebuffer(),ct=new U1(B),ht=new Qx,mt=new f_(B,Dt,yt,ht,qt,Tt,ct),A=new I1(w),S=new Om(B),Rt=new v1(B,S),H=new N1(B,S,ct,Rt),ot=new O1(B,H,S,Rt,ct),at=new F1(B,qt,mt),st=new S1(ht),nt=new Kx(w,A,Dt,qt,Rt,st),gt=new __(w,ht),St=new t_,it=new o_(Dt),N=new _1(w,A,yt,ot,g,l),Mt=new u_(w,ot,qt),Yt=new v_(B,ct,qt,yt),et=new y1(B,Dt,ct),Et=new D1(B,Dt,ct),ct.programs=nt.programs,w.capabilities=qt,w.extensions=Dt,w.properties=ht,w.renderLists=St,w.shadowMap=Mt,w.state=yt,w.info=ct}y!==Ln&&(I=new z1(y,e.width,e.height,a,s,r));let wt=new bh(w,B);this.xr=wt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let R=Dt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Dt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(R){R!==void 0&&(K=R,this.setSize(J,lt,!1))},this.getSize=function(R){return R.set(J,lt)},this.setSize=function(R,k,tt=!0){if(wt.isPresenting){jt("WebGLRenderer: Can't change size while VR device is presenting.");return}J=R,lt=k,e.width=Math.floor(R*K),e.height=Math.floor(k*K),tt===!0&&(e.style.width=R+"px",e.style.height=k+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,R,k)},this.getDrawingBufferSize=function(R){return R.set(J*K,lt*K).floor()},this.setDrawingBufferSize=function(R,k,tt){J=R,lt=k,K=tt,e.width=Math.floor(R*tt),e.height=Math.floor(k*tt),this.setViewport(0,0,R,k)},this.setEffects=function(R){if(y===Ln){ee("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let k=0;k<R.length;k++)if(R[k].isOutputPass===!0){jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(X)},this.getViewport=function(R){return R.copy(Ct)},this.setViewport=function(R,k,tt,$){R.isVector4?Ct.set(R.x,R.y,R.z,R.w):Ct.set(R,k,tt,$),yt.viewport(X.copy(Ct).multiplyScalar(ce()).round())},this.getScissor=function(R){return R.copy(Bt)},this.setScissor=function(R,k,tt,$){R.isVector4?Bt.set(R.x,R.y,R.z,R.w):Bt.set(R,k,tt,$),yt.scissor(pt.copy(Bt).multiplyScalar(ce()).round())},this.getScissorTest=function(){return Gt},this.setScissorTest=function(R){yt.setScissorTest(Gt=R)},this.setOpaqueSort=function(R){ft=R},this.setTransparentSort=function(R){Jt=R},this.getClearColor=function(R){return R.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(R=!0,k=!0,tt=!0){let $=0;if(R){let Z=!1;if(j!==null){let Lt=j.texture.format;Z=p.has(Lt)}if(Z){let Lt=j.texture.type,kt=m.has(Lt),Pt=N.getClearColor(),Ot=N.getClearAlpha(),Xt=Pt.r,ae=Pt.g,ge=Pt.b;kt?(x[0]=Xt,x[1]=ae,x[2]=ge,x[3]=Ot,B.clearBufferuiv(B.COLOR,0,x)):(M[0]=Xt,M[1]=ae,M[2]=ge,M[3]=Ot,B.clearBufferiv(B.COLOR,0,M))}else $|=B.COLOR_BUFFER_BIT}k&&($|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),tt&&($|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&B.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),L=R},this.dispose=function(){e.removeEventListener("webglcontextlost",Qt,!1),e.removeEventListener("webglcontextrestored",ue,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),N.dispose(),St.dispose(),it.dispose(),mt.dispose(),ht.dispose(),A.dispose(),ot.dispose(),H.dispose(),Rt.dispose(),Yt.dispose(),nt.dispose(),wt.dispose(),wt.removeEventListener("sessionstart",Wh),wt.removeEventListener("sessionend",qh),cs.stop()};function Qt(R){R.preventDefault(),rh("WebGLRenderer: Context Lost."),C=!0}function ue(){rh("WebGLRenderer: Context Restored."),C=!1;let R=ct.autoReset,k=Mt.enabled,tt=Mt.autoUpdate,$=Mt.needsUpdate,Z=Mt.type;pe(),ct.autoReset=R,Mt.enabled=k,Mt.autoUpdate=tt,Mt.needsUpdate=$,Mt.type=Z}function Ut(R){ee("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Re(R){let k=R.target;k.removeEventListener("dispose",Re),sn(k)}function sn(R){Wi(R),ht.remove(R)}function Wi(R){let k=ht.get(R).programs;k!==void 0&&(k.forEach(function(tt){nt.releaseProgram(tt)}),R.isShaderMaterial&&nt.releaseShaderCache(R))}this.renderBufferDirect=function(R,k,tt,$,Z,Lt){k===null&&(k=Zt);let kt=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Pt=rp(R,k,tt,$,Z);yt.setMaterial($,kt);let Ot=tt.index,Xt=1;if($.wireframe===!0){if(Ot=H.getWireframeAttribute(tt),Ot===void 0)return;Xt=2}let ae=tt.drawRange,ge=tt.attributes.position,Vt=ae.start*Xt,xe=(ae.start+ae.count)*Xt;Lt!==null&&(Vt=Math.max(Vt,Lt.start*Xt),xe=Math.min(xe,(Lt.start+Lt.count)*Xt)),Ot!==null?(Vt=Math.max(Vt,0),xe=Math.min(xe,Ot.count)):ge!=null&&(Vt=Math.max(Vt,0),xe=Math.min(xe,ge.count));let Ye=xe-Vt;if(Ye<0||Ye===1/0)return;Rt.setup(Z,$,Pt,tt,Ot);let De,Le=et;if(Ot!==null&&(De=S.get(Ot),Le=Et,Le.setIndex(De)),Z.isMesh)$.wireframe===!0?(yt.setLineWidth($.wireframeLinewidth*ce()),Le.setMode(B.LINES)):Le.setMode(B.TRIANGLES);else if(Z.isLine){let pn=$.linewidth;pn===void 0&&(pn=1),yt.setLineWidth(pn*ce()),Z.isLineSegments?Le.setMode(B.LINES):Z.isLineLoop?Le.setMode(B.LINE_LOOP):Le.setMode(B.LINE_STRIP)}else Z.isPoints?Le.setMode(B.POINTS):Z.isSprite&&Le.setMode(B.TRIANGLES);if(Z.isBatchedMesh)if(Dt.get("WEBGL_multi_draw"))Le.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let pn=Z._multiDrawStarts,Wt=Z._multiDrawCounts,En=Z._multiDrawCount,Ee=Ot?S.get(Ot).bytesPerElement:1,hs=ht.get($).currentProgram.getUniforms();for(let mn=0;mn<En;mn++)hs.setValue(B,"_gl_DrawID",mn),Le.render(pn[mn]/Ee,Wt[mn])}else if(Z.isInstancedMesh)Le.renderInstances(Vt,Ye,Z.count);else if(tt.isInstancedBufferGeometry){let pn=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,Wt=Math.min(tt.instanceCount,pn);Le.renderInstances(Vt,Ye,Wt)}else Le.render(Vt,Ye)};function Vh(R,k,tt,$){L!==null&&R.isNodeMaterial&&L.setObject($,R),ut===!0&&st.setState(R,tt,!1),R.transparent===!0&&R.side===Ne&&R.forceSinglePass===!1?(R.side=We,R.needsUpdate=!0,yr(R,k,$),R.side=Vn,R.needsUpdate=!0,yr(R,k,$),R.side=Ne):yr(R,k,$)}this.compile=function(R,k,tt=null){tt===null&&(tt=R),L!==null&&L.renderStart(R,k,tt),T=it.get(tt),T.init(k),E.push(T),tt.traverseVisible(function(Z){Z.isLight&&Z.layers.test(k.layers)&&(T.pushLight(Z),Z.castShadow&&T.pushShadow(Z))}),R!==tt&&R.traverseVisible(function(Z){Z.isLight&&Z.layers.test(k.layers)&&(T.pushLight(Z),Z.castShadow&&T.pushShadow(Z))}),T.setupLights(),L!==null&&L.updateLights(T.state.lightsArray),vt=this.localClippingEnabled,ut=st.init(this.clippingPlanes,vt),ut===!0&&st.setGlobalState(this.clippingPlanes,k),L!==null&&Mt.render(T.state.shadowsArray,tt,k);let $=new Set;return R.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Lt=Z.material;if(Lt)if(Array.isArray(Lt))for(let kt=0;kt<Lt.length;kt++){let Pt=Lt[kt];Vh(Pt,tt,k,Z),$.add(Pt)}else Vh(Lt,tt,k,Z),$.add(Lt)}),T=E.pop(),L!==null&&L.renderEnd(),$},this.compileAsync=function(R,k,tt=null){let $=this.compile(R,k,tt);return new Promise(Z=>{function Lt(){if($.forEach(function(kt){let Ot=ht.get(kt).currentProgram;(Ot===void 0||Ot.isReady())&&$.delete(kt)}),$.size===0){Z(R);return}setTimeout(Lt,10)}Dt.get("KHR_parallel_shader_compile")!==null?Lt():setTimeout(Lt,10)})};let Ql=null;function ip(R){Ql&&Ql(R)}function Wh(){cs.stop()}function qh(){cs.start()}let cs=new $d;cs.setAnimationLoop(ip),typeof self<"u"&&cs.setContext(self),this.setAnimationLoop=function(R){Ql=R,wt.setAnimationLoop(R),R===null?cs.stop():cs.start()},wt.addEventListener("sessionstart",Wh),wt.addEventListener("sessionend",qh),this.render=function(R,k){if(k!==void 0&&k.isCamera!==!0){ee("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;L!==null&&L.renderStart(R,k);let tt=wt.enabled===!0&&wt.isPresenting===!0,$=I!==null&&(j===null||tt)&&I.begin(w,j);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),wt.enabled===!0&&wt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(wt.cameraAutoUpdate===!0&&wt.updateCamera(k),k=wt.getCamera()),R.isScene===!0&&R.onBeforeRender(w,R,k,j),T=it.get(R,E.length),T.init(k),T.state.textureUnits=mt.getTextureUnits(),E.push(T),dt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Q.setFromArrayCamera(k):V.setFromProjectionMatrix(dt,Xn,k.reversedDepth),vt=this.localClippingEnabled,ut=st.init(this.clippingPlanes,vt),b=St.get(R,_.length),b.init(),_.push(b),this.info.render.frame++,wt.enabled===!0&&wt.isPresenting===!0){let kt=w.xr.getDepthSensingMesh();kt!==null&&jl(kt,k,-1/0,w.sortObjects)}jl(R,k,0,w.sortObjects),b.finish(),L!==null&&L.updateLights(T.state.lightsArray),w.sortObjects===!0&&b.sort(ft,Jt),te=wt.enabled===!1||wt.isPresenting===!1||wt.hasDepthSensing()===!1,te&&N.addToRenderList(b,R),this.info.autoReset===!0&&this.info.reset(),ut===!0&&st.beginShadows();let Z=T.state.shadowsArray;if(Mt.render(Z,R,k),ut===!0&&st.endShadows(),($&&I.hasRenderPass())===!1){let kt=b.opaque,Pt=b.transmissive;if(T.setupLights(),k.isArrayCamera){let Ot=k.cameras;if(Pt.length>0)for(let Xt=0,ae=Ot.length;Xt<ae;Xt++){let ge=Ot[Xt];Yh(kt,Pt,R,ge)}te&&N.render(R);for(let Xt=0,ae=Ot.length;Xt<ae;Xt++){let ge=Ot[Xt];Xh(b,R,ge,ge.viewport)}}else Pt.length>0&&Yh(kt,Pt,R,k),te&&N.render(R),Xh(b,R,k)}j!==null&&D===0&&(mt.updateMultisampleRenderTarget(j),mt.updateRenderTargetMipmap(j)),$&&I.end(w),R.isScene===!0&&R.onAfterRender(w,R,k),Rt.resetDefaultState(),W=-1,q=null,E.pop(),E.length>0?(T=E[E.length-1],mt.setTextureUnits(T.state.textureUnits),ut===!0&&st.setGlobalState(w.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?b=_[_.length-1]:b=null,L!==null&&L.renderEnd()};function jl(R,k,tt,$){if(R.visible===!1)return;if(R.layers.test(k.layers)){if(R.isGroup)tt=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(k);else if(R.isLight)T.pushLight(R),R.castShadow&&T.pushShadow(R);else if(R.isSprite){let kt=k.isArrayCamera?Q:V;if(!R.frustumCulled||R.intersectsFrustum(kt)){$&&It.setFromMatrixPosition(R.matrixWorld).applyMatrix4(dt);let Pt=ot.update(R),Ot=R.material;Ot.visible&&b.push(R,Pt,Ot,tt,It.z,null,k)}}else if(R.isMesh||R.isLine||R.isPoints){let kt=k.isArrayCamera?Q:V;if(!R.frustumCulled||R.intersectsFrustum(kt)){let Pt=ot.update(R),Ot=R.material;if($&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),It.copy(R.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),It.copy(Pt.boundingSphere.center)),It.applyMatrix4(R.matrixWorld).applyMatrix4(dt)),Array.isArray(Ot)){let Xt=Pt.groups;for(let ae=0,ge=Xt.length;ae<ge;ae++){let Vt=Xt[ae],xe=Ot[Vt.materialIndex];xe&&xe.visible&&b.push(R,Pt,xe,tt,It.z,Vt,k)}}else Ot.visible&&b.push(R,Pt,Ot,tt,It.z,null,k)}}}let Lt=R.children;for(let kt=0,Pt=Lt.length;kt<Pt;kt++)jl(Lt[kt],k,tt,$)}function Xh(R,k,tt,$){let{opaque:Z,transmissive:Lt,transparent:kt}=R;T.setupLightsView(tt),ut===!0&&st.setGlobalState(w.clippingPlanes,tt),$&&yt.viewport(X.copy($)),Z.length>0&&Fo(Z,k,tt),Lt.length>0&&Fo(Lt,k,tt),kt.length>0&&Fo(kt,k,tt),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function Yh(R,k,tt,$){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[$.id]===void 0){let Vt=Dt.has("EXT_color_buffer_half_float")||Dt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[$.id]=new Hn(1,1,{generateMipmaps:!0,type:Vt?di:Ln,minFilter:Hi,samples:Math.max(4,qt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_e.workingColorSpace})}let Lt=T.state.transmissionRenderTarget[$.id],kt=$.viewport||X;Lt.setSize(kt.z*w.transmissionResolutionScale,kt.w*w.transmissionResolutionScale);let Pt=w.getRenderTarget(),Ot=w.getActiveCubeFace(),Xt=w.getActiveMipmapLevel();w.setRenderTarget(Lt),w.getClearColor(z),rt=w.getClearAlpha(),rt<1&&w.setClearColor(16777215,.5),w.clear(),te&&N.render(tt);let ae=w.toneMapping;w.toneMapping=$n;let ge=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),T.setupLightsView($),ut===!0&&st.setGlobalState(w.clippingPlanes,$),Fo(R,tt,$),mt.updateMultisampleRenderTarget(Lt),mt.updateRenderTargetMipmap(Lt),Dt.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let xe=0,Ye=k.length;xe<Ye;xe++){let De=k[xe],{object:Le,geometry:pn,material:Wt,group:En}=De;if(Wt.side===Ne&&Le.layers.test($.layers)){let Ee=Wt.side;Wt.side=We,Wt.needsUpdate=!0,$h(Le,tt,$,pn,Wt,En),Wt.side=Ee,Wt.needsUpdate=!0,Vt=!0}}Vt===!0&&(mt.updateMultisampleRenderTarget(Lt),mt.updateRenderTargetMipmap(Lt))}w.setRenderTarget(Pt,Ot,Xt),w.setClearColor(z,rt),ge!==void 0&&($.viewport=ge),w.toneMapping=ae}function Fo(R,k,tt){let $=k.isScene===!0?k.overrideMaterial:null;for(let Z=0,Lt=R.length;Z<Lt;Z++){let kt=R[Z],{object:Pt,geometry:Ot,group:Xt}=kt,ae=kt.material;ae.allowOverride===!0&&$!==null&&(ae=$),Pt.layers.test(tt.layers)&&$h(Pt,k,tt,Ot,ae,Xt)}}function $h(R,k,tt,$,Z,Lt){L!==null&&Z.isNodeMaterial&&L.setObject(R,Z),R.onBeforeRender(w,k,tt,$,Z,Lt),R.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Z.onBeforeRender(w,k,tt,$,R,Lt),Z.transparent===!0&&Z.side===Ne&&Z.forceSinglePass===!1?(Z.side=We,Z.needsUpdate=!0,w.renderBufferDirect(tt,k,$,Z,R,Lt),Z.side=Vn,Z.needsUpdate=!0,w.renderBufferDirect(tt,k,$,Z,R,Lt),Z.side=Ne):w.renderBufferDirect(tt,k,$,Z,R,Lt),R.onAfterRender(w,k,tt,$,Z,Lt)}function Zh(R){let k=0;for(let tt of R)tt.texture!==null&&k++;return k}function yr(R,k,tt){k.isScene!==!0&&(k=Zt);let $=ht.get(R),Z=T.state.lights,Lt=T.state.shadowsArray,kt=Z.state.version,Pt=nt.getParameters(R,Z.state,Lt,k,tt,T.state.lightProbeGridArray),Ot=nt.getProgramCacheKey(Pt),Xt=$.programs;$.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?k.environment:null,$.fog=k.fog;let ae=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;$.envMap=A.get(R.envMap||$.environment,ae),$.envMapRotation=$.environment!==null&&R.envMap===null?k.environmentRotation:R.envMapRotation,Xt===void 0&&(R.addEventListener("dispose",Re),Xt=new Map,$.programs=Xt,$.programVariants=new Map);let ge=Xt.get(Ot);if(ge!==void 0){if($.currentProgram===ge&&$.lightsStateVersion===kt)return Kh(R,Pt),ge}else Pt.uniforms=nt.getUniforms(R),L!==null&&R.isNodeMaterial&&L.build(R,tt,Pt),R.onBeforeCompile(Pt,w),ge=nt.acquireProgram(Pt,Ot),Xt.set(Ot,ge),$.uniforms=Pt.uniforms;let Vt=$.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Vt.clippingPlanes=st.uniform),Kh(R,Pt),$.needsLights=ap(R),$.lightsStateVersion=kt,$.needsLights&&(Vt.ambientLightColor.value=Z.state.ambient,Vt.lightProbe.value=Z.state.probe,Vt.sunLights.value=Z.state.sun,Vt.sunLightShadows.value=Z.state.sunShadow,Vt.directionalLights.value=Z.state.directional,Vt.directionalLightShadows.value=Z.state.directionalShadow,Vt.spotLights.value=Z.state.spot,Vt.spotLightShadows.value=Z.state.spotShadow,Vt.rectAreaLights.value=Z.state.rectArea,Vt.ltc_1.value=Z.state.rectAreaLTC1,Vt.ltc_2.value=Z.state.rectAreaLTC2,Vt.pointLights.value=Z.state.point,Vt.pointLightShadows.value=Z.state.pointShadow,Vt.hemisphereLights.value=Z.state.hemi,Vt.sunShadowMatrix.value=Z.state.sunShadowMatrix,Vt.sunShadowCascade.value=Z.state.sunShadowCascade,Vt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Vt.spotLightMatrix.value=Z.state.spotLightMatrix,Vt.spotLightMap.value=Z.state.spotLightMap,Vt.pointShadowMatrix.value=Z.state.pointShadowMatrix),$.numLightProbeGrids=Zh(T.state.lightProbeGridArray),$.currentProgram=ge,$.uniformsList=null,ge}function sp(R,k,tt,$,Z){let Lt=ht.get(R),kt=Lt.currentProgram.id+","+$+","+Z,Pt=Lt.programVariants.get(kt);return Pt===void 0?(Pt=yr(R,k,tt),Lt.programVariants.set(kt,Pt)):(Lt.currentProgram=Pt,Lt.uniformsList=null,Lt.outputColorSpace=$,Lt.toneMapping=Z),Pt}function Jh(R){if(R.uniformsList===null){let k=R.currentProgram.getUniforms();R.uniformsList=fr.seqWithValue(k.seq,R.uniforms)}return R.uniformsList}function Kh(R,k){let tt=ht.get(R);tt.outputColorSpace=k.outputColorSpace,tt.batching=k.batching,tt.batchingColor=k.batchingColor,tt.instancing=k.instancing,tt.instancingColor=k.instancingColor,tt.instancingMorph=k.instancingMorph,tt.skinning=k.skinning,tt.morphTargets=k.morphTargets,tt.morphNormals=k.morphNormals,tt.morphColors=k.morphColors,tt.morphTargetsCount=k.morphTargetsCount,tt.numClippingPlanes=k.numClippingPlanes,tt.numIntersection=k.numClipIntersection,tt.vertexAlphas=k.vertexAlphas,tt.vertexTangents=k.vertexTangents,tt.toneMapping=k.toneMapping}function rp(R,k,tt,$,Z){k.isScene!==!0&&(k=Zt),mt.resetTextureUnits();let Lt=k.fog,kt=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?k.environment:null,Pt=j===null?w.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:_e.workingColorSpace,Ot=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Xt=A.get($.envMap||kt,Ot),ae=$.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,ge=!!tt.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Vt=!!tt.morphAttributes.position,xe=!!tt.morphAttributes.normal,Ye=!!tt.morphAttributes.color,De=$n;$.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(De=w.toneMapping);let Le=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,pn=Le!==void 0?Le.length:0,Wt=ht.get($),En=T.state.lights;if(ut===!0&&(vt===!0||R!==q)){let He=R===q&&$.id===W;st.setState($,R,He)}let Ee=!1,hs=!1;$.version===Wt.__version?Wt.needsLights&&Wt.lightsStateVersion!==En.state.version||Z.isBatchedMesh&&Wt.batching===!1||!Z.isBatchedMesh&&Wt.batching===!0||Z.isBatchedMesh&&Wt.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Wt.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Wt.instancing===!1||!Z.isInstancedMesh&&Wt.instancing===!0||Z.isSkinnedMesh&&Wt.skinning===!1||!Z.isSkinnedMesh&&Wt.skinning===!0||Z.isInstancedMesh&&Wt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Wt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Wt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Wt.instancingMorph===!1&&Z.morphTexture!==null||Wt.envMap!==Xt||$.fog===!0&&Wt.fog!==Lt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==st.numPlanes||Wt.numIntersection!==st.numIntersection)||Wt.vertexAlphas!==ae||Wt.vertexTangents!==ge||Wt.morphTargets!==Vt||Wt.morphNormals!==xe||Wt.morphColors!==Ye||Wt.morphTargetsCount!==pn||Wt.numLightProbeGrids!==Zh(T.state.lightProbeGridArray)?Ee=!0:(Wt.outputColorSpace!==Pt||Wt.toneMapping!==De)&&(hs=!0):(Ee=!0,Wt.__version=$.version);let mn=Wt.currentProgram;(Ee===!0||hs===!0)&&(mn=hs===!0?sp($,k,Z,Pt,De):yr($,k,Z),L&&$.isNodeMaterial&&L.onUpdateProgram($,mn,Wt));let Oo=!1,qi=!1,us=!1,ye=mn.getUniforms(),hn=Wt.uniforms;if(yt.useProgram(mn.program)&&(Oo=!0,qi=!0,us=!0),$.id!==W&&(W=$.id,qi=!0),Oo||q!==R){yt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),ye.setValue(B,"projectionMatrix",R.projectionMatrix),ye.setValue(B,"viewMatrix",R.matrixWorldInverse);let rn=ye.map.cameraPosition;rn!==void 0&&rn.setValue(B,Nt.setFromMatrixPosition(R.matrixWorld)),qt.logarithmicDepthBuffer&&ye.setValue(B,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&ye.setValue(B,"isOrthographic",R.isOrthographicCamera===!0),q!==R&&(q=R,qi=!0,us=!0)}if(Wt.needsLights&&(En.state.sunShadowMap.length>0&&ye.setValue(B,"sunShadowMap",En.state.sunShadowMap,mt),En.state.directionalShadowMap.length>0&&ye.setValue(B,"directionalShadowMap",En.state.directionalShadowMap,mt),En.state.spotShadowMap.length>0&&ye.setValue(B,"spotShadowMap",En.state.spotShadowMap,mt),En.state.pointShadowMap.length>0&&ye.setValue(B,"pointShadowMap",En.state.pointShadowMap,mt)),Z.isSkinnedMesh){ye.setOptional(B,Z,"bindMatrix"),ye.setOptional(B,Z,"bindMatrixInverse");let He=Z.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),ye.setValue(B,"boneTexture",He.boneTexture,mt))}Z.isBatchedMesh&&(ye.setOptional(B,Z,"batchingTexture"),ye.setValue(B,"batchingTexture",Z._matricesTexture,mt),ye.setOptional(B,Z,"batchingIdTexture"),ye.setValue(B,"batchingIdTexture",Z._indirectTexture,mt),ye.setOptional(B,Z,"batchingColorTexture"),Z._colorsTexture!==null&&ye.setValue(B,"batchingColorTexture",Z._colorsTexture,mt));let ni=tt.morphAttributes;if((ni.position!==void 0||ni.normal!==void 0||ni.color!==void 0)&&at.update(Z,tt,mn),(qi||Wt.receiveShadow!==Z.receiveShadow)&&(Wt.receiveShadow=Z.receiveShadow,ye.setValue(B,"receiveShadow",Z.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&k.environment!==null&&(hn.envMapIntensity.value=k.environmentIntensity),hn.dfgLUT!==void 0&&(hn.dfgLUT.value=M_()),qi){if(ye.setValue(B,"toneMappingExposure",w.toneMappingExposure),Wt.needsLights&&op(hn,us),Lt&&$.fog===!0&&gt.refreshFogUniforms(hn,Lt),gt.refreshMaterialUniforms(hn,$,K,lt,T.state.transmissionRenderTarget[R.id]),Wt.needsLights&&Wt.numLightProbeGrids>0){let He=v,rn=0;for(let Ri of T.state.lightProbeGridArray)Ri.texture!==null&&(He.textures[rn]=Ri.texture,He.min[rn]=Ri.boundingBox.min,He.max[rn]=Ri.boundingBox.max,He.resolution[rn]=Ri.resolution,rn++);for(let Ri in He)He[Ri].length=rn;hn.probesSH.value=He.textures,hn.probesMin.value=He.min,hn.probesMax.value=He.max,hn.probesResolution.value=He.resolution}fr.upload(B,Jh(Wt),hn,mt)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(fr.upload(B,Jh(Wt),hn,mt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&ye.setValue(B,"center",Z.center),ye.setValue(B,"modelViewMatrix",Z.modelViewMatrix),ye.setValue(B,"normalMatrix",Z.normalMatrix),ye.setValue(B,"modelMatrix",Z.matrixWorld),$.uniformsGroups!==void 0){let He=$.uniformsGroups;for(let rn=0,Ri=He.length;rn<Ri;rn++){let jh=He[rn];Yt.update(jh,mn),Yt.bind(jh,mn)}}return mn}function op(R,k){R.ambientLightColor.needsUpdate=k,R.lightProbe.needsUpdate=k,R.sunLights.needsUpdate=k,R.sunLightShadows.needsUpdate=k,R.directionalLights.needsUpdate=k,R.directionalLightShadows.needsUpdate=k,R.pointLights.needsUpdate=k,R.pointLightShadows.needsUpdate=k,R.spotLights.needsUpdate=k,R.spotLightShadows.needsUpdate=k,R.rectAreaLights.needsUpdate=k,R.hemisphereLights.needsUpdate=k}function ap(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(R,k,tt){let $=ht.get(R);$.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),ht.get(R.texture).__webglTexture=k,ht.get(R.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:tt,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,k){let tt=ht.get(R);tt.__webglFramebuffer=k,tt.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(R,k=0,tt=0){j=R,G=k,D=tt;let $=null,Z=!1,Lt=!1;if(R){let Pt=ht.get(R);if(Pt.__useDefaultFramebuffer!==void 0){yt.bindFramebuffer(B.FRAMEBUFFER,Pt.__webglFramebuffer),X.copy(R.viewport),pt.copy(R.scissor),At=R.scissorTest,yt.viewport(X),yt.scissor(pt),yt.setScissorTest(At),W=-1;return}else if(Pt.__webglFramebuffer===void 0)mt.setupRenderTarget(R);else if(Pt.__hasExternalTextures)mt.rebindTextures(R,ht.get(R.texture).__webglTexture,ht.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ae=R.depthTexture;if(Pt.__boundDepthTexture!==ae){if(ae!==null&&ht.has(ae)&&(R.width!==ae.image.width||R.height!==ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");mt.setupDepthRenderbuffer(R)}}let Ot=R.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(Lt=!0);let Xt=ht.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Xt[k])?$=Xt[k][tt]:$=Xt[k],Z=!0):R.samples>0&&mt.useMultisampledRTT(R)===!1?$=ht.get(R).__webglMultisampledFramebuffer:Array.isArray(Xt)?$=Xt[tt]:$=Xt,X.copy(R.viewport),pt.copy(R.scissor),At=R.scissorTest}else X.copy(Ct).multiplyScalar(K).floor(),pt.copy(Bt).multiplyScalar(K).floor(),At=Gt;if(tt!==0&&($=F),yt.bindFramebuffer(B.FRAMEBUFFER,$)&&yt.drawBuffers(R,$),yt.viewport(X),yt.scissor(pt),yt.setScissorTest(At),Z){let Pt=ht.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+k,Pt.__webglTexture,tt)}else if(Lt){let Pt=k;for(let Ot=0;Ot<R.textures.length;Ot++){let Xt=ht.get(R.textures[Ot]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ot,Xt.__webglTexture,tt,Pt)}}else if(R!==null&&tt!==0){let Pt=ht.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Pt.__webglTexture,tt)}W=-1};function Qh(R){let k=ht.get(R);return(k.__readFormat!==R.format||k.__readType!==R.type)&&(k.__readFormat=R.format,k.__readType=R.type,k.__formatReadable=qt.textureFormatReadable(R.format),k.__typeReadable=qt.textureTypeReadable(R.type)),k}this.readRenderTargetPixels=function(R,k,tt,$,Z,Lt,kt,Pt=0){if(!(R&&R.isWebGLRenderTarget)){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=ht.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&kt!==void 0&&(Ot=Ot[kt],Array.isArray(Ot)&&(Ot=Ot[0])),Ot){yt.bindFramebuffer(B.FRAMEBUFFER,Ot);try{let Xt=R.textures[Pt],ae=Xt.format,ge=Xt.type;R.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Pt);let Vt=Qh(Xt);if(Vt.__formatReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Vt.__typeReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=R.width-$&&tt>=0&&tt<=R.height-Z&&B.readPixels(k,tt,$,Z,Tt.convert(ae),Tt.convert(ge),Lt)}finally{let Xt=j!==null?ht.get(j).__webglFramebuffer:null;yt.bindFramebuffer(B.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(R,k,tt,$,Z,Lt,kt,Pt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=ht.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&kt!==void 0&&(Ot=Ot[kt],Array.isArray(Ot)&&(Ot=Ot[0])),Ot)if(k>=0&&k<=R.width-$&&tt>=0&&tt<=R.height-Z){yt.bindFramebuffer(B.FRAMEBUFFER,Ot);let Xt=R.textures[Pt],ae=Xt.format,ge=Xt.type;R.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Pt);let Vt=Qh(Xt);if(Vt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Vt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xe=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,xe),B.bufferData(B.PIXEL_PACK_BUFFER,Lt.byteLength,B.STREAM_READ),B.readPixels(k,tt,$,Z,Tt.convert(ae),Tt.convert(ge),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let Ye=j!==null?ht.get(j).__webglFramebuffer:null;yt.bindFramebuffer(B.FRAMEBUFFER,Ye);let De=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await md(B,De,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,xe),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Lt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(xe),B.deleteSync(De),Lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,k=null,tt=0){let $=Math.pow(2,-tt),Z=Math.floor(R.image.width*$),Lt=Math.floor(R.image.height*$),kt=k!==null?k.x:0,Pt=k!==null?k.y:0;mt.setTexture2D(R,0),B.copyTexSubImage2D(B.TEXTURE_2D,tt,0,0,kt,Pt,Z,Lt),yt.unbindTexture()},this.copyTextureToTexture=function(R,k,tt=null,$=null,Z=0,Lt=0){let kt,Pt,Ot,Xt,ae,ge,Vt,xe,Ye,De=R.isCompressedTexture?R.mipmaps[Lt]:R.image;if(tt!==null)kt=tt.max.x-tt.min.x,Pt=tt.max.y-tt.min.y,Ot=tt.isBox3?tt.max.z-tt.min.z:1,Xt=tt.min.x,ae=tt.min.y,ge=tt.isBox3?tt.min.z:0;else{let ye=Math.pow(2,-Z);kt=Math.floor(De.width*ye),Pt=Math.floor(De.height*ye),R.isDataArrayTexture?Ot=De.depth:R.isData3DTexture?Ot=Math.floor(De.depth*ye):Ot=1,Xt=0,ae=0,ge=0}$!==null?(Vt=$.x,xe=$.y,Ye=$.z):(Vt=0,xe=0,Ye=0);let Le=Tt.convert(k.format),pn=Tt.convert(k.type),Wt;k.isData3DTexture?(mt.setTexture3D(k,0),Wt=B.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(mt.setTexture2DArray(k,0),Wt=B.TEXTURE_2D_ARRAY):(mt.setTexture2D(k,0),Wt=B.TEXTURE_2D),yt.activeTexture(B.TEXTURE0),yt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,k.flipY),yt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),yt.pixelStorei(B.UNPACK_ALIGNMENT,k.unpackAlignment);let En=yt.getParameter(B.UNPACK_ROW_LENGTH),Ee=yt.getParameter(B.UNPACK_IMAGE_HEIGHT),hs=yt.getParameter(B.UNPACK_SKIP_PIXELS),mn=yt.getParameter(B.UNPACK_SKIP_ROWS),Oo=yt.getParameter(B.UNPACK_SKIP_IMAGES);yt.pixelStorei(B.UNPACK_ROW_LENGTH,De.width),yt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,De.height),yt.pixelStorei(B.UNPACK_SKIP_PIXELS,Xt),yt.pixelStorei(B.UNPACK_SKIP_ROWS,ae),yt.pixelStorei(B.UNPACK_SKIP_IMAGES,ge);let qi=R.isDataArrayTexture||R.isData3DTexture,us=k.isDataArrayTexture||k.isData3DTexture;if(R.isDepthTexture){let ye=ht.get(R),hn=ht.get(k),ni=ht.get(ye.__renderTarget),He=ht.get(hn.__renderTarget);yt.bindFramebuffer(B.READ_FRAMEBUFFER,ni.__webglFramebuffer),yt.bindFramebuffer(B.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let rn=0;rn<Ot;rn++)qi&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ht.get(R).__webglTexture,Z,ge+rn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ht.get(k).__webglTexture,Lt,Ye+rn)),B.blitFramebuffer(Xt,ae,Xt+kt,ae+Pt,Vt,xe,Vt+kt,xe+Pt,B.DEPTH_BUFFER_BIT,B.NEAREST);yt.bindFramebuffer(B.READ_FRAMEBUFFER,null),yt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Z!==0||R.isRenderTargetTexture||ht.has(R)){let ye=ht.get(R),hn=ht.get(k);yt.bindFramebuffer(B.READ_FRAMEBUFFER,P),yt.bindFramebuffer(B.DRAW_FRAMEBUFFER,O);for(let ni=0;ni<Ot;ni++)qi?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ye.__webglTexture,Z,ge+ni):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ye.__webglTexture,Z),us?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,hn.__webglTexture,Lt,Ye+ni):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,hn.__webglTexture,Lt),Z!==0?B.blitFramebuffer(Xt,ae,Xt+kt,ae+Pt,Vt,xe,Vt+kt,xe+Pt,B.COLOR_BUFFER_BIT,B.NEAREST):us?B.copyTexSubImage3D(Wt,Lt,Vt,xe,Ye+ni,Xt,ae,kt,Pt):B.copyTexSubImage2D(Wt,Lt,Vt,xe,Xt,ae,kt,Pt);yt.bindFramebuffer(B.READ_FRAMEBUFFER,null),yt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else us?R.isDataTexture||R.isData3DTexture?B.texSubImage3D(Wt,Lt,Vt,xe,Ye,kt,Pt,Ot,Le,pn,De.data):k.isCompressedArrayTexture?B.compressedTexSubImage3D(Wt,Lt,Vt,xe,Ye,kt,Pt,Ot,Le,De.data):B.texSubImage3D(Wt,Lt,Vt,xe,Ye,kt,Pt,Ot,Le,pn,De):R.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Lt,Vt,xe,kt,Pt,Le,pn,De.data):R.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Lt,Vt,xe,De.width,De.height,Le,De.data):B.texSubImage2D(B.TEXTURE_2D,Lt,Vt,xe,kt,Pt,Le,pn,De);yt.pixelStorei(B.UNPACK_ROW_LENGTH,En),yt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ee),yt.pixelStorei(B.UNPACK_SKIP_PIXELS,hs),yt.pixelStorei(B.UNPACK_SKIP_ROWS,mn),yt.pixelStorei(B.UNPACK_SKIP_IMAGES,Oo),Lt===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&B.generateMipmap(Wt),yt.unbindTexture()},this.initRenderTarget=function(R){ht.get(R).__webglFramebuffer===void 0&&mt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?mt.setTextureCube(R,0):R.isData3DTexture?mt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?mt.setTexture2DArray(R,0):mt.setTexture2D(R,0),yt.unbindTexture()},this.resetState=function(){G=0,D=0,j=null,yt.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=_e._getDrawingBufferColorSpace(t),e.unpackColorSpace=_e._getUnpackColorSpace()}};var of="1.3.30";function cf(i,t,e){return Math.max(i,Math.min(t,e))}function S_(i,t,e){return(1-e)*i+e*t}function b_(i,t,e,n){return S_(i,t,1-Math.exp(-e*n))}function E_(i,t){return(i%t+t)%t}var w_=.05,T_=class{isRunning=!1;value=0;from=0;to=0;currentTime=0;lerp;duration;easing;onUpdate;advance(i){if(!this.isRunning)return;let t=!1;if(this.duration&&this.easing){this.currentTime+=i;let e=cf(0,this.currentTime/this.duration,1);t=e>=1;let n=t?1:this.easing(e);this.value=this.from+(this.to-this.from)*n}else this.lerp?(this.value=b_(this.value,this.to,this.lerp*60,i),Math.abs(this.to-this.value)<w_&&(this.value=this.to,t=!0)):(this.value=this.to,t=!0);t&&this.stop(),this.onUpdate?.(this.value,t)}stop(){this.isRunning=!1}fromTo(i,t,{lerp:e,duration:n,easing:s,onStart:r,onUpdate:o}){this.from=this.value=i,this.to=t,this.lerp=e,this.duration=n,this.easing=s,this.currentTime=0,this.isRunning=!0,r?.(),this.onUpdate=o}};function A_(i,t){let e;return function(...n){clearTimeout(e),e=setTimeout(()=>{e=void 0,i.apply(this,n)},t)}}var R_=class{wrapper;content;width=0;height=0;scrollHeight=0;scrollWidth=0;debouncedResize;wrapperResizeObserver;contentResizeObserver;constructor(i,t,{autoResize:e=!0,debounce:n=250}={}){this.wrapper=i,this.content=t,e&&(this.debouncedResize=A_(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}resize=()=>{this.onWrapperResize(),this.onContentResize()};onWrapperResize=()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)};onContentResize=()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)};get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},hf=class{events={};emit(i,...t){let e=this.events[i]||[];for(let n=0,s=e.length;n<s;n++)e[n]?.(...t)}on(i,t){return this.events[i]?this.events[i].push(t):this.events[i]=[t],()=>{this.events[i]=this.events[i]?.filter(e=>t!==e)}}off(i,t){this.events[i]=this.events[i]?.filter(e=>t!==e)}destroy(){this.events={}}},C_=100/6,os={passive:!1};function af(i,t){return i===1?C_:i===2?t:1}var P_=class{element;options;touchStart={x:0,y:0};lastDelta={x:0,y:0};window={width:0,height:0};emitter=new hf;constructor(i,t={wheelMultiplier:1,touchMultiplier:1}){this.element=i,this.options=t,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,os),this.element.addEventListener("touchstart",this.onTouchStart,os),this.element.addEventListener("touchmove",this.onTouchMove,os),this.element.addEventListener("touchend",this.onTouchEnd,os)}on(i,t){return this.emitter.on(i,t)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,os),this.element.removeEventListener("touchstart",this.onTouchStart,os),this.element.removeEventListener("touchmove",this.onTouchMove,os),this.element.removeEventListener("touchend",this.onTouchEnd,os)}onTouchStart=i=>{let{clientX:t,clientY:e}=i.targetTouches?i.targetTouches[0]:i;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:i})};onTouchMove=i=>{let{clientX:t,clientY:e}=i.targetTouches?i.targetTouches[0]:i,n=-(t-this.touchStart.x)*this.options.touchMultiplier,s=-(e-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:n,y:s},this.emitter.emit("scroll",{deltaX:n,deltaY:s,event:i})};onTouchEnd=i=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:i})};onWheel=i=>{let{deltaX:t,deltaY:e,deltaMode:n}=i,s=af(n,this.window.width),r=af(n,this.window.height);t*=s,e*=r,t*=this.options.wheelMultiplier,e*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:t,deltaY:e,event:i})};onWindowResize=()=>{this.window={width:window.innerWidth,height:window.innerHeight}}},lf=i=>Math.min(1,1.001-2**(-10*i)),bo=new WeakMap,uf=class df{_isScrolling=!1;_isStopped=!1;_isLocked=!1;_isManuallyLocked=!1;_preventNextNativeScrollEvent=!1;_resetVelocityTimeout=null;_rafId=null;_isDraggingSelection=!1;nestedInstances=new Set;_nestedSweepFrame=0;_adopter=null;reducedMotionMediaQuery=window.matchMedia("(prefers-reduced-motion: reduce)");isTouching;isIos;time=0;userData={};lastVelocity=0;velocity=0;direction=0;options;targetScroll;animatedScroll;animate=new T_;emitter=new hf;dimensions;virtualScroll;static get(t){return bo.get(t)}constructor({wrapper:t=window,content:e=document.documentElement,eventsTarget:n=t,smoothWheel:s=!0,syncTouch:r=!1,syncTouchLerp:o=.075,touchInertiaExponent:a=1.7,duration:l,easing:c,lerp:h=.1,infinite:d=!1,orientation:f="vertical",gestureOrientation:u=f==="horizontal"?"both":"vertical",touchMultiplier:g=1,wheelMultiplier:y=1,autoResize:p=!0,prevent:m,virtualScroll:x,overscroll:M=!0,autoRaf:v=!1,anchors:b=!1,autoToggle:T=!1,allowNestedScroll:_=!1,__experimental__naiveDimensions:E=!1,naiveDimensions:I=E,stopInertiaOnNavigate:w=!1,respectReducedMotion:C=!0}={}){window.lenisVersion=of,window.lenis||(window.lenis={}),window.lenis.version=of,f==="horizontal"&&(window.lenis.horizontal=!0),r===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!t||t===document.documentElement)&&(t=window),typeof l=="number"&&typeof c!="function"?c=lf:typeof c=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:t,content:e,eventsTarget:n,smoothWheel:s,syncTouch:r,syncTouchLerp:o,touchInertiaExponent:a,duration:l,easing:c,lerp:h,infinite:d,gestureOrientation:u,orientation:f,touchMultiplier:g,wheelMultiplier:y,autoResize:p,prevent:m,virtualScroll:x,overscroll:M,autoRaf:v,anchors:b,autoToggle:T,allowNestedScroll:_,naiveDimensions:I,stopInertiaOnNavigate:w,respectReducedMotion:C},this.dimensions=new R_(t,e,{autoResize:p}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new P_(n,{touchMultiplier:g,wheelMultiplier:y}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),bo.set(this.rootElement,this)}destroy(){for(let t of this.nestedInstances)t.destroy();this.nestedInstances.clear(),bo.get(this.rootElement)===this&&bo.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(t,e){return this.emitter.on(t,e)}off(t,e){return this.emitter.off(t,e)}onScrollEnd=t=>{t instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&t.stopPropagation()};dispatchScrollendEvent=()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))};get overflow(){let t=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[t]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}onTransitionEnd=t=>{t.propertyName?.includes("overflow")&&t.target===this.rootElement&&this.checkOverflow()};setScroll(t){this.isHorizontal?this.options.wrapper.scrollTo({left:t,behavior:"instant"}):this.options.wrapper.scrollTo({top:t,behavior:"instant"})}onClick=t=>{let e=t.composedPath().filter(s=>s instanceof HTMLAnchorElement&&s.href).map(s=>new URL(s.href)),n=new URL(window.location.href);if(this.options.anchors){let s=e.find(r=>n.host===r.host&&n.pathname===r.pathname&&r.hash);if(s){let r=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,o=decodeURIComponent(s.hash);this.scrollTo(o,r);return}}if(this.options.stopInertiaOnNavigate&&e.some(s=>n.host===s.host&&n.pathname!==s.pathname)){this.internalReset();return}};onPointerDown=t=>{t.button===1&&this.internalReset()};isTouchOnSelectionHandle(t){let e=window.getSelection();if(!e||e.isCollapsed||e.rangeCount===0)return!1;let n=t.targetTouches[0]??t.changedTouches[0];if(!n)return!1;let s=e.getRangeAt(0).getClientRects();if(s.length===0)return!1;let r=s[0],o=s[s.length-1],a=40,l=Math.hypot(n.clientX-r.left,n.clientY-r.top)<=a,c=Math.hypot(n.clientX-o.right,n.clientY-o.bottom)<=a;return l||c}onVirtualScroll=t=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(t)===!1)return;let{deltaX:e,deltaY:n,event:s}=t;if(this.emitter.emit("virtual-scroll",{deltaX:e,deltaY:n,event:s}),s.ctrlKey||s.lenisStopPropagation)return;let r=s.type.includes("touch"),o=s.type.includes("wheel");if(r&&this.isIos&&(s.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(s)),this._isDraggingSelection)){s.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=s.type==="touchstart"||s.type==="touchmove";let a=e===0&&n===0;if(this.options.syncTouch&&r&&s.type==="touchstart"&&a&&!this.isStopped&&!this.isLocked){this.internalReset();return}let l=this.options.gestureOrientation==="vertical"&&n===0||this.options.gestureOrientation==="horizontal"&&e===0,c=this.options.allowNestedScroll==="smooth";if(a||l&&!c)return;let h=Math.abs(e)>=Math.abs(n)?"horizontal":"vertical";if(this._adopter&&h!==(this.isHorizontal?"horizontal":"vertical"))return;let d=s.composedPath();d=d.slice(0,d.indexOf(this.rootElement));let f=this.options.prevent,u=v=>typeof f=="function"&&f?.(v)||v.hasAttribute?.("data-lenis-prevent")||h==="vertical"&&v.hasAttribute?.("data-lenis-prevent-vertical")||h==="horizontal"&&v.hasAttribute?.("data-lenis-prevent-horizontal")||r&&v.hasAttribute?.("data-lenis-prevent-touch")||o&&v.hasAttribute?.("data-lenis-prevent-wheel"),g=d.find(v=>v instanceof HTMLElement&&(u(v)||this.options.allowNestedScroll&&this.hasNestedScroll(v,{deltaX:e,deltaY:n})));if(g){c&&(o&&this.options.smoothWheel||r&&this.options.syncTouch)&&!d.slice(d.indexOf(g)).some(v=>v instanceof HTMLElement&&u(v))&&this.isNestedAdoptable(g)&&this.adoptNestedScroller(g,t);return}if(l)return;let y=this.options.syncTouch&&r||this.options.smoothWheel&&o,p=!y&&s.type==="touchmove"&&!s.cancelable;if(this.isStopped||this.isLocked&&!p){s.cancelable&&s.preventDefault();return}if(!y){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),s.lenisStopPropagation=!0;return}let m=n;this.options.gestureOrientation==="both"?m=Math.abs(n)>Math.abs(e)?n:e:this.options.gestureOrientation==="horizontal"&&(m=e),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?m:n)>0||this.animatedScroll===this.limit&&(this._adopter?m:n)<0))&&(s.lenisStopPropagation=!0),s.cancelable&&s.preventDefault();let x=r&&this.options.syncTouch,M=r&&s.type==="touchend";M&&(m=Math.sign(m)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+m,{programmatic:!1,...x?{lerp:M?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})};resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}onNativeScroll=()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let t=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-t,this.direction=Math.sign(this.animatedScroll-t),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}};settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}raf=t=>{let e=this.time||t;if(this.time=t,this.animate.advance((t-e)*.001),this.nestedInstances.size>0){for(let n of this.nestedInstances)n.time=e,n.raf(t);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)};get isAnimating(){if(this.animate.isRunning)return!0;for(let t of this.nestedInstances)if(t.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(t=>{this.time=t-1e3/60,this.raf(t)}))}scrollTo(t,{offset:e=0,immediate:n=!1,lock:s=!1,programmatic:r=!0,lerp:o=r?this.options.lerp:void 0,duration:a=r?this.options.duration:void 0,easing:l=r?this.options.easing:void 0,onStart:c,onComplete:h,force:d=!1,userData:f}={}){if(this.prefersReducedMotion&&(r?n=!0:(o=1,a=void 0,l=void 0)),(this.isStopped||this._isLocked)&&!d)return;let u=t,g=e;if(typeof u=="string"&&["top","left","start","#"].includes(u))u=0;else if(typeof u=="string"&&["bottom","right","end"].includes(u))u=this.limit;else{let y=null;if(typeof u=="string"?(y=u.startsWith("#")?document.getElementById(u.slice(1)):document.querySelector(u),y||(u==="#top"?u=0:console.warn("Lenis: Target not found",u))):u instanceof Element&&(y=u),y){if(this.options.wrapper!==window){let b=this.rootElement.getBoundingClientRect();g-=this.isHorizontal?b.left:b.top}let p=y.getBoundingClientRect(),m=getComputedStyle(y),x=this.isHorizontal?Number.parseFloat(m.scrollMarginLeft):Number.parseFloat(m.scrollMarginTop),M=getComputedStyle(this.rootElement),v=this.isHorizontal?Number.parseFloat(M.scrollPaddingLeft):Number.parseFloat(M.scrollPaddingTop);u=(this.isHorizontal?p.left:p.top)+this.animatedScroll-(Number.isNaN(x)?0:x)-(Number.isNaN(v)?0:v)}}if(typeof u=="number"){if(u+=g,this.options.infinite){if(r){this.targetScroll=this.animatedScroll=this.scroll;let y=u-this.animatedScroll;y>this.limit/2?u-=this.limit:y<-this.limit/2&&(u+=this.limit)}}else u=cf(0,u,this.limit);if(u===this.targetScroll){c?.(this),h?.(this);return}if(this.userData=f??{},n){this.animatedScroll=this.targetScroll=u,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}r||(this.targetScroll=u),typeof a=="number"&&typeof l!="function"?l=lf:typeof l=="function"&&typeof a!="number"&&(a=1),this.animate.fromTo(this.animatedScroll,u,{duration:a,easing:l,lerp:o,onStart:()=>{s&&(this.isLocked=!0),this.isScrolling="smooth",c?.(this)},onUpdate:(y,p)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=y-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=y,this.setScroll(this.scroll),r&&(this.targetScroll=y),p||this.emit(),p&&(this.internalReset(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let t of this.nestedInstances)t.rootElement.isConnected||(this.nestedInstances.delete(t),t.destroy())}isNestedAdoptable(t){return!(bo.has(t)||t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement||t.isContentEditable)}adoptNestedScroller(t,e){let n=getComputedStyle(t),s=["auto","overlay","scroll"].includes(n.overflowX)&&t.scrollWidth>t.clientWidth,r=["auto","overlay","scroll"].includes(n.overflowY)&&t.scrollHeight>t.clientHeight,o=s&&!r?"horizontal":"vertical",a=window.lenis?.horizontal,l=new df({wrapper:t,content:t.firstElementChild??t,eventsTarget:t,orientation:o,gestureOrientation:o,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._adopter=this,window.lenis&&(window.lenis.horizontal=a),this.nestedInstances.add(l),e.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(e)}hasNestedScroll(t,{deltaX:e,deltaY:n}){let s=Date.now();t._lenis||(t._lenis={});let r=t._lenis,o,a,l,c,h,d,f,u,g,y;if(s-(r.time??0)>2e3){r.time=Date.now();let _=window.getComputedStyle(t);if(r.computedStyle=_,o=["auto","overlay","scroll"].includes(_.overflowX),a=["auto","overlay","scroll"].includes(_.overflowY),h=["auto"].includes(_.overscrollBehaviorX),d=["auto"].includes(_.overscrollBehaviorY),r.hasOverflowX=o,r.hasOverflowY=a,!(o||a))return!1;f=t.scrollWidth,u=t.scrollHeight,g=t.clientWidth,y=t.clientHeight,l=f>g,c=u>y,r.isScrollableX=l,r.isScrollableY=c,r.scrollWidth=f,r.scrollHeight=u,r.clientWidth=g,r.clientHeight=y,r.hasOverscrollBehaviorX=h,r.hasOverscrollBehaviorY=d}else l=r.isScrollableX,c=r.isScrollableY,o=r.hasOverflowX,a=r.hasOverflowY,f=r.scrollWidth,u=r.scrollHeight,g=r.clientWidth,y=r.clientHeight,h=r.hasOverscrollBehaviorX,d=r.hasOverscrollBehaviorY;if(!(o&&l||a&&c))return!1;let p=Math.abs(e)>=Math.abs(n)?"horizontal":"vertical",m,x,M,v,b,T;if(p==="horizontal")m=Math.round(t.scrollLeft),x=f-g,M=e,v=o,b=l,T=h;else if(p==="vertical")m=Math.round(t.scrollTop),x=u-y,M=n,v=a,b=c,T=d;else return!1;return!T&&(m>=x||m<=0)?!0:(M>0?m<x:m>0)&&v&&b}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let t=this.options.wrapper;return this.isHorizontal?t.scrollX??t.scrollLeft:t.scrollY??t.scrollTop}get scroll(){return this.options.infinite?E_(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(t){this._isScrolling!==t&&(this._isScrolling=t,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(t){this._isStopped!==t&&(this._isStopped=t,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(t){this._isLocked!==t&&(this._isLocked=t,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let t="lenis";return this.options.autoToggle&&(t+=" lenis-autoToggle"),this.isStopped&&(t+=" lenis-stopped"),this.isLocked&&(t+=" lenis-locked"),this.isScrolling&&(t+=" lenis-scrolling"),this.isScrolling==="smooth"&&(t+=" lenis-smooth"),t}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(t=>{this.rootElement.classList.add(t)})}cleanUpClassName(){for(let t of Array.from(this.rootElement.classList))(t==="lenis"||t.startsWith("lenis-"))&&this.rootElement.classList.remove(t)}};var Bl=class extends zi{constructor(t){super(t)}load(t,e,n,s){let r=this,o=new io(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(a){let l=r.parse(JSON.parse(a));e&&e(l)},n,s)}parse(t){return new Eo(t)}},Eo=class{constructor(t){this.isFont=!0,this.type="Font",this.data=t}generateShapes(t,e=100,n="ltr"){let s=[],r=I_(t,e,this.data,n);for(let o=0,a=r.length;o<a;o++)s.push(...r[o].toShapes());return s}};function I_(i,t,e,n){let s=Array.from(i),r=t/e.resolution,o=(e.boundingBox.yMax-e.boundingBox.yMin+e.underlineThickness)*r,a=[],l=0,c=0;(n=="rtl"||n=="tb")&&s.reverse();for(let h=0;h<s.length;h++){let d=s[h];if(d===`
`)l=0,c-=o;else{let f=L_(d,r,l,c,e);n=="tb"?(l=0,c+=e.ascender*r):l+=f.offsetX,a.push(f.path)}}return a}function L_(i,t,e,n,s){let r=s.glyphs[i]||s.glyphs["?"];if(!r){console.error('THREE.Font: character "'+i+'" does not exists in font family '+s.familyName+".");return}let o=new lo,a,l,c,h,d,f,u,g;if(r.o){let y=r._cachedOutline||(r._cachedOutline=r.o.split(" "));for(let p=0,m=y.length;p<m;)switch(y[p++]){case"m":a=y[p++]*t+e,l=y[p++]*t+n,o.moveTo(a,l);break;case"l":a=y[p++]*t+e,l=y[p++]*t+n,o.lineTo(a,l);break;case"q":c=y[p++]*t+e,h=y[p++]*t+n,d=y[p++]*t+e,f=y[p++]*t+n,o.quadraticCurveTo(d,f,c,h);break;case"b":c=y[p++]*t+e,h=y[p++]*t+n,d=y[p++]*t+e,f=y[p++]*t+n,u=y[p++]*t+e,g=y[p++]*t+n,o.bezierCurveTo(d,f,u,g,c,h);break}}return{offsetX:r.ha*t,path:o}}var zl=class i extends ln{constructor(t,e={}){let n=e.font;if(n===void 0)super();else{let s=n.generateShapes(t,e.size,e.direction);e.depth===void 0&&(e.depth=50),e.bevelThickness===void 0&&(e.bevelThickness=10),e.bevelSize===void 0&&(e.bevelSize=8),e.bevelEnabled===void 0&&(e.bevelEnabled=!1),super(s,e)}this.type="TextGeometry"}toJSON(){return super.toJSON()}static fromJSON(t){let e=t.options;return e.font=new Eo(e.font.data),new i(e.text,e)}};var ff={glyphs:{0:{ha:776,x_min:0,x_max:0,o:"m 381 -8 q 640 48 555 -8 q 725 224 725 103 l 725 449 q 640 625 725 570 q 381 681 555 681 q 121 625 206 681 q 35 449 35 570 l 35 224 q 120 48 35 103 q 381 -8 205 -8 m 381 148 q 294 168 319 148 q 269 229 269 188 l 269 444 q 294 506 269 486 q 381 525 319 525 q 465 505 440 525 q 491 444 491 485 l 491 229 q 465 168 491 188 q 381 148 439 148"},1:{ha:742,x_min:0,x_max:0,o:"m 38 0 l 706 0 l 706 155 l 493 155 l 493 676 l 302 676 l 38 603 l 38 435 l 260 489 l 260 155 l 38 155"},2:{ha:798,x_min:0,x_max:0,o:"m 48 0 l 747 0 l 747 155 l 293 155 q 340 187 293 172 q 487 227 387 201 q 675 316 601 261 q 748 466 748 370 q 680 613 748 546 q 410 681 612 681 q 128 610 211 681 q 45 435 45 540 l 278 435 q 314 507 278 488 q 409 525 349 525 q 486 512 459 525 q 513 460 513 498 q 487 410 513 428 q 323 359 461 393 q 115 270 181 322 q 48 138 48 219"},3:{ha:797,x_min:0,x_max:0,o:"m 399 -8 q 678 51 602 -8 q 754 200 754 110 q 705 302 754 266 q 570 340 656 337 q 705 381 656 344 q 754 486 754 419 q 678 628 754 574 q 399 681 602 681 q 123 614 205 681 q 40 434 40 547 l 273 434 q 307 513 273 497 q 400 529 341 529 q 488 517 456 529 q 521 456 521 504 q 487 418 521 429 q 365 405 454 406 l 365 268 q 487 257 454 267 q 521 219 521 246 q 489 158 521 172 q 400 144 456 144 q 308 160 343 144 q 273 235 273 176 l 40 235 q 122 56 40 121 q 399 -8 205 -8"},4:{ha:775,x_min:0,x_max:0,o:"m 407 0 l 640 0 l 640 133 l 741 133 l 741 277 l 640 277 l 640 675 l 313 675 l 27 282 l 27 133 l 407 133 m 261 277 l 406 512 l 407 512 l 407 277"},5:{ha:786,x_min:0,x_max:0,o:"m 370 -7 q 649 54 562 -7 q 735 241 735 116 q 667 400 735 347 q 470 452 598 452 q 250 410 351 452 q 133 281 148 368 l 267 276 q 302 309 270 297 q 384 321 333 321 q 466 305 437 321 q 496 235 496 289 q 467 159 496 176 q 383 142 437 142 q 300 153 330 142 q 267 210 269 165 l 34 210 q 120 51 34 109 q 370 -7 206 -7 m 34 276 l 267 276 l 267 520 l 712 520 l 712 675 l 34 675"},6:{ha:796,x_min:0,x_max:0,o:"m 379 -7 q 668 61 591 -7 q 745 241 745 130 q 678 397 745 345 q 471 449 611 449 q 254 396 344 449 q 157 303 164 344 l 266 250 q 308 300 274 281 q 396 319 341 319 q 479 302 451 319 q 506 230 506 285 q 479 159 506 177 q 395 141 451 141 q 304 167 340 141 q 267 312 267 193 q 306 498 267 462 q 402 535 344 535 q 468 520 447 535 q 493 474 489 506 l 728 474 q 657 615 728 550 q 402 681 586 681 q 111 584 189 681 q 33 325 33 488 q 103 79 33 164 q 379 -7 174 -7"},7:{ha:716,x_min:0,x_max:0,o:"m 154 0 l 406 0 q 489 295 405 172 q 702 522 573 418 l 702 675 l 13 675 l 13 520 l 452 520 l 451 518 q 241 311 328 444 q 154 0 154 179"},8:{ha:784,x_min:0,x_max:0,o:"m 391 -8 q 652 56 566 -8 q 737 216 737 120 q 644 356 737 308 q 391 405 551 405 q 137 357 230 405 q 43 216 43 309 q 122 56 43 120 q 391 -8 201 -8 m 390 144 q 305 160 334 144 q 275 219 275 177 q 306 278 275 263 q 390 293 336 293 q 475 278 445 293 q 505 219 505 263 q 476 160 505 177 q 390 144 446 144 m 391 313 q 639 355 554 313 q 723 484 723 396 q 640 626 723 571 q 391 681 557 681 q 134 626 212 681 q 57 484 57 571 q 142 355 57 396 q 391 313 227 313 m 390 418 q 308 431 336 418 q 280 479 280 444 q 309 521 280 507 q 390 534 338 534 q 472 521 443 534 q 501 479 501 507 q 473 431 501 444 q 390 418 444 418"},9:{ha:799,x_min:0,x_max:0,o:"m 390 -7 q 681 92 603 -7 q 759 349 759 191 q 688 593 759 504 q 414 681 618 681 q 123 616 201 681 q 46 444 46 552 q 113 282 46 339 q 320 225 180 225 q 538 278 447 225 q 635 371 628 330 l 526 424 q 486 377 521 393 q 396 361 450 361 q 310 378 340 361 q 280 446 280 394 q 313 512 280 495 q 403 529 346 529 q 491 503 458 529 q 524 362 524 477 q 488 174 524 208 q 390 139 451 139 q 324 154 345 139 q 298 198 302 168 l 64 198 q 129 64 64 136 q 390 -7 195 -7"},J:{ha:858,x_min:0,x_max:0,o:"m 411 -6 q 696 55 601 -6 q 791 228 791 117 l 791 675 l 555 675 l 555 256 q 524 175 555 201 q 411 148 493 148 q 299 178 328 148 q 270 263 270 207 l 270 309 l 34 309 l 34 244 q 129 56 34 118 q 411 -6 224 -6"},U:{ha:898,x_min:0,x_max:0,o:"m 444 -3 q 740 61 642 -3 q 838 276 838 125 l 838 675 l 602 675 l 602 298 q 566 186 602 220 q 444 152 530 152 q 322 186 358 152 q 286 298 286 221 l 286 675 l 50 675 l 50 276 q 148 61 50 125 q 444 -3 246 -3"},S:{ha:870,x_min:0,x_max:0,o:"m 432 -3 q 726 58 634 -3 q 818 227 818 119 q 751 351 818 315 q 501 412 685 388 q 331 435 400 424 q 262 477 262 445 q 308 514 262 501 q 423 527 355 527 q 533 510 484 527 q 581 440 581 494 l 817 440 q 722 616 817 550 q 426 682 627 682 q 131 621 225 682 q 37 457 37 560 q 106 326 37 366 q 349 263 175 286 q 521 241 453 251 q 588 200 588 231 q 542 162 588 173 q 430 151 495 151 q 318 168 365 151 q 271 240 271 186 l 36 240 q 129 61 36 125 q 432 -3 222 -3"},T:{ha:832,x_min:0,x_max:0,o:"m 298 0 l 534 0 l 534 520 l 785 520 l 785 675 l 46 675 l 46 520 l 298 520"},P:{ha:823,x_min:0,x_max:0,o:"m 51 0 l 287 0 l 287 165 l 528 165 q 731 235 674 165 q 788 421 788 305 q 732 606 788 536 q 528 675 675 675 l 51 675 m 287 321 l 287 520 l 463 520 q 532 498 510 520 q 555 420 555 477 q 533 342 555 364 q 463 321 511 321"},R:{ha:852,x_min:0,x_max:0,o:"m 51 0 l 287 0 l 287 241 l 542 241 q 735 298 675 241 q 795 455 795 356 q 738 615 795 556 q 555 675 682 675 l 51 675 m 553 0 l 814 0 l 587 318 l 351 314 m 287 384 l 287 520 l 481 520 q 541 503 523 520 q 558 451 558 486 q 541 400 558 417 q 481 384 524 384"},I:{ha:406,x_min:0,x_max:0,o:"m 82 0 l 316 0 l 316 675 l 82 675"},N:{ha:1007,x_min:0,x_max:0,o:"m 51 0 l 286 0 l 286 511 l 288 511 l 565 0 l 935 0 l 935 675 l 700 675 l 699 178 l 698 178 l 428 675 l 51 675"},a:{ha:854,x_min:0,x_max:0,o:"m 327 -8 q 409 -1 370 -8 q 481 16 449 5 q 537 42 514 27 q 573 72 561 56 l 592 0 l 791 0 l 791 355 q 748 492 791 439 q 621 571 705 545 q 414 596 537 596 q 297 588 356 596 q 188 565 239 580 q 99 524 137 549 q 44 466 61 500 l 267 384 q 301 420 279 406 q 355 440 324 434 q 416 446 385 446 q 492 439 460 446 q 541 415 523 431 q 558 372 558 399 l 558 361 l 337 361 q 205 351 262 361 q 110 318 148 340 q 53 262 72 296 q 34 181 34 228 q 53 95 34 131 q 111 36 73 59 q 203 3 149 14 q 327 -8 257 -8 m 374 133 q 330 136 350 133 q 297 145 311 139 q 276 162 283 151 q 269 188 269 172 q 275 215 269 204 q 295 231 282 225 q 328 239 308 237 q 375 242 348 242 l 553 242 l 553 194 q 511 163 539 177 q 447 141 483 149 q 374 133 411 133"},b:{ha:854,x_min:0,x_max:0,o:"m 51 0 l 269 0 l 284 83 l 284 785 l 51 785 m 515 -4 q 735 75 657 -4 q 812 297 812 155 q 735 517 812 439 q 515 595 657 595 q 282 540 380 595 q 183 433 183 486 l 284 336 q 331 409 284 377 q 438 440 378 440 q 540 408 504 440 q 576 295 576 377 q 540 182 576 213 q 438 151 504 151 q 331 182 378 151 q 284 256 284 213 l 183 157 q 282 50 183 105 q 515 -4 380 -4"},c:{ha:796,x_min:0,x_max:0,o:"m 409 -6 q 652 45 567 -6 q 753 146 736 97 l 555 243 q 508 174 548 200 q 409 149 468 149 q 307 179 351 149 q 263 294 263 209 q 306 410 263 379 q 409 440 350 440 q 509 414 469 440 q 555 343 548 389 l 753 437 q 652 541 736 487 q 409 596 567 596 q 121 518 218 596 q 24 294 24 441 q 121 70 24 146 q 409 -6 218 -6"},A:{ha:940,x_min:0,x_max:0,o:"m 37 0 l 281 0 l 331 144 l 610 144 l 660 0 l 904 0 l 631 676 l 310 676 m 380 293 l 470 548 l 472 548 l 562 293"},B:{ha:870,x_min:0,x_max:0,o:"m 51 0 l 565 0 q 765 53 721 0 q 809 191 809 107 q 761 309 809 267 q 649 354 713 351 q 749 401 713 357 q 785 510 785 445 q 739 626 785 577 q 538 675 693 675 l 51 675 m 287 155 l 287 284 l 509 284 q 562 269 552 284 q 573 219 573 253 q 563 170 573 185 q 512 155 553 155 m 287 417 l 287 520 l 491 520 q 536 508 525 520 q 547 472 547 497 q 536 431 547 446 q 489 417 525 417"},C:{ha:862,x_min:0,x_max:0,o:"m 429 -4 q 730 82 642 -4 q 818 275 818 168 l 578 275 q 537 181 578 210 q 426 151 496 151 q 307 186 354 151 q 261 339 261 221 q 308 492 261 457 q 426 526 354 526 q 537 498 496 526 q 578 403 578 469 l 818 403 q 730 597 818 512 q 428 682 643 682 q 119 592 217 682 q 21 339 21 502 q 119 86 21 177 q 429 -4 217 -4"}," ":{ha:326,x_min:0,x_max:0,o:""}},familyName:"Anybody",ascender:900,descender:-200,underlinePosition:-100,underlineThickness:50,boundingBox:{yMin:-200,xMin:0,yMax:900,xMax:1e3},resolution:1e3,original_font_information:{}},Eh=[{c:"white",p:[354.5,-78.5,210,-78.8,203,-111.8,203.5,-114.2,254,-115,230,-225.8,229.2,-234.5,270.8,-234.2,296,-115.5,297.5,-114.2,346.5,-114.2,350.8,-100.2],h:[]},{c:"white",p:[24.2,-78.5,-17,-78.8,-46,-218.8,-48,-223.5,-48.8,-234.5,-7.2,-233.8,12.8,-135,24.8,-83.2],h:[]},{c:"white",p:[-209.5,-87.5,-218,-81.5,-228.2,-78.5,-348.8,-78.5,-382,-234.2,-340.2,-234.5,-332.2,-198,-330.2,-196.2,-252.5,-196.2,-239,-192.2,-228.5,-185.2,-223.2,-179,-217.2,-166.2,-205.2,-110.2,-205.2,-97.8],h:[[-315.2,-116,-313.5,-114.2,-257.8,-114.2,-253.8,-116.2,-251,-120.8,-251.2,-129,-256,-151.8,-260,-159.8,-268,-164.5,-324,-164.5,-325,-163.2,-324.2,-158,-322.2,-153.2]]},{c:"white",p:[184.8,-91,177.2,-83.5,167.8,-79.5,158.2,-77.5,154,-78.5,45.2,-78.5,12,-234.2,53.5,-234.5,54.8,-233,76.8,-125,78.8,-120.2,78.8,-116,80.5,-114.2,135.2,-114.2,138.5,-115.2,143,-120,143,-128.8,120,-234.2,161.5,-234.5,164.8,-224.2,186.8,-116,188.8,-111.8,187.8,-108,188.8,-103],h:[]},{c:"white",p:[-42.2,-90,-51.8,-81.5,-67.8,-77.5,-72.5,-78.5,-182.8,-78.5,-185,-83.8,-192,-120.8,-194,-125,-196,-139.8,-198,-144.5,-203,-172.8,-215,-224.5,-216,-234.2,-174.8,-234.5,-162.2,-176.2,-161.2,-175.2,-149.8,-175.2,-120.5,-234.5,-73.5,-234.5,-74.2,-229.2,-100,-175.8,-83.2,-173.2,-69.8,-169.2,-58,-162.2,-53.5,-157.5,-46.2,-141.8,-44.2,-127,-40.2,-112,-40,-98],h:[[-155,-142.8,-148.5,-114.2,-90.8,-114.2,-87,-117,-85,-122.2,-86.2,-129.8,-89.2,-136.8,-93.8,-141.2,-98.5,-143.2]]},{c:"white",p:[221.5,98.5,78,98.5,77,97.5,70,64.2,70.5,61.8,121,61,96,-53.8,96.2,-58.2,137.8,-57.8,162.8,62,213.8,62,220.8,89.8],h:[]},{c:"white",p:[65.8,98,-46.8,98.5,-62,96.5,-76.5,90.5,-86,81,-90,72.5,-97,43.5,-98,27.8,-97,23,-91.8,13.8,-87,9,-80.8,5.8,-69,2.8,-6.2,2.8,0,-1,1,-3.8,-1,-16.8,-5.5,-21.5,-14,-24.5,-111,-24.5,-118,-58,-1.5,-58.2,12.8,-54.2,25.8,-46,31.8,-39.8,37.8,-30,45.8,2,46,16.5,44.8,22,40.8,27.2,34.5,31.5,17.8,35.5,-48.5,35.5,-53.2,39.2,-54.2,46.8,-50,56.5,-44.5,61.8,-41.5,62.8,57.2,61.8,59.8,67],h:[]},{c:"white",p:[-251.8,98.5,-254,94.5,-255,85.2,-257,80.5,-259,66.2,-263,53,-265,38.2,-267,33.5,-279,-24.8,-278,-39.2,-274,-47,-267.2,-53,-260.8,-56.2,-252,-58.2,-136.5,-58.2,-135.2,-57,-124.2,-1,-119.2,17.8,-103.2,98.2,-143.8,98.5,-145,97.2,-170.2,-21.8,-222,-22.5,-230.8,-19.5,-234.2,-13.8,-211,98.2],h:[]},{c:"white",p:[-272.5,98.5,-312.8,98.5,-314,97.2,-331,14.2,-333,9.5,-335,-4.8,-337,-11.8,-340.2,-16.8,-348.5,-22.5,-357,-24.5,-420,-24.5,-424,-39.5,-426.8,-58.2,-338.5,-58.2,-329.2,-56.2,-313.5,-48.2,-306.2,-41,-299.2,-29.2,-295.2,-15.2,-294.2,-6,-292.2,-1.2,-287.2,27,-274.2,84],h:[]},{c:"magenta",p:[418.5,100.2,410,106.8,406.8,106.2,403.5,102.5,397.8,102.5,390.5,104.2,378,114.2,357.2,115.5,346,108,344,85.5,341.5,81.5,338.2,81,329.8,84,332.8,90.8,333.5,96.5,329,101.2,324.8,101.5,318,94.2,312,67.8,307,56,297,47.5,285,32.5,278,32.5,276.2,31,271,21.5,268.8,8.5,250.5,-9.8,243.2,-14.5,243.2,-17.2,247.2,-19.8,249.2,-24.5,250.8,-24.5,257,-20.5,267.2,-16.8,275.2,-10.2,290.5,-3,297.2,1.8,305,1.8,311,6.8,321.5,8.8,334.5,14.5,346,15.8,351.5,23.2,364.2,23.2,375.2,32.8,380,34.5,384.5,39.5,394.2,38.2,406.8,49.8,422.5,56,425.8,59.8,425.8,63.5,423.8,67,414.8,74.8,411.8,81.5,412.2,86,418.8,96.8],h:[]},{c:"yellow",p:[351.5,178,349.2,177,346.8,168.2,341.2,163.8,336.5,162.8,323.8,177.8,318.8,181.5,280,190.2,272,159.5,277,142.8,268,121.2,258.2,78.5,254.8,54.2,228,-10.5,228.2,-12.8,238.8,-13.5,244,4,249.5,12.5,253,23.8,288.5,73.2,296,95.2,305.8,102.5,317.2,107,316.2,111.2,306,114.8,304.8,117.8,308.5,120.5,322.2,125,333,139.5,347,147.2,352.8,153.8,355.8,161.2,356,166.2],h:[]},{c:"yellow",p:[331.2,195,334.5,184.5,343.5,186.8,343,197.2,336,197.5],h:[]},{c:"yellow",p:[324.2,229.8,311,235.5,307,235.5,295,228.8,295,218.5,301.5,212.8,308.5,212.2,317.2,223.8,324.2,226.8],h:[]},{c:"green",p:[427.8,-19.5,423.8,-12.2,421.8,-3.8,412.5,12.8,407,15.5,396,15.5,390.8,13.5,380.2,12.5,370.8,6.5,332,-3.5,313.8,-4.8,309,-8.2,303,-8.5,296.2,-14.8,288.5,-27.5,278,-30.5,264.2,-30.5,253,-35.5,250.2,-40.2,250,-43.5,252,-45.2,273.2,-45,295.8,-40.2,313,-40.5,325.5,-43,368,-43.2,395.8,-46.2,401.8,-48.5,408,-53.5,410.8,-53.5,420.8,-46.5],h:[]},{c:"cyan",p:[221.5,-20,216,-36.5,214.8,-44.5,213,-47,213.5,-50.5,238.5,-47,244,-41.2,243.8,-37.2,241.8,-33.8,232.2,-24.8,225.2,-20.5],h:[]}],wh=[[-89.362,14.415,-89.355,14.475,-89.246,14.573,-89.16,14.581,-89.144,14.708,-89.232,14.848,-89.169,14.952,-89.189,14.996,-89.161,15.06,-88.973,15.14,-88.399,15.573,-88.317,15.675,-88.242,15.688,-88.221,15.726,-88.145,15.684,-88.036,15.771,-88.042,15.787,-87.992,15.785,-87.934,15.819,-87.924,15.842,-87.951,15.867,-87.76,15.899,-87.722,15.923,-87.626,15.888,-87.636,15.903,-87.591,15.935,-87.617,15.895,-87.479,15.786,-87.345,15.85,-86.953,15.763,-86.879,15.764,-86.771,15.806,-86.699,15.789,-86.471,15.804,-86.375,15.771,-86.172,15.887,-85.995,15.901,-85.933,15.937,-85.903,15.983,-85.919,16.004,-86.008,16.031,-85.703,15.976,-85.687,15.935,-85.656,15.949,-85.608,15.907,-85.489,15.87,-85.254,15.884,-85.076,15.986,-85,15.988,-84.662,15.866,-84.681,15.794,-84.66,15.774,-84.616,15.78,-84.609,15.809,-84.575,15.784,-84.477,15.779,-84.453,15.796,-84.578,15.822,-84.642,15.863,-84.295,15.811,-83.894,15.485,-83.73,15.402,-83.751,15.387,-83.863,15.449,-83.906,15.452,-83.946,15.518,-84.004,15.537,-84.055,15.511,-84.089,15.525,-84.069,15.548,-84.104,15.551,-84.076,15.49,-84.089,15.483,-84.13,15.551,-84.213,15.551,-84.18,15.514,-84.186,15.483,-84.147,15.535,-84.128,15.533,-84.092,15.451,-84.124,15.43,-84.082,15.36,-84.035,15.342,-84.035,15.38,-84,15.309,-83.932,15.312,-83.959,15.292,-83.922,15.248,-83.822,15.271,-83.892,15.323,-84.001,15.36,-84.035,15.401,-83.994,15.421,-83.814,15.322,-83.795,15.298,-83.816,15.278,-83.775,15.286,-83.76,15.202,-83.747,15.223,-83.731,15.203,-83.69,15.246,-83.634,15.256,-83.623,15.296,-83.528,15.284,-83.533,15.211,-83.593,15.237,-83.621,15.176,-83.596,15.209,-83.574,15.16,-83.482,15.216,-83.53,15.301,-83.61,15.305,-83.61,15.325,-83.725,15.376,-83.703,15.402,-83.408,15.266,-83.356,15.23,-83.284,15.068,-83.13,14.997,-83.266,14.982,-83.286,14.992,-83.273,15.003,-83.349,14.997,-83.39,15.031,-83.415,14.997,-83.459,14.982,-83.509,15.011,-83.527,14.948,-83.547,14.955,-83.54,14.941,-83.604,14.909,-83.616,14.873,-83.692,14.887,-83.714,14.867,-83.705,14.838,-83.746,14.852,-83.765,14.829,-83.821,14.825,-83.801,14.804,-83.869,14.777,-83.925,14.804,-83.925,14.763,-84.041,14.76,-84.112,14.793,-84.123,14.784,-84.095,14.736,-84.168,14.715,-84.262,14.758,-84.267,14.678,-84.338,14.675,-84.363,14.716,-84.408,14.649,-84.483,14.619,-84.534,14.634,-84.527,14.66,-84.699,14.675,-84.792,14.821,-84.904,14.817,-85.016,14.728,-85.033,14.669,-85.054,14.663,-85.02,14.634,-85.048,14.606,-85.022,14.606,-85.086,14.544,-85.119,14.574,-85.145,14.564,-85.152,14.486,-85.206,14.407,-85.159,14.361,-85.17,14.322,-85.321,14.281,-85.384,14.226,-85.432,14.133,-85.511,14.094,-85.528,14.051,-85.594,14.033,-85.651,13.982,-85.727,13.965,-85.747,13.888,-85.723,13.863,-85.742,13.824,-85.824,13.848,-85.862,13.904,-85.929,13.912,-86.028,13.996,-86.02,14.055,-86.122,14.027,-86.34,13.757,-86.41,13.749,-86.448,13.773,-86.491,13.759,-86.542,13.782,-86.727,13.768,-86.761,13.749,-86.774,13.655,-86.751,13.624,-86.757,13.559,-86.724,13.439,-86.74,13.382,-86.71,13.349,-86.704,13.299,-86.749,13.261,-86.85,13.289,-86.911,13.239,-86.935,13.185,-86.923,13.086,-87.035,12.98,-87.085,12.996,-87.314,12.982,-87.269,13.029,-87.317,13.034,-87.353,13.072,-87.351,13.088,-87.304,13.098,-87.419,13.111,-87.436,13.189,-87.512,13.287,-87.44,13.359,-87.379,13.372,-87.401,13.411,-87.447,13.42,-87.482,13.359,-87.547,13.355,-87.543,13.372,-87.581,13.383,-87.618,13.372,-87.606,13.407,-87.624,13.466,-87.66,13.441,-87.651,13.412,-87.693,13.366,-87.739,13.362,-87.817,13.406,-87.721,13.461,-87.733,13.508,-87.779,13.51,-87.79,13.533,-87.704,13.815,-87.791,13.87,-87.818,13.916,-87.861,13.89,-87.955,13.892,-88.015,13.866,-88.099,13.99,-88.235,13.993,-88.236,13.938,-88.285,13.906,-88.355,13.891,-88.36,13.872,-88.497,13.851,-88.504,13.984,-88.691,14.01,-88.705,14.038,-88.747,14.052,-88.746,14.111,-88.839,14.1,-88.881,14.184,-88.906,14.2,-88.966,14.191,-89.033,14.324,-89.094,14.345,-89.107,14.396,-89.154,14.351],[-86.606,16.285,-86.57,16.332,-86.44,16.396,-86.332,16.429,-86.182,16.428,-86.312,16.413,-86.548,16.313,-86.6,16.269],[-85.947,16.403,-85.884,16.503,-85.851,16.517,-85.817,16.498],[-87.615,13.29,-87.624,13.253,-87.667,13.256,-87.674,13.284]];var wo=new U;function Jn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;wo.copy(t),wo[n]=0,wo.normalize();let c=.5*o/(o+a),h=1-wo.angleTo(i)/l;return Math.sign(wo[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Hl=class i extends qe{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new U,c=new U,h=new U(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,g=d.length/6,y=new U,p=.5/o;for(let m=0,x=0;m<d.length;m+=3,x+=2)switch(l.fromArray(d,m),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),d[m+0]=h.x*Math.sign(l.x)+c.x*r,d[m+1]=h.y*Math.sign(l.y)+c.y*r,d[m+2]=h.z*Math.sign(l.z)+c.z*r,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/g)){case 0:y.set(1,0,0),u[x+0]=Jn(y,c,"z","y",r,n),u[x+1]=1-Jn(y,c,"y","z",r,e);break;case 1:y.set(-1,0,0),u[x+0]=1-Jn(y,c,"z","y",r,n),u[x+1]=1-Jn(y,c,"y","z",r,e);break;case 2:y.set(0,1,0),u[x+0]=1-Jn(y,c,"x","z",r,t),u[x+1]=Jn(y,c,"z","x",r,n);break;case 3:y.set(0,-1,0),u[x+0]=1-Jn(y,c,"x","z",r,t),u[x+1]=1-Jn(y,c,"z","x",r,n);break;case 4:y.set(0,0,1),u[x+0]=1-Jn(y,c,"x","y",r,t),u[x+1]=1-Jn(y,c,"y","x",r,e);break;case 5:y.set(0,0,-1),u[x+0]=Jn(y,c,"x","y",r,t),u[x+1]=1-Jn(y,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function pf(i,t=Math.PI/3){let e=i.index?i.toNonIndexed():i,n=e.attributes.position,s=n.count,r;if(n.isBufferAttribute===!0&&n.itemSize===3&&n.normalized===!1)r=n.array;else{r=new Float64Array(s*3);for(let v=0;v<s;v++)r[3*v+0]=n.getX(v),r[3*v+1]=n.getY(v),r[3*v+2]=n.getZ(v)}let o=Math.cos(t),a=(1+1e-10)*100,l=s/3,c=new Float64Array(l*3);for(let v=0;v<l;v++){let b=9*v,T=r[b+0],_=r[b+1],E=r[b+2],I=r[b+3],w=r[b+4],C=r[b+5],L=r[b+6],F=r[b+7],P=r[b+8],O=L-I,G=F-w,D=P-C,j=T-I,W=_-w,q=E-C,X=G*q-D*W,pt=D*j-O*q,At=O*W-G*j,z=1/(Math.sqrt(X*X+pt*pt+At*At)||1);c[3*v+0]=X*z,c[3*v+1]=pt*z,c[3*v+2]=At*z}let h=new Int32Array(s),d=new Float64Array(s*3),f=1;for(;f<s*2;)f<<=1;let u=f-1,g=new Int32Array(f),y=0;for(let v=0;v<s;v++){let b=3*v,T=Math.trunc(r[b+0]*a),_=Math.trunc(r[b+1]*a),E=Math.trunc(r[b+2]*a),I=(Math.imul(T,73856093)^Math.imul(_,19349663)^Math.imul(E,83492791))&u;for(;;){let w=g[I];if(w===0){let L=3*y;d[L+0]=T,d[L+1]=_,d[L+2]=E,g[I]=y+1,h[v]=y++;break}let C=3*(w-1);if(d[C+0]===T&&d[C+1]===_&&d[C+2]===E){h[v]=w-1;break}I=I+1&u}}let p=new Int32Array(y+1);for(let v=0;v<s;v++)p[h[v]+1]++;for(let v=0;v<y;v++)p[v+1]+=p[v];let m=new Int32Array(s),x=p.slice(0,y);for(let v=0;v<l;v++){let b=3*v;m[x[h[b+0]]++]=v,m[x[h[b+1]]++]=v,m[x[h[b+2]]++]=v}let M=new Float32Array(s*3);for(let v=0;v<l;v++){let b=3*v,T=c[b+0],_=c[b+1],E=c[b+2];for(let I=0;I<3;I++){let w=b+I,C=h[w],L=0,F=0,P=0;for(let G=p[C],D=p[C+1];G<D;G++){let j=3*m[G],W=c[j+0],q=c[j+1],X=c[j+2];T*W+_*q+E*X>o&&(L+=W,F+=q,P+=X)}let O=1/(Math.sqrt(L*L+F*F+P*P)||1);M[3*w+0]=L*O,M[3*w+1]=F*O,M[3*w+2]=P*O}}return e.setAttribute("normal",new zn(M,3,!1)),e}function Ao(i){let t=i>>>0,e=()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296};return e.in=(n,s)=>n+(s-n)*e(),e.int=(n,s)=>Math.floor(e.in(n,s+1)),e.pick=n=>n[Math.floor(e()*n.length)],e.shuffle=n=>{let s=[...n];for(let r=s.length-1;r>0;r--){let o=Math.floor(e()*(r+1));[s[r],s[o]]=[s[o],s[r]]}return s},e}var kl=(i,t,e)=>{let n=Math.imul(i,374761393)+Math.imul(t,668265263)+Math.imul(e,1274126177);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296};function Wn(i,t,e=0){let n=Math.floor(i),s=Math.floor(t),r=i-n,o=t-s,a=r*r*(3-2*r),l=o*o*(3-2*o),c=kl(n,s,e),h=kl(n+1,s,e),d=kl(n,s+1,e),f=kl(n+1,s+1,e);return c+(h-c)*a+(d-c)*l+(c-h-d+f)*a*l}var Cs=(i,t,e=0,n=4)=>{let s=0,r=.5;for(let o=0;o<n;o++)s+=r*Wn(i,t,e+o*17),i*=2.03,t*=2.03,r*=.5;return s},Th=new Map,Vl=(i,t)=>(Th.has(i)||Th.set(i,t()),Th.get(i));function Wl(i,t,e,{color:n,rep:s=[1,1]}={}){let r=document.createElement("canvas");r.width=i,r.height=t;let o=r.getContext("2d"),a=o.createImageData(i,t);for(let c=0;c<t;c++)for(let h=0;h<i;h++){let d=e(h,c),f=(c*i+h)*4;if(n){let u=n(d,h,c);a.data[f]=u[0],a.data[f+1]=u[1],a.data[f+2]=u[2]}else a.data[f]=a.data[f+1]=a.data[f+2]=Math.max(0,Math.min(255,d*255));a.data[f+3]=255}o.putImageData(a,0,0);let l=new _s(r);return l.wrapS=l.wrapT=wn,l.repeat.set(...s),l.anisotropy=4,n&&(l.colorSpace=Ze),l}var Ah=(i,t)=>(e,n)=>{let s=e/t,r=n/t,o=i(e,n),a=i(e-t,n),l=i(e,n-t),c=i(e-t,n-t);return(o*(1-s)+a*s)*(1-r)+(l*(1-s)+c*s)*r},mf=(i=14)=>Vl("weave"+i,()=>Wl(64,64,(t,e)=>{let n=Math.floor(t/8),s=Math.floor(e/8),r=(n+s)%2,o=t%8/8,a=e%8/8;return .25+.6*Math.sin((r?o:a)*Math.PI)*(.75+.25*Math.sin((r?a:o)*Math.PI))+Wn(t*.7,e*.7)*.12},{rep:[i,i]})),gf=(i=4)=>Vl("grain"+i,()=>Wl(128,128,Ah((t,e)=>Cs(t*.22,e*.22,5)*.7+Wn(t,e,8)*.3,128),{rep:[i,i]})),ql=(i=2)=>Vl("brush"+i,()=>Wl(256,64,Ah((t,e)=>.35+Wn(t*.035,e*1.7,3)*.4+Wn(t*.12,e*3.1,9)*.25,256),{rep:[i,i*2]})),Rh=()=>Vl("wood",()=>Wl(256,256,Ah((t,e)=>{let n=t/256,s=e/256,r=Cs(n*2.2,s*9,2)*1.8;return(Math.sin((s*9+r)*6.283)*.5+.5)*.55+Wn(t*.05,e*1.4,4)*.3+Wn(t*.3,e*.9,6)*.15},256),{color:t=>[214-t*62,160-t*62,104-t*52]})),de={navy:"#062f5e",blue:"#35a2db",yellow:"#ffe100",magenta:"#de087c",green:"#96be2a",orange:"#f58220",white:"#ffffff"},N_=[[de.yellow,de.magenta,de.green,de.blue,de.navy],[de.blue,de.yellow,de.orange,de.magenta,de.navy],[de.green,de.yellow,de.blue,de.magenta,de.navy],[de.magenta,de.orange,de.yellow,de.blue,de.navy],[de.orange,de.yellow,de.magenta,de.blue,de.navy]];function Gl(i,t,e,n,s,r,o){i.fillStyle=r;for(let a=0,l=0;a<=s;a+=o*.5,l++)for(let c=l%2*o/2;c<n+o;c+=o){let h=o*.5*(a/s);h>.5&&(i.beginPath(),i.arc(t+c,e+a,h,0,7),i.fill())}}var xf={olas(i,t,e,n,s,r,o){let a=u=>u.in(0,6.28),l=o.in(4.5,7.5),c=s*o.in(.3,.5),h=a(o),d=o()<.5?-1:1;Gl(i,0,n-s*1.4,t,s*1.9,r[3],s*.15);let f=(e-n)/5.4;r.forEach((u,g)=>{i.fillStyle=u,i.beginPath(),i.moveTo(0,e);for(let y=0;y<=90;y++){let p=y/90;i.lineTo(p*t,n+g*f*(1+.25*Math.sin(p*5+g))+Math.sin(d*p*l+h+g*.25)*c+Math.sin(p*l*1.8+h*2+g*.45)*c*.25)}i.lineTo(t,e),i.fill()})},mosaico(i,t,e,n,s,r,o){let a=Math.max(5,Math.round(t/s/.92)),l=t/a,c=n-l*.9,h=Math.ceil((e-c)/l),d=[...r,de.white];for(let f=0;f<a;f++)for(let u=0;u<h;u++){if(u<2&&Wn(f*.9,u*2,o.seed)>(u?.72:.42))continue;let g=f*l,y=c+u*l,[p,m,x]=o.shuffle(d),M=o.int(0,7),v=o.int(0,3);i.save(),i.beginPath(),i.rect(g-.5,y-.5,l+1,l+1),i.clip(),i.translate(g+l/2,y+l/2),i.rotate(v*Math.PI/2),i.translate(-l/2,-l/2),i.fillStyle=p,i.fillRect(-1,-1,l+2,l+2),i.fillStyle=m;let b=(T,_,E)=>{i.beginPath(),i.arc(T,_,E,0,7),i.fill()};if(M===0)b(0,0,l);else if(M===1)b(l/2,l/2,l*.4),i.fillStyle=x,b(l/2,l/2,l*.18);else if(M===2)for(let[T,_]of[[1,m],[.75,p],[.5,x],[.25,p]])i.fillStyle=_,b(0,0,l*T);else if(M===3)i.beginPath(),i.moveTo(0,0),i.lineTo(l,0),i.lineTo(0,l),i.fill();else if(M===4)for(let T=0;T<4;T++)for(let _=0;_<4;_++)(T+_)%2&&i.fillRect(T*l/4,_*l/4,l/4+.5,l/4+.5);else if(M===5)for(let T=0;T<4;T++)i.fillRect(0,T*l/4,l,l/8);else M===6?(b(l/2,0,l/2),i.fillStyle=x,b(l/2,l,l/2)):Gl(i,0,0,l,l,m,l/5);i.restore()}},relieve(i,t,e,n,s,r,o){Gl(i,0,n-s*1.1,t,s*1.6,r[0],s*.15),i.save(),i.beginPath(),i.moveTo(0,e);let a=o.in(0,6);for(let c=0;c<=80;c++)i.lineTo(c/80*t,n+Math.sin(c/80*5+a)*s*.3);i.lineTo(t,e),i.clip(),i.fillStyle=r[4],i.fillRect(0,0,t,e);let l=[r[3],de.white,r[1],r[0],r[2],r[4],r[3],r[0]];for(let c=0;c<4;c++){let h=t*(c+o.in(.1,.9))/4,d=o.in(n+s*.3,e),f=o.int(0,9999),u=s*o.in(1.5,2.4);for(let g=0;g<9;g++){let y=u*(1-g/9);i.fillStyle=l[(g+c)%l.length],i.beginPath();for(let p=0;p<=100;p++){let m=p/100*6.2832,x=y*(.72+.6*Wn(Math.cos(m)*1.3+5+g*.05,Math.sin(m)*1.3+5,f));i.lineTo(h+Math.cos(m)*x*1.35,d+Math.sin(m)*x)}i.fill()}}i.restore()},corrientes(i,t,e,n,s,r,o){let a=o.int(0,9999),l=Math.round(t/s*15);i.lineCap="round";for(let c=0;c<l*2;c++){let h=o.in(-.1,1.05)*t,d=n+Math.pow(o(),.8)*(e-n+s*.4),f=Math.floor(Wn(h/t*3.2,d/e*4,a+3)*6.4);i.strokeStyle=[...r,de.magenta,de.yellow][f%7],i.lineWidth=s*o.in(.035,.12),i.beginPath(),i.moveTo(h,d);for(let u=0;u<46;u++){let g=(Wn(h/s*.32,d/s*.42,a)-.5)*3.4;if(h+=Math.cos(g)*s*.06,d+=Math.sin(g)*s*.06,d<n-s*.75)break;i.lineTo(h,d)}i.stroke()}},tropico(i,t,e,n,s,r,o){let a=i.createLinearGradient(0,n-s*.2,0,e),l=o.pick([[de.yellow,de.orange,de.magenta],[de.blue,"#8fd3f5",de.yellow],[de.magenta,"#ff7a3c",de.yellow]]);l.forEach((g,y)=>a.addColorStop(y/2,g)),Gl(i,0,n-s*1.2,t,s*1.25,l[0],s*.15),i.fillStyle=a,i.fillRect(0,n-1,t,e);let c=o.in(.3,.75)*t,h=s*o.in(.75,1.05),d=n+(e-n)*.42;i.fillStyle=de.white,i.beginPath(),i.arc(c,d,h,0,7),i.fill();let f=o.int(0,9999);[de.blue,de.green,"#0e5aa0",de.navy].forEach((g,y)=>{i.fillStyle=g,i.beginPath(),i.moveTo(0,e);for(let p=0;p<=120;p++){let m=p/120;i.lineTo(m*t,n+(e-n)*(.42+y*.16)-(Cs(m*(3+y),y*7,f)-.4)*s*1.8)}i.lineTo(t,e),i.fill()});let u=(g,y,p,m)=>{i.strokeStyle=i.fillStyle=m,i.lineWidth=p*.07,i.lineCap="round";let x=o.in(-.25,.25)*p;i.beginPath(),i.moveTo(g,y),i.quadraticCurveTo(g+x*.2,y-p*.5,g+x,y-p),i.stroke();for(let M=0;M<11;M++){let v=-Math.PI*(M/10)+o.in(-.1,.1),b=p*o.in(.5,.68),T=g+x+Math.cos(v)*b,_=y-p+Math.sin(v)*b*.62+b*.42;i.beginPath(),i.moveTo(g+x,y-p),i.quadraticCurveTo(g+x+Math.cos(v)*b*.55,y-p+Math.sin(v)*b*.9-p*.05,T,_),i.quadraticCurveTo(g+x+Math.cos(v)*b*.45,y-p+Math.sin(v)*b*.78+p*.015,g+x,y-p),i.fill()}};for(let g=0;g<7;g++)u(t*(g+o.in(.15,.85))/7,e+s*.1,s*o.in(1.1,1.9),g%2?"#04224a":de.navy)}},To=Object.keys(xf);function Xl(i,t,e,n,s,r){let o=Ao(r);o.seed=r%997;let a=To[r%To.length];i.save(),xf[a](i,t,e,n,s,o.pick(N_),o),i.restore()}function _f(i,t,e,n,s){let r=new Map,o=(p,m)=>Math.round(p*512)+"_"+Math.round(m*512),a=(p,m)=>p<0||m<0||p>=t||m>=e?-1:i[m*t+p],l=(p,m)=>{let x=o(...p);r.has(x)||r.set(x,[]),r.get(x).push([p,m])};for(let p=-1;p<e;p++)for(let m=-1;m<t;m++){let x=a(m,p),M=a(m+1,p),v=a(m+1,p+1),b=a(m,p+1),T=x>n|(M>n)<<1|(v>n)<<2|(b>n)<<3;if(!T||T===15)continue;let _=(L,F)=>(n-L)/(F-L),E=[m+_(x,M),p],I=[m+1,p+_(M,v)],w=[m+_(b,v),p+1],C=[m,p+_(x,b)];({1:[[E,C]],2:[[I,E]],3:[[I,C]],4:[[w,I]],5:[[E,C],[w,I]],6:[[w,E]],7:[[w,C]],8:[[C,w]],9:[[E,w]],10:[[I,E],[C,w]],11:[[I,w]],12:[[C,I]],13:[[E,I]],14:[[C,E]]})[T].forEach(L=>l(...L))}let c=[];for(;r.size;){let[p,m]=r.entries().next().value,x=[],M=m[0][0],v=p;for(let b=0;b<2e4;b++){let T=r.get(v);if(!T)break;let _=T.pop();if(T.length||r.delete(v),x.push(M),M=_[1],v=o(...M),v===p)break}x.length>7&&c.push(x)}let h=p=>p.map((m,x)=>{let M=p[(x+p.length-1)%p.length],v=p[(x+1)%p.length];return new xt(...s((M[0]+m[0]*2+v[0])/4,(M[1]+m[1]*2+v[1])/4))}),d=c.map(h).map(p=>({p,a:Bn.area(p)})),f=d.reduce((p,m)=>Math.abs(m.a)>Math.abs(p)?m.a:p,0),u=Math.sign(f),g=d.filter(p=>p.a*u>.012).map(p=>({shape:new Je(p.p),p:p.p})),y=(p,m)=>{let x=!1;for(let M=0,v=m.length-1;M<m.length;v=M++)m[M].y>p.y!=m[v].y>p.y&&p.x<(m[v].x-m[M].x)*(p.y-m[M].y)/(m[v].y-m[M].y)+m[M].x&&(x=!x);return x};return d.filter(p=>p.a*u<-.012).forEach(p=>{let m=g.find(x=>y(p.p[0],x.p));m&&m.shape.holes.push(new ci(p.p))}),g.map(p=>p.shape)}function vf(){let i=new Oi,t=(e,n,s,r,o,a,l,c="#fff")=>{let h=new oe(new qe(e,n,s),new Ue({color:new zt(c).multiplyScalar(l)}));return h.position.set(r,o,a),h.lookAt(0,0,0),i.add(h),h};return i.add(new oe(new ze(30,32,16),new Ue({color:new zt(.62,.65,.7),side:We}))),t(11,7,.2,-9,13,9,7),t(2.2,14,.2,15,2,6,5,"#e8f3ff"),t(2,12,.2,-16,0,4,3.2,"#fff4e2"),t(9,2,.2,5,15,-6,4),t(16,16,.2,0,-14,4,.75,"#dfeaf5"),i}function yf(i){let t="shadowmap_pars_fragment",e=le[t],n="float getShadow( sampler2D shadowMap",s=e.lastIndexOf(n);if(s<0)return!1;let r=e.indexOf("{",s),o=1,a=r+1;for(;o&&a<e.length;)e[a]==="{"&&o++,e[a]==="}"&&o--,a++;let l=`{
    shadowCoord.xyz /= shadowCoord.w; shadowCoord.z += shadowBias;
    if ( shadowCoord.x < 0. || shadowCoord.x > 1. || shadowCoord.y < 0. || shadowCoord.y > 1. || shadowCoord.z > 1. ) return 1.;
    vec2 px = 1. / shadowMapSize; const int TB = JP_B, TS = JP_S; float bias = .15 / shadowRadius; float phi = 6.2832 * fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( .06711056, .00583715 ) ) ) );
    float sum = 0., n = 0., search = shadowRadius * .055;
    for ( int i = 0; i < TB; i ++ ) { float f = float( i ), r = sqrt( ( f + .5 ) / float( TB ) ), a = f * 2.39996 + phi; float z = textureLod( shadowMap, shadowCoord.xy + vec2( cos( a ), sin( a ) ) * r * search * px, 0. ).r; if ( z < shadowCoord.z - r * search * bias ) { sum += z; n += 1.; } }
    if ( n < .5 ) return 1.;
    float pen = clamp( ( shadowCoord.z - sum / n ) * shadowRadius, 1.3, search ), lit = 0.;
    for ( int i = 0; i < TS; i ++ ) { float f = float( i ), r = sqrt( ( f + .5 ) / float( TS ) ), a = f * 2.39996 + phi; lit += step( shadowCoord.z - r * pen * bias, textureLod( shadowMap, shadowCoord.xy + vec2( cos( a ), sin( a ) ) * r * pen * px, 0. ).r ); }
    return mix( 1., lit / float( TS ), shadowIntensity );
  }`;return le[t]=`#ifndef JP_S
#define JP_S ${i}
#define JP_B 10
#endif
`+e.slice(0,r)+l+e.slice(a),!0}var Y={navy:"#062f5e",blue:"#35a2db",yellow:"#ffe100",magenta:"#de087c",green:"#96be2a",white:"#ffffff"},Yl=856,Sf=471,Lh="../assets/img/",Ch=new Map;function bt(i,t={}){let e=i+JSON.stringify(t);return Ch.has(e)||Ch.set(e,new Ve({color:i,roughness:.55,metalness:0,...t})),Ch.get(e)}var D_={},Co=(i,t)=>D_[i]||=t(),he=()=>Co("steel",()=>new Ve({color:"#c3ccd4",metalness:1,roughness:.34,roughnessMap:ql(),bumpMap:ql(),bumpScale:.25})),wi=()=>Co("alu",()=>new Ve({color:"#e6ebef",metalness:.9,roughness:.42,bumpMap:ql(3),bumpScale:.3})),Ps=()=>Co("wood",()=>new Ke({map:Rh(),roughness:.6,bumpMap:Rh(),bumpScale:.6,clearcoat:.25,clearcoatRoughness:.5})),Kn=i=>Co("p"+i,()=>new Ke({color:i,roughness:.42,clearcoat:.7,clearcoatRoughness:.22,bumpMap:gf(6),bumpScale:.12})),Be=i=>Co("l"+i,()=>new Ke({color:i,roughness:.28,clearcoat:1,clearcoatRoughness:.06})),bf=i=>new Ke({map:i,roughness:.9,specularIntensity:.2,bumpMap:mf(16),bumpScale:.9}),Ce=(i,t={})=>new Ke({map:i,roughness:.8,specularIntensity:.12,side:Ne,shadowSide:Ne,...t}),gr=(i="#dff3ff",t=.3)=>new Ke({color:i,transparent:!0,opacity:t,roughness:.04,clearcoat:1,side:Ne,depthWrite:!1});function Ht(i,t,e=0,n=0,s=0){let r=new oe(i,t);return r.position.set(e,n,s),r.castShadow=r.receiveShadow=!0,r}var _t=(i,t,e,n,s,r,o,a=Math.min(i,t,e)*.12)=>Ht(new Hl(i,t,e,3,a),n,s,r,o),fe=(i,t,e,n,s,r,o=i,a=32)=>Ht(new dn(i,o,t,a),e,n,s,r),An=(i,t,e,n,s,r,o=1,a=1)=>Ht(new Se(i,t,o,a),e,n,s,r);function Fe(i,t,e,n,s=8){let r=new U(...i),o=new U(...t),a=o.clone().sub(r),l=Ht(new dn(e,e,a.length(),s),n);return l.position.copy(r).addScaledVector(a,.5),l.quaternion.setFromUnitVectors(new U(0,1,0),a.normalize()),l}function we(...i){let t=new $t;return t.add(...i.flat()),t}var re=(i,t=0,e=0,n=0,s=0,r=0,o=0)=>(i.position.set(t,e,n),i.rotation.set(s,r,o),i),Nh=8,Ef=i=>{Nh=i};function ve(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new _s(n);return s.colorSpace=Ze,s.anisotropy=Nh,s}var U_=new Ms,Ph=new Map;function Po(i,t){let e=i+(t||"");if(Ph.has(e))return Ph.get(e);let n=U_.load(Lh+i,s=>{t&&Dh(s,t)});return n.colorSpace=Ze,n.anisotropy=Nh,Ph.set(e,n),n}function Dh(i,t){if(!i.image)return;let e=i.image.width/i.image.height;i.repeat.set(Math.min(1,t/e),Math.min(1,e/t)),i.offset.set((1-i.repeat.x)/2,(1-i.repeat.y)/2)}function fn(i,t,e,n,s=Y.white,r){let o=n/Yl;i.save(),i.translate(t,e),i.scale(o,-o);for(let a of Eh){i.beginPath();for(let l of[a.p,...a.h]){for(let c=0;c<l.length;c+=2)i[c?"lineTo":"moveTo"](l[c],l[c+1]);i.closePath()}i.fillStyle=r||(a.c==="white"?s:{magenta:Y.magenta,yellow:Y.yellow,green:Y.green,cyan:Y.blue}[a.c]),i.fill("evenodd")}i.restore()}function Uh(){return Eh.map(i=>{let t=n=>{let s=[];for(let r=0;r<n.length;r+=2)s.push(new xt(n[r],n[r+1]));return s},e=new Je(t(i.p));return e.holes=i.h.map(n=>new ci(t(n))),{color:i.c,shape:e}})}function xr(i,t,e,n,s,r,o,a=1){i.fillStyle=r;for(let l=0,c=0;l<s+o;l+=o*.5,c++)for(let h=c%2*o/2;h<n+o;h+=o){let d=a>0?l/s:1-l/s,f=o*.52*Math.max(0,Math.min(1,d));f>.4&&(i.beginPath(),i.arc(t+h,e+l,f,0,7),i.fill())}}function wf(i,t,e,n,s,r,o,a=0){s.forEach((l,c)=>{i.fillStyle=l,i.beginPath(),i.moveTo(0,e);for(let h=0;h<=60;h++){let d=h/60,f=d*t;i.lineTo(f,n+c*r*(1+.25*Math.sin(d*5+c))+Math.sin(d*6.3+a+c*.22)*o+Math.sin(d*11+a*2+c*.4)*o*.25)}i.lineTo(t,e),i.fill()})}var Mf=[["#ffffff",[Y.yellow,Y.magenta,Y.navy,Y.blue]],[Y.yellow,[Y.magenta,"#ffffff",Y.blue,Y.navy]],[Y.magenta,[Y.yellow,Y.green,"#ffffff",Y.navy]],[Y.navy,[Y.blue,"#ffffff",Y.yellow,Y.magenta]],[Y.green,[Y.navy,Y.yellow,"#ffffff",Y.magenta]],[Y.blue,["#ffffff",Y.navy,Y.yellow,Y.magenta]]],Ih=new Map;function Qe(i=1,t=0,e=null){let n=[i,t,e].join();if(Ih.has(n))return Ih.get(n);let s=i>=1?1024:Math.round(1024*i),r=Math.round(s/i),o=ve(s,r,(a,l,c)=>{let[h,d]=Mf[t%Mf.length],f=Math.min(l,c);if(a.fillStyle=h,a.fillRect(0,0,l,c),xr(a,0,0,l,c*.4,d[0],f/22,-1),Xl(a,l,c,c*.34,f/3.1,[240,101,502,13,84,60][t%6]+Math.round(i*100)*5),e){let u=Math.min(l*.78,c*1.1),g=u*Sf/Yl;a.fillStyle=Y.navy,a.beginPath(),a.roundRect(l/2-u*.56,c*e-g*.66,u*1.12,g*1.32,u*.06),a.fill(),fn(a,l/2,c*e,u)}});return Ih.set(n,o),o}var Ro=null;function F_(i){return Ro||(Ro=new Map),Ro.has(i)||Ro.set(i,Uh().map(({color:t,shape:e})=>({color:t,geo:pf(new ln(e,{depth:i,bevelEnabled:!0,bevelThickness:4,bevelSize:3,bevelOffset:-3,bevelSegments:2,curveSegments:1}),.6)}))),Ro.get(i)}function Ti(i,{depth:t=46,side:e="#dfe6ec",halo:n="#bfe6ff",metal:s=.6}={}){let r=new $t,o=new $t,a=i/Yl,l={},c=new Ve({color:e,metalness:s,roughness:.35});for(let{color:y,geo:p}of F_(t)){let m={white:"#ffffff",magenta:Y.magenta,yellow:Y.yellow,green:Y.green,cyan:Y.blue}[y];l[y]||=new Ve({color:m,emissive:m,emissiveIntensity:0,roughness:.35}),o.add(Ht(p,[l[y],c]))}o.scale.setScalar(a),r.add(o);let h=i*1.5,d=h*.75,f=ve(768,576,(y,p,m)=>{let x=p/1.5;y.shadowColor=n;for(let M of[90,50,24])y.shadowBlur=M,y.globalAlpha=.75,fn(y,p/2,m/2,x,n,n)}),u=new Ue({map:f,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}),g=new oe(new Se(h,d),u);return g.position.z=-.03,r.add(g),r.userData={inner:o,k:a,halo:g,glow(y){u.opacity=y,g.visible=y>.01;for(let p in l)l[p].emissiveIntensity=y*(p==="white"?.9:.3)}},r.userData.glow(0),r}function _r(i,t=1.5){let e=new $t,n=Kn(Y.navy),s=Kn("#f4f7f9"),r=bt("#0a1626",{roughness:.6}),o=bt("#1a2532",{roughness:.8}),a=Math.min(i*.12,1.25),l=i-a*2,c=t/1.5;e.add(_t(l+.1,t*.46,1.5,s,0,t*.25,-.1,.12*c),_t(l+.1,t*.3,1.5,n,0,-t*.36,-.1,.12*c),_t(l,t*.4,.9,r,0,-t*.08,-.45,.02)),e.add(_t(l*.985,t*.012,1.3,o,0,t*.485,-.1,.005),_t(l+.08,t*.02,.02,o,0,t*.09,.655,.005));for(let b of[-.02,-.075])e.add(Fe([-l/2,t*b,.16],[l/2,t*b,.16],.022*c+.008,he(),16));let h=_t(l,t*.045,.012,o,0,t*.045,.13,.004);e.add(h);let d=Math.max(4,Math.round(l/(.55*c)));for(let b=0;b<d;b++){let T=fe(.055*c,.16*c,o,(b+.5-d/2)*l/d,-t*.17,.22,.055*c,16);T.rotation.z=Math.PI/2,e.add(T)}let f=new oe(new qe(l*.97,t*.014,.012),new Ue({color:"#bfeaff"}));f.position.set(0,t*.115,.652),e.add(f);for(let b of[-1,1]){let T=b*(i/2-a/2);e.add(_t(a,t,1.75,b<0?n:s,T,0,-.05,.17*c),_t(a*.9,t*.03,.02,b<0?Kn(Y.blue):n,T,-t*.33,.83,.005));for(let _=0;_<5;_++)e.add(_t(a*.5,t*.012,.015,o,T,-t*(.385+_*.022),.81-_*.004,.003))}let u=["#00a0dc",Y.magenta,Y.yellow,"#16181d"],g=[.8,.62,.9,.5];e.add(_t(a*.76,t*.86,.06,r,i/2-a/2,t*.02,.81,.05*c)),u.forEach((b,T)=>{let _=t*.33-T*t*.19,E=i/2-a/2,I=a*.64;e.add(Ht(new rr(t*.062,I-t*.124,6,20).rotateZ(Math.PI/2),gr("#f2fbff",.28),E,_,.86)),e.add(Ht(new rr(t*.05,Math.max(.01,(I-t*.124)*g[T]),6,20).rotateZ(Math.PI/2),Be(b),E-(I-t*.124)*(1-g[T])/2,_,.86))});let y=Math.min(a*.78,t*.9),p=new oe(new Se(y,y*Sf/Yl),new Ue({transparent:!0,map:ve(512,282,(b,T,_)=>fn(b,T/2,_/2,T*.98))}));p.position.set(-i/2+a/2,t*.24,.835),e.add(p);let m=ve(256,150,(b,T,_)=>{b.fillStyle="#0b2740",b.fillRect(0,0,T,_),u.forEach((E,I)=>{b.fillStyle=E==="#16181d"?"#e9eef2":E,b.fillRect(24,26+I*27,200*g[I],15)})});e.add(_t(a*.62,a*.38,.05,o,-i/2+a/2,-t*.12,.82,.03*c));let x=new oe(new Se(a*.54,a*.31),new Ue({map:m}));x.position.set(-i/2+a/2,-t*.12,.85),e.add(x);let M=we(_t(t*.5,t*.42,.5,n,0,0,0,.06*c),_t(t*.5,t*.07,.52,Be(Y.yellow),0,t*.1,0,.02),_t(t*.3,t*.05,.3,o,0,t*.22,-.05,.02));u.forEach((b,T)=>M.add(_t(t*.075,t*.08,.03,Be(b==="#16181d"?"#e9eef2":b),(T-1.5)*t*.105,-t*.06,.255,.01)));let v=new oe(new Se(t*.46,t*.05),new Ue({color:"#a9e6ff",transparent:!0,opacity:.8}));return v.position.set(0,-t*.2,.256),M.add(v),M.position.set(0,t*-.02,.34),e.add(M),e.userData={head:M,beam:v,range:l/2-t*.3,w:i,h:t},e}function Io(i,t,e,n=10){let s=new Se(i,1,n,t),r=Ht(s,e);return r.frustumCulled=!1,r}var Qn=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,mi=i=>1-Math.pow(1-i,4),Kt=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Pe=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n));var Tf=(i,t,e,n=!1)=>Ht(new hi(new li(i.map(s=>new U(...s)),n),40,t,8,n),e);function O_(i,t,e){let n=new li(t.map(([l,c])=>new U(0,l,c))),s=50,r=new Se(i,1,1,s),o=r.attributes.position,a=new U;for(let l=0;l<=s;l++){n.getPointAt(l/s,a);for(let c=0;c<2;c++)o.setXYZ(l*2+c,c?i/2:-i/2,a.y,a.z)}return r.computeVertexNormals(),Ht(r,e)}var Af={"gran-formato"(){let i=_r(4.1,.95);i.position.y=2.35;let t=[-1,1].flatMap(r=>[_t(.16,1.9,.16,bt(Y.navy),r*1.6,.98,-.1),_t(.2,.12,1.3,bt(Y.navy),r*1.6,.08,0)]),e=O_(2.7,[[2.2,.2],[2.16,.55],[1.8,.74],[1.1,.76],[.45,.8],[.16,.98],[.08,1.3],[.07,1.75]],Ce(Qe(2.7/3.2,0))),n=fe(.2,3,bt("#fff"),0,1.2,-.5);n.rotation.z=Math.PI/2;let s=we(i,t,e,n);return s.userData.tick=r=>{i.userData.head.position.x=Math.sin(r*1.6)*i.userData.range},s},lona(){let i=new $t;i.add(_t(4.1,2.05,.16,bt(Y.navy),0,2.3,0,.04),An(3.94,1.9,Ce(Qe(2.07,1,.4)),0,2.3,.09)),i.add(fe(.11,1.4,he(),0,.7,-.12),_t(1,.1,.7,he(),0,.06,-.1),_t(4.3,.07,.5,he(),0,1.2,.2));for(let t of[-1.4,0,1.4])i.add(Fe([t,1.22,.1],[t,1.12,.75],.025,he()),re(_t(.3,.1,.16,bt("#1b2836")),t,1.15,.8,-.7));for(let t of[-1.92,1.92])for(let e of[1.42,3.18])i.add(re(Ht(new yn(.04,.016,8,16),he()),t,e,.1));return i},viniles(){let t=new Je,e=.52,n=bt("#141b24",{roughness:.8}),s=he(),r=new Ke({color:"#0d1c2e",roughness:.05,metalness:.2,clearcoat:1});t.moveTo(-1.95,.42),t.lineTo(-1.95,1.8),t.quadraticCurveTo(-1.93,2.12,-1.62,2.14),t.lineTo(.5,2.12),t.quadraticCurveTo(.86,2.1,1.06,1.82),t.lineTo(1.4,1.32),t.quadraticCurveTo(1.9,1.22,1.95,.92),t.lineTo(1.95,.42),t.lineTo(1.22+e,.42),t.absarc(1.22,.42,e,0,Math.PI,!1),t.lineTo(-1.2+e,.42),t.absarc(-1.2,.42,e,0,Math.PI,!1),t.closePath();let o=ve(2048,1120,(u,g,y)=>{u.drawImage(Qe(1.83,1).image,0,0,g,y);let p=x=>(x/3.9+.5)*g,m=x=>y-x/2.13*y;u.fillStyle=Y.navy,u.beginPath(),u.roundRect(p(-1.72),m(1.93),g*.4,y*.42,40),u.fill(),fn(u,p(-.94),m(1.48),g*.35),u.strokeStyle="rgba(4,20,42,.55)",u.lineWidth=5;for(let[x,M]of[[-.02,.98],[-.62,.02]])u.strokeRect(p(x),m(2),(M-x)/3.9*g,y*.7)});o.wrapS=o.wrapT=wn,o.repeat.set(1/3.9,1/2.13),o.offset.set(.5,0);let a=new Ke({map:o,roughness:.3,clearcoat:1,clearcoatRoughness:.08}),l=new $t;l.add(Ht(new ln(t,{depth:1.44,bevelSize:.07,bevelThickness:.11,bevelSegments:6,curveSegments:20}),[a,Be(Y.yellow)],0,0,-.72),_t(3.7,.75,1.3,n,0,.82,0,.05));let c=new Je;c.moveTo(.08,1.32),c.lineTo(.08,1.9),c.lineTo(.6,1.9),c.quadraticCurveTo(.78,1.88,.88,1.72),c.lineTo(1.13,1.32),c.closePath();for(let u of[.84,-.86])l.add(Ht(new ln(c,{depth:.02,bevelEnabled:!0,bevelSize:.015,bevelThickness:.008,bevelSegments:1}),r,0,0,u));let h=_t(.04,.7,1.36,r,1.3,1.62,0,.02);h.rotation.z=.6,l.add(h,_t(.02,.5,1.1,r,-2.02,1.55,0,.01));for(let u of[-1.2,1.22])for(let g of[-1,1]){let y=new $t,p=Ht(new yn(.33,.115,18,44),bt("#15181c",{roughness:.92})),m=fe(.25,.16,wi(),0,0,0,.25,40);p.scale.z=1.25,m.rotation.x=Math.PI/2,y.add(p,m,re(fe(.2,.02,n,0,0,0),0,0,.085,Math.PI/2));for(let x=0;x<5;x++){let M=x*1.2566;y.add(re(_t(.065,.22,.03,s),Math.sin(M)*.11,Math.cos(M)*.11,.1,0,0,-M))}y.add(re(fe(.05,.04,s),0,0,.11,Math.PI/2)),re(y,u,.43,g*.74,0,g<0?Math.PI:0),l.add(y)}let d=bt("#ffffff",{emissive:"#fff3cc",emissiveIntensity:.7,roughness:.1}),f=bt("#d3122b",{emissive:"#d3122b",emissiveIntensity:.35,roughness:.2});l.add(_t(.18,.22,1.62,n,1.98,.5,0,.07),_t(.05,.2,.8,n,2.03,.86,0,.03),_t(.16,.2,1.6,n,-2,.5,0,.06),_t(.02,.13,.42,bt("#fff"),2.075,.52,0,.01));for(let u=0;u<4;u++)l.add(_t(.03,.012,.76,s,2.055,.8+u*.04,0,.004));for(let u of[-1,1])l.add(_t(.1,.17,.3,d,1.98,.92,u*.57,.05),_t(.05,.42,.12,f,-2.02,1.12,u*.7,.02),_t(.16,.2,.09,n,1.06,1.42,u*.98,.04),Fe([1,1.36,u*.84],[1.05,1.38,u*.95],.02,n),_t(.16,.035,.03,s,.16,1.16,u*.84,.012),_t(.16,.035,.03,s,-.14,1.16,u*.84,.012),Fe([-1.6,2.24,u*.6],[.3,2.24,u*.6],.025,s),Fe([-1.4,2.12,u*.6],[-1.4,2.24,u*.6],.02,s),Fe([.1,2.12,u*.6],[.1,2.24,u*.6],.02,s));for(let u of[-1.2,-.5,.1])l.add(Fe([u,2.25,-.6],[u,2.25,.6],.02,s));return l},canvas(){let e=ve(2200,1400,(h,d,f)=>{let u=h.createLinearGradient(0,0,0,f*.7);u.addColorStop(0,"#2b2a78"),u.addColorStop(.45,"#e0417a"),u.addColorStop(.8,"#ff9d3c"),u.addColorStop(1,"#ffe08a"),h.fillStyle=u,h.fillRect(0,0,d,f),h.fillStyle="#fff3c4",h.beginPath(),h.arc(d*.53,f*.45,f*.13,0,7),h.fill(),["#8a2f86","#54287f","#2a2166","#0f1d4a"].forEach((g,y)=>{h.fillStyle=g,h.beginPath(),h.moveTo(0,f);for(let p=0;p<=d;p+=12)h.lineTo(p,f*(.52+y*.12)-Math.abs(Math.sin(p*.0025*(1+y*.35)+y*2))*f*(.2-y*.035)-Math.sin(p*.013+y)*12);h.lineTo(d,f),h.fill()})}),n=new $t,s=bt("#f3ead9",{roughness:.9}),r=3.5,o=2,a=.15;n.add(_t(4.1,3.3,.14,s,0,1.65,-.72,.03),_t(4.1,.16,.06,bt("#fff"),0,.1,-.62,.015),_t(4.1,.05,1.7,Ps(),0,.025,.1,.015)),[[-1.2,.98,1.55],[0,1.18,2],[1.2,.98,1.55]].forEach(([h,d,f])=>{let u=(v,b,T,_)=>{let E=e.clone();return E.repeat.set(b-v,_-T),E.offset.set(v,T),E.needsUpdate=!0,bf(E)},g=(h-d/2+r/2)/r,y=(h+d/2+r/2)/r,p=(o-f)/2/o,m=1-p,x=.02,M=Ht(new qe(d,f,a),[u(y-x,y,p,m),u(g,g+x,p,m),u(g,y,m-x,m),u(g,y,p,p+x),u(g,y,p,m),bt("#fff")],h,2.02,-.65+a/2+.02);n.add(M)}),n.add(Fe([-1.7,3.2,-.2],[1.7,3.2,-.2],.025,bt("#1b2836")));for(let h of[-1.2,0,1.2])n.add(re(fe(.07,.2,bt("#1b2836"),0,0,0,.09),h,3.12,-.22,.7),Fe([h,3.2,-.2],[h,3.2,-.62],.018,bt("#1b2836")));let l=bt("#35a2db",{roughness:.95}),c=Ps();n.add(_t(2.2,.26,.72,l,-.35,.3,.1,.1),_t(2.2,.42,.2,l,-.35,.52,-.2,.09),_t(.22,.42,.74,l,-1.42,.38,.1,.09),_t(.22,.42,.74,l,.72,.38,.1,.09));for(let h of[-1.35,.65])for(let d of[-.15,.38])n.add(fe(.03,.16,c,h,.11,d,.02));n.add(re(_t(.42,.36,.14,bt(Y.yellow,{roughness:.9}),0,0,0,.06),-.95,.56,.06,-.25,.15,.1),re(_t(.4,.34,.14,bt(Y.magenta,{roughness:.9}),0,0,0,.06),.3,.55,.06,-.25,-.2,-.12)),n.add(fe(.2,.36,bt("#fff",{roughness:.4}),1.55,.23,0,.15));for(let h=0;h<9;h++){let d=h*2.4,f=.28+h%3*.1,u=Ht(new ze(.17,12,8),bt(h%2?"#5c9a1e":"#7fb52a",{roughness:.7}));u.scale.set(.42,1.5,.14),re(u,1.55+Math.cos(d)*f*.5,.72+h%4*.1,Math.sin(d)*f*.5,Math.sin(d)*.5,-d,Math.cos(d)*-.6),n.add(u)}return n},offset(){let i=new $t;for(let s=0;s<16;s++)i.add(re(_t(1.7,.035,1.25,bt(["#fff","#fff",Y.blue,"#fff",Y.yellow,"#fff",Y.magenta,"#fff"][s%8]),0,0,0,.008),-1,.04+s*.04,.35,0,Math.sin(s*2.1)*.06+.25));i.add(re(An(1.66,1.2,Ce(Qe(1.38,5,.42))),-1,.68,.35,-Math.PI/2,0,.25)),[[-.62,.5,2],[0,-.5,0],[.62,.5,3]].forEach(([s,r,o],a)=>i.add(re(Ht(new qe(.72,2.1,.02),Ce(Qe(.34,o,a===1?.4:null))),-.55+s,1.72,-.75,0,r))),i.add(_t(2.3,.64,.7,bt("#fff"),-.55,.33,-.75));let t=ve(800,620,(s,r,o)=>{s.fillStyle="#fff",s.fillRect(0,0,r,o),s.drawImage(Qe(1.9,2).image,0,0,r,o*.42);for(let a=0;a<5;a++)for(let l=0;l<7;l++)s.fillStyle=l===6?Y.magenta:Y.navy,s.beginPath(),s.roundRect(60+l*100,o*.5+a*56,70,34,8),s.globalAlpha=l===6||a*7+l===17?1:.45,s.fill();s.globalAlpha=1}),e=re(_t(1.75,1.4,.03,bt(Y.navy),0,0,0,.01),1.15,.7,.35,-.35),n=re(An(1.7,1.32,Ce(t)),0,0,.02);e.add(n),i.add(e,re(_t(1.75,1.4,.03,bt(Y.navy),0,0,0,.01),1.15,.7,-.14,.35));for(let s=0;s<12;s++)i.add(re(Ht(new yn(.06,.012,6,14),he()),.4+s*.136,1.37,.11,0,Math.PI/2));return i},estructuras(){let i=new $t,t=he(),e=.16,n=(r,o,a,l)=>{let c=l==="y"?[[-e,0,-e],[e,0,-e],[e,0,e],[-e,0,e]]:[[0,-e,-e],[0,e,-e],[0,e,e],[0,-e,e]],h=(d,f)=>[0,1,2].map(u=>r[u]+(o[u]-r[u])*f+d[u]);c.forEach((d,f)=>{i.add(Fe(h(d,0),h(d,1),.035,t));let u=c[(f+1)%4];for(let g=0;g<a;g++)i.add(Fe(h(g%2?d:u,g/a),h(g%2?u:d,(g+1)/a),.016,t,5))})};n([-1.75,.1,0],[-1.75,3.1,0],9,"y"),n([1.75,.1,0],[1.75,3.1,0],9,"y"),n([-1.9,3.1,0],[1.9,3.1,0],11,"x");for(let r of[-1.75,1.75])i.add(_t(.8,.08,.9,bt(Y.navy),r,.05,0));let s=we(_t(2.5,1.5,.18,bt("#fff"),0,-.95,0,.05),An(2.36,1.36,Ce(Qe(1.73,4,.42)),0,-.95,.1),Fe([-.9,0,0],[-.9,-.25,0],.02,t),Fe([.9,0,0],[.9,-.25,0],.02,t));return s.position.y=2.95,i.add(s),i.userData.tick=r=>{s.rotation.x=Math.sin(r*1.3)*.05},i},letras(){let i=new $t,t=Ti(3.7,{depth:60,halo:"#fff0b8"});return t.position.set(0,1.85,.14),i.add(_t(4.3,2.75,.14,bt(Y.navy,{roughness:.4}),0,1.85,0,.05),t,_t(.12,.6,.12,he(),-1.5,.3,-.05),_t(.12,.6,.12,he(),1.5,.3,-.05)),i.userData.tick=(e,n)=>t.userData.glow(.55+n*.45),i},muebleria(){let i=new $t,t=bt("#fbfcfd",{roughness:.3}),e=Ps(),n=bt("#17a2a2");i.add(_t(3.4,1.05,1,t,0,.6,.35,.05),_t(3.55,.1,1.15,e,0,1.17,.35,.03),_t(3.4,.1,1,bt(Y.navy),0,.06,.35)),i.add(An(3.2,.8,Ce(Qe(4,5)),0,.6,.86));for(let o of[-1.65,1.65])i.add(_t(.12,3.1,.5,e,o,1.6,-.5));for(let o of[1.5,2.1])i.add(_t(3.3,.07,.5,e,0,o,-.5,.02));let s=[Y.magenta,Y.yellow,Y.green,Y.blue,"#f58220","#fff"];for(let o=0;o<2;o++)for(let a=0;a<9;a++){let l=.26+(a*7+o*5)%4*.05,c=-1.36+a*.34,h=1.54+o*.6,d=s[(a*5+o)%6];if(a%3===1)i.add(fe(.095,l*.72,Be(d),c,h+l*.36,-.45),fe(.045,l*.18,Be(d),c,h+l*.8,-.45),fe(.055,l*.12,bt("#fff"),c,h+l*.94,-.45),fe(.097,l*.3,bt("#fff"),c,h+l*.36,-.45));else{let f=new Ke({map:Qe(.8,(a+o*2)%6),roughness:.45,clearcoat:.5}),u=bt(d);i.add(Ht(new qe(.24,l,.2),[u,u,u,u,f,u],c,h+l/2,-.45))}}let r=ve(1024,190,(o,a,l)=>{o.fillStyle=Y.navy,o.fillRect(0,0,a,l),fn(o,a/2,l/2,270)});i.add(_t(3.7,.74,.62,n,0,3.05,-.45,.05),An(3.5,.64,Ce(r),0,3.05,-.13)),i.add(Ht(new qe(1.5,.5,.8),gr("#e8f7ff",.1),.8,1.47,.35));for(let o of[.05,1.55])for(let a of[-.05,.75])i.add(Fe([o,1.22,a],[o,1.72,a],.016,he()));for(let o of[-.05,.75])i.add(Fe([.05,1.72,o],[1.55,1.72,o],.016,he()));for(let o of[.05,1.55])i.add(Fe([o,1.72,-.05],[o,1.72,.75],.016,he()));for(let o=0;o<4;o++)i.add(fe(.12,.13,Be(s[o]),.32+o*.32,1.29,.38,.09),Ht(new ze(.125,20,12,0,7,0,1.57),bt("#fff",{roughness:.6}),.32+o*.32,1.35,.38),Ht(new ze(.035,12,8),Be(Y.magenta),.32+o*.32,1.48,.38));return i},acrilicos(){let i=new $t,t=new Je;t.moveTo(-.62,0),t.lineTo(-.62,1.25),t.absarc(0,1.25,.62,Math.PI,0,!0),t.lineTo(.62,0),t.closePath();let e=new ln(t,{depth:.1,bevelSize:.015,bevelThickness:.015,bevelSegments:2,curveSegments:24});return[[-1.35,-.35,Y.blue,.78],[1.35,-.35,Y.green,.78],[0,.25,"#f58220",1.05]].forEach(([n,s,r,o])=>{let a=new li(t.getPoints(24).slice(1).map(d=>new U(d.x,d.y,.1)),!1,"catmullrom",.05),l=we(Ht(e,gr("#e8f7ff",.16),0,.62,0),Ht(new hi(a,90,.02,6),bt("#ffffff",{emissive:r,emissiveIntensity:.35,roughness:.2}),0,.62,0),_t(1.45,.62,.5,Ps(),0,.31,.05,.05)),c=fe(.46,.05,bt(r,{roughness:.25}),0,1.86,.05);c.rotation.x=Math.PI/2;let h=new Je;for(let d=0;d<10;d++){let f=d*Math.PI/5+Math.PI/2,u=d%2?.12:.28;h[d?"lineTo":"moveTo"](Math.cos(f)*u,Math.sin(f)*u)}l.add(c,Ht(new ln(h,{depth:.03,bevelEnabled:!1}),bt("#fff"),0,1.86,.08),_t(.8,.16,.02,he(),0,.32,.31)),re(l,n,0,s,0,-n*.22),l.scale.setScalar(o*1.2),i.add(l)}),i},copiado(){let i=new $t;for(let e=0;e<7;e++)i.add(re(Ht(new qe(1.75,.025,1),[...Array(2).fill(bt("#fff")),Ce(e===6?Qe(1.75,2,.42):Qe(1.75,2)),...Array(3).fill(bt("#fff"))]),-.95+Math.sin(e*.16)*.4,.05+e*.03,.55,0,.75-e*.13));let t=(e,n,s,r,o)=>{let a=ve(400,620,(c,h,d)=>{c.drawImage(Qe(.645,e).image,0,0,h,d),c.fillStyle="#fff",c.beginPath(),c.roundRect(40,190,h-80,360,24),c.fill(),c.fillStyle=Y.blue,c.beginPath(),c.arc(h/2,300,72,0,7),c.fill(),c.fillStyle="#fff",c.beginPath(),c.arc(h/2,284,26,0,7),c.fill(),c.beginPath(),c.arc(h/2,362,46,Math.PI,0),c.fill(),c.fillStyle=Y.navy,c.fillRect(100,400,200,22),c.globalAlpha=.4,c.fillRect(130,438,140,12),c.globalAlpha=1;for(let f=0;f<24;f++)f%3&&c.fillRect(110+f*7.6,480,4,44);fn(c,h/2,98,190,e===1?Y.navy:"#fff")}),l=re(_t(1.25,1.94,.05,bt("#fff"),0,0,0,.02),n,s,r,-.12,o,o*-.3);return l.add(re(An(1.2,1.88,Ce(a)),0,0,.028),re(_t(.32,.07,.06,he()),0,.9,.01)),l};i.add(t(3,.25,1.35,-.35,.22),t(1,1.35,1.2,0,-.18)),i.add(Tf([[1.25,2.1,0],[.9,3,-.4],[.1,3.3,-.7],[-.5,2.9,-.6],[.05,2.25,-.35]],.035,bt(Y.magenta))),i.add(re(_t(1.5,2,.16,bt(Y.navy),0,0,0,.04),-1.15,1.05,-.6,-.15,.25));for(let e=0;e<13;e++)i.add(re(Ht(new yn(.1,.016,6,14),he()),-1.85,.2+e*.14,-.42,Math.PI/2,0,.2));return i},display(){let i=(e,n)=>{let s=An(1.3,3.05,Ce(Qe(.42622950819672134,e,n)),0,1.68,0,8,1),r=s.geometry.attributes.position;for(let o=0;o<r.count;o++)r.setZ(o,-Math.pow(r.getX(o)*1.1,2)*.12);return s.geometry.computeVertexNormals(),we(_t(1.45,.2,.42,wi(),0,.12,0,.07),s,_t(1.36,.06,.07,wi(),0,3.22,0),Fe([0,.2,-.12],[0,3.2,-.06],.02,wi()),_t(.1,.04,.8,wi(),-.5,.02,0),_t(.1,.04,.8,wi(),.5,.02,0))},t=we(An(1.15,2.6,Ce(Qe(.44,2)),0,1.5,.05),Fe([-.56,.25,0],[.56,2.78,-.02],.022,bt("#222b36")),Fe([.56,.25,0],[-.56,2.78,-.02],.022,bt("#222b36")),Fe([0,1.5,-.02],[0,.02,-.8],.022,bt("#222b36")));return we(re(i(5,.3),-.85,0,.35,0,.18),re(i(3,.3),.75,0,-.15,0,-.12),re(t,1.75,0,.5,0,-.45))},promocionales(){let i=new $t,t=bt("#fff",{roughness:.25}),e=bt("#5b2d8e"),n=new $t;for(let l=0;l<8;l++){let c=Ht(new ze(1.55,6,10,l*Math.PI/4,Math.PI/4,0,1.15),bt([Y.magenta,Y.yellow,Y.blue,"#fff"][l%4],{side:Ne,roughness:.6}));c.scale.y=.72,n.add(c)}n.add(fe(.025,2.6,he(),0,-.1,0),fe(.03,.25,he(),0,1.2,0),Tf([[0,-1.3,0],[0,-1.6,0],[.14,-1.76,0],[.28,-1.6,0]],.05,e)),re(n,-.55,2.05,-.5,-.3,0,.28),i.add(n);let s=ve(1024,420,(l,c,h)=>{l.fillStyle="#fff",l.fillRect(0,0,c,h),r(l,c,h),fn(l,c*.25,h*.45,330,Y.navy),fn(l,c*.75,h*.45,330,Y.navy)});function r(l,c,h){l.fillStyle=Y.magenta,l.fillRect(0,h*.86,c,h),l.fillStyle=Y.yellow,l.fillRect(0,h*.82,c,h*.05)}let o=we(Ht(new dn(.5,.5,1.1,48,1,!0),new Ve({map:s,roughness:.2,side:Ne}),0,.55,0),fe(.49,.04,t,0,.03,0),fe(.46,.02,bt("#4a2511",{roughness:.15}),0,.92,0),re(Ht(new yn(.5,.025,8,48),t),0,1.1,0,Math.PI/2),re(Ht(new yn(.3,.07,10,24,Math.PI),t),.48,.55,0,0,0,-Math.PI/2));re(o,.95,0,.75,0,.25),o.children[0].rotation.y=-1.6,i.add(o);let a=re(_t(1.15,1.6,.16,bt(Y.navy),0,0,0,.04),1.35,.82,-.4,-.18,-.3);return a.add(re(_t(.09,1.62,.18,bt(Y.magenta),0,0,0,.02),.36),re(new oe(new Se(.66,.36),new Ue({transparent:!0,map:ve(400,220,(l,c,h)=>fn(l,c/2,h/2,c*.96))})),-.16,.2,.085)),i.add(a),i.add(re(B_(),-1.15,.02,1,0,.35)),[Y.magenta,Y.green,Y.blue].forEach((l,c)=>i.add(re(we(fe(.05,1.1,bt(l),0,0,0),fe(.05,.14,he(),0,-.62,0,.01),fe(.03,.1,he(),0,.6,0)),-.18+c*.2,.07,1.35+c*.06,Math.PI/2,0,-.4+c*.2))),i}};function B_(){let i=Y.magenta,t=bt(i,{roughness:.85}),e=new $t,n=Ht(new ze(.52,40,20,0,Math.PI*2,0,Math.PI/2),t);n.scale.set(1,.88,1.08);let s=new Je;s.absarc(0,0,.5,Math.PI*1.08,Math.PI*1.92,!1),s.bezierCurveTo(.5,-.75,.3,-.98,0,-.98),s.bezierCurveTo(-.3,-.98,-.5,-.75,-.476,-.12);let r=Ht(new ln(s,{depth:.03,bevelSize:.015,bevelThickness:.012,bevelSegments:2,curveSegments:24}),bt(Y.navy,{roughness:.8}));r.rotation.x=-Math.PI/2+.12,r.position.y=.03,r.rotation.z=0;let o=new oe(new ze(.53,24,12,Math.PI*.5-.5,1,.62,.62),new Ue({transparent:!0,map:ve(400,260,(a,l,c)=>fn(a,l/2,c/2,l*.8))}));return o.scale.set(1,.88,1.08),o.rotation.y=0,e.add(n,r,o,fe(.05,.03,bt(Y.navy),0,.47,0)),e}function as(i){return(Af[i]||Af.lona)()}var be=matchMedia("(prefers-reduced-motion: reduce)").matches,Fh=U;function $l(i,{onMove:t,onEnd:e,onTap:n}){let s=null;i.addEventListener("pointerdown",o=>{o.button||o.target.closest("a,button")||(s={x:o.clientX,lx:o.clientX,lt:o.timeStamp,v:0,moved:!1})}),addEventListener("pointermove",o=>{if(!s)return;if(!s.moved&&Math.abs(o.clientX-s.x)>6){s.moved=!0,i.classList.add("is-grabbing");try{i.setPointerCapture(o.pointerId)}catch{}}if(!s.moved)return;let a=o.clientX-s.lx,l=Math.max(1,o.timeStamp-s.lt);s.v=s.v*.6+a/l*.4,s.lx=o.clientX,s.lt=o.timeStamp,t(a)});let r=o=>{if(!s)return;let a=s;s=null,i.classList.remove("is-grabbing"),a.moved?e(o.timeStamp-a.lt>80?0:Kt(a.v,-1.6,1.6)):o.type==="pointerup"&&n?.(o)};addEventListener("pointerup",r),addEventListener("pointercancel",r)}function Rf(i,{lines:t,onLayout:e,onFeed:n,zoom:s}){let r=new $t,o=120,a=30,l=.85,c={y:0,z:0},h={map2:{value:null},uMix:{value:0},uCells:{value:new xt(90,70)}},d,f,u,g,y,p=null,m=null,x=0,M=Math.random()*1e6|0,v=0,b=null,T=0,_=0,E=0,I=0,w=null,C=-1,L={reprint(){if(h.uMix.value||!b)return;let D=M%To.length;do M=Math.random()*1e6|0;while(M%To.length===D);h.map2.value=O(...b),h.uMix.value=.001}},F=(D,j)=>{let W=document.createElement("canvas").getContext("2d");W.font='900 100px "JP Wide"';let q=j?.86:.95,X=Math.min(...t.map(pt=>(D-(j?.5:.9))/(W.measureText(pt).width/100)),1.5);return{pad:q,size:X,textH:q+X*t.length}},P=0;function O(D,j,W){let q=Math.min(2048,Math.round(D*200))/D;return ve(Math.round(D*q),Math.round(j*q),(X,pt,At)=>{let{pad:z,size:rt}=F(D,W);X.fillStyle="#fff",X.fillRect(0,0,pt,At);let J=P*q;Xl(X,pt,At,J,W?.62*q:q,M),["#00a0dc",Y.magenta,Y.yellow,"#16181d",Y.green,Y.navy].forEach((Bt,Gt)=>{X.fillStyle=Bt,X.fillRect((.22+Gt*.2)*q,.26*q,.2*q,.13*q)}),X.strokeStyle=Y.navy,X.lineWidth=.012*q;let lt=pt-.32*q,K=.33*q,ft=.09*q;X.beginPath(),X.arc(lt,K,ft,0,7),X.moveTo(lt-ft*1.6,K),X.lineTo(lt+ft*1.6,K),X.moveTo(lt,K-ft*1.6),X.lineTo(lt,K+ft*1.6),X.stroke();let Jt=Bt=>`900 ${Bt}px "JP Wide"`,Ct=rt*q;X.font=Jt(Ct),X.fillStyle=Y.navy,X.textBaseline="alphabetic",t.forEach((Bt,Gt)=>X.fillText(Bt,(W?.25:.45)*q,z*q+Ct*(.78+Gt)))})}function G(D,j,W){let X=Math.min(D,.8640500000000001),pt=g-.55*(1-Math.cos(X/.55)),At=.2+.55*Math.sin(X/.55);if(D>X&&(pt-=D-X,At+=(D-X)*.02),j<l&&D>X){let rt=(l-j)/.3;pt+=l-j-.3*Math.sin(rt),At+=.3*(1-Math.cos(rt))}W.y=pt,W.z=At}return{group:r,size:null,api:L,layout(D,j){r.clear();let W=D<7,q=Math.min(D*(W?.98:.88),14),X=W?.95:Kt(j*.16,1.1,1.6);d=_r(q,X),d.position.set(0,j/2-.78-X/2,0),r.add(d),y=(q-Math.min(q*.12,1.25)*2)*.96,g=d.position.y-X*.1,u=g+j/2+(W?.2:.55),x=F(y,W).textH;let pt=s(.78),At=y/2-(W?.25:.45),z=g+.24-x,rt=e({left:D/2-At*pt,top:j/2-z*pt,width:At*2*pt})/pt;w={m:pt,y1:z,slot:j/2-(g-.3)*pt,top:j/2-z*pt};let J=W?.62:1;P=Math.max(u*(W?.74:.66),x+rt+1.32*J),m?.dispose(),h.map2.value?.dispose(),h.map2.value=null,h.uMix.value=0,b=[y,u,W],m=O(y,u,W),h.uCells.value.set(y*11,u*11);let lt=Ce(m,{side:Vn,specularIntensity:.04});lt.onBeforeCompile=ft=>{Object.assign(ft.uniforms,h),ft.fragmentShader=`uniform sampler2D map2; uniform float uMix; uniform vec2 uCells;
`+ft.fragmentShader.replace("#include <map_fragment>",`
          vec4 A = texture2D( map, vMapUv );
          if ( uMix > 0. ) { vec4 B = texture2D( map2, vMapUv ); vec2 q = mat2( .7071, -.7071, .7071, .7071 ) * ( vMapUv * uCells ); float k = clamp( uMix * 1.6 - ( 1. - vMapUv.y ) * .6, 0., 1. ); A = mix( A, B, smoothstep( 0., .05, k * .8 - length( fract( q ) - .5 ) ) ); }
          diffuseColor *= A;`)},f=Io(y,o,lt,a);let K=new oe(f.geometry,bt(Y.navy,{side:We,roughness:.6}));K.frustumCulled=!1,f.add(K),r.add(f)},update(D){p??=D.t;let j=be?1:Kt((D.t-p-.15)/2.2),W=7,q=j*W,X=j>=1?1:(Math.floor(q)+Qn(Kt(q%1*1.5-.25)))/W,pt=Math.max(.35,u*X),At=d.userData;h.uMix.value&&(h.uMix.value=Math.min(1,h.uMix.value+D.dt/(be?.01:2.1)),h.uMix.value>=1&&(m.dispose(),m=h.map2.value,f.material.map=m,h.map2.value=null,h.uMix.value=0)),I=j<1?q*Math.PI:Math.max(I,W*Math.PI)+D.dt*(be?0:h.uMix.value?7.5:.8),At.head.position.x=Math.cos(I)*At.range,At.beam.material.opacity=j<1||h.uMix.value?.95:.25,T=Pe(T,Kt(Math.hypot(D.wx-_,D.wy-E)/Math.max(D.dt,.004)*.012,0,.2),3,D.dt),_=Pe(_,D.wx,9,D.dt),E=Pe(E,D.wy,9,D.dt);let z=f.geometry.attributes.position,rt=f.geometry.attributes.uv;for(let K=0;K<=o;K++){let ft=pt*K/o;G(ft,pt-ft,c);let Jt=be?0:Math.sin(D.t*1.1-ft*.9)*.035*Kt(ft/3);for(let Ct=0;Ct<=a;Ct++){let Bt=K*(a+1)+Ct,Gt=Ct/a-.5,V=Gt*y,Q=Math.hypot(V-_,c.y-E);z.setXYZ(Bt,V,c.y,c.z+Jt+D.mx*.02*ft*Gt+(be||Q>3?0:T*Kt(ft/1.5)*Math.exp(-Q*Q*.55)*Math.cos(Q*3.2-D.t*8))),rt.setXY(Bt,Gt+.5,(pt-ft)/u)}}z.needsUpdate=rt.needsUpdate=!0,f.geometry.computeVertexNormals();let J=Math.max(0,u-pt)*w.m*100,lt=Math.max(0,w.slot*100-w.top*100+J);J!==C&&(C=J,n(J,J?lt:0,j>=1))}}}function Cf(i,{words:t}){let e=new $t,n=260,s=1.25,r=[Y.magenta,Y.blue,Y.navy,Y.green],o,a,l=ve(4096,160,(h,d,f)=>{h.fillStyle=Y.yellow,h.fillRect(0,0,d,f);let u=74,g=93,y;do g--,h.font=`900 ${g}px "JP Wide"`,y=t.reduce((x,M)=>x+h.measureText(M).width+u,0);while(y>d);let p=(d-y)/t.length,m=u/2;h.textBaseline="middle",t.forEach((x,M)=>{h.fillStyle=Y.navy,h.fillText(x,m,f/2+g*.04),m+=h.measureText(x).width,h.fillStyle=r[M%4],h.beginPath(),h.arc(m+(u+p)/2,f/2,13,0,7),h.fill(),m+=u+p}),h.fillStyle=Y.navy,h.fillRect(0,0,d,5),h.fillRect(0,f-5,d,5)}),c=ve(1024,64,(h,d,f)=>{h.fillStyle=Y.magenta,h.fillRect(0,0,d,f),xr(h,0,0,d,f,Y.yellow,14)});return l.wrapS=c.wrapS=wn,c.repeat.x=3,{group:e,size:null,layout(h){a=h+3,e.clear(),o=Io(1,n,Ce(l,{side:Vn}),4);let d=new oe(o.geometry,Ce(c,{side:We}));d.frustumCulled=!1,o.add(d),e.add(o);let f=o.geometry.index.array;for(let u=0;u<f.length;u+=3){let g=f[u];f[u]=f[u+1],f[u+1]=g}},update(h){let d=o.geometry.attributes.position,f=o.geometry.attributes.uv,u=be?0:h.t,g=Math.min(1,a/11),y=25.6*1.25*g,p=s*g/2,m=(Kt(h.p*1.25-.1)*2-1)*a*.62;for(let x=0;x<=n;x++){let M=(x/n-.5)*a,v=(M-m)/(1.5*g+.5),b=(be?0:(Math.tanh(v)+1)*Math.PI)+Math.sin(M*.55+u*.7)*.28,T=Math.sin(M*.5+u*.5)*.42*g,_=Math.sin(M*.8+u*.4)*.4+Math.exp(-v*v)*.5;for(let E=0;E<5;E++){let I=1-E/2,w=x*5+E;d.setXYZ(w,M,T+Math.cos(b)*I*p,_+Math.sin(b)*I*p),f.setXY(w,M/y+u*.012+h.p*.28,1-E/4)}}d.needsUpdate=f.needsUpdate=!0,o.geometry.computeVertexNormals()}}}var z_=()=>new ts([[0,0],[2.24,0],[2.31,-.015],[2.35,-.06],[2.35,-.12],[2.31,-.165],[2.24,-.18],[2.12,-.18],[2.12,-.27],[2.2,-.3],[2.2,-.36],[0,-.36]].map(i=>new xt(...i)).reverse(),96),H_,k_=new Ue({color:"#ffffff"}),Pf=()=>{let i=new oe(new yn(2.135,.035,8,96),k_);return i.rotation.x=Math.PI/2,i.position.y=-.225,we(Ht(H_||=z_(),Kn("#f6f8fa")),i)};function If(i,{services:t,onChange:e,onOpen:n}){let s=new $t,r=t.length,o=0,a=0,l=!1,c=-1,h=10,d=6,f=1,u=0,g=0,y=x=>(x%r+r*1.5)%r-r/2,p={detail:0,go(x){a=Math.round(a+y(x-a)),l=!1},step(x){a=Math.round(a)+x},get index(){return c}},m=t.map(x=>{let M=new $t,v=new $t;return M.add(v),M.visible=!1,s.add(M),{h:M,turn:v,ready:null,load(){this.ready||(this.ready=as(x.id),v.add(Pf(),this.ready),this.tick=this.ready.userData.tick)}}});return $l(i,{onMove(x){l=!0,o-=x/(h*100)*2.6,a=o},onEnd(x){l=!1,a=Math.round(o-x*.9)},onTap(x){if(!i.contains(x.target))return;let M=i.getBoundingClientRect(),v=(x.clientX-M.left)/M.width;v<.27?p.step(-1):v>.73?p.step(1):n(c)}}),i.addEventListener("pointermove",x=>{x.pointerType==="mouse"&&(g=(x.clientX-i.getBoundingClientRect().left)/i.clientWidth-.5)}),i.addEventListener("pointerleave",()=>{g=0}),{group:s,size:null,api:p,layout(x,M){h=x,d=M,f=Math.min(M/5.3,x/4.9),m[0].load()},warm(x){m[x%r].load()},update(x){l||(o=be?a:Pe(o,a,6,x.dt));let M=(Math.round(o)%r+r)%r;M!==c&&(c=M,e(c)),u=be?p.detail:Pe(u,p.detail,6,x.dt);let v=h>8;m.forEach((b,T)=>{let _=y(T-o),E=Math.abs(_);if(b.h.visible=E<2.45,!b.h.visible)return;b.load();let I=_*.62,w=Math.max(h*.46,5.2),C=Kt(1-E),L=f*(.42+.58*Qn(C))*Kt((2.45-E)*2)*(1-u*Kt(E*1.6))*(1-u*(v?.04:.28));b.h.position.set(Math.sin(I)*w-u*(v?h*.24:0),-d*.27+(1-C)*.25*f+u*(v?0:d*.4),(Math.cos(I)-1)*w*.5+C*.6),b.h.scale.setScalar(Math.max(.001,L)),b.h.rotation.x=.17,b.turn.rotation.y=-.32-_*.7+C*(g*1.5+(be?0:Math.sin(x.t*.5)*.16)),b.tick?.(x.t,x.night)})}}}function Lf(){let i=new $t,t=new $t,e=.3;i.add(t);let n=be?1.25:0,s=(F,P)=>[(F+86.25)*1.03,(P-14.85)*1.06],r=[Y.magenta,Y.blue,"#f58220"],o=[Kn("#ffffff"),bt(Y.navy)];for(let F of wh){let P=[];for(let O=0;O<F.length;O+=2)P.push(new xt(...s(F[O],F[O+1])));t.add(Ht(new ln(new Je(P),{depth:e-.04,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:2}),o))}let a=wh[0],l=190,c=104,h=-89.45,d=-83.05,f=12.9,u=16.1,g=new Float32Array(l*c),y=a.length/2,p=(F,P)=>{let O=!1,G=9;for(let q=0,X=y-1;q<y;X=q++){let pt=a[q*2],At=a[q*2+1],z=a[X*2],rt=a[X*2+1];At>P!=rt>P&&F<(z-pt)*(P-At)/(rt-At)+pt&&(O=!O);let J=z-pt,lt=rt-At,K=Kt(((F-pt)*J+(P-At)*lt)/(J*J+lt*lt||1));G=Math.min(G,Math.hypot(F-pt-J*K,P-At-lt*K))}if(!O)return 0;let D=1-Math.abs(2*Cs(F*1.5+60,P*1.9+20,11,4)-.95)*1.5,j=Kt((-84.1-F)/1.7),W=1-.85*Math.exp(-((F+87.9)**2*14+(P-15.45)**2*5));return Kt((G-.035)/.24)*(.25+.75*D)*(.12+.88*j)*W};for(let F=0;F<c;F++)for(let P=0;P<l;P++)g[F*l+P]=p(h+(d-h)*P/(l-1),f+(u-f)*F/(c-1));let m=[.2,.34,.48,.6,.71,.81],x=["#e4f1c3","#c6e07f","#a3cb3e","#7fae1f","#5b8d1c","#2f6b2b"],M=.075,v=[];m.forEach((F,P)=>{let O=_f(g,l,c,F,(D,j)=>s(h+(d-h)*D/(l-1),f+(u-f)*j/(c-1)));if(!O.length)return;let G=Ht(new ln(O,{depth:M,bevelEnabled:!1,curveSegments:1}),bt(x[P],{roughness:.75}));G.userData.z=e+P*M,v.push(G),t.add(G)});let b=(F,P)=>e+m.filter(O=>p(F,P)>O).length*M+.01,[T,_]=s(-88.025,15.525),E=b(-88.025,15.525),I=[[-87.2,14.1],[-86.8,15.75],[-87.2,13.3],[-88.6,14.6],[-86.2,14.8],[-85.9,15.9],[-84.4,15.4],[-85.6,14.2],[-86.5,16.33]].map(([F,P],O)=>{let[G,D]=s(F,P),j=b(F,P),W=Math.hypot(G-T,D-_),q=new vs(new Fh(T,_,E),new Fh((G+T)/2,(D+_)/2,Math.max(j,E)+.7+W*.5),new Fh(G,D,j)),X=Ht(new hi(q,48,.032,10),Be(r[O%3])),pt=fe(.12,.1,Be(r[O%3]),G,D,j+.03),At=Ht(new ze(.07,16,12),bt("#fff"));return pt.rotation.x=Math.PI/2,t.add(X,pt,At),{t:X,dot:pt,go:At,c:q,n:X.geometry.index.count,o:O*.37}}),w=Be(Y.magenta),C=Ht(new Wr(.3,.85,40),w,0,0,.48);C.rotation.x=-Math.PI/2;let L=we(Ht(new ze(.36,40,28),w,0,0,1.05),Ht(new ze(.15,24,16),bt("#fff"),0,-.1,1.33),C);return t.add(L),{group:i,size:[7.2,4.8],update(F){!be&&F.vis>.35&&(n=Pe(n,1.25,1.1,F.dt)),v.forEach((P,O)=>{let G=mi(Kt(n*2.4-O*.16));P.position.z=P.userData.z+(1-G)*(1.2+O*.5),P.visible=G>.01}),I.forEach((P,O)=>{let G=Qn(Kt(n*2-1-O*.08));P.t.geometry.setDrawRange(0,Math.floor(P.n*G/60)*60),P.dot.scale.setScalar(Math.max(.001,mi(Kt(G*3-2))));let D=(F.t*.32+P.o)%1.6;P.go.visible=!be&&G>.98&&D<1,P.go.visible&&P.c.getPoint(D,P.go.position)}),L.position.set(T,_,E-.05+(1-mi(Kt(n*2.2-.5)))*4+(be?0:Math.abs(Math.sin(F.t*1.8))*.06)),t.rotation.set(-.78-F.my*.1,0,F.mx*.12+(F.p-.5)*-.3)}}}function Nf(i,{colors:t}){let e=new $t,n=new Bl().parse(ff),s=0,r=0,o=new zl(String(t.length),{font:n,size:3.1,depth:.1,curveSegments:12,bevelEnabled:!1});o.center();let a=t.map(l=>{let c=Ht(o,bt(l,{roughness:.4}));return e.add(c),c});return i.addEventListener("pointerenter",()=>{r=1}),i.addEventListener("pointerleave",()=>{r=0}),{group:e,size:[5.8,4.4],update(l){s=be?.5:Pe(s,.35+l.vis*.35+r*.6,3,l.dt),a.forEach((c,h)=>{let d=h-(a.length-1)/2;c.position.set(d*.088*s,d*-.064*s,d*.24*s)}),e.rotation.set(.16-l.my*.15,-.5+l.mx*.25,0)}}}function Df(i,{items:t,onChange:e}){let n=new $t,s=t.length,r=22,o=12,a=0,l=0,c=0,h=-1,d=14,f=6,u=!1,g={step(x){l=Kt(Math.round(l)+x,0,s-1)}},y=new Se(1,1,r,o).attributes.position.array,p=Fe([-30,0,0],[30,0,0],.03,he());n.add(p);let m=t.map(()=>{let x=new $t,M=new Se(1,1,r,o),v=Ht(M,Ce(null));v.frustumCulled=!1;let b=[-1,1].map(()=>_t(.16,.34,.16,bt(Y.yellow),0,.02,.02,.03));return x.add(v,...b),n.add(x),{h:x,geo:M,c:v,clips:b,loaded:!1}});return $l(i,{onMove(x){u=!0,a=Kt(a-x/(f*112),-.4,s-.6),l=a},onEnd(x){u=!1,l=Kt(Math.round(a-x*1.1),0,s-1)},onTap(x){if(!i.contains(x.target))return;let M=i.getBoundingClientRect(),v=Math.round((x.clientX-M.left-M.width/2)/100/(f*1.1));v&&g.step(v)}}),{group:n,size:null,api:g,layout(x,M){d=x,f=Math.min(x*.84,(M-1.5)*1.98,9.4)},update(x){let M=a;u||(a=be?l:Pe(a,l,5,x.dt)),c=Pe(c,Kt((a-M)/Math.max(x.dt,.004),-5,5),7,x.dt);let v=Kt(Math.round(a),0,s-1);v!==h&&(h=v,e(v));let b=f/1.975,T=b/2+.12,_=be?0:x.t;p.position.y=T,m.forEach((E,I)=>{let w=I-a,C=Math.abs(w);if(E.h.visible=C<d/f/2+1.1,!E.h.visible)return;E.loaded||(E.loaded=!0,E.c.material.map=Po(t[I].img,1.975),E.c.material.needsUpdate=!0);let L=Kt(1-C)*.5,F=E.geo.attributes.position;E.h.position.set(w*f*1.1,T,0),E.clips.forEach((P,O)=>{P.position.x=(O?.4:-.4)*f});for(let P=0;P<F.count;P++){let O=y[P*3],G=y[P*3+1],D=.5-G,j=D*D;F.setXYZ(P,O*f+c*j*.22,-D*b,j*(L+Math.abs(c)*.28)+D*(Math.sin(O*7+_*1.3+I)*.07+Math.sin(O*12+_*3+I+c)*.05*Math.min(2,Math.abs(c)))+Math.abs(Math.sin((O+.1)*Math.PI*2.5))*.03)}F.needsUpdate=!0,E.geo.computeVertexNormals()})}}}function Uf(i,{images:t}){let e=new $t,n=t.length,s=0,r=0,o=t.map(a=>{let l=we(_t(4.3,2.35,.1,bt("#fff"),0,0,0,.03),An(4.1,2.15,Ce(Po(a,1.9069767441860463)),0,0,.056),Ht(new qe(4.5,2.55,.05),gr("#eaf7ff",.05),0,0,.16));for(let c of[-1,1])for(let h of[-1,1]){let d=fe(.085,.34,he(),c*2.1,h*1.12,.08);d.rotation.x=Math.PI/2,l.add(d)}return e.add(l),l});return i.addEventListener("click",()=>{s=(s+1)%n}),{group:e,size:[6.9,5.4],update(a){r=be?1:Pe(r,Kt(a.vis*1.6),3,a.dt);let l=be?1e3:5;o.forEach((c,h)=>{let d=((h-s)%n+n)%n;c.position.set(Pe(c.position.x,[.1,.95,-.95,.55,-.4][d]*r,l,a.dt),Pe(c.position.y,(-1.15+d*.62)*r,l,a.dt),Pe(c.position.z,1.5-d*.55,l,a.dt)),c.rotation.z=Pe(c.rotation.z,[0,.05,-.06,.035,-.03][d]*r,l,a.dt)}),e.rotation.set(-a.my*.08+.06,a.mx*.14-.26,0)}}}function Ff(i,{onTurn:t}){let e=new $t,n=new $t,s=2.75,r=3.82,o=s/r,a=24;e.add(n);let l=[["cat-1","cat-2"],["m-granformato","m-letras"],["m-viniles","m-muebleria"],["m-acrilicos","m-promo"],["m-canvas","cat-3"]],c=l.length,h=0,d=!1,f=-s/2,u={go(m){d=!0,h=Kt(m,0,c),t?.(h,c)},step(m){u.go(h+m)}},g=l.map(([m,x],M)=>{let v=new Se(1,r,a,1),b=M===0||M===c-1,T=v.attributes.uv,_=v.clone();for(let w=0;w<T.count;w++)_.attributes.uv.setX(w,1-T.getX(w));_.setAttribute("position",v.attributes.position);let E=Ht(v,Ce(Po(m+".webp",o),{side:Vn,roughness:.5})),I=Ht(_,Ce(Po(x+".webp",o),{side:We,roughness:.5}));return E.frustumCulled=I.frustumCulled=!1,n.add(E,I),{geo:v,back:_,a:0,hard:b}}),y=_t(s-.08,r-.1,.1,bt("#f4f7fa"),s/2,0,-.1,.01),p=_t(s-.08,r-.1,.1,bt("#f4f7fa"),-s/2,0,-.1,.01);return n.add(y,p),$l(i,{onMove(){},onEnd(m){Math.abs(m)>.05&&u.step(m<0?1:-1)},onTap(m){if(!i.contains(m.target))return;let x=i.getBoundingClientRect();u.step(m.clientX>x.left+x.width/2?1:-1)}}),{group:e,size:[6.7,4.9],api:u,update(m){!d&&m.vis>.75&&u.go(1),g.forEach((x,M)=>{let v=M<h?1:0;x.a=be?v:Pe(x.a,v,3.2+M*.15,m.dt),Math.abs(x.a-v)<8e-4&&(x.a=v);let b=x.a*Math.PI,T=Math.sin(b)*(x.hard?.35:1.15)*(v?1:-1),_=x.geo.attributes.position,E=s/a,I=0,w=Ll.lerp((c-M)*.022,M*.022,x.a);for(let C=0;C<=a;C++){_.setXYZ(C,I,r/2,w),_.setXYZ(C+a+1,I,-r/2,w);let L=C/a,F=b-T*(L-.35)+.16*Math.cos(b)*(1-L)*(1-L);I+=Math.cos(F)*E,w+=Math.sin(F)*E}_.needsUpdate=!0,x.geo.computeVertexNormals(),x.back.setAttribute("normal",x.geo.attributes.normal)}),y.visible=h<c,p.visible=h>0&&g[0].a>.9,f=Pe(f,h===0?-s/2:h===c?s/2:0,be?1e3:3,m.dt),n.position.x=f,e.rotation.set(-.42-m.my*.08,m.mx*.1+.1,.04)}}}function Of(){let i=Ti(5.4,{depth:70,halo:"#8fd3ff"}),t=we(i),e=0;for(let n of[-1.5,1.5])t.add(Fe([n,-.2,-1.2],[n,-.2,-.02],.05,he()));return{group:t,size:[6.4,4],update(n){!e&&n.vis>.45&&(e=n.t),e&&n.vis<.05&&(e=0);let s=e?n.t-e:0;i.userData.glow(be?1:e?s<.9?[0,.7,.1,0,.9,.2,1][Math.floor(s*7.7)]??1:1:0),t.rotation.set(-n.my*.1,-.22+n.mx*.22,0)}}}function Bf(){let i=new $t,t=Qe(1.5,2),e=re(_t(3.5,2.35,.06,bt("#fff"),0,0,0,.02),-.1,-.1,0,0,0,-.06);e.add(An(3.4,2.25,Ce(t),0,0,.032));let n=ve(512,512,(o,a,l)=>{o.fillStyle="#fff",o.fillRect(0,0,a,l),o.globalCompositeOperation="multiply",[["#00a0dc",.26,15],[Y.magenta,1.31,13],[Y.yellow,0,17],["#30343c",.785,7]].forEach(([c,h,d])=>{o.save(),o.translate(a/2,l/2),o.rotate(h),o.fillStyle=c;for(let f=-10;f<11;f++)for(let u=-10;u<11;u++)o.beginPath(),o.arc(f*44,u*44,d*(1+.35*Math.sin(f*.5+u*.3)),0,7),o.fill();o.restore()})});n.wrapS=n.wrapT=wn;let s=new oe(new ai(.86,48),new Ke({map:n,roughness:.1,clearcoat:1})),r=we(s,Ht(new yn(.9,.085,16,64),he()),Fe([.66,-.66,0],[.95,-.95,0],.07,he(),16),Fe([.92,-.92,0],[1.75,-1.75,0],.125,Be(Y.navy),20));return s.rotation.z=.1,i.add(e,r),{group:i,size:[4.6,3.5],update(o){let a=be?.3:Math.sin(o.t*.6)*.75+o.mx*.3,l=be?.2:Math.cos(o.t*.43)*.35;r.position.set(a,l,.75),n.offset.set(a*.8,l*.8),i.rotation.set(-.3-o.my*.1,-.25+o.mx*.15,0)}}}function zf(){let i=new $t,t=ve(512,512,(r,o)=>{r.fillStyle="#fff",r.fillRect(0,0,o,o),r.translate(o/2,o/2),r.fillStyle=Y.blue,r.beginPath(),r.moveTo(0,0),r.arc(0,0,205,-Math.PI/2,-Math.PI/2+1.35),r.fill();for(let a=0;a<60;a++)r.save(),r.rotate(a*Math.PI/30),r.fillStyle=Y.navy,r.fillRect(a%5?-2:-5,-238,a%5?4:10,a%5?16:36),r.restore()}),e=Ht(new ts([[0,-.2],[1.2,-.2],[1.36,-.1],[1.4,.05],[1.36,.18],[1.24,.24],[1.2,.2],[1.2,.15],[0,.15]].map(r=>new xt(...r)),72),Be(Y.magenta));e.rotation.x=Math.PI/2;let n=we(_t(.07,1.05,.04,bt(Y.navy),0,.42,.24,.015),re(fe(.13,.08,he()),0,0,.25,Math.PI/2)),s=new oe(new ai(1.2,64),Ce(t,{side:Vn}));return s.position.z=.155,s.receiveShadow=!0,i.add(e,s,n,_t(.34,.34,.3,he(),0,1.5,0,.05),_t(.56,.24,.42,Be(Y.navy),0,1.74,0,.08),re(_t(.24,.3,.26,Be(Y.navy),0,0,0,.06),1.05,1.1,0,0,0,-.76)),{group:i,size:[4.6,3.8],update(r){n.rotation.z=be?-.9:-r.t*1.05,i.position.y=-.25,i.rotation.set(-.18-r.my*.12,-.38+r.mx*.2+(be?0:Math.sin(r.t*.5)*.08),.08)}}}function Hf(){let i=new $t,t=["#de087c","#e3262e","#f58220","#ffe100","#96be2a","#12703a","#17a2a2","#35a2db","#0d4c9e","#5b2d8e"],e=new $t,n=0,s=t.map((o,a)=>{let l=ve(150,440,(d,f,u)=>{d.fillStyle="#fff",d.fillRect(0,0,f,u);for(let g=0;g<5;g++)d.fillStyle=new zt(o).lerp(new zt("#ffffff"),g*.16).getStyle(),d.fillRect(8,8+g*74,f-16,66);d.fillStyle="#c3d0db",d.fillRect(14,390,80,9),d.fillRect(14,408,52,9)}),c=_t(.86,2.6,.035,bt("#fff"),0,1.05,0,.015);c.add(An(.84,2.56,Ce(l),0,0,.0185));let h=we(c);return h.position.z=a*.042,e.add(h),h}),r=fe(.09,.55,he(),0,0,.2);return r.rotation.x=Math.PI/2,e.add(r),e.position.set(0,-1.35,0),i.add(e),{group:i,size:[4.8,3.6],update(o){n=be?1:Pe(n,Kt(o.vis*1.8-.2),3,o.dt),s.forEach((a,l)=>{a.rotation.z=-(l-(t.length-1)/2)*(.225+(be?0:Math.sin(o.t*.8)*.012))*n}),i.rotation.set(-.25-o.my*.1,-.2+o.mx*.2,0)}}}function kf(i,{phone:t,email:e}){let n=new $t,s=4.6,r=2.7,o=ve(1380,810,(d,f,u)=>{d.fillStyle="#fff",d.fillRect(0,0,f,u),wf(d,f,u,u*.8,[Y.yellow,Y.magenta,Y.green,Y.navy],34,34,.4),fn(d,300,190,430,Y.navy),d.fillStyle=Y.navy,d.font='900 72px "JP Wide"',d.fillText(t,88,452),d.font='700 47px "JP Display"',d.fillText(e,90,530)}),a=ve(1380,810,(d,f,u)=>{d.fillStyle=Y.navy,d.fillRect(0,0,f,u),xr(d,0,u*.4,f,u*.6,Y.blue,40),fn(d,f/2,u/2-20,760)}),l=d=>we(_t(s,r,.07,bt("#fff"),0,0,0,.01),An(s-.02,r-.02,Ce(d),0,0,.037)),c=[a,a,o].map(d=>{let f=l(d);return n.add(f),f}),h=0;return{group:n,size:[6.2,5],update(d){h=be?1:Pe(h,Kt(d.vis*1.5),2.5,d.dt),[[-.55,1,-.7,.2],[.5,.35,-.25,-.07],[0,-.55,.5,.09]].forEach(([f,u,g,y],p)=>{c[p].position.set(f*h,u*h,g),c[p].rotation.z=y*h}),n.rotation.set(-.2-d.my*.16,-.28+d.mx*.28,0)}}}function Gf(i,{id:t}){let e=as(t),n=we(Pf(),e),s=we(n);n.position.y=-1.5;let r=-.4,o=-.4;return $l(i,{onMove(a){o+=a*.009},onEnd(a){o+=a*.6}}),{group:s,size:[5,4.5],update(a){r=Pe(r,o,9,a.dt),n.rotation.y=r+(be?0:Math.sin(a.t*.5)*.14),s.rotation.x=.17,e.userData.tick?.(a.t,a.night)}}}var Lo=U,Rn=(i,t,e)=>Kt((i-t)/(e-t)),Oh=i=>1+(1.6+1)*Math.pow(i-1,3)+1.6*Math.pow(i-1,2);function Vf(i,{still:t}){let e=new $t,n={step:0},s=4.5,r=2.85,o=3.6,a=o/856,l=0,c=null,h=new $t;e.add(h);let d=ve(1125,712,(z,rt,J)=>{z.fillStyle="#fff",z.fillRect(0,0,rt,J),z.strokeStyle="#cfe3f2",z.lineWidth=2;for(let lt=0;lt<=rt;lt+=37.5)z.globalAlpha=Math.round(lt/37.5)%5?.5:1,z.beginPath(),z.moveTo(lt,0),z.lineTo(lt,J),z.moveTo(0,lt),z.lineTo(rt,lt),z.stroke()});h.add(_t(s,r,.08,bt("#fff"),0,0,0,.02),re(Ht(new Se(s-.04,r-.04),Ce(d)),0,0,.042));let f=Uh(),u=[],g=new Ue({color:Y.navy}),y={white:Y.navy,magenta:Y.magenta,yellow:Y.yellow,green:Y.green,cyan:Y.blue},p=0;for(let{shape:z}of f)for(let rt of[z,...z.holes]){let J=new li(rt.getPoints().map(ft=>new Lo(ft.x*a,ft.y*a,.07)),!0,"catmullrom",.1),lt=J.getLength(),K=new oe(new hi(J,Math.min(200,Math.round(lt*40)),.013,5,!0),g);u.push({m:K,c:J,a:p,l:lt,n:K.geometry.index.count}),p+=lt,h.add(K)}let m=f.map(({color:z,shape:rt})=>{let J=new jr(rt,6);J.computeBoundingBox();let lt=J.boundingBox.getCenter(new Lo);J.translate(-lt.x,-lt.y,0);let K=new oe(J,new Ve({color:y[z],roughness:.7}));return K.position.set(lt.x*a,lt.y*a,.058),K.scale.setScalar(.001),K.receiveShadow=!0,h.add(K),{m:K,x:lt.x}}).sort((z,rt)=>z.x-rt.x),x=[Y.navy,Y.magenta,Y.yellow,Y.green,Y.blue].map((z,rt)=>{let J=fe(.17,.06,Be(z),s/2+.38,.9-rt*.45,.05);return J.rotation.x=Math.PI/2,h.add(J),J}),M=we(fe(.085,1.35,Be(Y.navy),0,1,0),fe(.087,.16,Be(Y.yellow),0,.52,0),fe(.085,.3,wi(),0,.3,0,.03),fe(.03,.16,he(),0,.08,0,.004),fe(.06,.1,he(),0,1.72,0));M.rotation.set(.7,0,-.55);let v=we(M);h.add(v);let b=_r(6.3,1.2),T=b.userData;e.add(b);let _=ve(1800,1140,(z,rt,J)=>{z.fillStyle=Y.blue,z.fillRect(0,0,rt,J),xr(z,0,J*.3,rt,J*.7,"#1c7fba",30),fn(z,rt/2,J/2,rt*o/s)}),E=44,I=Io(s,E,Ce(_),8),w=I.geometry.attributes.position,C=I.geometry.attributes.uv;e.add(I);let L=_t(s,r,.08,bt("#fff"),0,0,-.045,.015);e.add(L);let F=Ao(7),P=z=>ve(1024,704,(rt,J,lt)=>{rt.fillStyle=z?"#333":"#c9d3dc",rt.fillRect(0,0,J,lt);let K=102.4,ft=44;for(let Jt=0;Jt<16;Jt++)for(let Ct=-1;Ct<11;Ct++){let Bt=F();rt.fillStyle=z?`hsl(0 0% ${62+Bt*28}%)`:`hsl(${205+Bt*14} ${18+Bt*16}% ${84+Bt*9}%)`,rt.beginPath(),rt.roundRect(Ct*K+(Jt%2?K/2:0)+3,Jt*ft+3,K-6,ft-6,5),rt.fill()}}),O=P(!0);O.colorSpace=pi;let G=we(_t(6.7,4.6,.3,Kn("#e4ebf1"),0,0,-.42,.04),Ht(new Se(6.6,4.5),new Ve({map:P(!1),bumpMap:O,bumpScale:3,roughness:.85}),0,0,-.265));e.add(G);let D=Ti(o,{depth:62,halo:"#fff0b8"}),j=[...D.userData.inner.children].map(z=>(z.geometry.computeBoundingBox(),{m:z,x:z.geometry.boundingBox.getCenter(new Lo).x})).sort((z,rt)=>z.x-rt.x);D.position.z=.012,e.add(D);let W=[];for(let z of[-1,1])for(let rt of[1,-1]){let J=we(fe(.075,.07,he(),0,0,0,.075,24),fe(.045,.03,bt("#5b6875"),0,.035,0,.045,6));J.rotation.x=Math.PI/2,J.userData={x:z*(s/2-.18),y:rt*(r/2-.18)},W.push(J),e.add(J)}let q=ve(128,256,(z,rt,J)=>{let lt=z.createLinearGradient(0,0,0,J);lt.addColorStop(0,"rgba(255,240,190,.85)"),lt.addColorStop(1,"rgba(255,240,190,0)"),z.fillStyle=lt,z.beginPath(),z.moveTo(rt*.4,0),z.lineTo(rt*.6,0),z.lineTo(rt,J),z.lineTo(0,J),z.fill()}),X=[-1.35,0,1.35].map(z=>{let rt=new li([[0,0,-.25],[0,.12,.1],[0,.2,.5],[0,.1,.78],[0,-.02,.82]].map(Jt=>new Lo(...Jt))),J=Ht(new ts([[.045,.16],[.07,.12],[.1,.07],[.25,-.06],[.24,-.07],[.08,.05]].map(Jt=>new xt(...Jt)),32),Be(Y.yellow),0,-.12,.82);J.material.side=Ne;let lt=new oe(new ze(.07,16,12),new Ue({color:"#8d99a5"}));lt.position.set(0,-.14,.82);let K=new oe(new Se(1.7,2.5),new Ue({map:q,transparent:!0,opacity:0,depthWrite:!1}));K.position.set(0,-1.4,.5),K.rotation.x=-.24;let ft=we(Ht(new hi(rt,24,.026,8),he()),fe(.1,.04,he(),0,0,-.25).rotateX(Math.PI/2),J,lt,K);return ft.position.set(z,r/2+.3,0),ft.userData={bulb:lt,beam:K},G.add(ft),ft}),pt=new zt("#8d99a5"),At=new zt("#fff6d6");return{group:e,size:[7.2,5.3],api:n,update(z){c??=z.t;let rt=n.step-l,J=z.dt/(rt<0?1.1:2.7);l=t||Math.abs(rt)<=J?n.step:l+Math.sign(rt)*J;let lt=Kt(l),K=Kt(l-1),ft=l>0||t?.9:(z.t-c)*.115%1.12,Jt=Qn(Rn(ft,0,.55)),Ct=Qn(Rn(lt,0,.3)),Bt=null;for(let Dt of u){let qt=Kt((Jt*p-Dt.a)/Dt.l);Dt.m.visible=qt>0,Dt.m.geometry.setDrawRange(0,Math.floor(Dt.n*qt/30)*30),qt>0&&qt<1&&(Bt=Dt.c.getPointAt(qt))}m.forEach((Dt,qt)=>{let yt=Oh(Rn(ft,.52+qt*.018,.62+qt*.018))*(1-Rn(ft,1.06,1.12));Dt.m.scale.setScalar(Math.max(.001,yt*a))}),x.forEach((Dt,qt)=>{let yt=Oh(Rn(ft,.5+qt*.05,.6+qt*.05))*(1-Rn(ft,1.06,1.12));Dt.scale.setScalar(Math.max(.001,yt))}),Bt?v.position.lerp(Bt,t?1:.4):v.position.lerp(new Lo(s/2-.2,-r/2+.25,.1),.06),v.position.z=.08+(Bt?0:.12)+Ct*3,v.visible=Ct<.9,h.visible=lt<.34,h.position.set(0,Ct*3.1,-Ct*1),h.rotation.set(-.4*(1-Ct),-.38*(1-Ct),.05*(1-Ct));let Gt=mi(Rn(lt,.04,.3)),V=Qn(Rn(K,0,.26)),Q=Rn(lt,.32,1),ut=9,vt=Q*ut,dt=Q>=1?1:(Math.floor(vt)+Qn(Kt(vt%1*1.5-.25)))/ut,Nt=1.62,It=Math.max(.02,(r+.12)*dt);b.visible=Gt>.001&&V<1,b.position.set(0,1.78+(1-Gt)*4.6+V*5,.1),T.head.position.x=Math.cos(Q<1?vt*Math.PI:ut*Math.PI+z.t*.7)*T.range,T.beam.material.opacity=Q>0&&Q<1?.95:.2;let Zt=Qn(Rn(K,.08,.34));I.visible=dt>.02;for(let Dt=0;Dt<=E;Dt++){let qt=It*Dt/E,yt=It-qt,ct=Math.min(qt,.5)/.5,ht=t?0:Math.sin(z.t*1.3-qt)*.03*qt,mt=Math.max(0,.45-yt)**2*.55,A=Nt-qt,S=.32+Math.sin(ct*1.57)*.3+ht+mt,H=r/2-r*Dt/E,ot=Math.min(1,yt/r);for(let nt=0;nt<9;nt++){let gt=Dt*9+nt;w.setXYZ(gt,(nt/8-.5)*s,A+(H-A)*Zt,S+(.004-S)*Zt),C.setXY(gt,nt/8,ot+(1-Dt/E-ot)*Zt)}}w.needsUpdate=C.needsUpdate=!0,I.geometry.computeVertexNormals(),L.visible=Zt>.6,L.scale.z=Math.max(.01,Rn(Zt,.6,1));let te=mi(Rn(K,.02,.32));G.visible=K>.001,G.position.y=-(1-te)*5.6,W.forEach((Dt,qt)=>{let yt=Rn(K,.34+qt*.035,.46+qt*.035);Dt.visible=yt>0,Dt.position.set(Dt.userData.x,Dt.userData.y,.03+(1-mi(yt))*1.8),Dt.rotation.y=mi(yt)*14}),D.visible=K>.44,j.forEach((Dt,qt)=>{let yt=Rn(K,.45+qt*.022,.6+qt*.022),ct=Oh(yt);Dt.m.visible=yt>0,Dt.m.position.z=(1-ct)*900,Dt.m.position.y=(1-mi(yt))*160,Dt.m.rotation.x=(1-mi(yt))*-.7});let ce=Rn(K,.84,1),B=ce<=0?0:ce>=1?1:[.9,.1,.7,.15,1,.5,1][Math.floor(ce*6.9)];D.userData.glow(B*(.55+z.night*.4)),X.forEach(Dt=>{Dt.userData.beam.material.opacity=B*(.3+z.night*.3),Dt.userData.bulb.material.color.copy(pt).lerp(At,B)});let Te=Qn(Kt(K*1.4));e.rotation.set(-z.my*.06,-.2*Ct+Te*-.02+z.mx*.1,0),e.position.y=.05}}}function Wf(i,{onSize:t,still:e}){let n=new $t,s=1.25,r=36,o=20,a=new Me,l=new In,c=new U,h=new U,d=new U(0,0,1),f=9,u=6,g=1,y=.3,p=3,m=1.8,x=3,M=1.8,v=0,b=0,T=!1,_=!1,E=0,I=!1,w=new Ms().load(Lh+"story-printer.webp",()=>{I=!0,b=0});w.colorSpace=Ze,w.anisotropy=8;let C=new Se(1,1,r,o),L=C.attributes.position.array.slice(),F=Ht(C,Ce(w));F.frustumCulled=!1,n.add(F);let P=(V,Q,ut)=>{let vt=new xs(V,Q,ut);return vt.castShadow=vt.receiveShadow=!0,vt.frustumCulled=!1,n.add(vt),vt},O=P(new yn(.055,.02,10,22),he(),70),G=P(new dn(.014,.014,1,8),bt("#1a2532",{roughness:.7}),70),D=P(new ze(.05,16,12),Be(Y.yellow),70),j=[0,1,2,3].map(()=>{let V=Ht(new dn(.075,.075,1,24),wi());return n.add(V),V}),W=ve(256,256,(V,Q)=>{V.fillStyle=Y.yellow,V.fillRect(0,0,Q,Q),V.strokeStyle=V.fillStyle=Y.navy,V.lineWidth=22,V.lineCap=V.lineJoin="round",V.beginPath(),V.moveTo(82,174),V.lineTo(174,82),V.moveTo(116,78),V.lineTo(178,78),V.lineTo(178,140),V.moveTo(78,116),V.lineTo(78,178),V.lineTo(140,178),V.stroke()}),q=new Je;q.moveTo(.15,.15),q.lineTo(-.62,.15),q.absarc(-.62,0,.15,Math.PI/2,Math.PI*1.5,!1),q.lineTo(-.3,-.15),q.quadraticCurveTo(-.15,-.15,-.15,-.3),q.lineTo(-.15,-.62),q.absarc(0,-.62,.15,Math.PI,Math.PI*2,!1),q.closePath();let X=new ln(q,{depth:.05,bevelSize:.012,bevelThickness:.012,bevelSegments:2,curveSegments:14}),pt=[[1,1],[1,-1],[-1,1],[-1,-1]].map(([V,Q])=>{let ut=Ht(X,Be(Y.navy),0,0,.075),vt=we(ut);ut.rotation.z=Math.atan2(Q,V)-Math.PI/4;for(let Zt of[[-.6,0],[0,-.6]]){let te=re(fe(.055,.05,he(),0,0,0,.055,6),Zt[0],Zt[1],.065,Math.PI/2);ut.add(te)}let dt=Ht(new yn(.2,.04,12,40),he()),Nt=new oe(new ai(.185,40),new Ke({map:W,roughness:.35,clearcoat:1}));Nt.rotation.z=V*Q>0?0:Math.PI/2,Nt.position.z=.045;let It=we(re(fe(.2,.12,he(),0,0,0,.2,40),0,0,-.02,Math.PI/2),dt,Nt);return It.position.z=.22,vt.add(It),n.add(vt),{o:vt,knob:It,x:V,y:Q}}),At=V=>{let Q=ve(1e3,100,(ut,vt,dt)=>{ut.fillStyle="#ffd400",ut.fillRect(0,0,vt,dt),ut.fillStyle="#10233c";for(let Nt=0;Nt<100;Nt++)ut.fillRect(Nt*10,0,Nt%10?1.6:3,Nt%10===0?62:Nt%5===0?40:24);ut.font='700 40px "JP Display"';for(let Nt=1;Nt<10;Nt++)ut.fillText(Nt*10,Nt*100+8,90);ut.fillStyle=Y.magenta,ut.fillRect(0,0,6,dt),ut.fillRect(6,58,44,36),ut.fillStyle="#fff",ut.fillText("m",12,90)});return Q.wrapS=wn,Q},z=[0,1].map(()=>{let V=At(),Q=Ht(new Se(1,.24),new Ke({map:V,roughness:.35,clearcoat:.6,side:Ne,shadowSide:Ne})),ut=_t(.035,.3,.1,he(),0,0,0,.008);return n.add(Q,ut),{t:V,o:Q,hook:ut}}),rt=ve(256,256,(V,Q)=>{V.fillStyle=Y.navy,V.beginPath(),V.arc(Q/2,Q/2,Q/2,0,7),V.fill(),fn(V,Q/2,Q/2,Q*.72)}),J=we(_t(.74,.74,.34,Kn(Y.yellow),0,0,0,.12),_t(.8,.16,.37,bt("#1a2532",{roughness:.85}),0,-.3,0,.06),_t(.16,.8,.37,bt("#1a2532",{roughness:.85}),-.3,0,0,.06),re(new oe(new ai(.24,48),new Ke({map:rt,transparent:!0,roughness:.4,clearcoat:1})),.05,.06,.175),_t(.16,.1,.2,Be(Y.magenta),.24,.4,0,.03));n.add(J);let lt=()=>[Math.max(.9,(f-2.5*g)/s),Math.max(.7,(u-2.1*g)/s)],K=(V,Q)=>{let[ut,vt]=lt();x=Kt(V,.8,ut),M=Kt(Q,.6,vt)},ft=V=>{let Q=i.getBoundingClientRect();return[Math.abs(V.clientX-Q.left-Q.width/2-.22*g*100)/100,Math.abs(V.clientY-Q.top-Q.height/2-.22*g*100)/100]},Jt=([V,Q])=>Math.hypot(V-p*s/2-y,Q-m*s/2-y)<.55;i.addEventListener("pointerdown",V=>{Jt(ft(V))&&(_=T=!0,i.setPointerCapture(V.pointerId),i.classList.add("is-grabbing"),V.preventDefault())}),i.addEventListener("touchstart",V=>{_&&V.preventDefault()},{passive:!1}),i.addEventListener("pointermove",V=>{let Q=ft(V);E=Jt(Q)?1:0,_?K((Q[0]-y)*2/s,(Q[1]-y)*2/s):i.classList.toggle("is-handle",!!E)});let Ct=()=>{_=!1,i.classList.remove("is-grabbing")};i.addEventListener("pointerup",Ct),i.addEventListener("pointercancel",Ct),i.addEventListener("pointerleave",()=>{E=0});let Bt={nudge(V,Q){T=!0,K(x+V,M+Q)}},Gt=0;return{group:n,size:null,api:Bt,layout(V,Q){f=V,u=Q,g=Kt(V/8,.5,1),y=.34*g,T&&K(x,M)},update(V){if(!T){let[S,H]=lt(),ot=e?1:Qn(Kt(V.vis*1.4-.2));x=S*(.45+.55*ot),M=Math.min(H*(.55+.45*ot),x*.62)}let Q=p,ut=m;p=e?x:Pe(p,x,10,V.dt),m=e?M:Pe(m,M,10,V.dt),v=Pe(v,Kt((Math.abs(p-Q)+Math.abs(m-ut))*12),3,V.dt),Gt=Pe(Gt,_?1:E*.6,10,V.dt);let vt=p*s,dt=m*s,Nt=C.attributes.position,It=vt/2+y,Zt=dt/2+y;n.position.set(.22*g,-.22*g,0);for(let S=0;S<Nt.count;S++){let H=L[S*3],ot=L[S*3+1],nt=(1-4*H*H)*(1-4*ot*ot);Nt.setXYZ(S,H*vt,ot*dt,.06+nt*(.08+(e?0:Math.sin(H*9+V.t*2.2)*.025+Math.sin(ot*8-V.t*3+H*6)*(.015+v*.2))))}Nt.needsUpdate=!0,C.computeVertexNormals(),I&&Math.abs(vt/dt-b)>.002&&(b=vt/dt,Dh(w,b)),[[0,Zt,It*2,1],[0,-Zt,It*2,1],[-It,0,Zt*2,0],[It,0,Zt*2,0]].forEach(([S,H,ot,nt],gt)=>{j[gt].position.set(S,H,0),j[gt].scale.set(g,ot,g),j[gt].rotation.z=nt?Math.PI/2:0});let te=0,ce=Math.max(2,Math.round(vt/(.8*g))),B=Math.max(1,Math.round(dt/(.8*g))),Te=.12*g,Dt=(S,H,ot,nt)=>{if(te>=70)return;let gt=y+Te;O.setMatrixAt(te,a.compose(h.set(S,H,.085),l.identity(),c.setScalar(g)));let St=Math.sin(V.t*18+te)*v*.03;G.setMatrixAt(te,a.compose(h.set(S+ot*gt/2,H+nt*gt/2+St,.09),l.setFromAxisAngle(d,ot?Math.PI/2:0),c.set(g,gt,g))),D.setMatrixAt(te,a.compose(h.set(S+ot*gt,H+nt*gt,.09+.05*g),l.identity(),c.setScalar(g))),te++};for(let S of[-1,1]){for(let H=0;H<=ce;H++){let ot=(H/ce-.5)*(vt-Te*2-.5*g);Dt(ot,S*(dt/2-Te),0,S)}for(let H=0;H<=B;H++)Dt(S*(vt/2-Te),(H/B-.5)*(dt-Te*2-.5*g),S,0)}for(let S of[O,G,D])S.count=te,S.instanceMatrix.needsUpdate=!0;pt.forEach(S=>{S.o.position.set(S.x*It,S.y*Zt,0),S.o.scale.setScalar(g),S.knob.scale.setScalar(1+Gt*.22),S.knob.position.z=.22+Gt*.05});let qt=Zt+.42*g,yt=-It-.42*g;J.position.set(yt-.05*g,qt+.05*g,.06),J.scale.setScalar(g*.95),J.rotation.z=v*.12;let ct=z[0],ht=z[1],mt=vt/2-yt,A=qt+dt/2;ct.o.position.set(yt+mt/2,qt,.02),ct.o.scale.set(mt,g,1),ct.t.repeat.x=mt/s,ct.t.offset.x=-(mt-vt)/s,ct.hook.position.set(vt/2,qt-.02,.03),ct.hook.scale.setScalar(g),ct.hook.rotation.z=0,ht.o.position.set(yt,qt-A/2,.01),ht.o.scale.set(A,g,1),ht.o.rotation.z=-Math.PI/2,ht.t.repeat.x=A/s,ht.t.offset.x=-(A-dt)/s,ht.hook.position.set(yt,-dt/2,.03),ht.hook.scale.setScalar(g),ht.hook.rotation.z=Math.PI/2,t(p,m,.22*g,qt-.22*g+.2*g,yt+.22*g-.2*g,-.22*g)}}}function qf(i,{still:t}){let s=["#00a3e0","#e6007e","#ffd800","#7ab800","#ff6a13","#5b2d8e"].map(u=>new U(...new zt(u).convertLinearToSRGB().toArray())),r=[...Array(12)].map(()=>new Ie),o=5,a=4.6,l=innerWidth<720,c={b:{value:r},col:{value:s},t:{value:0},night:{value:0},px:{value:.01}},h=new oe(new Se(o+1.6,a+1.6),new Mn({transparent:!0,depthWrite:!1,uniforms:c,vertexShader:"varying vec2 p; void main(){ p = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1. ); }",fragmentShader:`varying vec2 p; uniform vec4 b[12]; uniform vec3 col[6]; uniform float t, night, px;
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
        if ( o.a < .004 ) discard; gl_FragColor = o; }`}));h.frustumCulled=!1;let d=we(h),f=s.map((u,g)=>{let y=g/6*6.28;return{x:Math.cos(y)*1.3,y:Math.sin(y)*1.1,z:0,vx:0,vy:0,vz:0,r:[.66,.58,.62,.44,.5,.4][g]}});return{group:d,size:[o,a],update(u){let g=d.parent.scale.x||1,y=u.wx/g,p=u.wy/g,m=Math.abs(y)<2.8&&Math.abs(p)<2.6,x=t?0:2,M=u.dt/2,v=u.t;c.t.value=t?1:v,c.night.value=u.night,c.px.value=.01/g*(l?1:.8);for(let b=0;b<x;b++)for(let T=0;T<6;T++){let _=f[T],E=-_.x*1.1+Math.cos(v*.5+T*1.9)*.85-_.y*.28,I=-_.y*1.25+Math.sin(v*.43+T*2.3)*.85+_.x*.28,w=-_.z*2.5;for(let C=0;C<6;C++)if(C!==T){let L=f[C],F=_.x-L.x,P=_.y-L.y,O=_.z-L.z+(T-C)*.001,G=Math.hypot(F,P,O)||.01,D=_.r+L.r+.1-G;D>0&&(E+=F/G*D*34,I+=P/G*D*34,w+=O/G*D*12)}if(m){let C=_.x-y,L=_.y-p,F=Math.hypot(C,L)||.01,P=1.15-F;P>0&&(E+=C/F*P*16,I+=L/F*P*16)}_.vx=(_.vx+E*M)*(1-1.6*M),_.vy=(_.vy+I*M)*(1-1.6*M),_.vz=(_.vz+w*M)*(1-2.5*M),_.x=Kt(_.x+_.vx*M,-2.1,2.1),_.y=Kt(_.y+_.vy*M,-1.9,1.9),_.z=Kt(_.z+_.vz*M,-.5,.5)}f.forEach((b,T)=>{let _=v*(.7+T*.07)+T*2,E=.8+.62*Math.sin(v*.6+T*1.7);r[T*2].set(b.x,b.y,b.z,b.r),r[T*2+1].set(b.x+Math.cos(_)*b.r*E*1.15,b.y+Math.sin(_)*b.r*E*1.15,b.z+Math.sin(_*.7)*.15,b.r*.46)})}}}var ls=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.i=[]}quad(t,e,n,s=[0,0,1,1],r=null){let o=this.p.length/3,a=new U().crossVectors(new U(...e),new U(...n)).normalize();for(let[l,c]of[[0,0],[1,0],[1,1],[0,1]])this.p.push(t[0]+e[0]*l+n[0]*c,t[1]+e[1]*l+n[1]*c,t[2]+e[2]*l+n[2]*c),this.n.push(a.x,a.y,a.z),this.u.push(s[0]+(s[2]-s[0])*l,s[1]+(s[3]-s[1])*c),r&&this.c.push(r.r,r.g,r.b);this.i.push(o,o+1,o+2,o,o+2,o+3)}box(t,e,n,s,r,o,a,{sides:l=!0,top:c=!0,uv:h=null}={}){let d=t-s/2,f=n-o/2,u=(g,y)=>h?[0,0,g*h,y*h]:void 0;l&&(this.quad([d,e,f+o],[s,0,0],[0,r,0],u(s,r),a),this.quad([d+s,e,f+o],[0,0,-o],[0,r,0],u(o,r),a),this.quad([d+s,e,f],[-s,0,0],[0,r,0],u(s,r),a),this.quad([d,e,f],[0,0,o],[0,r,0],u(o,r),a)),c&&this.quad([d,e+r,f+o],[s,0,0],[0,0,-o],void 0,a)}mesh(t){let e=new Ge,n=(s,r,o)=>e.setAttribute(s,new ie(r,o));return n("position",this.p,3),n("normal",this.n,3),n("uv",this.u,2),this.c.length&&n("color",this.c,3),e.setIndex(this.i),Ht(e,t)}};function V_(i,t){let r=[...Array(64)].map(()=>t()<.46?.4+t()*.6:0),o=(h,d)=>{for(let f=0;f<8;f++)for(let u=0;u<8;u++)d(h,u*32,f*32,f*8+u)},a=(h,d,f)=>i===0?h.fillRect(d+7,f+6,18,20):i===1?h.fillRect(d+1,f+8,30,15):i===2?h.fillRect(d+5,f+3,9,26)||h.fillRect(d+18,f+3,9,26):h.fillRect(d+1.5,f+1.5,29,29),l=ve(256,256,h=>{h.fillStyle="#fff",h.fillRect(0,0,256,256),o(h,(d,f,u,g)=>{let y=d.createLinearGradient(0,u,0,u+32),p=40+g*37%30;y.addColorStop(0,`rgb(${p+40},${p+84},${p+122})`),y.addColorStop(1,`rgb(${p},${p+34},${p+66})`),d.fillStyle=y,a(d,f,u),d.fillStyle="rgba(6,47,94,.18)",d.fillRect(f,u+32-1.5,32,1.5)})}),c=ve(256,256,h=>{h.fillStyle="#000",h.fillRect(0,0,256,256),o(h,(d,f,u,g)=>{r[g]&&(d.fillStyle=`rgba(255,${200+g%5*10},${120+g%7*12},${r[g]})`,a(d,f,u))})});return l.wrapS=l.wrapT=c.wrapS=c.wrapT=wn,new Ve({map:l,emissiveMap:c,emissive:"#fff",emissiveIntensity:0,vertexColors:!0,roughness:.55})}function Xf(i,t,{NX:e=7,NZ:n=5,reserve:s={},slab:r=!0,skip:o={x:[],z:[]}}={}){let a=Ao(i),l=new $t,c=1.5,h=.62,d=c+h,f=e*d+h,u=n*d+h,g=[0,1,2,3].map(ct=>V_(ct,a)),y=g.map(()=>new ls),p=new ls,m=new ls,x=[...Array(6)].map(()=>new ls),M=new ls,v=ct=>new zt(ct),b=v("#ffffff"),T=["#ffffff","#ffffff","#eaf4fb","#fdf3d8","#fbe3ee","#e9f3d3","#d5ebf8"].map(v),_=[Y.magenta,Y.yellow,Y.blue,Y.green,"#f58220",Y.navy].map(v),E=v("#b9c7d4"),I=v("#dfe8ef"),w=v("#a9cf4a"),C=ct=>-f/2+h+c/2+ct*d,L=ct=>-u/2+h+c/2+ct*d,F=_t(f+.3,.34,u+.3,bt("#ffffff",{roughness:.5}),0,-.19,0,.08),P=Ht(new Se(f,u),bt("#33475e",{roughness:.85}),0,.001,0);P.rotation.x=-Math.PI/2,P.castShadow=!1,l.add(P),r&&l.add(F);let O=v("#f4f7fa");for(let ct=0;ct<=e;ct++)for(let ht=-u/2+.15;ht<u/2;ht+=.42)p.quad([-f/2+h/2+ct*d-.015,.004,ht+.2],[.03,0,0],[0,0,-.2],void 0,O);for(let ct=0;ct<=n;ct++)for(let ht=-f/2+.15;ht<f/2;ht+=.42)p.quad([ht,.004,-u/2+h/2+ct*d+.015],[.2,0,0],[0,0,-.03],void 0,O);let G=[],D=[],j=[],W=[],q={h:0},X=(ct,ht,mt)=>{let A=a.int(0,5);x[A].quad(ct,ht,mt)};function pt(ct,ht,mt,A,S){let H=a.int(0,3),ot=a.pick(T),nt=.3,gt=.05;p.box(ct,gt,ht,mt,nt,A,a.pick(_),{top:!1});for(let[Mt,N,at,et,Et]of[[ct-mt/2+.05,ht+A/2+.004,1,0,mt-.1],[ct+mt/2+.004,ht+A/2-.05,0,-1,A-.1]]){m.quad([Mt,gt+.03,N],[at*Et,0,et*Et],[0,.17,0]);let Tt=a.pick(_);p.quad([Mt,gt+.2,N+(at?.13:0)].map((Rt,Yt)=>Yt===0&&!at?Rt+.13:Rt),[at*Et,0,et*Et],[at?0:-.13,.07,at?-.13:0],void 0,Tt)}y[H].box(ct,gt+nt,ht,mt,S,A,ot,{top:!1,uv:H===3?.55:.7});let St=gt+nt+S;p.box(ct,St,ht,mt+.04,.05,A+.04,ot),S>q.h&&(q={h:S,x:ct,z:ht,w:mt,d:A,t:St+.05});let it=a();if(S>.7&&it<.5){let Mt=mt*.74,N=Math.min(S*.62,Mt*1.3),at=a()<.55,et=St-.1-N;if(at)X([ct-Mt/2,et,ht+A/2+.02],[Mt,0,0],[0,N,0]);else{let Et=A*.74;X([ct+mt/2+.02,et,ht+Et/2],[0,0,-Et],[0,N,0])}}let st=a();if(st<.34){let Mt=a()<.6,N=Math.min(1.25,(Mt?mt:A)*1.1),at=N*.5,et=St+.24;for(let Et of[-.36,.36])p.box(ct+(Mt?Et*N:0),St,ht+(Mt?0:Et*N),.035,.26,.035,E);Mt?(X([ct-N/2,et,ht+.03],[N,0,0],[0,at,0]),p.box(ct,et-.02,ht,N+.05,at+.04,.05,v(Y.navy))):(X([ct+.03,et,ht+N/2],[0,0,-N],[0,at,0]),p.box(ct,et-.02,ht,.05,at+.04,N+.05,v(Y.navy)))}else st<.8&&(p.box(ct+mt*a.in(-.2,.2),St+.05,ht+A*a.in(-.2,.1),.24,.13,.2,E),p.box(ct+mt*.22,St+.05,ht-A*.22,.16,.1,.16,b)),a()<.5&&W.push([ct-mt*.25,St+.05,ht-A*.2])}for(let ct=0;ct<e;ct++)for(let ht=0;ht<n;ht++){let mt=C(ct),A=L(ht),S=(ct-(e-1)/2)/e,H=(ht-(n-1)/2)/n,ot=Math.exp(-(S*S*9+(H+.12)*(H+.12)*9)),nt=Wn(ct*1.3,ht*1.3,i%991),gt=s[ct+","+ht],St=gt?gt==="park":nt<.2&&ot<.8;if(p.box(mt,0,A,c,.05,c,St?w:I),j.push([mt+c/2-.06,A+c/2-.06]),gt==="empty"||gt==="plaza"){if(gt==="plaza")for(let[Mt,N]of[[-.66,-.66],[.66,-.66]])G.push([mt+Mt,A+N,.7]);continue}if(St){for(let Mt=0;Mt<6;Mt++)(a()<.55?G:D).push([mt+a.in(-.6,.6),A+a.in(-.6,.6),a.in(.75,1.25)]);p.box(mt,.05,A,.5,.03,.5,v("#8fd0f0"));continue}let it=Mt=>Math.max(.35,(.35+ot*2.9*a.in(.55,1.1))*Mt)*(1-ht/n*.42),st=a();st<.38?pt(mt,A,1.24,1.2,it(1)):st<.7?(pt(mt-.33,A,.6,1.22,it(1.1)),pt(mt+.33,A,.6,1.22,it(.72))):(pt(mt-.32,A-.32,.6,.6,it(1.2)),pt(mt+.33,A-.32,.58,.6,it(.8)),pt(mt,A+.34,1.24,.54,it(.5))),a()<.6&&G.push([mt-c/2+.07,A+c/2-.07,a.in(.6,.85)])}y.forEach((ct,ht)=>ct.i.length&&l.add(ct.mesh(g[ht]))),l.add(p.mesh(new Ve({vertexColors:!0,roughness:.6,side:Ne,shadowSide:Ne})));let At=new Ve({color:"#12263c",roughness:.15,metalness:.3,emissive:"#ffd58a",emissiveIntensity:0});l.add(m.mesh(At));let z=x.map((ct,ht)=>{let mt=Qe(1.7,ht,ht%2?.42:null),A=new Ve({map:mt,emissiveMap:mt,emissive:"#fff",emissiveIntensity:0,roughness:.6});return ct.i.length&&l.add(ct.mesh(A)),A}),rt=new Me,J=new In,lt=new Yn,K=(ct,ht,mt,A)=>{if(!mt.length)return null;let S=new xs(ct,ht,mt.length);return mt.forEach((H,ot)=>{A(H,ot),S.setMatrixAt(ot,rt)}),S.castShadow=S.receiveShadow=!0,S.frustumCulled=!1,l.add(S),S},ft=(ct,ht,mt,A,S=0)=>rt.compose(new U(ct,ht,mt),J.setFromEuler(lt.set(0,S,0)),new U(A,A,A)),Jt=new dn(.018,.032,.62,6);Jt.translate(0,.31,0),K(Jt,bt("#9a7350",{roughness:.9}),G,(ct,ht)=>ft(ct[0],.05,ct[1],ct[2],ht));let Ct=new ls;for(let ct=0;ct<9;ct++){let ht=ct/9*6.283,mt=Math.cos(ht),A=Math.sin(ht),S=0,H=.62;for(let ot=0;ot<4;ot++){let nt=[.05,.1,.085,.045,0][ot],gt=S+.1,St=H+[.05,.005,-.05,-.1][ot];Ct.quad([mt*S-A*nt/2,H,A*S+mt*nt/2],[A*nt,0,-mt*nt],[mt*.1,St-H,A*.1]),S=gt,H=St}}let Bt=Ct.mesh(bt("#fff")).geometry;K(Bt,bt("#5c9a1e",{roughness:.7,side:Ne}),G,(ct,ht)=>ft(ct[0],.05,ct[1],ct[2],ht*1.7));let Gt=new Qr(.17,1);Gt.translate(0,.3,0),K(Gt,bt("#7fb52a",{roughness:.85,flatShading:!0}),D,(ct,ht)=>ft(ct[0],.05,ct[1],ct[2],ht));let V=new dn(.02,.025,.2,6);V.translate(0,.1,0),K(V,bt("#9a7350"),D,ct=>ft(ct[0],.05,ct[1],ct[2]));let Q=new dn(.07,.075,.16,14);Q.translate(0,.08,0),K(Q,bt("#1d2a38",{roughness:.4}),W,ct=>ft(ct[0],ct[1],ct[2],1));let ut=new dn(.01,.012,.5,6);ut.translate(0,.25,0),K(ut,bt("#5b6d80"),j,ct=>ft(ct[0],.05,ct[1],1));let vt=new Ue({color:"#dfe6ec"});K(new ze(.032,10,8).translate(0,.57,0),vt,j,ct=>ft(ct[0],.05,ct[1],1));let dt=new Ue({color:"#ffd98a",transparent:!0,opacity:0,depthWrite:!1,map:ve(64,64,ct=>{let ht=ct.createRadialGradient(32,32,0,32,32,32);ht.addColorStop(0,"rgba(255,255,255,.75)"),ht.addColorStop(1,"rgba(255,255,255,0)"),ct.fillStyle=ht,ct.fillRect(0,0,64,64)})}),Nt=K(new Se(1.1,1.1).rotateX(-Math.PI/2),dt,j,ct=>ft(ct[0],.062,ct[1],1));Nt.castShadow=Nt.receiveShadow=!1;let It=Ti(1.35,{depth:60,halo:"#fff0b8"}),Zt=te(1.3,q);It.position.set(q.x,q.t+.55,q.z+.05),l.add(It,Zt);function te(ct,ht){let mt=new $t;for(let A of[-.4,0,.4])mt.add(_t(.03,.7,.03,bt("#5b6d80"),ht.x+A*ct,ht.t+.3,ht.z,.005));return mt}let ce=[],B=["#ffffff",Y.yellow,Y.magenta,Y.blue,Y.green,"#f58220","#ffffff"],Te=bt("#15181c"),Dt=bt("#0c1a2c",{roughness:.1}),qt=new Ue({color:"#fff7d6"});for(let ct=0;ct<(t?10:18);ct++){let ht=ct%3===0,mt=new $t,A=ht?.42:.34,S=ht?.2:.1,H=bt(B[ct%7],{roughness:.3});if(ht){let st=new Ve({map:Qe(1.9,ct%6,.4),roughness:.4});mt.add(Ht(new qe(A*.72,S,.19),[H,H,H,H,st,st],-.05,.15,0),_t(A*.3,S*.72,.18,H,A*.34,.122,0,.025),_t(.05,.07,.165,Dt,A*.43,.155,0,.01))}else mt.add(_t(A,S,.17,H,0,.09,0,.035),_t(A*.52,.075,.15,Dt,-.02,.165,0,.03));for(let st of[-.3,.3]){let Mt=_t(.075,.075,.2,Te,st*A,.042,0,.03);Mt.castShadow=!1,mt.add(Mt)}for(let st of[-.055,.055])mt.add(Ht(new ze(.014,8,6),qt,A/2+(ht?.015:0),.1,st));let ot=ct%2===0,nt=[...Array((ot?n:e)+1).keys()].filter(st=>!(ot?o.x:o.z).includes(st)),gt=a.pick(nt),St=a()<.5?1:-1,it=ot?f:u;l.add(mt),ce.push({o:mt,alongX:ot,dir:St,L:it,at:a()*it,v:a.in(.35,.7),c:(ot?-u:-f)/2+h/2+gt*d})}let yt=new xt(f,u);return{group:l,size:yt,tallest:q,tick(ct,ht,mt){for(let A of ce){A.at=(A.at+A.v*ht)%A.L;let S=(A.at-A.L/2)*A.dir,H=A.dir*.14,ot=Kt((A.L/2-Math.abs(S))*5);A.o.position.set(A.alongX?S:A.c-H,.005,A.alongX?A.c+H:S),A.o.rotation.y=A.alongX?A.dir>0?0:Math.PI:A.dir>0?-Math.PI/2:Math.PI/2,A.o.scale.setScalar(Math.max(.001,ot))}g.forEach(A=>{A.emissiveIntensity=mt*1.7}),z.forEach(A=>{A.emissiveIntensity=mt*.62}),At.emissiveIntensity=mt*.8,dt.opacity=mt*.55,vt.color.set("#dfe6ec").lerp(new zt("#ffe9b0"),mt),It.userData.glow(.35+mt*.65)}}}var W_=[[0,-9,5,11,0,.3,0,9,0,36],[4.6,-5.6,1.75,6.6,-4.24,.95,2.12,2.6,0,36],[8,-4,.8,4.75,-4.2,.88,2.12,2,0,34],[11.4,-2.45,.4,2.12,-2.62,.2,1.2,1,0,36],[14.8,-.42,.24,1.98,-.66,.19,1.2,.9,0,36],[17.6,.02,.4,2.35,0,.5,.73,1.2,0,34],[20,0,.36,1.62,0,.5,.7,1,0,36],[22.4,.1,.27,1.08,-.4,.24,.34,.8,0,42],[24.8,.02,.25,.92,-.43,.23,.34,.7,0,42],[27.2,.08,.27,.12,-.62,.27,-.14,.8,0,42],[29.4,0,.25,-.02,-.64,.26,-.14,.8,0,42],[31.8,-.1,.27,.16,-.12,.2,-.52,.7,0,40],[34,-.02,.22,.04,-.1,.19,-.52,.7,0,40],[36.4,.2,.25,.04,.43,.18,-.46,.7,0,40],[38.6,.27,.2,-.04,.44,.16,-.46,.7,0,40],[41,.17,.28,-.12,.54,.21,-.17,.6,0,38],[43.4,.19,.26,.06,.54,.2,.06,.6,0,38],[45.8,.19,.26,.29,.54,.2,.29,.6,0,38],[48.4,.17,.26,.52,.54,.2,.52,.6,0,38],[50.6,.1,.3,.56,.5,.22,.5,.7,.05,38],[53.6,-.1,1,.95,0,.5,-1.3,1.6,.3,38],[56.4,.5,.82,-.1,0,.6,-2.12,1.4,.5,38],[59,-.35,.66,-.42,0,.62,-2.12,1.4,.68,38]],No=[["lona",3.6],["viniles",9.6],["letras",16],["display",21.4],["canvas",26],["muebleria",30.6],["gran-formato",35.2],["acrilicos",39.8],["offset",42.3],["copiado",44.7],["promocionales",47.2],["estructuras",54.6]],q_=61.5;function X_(){let i={n:{value:0},t:{value:0}},t=new oe(new ze(48,32,20),new Mn({side:We,depthWrite:!1,fog:!1,uniforms:i,vertexShader:"varying vec3 d; void main(){ d = normalize( position ); gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1. ); }",fragmentShader:`varying vec3 d; uniform float n, t;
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
        gl_FragColor = vec4( c, 1. ); }`}));return t.renderOrder=-5,t.userData.u=i,t}function Y_(i){let e=[15.5,19,24],n=new $t;return e.forEach((s,r)=>{let o=[],a=[];for(let c=0;c<=160;c++){let h=c/160*Math.PI*2,d=.55+.45*Math.max(0,-Math.sin(h)),f=(1+r*.9+Cs(Math.cos(h)*3+9,Math.sin(h)*3+r*7,i,5)*(3+r*1.5))*d;if(o.push(Math.cos(h)*(s-3),-.3,Math.sin(h)*(s-3),Math.cos(h)*s,f,Math.sin(h)*s),c<160){let u=c*2;a.push(u,u+1,u+2,u+1,u+3,u+2)}}let l=new Ge;l.setAttribute("position",new ie(o,3)),l.setIndex(a),l.computeVertexNormals(),n.add(new oe(l,new eo({color:["#7fae3a","#4f8f45","#3b7a6a"][r],side:Ne})))}),n}function $_(){let i=new $t,t=Kn("#f7f9fb"),e=Kn(Y.navy),n=1.46,s=.6;i.add(_t(n,.03,n,Ps(),0,.06,0,.006),_t(n,s,.04,t,0,.06+s/2,-n/2+.02,.008),_t(.04,s,n,t,-n/2+.02,.06+s/2,0,.008),_t(.04,s,n,t,n/2-.02,.06+s/2,0,.008)),i.add(_t(n+.06,.23,.07,e,0,.57,n/2,.012),_t(n+.02,.018,.1,bt(Y.yellow),0,.452,n/2+.01,.004));for(let c of[-.71,.71])i.add(_t(.05,.42,.05,e,c,.26,n/2,.008));let r=Ti(.34,{depth:70,halo:"#fff0b8"});r.position.set(0,.575,n/2+.037),i.add(r);let o=(c,h,d,f,u,g)=>{let y=as(c);return y.scale.setScalar(h),y.position.set(d,f,u),y.rotation.y=g,i.add(y),y},a=.077,l=[o("display",.1,-.43,a,.34,.55),o("canvas",.125,-.62,a,-.14,Math.PI/2),o("muebleria",.115,-.12,a,-.55,0),o("gran-formato",.1,.44,a,-.48,-.45)];return[["acrilicos",-.17],["offset",.06],["copiado",.29],["promocionales",.52]].forEach(([c,h])=>{i.add(_t(.21,.09,.205,t,.575,a+.045,h,.008),_t(.212,.008,.207,bt(Y.yellow),.575,a+.086,h,.003)),l.push(o(c,.046,.575,a+.092,h,-Math.PI/2+.18))}),{g:i,items:l,logo:r}}function Yf(i,{onCue:t,still:e,env:n}){let s=innerWidth<720,r=new Oi,o=new un(36,2,.02,110),a=Math.random()*1e9|0,c=Xf(a,s,{NX:9,NZ:7,reserve:{"4,3":"empty","4,2":"plaza","2,4":"plaza","3,4":"empty","4,4":"empty","2,5":"plaza","1,5":"park","3,5":"park"},slab:!1,skip:{x:[4],z:[4,5]}});r.add(c.group),r.environment=n,r.fog=new Or("#d5edf9",9,27);let h=Ht(new ai(40,48),new Ve({color:"#9cc64a",roughness:.95}),0,-.03,0);h.rotation.x=-Math.PI/2,h.castShadow=!1;let d=X_(),f=new Ss("#fff3df",2.1),u=new ro("#ffffff","#cfd6dd",.55),g=Y_(a%999),y=g.children.map(J=>J.material.color.clone()),p=new zt("#0e1f3a");f.castShadow=!0,f.shadow.mapSize.setScalar(s?1024:2048),r.add(h,d,g,f,f.target,u);let m=$_();r.add(m.g);let x=as("lona");x.scale.setScalar(.45),x.position.set(-4.24,.05,2.12),r.add(x);let M=as("estructuras");M.scale.setScalar(.33),M.position.set(0,.05,-2.12),r.add(M);let v=as("viniles");v.scale.setScalar(.115),r.add(v);let b=c.tallest,T=b.x>0?-1:1,_=[...W_,[62,b.x*.5+T*.8,b.t+1.5,b.z*.5+3.2,b.x,b.t-.1,b.z,4,.85,38],[66,b.x+T*2.4,b.t+2.3,b.z+5.2,b.x,b.t-.25,b.z,5.5,1,38],[70,b.x+T*.9,b.t+1.7,b.z+4.5,b.x,b.t-.05,b.z,5,1,34],[78,-9,5,11,0,.3,0,9,0,36]],E=_[_.length-1][0],I=new Array(9);function w(J){let lt=0;for(;lt<_.length-2&&J>=_[lt+1][0];)lt++;let K=_[lt],ft=_[lt+1],Jt=_[lt-1]||_[_.length-2],Ct=_[lt+2]||_[1],Bt=ft[0]-K[0],Gt=lt?K[0]-Jt[0]:Bt,V=_[lt+2]?Ct[0]-ft[0]:Bt,Q=Kt((J-K[0])/Bt),ut=Q*Q,vt=ut*Q;for(let dt=1;dt<10;dt++){let Nt=(ft[dt]-Jt[dt])/(Bt+Gt)*Bt*.8,It=(Ct[dt]-K[dt])/(Bt+V)*Bt*.8;I[dt-1]=(2*vt-3*ut+1)*K[dt]+(vt-2*ut+Q)*Nt+(-2*vt+3*ut)*ft[dt]+(vt-ut)*It}return I}let C=0,L=-2,F=!e,P=null,O=1,G=1,D=new U,j=new zt("#d5edf9"),W=new zt("#f0b08c"),q=new zt("#24365f"),X=new zt("#fff3df"),pt=new zt("#ff9d5c"),At=new zt("#7f9fe0"),z=new U(-.5,.75,.62).normalize(),rt={get playing(){return F},toggle(){return F=!F,F},at(J){C=J},seek(J){C=Math.max(0,No[J][1]+1.2),L=-2}};return e&&(C=6.5),{group:new $t,size:null,api:rt,film:!0,layout(J,lt){O=J,G=lt,o.aspect=J/lt},update(J){F&&J.vis>.18&&(C=(C+J.dt)%E);let lt=-1;C<q_&&No.forEach(([,dt],Nt)=>{C>=dt&&(lt=Nt)}),lt!==L&&(L=lt,t(lt));let K=w(C),ft=Kt(Math.max(K[7],J.night)),Jt=Kt((1.5-o.aspect)*.9);o.position.set(K[0],K[1],K[2]),D.set(K[3],K[4],K[5]),o.position.sub(D).multiplyScalar(1+Jt*.28).add(D),o.position.y=Math.max(.12,o.position.y),o.position.x+=J.mx*.03*K[6],o.position.y+=J.my*.02*K[6],o.fov=K[8]+Jt*16,o.lookAt(D),o.aspect>1.3?o.setViewOffset(O,G,-O*.1,-G*.01,O,G):o.setViewOffset(O,G,0,G*.1,O,G);let Ct=-6.4+(C-6)*.655;v.visible=C>5.5&&C<21;let Bt=C>14&&C<60;for(let dt of m.items)dt.visible=Bt;x.visible=C<22||C>58,M.visible=C<6||C>48;let Gt=Math.max(.5,K[6])*1.15,V=f.shadow.mapSize.x/2/Gt,Q=f.shadow.camera;f.target.position.copy(D),f.position.copy(D).addScaledVector(z,12),Q.left=Q.bottom=-Gt,Q.right=Q.top=Gt,Q.near=1,Q.far=26,Q.updateProjectionMatrix(),f.shadow.radius=25*.05*V,f.shadow.normalBias=Gt*.004,f.shadow.bias=-4e-4;let ut=(dt,Nt,It,Zt)=>ft<.5?dt.copy(Nt).lerp(It,ft*2):dt.copy(It).lerp(Zt,ft*2-1);ut(f.color,X,pt,At),ut(r.fog.color,j,W,q),f.intensity=1.85-1.45*ft,u.intensity=.45-.3*ft,h.material.color.set("#9cc64a").lerp(p,ft*.8),r.environmentIntensity=.62-.4*ft,g.children.forEach((dt,Nt)=>dt.material.color.copy(y[Nt]).lerp(p,ft*.8)),d.userData.u.n.value=ft,d.userData.u.t.value=J.t;let vt=D.distanceTo(o.position);r.fog.near=7+vt,r.fog.far=24+vt,c.tick(J.t,e||!F?0:J.dt,Kt((ft-.25)*1.5)),m.logo.userData.glow(.55+ft*.45);for(let dt of[...m.items,x,M])dt.userData.tick?.(J.t,ft)},render(J,lt,K,ft){let Jt=ft-lt.bottom,Ct=J.autoClear;J.autoClear=!1,J.setScissorTest(!0),J.setScissor(lt.left,Jt,lt.width,lt.height),J.setViewport(lt.left,Jt,lt.width,lt.height),J.clearDepth(),J.render(r,o),J.setScissorTest(!1),J.setViewport(0,0,K,ft),J.autoClear=Ct}}}function $f({services:i,svcUrl:t,esc:e,$:n}){let s=new URLSearchParams(location.search).get("id"),r=Math.max(0,i.findIndex(d=>d.id===s)),o=i[r],a=i.length,l=i[(r+a-1)%a],c=i[(r+1)%a],h=[1,2,3].map(d=>i[(r+d)%a]);document.title=`${o.title} en Honduras | Just Print`,document.body.dataset.service=o.id,n("#contenido").innerHTML=`
  <section class="one" style="--c:${o.color}"><div class="wrap one__in">
    <div class="up">
      <nav class="crumbs" aria-label="Ruta de navegaci\xF3n"><a href="index.html">Inicio</a> / <a href="index.html#servicios">Servicios</a> / <span aria-current="page">${e(o.title)}</span></nav>
      <p class="kicker">${e(o.tag)}</p><h1>${e(o.title)}</h1><p>${e(o.sub)}</p>
      <div class="row"><a class="btn" href="index.html#contacto">Pedir cotizaci\xF3n</a><a class="btn btn--line" href="index.html#catalogo">Ver cat\xE1logo</a></div>
    </div>
    <div class="one__stage stage stage--drag" data-scene="single" role="img" aria-label="${e(o.title)} en 3D"></div>
  </div></section>
  <section class="det" style="--c:#ffffff"><div class="wrap det__in up">
    <img src="../assets/img/m-${o.img}.webp" alt="Ejemplos de ${e(o.title.toLowerCase())}" width="800" height="1245">
    <div><p class="kicker">Sobre este servicio</p><h2>${e(o.title)}</h2>${o.text.map(d=>`<p>${e(d)}</p>`).join("")}
      <h3>Incluye</h3><ul>${o.list.map(d=>`<li>${e(d)}</li>`).join("")}</ul><a class="btn" href="index.html#contacto">Pedir cotizaci\xF3n</a></div>
  </div></section>
  <section class="oth" style="--c:#cfeafa"><div class="wrap up"><h2>Otros servicios</h2>
    <div class="oth__g">${h.map(d=>`<a href="${t(d.id)}"><img src="../assets/img/c-${d.img}.webp" alt="" width="800" height="407" loading="lazy"><strong>${e(d.title)}</strong><span>${e(d.sub)}</span></a>`).join("")}</div>
    <div class="pager"><a href="${t(l.id)}"><small>Anterior</small>${e(l.title)}</a><a href="${t(c.id)}"><small>Siguiente</small>${e(c.title)}</a></div></div></section>
  <section class="ask" style="--c:#ffe100"><div class="wrap up"><h2>\xBFListo para empezar tu proyecto?</h2><p>Cu\xE9ntanos qu\xE9 necesitas y te enviamos una cotizaci\xF3n.</p><a class="btn" href="index.html#contacto">Pedir cotizaci\xF3n</a></div></section>`}var ne=(i,t=document)=>t.querySelector(i),jn=(i,t=document)=>[...t.querySelectorAll(i)],tn=i=>String(i).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Dn=SERVICES,bn=CONFIG,xi=document.documentElement,gi=be,ep=document.body.dataset.page==="home",Ns=i=>`servicio.html?id=${i}`,Zl=i=>{let t=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4;return .2126*t(i[0])+.7152*t(i[1])+.0722*t(i[2])},Zf=i=>[1,3,5].map(t=>parseInt(i.slice(t,t+2),16)/255),Bh=(i,t)=>(Math.max(i,t)+.05)/(Math.min(i,t)+.05);function Z_(i){let t=Zl(Zf(Y.navy)),e=Zf(i),n=Bh(1,Zl(e))>=Bh(Zl(e),t);for(let s=0;s<30&&Bh(n?1:t,Zl(e))<4.6;s++)e=e.map(r=>n?r*.97:r+(1-r)*.05);return{bg:"#"+e.map(s=>Math.round(s*255).toString(16).padStart(2,"0")).join(""),ink:n?"#ffffff":Y.navy}}function kh(i,t){let e=Z_(t);i.id==="servicios"&&xi.style.setProperty("--svc",e.bg),i.style.setProperty("--c",e.bg),i.style.setProperty("--day-ink",e.ink),i.style.setProperty("--day-inv",e.ink==="#ffffff"?Y.navy:"#ffffff");let n=i.nextElementSibling||i.parentElement.tagName==="MAIN"&&ne("footer.foot");n&&n.matches?.("section,footer")&&n.style.setProperty("--prev",e.bg)}ep||$f({services:Dn,svcUrl:Ns,esc:tn,$:ne});jn("section,footer.foot").forEach(i=>{let t=i.style.getPropertyValue("--c");t&&kh(i,t.trim())});var vr=gi?null:new uf({lerp:.12,anchors:!0,prevent:i=>!!i.closest?.("dialog")}),J_=(i,t={})=>vr?vr.scrollTo(i,t):i.scrollIntoView({block:"center"}),Pn=.01,Gh=32,Kl=[],ti={},Nn={x:0,y:0,tx:0,ty:0},np=new zt("#fffaf2"),K_=new zt("#c4dcff"),Cn,Vi,Ai,Un,Ls,Is=xi.dataset.theme==="dark"?1:0,ei=0,Xe=0,Do=1.75;function Q_(){try{Cn=new Ul({canvas:ne("#gl"),alpha:!0,antialias:!0,powerPreference:"high-performance"})}catch{return xi.classList.add("no-gl"),!1}yf(innerWidth<720?10:18),Ef(Math.min(8,Cn.capabilities.getMaxAnisotropy())),Cn.setClearColor(0,0),Cn.toneMapping=$n,Cn.shadowMap.enabled=!0,Cn.shadowMap.type=Uc,Vi=new Oi,Ai=new un(Gh,1,1,120);let i=new pr(Cn);return Vi.environment=i.fromScene(vf(),.03).texture,i.dispose(),Un=new Ss(np,2.2),Un.position.set(-5,8,13),Un.castShadow=!0,Un.shadow.bias=-.0011,Un.shadow.normalBias=.035,Ls=new oe(new Se(90,60),new to({color:"#03152b",opacity:.3,depthWrite:!1})),Ls.material.defines=innerWidth<720?{JP_S:20,JP_B:12}:{JP_S:40,JP_B:18},Ls.position.z=-1.5,Ls.receiveShadow=!0,Ls.renderOrder=-10,Vi.add(Un,Un.target,Ls),!0}function Jf(){let i=xi.clientWidth,t=innerHeight;if(i===ei&&Xe&&Math.abs(t-Xe)<130&&matchMedia("(pointer: coarse)").matches)return;ei=i,Xe=t,Cn.setPixelRatio(Math.min(devicePixelRatio,Do)),Cn.setSize(ei,Xe),Ai.aspect=ei/Xe,Ai.position.z=Xe*Pn/2/Math.tan(Gh*Math.PI/360),Ai.far=Ai.position.z+40,Ai.updateProjectionMatrix();let e=ei*Pn/2+2,n=Xe*Pn/2+3,s=Un.shadow.camera;Object.assign(s,{left:-e,right:e,top:n,bottom:-n,near:1,far:34}),s.updateProjectionMatrix();let r=(ei<720?1280:2048)/2/Math.max(e,n);Un.shadow.mapSize.set(Math.round(e*2*r),Math.round(n*2*r)),Un.shadow.radius=33*.15*r,Un.shadow.map?.dispose(),Un.shadow.map=null}function cn(i,t,e={}){let n={el:i,def:null,w:0,h:0,group:new $t};return n.build=()=>{n.def||(n.def=t(i,e),n.group.add(n.def.group),n.group.visible=!1,Vi.add(n.group))},Kl.push(n),n}var Gi=null,Uo=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});Uo.canvas.width=Uo.canvas.height=1;var j_=i=>(Uo.fillStyle=i,Uo.fillRect(0,0,1,1),[...Uo.getImageData(0,0,1,1).data].slice(0,3).map(t=>t/255));function tv(i,t,e){let n=i.getBoundingClientRect();if(Gi?.end(),!Cn||gi||!Xe||n.bottom<0||n.top>Xe){kh(i,e);return}let s=getComputedStyle(i).backgroundColor;kh(i,e);let r=getComputedStyle(i).backgroundColor;if(s===r)return;i.style.backgroundColor=s;let o=new oe(new Se(1,1),new Mn({depthWrite:!1,depthTest:!1,uniforms:{uP:{value:new Ie},uT:{value:0},uC:{value:new U(...j_(r))},uS:{value:new xt},uO:{value:new xt},uR:{value:1},uZ:{value:Math.random()*50}},vertexShader:"uniform vec2 uS; uniform vec4 uP; varying vec2 p; void main(){ p = position.xy * uS; gl_Position = vec4( uP.xy + position.xy * uP.zw, 0., 1. ); }",fragmentShader:`uniform float uT, uR, uZ; uniform vec3 uC; uniform vec2 uO; varying vec2 p;
      float h( vec2 v ){ return fract( sin( dot( v, vec2( 127.1, 311.7 ) ) ) * 43758.5453 ); }
      float n( vec2 v ){ vec2 i = floor( v ), f = fract( v ); f = f * f * ( 3. - 2. * f ); return mix( mix( h( i ), h( i + vec2( 1, 0 ) ), f.x ), mix( h( i + vec2( 0, 1 ) ), h( i + 1. ), f.x ), f.y ); }
      void main(){ vec2 d = p - uO; float r = length( d ), e = uT * uR * 1.25; float w = ( n( d * .75 + uZ ) - .5 ) * 2.6 + ( n( d * 2.1 + uZ ) - .5 ) * 1.1; float k = e + w * min( 1., e * .5 ) - r;
        vec2 c = fract( d * 5.5 ) - .5; float drop = smoothstep( .0, .06, clamp( k + 1.5, 0., 1.5 ) * .5 - length( c ) );
        float a = max( smoothstep( 0., .02, k ), drop ); if ( a < .5 ) discard; gl_FragColor = vec4( uC, 1. ); }`}));o.renderOrder=-20,o.frustumCulled=!1,Vi.add(o),Gi={m:o,el:i,stage:t,t:0,end(){i.style.backgroundColor="",Vi.remove(o),o.geometry.dispose(),o.material.dispose(),Gi=null}}}function ev(i){if(!Gi)return;let{m:t,el:e,stage:n}=Gi,s=t.material.uniforms,r=e.getBoundingClientRect(),o=n.getBoundingClientRect(),a=r.left+r.width/2,l=r.top+r.height/2;if(Gi.t+=i/.75,Gi.t>=1){Gi.end();return}s.uP.value.set(a/ei*2-1,1-l/Xe*2,r.width/ei*2,r.height/Xe*2),s.uS.value.set(r.width*Pn,r.height*Pn),s.uO.value.set(0,-(o.top+o.height*.55-l)*Pn),s.uR.value=Math.hypot(ei/2,Xe)*Pn,s.uT.value=1-Math.pow(1-Gi.t,2.2)}var Kf=0,zh=0,Qf=0;function nv(i){let t=i/1e3,e=Math.min(.05,Math.max(.001,t-Kf));Kf=t,vr?.raf(i),Is=Pe(Is,xi.dataset.theme==="dark"?1:0,5,e),Nn.x=Pe(Nn.x,Nn.tx,4,e),Nn.y=Pe(Nn.y,Nn.ty,4,e),Un.intensity=1.9-.75*Is,Vi.environmentIntensity=.58-.33*Is,Un.color.copy(np).lerp(K_,Is),Ls.material.opacity=.3+.25*Is,Ai.position.x=Nn.x*.5,Ai.position.y=Nn.y*.3,Ai.lookAt(0,0,0);let n=Nn.tx*ei*Pn/2,s=Nn.ty*Xe*Pn/2;ev(e);let r=null;for(let o of Kl){let a=o.el.getBoundingClientRect();if(!(a.width>0&&a.bottom>-Xe*.14&&a.top<Xe*1.14)){o.def&&(o.group.visible=!1);continue}o.build(),o.group.visible=!0;let c=a.width*Pn,h=a.height*Pn,d=a.top+a.height/2;(Math.abs(c-o.w)>.02||Math.abs(h-o.h)>.02)&&(o.w=c,o.h=h,o.def.layout?.(c,h)),o.def.size&&o.group.scale.setScalar(Math.min(c/o.def.size[0],h/o.def.size[1])),o.group.position.set((a.left+a.width/2-ei/2)*Pn,-(d-Xe/2)*Pn,0),o.def.update({t,dt:e,night:Is,wx:n-o.group.position.x,wy:s-o.group.position.y,mx:Nn.x,my:Nn.y,vis:Kt(1-Math.abs(d-Xe/2)/(Xe*.5+a.height*.3)),p:Kt((Xe-a.top)/(Xe+a.height))}),o.def.film&&a.bottom>0&&a.top<Xe&&(r=[o.def,a])}Cn.render(Vi,Ai),r&&r[0].render(Cn,r[1],ei,Xe),t>6&&e<.05&&(zh+=e,++Qf===90&&(zh/90>.024&&Do>1&&(Do=Math.max(1,Do-.35),Cn.setPixelRatio(Math.min(devicePixelRatio,Do))),zh=Qf=0))}function iv(){jn("[data-year]").forEach(o=>{o.textContent=new Date().getFullYear()}),ne("[data-foot-services]").innerHTML=Dn.map(o=>`<a href="${Ns(o.id)}">${tn(o.title)}</a>`).join("");let i={facebook:"Facebook",instagram:"Instagram"};ne("[data-social]").innerHTML=Object.entries(SOCIAL).filter(([,o])=>o).map(([o,a])=>`<a class="link" href="${tn(a)}" target="_blank" rel="noopener">${i[o]||tn(o)}</a>`).join("");let t=ne("#burger"),e=ne("#navLinks"),n=o=>{e.classList.toggle("is-open",o),t.setAttribute("aria-expanded",o),t.setAttribute("aria-label",o?"Cerrar men\xFA":"Abrir men\xFA")};t.addEventListener("click",()=>n(!e.classList.contains("is-open"))),e.addEventListener("click",()=>n(!1)),addEventListener("keydown",o=>{o.key==="Escape"&&e.classList.contains("is-open")&&(n(!1),t.focus())});let s=ne("#lamp"),r=()=>s.setAttribute("aria-label",xi.dataset.theme==="dark"?"Cambiar a modo claro":"Cambiar a modo oscuro");s.addEventListener("click",()=>{xi.dataset.theme=xi.dataset.theme==="dark"?"light":"dark",r();try{localStorage.setItem("jp3d-theme",xi.dataset.theme)}catch{}}),r()}var jf,tp=i=>{let t=ne("#toast");t.textContent=i,t.classList.add("is-on"),clearTimeout(jf),jf=setTimeout(()=>t.classList.remove("is-on"),2200)},Jl=(i,t)=>jn(`[data-${i}]`).forEach(e=>e.addEventListener("click",()=>t(+e.dataset[i]))),sv={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1],Enter:[0,0]},Hh=(i,t)=>i.addEventListener("keydown",e=>{let n=sv[e.key];n&&e.target===i&&t(n[0],n[1],e.key)!==!1&&e.preventDefault()}),je=i=>ti[i]?.def?.api;function rv(){let i=w=>ne(`[data-scene="${w}"]`),t=innerWidth<720,e=w=>Dn.findIndex(C=>C.id===w);ne("#reprint").addEventListener("click",()=>ti.hero?.def?.api.reprint());let n=ne("#say"),s=n.textContent.trim();n.innerHTML=`<span class="sr">${tn(s)}</span>`+s.split(/\s+/).map(w=>`<i aria-hidden="true">${tn(w)}</i>`).join(" ");let r=jn("i",n),o=()=>{let w=n.getBoundingClientRect(),C=gi?1e3:Kt((innerHeight*.86-w.top)/(w.height+innerHeight*.2))*r.length*1.1;r.forEach((L,F)=>L.classList.toggle("on",F<C))};addEventListener("scroll",o,{passive:!0}),o(),ti.hero=cn(i("hero"),Rf,{lines:t?["Expertos","en lo que","hacemos."]:["Expertos en","lo que hacemos."],zoom:w=>{let C=innerHeight*Pn/2/Math.tan(Gh*Math.PI/360);return C/(C-w)},onLayout(w){let C=ne("#inicio").style;C.setProperty("--x",w.left*100+"px"),C.setProperty("--y",w.top*100+"px"),C.setProperty("--w",w.width*100+"px");let L=ne("#heroCopy").offsetHeight;return C.setProperty("--need",Math.round(w.top*100+L+250)+"px"),L*Pn},onFeed(w,C,L){let F=ne("#heroCopy").style;F.transform=w?`translateY(${-w}px)`:"",F.clipPath=w?`inset(${C}px -40px -40px -40px)`:"",ne("#inicio").classList.add("is-live"),ne("#inicio").classList.toggle("is-printed",L)}}),cn(i("ribbon"),Cf,{words:["Gran formato","Lonas","Viniles","Canvas","Offset","Letras encajueladas","Estructuras met\xE1licas","Muebler\xEDa","Acr\xEDlicos","Centro de copiado","Display publicitario","Promocionales"]});let a=ne("#servicios"),l=ne("#svcList");l.innerHTML=Dn.map(w=>`<li><a href="${Ns(w.id)}" data-id="${w.id}"><strong>${tn(w.title)}</strong><span>${tn(w.sub)}</span></a></li>`).join("");let c=w=>{let C=Dn[w];tv(a,i("ring"),C.color),ne("#svcName").textContent=C.title,ne("#svcSub").textContent=C.sub,jn("a",l).forEach((L,F)=>F===w?L.setAttribute("aria-current","true"):L.removeAttribute("aria-current"))};c(0),ti.ring=cn(i("ring"),If,{services:Dn,onChange:c,onOpen:w=>d(w)}),Jl("ring",w=>je("ring")?.step(w)),Hh(i("ring"),(w,C,L)=>{if(L==="Enter")d(je("ring")?.index??0);else if(w)je("ring")?.step(w);else return!1}),ne("#svcOpen").addEventListener("click",()=>d(Math.max(0,je("ring")?.index??0))),l.addEventListener("click",w=>{let C=w.target.closest("a");!C||w.ctrlKey||w.metaKey||w.shiftKey||(w.preventDefault(),d(e(C.dataset.id)))}),l.addEventListener("focusin",w=>{let C=w.target.closest("a");C&&je("ring")?.go(e(C.dataset.id))});let h=ne("#sheet");function d(w){let C=Dn[w],L=i("ring"),F=L.getBoundingClientRect();je("ring")?.go(w),h.style.setProperty("--tag",C.color),ne("#sheetBody").innerHTML=`<p class="kicker">${tn(C.tag)}</p><h2 id="sheetTitle">${tn(C.title)}</h2>${C.text.map(P=>`<p>${tn(P)}</p>`).join("")}
      <ul>${C.list.map(P=>`<li>${tn(P)}</li>`).join("")}</ul>
      <div class="row"><a class="btn" href="#contacto" data-close>Pedir cotizaci\xF3n</a><a class="btn btn--line" href="${Ns(C.id)}">Ver p\xE1gina completa</a></div>
      <img src="../assets/img/m-${C.img}.webp" alt="${tn(C.title)}" width="800" height="1245" loading="lazy">`,J_(L,{offset:innerWidth<820?0:-(innerHeight-64-F.height)/2,duration:.7}),je("ring")&&(je("ring").detail=1),h.showModal(),ne("#sheetBody").scrollTop=0}h.addEventListener("close",()=>{je("ring")&&(je("ring").detail=0)}),h.addEventListener("click",w=>{let C=h.getBoundingClientRect();(w.target.closest("[data-close]")||w.target===h&&(w.clientX<C.left||w.clientY<C.top))&&h.close()});let f=jn("#steps li"),u=0;ti.process=cn(i("process"),Vf,{still:gi});let g=w=>{u=(w+3)%3,je("process")&&(je("process").step=u),f.forEach((C,L)=>{C.classList.toggle("is-on",L===u),ne("button",C).setAttribute("aria-expanded",L===u)})},y=!gi,p=w=>{y=!1,w()};f.forEach((w,C)=>ne("button",w).addEventListener("click",()=>p(()=>g(C)))),Jl("step",w=>p(()=>g(u+w))),y&&new IntersectionObserver((w,C)=>{w[0].isIntersecting&&(C.disconnect(),setTimeout(()=>y&&g(1),6200),setTimeout(()=>y&&g(2),12200))},{threshold:.6}).observe(i("process")),cn(i("honduras"),Lf),cn(i("twelve"),Nf,{colors:Dn.map(w=>w.color)}),ne("[data-count]").textContent=Dn.length;let m=ne("#sizeW"),x=ne("#sizeH"),M="";ti.measure=cn(i("measure"),Wf,{still:gi,onSize(w,C,L,F,P,O){let G=[w,C,L,F,P].map(D=>D.toFixed(2)).join();G!==M&&(M=G,m.textContent=w.toFixed(2)+" m",x.textContent=C.toFixed(2)+" m",m.style.transform=`translate(-50%,-50%) translate(${L*100}px,${-F*100-18}px)`,x.style.transform=`translate(-50%,-50%) translate(${P*100-18}px,${-O*100}px) rotate(-90deg)`)}}),Hh(i("measure"),(w,C,L)=>{if(L==="Enter")return!1;je("measure")?.nudge(w*.1,C*.1)}),ti.gallery=cn(i("gallery"),Df,{items:GALLERY,onChange(w){let C=GALLERY[w],L=Dn.find(F=>F.id===C.service);ne("#workTitle").textContent=C.title,ne("#workTag").textContent=L?L.title:"",ne("#workLink").href=Ns(C.service)}}),Jl("work",w=>je("gallery")?.step(w)),Hh(i("gallery"),w=>{if(!w)return!1;je("gallery")?.step(w)}),cn(i("frames"),Uf,{images:["lona","letras","canvas","acrilicos","muebleria"].map(w=>`c-${w}.webp`)}),ti.book=cn(i("book"),Ff),Jl("book",w=>je("book")?.step(w)),ne("#catIdx").innerHTML=[["gran-formato",1],["letras",2],["viniles",2],["muebleria",3],["acrilicos",3],["promocionales",4]].map(([w,C])=>`<li><a class="link" href="${Ns(w)}" data-p="${C}">${tn(Dn[e(w)].title)}</a></li>`).join("");for(let w of["pointerover","focusin"])ne("#catIdx").addEventListener(w,C=>{let L=C.target.closest("a");L&&je("book")?.go(+L.dataset.p)});ne("#catMail").href=`mailto:${bn.email}?subject=${encodeURIComponent("Solicitud del cat\xE1logo 2026")}&body=${encodeURIComponent(`Hola, me gustar\xEDa recibir el cat\xE1logo 2026 de Just Print.

Nombre:
Empresa:
Tel\xE9fono:`)}`,ne("#faqList").innerHTML=FAQS.map(w=>`<details name="faq"><summary>${tn(w.q)}</summary><p>${tn(w.a)}</p></details>`).join(""),ne("[data-tel]").textContent=bn.phoneLabel,ne("[data-mail]").textContent=bn.email,jn("[data-tel],[data-tel-btn]").forEach(w=>{w.href=`tel:+${bn.phone}`}),jn("[data-mail],[data-mail-btn]").forEach(w=>{w.href=`mailto:${bn.email}`}),ne("[data-address]").textContent=bn.address,ne("[data-hours]").innerHTML=bn.hours.map(tn).join("<br>"),ne("[data-maps]").href=bn.mapsLink||`https://www.google.com/maps/search/?api=1&query=${bn.mapsLat},${bn.mapsLng}`,ne("[data-map]").src=`https://maps.google.com/maps?q=${bn.mapsLat},${bn.mapsLng}&z=16&output=embed&hl=es`,jn("[data-copy]").forEach(w=>w.addEventListener("click",async()=>{let C=w.dataset.copy==="tel"?bn.phoneLabel:bn.email;try{await navigator.clipboard.writeText(C),tp(`Copiado: ${C}`)}catch{tp("No se pudo copiar")}}));let v=ne("#filmCap"),b=ne("#filmTicks"),T=ne("#filmPause");b.innerHTML=No.map(([w],C)=>`<button type="button" data-i="${C}" aria-label="${tn(Dn[e(w)].title)}"></button>`).join(""),ti.film=cn(i("film"),Yf,{still:gi,get env(){return Vi.environment},onCue(w){if(v.classList.toggle("is-on",w>=0),jn("button",b).forEach((L,F)=>L.classList.toggle("is-on",F===w)),w<0)return;let C=Dn[e(No[w][0])];v.href=Ns(C.id),v.innerHTML=`<strong>${tn(C.title)}</strong><span>${tn(C.sub)}</span>`,v.style.setProperty("--tag",C.color),v.getAnimations().forEach(L=>L.cancel()),gi||v.animate([{transform:"translateY(16px)",opacity:0},{transform:"none",opacity:1}],{duration:320,easing:"cubic-bezier(.22,1,.36,1)"})}}),b.addEventListener("click",w=>{let C=w.target.closest("button");C&&je("film")?.seek(+C.dataset.i)});let _=w=>{T.classList.toggle("is-paused",w),T.setAttribute("aria-label",w?"Reproducir":"Pausar")};_(gi),T.addEventListener("click",()=>{je("film")&&_(!je("film").toggle())}),cn(i("loupe"),Bf),cn(i("watch"),zf),cn(i("swatches"),Hf),cn(i("ink"),qf,{still:gi}),cn(i("card"),kf,{phone:bn.phoneLabel,email:bn.email});let E=jn("#navLinks a"),I=new IntersectionObserver(w=>w.forEach(C=>{C.isIntersecting&&E.forEach(L=>L.hash==="#"+C.target.id?L.setAttribute("aria-current","true"):L.removeAttribute("aria-current"))}),{rootMargin:"-45% 0px -50% 0px"});jn("main section[id]").forEach(w=>I.observe(w))}(function(){let n="";for(let s=0;s<12;s++){let r=s*26/2,o=26*.74*Math.pow(1-s/12,.8);for(let a of s%2?[26/2]:[0,26])n+=`<circle cx='${a}' cy='${r}' r='${o.toFixed(2)}'/>`}xi.style.setProperty("--dots",`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='26' height='156'>${n}</svg>`)}")`),xi.style.setProperty("--dots-h","156px")})();iv();ep?rv():cn(ne('[data-scene="single"]'),Gf,{id:document.body.dataset.service});cn(ne('[data-scene="sign"]'),Of);if(Q_()){Jf(),addEventListener("resize",Jf),addEventListener("pointermove",t=>{t.pointerType==="mouse"&&(Nn.tx=t.clientX/innerWidth*2-1,Nn.ty=1-t.clientY/innerHeight*2)});let i=()=>{Cn.setAnimationLoop(nv);let t=window.requestIdleCallback||(o=>setTimeout(o,60)),e=0,n=0,s=()=>{ti.ring&&n<Dn.length&&(ti.ring.def.warm(n++),t(s))},r=()=>{let o=Kl[e++];o?(o.build(),t(r)):s()};setTimeout(()=>t(r),gi?100:3200)};Promise.race([Promise.all([document.fonts.load('900 100px "JP Wide"',"Expertos"),document.fonts.load('700 40px "JP Display"',"a")]),new Promise(t=>setTimeout(t,2500))]).then(i,i)}else vr&&requestAnimationFrame(function i(t){vr.raf(t),requestAnimationFrame(i)});window.__jp={apis:ti,stages:Kl,lenis:vr,get renderer(){return Cn}};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
