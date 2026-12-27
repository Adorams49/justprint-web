var Cu=0,Ac=1,Iu=2;var Rc=0,Qr=1,Pu=2,js=3,On=0,ke=1,Ge=2,fs=0,tr=1,Cc=2,Ic=3,Pc=4,Lu=5;var ps=100,Nu=101,Du=102,Uu=103,Fu=104,Ou=200,Bu=201,zu=202,Hu=203,Lc=204,Nc=205,ku=206,Gu=207,Vu=208,Wu=209,qu=210,Xu=211,Yu=212,Zu=213,$u=214,Qo=0,jo=1,ta=2,zs=3,ea=4,na=5,ia=6,sa=7,Dc=0,Ju=1,Ku=2,qn=0,Uc=1,Fc=2,Oc=3,Bc=4,zc=5,Hc=6,kc=7;var Gc=300,ms=301,er=302,Ua=303,Fa=304,Nn=1e3,ci=1001,ra=1002,en=1003,Qu=1004;var jr=1005;var Mn=1006,Oa=1007;var Pi=1008;var Tn=1009,Vc=1010,Wc=1011,nr=1012,Ba=1013,ni=1014,Xn=1015,ii=1016,za=1017,Ha=1018,gs=1020,qc=35902,Xc=35899,Yc=1021,Zc=1022,si=1023,Ti=1026,Li=1027,ka=1028,Ga=1029,$i=1030,Va=1031;var Wa=1033,to=33776,eo=33777,no=33778,io=33779,qa=35840,Xa=35841,Ya=35842,Za=35843,$a=36196,Ja=37492,Ka=37496,Qa=37488,ja=37489,so=37490,tl=37491,el=37808,nl=37809,il=37810,sl=37811,rl=37812,ol=37813,al=37814,ll=37815,cl=37816,hl=37817,ul=37818,dl=37819,fl=37820,pl=37821,ml=36492,gl=36494,xl=36495,_l=36283,yl=36284,ro=36285,vl=36286;var wr=2300,oa=2301,Jo=2302,gc=2303,xc=2400,_c=2401,yc=2402;var ju=3200;var Ml=0,td=1,Ni="",qe="srgb",Tr="srgb-linear",Ar="linear",be="srgb";var Ko=7680;var ed=519,nd=512,id=513,sd=514,$c=515,rd=516,od=517,Jc=518,Kc=519,ad=35044,ir=35048;var Qc="300 es",kn=2e3,Hs=2001;function ip(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function sp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ks(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ld(){let i=ks("canvas");return i.style.display="block",i}var $h={},Gs=null;function jc(...i){let t="THREE."+i.shift();Gs?Gs("log",t,...i):console.log(t,...i)}function cd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Zt(...i){i=cd(i);let t="THREE."+i.shift();if(Gs)Gs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Jt(...i){i=cd(i);let t="THREE."+i.shift();if(Gs)Gs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function as(...i){let t=i.join(" ");t in $h||($h[t]=!0,Zt(...i))}function hd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var ud={[Qo]:Qo,[ta]:ia,[ea]:ea,[zs]:na,[jo]:jo,[ia]:ta,[sa]:sa,[na]:zs},ui=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Jh=1234567,Mr=Math.PI/180,Vs=180/Math.PI;function xs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]+"-"+un[t&255]+un[t>>8&255]+"-"+un[t>>16&15|64]+un[t>>24&255]+"-"+un[e&63|128]+un[e>>8&255]+"-"+un[e>>16&255]+un[e>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function ae(i,t,e){return Math.max(t,Math.min(e,i))}function th(i,t){return(i%t+t)%t}function rp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function op(i,t,e){return i!==t?(e-i)/(t-i):0}function Sr(i,t,e){return(1-e)*i+e*t}function ap(i,t,e,n){return Sr(i,t,1-Math.exp(-e*n))}function lp(i,t=1){return t-Math.abs(th(i,t*2)-t)}function cp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function hp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function up(i,t){return i+Math.floor(Math.random()*(t-i+1))}function dp(i,t){return i+Math.random()*(t-i)}function fp(i){return i*(.5-Math.random())}function pp(i){i!==void 0&&(Jh=i);let t=Jh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function mp(i){return i*Mr}function gp(i){return i*Vs}function xp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function _p(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function eh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function yp(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),_=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*_,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*_,a*c);break;case"ZYZ":i.set(l*_,l*d,a*h,a*c);break;default:Zt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function nh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function dd(i,t){if(t.constructor===Float32Array)return i;let e=nh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function fd(i,t){if(t.constructor===Float32Array)return i;let e=nh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Sl={DEG2RAD:Mr,RAD2DEG:Vs,generateUUID:xs,clamp:ae,euclideanModulo:th,mapLinear:rp,inverseLerp:op,lerp:Sr,damp:ap,pingpong:lp,smoothstep:cp,smootherstep:hp,randInt:up,randFloat:dp,randFloatSpread:fp,seededRandom:pp,degToRad:mp,radToDeg:gp,isPowerOfTwo:xp,ceilPowerOfTwo:_p,floorPowerOfTwo:eh,setQuaternionFromProperEuler:yp,normalize:fd,denormalize:dd},ht=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Gn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],_=r[o+2],M=r[o+3];if(u!==M||l!==f||c!==d||h!==_){let m=l*f+c*d+h*_+u*M;m<0&&(f=-f,d=-d,_=-_,M=-M,m=-m);let g=1-a;if(m<.9995){let x=Math.acos(m),v=Math.sin(x);g=Math.sin(g*x)/v,a=Math.sin(a*x)/v,l=l*g+f*a,c=c*g+d*a,h=h*g+_*a,u=u*g+M*a}else{l=l*g+f*a,c=c*g+d*a,h=h*g+_*a,u=u*g+M*a;let x=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=x,c*=x,h*=x,u*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],_=r[o+3];return t[e]=a*_+h*u+l*d-c*f,t[e+1]=l*_+h*f+c*u-a*d,t[e+2]=c*_+h*d+a*f-l*u,t[e+3]=h*_-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),_=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*_,this._y=c*d*u-f*h*_,this._z=c*h*_+f*d*u,this._w=c*h*u-f*d*_;break;case"YXZ":this._x=f*h*u+c*d*_,this._y=c*d*u-f*h*_,this._z=c*h*_-f*d*u,this._w=c*h*u+f*d*_;break;case"ZXY":this._x=f*h*u-c*d*_,this._y=c*d*u+f*h*_,this._z=c*h*_+f*d*u,this._w=c*h*u-f*d*_;break;case"ZYX":this._x=f*h*u-c*d*_,this._y=c*d*u+f*h*_,this._z=c*h*_-f*d*u,this._w=c*h*u+f*d*_;break;case"YZX":this._x=f*h*u+c*d*_,this._y=c*d*u+f*h*_,this._z=c*h*_-f*d*u,this._w=c*h*u-f*d*_;break;case"XZY":this._x=f*h*u-c*d*_,this._y=c*d*u-f*h*_,this._z=c*h*_+f*d*u,this._w=c*h*u+f*d*_;break;default:Zt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Kh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Kh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Yl.copy(this).projectOnVector(t),this.sub(Yl)}reflect(t){return this.sub(Yl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yl=new B,Kh=new Gn,Kt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],_=n[8],M=s[0],m=s[3],g=s[6],x=s[1],v=s[4],p=s[7],S=s[2],E=s[5],y=s[8];return r[0]=o*M+a*x+l*S,r[3]=o*m+a*v+l*E,r[6]=o*g+a*p+l*y,r[1]=c*M+h*x+u*S,r[4]=c*m+h*v+u*E,r[7]=c*g+h*p+u*y,r[2]=f*M+d*x+_*S,r[5]=f*m+d*v+_*E,r[8]=f*g+d*p+_*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,_=e*u+n*f+s*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/_;return t[0]=u*M,t[1]=(s*c-h*n)*M,t[2]=(a*n-s*o)*M,t[3]=f*M,t[4]=(h*e-s*l)*M,t[5]=(s*r-a*e)*M,t[6]=d*M,t[7]=(n*l-c*e)*M,t[8]=(o*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return as("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Zl.makeScale(t,e)),this}rotate(t){return as("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Zl.makeRotation(-t)),this}translate(t,e){return as("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Zl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Zl=new Kt,Qh=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jh=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vp(){let i={enabled:!0,workingColorSpace:Tr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===be&&(s.r=wi(s.r),s.g=wi(s.g),s.b=wi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===be&&(s.r=Os(s.r),s.g=Os(s.g),s.b=Os(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ni?Ar:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Tr]:{primaries:t,whitePoint:n,transfer:Ar,toXYZ:Qh,fromXYZ:jh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:qe},outputColorSpaceConfig:{drawingBufferColorSpace:qe}},[qe]:{primaries:t,whitePoint:n,transfer:be,toXYZ:Qh,fromXYZ:jh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:qe}}}),i}var ge=vp();function wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Os(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ss,aa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ss===void 0&&(Ss=ks("canvas")),Ss.width=t.width,Ss.height=t.height;let s=Ss.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ss}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ks("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=wi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(wi(e[n]/255)*255):e[n]=wi(e[n]);return{data:e,width:t.width,height:t.height}}else return Zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Mp=0,Ws=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=xs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push($l(s[o].image)):r.push($l(s[o]))}else r=$l(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function $l(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?aa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Zt("Texture: Unable to serialize Texture."),{})}var Sp=0,Jl=new B,fn=class i extends ui{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ci,s=ci,r=Mn,o=Pi,a=si,l=Tn,c=i.DEFAULT_ANISOTROPY,h=Ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=xs(),this.name="",this.source=new Ws(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Jl).x}get height(){return this.source.getSize(Jl).y}get depth(){return this.source.getSize(Jl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Nn:t.x=t.x-Math.floor(t.x);break;case ci:t.x=t.x<0?0:1;break;case ra:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Nn:t.y=t.y-Math.floor(t.y);break;case ci:t.y=t.y<0?0:1;break;case ra:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=Gc;fn.DEFAULT_ANISOTROPY=1;var Pe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],_=l[9],M=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-M)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+M)<.1&&Math.abs(_+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,p=(d+1)/2,S=(g+1)/2,E=(h+f)/4,y=(u+M)/4,b=(_+m)/4;return v>p&&v>S?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=E/n,r=y/n):p>S?p<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(p),n=E/s,r=b/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=y/r,s=b/r),this.set(n,s,r,e),this}let x=Math.sqrt((m-_)*(m-_)+(u-M)*(u-M)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(m-_)/x,this.y=(u-M)/x,this.z=(f-h)/x,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},la=class extends ui{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new fn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ws(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dn=class extends la{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Rr=class extends fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ca=class extends fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ye=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,u,f,d,_,M,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,d,_,M,m)}set(t,e,n,s,r,o,a,l,c,h,u,f,d,_,M,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=_,g[11]=M,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/bs.setFromMatrixColumn(t,0).length(),r=1/bs.setFromMatrixColumn(t,1).length(),o=1/bs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,_=a*h,M=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+_*c,e[5]=f-M*c,e[9]=-a*l,e[2]=M-f*c,e[6]=_+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,_=c*h,M=c*u;e[0]=f+M*a,e[4]=_*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-_,e[6]=M+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,_=c*h,M=c*u;e[0]=f-M*a,e[4]=-o*u,e[8]=_+d*a,e[1]=d+_*a,e[5]=o*h,e[9]=M-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,_=a*h,M=a*u;e[0]=l*h,e[4]=_*c-d,e[8]=f*c+M,e[1]=l*u,e[5]=M*c+f,e[9]=d*c-_,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,_=a*l,M=a*c;e[0]=l*h,e[4]=M-f*u,e[8]=_*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+_,e[10]=f-M*u}else if(t.order==="XZY"){let f=o*l,d=o*c,_=a*l,M=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+M,e[5]=o*h,e[9]=d*u-_,e[2]=_*u-d,e[6]=a*h,e[10]=M*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bp,t,Ep)}lookAt(t,e,n){let s=this.elements;return Pn.subVectors(t,e),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),Bi.crossVectors(n,Pn),Bi.lengthSq()===0&&(Math.abs(n.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),Bi.crossVectors(n,Pn)),Bi.normalize(),Ao.crossVectors(Pn,Bi),s[0]=Bi.x,s[4]=Ao.x,s[8]=Pn.x,s[1]=Bi.y,s[5]=Ao.y,s[9]=Pn.y,s[2]=Bi.z,s[6]=Ao.z,s[10]=Pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],_=n[2],M=n[6],m=n[10],g=n[14],x=n[3],v=n[7],p=n[11],S=n[15],E=s[0],y=s[4],b=s[8],A=s[12],T=s[1],I=s[5],P=s[9],D=s[13],C=s[2],N=s[6],U=s[10],O=s[14],V=s[3],k=s[7],Y=s[11],Z=s[15];return r[0]=o*E+a*T+l*C+c*V,r[4]=o*y+a*I+l*N+c*k,r[8]=o*b+a*P+l*U+c*Y,r[12]=o*A+a*D+l*O+c*Z,r[1]=h*E+u*T+f*C+d*V,r[5]=h*y+u*I+f*N+d*k,r[9]=h*b+u*P+f*U+d*Y,r[13]=h*A+u*D+f*O+d*Z,r[2]=_*E+M*T+m*C+g*V,r[6]=_*y+M*I+m*N+g*k,r[10]=_*b+M*P+m*U+g*Y,r[14]=_*A+M*D+m*O+g*Z,r[3]=x*E+v*T+p*C+S*V,r[7]=x*y+v*I+p*N+S*k,r[11]=x*b+v*P+p*U+S*Y,r[15]=x*A+v*D+p*O+S*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],_=t[3],M=t[7],m=t[11],g=t[15],x=l*d-c*f,v=a*d-c*u,p=a*f-l*u,S=o*d-c*h,E=o*f-l*h,y=o*u-a*h;return e*(M*x-m*v+g*p)-n*(_*x-m*S+g*E)+s*(_*v-M*S+g*y)-r*(_*p-M*E+m*y)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],_=t[12],M=t[13],m=t[14],g=t[15],x=e*a-n*o,v=e*l-s*o,p=e*c-r*o,S=n*l-s*a,E=n*c-r*a,y=s*c-r*l,b=h*M-u*_,A=h*m-f*_,T=h*g-d*_,I=u*m-f*M,P=u*g-d*M,D=f*g-d*m,C=x*D-v*P+p*I+S*T-E*A+y*b;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/C;return t[0]=(a*D-l*P+c*I)*N,t[1]=(s*P-n*D-r*I)*N,t[2]=(M*y-m*E+g*S)*N,t[3]=(f*E-u*y-d*S)*N,t[4]=(l*T-o*D-c*A)*N,t[5]=(e*D-s*T+r*A)*N,t[6]=(m*p-_*y-g*v)*N,t[7]=(h*y-f*p+d*v)*N,t[8]=(o*P-a*T+c*b)*N,t[9]=(n*T-e*P-r*b)*N,t[10]=(_*E-M*p+g*x)*N,t[11]=(u*p-h*E-d*x)*N,t[12]=(a*A-o*I-l*b)*N,t[13]=(e*I-n*A+s*b)*N,t[14]=(M*v-_*S-m*x)*N,t[15]=(h*S-u*v+f*x)*N,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,_=r*u,M=o*h,m=o*u,g=a*u,x=l*c,v=l*h,p=l*u,S=n.x,E=n.y,y=n.z;return s[0]=(1-(M+g))*S,s[1]=(d+p)*S,s[2]=(_-v)*S,s[3]=0,s[4]=(d-p)*E,s[5]=(1-(f+g))*E,s[6]=(m+x)*E,s[7]=0,s[8]=(_+v)*y,s[9]=(m-x)*y,s[10]=(1-(f+M))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=bs.set(s[0],s[1],s[2]).length(),a=bs.set(s[4],s[5],s[6]).length(),l=bs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Jn.copy(this);let c=1/o,h=1/a,u=1/l;return Jn.elements[0]*=c,Jn.elements[1]*=c,Jn.elements[2]*=c,Jn.elements[4]*=h,Jn.elements[5]*=h,Jn.elements[6]*=h,Jn.elements[8]*=u,Jn.elements[9]*=u,Jn.elements[10]*=u,e.setFromRotationMatrix(Jn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=kn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),_,M;if(l)_=r/(o-r),M=o*r/(o-r);else if(a===kn)_=-(o+r)/(o-r),M=-2*o*r/(o-r);else if(a===Hs)_=-o/(o-r),M=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=kn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),_,M;if(l)_=1/(o-r),M=o/(o-r);else if(a===kn)_=-2/(o-r),M=-(o+r)/(o-r);else if(a===Hs)_=-1/(o-r),M=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},bs=new B,Jn=new ye,bp=new B(0,0,0),Ep=new B(1,1,1),Bi=new B,Ao=new B,Pn=new B,tu=new ye,eu=new Gn,ti=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ae(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return tu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(tu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return eu.setFromEuler(this),this.setFromQuaternion(eu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ti.DEFAULT_ORDER="XYZ";var Cr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},wp=0,nu=new B,Es=new Gn,yi=new ye,Ro=new B,pr=new B,Tp=new B,Ap=new Gn,iu=new B(1,0,0),su=new B(0,1,0),ru=new B(0,0,1),ou={type:"added"},Rp={type:"removed"},ws={type:"childadded",child:null},Kl={type:"childremoved",child:null},Sn=class i extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new B,e=new ti,n=new Gn,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ye},normalMatrix:{value:new Kt}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.multiply(Es),this}rotateOnWorldAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.premultiply(Es),this}rotateX(t){return this.rotateOnAxis(iu,t)}rotateY(t){return this.rotateOnAxis(su,t)}rotateZ(t){return this.rotateOnAxis(ru,t)}translateOnAxis(t,e){return nu.copy(t).applyQuaternion(this.quaternion),this.position.add(nu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(iu,t)}translateY(t){return this.translateOnAxis(su,t)}translateZ(t){return this.translateOnAxis(ru,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ro.copy(t):Ro.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(pr,Ro,this.up):yi.lookAt(Ro,pr,this.up),this.quaternion.setFromRotationMatrix(yi),s&&(yi.extractRotation(s.matrixWorld),Es.setFromRotationMatrix(yi),this.quaternion.premultiply(Es.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ou),ws.child=t,this.dispatchEvent(ws),ws.child=null):Jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Rp),Kl.child=t,this.dispatchEvent(Kl),Kl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),yi.multiply(t.parent.matrixWorld)),t.applyMatrix4(yi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ou),ws.child=t,this.dispatchEvent(ws),ws.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,t,Tp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,Ap,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),_=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Sn.DEFAULT_UP=new B(0,1,0);Sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qt=class extends Sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Cp={type:"move"},qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let M of t.hand.values()){let m=e.getJointPose(M,n),g=this._getHandJoint(c,M);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,_=.005;c.inputState.pinching&&f>d+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Cp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new qt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},pd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},Co={h:0,s:0,l:0};function Ql(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Gt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,ge.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ge.workingColorSpace){if(t=th(t,1),e=ae(e,0,1),n=ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ql(o,r,t+1/3),this.g=Ql(o,r,t),this.b=Ql(o,r,t-1/3)}return ge.colorSpaceToWorking(this,s),this}setStyle(t,e=qe){function n(r){r!==void 0&&parseFloat(r)<1&&Zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qe){let n=pd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=wi(t.r),this.g=wi(t.g),this.b=wi(t.b),this}copyLinearToSRGB(t){return this.r=Os(t.r),this.g=Os(t.g),this.b=Os(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qe){return ge.workingToColorSpace(dn.copy(this),t),Math.round(ae(dn.r*255,0,255))*65536+Math.round(ae(dn.g*255,0,255))*256+Math.round(ae(dn.b*255,0,255))}getHexString(t=qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace(dn.copy(this),e);let n=dn.r,s=dn.g,r=dn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace(dn.copy(this),e),t.r=dn.r,t.g=dn.g,t.b=dn.b,t}getStyle(t=qe){ge.workingToColorSpace(dn.copy(this),t);let e=dn.r,n=dn.g,s=dn.b;return t!==qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(zi),this.setHSL(zi.h+t,zi.s+e,zi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(zi),t.getHSL(Co);let n=Sr(zi.h,Co.h,e),s=Sr(zi.s,Co.s,e),r=Sr(zi.l,Co.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new Gt;Gt.NAMES=pd;var ls=class extends Sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ti,this.environmentIntensity=1,this.environmentRotation=new ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Kn=new B,vi=new B,jl=new B,Mi=new B,Ts=new B,As=new B,au=new B,tc=new B,ec=new B,nc=new B,ic=new Pe,sc=new Pe,rc=new Pe,Vi=class i{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Kn.subVectors(t,e),s.cross(Kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Kn.subVectors(s,e),vi.subVectors(n,e),jl.subVectors(t,e);let o=Kn.dot(Kn),a=Kn.dot(vi),l=Kn.dot(jl),c=vi.dot(vi),h=vi.dot(jl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,_=(o*h-a*l)*f;return r.set(1-d-_,_,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Mi.x),l.addScaledVector(o,Mi.y),l.addScaledVector(a,Mi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return ic.setScalar(0),sc.setScalar(0),rc.setScalar(0),ic.fromBufferAttribute(t,e),sc.fromBufferAttribute(t,n),rc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ic,r.x),o.addScaledVector(sc,r.y),o.addScaledVector(rc,r.z),o}static isFrontFacing(t,e,n,s){return Kn.subVectors(n,e),vi.subVectors(t,e),Kn.cross(vi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Kn.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),Kn.cross(vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ts.subVectors(s,n),As.subVectors(r,n),tc.subVectors(t,n);let l=Ts.dot(tc),c=As.dot(tc);if(l<=0&&c<=0)return e.copy(n);ec.subVectors(t,s);let h=Ts.dot(ec),u=As.dot(ec);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Ts,o);nc.subVectors(t,r);let d=Ts.dot(nc),_=As.dot(nc);if(_>=0&&d<=_)return e.copy(r);let M=d*c-l*_;if(M<=0&&c>=0&&_<=0)return a=c/(c-_),e.copy(n).addScaledVector(As,a);let m=h*_-d*u;if(m<=0&&u-h>=0&&d-_>=0)return au.subVectors(r,s),a=(u-h)/(u-h+(d-_)),e.copy(s).addScaledVector(au,a);let g=1/(m+M+f);return o=M*g,a=f*g,e.copy(n).addScaledVector(Ts,o).addScaledVector(As,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Vn=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Qn):Qn.fromBufferAttribute(r,o),Qn.applyMatrix4(t.matrixWorld),this.expandByPoint(Qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Io.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Io.copy(n.boundingBox)),Io.applyMatrix4(t.matrixWorld),this.union(Io)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Qn),Qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(mr),Po.subVectors(this.max,mr),Rs.subVectors(t.a,mr),Cs.subVectors(t.b,mr),Is.subVectors(t.c,mr),Hi.subVectors(Cs,Rs),ki.subVectors(Is,Cs),is.subVectors(Rs,Is);let e=[0,-Hi.z,Hi.y,0,-ki.z,ki.y,0,-is.z,is.y,Hi.z,0,-Hi.x,ki.z,0,-ki.x,is.z,0,-is.x,-Hi.y,Hi.x,0,-ki.y,ki.x,0,-is.y,is.x,0];return!oc(e,Rs,Cs,Is,Po)||(e=[1,0,0,0,1,0,0,0,1],!oc(e,Rs,Cs,Is,Po))?!1:(Lo.crossVectors(Hi,ki),e=[Lo.x,Lo.y,Lo.z],oc(e,Rs,Cs,Is,Po))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Si=[new B,new B,new B,new B,new B,new B,new B,new B],Qn=new B,Io=new Vn,Rs=new B,Cs=new B,Is=new B,Hi=new B,ki=new B,is=new B,mr=new B,Po=new B,Lo=new B,ss=new B;function oc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ss.fromArray(i,r);let a=s.x*Math.abs(ss.x)+s.y*Math.abs(ss.y)+s.z*Math.abs(ss.z),l=t.dot(ss),c=e.dot(ss),h=n.dot(ss);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var We=new B,No=new ht,Ip=0,tn=class extends ui{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ip++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ad,this.updateRanges=[],this.gpuType=Xn,this.version=0,this._normalizationScale=t!==void 0?nh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)No.fromBufferAttribute(this,e),No.applyMatrix3(t),this.setXY(e,No.x,No.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):dd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):fd(t,this.array)}};var Ir=class extends tn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Pr=class extends tn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ie=class extends tn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Pp=new Vn,gr=new B,ac=new B,di=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Pp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;gr.subVectors(t,this.center);let e=gr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(gr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ac.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(gr.copy(t.center).add(ac)),this.expandByPoint(gr.copy(t.center).sub(ac))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Lp=0,Hn=new ye,lc=new Sn,Ps=new B,Ln=new Vn,xr=new Vn,je=new B,He=class i extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ip(t)?Pr:Ir)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Hn.makeRotationFromQuaternion(t),this.applyMatrix4(Hn),this}rotateX(t){return Hn.makeRotationX(t),this.applyMatrix4(Hn),this}rotateY(t){return Hn.makeRotationY(t),this.applyMatrix4(Hn),this}rotateZ(t){return Hn.makeRotationZ(t),this.applyMatrix4(Hn),this}translate(t,e,n){return Hn.makeTranslation(t,e,n),this.applyMatrix4(Hn),this}scale(t,e,n){return Hn.makeScale(t,e,n),this.applyMatrix4(Hn),this}lookAt(t){return lc.lookAt(t),lc.updateMatrix(),this.applyMatrix4(lc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ie(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(je.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(je),je.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(je)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];xr.setFromBufferAttribute(a),this.morphTargetsRelative?(je.addVectors(Ln.min,xr.min),Ln.expandByPoint(je),je.addVectors(Ln.max,xr.max),Ln.expandByPoint(je)):(Ln.expandByPoint(xr.min),Ln.expandByPoint(xr.max))}Ln.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)je.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(je));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)je.fromBufferAttribute(a,c),l&&(Ps.fromBufferAttribute(t,c),je.add(Ps)),s=Math.max(s,n.distanceToSquared(je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new tn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)a[A]=new B,l[A]=new B;let h=new B,u=new B,f=new B,d=new ht,_=new ht,M=new ht,m=new B,g=new B;function x(A,T,I){c[A]=c[T]=c[I]=1,h.fromBufferAttribute(n,A),u.fromBufferAttribute(n,T),f.fromBufferAttribute(n,I),d.fromBufferAttribute(r,A),_.fromBufferAttribute(r,T),M.fromBufferAttribute(r,I),u.sub(h),f.sub(h),_.sub(d),M.sub(d);let P=1/(_.x*M.y-M.x*_.y);isFinite(P)&&(m.copy(u).multiplyScalar(M.y).addScaledVector(f,-_.y).multiplyScalar(P),g.copy(f).multiplyScalar(_.x).addScaledVector(u,-M.x).multiplyScalar(P),a[A].add(m),a[T].add(m),a[I].add(m),l[A].add(g),l[T].add(g),l[I].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let A=0,T=v.length;A<T;++A){let I=v[A],P=I.start,D=I.count;for(let C=P,N=P+D;C<N;C+=3)x(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let p=new B,S=new B,E=new B,y=new B;function b(A){E.fromBufferAttribute(s,A),y.copy(E);let T=a[A];p.copy(T),p.sub(E.multiplyScalar(E.dot(T))).normalize(),S.crossVectors(y,T);let P=S.dot(l[A])<0?-1:1;o.setXYZW(A,p.x,p.y,p.z,P)}for(let A=0,T=n.count;A<T;++A)c[A]&&b(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new tn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new B,r=new B,o=new B,a=new B,l=new B,c=new B,h=new B,u=new B;if(t)for(let f=0,d=t.count;f<d;f+=3){let _=t.getX(f+0),M=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,M),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)je.fromBufferAttribute(t,e),je.normalize(),t.setXYZ(e,je.x,je.y,je.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,_=0;for(let M=0,m=l.length;M<m;M++){a.isInterleavedBufferAttribute?d=l[M]*a.data.stride+a.offset:d=l[M]*h;for(let g=0;g<h;g++)f[_++]=c[d++]}return new tn(f,h,u)}if(this.index===null)return Zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var cc=new B,Np=new B,Dp=new Kt,jn=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=cc.subVectors(n,e).cross(Np.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(cc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Dp.getNormalMatrix(t),s=this.coplanarPoint(cc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Up=0,Ai=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=xs(),this.name="",this.type="Material",this.blending=tr,this.side=On,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lc,this.blendDst=Nc,this.blendEquation=ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ed,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ko,this.stencilZFail=Ko,this.stencilZPass=Ko,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Gt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new jn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ht().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ht().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var bi=new B,hc=new B,Do=new B,Uo=new B,ha=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bi.copy(this.origin).addScaledVector(this.direction,e),bi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){hc.copy(t).add(e).multiplyScalar(.5),Do.copy(e).sub(t).normalize(),Uo.copy(this.origin).sub(hc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Do),a=Uo.dot(this.direction),l=-Uo.dot(Do),c=Uo.lengthSq(),h=Math.abs(1-o*o),u,f,d,_;if(h>0)if(u=o*l-a,f=o*a-l,_=r*h,u>=0)if(f>=-_)if(f<=_){let M=1/h;u*=M,f*=M,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-_?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=_?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(hc).addScaledVector(Do,f),d}intersectSphere(t,e){if(t.radius<0)return null;bi.subVectors(t.center,this.origin);let n=bi.dot(this.direction),s=bi.dot(bi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,bi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,d=t.z-o.z,_=e.x-o.x,M=e.y-o.y,m=e.z-o.z,g=n.x-o.x,x=n.y-o.y,v=n.z-o.z,p=Math.abs(l),S=Math.abs(c),E=Math.abs(h),y,b,A,T,I,P,D,C,N,U,O,V;if(p>=S&&p>=E?(A=l,P=u,N=_,V=g,l>=0?(y=c,b=h,T=f,I=d,D=M,C=m,U=x,O=v):(y=h,b=c,T=d,I=f,D=m,C=M,U=v,O=x)):S>=E?(A=c,P=f,N=M,V=x,c>=0?(y=h,b=l,T=d,I=u,D=m,C=_,U=v,O=g):(y=l,b=h,T=u,I=d,D=_,C=m,U=g,O=v)):(A=h,P=d,N=m,V=v,h>=0?(y=l,b=c,T=u,I=f,D=_,C=M,U=g,O=x):(y=c,b=l,T=f,I=u,D=M,C=_,U=x,O=g)),A===0)return null;let k=y/A,Y=b/A,Z=1/A,at=T-k*P,ut=I-Y*P,q=D-k*N,lt=C-Y*N,st=U-k*V,ft=O-Y*V,ct=st*lt-ft*q,Ut=at*ft-ut*st,de=q*ut-lt*at;if(s){if(ct<0||Ut<0||de<0)return null}else if((ct<0||Ut<0||de<0)&&(ct>0||Ut>0||de>0))return null;let zt=ct+Ut+de;if(zt===0)return null;let Yt=Z*(ct*P+Ut*N+de*V);return(zt>0?Yt<0:Yt>0)?null:this.at(Yt/zt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Be=class extends Ai{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=Dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},lu=new ye,rs=new ha,Fo=new di,cu=new B,Oo=new B,Bo=new B,zo=new B,uc=new B,Ho=new B,hu=new B,ko=new B,fe=class extends Sn{constructor(t=new He,e=new Be){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ho.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(uc.fromBufferAttribute(u,t),o?Ho.addScaledVector(uc,h):Ho.addScaledVector(uc.sub(e),h))}e.add(Ho)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fo.copy(n.boundingSphere),Fo.applyMatrix4(r),rs.copy(t.ray).recast(t.near),!(Fo.containsPoint(rs.origin)===!1&&(rs.intersectSphere(Fo,cu)===null||rs.origin.distanceToSquared(cu)>(t.far-t.near)**2))&&(lu.copy(r).invert(),rs.copy(t.ray).applyMatrix4(lu),!(n.boundingBox!==null&&rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,rs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,M=f.length;_<M;_++){let m=f[_],g=o[m.materialIndex],x=Math.max(m.start,d.start),v=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let p=x,S=v;p<S;p+=3){let E=a.getX(p),y=a.getX(p+1),b=a.getX(p+2);s=Go(this,g,t,n,c,h,u,E,y,b),s&&(s.faceIndex=Math.floor(p/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,d.start),M=Math.min(a.count,d.start+d.count);for(let m=_,g=M;m<g;m+=3){let x=a.getX(m),v=a.getX(m+1),p=a.getX(m+2);s=Go(this,o,t,n,c,h,u,x,v,p),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,M=f.length;_<M;_++){let m=f[_],g=o[m.materialIndex],x=Math.max(m.start,d.start),v=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let p=x,S=v;p<S;p+=3){let E=p,y=p+1,b=p+2;s=Go(this,g,t,n,c,h,u,E,y,b),s&&(s.faceIndex=Math.floor(p/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,d.start),M=Math.min(l.count,d.start+d.count);for(let m=_,g=M;m<g;m+=3){let x=m,v=m+1,p=m+2;s=Go(this,o,t,n,c,h,u,x,v,p),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Fp(i,t,e,n,s,r,o,a){let l;if(t.side===ke?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===On,a),l===null)return null;ko.copy(a),ko.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ko);return c<e.near||c>e.far?null:{distance:c,point:ko.clone(),object:i}}function Go(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Oo),i.getVertexPosition(l,Bo),i.getVertexPosition(c,zo);let h=Fp(i,t,e,n,Oo,Bo,zo,hu);if(h){let u=new B;Vi.getBarycoord(hu,Oo,Bo,zo,u),s&&(h.uv=Vi.getInterpolatedAttribute(s,a,l,c,u,new ht)),r&&(h.uv1=Vi.getInterpolatedAttribute(r,a,l,c,u,new ht)),o&&(h.normal=Vi.getInterpolatedAttribute(o,a,l,c,u,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new B,materialIndex:0};Vi.getNormal(Oo,Bo,zo,f.normal),h.face=f,h.barycoord=u}return h}var Lr=class extends fn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=en,h=en,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xs=class extends tn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ls=new ye,uu=new ye,Vo=[],du=new Vn,Op=new ye,_r=new fe,yr=new di,Wi=class extends fe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Xs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Op)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Vn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ls),du.copy(t.boundingBox).applyMatrix4(Ls),this.boundingBox.union(du)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new di),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ls),yr.copy(t.boundingSphere).applyMatrix4(Ls),this.boundingSphere.union(yr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(_r.geometry=this.geometry,_r.material=this.material,_r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yr.copy(this.boundingSphere),yr.applyMatrix4(n),t.ray.intersectsSphere(yr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ls),uu.multiplyMatrices(n,Ls),_r.matrixWorld=uu,_r.raycast(t,Vo);for(let o=0,a=Vo.length;o<a;o++){let l=Vo[o];l.instanceId=r,l.object=this,e.push(l)}Vo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Xs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Lr(new Float32Array(s*this.count),s,this.count,ka,Xn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},os=new di,Bp=new ht(.5,.5),Wo=new B,qi=class{constructor(t=new jn,e=new jn,n=new jn,s=new jn,r=new jn,o=new jn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=kn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],_=r[8],M=r[9],m=r[10],g=r[11],x=r[12],v=r[13],p=r[14],S=r[15];if(s[0].setComponents(c-o,d-h,g-_,S-x).normalize(),s[1].setComponents(c+o,d+h,g+_,S+x).normalize(),s[2].setComponents(c+a,d+u,g+M,S+v).normalize(),s[3].setComponents(c-a,d-u,g-M,S-v).normalize(),n)s[4].setComponents(l,f,m,p).normalize(),s[5].setComponents(c-l,d-f,g-m,S-p).normalize();else if(s[4].setComponents(c-l,d-f,g-m,S-p).normalize(),e===kn)s[5].setComponents(c+l,d+f,g+m,S+p).normalize();else if(e===Hs)s[5].setComponents(l,f,m,p).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),os.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(t){os.center.set(0,0,0);let e=Bp.distanceTo(t.center);return os.radius=.7071067811865476+e,os.applyMatrix4(t.matrixWorld),this.intersectsSphere(os)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Wo.x=s.normal.x>0?t.max.x:t.min.x,Wo.y=s.normal.y>0?t.max.y:t.min.y,Wo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Wo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},fu=new ye,ua=class i{constructor(){this.coordinateSystem=kn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];fu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new qi),n[s].setFromProjectionMatrix(fu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new qi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Nr=class extends fn{constructor(t=[],e=ms,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},cs=class extends fn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ri=class extends fn{constructor(t,e,n=ni,s,r,o,a=en,l=en,c,h=Ti,u=1){if(h!==Ti&&h!==Li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ws(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Dr=class extends Ri{constructor(t,e=ni,n=ms,s,r,o=en,a=en,l,c=Ti){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ur=class extends fn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},De=class i extends He{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;_("z","y","x",-1,-1,n,e,t,o,r,0),_("z","y","x",1,-1,n,e,-t,o,r,1),_("x","z","y",1,1,t,n,e,s,o,2),_("x","z","y",1,-1,t,n,-e,s,o,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ie(c,3)),this.setAttribute("normal",new ie(h,3)),this.setAttribute("uv",new ie(u,2));function _(M,m,g,x,v,p,S,E,y,b,A){let T=p/y,I=S/b,P=p/2,D=S/2,C=E/2,N=y+1,U=b+1,O=0,V=0,k=new B;for(let Y=0;Y<U;Y++){let Z=Y*I-D;for(let at=0;at<N;at++){let ut=at*T-P;k[M]=ut*x,k[m]=Z*v,k[g]=C,c.push(k.x,k.y,k.z),k[M]=0,k[m]=0,k[g]=E>0?1:-1,h.push(k.x,k.y,k.z),u.push(at/y),u.push(1-Y/b),O+=1}}for(let Y=0;Y<b;Y++)for(let Z=0;Z<y;Z++){let at=f+Z+N*Y,ut=f+Z+N*(Y+1),q=f+(Z+1)+N*(Y+1),lt=f+(Z+1)+N*Y;l.push(at,ut,lt),l.push(ut,q,lt),V+=6}a.addGroup(d,V,A),d+=V,f+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ys=class i extends He{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,_=n*2+r,M=s+1,m=new B,g=new B;for(let x=0;x<=_;x++){let v=0,p=0,S=0,E=0;if(x<=n){let A=x/n,T=A*Math.PI/2;p=-h-t*Math.cos(T),S=t*Math.sin(T),E=-t*Math.cos(T),v=A*u}else if(x<=n+r){let A=(x-n)/r;p=-h+A*e,S=t,E=0,v=u+A*f}else{let A=(x-n-r)/n,T=A*Math.PI/2;p=h+t*Math.sin(T),S=t*Math.cos(T),E=t*Math.sin(T),v=u+f+A*u}let y=Math.max(0,Math.min(1,v/d)),b=0;x===0?b=.5/s:x===_&&(b=-.5/s);for(let A=0;A<=s;A++){let T=A/s,I=T*Math.PI*2,P=Math.sin(I),D=Math.cos(I);g.x=-S*D,g.y=p,g.z=S*P,a.push(g.x,g.y,g.z),m.set(-S*D,E,S*P),m.normalize(),l.push(m.x,m.y,m.z),c.push(T+b,y)}if(x>0){let A=(x-1)*M;for(let T=0;T<s;T++){let I=A+T,P=A+T+1,D=x*M+T,C=x*M+T+1;o.push(I,P,D),o.push(P,C,D)}}}this.setIndex(o),this.setAttribute("position",new ie(a,3)),this.setAttribute("normal",new ie(l,3)),this.setAttribute("uv",new ie(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Zs=class i extends He{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new B,h=new ht;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ie(o,3)),this.setAttribute("normal",new ie(a,3)),this.setAttribute("uv",new ie(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},En=class i extends He{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],_=0,M=[],m=n/2,g=0;x(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new ie(u,3)),this.setAttribute("normal",new ie(f,3)),this.setAttribute("uv",new ie(d,2));function x(){let p=new B,S=new B,E=0,y=(e-t)/n;for(let b=0;b<=r;b++){let A=[],T=b/r,I=T*(e-t)+t;for(let P=0;P<=s;P++){let D=P/s,C=D*l+a,N=Math.sin(C),U=Math.cos(C);S.x=I*N,S.y=-T*n+m,S.z=I*U,u.push(S.x,S.y,S.z),p.set(N,y,U).normalize(),f.push(p.x,p.y,p.z),d.push(D,1-T),A.push(_++)}M.push(A)}for(let b=0;b<s;b++)for(let A=0;A<r;A++){let T=M[A][b],I=M[A+1][b],P=M[A+1][b+1],D=M[A][b+1];(t>0||A!==0)&&(h.push(T,I,D),E+=3),(e>0||A!==r-1)&&(h.push(I,P,D),E+=3)}c.addGroup(g,E,0),g+=E}function v(p){let S=_,E=new ht,y=new B,b=0,A=p===!0?t:e,T=p===!0?1:-1;for(let P=1;P<=s;P++)u.push(0,m*T,0),f.push(0,T,0),d.push(.5,.5),_++;let I=_;for(let P=0;P<=s;P++){let C=P/s*l+a,N=Math.cos(C),U=Math.sin(C);y.x=A*U,y.y=m*T,y.z=A*N,u.push(y.x,y.y,y.z),f.push(0,T,0),E.x=N*.5+.5,E.y=U*.5*T+.5,d.push(E.x,E.y),_++}for(let P=0;P<s;P++){let D=S+P,C=I+P;p===!0?h.push(C,C+1,D):h.push(C+1,C,D),b+=3}c.addGroup(g,b,p===!0?1:2),g+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Fr=class i extends En{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},da=class i extends He{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new ie(r,3)),this.setAttribute("normal",new ie(r.slice(),3)),this.setAttribute("uv",new ie(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let v=new B,p=new B,S=new B;for(let E=0;E<e.length;E+=3)d(e[E+0],v),d(e[E+1],p),d(e[E+2],S),l(v,p,S,x)}function l(x,v,p,S){let E=S+1,y=[];for(let b=0;b<=E;b++){y[b]=[];let A=x.clone().lerp(p,b/E),T=v.clone().lerp(p,b/E),I=E-b;for(let P=0;P<=I;P++)P===0&&b===E?y[b][P]=A:y[b][P]=A.clone().lerp(T,P/I)}for(let b=0;b<E;b++)for(let A=0;A<2*(E-b)-1;A++){let T=Math.floor(A/2);A%2===0?(f(y[b][T+1]),f(y[b+1][T]),f(y[b][T])):(f(y[b][T+1]),f(y[b+1][T+1]),f(y[b+1][T]))}}function c(x){let v=new B;for(let p=0;p<r.length;p+=3)v.x=r[p+0],v.y=r[p+1],v.z=r[p+2],v.normalize().multiplyScalar(x),r[p+0]=v.x,r[p+1]=v.y,r[p+2]=v.z}function h(){let x=new B;for(let v=0;v<r.length;v+=3){x.x=r[v+0],x.y=r[v+1],x.z=r[v+2];let p=m(x)/2/Math.PI+.5,S=g(x)/Math.PI+.5;o.push(p,1-S)}_(),u()}function u(){for(let x=0;x<o.length;x+=6){let v=o[x+0],p=o[x+2],S=o[x+4],E=Math.max(v,p,S),y=Math.min(v,p,S);E>.9&&y<.1&&(v<.2&&(o[x+0]+=1),p<.2&&(o[x+2]+=1),S<.2&&(o[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function d(x,v){let p=x*3;v.x=t[p+0],v.y=t[p+1],v.z=t[p+2]}function _(){let x=new B,v=new B,p=new B,S=new B,E=new ht,y=new ht,b=new ht;for(let A=0,T=0;A<r.length;A+=9,T+=6){x.set(r[A+0],r[A+1],r[A+2]),v.set(r[A+3],r[A+4],r[A+5]),p.set(r[A+6],r[A+7],r[A+8]),E.set(o[T+0],o[T+1]),y.set(o[T+2],o[T+3]),b.set(o[T+4],o[T+5]),S.copy(x).add(v).add(p).divideScalar(3);let I=m(S);M(E,T+0,x,I),M(y,T+2,v,I),M(b,T+4,p,I)}}function M(x,v,p,S){S<0&&x.x===1&&(o[v]=x.x-1),p.x===0&&p.z===0&&(o[v]=S/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ht:new B);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new B,s=[],r=[],o=[],a=new B,l=new ye;for(let d=0;d<=t;d++){let _=d/t;s[d]=this.getTangentAt(_,new B)}r[0]=new B,o[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let _=Math.acos(ae(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,_))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ae(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let _=1;_<=t;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],d*_)),o[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},$s=class extends Un{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ht){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},fa=class extends $s{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ih(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var pu=new B,mu=new B,dc=new ih,fc=new ih,pc=new ih,fi=class extends Un{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new B){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(mu.subVectors(s[0],s[1]).add(s[0]),c=mu);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(pu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=pu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(u),d),M=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);M<1e-4&&(M=1),_<1e-4&&(_=M),m<1e-4&&(m=M),dc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,_,M,m),fc.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,_,M,m),pc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,_,M,m)}else this.curveType==="catmullrom"&&(dc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),fc.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),pc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(dc.calc(l),fc.calc(l),pc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function gu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function zp(i,t){let e=1-i;return e*e*t}function Hp(i,t){return 2*(1-i)*i*t}function kp(i,t){return i*i*t}function br(i,t,e,n){return zp(i,t)+Hp(i,e)+kp(i,n)}function Gp(i,t){let e=1-i;return e*e*e*t}function Vp(i,t){let e=1-i;return 3*e*e*i*t}function Wp(i,t){return 3*(1-i)*i*i*t}function qp(i,t){return i*i*i*t}function Er(i,t,e,n,s){return Gp(i,t)+Vp(i,e)+Wp(i,n)+qp(i,s)}var Or=class extends Un{constructor(t=new ht,e=new ht,n=new ht,s=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ht){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Er(t,s.x,r.x,o.x,a.x),Er(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},pa=class extends Un{constructor(t=new B,e=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Er(t,s.x,r.x,o.x,a.x),Er(t,s.y,r.y,o.y,a.y),Er(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Br=class extends Un{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ma=class extends Un{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zr=class extends Un{constructor(t=new ht,e=new ht,n=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ht){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(br(t,s.x,r.x,o.x),br(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hs=class extends Un{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(br(t,s.x,r.x,o.x),br(t,s.y,r.y,o.y),br(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Hr=class extends Un{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(gu(a,l.x,c.x,h.x,u.x),gu(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ht().fromArray(s))}return this}},ga=Object.freeze({__proto__:null,ArcCurve:fa,CatmullRomCurve3:fi,CubicBezierCurve:Or,CubicBezierCurve3:pa,EllipseCurve:$s,LineCurve:Br,LineCurve3:ma,QuadraticBezierCurve:zr,QuadraticBezierCurve3:hs,SplineCurve:Hr}),xa=class extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ga[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ga[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ei=class extends xa{constructor(t){super(),this.type="Path",this.currentPoint=new ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Br(this.currentPoint.clone(),new ht(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new zr(this.currentPoint.clone(),new ht(t,e),new ht(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Or(this.currentPoint.clone(),new ht(t,e),new ht(n,s),new ht(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Hr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new $s(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},rn=class extends ei{constructor(t){super(t),this.uuid=xs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ei().fromJSON(s))}return this}};function Xp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=md(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Kp(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,u=l;for(let f=e;f<s;f+=e){let d=i[f],_=i[f+1];d<a&&(a=d),_<l&&(l=_),d>h&&(h=d),_>u&&(u=_)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return kr(r,o,e,a,l,c,0),o}function md(i,t,e,n,s){let r;if(s===lm(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=xu(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=xu(o/n|0,i[o],i[o+1],r);return r&&Js(r,r.next)&&(Vr(r),r=r.next),r}function us(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Js(e,e.next)||Oe(e.prev,e,e.next)===0)){if(Vr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function kr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&nm(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Zp(i,n,s,r):Yp(i)){t.push(l.i,i.i,c.i),Vr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=$p(us(i),t),kr(i,t,e,n,s,r,2)):o===2&&Jp(i,t,e,n,s,r):kr(us(i),t,e,n,s,r,1);break}}}function Yp(i){let t=i.prev,e=i,n=i.next;if(Oe(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),_=n.next;for(;_!==t;){if(_.x>=h&&_.x<=f&&_.y>=u&&_.y<=d&&vr(s,a,r,l,o,c,_.x,_.y)&&Oe(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Zp(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Oe(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),_=Math.min(h,u,f),M=Math.max(a,l,c),m=Math.max(h,u,f),g=vc(d,_,t,e,n),x=vc(M,m,t,e,n),v=i.prevZ,p=i.nextZ;for(;v&&v.z>=g&&p&&p.z<=x;){if(v.x>=d&&v.x<=M&&v.y>=_&&v.y<=m&&v!==s&&v!==o&&vr(a,h,l,u,c,f,v.x,v.y)&&Oe(v.prev,v,v.next)>=0||(v=v.prevZ,p.x>=d&&p.x<=M&&p.y>=_&&p.y<=m&&p!==s&&p!==o&&vr(a,h,l,u,c,f,p.x,p.y)&&Oe(p.prev,p,p.next)>=0))return!1;p=p.nextZ}for(;v&&v.z>=g;){if(v.x>=d&&v.x<=M&&v.y>=_&&v.y<=m&&v!==s&&v!==o&&vr(a,h,l,u,c,f,v.x,v.y)&&Oe(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;p&&p.z<=x;){if(p.x>=d&&p.x<=M&&p.y>=_&&p.y<=m&&p!==s&&p!==o&&vr(a,h,l,u,c,f,p.x,p.y)&&Oe(p.prev,p,p.next)>=0)return!1;p=p.nextZ}return!0}function $p(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Js(n,s)&&xd(n,e,e.next,s)&&Gr(n,s)&&Gr(s,n)&&(t.push(n.i,e.i,s.i),Vr(e),Vr(e.next),e=i=s),e=e.next}while(e!==i);return us(e)}function Jp(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&rm(o,a)){let l=_d(o,a);o=us(o,o.next),l=us(l,l.next),kr(o,t,e,n,s,r,0),kr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Kp(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=md(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(sm(c))}s.sort(Qp);for(let r=0;r<s.length;r++)e=jp(s[r],e);return e}function Qp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function jp(i,t){let e=tm(i,t);if(!e)return t;let n=_d(e,i);return us(n,n.next),us(e,e.next)}function tm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Js(i,e))return e;do{if(Js(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&gd(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Gr(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&em(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function em(i,t){return Oe(i.prev,i,t.prev)<0&&Oe(t.next,i,i.next)<0}function nm(i,t,e,n){let s=i;do s.z===0&&(s.z=vc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,im(s)}function im(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function vc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function sm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function gd(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function vr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&gd(i,t,e,n,s,r,o,a)}function rm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!om(i,t)&&(Gr(i,t)&&Gr(t,i)&&am(i,t)&&(Oe(i.prev,i,t.prev)||Oe(i,t.prev,t))||Js(i,t)&&Oe(i.prev,i,i.next)>0&&Oe(t.prev,t,t.next)>0)}function Oe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Js(i,t){return i.x===t.x&&i.y===t.y}function xd(i,t,e,n){let s=Xo(Oe(i,t,e)),r=Xo(Oe(i,t,n)),o=Xo(Oe(e,n,i)),a=Xo(Oe(e,n,t));return!!(s!==r&&o!==a||s===0&&qo(i,e,t)||r===0&&qo(i,n,t)||o===0&&qo(e,i,n)||a===0&&qo(e,t,n))}function qo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Xo(i){return i>0?1:i<0?-1:0}function om(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&xd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Gr(i,t){return Oe(i.prev,i,i.next)<0?Oe(i,t,i.next)>=0&&Oe(i,i.prev,t)>=0:Oe(i,t,i.prev)<0||Oe(i,i.next,t)<0}function am(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function _d(i,t){let e=Mc(i.i,i.x,i.y),n=Mc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function xu(i,t,e,n){let s=Mc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Vr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Mc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function lm(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Sc=class{static triangulate(t,e,n=2){return Xp(t,e,n)}},hi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];_u(t),yu(n,t);let o=t.length;e.forEach(_u);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,yu(n,e[l]);let a=Sc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function _u(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function yu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var pn=class i extends He{constructor(t=new rn([new ht(.5,.5),new ht(-.5,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ie(s,3)),this.setAttribute("uv",new ie(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,_=e.bevelSize!==void 0?e.bevelSize:d-.1,M=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:cm,v,p=!1,S,E,y,b;if(g){v=g.getSpacedPoints(h),p=!0,f=!1;let rt=g.isCatmullRomCurve3?g.closed:!1;S=g.computeFrenetFrames(h,rt),E=new B,y=new B,b=new B}f||(m=0,d=0,_=0,M=0);let A=a.extractPoints(c),T=A.shape,I=A.holes;if(!hi.isClockWise(T)){T=T.reverse();for(let rt=0,bt=I.length;rt<bt;rt++){let Mt=I[rt];hi.isClockWise(Mt)&&(I[rt]=Mt.reverse())}}function D(rt){let Mt=10000000000000001e-36,Nt=rt[0];for(let Rt=1;Rt<=rt.length;Rt++){let Qt=Rt%rt.length,Ht=rt[Qt],ce=Ht.x-Nt.x,he=Ht.y-Nt.y,xe=ce*ce+he*he,H=Math.max(Math.abs(Ht.x),Math.abs(Ht.y),Math.abs(Nt.x),Math.abs(Nt.y)),ze=Mt*H*H;if(xe<=ze){rt.splice(Qt,1),Rt--;continue}Nt=Ht}}D(T),I.forEach(D);let C=I.length,N=T;for(let rt=0;rt<C;rt++){let bt=I[rt];T=T.concat(bt)}function U(rt,bt,Mt){return bt||Jt("ExtrudeGeometry: vec does not exist"),rt.clone().addScaledVector(bt,Mt)}let O=T.length;function V(rt,bt,Mt){let Nt,Rt,Qt,Ht=rt.x-bt.x,ce=rt.y-bt.y,he=Mt.x-rt.x,xe=Mt.y-rt.y,H=Ht*Ht+ce*ce,ze=Ht*xe-ce*he;if(Math.abs(ze)>Number.EPSILON){let tt=Math.sqrt(H),pt=Math.sqrt(he*he+xe*xe),Q=bt.x-ce/tt,dt=bt.y+Ht/tt,Et=Mt.x-xe/pt,Dt=Mt.y+he/pt,L=((Et-Q)*xe-(Dt-dt)*he)/(Ht*xe-ce*he);Nt=Q+Ht*L-rt.x,Rt=dt+ce*L-rt.y;let w=Nt*Nt+Rt*Rt;if(w<=2)return new ht(Nt,Rt);Qt=Math.sqrt(w/2)}else{let tt=!1;Ht>Number.EPSILON?he>Number.EPSILON&&(tt=!0):Ht<-Number.EPSILON?he<-Number.EPSILON&&(tt=!0):Math.sign(ce)===Math.sign(xe)&&(tt=!0),tt?(Nt=-ce,Rt=Ht,Qt=Math.sqrt(H)):(Nt=Ht,Rt=ce,Qt=Math.sqrt(H/2))}return new ht(Nt/Qt,Rt/Qt)}let k=[];for(let rt=0,bt=N.length,Mt=bt-1,Nt=rt+1;rt<bt;rt++,Mt++,Nt++)Mt===bt&&(Mt=0),Nt===bt&&(Nt=0),k[rt]=V(N[rt],N[Mt],N[Nt]);let Y=[],Z,at=k.concat();for(let rt=0,bt=C;rt<bt;rt++){let Mt=I[rt];Z=[];for(let Nt=0,Rt=Mt.length,Qt=Rt-1,Ht=Nt+1;Nt<Rt;Nt++,Qt++,Ht++)Qt===Rt&&(Qt=0),Ht===Rt&&(Ht=0),Z[Nt]=V(Mt[Nt],Mt[Qt],Mt[Ht]);Y.push(Z),at=at.concat(Z)}let ut;if(m===0)ut=hi.triangulateShape(N,I);else{let rt=[],bt=[];for(let Mt=0;Mt<m;Mt++){let Nt=Mt/m,Rt=d*Math.cos(Nt*Math.PI/2),Qt=_*Math.sin(Nt*Math.PI/2)+M;for(let Ht=0,ce=N.length;Ht<ce;Ht++){let he=U(N[Ht],k[Ht],Qt);Ut(he.x,he.y,-Rt),Nt===0&&rt.push(he)}for(let Ht=0,ce=C;Ht<ce;Ht++){let he=I[Ht];Z=Y[Ht];let xe=[];for(let H=0,ze=he.length;H<ze;H++){let tt=U(he[H],Z[H],Qt);Ut(tt.x,tt.y,-Rt),Nt===0&&xe.push(tt)}Nt===0&&bt.push(xe)}}ut=hi.triangulateShape(rt,bt)}let q=ut.length,lt=_+M;for(let rt=0;rt<O;rt++){let bt=f?U(T[rt],at[rt],lt):T[rt];p?(y.copy(S.normals[0]).multiplyScalar(bt.x),E.copy(S.binormals[0]).multiplyScalar(bt.y),b.copy(v[0]).add(y).add(E),Ut(b.x,b.y,b.z)):Ut(bt.x,bt.y,0)}for(let rt=1;rt<=h;rt++)for(let bt=0;bt<O;bt++){let Mt=f?U(T[bt],at[bt],lt):T[bt];p?(y.copy(S.normals[rt]).multiplyScalar(Mt.x),E.copy(S.binormals[rt]).multiplyScalar(Mt.y),b.copy(v[rt]).add(y).add(E),Ut(b.x,b.y,b.z)):Ut(Mt.x,Mt.y,u/h*rt)}for(let rt=m-1;rt>=0;rt--){let bt=rt/m,Mt=d*Math.cos(bt*Math.PI/2),Nt=_*Math.sin(bt*Math.PI/2)+M;for(let Rt=0,Qt=N.length;Rt<Qt;Rt++){let Ht=U(N[Rt],k[Rt],Nt);Ut(Ht.x,Ht.y,u+Mt)}for(let Rt=0,Qt=I.length;Rt<Qt;Rt++){let Ht=I[Rt];Z=Y[Rt];for(let ce=0,he=Ht.length;ce<he;ce++){let xe=U(Ht[ce],Z[ce],Nt);p?Ut(xe.x,xe.y+v[h-1].y,v[h-1].x+Mt):Ut(xe.x,xe.y,u+Mt)}}}st(),ft();function st(){let rt=s.length/3;if(f){let bt=0,Mt=O*bt;for(let Nt=0;Nt<q;Nt++){let Rt=ut[Nt];de(Rt[2]+Mt,Rt[1]+Mt,Rt[0]+Mt)}bt=h+m*2,Mt=O*bt;for(let Nt=0;Nt<q;Nt++){let Rt=ut[Nt];de(Rt[0]+Mt,Rt[1]+Mt,Rt[2]+Mt)}}else{for(let bt=0;bt<q;bt++){let Mt=ut[bt];de(Mt[2],Mt[1],Mt[0])}for(let bt=0;bt<q;bt++){let Mt=ut[bt];de(Mt[0]+O*h,Mt[1]+O*h,Mt[2]+O*h)}}n.addGroup(rt,s.length/3-rt,0)}function ft(){let rt=s.length/3,bt=0;ct(N,bt),bt+=N.length;for(let Mt=0,Nt=I.length;Mt<Nt;Mt++){let Rt=I[Mt];ct(Rt,bt),bt+=Rt.length}n.addGroup(rt,s.length/3-rt,1)}function ct(rt,bt){let Mt=rt.length;for(;--Mt>=0;){let Nt=Mt,Rt=Mt-1;Rt<0&&(Rt=rt.length-1);for(let Qt=0,Ht=h+m*2;Qt<Ht;Qt++){let ce=O*Qt,he=O*(Qt+1),xe=bt+Nt+ce,H=bt+Rt+ce,ze=bt+Rt+he,tt=bt+Nt+he;zt(xe,H,ze,tt)}}}function Ut(rt,bt,Mt){l.push(rt),l.push(bt),l.push(Mt)}function de(rt,bt,Mt){Yt(rt),Yt(bt),Yt(Mt);let Nt=s.length/3,Rt=x.generateTopUV(n,s,Nt-3,Nt-2,Nt-1);jt(Rt[0]),jt(Rt[1]),jt(Rt[2])}function zt(rt,bt,Mt,Nt){Yt(rt),Yt(bt),Yt(Nt),Yt(bt),Yt(Mt),Yt(Nt);let Rt=s.length/3,Qt=x.generateSideWallUV(n,s,Rt-6,Rt-3,Rt-2,Rt-1);jt(Qt[0]),jt(Qt[1]),jt(Qt[3]),jt(Qt[1]),jt(Qt[2]),jt(Qt[3])}function Yt(rt){s.push(l[rt*3+0]),s.push(l[rt*3+1]),s.push(l[rt*3+2])}function jt(rt){r.push(rt.x),r.push(rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return hm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ga[s.type]().fromJSON(s)),new i(n,t.options)}},cm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new ht(r,o),new ht(a,l),new ht(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],_=t[s*3+2],M=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ht(o,1-l),new ht(c,1-u),new ht(f,1-_),new ht(M,1-g)]:[new ht(a,1-l),new ht(h,1-u),new ht(d,1-_),new ht(m,1-g)]}};function hm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Wr=class i extends da{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ks=class i extends He{constructor(t=[new ht(0,-.5),new ht(.5,0),new ht(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ae(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new B,f=new ht,d=new B,_=new B,M=new B,m=0,g=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,g=t[x+1].y-t[x].y,d.x=g*1,d.y=-m,d.z=g*0,M.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:M.normalize(),l.push(M.x,M.y,M.z);break;default:m=t[x+1].x-t[x].x,g=t[x+1].y-t[x].y,d.x=g*1,d.y=-m,d.z=g*0,_.copy(d),d.x+=M.x,d.y+=M.y,d.z+=M.z,d.normalize(),l.push(d.x,d.y,d.z),M.copy(_)}for(let x=0;x<=e;x++){let v=n+x*h*s,p=Math.sin(v),S=Math.cos(v);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*p,u.y=t[E].y,u.z=t[E].x*S,o.push(u.x,u.y,u.z),f.x=x/e,f.y=E/(t.length-1),a.push(f.x,f.y);let y=l[3*E+0]*p,b=l[3*E+1],A=l[3*E+0]*S;c.push(y,b,A)}}for(let x=0;x<e;x++)for(let v=0;v<t.length-1;v++){let p=v+x*t.length,S=p,E=p+t.length,y=p+t.length+1,b=p+1;r.push(S,E,b),r.push(y,b,E)}this.setIndex(r),this.setAttribute("position",new ie(o,3)),this.setAttribute("uv",new ie(a,2)),this.setAttribute("normal",new ie(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Ae=class i extends He{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],_=[],M=[],m=[];for(let g=0;g<h;g++){let x=g*f-o;for(let v=0;v<c;v++){let p=v*u-r;_.push(p,-x,0),M.push(0,0,1),m.push(v/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<a;x++){let v=x+c*g,p=x+c*(g+1),S=x+1+c*(g+1),E=x+1+c*g;d.push(v,p,E),d.push(p,S,E)}this.setIndex(d),this.setAttribute("position",new ie(_,3)),this.setAttribute("normal",new ie(M,3)),this.setAttribute("uv",new ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var on=class i extends He{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new B,f=new B,d=[],_=[],M=[],m=[];for(let g=0;g<=n;g++){let x=[],v=g/n,p=o+v*a,S=t*Math.cos(p),E=Math.sqrt(t*t-S*S),y=0;g===0&&o===0?y=.5/e:g===n&&l===Math.PI&&(y=-.5/e);for(let b=0;b<=e;b++){let A=b/e,T=s+A*r;u.x=-E*Math.cos(T),u.y=S,u.z=E*Math.sin(T),_.push(u.x,u.y,u.z),f.copy(u).normalize(),M.push(f.x,f.y,f.z),m.push(A+y,1-v),x.push(c++)}h.push(x)}for(let g=0;g<n;g++)for(let x=0;x<e;x++){let v=h[g][x+1],p=h[g][x],S=h[g+1][x],E=h[g+1][x+1];(g!==0||o>0)&&d.push(v,p,E),(g!==n-1||l<Math.PI)&&d.push(p,S,E)}this.setIndex(d),this.setAttribute("position",new ie(_,3)),this.setAttribute("normal",new ie(M,3)),this.setAttribute("uv",new ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var wn=class i extends He{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new B,d=new B,_=new B;for(let M=0;M<=n;M++){let m=o+M/n*a;for(let g=0;g<=s;g++){let x=g/s*r;d.x=(t+e*Math.cos(m))*Math.cos(x),d.y=(t+e*Math.cos(m))*Math.sin(x),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),f.x=t*Math.cos(x),f.y=t*Math.sin(x),_.subVectors(d,f).normalize(),h.push(_.x,_.y,_.z),u.push(g/s),u.push(M/n)}}for(let M=1;M<=n;M++)for(let m=1;m<=s;m++){let g=(s+1)*M+m-1,x=(s+1)*(M-1)+m-1,v=(s+1)*(M-1)+m,p=(s+1)*M+m;l.push(g,x,p),l.push(x,v,p)}this.setIndex(l),this.setAttribute("position",new ie(c,3)),this.setAttribute("normal",new ie(h,3)),this.setAttribute("uv",new ie(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Ci=class i extends He{constructor(t=new hs(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new B,l=new B,c=new ht,h=new B,u=[],f=[],d=[],_=[];M(),this.setIndex(_),this.setAttribute("position",new ie(u,3)),this.setAttribute("normal",new ie(f,3)),this.setAttribute("uv",new ie(d,2));function M(){for(let v=0;v<e;v++)m(v);m(r===!1?e:0),x(),g()}function m(v){h=t.getPointAt(v/e,h);let p=o.normals[v],S=o.binormals[v];for(let E=0;E<=s;E++){let y=E/s*Math.PI*2,b=Math.sin(y),A=-Math.cos(y);l.x=A*p.x+b*S.x,l.y=A*p.y+b*S.y,l.z=A*p.z+b*S.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function g(){for(let v=1;v<=e;v++)for(let p=1;p<=s;p++){let S=(s+1)*(v-1)+(p-1),E=(s+1)*v+(p-1),y=(s+1)*v+p,b=(s+1)*(v-1)+p;_.push(S,E,b),_.push(E,y,b)}}function x(){for(let v=0;v<=e;v++)for(let p=0;p<=s;p++)c.x=v/e,c.y=p/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new ga[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var qr=class extends Ai{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Gt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function _s(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(vu(s))s.isRenderTargetTexture?(Zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(vu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function gn(i){let t={};for(let e=0;e<i.length;e++){let n=_s(i[e]);for(let s in n)t[s]=n[s]}return t}function vu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function um(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function sh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}var yd={clone:_s,merge:gn},dm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Wn=class extends Ai{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dm,this.fragmentShader=fm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_s(t.uniforms),this.uniformsGroups=um(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Gt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ht().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Pe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Kt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ye().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},_a=class extends Wn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Xe=class extends Ai{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ml,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},mn=class extends Xe{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ht(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ae(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Gt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Gt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Gt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return as('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){as('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var ya=class extends Ai{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ju,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},va=class extends Ai{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ns(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Yo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Xi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ma=class extends Xi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xc,endingEnd:xc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case _c:r=t,a=2*e-n;break;case yc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case _c:o=t,l=2*n-e;break;case yc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,_=(n-e)/(s-e),M=_*_,m=M*_,g=-f*m+2*f*M-f*_,x=(1+f)*m+(-1.5-2*f)*M+(-.5+f)*_+1,v=(-1-d)*m+(1.5+d)*M+.5*_,p=d*m-d*M;for(let S=0;S!==a;++S)r[S]=g*o[h+S]+x*o[c+S]+v*o[l+S]+p*o[u+S];return r}},Sa=class extends Xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},ba=class extends Xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ea=class extends Xi{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let _=(n-e)/(s-e),M=1-_;for(let m=0;m!==a;++m)r[m]=o[c+m]*M+o[l+m]*_;return r}let f=a*2,d=t-1;for(let _=0;_!==a;++_){let M=o[c+_],m=o[l+_],g=d*f+_*2,x=u[g],v=u[g+1],p=t*f+_*2,S=h[p],E=h[p+1],y=mm(n,e,x,S,s);r[_]=vd(y,M,v,E,m)}return r}};function vd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function pm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function mm(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=vd(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=pm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Fn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ns(e,this.TimeBufferType),this.values=Ns(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ns(t.times,Array),values:Ns(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Yo(t.settings)&&(n.settings={inTangents:Ns(t.settings.inTangents,Array),outTangents:Ns(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ba(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Sa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ma(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ea(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case wr:e=this.InterpolantFactoryMethodDiscrete;break;case oa:e=this.InterpolantFactoryMethodLinear;break;case Jo:e=this.InterpolantFactoryMethodSmooth;break;case gc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wr;case this.InterpolantFactoryMethodLinear:return oa;case this.InterpolantFactoryMethodSmooth:return Jo;case this.InterpolantFactoryMethodBezier:return gc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Yo(this.settings)&&(Mu(this.settings.inTangents,t),Mu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Yo(this.settings)&&(Su(this.settings.inTangents,t),Su(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Jt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Jt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Jt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&sp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Jt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Jo,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let _=0;_!==n;++_){let M=e[u+_];if(M!==e[f+_]||M!==e[d+_]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Yo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Mu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Su(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Fn.prototype.ValueTypeName="";Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=oa;var Yi=class extends Fn{constructor(t,e,n){super(t,e,n)}};Yi.prototype.ValueTypeName="bool";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=wr;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var wa=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}};wa.prototype.ValueTypeName="color";var Ta=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}};Ta.prototype.ValueTypeName="number";var Aa=class extends Xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Gn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Xr=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Aa(this.times,this.values,this.getValueSize(),t)}};Xr.prototype.ValueTypeName="quaternion";Xr.prototype.InterpolantFactoryMethodSmooth=void 0;var Zi=class extends Fn{constructor(t,e,n){super(t,e,n)}};Zi.prototype.ValueTypeName="string";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=wr;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ra=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}};Ra.prototype.ValueTypeName="vector";var Bs={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(bu(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!bu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function bu(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Ca=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],_=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Md=new Ca,Ii=class{constructor(t){this.manager=t!==void 0?t:Md,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ii.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ei={},bc=class extends Error{constructor(t,e){super(t),this.response=e}},Yr=class extends Ii{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Bs.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(Ei[t]!==void 0){Ei[t].push({onLoad:e,onProgress:n,onError:s});return}Ei[t]=[],Ei[t].push({onLoad:e,onProgress:n,onError:s});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Zt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Ei[t],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,_=d!==0,M=0,m=new ReadableStream({start(g){x();function x(){u.read().then(({done:v,value:p})=>{if(v)g.close();else{M+=p.byteLength;let S=new ProgressEvent("progress",{lengthComputable:_,loaded:M,total:d});for(let E=0,y=h.length;E<y;E++){let b=h[E];b.onProgress&&b.onProgress(S)}g.enqueue(p),x()}},v=>{g.error(v)})}}});return new Response(m)}else throw new bc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(_=>d.decode(_))}}}).then(c=>{Bs.add(`file:${t}`,c);let h=Ei[t];delete Ei[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Ei[t];if(h===void 0)throw this.manager.itemError(t),c;delete Ei[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ds=new WeakMap,Ia=class extends Ii{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Bs.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=Ds.get(o);u===void 0&&(u=[],Ds.set(o,u)),u.push({onLoad:e,onError:s})}return o}let a=ks("img");function l(){h(),e&&e(this);let u=Ds.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Ds.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),Bs.remove(`image:${t}`);let f=Ds.get(this)||[];for(let d=0;d<f.length;d++){let _=f[d];_.onError&&_.onError(u)}Ds.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Bs.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var ds=class extends Ii{constructor(t){super(t)}load(t,e,n,s){let r=new fn,o=new Ia(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Pa=class extends Sn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var mc=new ye,Eu=new B,wu=new B,La=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.mapType=Tn,this.map=null,this.mapPass=null,this.matrix=new ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qi,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Eu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Eu),wu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(wu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){mc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(mc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Hs||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(mc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Zo=new B,$o=new Gn,li=new B,Zr=class extends Sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Zo,$o,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zo,$o,li.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Zo,$o,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zo,$o,li.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Gi=new B,Tu=new ht,Au=new ht,vn=class extends Zr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Vs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Mr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vs*2*Math.atan(Math.tan(Mr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z)}getViewSize(t,e){return this.getViewBounds(t,Tu,Au),e.subVectors(Au,Tu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Mr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var $r=class extends Zr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ec=class extends La{constructor(){super(new $r(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Jr=class extends Pa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.target=new Sn,this.shadow=new Ec}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Us=-90,Fs=1,Qs=class extends Sn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new vn(Us,Fs,t,e);s.layers=this.layers,this.add(s);let r=new vn(Us,Fs,t,e);r.layers=this.layers,this.add(r);let o=new vn(Us,Fs,t,e);o.layers=this.layers,this.add(o);let a=new vn(Us,Fs,t,e);a.layers=this.layers,this.add(a);let l=new vn(Us,Fs,t,e);l.layers=this.layers,this.add(l);let c=new vn(Us,Fs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Hs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Na=class extends vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var rh="\\[\\]\\.:\\/",gm=new RegExp("["+rh+"]","g"),oh="[^"+rh+"]",xm="[^"+rh.replace("\\.","")+"]",_m=/((?:WC+[\/:])*)/.source.replace("WC",oh),ym=/(WCOD+)?/.source.replace("WCOD",xm),vm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",oh),Mm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",oh),Sm=new RegExp("^"+_m+ym+vm+Mm+"$"),bm=["material","materials","bones","map"],wc=class{constructor(t,e,n){let s=n||Ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ne=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(gm,"")}static parseTrackName(t){let e=Sm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);bm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Jt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ne.Composite=wc;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var K_=new Float32Array(1);var Tc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}},Ru=new ht,Da=class{constructor(t=new ht(1/0,1/0),e=new ht(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ru.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ru).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}};var Kr=class{constructor(){this.type="ShapePath",this.color=new Gt,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(t,e){return this.currentPath=new ei,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,s){return this.currentPath.quadraticCurveTo(t,e,n,s),this}bezierCurveTo(t,e,n,s,r,o){return this.currentPath.bezierCurveTo(t,e,n,s,r,o),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(){function t(l,c){let h=!1,u=c.length;for(let f=0,d=u-1;f<u;d=f++){let _=c[f],M=c[d];_.y>l.y!=M.y>l.y&&l.x<(M.x-_.x)*(l.y-_.y)/(M.y-_.y)+_.x&&(h=!h)}return h}function e(l,c){let h=c.getCenter(new ht);if(t(h,l))return h;let u=h.y,f=[],d=l.length;for(let _=0;_<d;_++){let M=l[_],m=l[(_+1)%d];if(M.y>u!=m.y>u){let g=M.x+(u-M.y)*(m.x-M.x)/(m.y-M.y);f.push(g)}}return f.length>1&&(f.sort((_,M)=>_-M),h.x=(f[0]+f[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(Zt('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let s=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=hi.area(c);if(h===0)continue;let u=new Da;for(let f=0;f<c.length;f++)u.expandByPoint(c[f]);r.push({subPath:l,points:c,boundingBox:u,interiorPoint:e(c,u),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let u=l-1;u>=0;u--){let f=r[u];if(f.boundingBox.containsBox(c.boundingBox)&&t(c.interiorPoint,f.points)){c.container=f.exclude?f.container:f,h=f.winding,c.winding+=h;break}}s(c.winding)===s(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let o=[],a=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new rn;c.curves=l.subPath.curves,o.push(c),a.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=a.get(l.container);if(!c)continue;let h=new ei;h.curves=l.subPath.curves,c.holes.push(h)}return o}};function ah(i,t,e,n){let s=Em(n);switch(e){case Yc:return i*t;case ka:return i*t/s.components*s.byteLength;case Ga:return i*t/s.components*s.byteLength;case $i:return i*t*2/s.components*s.byteLength;case Va:return i*t*2/s.components*s.byteLength;case Zc:return i*t*3/s.components*s.byteLength;case si:return i*t*4/s.components*s.byteLength;case Wa:return i*t*4/s.components*s.byteLength;case to:case eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case no:case io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xa:case Za:return Math.max(i,16)*Math.max(t,8)/4;case qa:case Ya:return Math.max(i,8)*Math.max(t,8)/2;case $a:case Ja:case Qa:case ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ka:case so:case tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case el:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case il:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case sl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case rl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ol:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case al:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ll:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case cl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case hl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ul:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case dl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case fl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case pl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ml:case gl:case xl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case _l:case yl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ro:case vl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Em(i){switch(i){case Tn:case Vc:return{byteLength:1,components:1};case nr:case Wc:case ii:return{byteLength:2,components:1};case za:case Ha:return{byteLength:2,components:4};case ni:case Ba:case Xn:return{byteLength:4,components:1};case qc:case Xc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Vd(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Pm(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,_)=>d.start-_.start);let f=0;for(let d=1;d<u.length;d++){let _=u[f],M=u[d];M.start<=_.start+_.count+1?_.count=Math.max(_.count,M.start+M.count-_.start):(++f,u[f]=M)}u.length=f+1;for(let d=0,_=u.length;d<_;d++){let M=u[d];i.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Lm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nm=`#ifdef USE_ALPHAHASH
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
#endif`,Dm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Um=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Om=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bm=`#ifdef USE_AOMAP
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
#endif`,zm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hm=`#ifdef USE_BATCHING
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
#endif`,km=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qm=`#ifdef USE_IRIDESCENCE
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
#endif`,Xm=`#ifdef USE_BUMPMAP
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
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,t0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,e0=`#define PI 3.141592653589793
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
} // validated`,n0=`vec3 transformedNormal = objectNormal;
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
#endif`,i0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,s0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,r0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,o0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,a0="gl_FragColor = linearToOutputTexel( gl_FragColor );",l0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,c0=`#ifdef USE_ENVMAP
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
#endif`,h0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,u0=`#ifdef USE_ENVMAP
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
#endif`,d0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,f0=`#ifdef USE_ENVMAP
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
#endif`,p0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,m0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,g0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,x0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_0=`#ifdef USE_GRADIENTMAP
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
}`,y0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,v0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,M0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,S0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,b0=`#ifdef USE_ENVMAP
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
#endif`,E0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,w0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,T0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,A0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,R0=`PhysicalMaterial material;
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
#endif`,C0=`uniform sampler2D dfgLUT;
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
}`,I0=`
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
#endif`,P0=`#if defined( RE_IndirectDiffuse )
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
#endif`,L0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,N0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,D0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,U0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,B0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,z0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,H0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,k0=`#if defined( USE_POINTS_UV )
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
#endif`,G0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,V0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,W0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,q0=`#if defined( USE_MORPHCOLORS )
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
#endif`,X0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y0=`#ifdef USE_MORPHTARGETS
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
#endif`,Z0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,J0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,K0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,t1=`#ifdef USE_NORMALMAP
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
#endif`,e1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,n1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,i1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,s1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,r1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,o1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,a1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,l1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,c1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,h1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,u1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,d1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,f1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,g1=`float getShadowMask() {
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
}`,x1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_1=`#ifdef USE_SKINNING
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
#endif`,y1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,v1=`#ifdef USE_SKINNING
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
#endif`,M1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,S1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,b1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,E1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,w1=`#ifdef USE_TRANSMISSION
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
#endif`,T1=`#ifdef USE_TRANSMISSION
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
#endif`,A1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,P1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,L1=`uniform sampler2D t2D;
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
}`,N1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D1=`uniform float backgroundBlurriness;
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
}`,U1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O1=`#include <common>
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
}`,B1=`#if DEPTH_PACKING == 3200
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
}`,z1=`#define DISTANCE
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
}`,H1=`#define DISTANCE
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
}`,k1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,G1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V1=`uniform float scale;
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
}`,W1=`uniform vec3 diffuse;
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
}`,q1=`#include <common>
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
}`,X1=`uniform vec3 diffuse;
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
}`,Y1=`#define LAMBERT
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
}`,Z1=`#define LAMBERT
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
}`,$1=`#define MATCAP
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
}`,J1=`#define MATCAP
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
}`,K1=`#define NORMAL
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
}`,Q1=`#define NORMAL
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
}`,j1=`#define PHONG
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
}`,tg=`#define PHONG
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
}`,eg=`#define STANDARD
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
}`,ng=`#define STANDARD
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
}`,ig=`#define TOON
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
}`,sg=`#define TOON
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
}`,rg=`uniform float size;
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
}`,og=`uniform vec3 diffuse;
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
}`,ag=`#include <common>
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
}`,lg=`uniform vec3 color;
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
}`,cg=`uniform float rotation;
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
}`,hg=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:Lm,alphahash_pars_fragment:Nm,alphamap_fragment:Dm,alphamap_pars_fragment:Um,alphatest_fragment:Fm,alphatest_pars_fragment:Om,aomap_fragment:Bm,aomap_pars_fragment:zm,batching_pars_vertex:Hm,batching_vertex:km,begin_vertex:Gm,beginnormal_vertex:Vm,bsdfs:Wm,iridescence_fragment:qm,bumpmap_pars_fragment:Xm,clipping_planes_fragment:Ym,clipping_planes_pars_fragment:Zm,clipping_planes_pars_vertex:$m,clipping_planes_vertex:Jm,color_fragment:Km,color_pars_fragment:Qm,color_pars_vertex:jm,color_vertex:t0,common:e0,defaultnormal_vertex:n0,displacementmap_pars_vertex:i0,displacementmap_vertex:s0,emissivemap_fragment:r0,emissivemap_pars_fragment:o0,colorspace_fragment:a0,colorspace_pars_fragment:l0,envmap_fragment:c0,envmap_common_pars_fragment:h0,envmap_pars_fragment:u0,envmap_pars_vertex:d0,envmap_physical_pars_fragment:b0,envmap_vertex:f0,fog_vertex:p0,fog_pars_vertex:m0,fog_fragment:g0,fog_pars_fragment:x0,gradientmap_pars_fragment:_0,lightmap_pars_fragment:y0,lights_lambert_fragment:v0,lights_lambert_pars_fragment:M0,lights_pars_begin:S0,lights_toon_fragment:E0,lights_toon_pars_fragment:w0,lights_phong_fragment:T0,lights_phong_pars_fragment:A0,lights_physical_fragment:R0,lights_physical_pars_fragment:C0,lights_fragment_begin:I0,lights_fragment_maps:P0,lights_fragment_end:L0,lightprobes_pars_fragment:N0,logdepthbuf_fragment:D0,logdepthbuf_pars_fragment:U0,logdepthbuf_pars_vertex:F0,logdepthbuf_vertex:O0,map_fragment:B0,map_pars_fragment:z0,map_particle_fragment:H0,map_particle_pars_fragment:k0,metalnessmap_fragment:G0,metalnessmap_pars_fragment:V0,morphinstance_vertex:W0,morphcolor_vertex:q0,morphnormal_vertex:X0,morphtarget_pars_vertex:Y0,morphtarget_vertex:Z0,normal_fragment_begin:$0,normal_fragment_maps:J0,normal_pars_fragment:K0,normal_pars_vertex:Q0,normal_vertex:j0,normalmap_pars_fragment:t1,clearcoat_normal_fragment_begin:e1,clearcoat_normal_fragment_maps:n1,clearcoat_pars_fragment:i1,iridescence_pars_fragment:s1,opaque_fragment:r1,packing:o1,premultiplied_alpha_fragment:a1,project_vertex:l1,dithering_fragment:c1,dithering_pars_fragment:h1,roughnessmap_fragment:u1,roughnessmap_pars_fragment:d1,shadowmap_pars_fragment:f1,shadowmap_pars_vertex:p1,shadowmap_vertex:m1,shadowmask_pars_fragment:g1,skinbase_vertex:x1,skinning_pars_vertex:_1,skinning_vertex:y1,skinnormal_vertex:v1,specularmap_fragment:M1,specularmap_pars_fragment:S1,tonemapping_fragment:b1,tonemapping_pars_fragment:E1,transmission_fragment:w1,transmission_pars_fragment:T1,uv_pars_fragment:A1,uv_pars_vertex:R1,uv_vertex:C1,worldpos_vertex:I1,background_vert:P1,background_frag:L1,backgroundCube_vert:N1,backgroundCube_frag:D1,cube_vert:U1,cube_frag:F1,depth_vert:O1,depth_frag:B1,distance_vert:z1,distance_frag:H1,equirect_vert:k1,equirect_frag:G1,linedashed_vert:V1,linedashed_frag:W1,meshbasic_vert:q1,meshbasic_frag:X1,meshlambert_vert:Y1,meshlambert_frag:Z1,meshmatcap_vert:$1,meshmatcap_frag:J1,meshnormal_vert:K1,meshnormal_frag:Q1,meshphong_vert:j1,meshphong_frag:tg,meshphysical_vert:eg,meshphysical_frag:ng,meshtoon_vert:ig,meshtoon_frag:sg,points_vert:rg,points_frag:og,shadow_vert:ag,shadow_frag:lg,sprite_vert:cg,sprite_frag:hg},Pt={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},mi={basic:{uniforms:gn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:gn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Gt(0)},envMapIntensity:{value:1}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:gn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:gn([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:gn([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:gn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:gn([Pt.points,Pt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:gn([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:gn([Pt.common,Pt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:gn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:gn([Pt.sprite,Pt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distance:{uniforms:gn([Pt.common,Pt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distance_vert,fragmentShader:ee.distance_frag},shadow:{uniforms:gn([Pt.lights,Pt.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};mi.physical={uniforms:gn([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var bl={r:0,b:0,g:0},ug=new ye,Wd=new Kt;Wd.set(-1,0,0,0,1,0,0,0,1);function dg(i,t,e,n,s,r){let o=new Gt(0),a=s===!0?0:1,l,c,h=null,u=0,f=null;function d(x){let v=x.isScene===!0?x.background:null;if(v&&v.isTexture){let p=x.backgroundBlurriness>0;v=t.get(v,p)}return v}function _(x){let v=!1,p=d(x);p===null?m(o,a):p&&p.isColor&&(m(p,1),v=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(x,v){let p=d(v);p&&p.isCubeTexture?(c===void 0&&(c=new fe(new De(1,1,1),new Wn({name:"BackgroundCubeMaterial",uniforms:_s(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,E,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ug.makeRotationFromEuler(v.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Wd),c.material.toneMapped=ge.getTransfer(p.colorSpace)!==be,(h!==p||u!==p.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=p,u=p.version,f=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new fe(new Ae(2,2),new Wn({name:"BackgroundMaterial",uniforms:_s(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ge.getTransfer(p.colorSpace)!==be,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||u!==p.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=p,u=p.version,f=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,v){x.getRGB(bl,sh(i)),e.buffers.color.setClear(bl.r,bl.g,bl.b,v,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,v=1){o.set(x),a=v,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,m(o,a)},render:_,addToRenderList:M,dispose:g}}function fg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(I,P,D,C,N){let U=!1,O=u(I,C,D,P);r!==O&&(r=O,c(r.object)),U=d(I,C,D,N),U&&_(I,C,D,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,p(I,P,D,C),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function u(I,P,D,C){let N=C.wireframe===!0,U=n[P.id];U===void 0&&(U={},n[P.id]=U);let O=I.isInstancedMesh===!0?I.id:0,V=U[O];V===void 0&&(V={},U[O]=V);let k=V[D.id];k===void 0&&(k={},V[D.id]=k);let Y=k[N];return Y===void 0&&(Y=f(l()),k[N]=Y),Y}function f(I){let P=[],D=[],C=[];for(let N=0;N<e;N++)P[N]=0,D[N]=0,C[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:D,attributeDivisors:C,object:I,attributes:{},index:null}}function d(I,P,D,C){let N=r.attributes,U=P.attributes,O=0,V=D.getAttributes();for(let k in V)if(V[k].location>=0){let Z=N[k],at=U[k];if(at===void 0&&(k==="instanceMatrix"&&I.instanceMatrix&&(at=I.instanceMatrix),k==="instanceColor"&&I.instanceColor&&(at=I.instanceColor)),Z===void 0||Z.attribute!==at||at&&Z.data!==at.data)return!0;O++}return r.attributesNum!==O||r.index!==C}function _(I,P,D,C){let N={},U=P.attributes,O=0,V=D.getAttributes();for(let k in V)if(V[k].location>=0){let Z=U[k];Z===void 0&&(k==="instanceMatrix"&&I.instanceMatrix&&(Z=I.instanceMatrix),k==="instanceColor"&&I.instanceColor&&(Z=I.instanceColor));let at={};at.attribute=Z,Z&&Z.data&&(at.data=Z.data),N[k]=at,O++}r.attributes=N,r.attributesNum=O,r.index=C}function M(){let I=r.newAttributes;for(let P=0,D=I.length;P<D;P++)I[P]=0}function m(I){g(I,0)}function g(I,P){let D=r.newAttributes,C=r.enabledAttributes,N=r.attributeDivisors;D[I]=1,C[I]===0&&(i.enableVertexAttribArray(I),C[I]=1),N[I]!==P&&(i.vertexAttribDivisor(I,P),N[I]=P)}function x(){let I=r.newAttributes,P=r.enabledAttributes;for(let D=0,C=P.length;D<C;D++)P[D]!==I[D]&&(i.disableVertexAttribArray(D),P[D]=0)}function v(I,P,D,C,N,U,O){O===!0?i.vertexAttribIPointer(I,P,D,N,U):i.vertexAttribPointer(I,P,D,C,N,U)}function p(I,P,D,C){M();let N=C.attributes,U=D.getAttributes(),O=P.defaultAttributeValues;for(let V in U){let k=U[V];if(k.location>=0){let Y=N[V];if(Y===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&(Y=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&(Y=I.instanceColor)),Y!==void 0){let Z=Y.normalized,at=Y.itemSize,ut=t.get(Y);if(ut===void 0)continue;let q=ut.buffer,lt=ut.type,st=ut.bytesPerElement,ft=lt===i.INT||lt===i.UNSIGNED_INT||Y.gpuType===Ba;if(Y.isInterleavedBufferAttribute){let ct=Y.data,Ut=ct.isInterleavedBuffer===!0?ct.stride:ct.itemSize,de=Y.offset;if(ct.isInstancedInterleavedBuffer||ct.isInstancedBufferAttribute){for(let zt=0;zt<k.locationSize;zt++)g(k.location+zt,ct.meshPerAttribute);I.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let zt=0;zt<k.locationSize;zt++)m(k.location+zt);i.bindBuffer(i.ARRAY_BUFFER,q);for(let zt=0;zt<k.locationSize;zt++)v(k.location+zt,at/k.locationSize,lt,Z,Ut*st,(de+at/k.locationSize*zt)*st,ft)}else{if(Y.isInstancedBufferAttribute){for(let ct=0;ct<k.locationSize;ct++)g(k.location+ct,Y.meshPerAttribute);I.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ct=0;ct<k.locationSize;ct++)m(k.location+ct);i.bindBuffer(i.ARRAY_BUFFER,q);for(let ct=0;ct<k.locationSize;ct++)v(k.location+ct,at/k.locationSize,lt,Z,at*st,at/k.locationSize*ct*st,ft)}}else if(O!==void 0){let Z=O[V];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(k.location,Z);break;case 3:i.vertexAttrib3fv(k.location,Z);break;case 4:i.vertexAttrib4fv(k.location,Z);break;default:i.vertexAttrib1fv(k.location,Z)}}}}x()}function S(){A();for(let I in n){let P=n[I];for(let D in P){let C=P[D];for(let N in C){let U=C[N];for(let O in U)h(U[O].object),delete U[O];delete C[N]}}delete n[I]}}function E(I){if(n[I.id]===void 0)return;let P=n[I.id];for(let D in P){let C=P[D];for(let N in C){let U=C[N];for(let O in U)h(U[O].object),delete U[O];delete C[N]}}delete n[I.id]}function y(I){for(let P in n){let D=n[P];for(let C in D){let N=D[C];if(N[I.id]===void 0)continue;let U=N[I.id];for(let O in U)h(U[O].object),delete U[O];delete N[I.id]}}}function b(I){for(let P in n){let D=n[P],C=I.isInstancedMesh===!0?I.id:0,N=D[C];if(N!==void 0){for(let U in N){let O=N[U];for(let V in O)h(O[V].object),delete O[V];delete N[U]}delete D[C],Object.keys(D).length===0&&delete n[P]}}}function A(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:T,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfObject:b,releaseStatesOfProgram:y,initAttributes:M,enableAttribute:m,disableUnusedAttributes:x}}function pg(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function mg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){return!(y!==si&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let b=y===ii&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==Tn&&y!==Xn&&!b&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),p=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:p,maxSamples:S,samples:E}}function gg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new jn,a=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let _=u.clippingPlanes,M=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||_===null||_.length===0||r&&!m)r?h(null):c();else{let x=r?0:n,v=x*4,p=g.clippingState||null;l.value=p,p=h(_,f,v,d);for(let S=0;S!==v;++S)p[S]=e[S];g.clippingState=p,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,_){let M=u!==null?u.length:0,m=null;if(M!==0){if(m=l.value,_!==!0||m===null){let g=d+M*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<g)&&(m=new Float32Array(g));for(let v=0,p=d;v!==M;++v,p+=4)o.copy(u[v]).applyMatrix4(x,a),o.normal.toArray(m,p),m[p+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,m}}var lo=class extends Dn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Nr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new De(5,5,5),r=new Wn({name:"CubemapFromEquirect",uniforms:_s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ke,blending:fs});r.uniforms.tEquirect.value=e;let o=new fe(s,r),a=e.minFilter;return e.minFilter===Pi&&(e.minFilter=Mn),new Qs(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Sd=256,xg=3,_g=20,qd=256,Xd=16,yg=3,vg=new B,Mg=new Gt,rr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Qs(1,10,null),this._boxMesh=new fe(new De(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=vg}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,_=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(Mg));let m=new Qs(n,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=_,t.background=M,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ed(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Sd,eh(t))}_fromTexture(t,e){t.mapping===ms||t.mapping===er?this._setSize(t.image.length===0?Sd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=bd(t,!1,!1),n=Math.log2(t)-xg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=bd(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ms||t.mapping===er?(this._cubemapMaterial===null&&(this._cubemapMaterial=wd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ed()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Sg(),this._integrationMaterial=bg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Xd);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-yg)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(qd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Eg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function bd(i,t,e){return new lo(i,{minFilter:Pi,generateMipmaps:t,type:ii,colorSpace:Tr,depthBuffer:e})}function co(i,t,e){return new Wn({name:i,uniforms:t,vertexShader:ee.cube_vert,fragmentShader:e,side:ke,blending:fs,depthTest:!1,depthWrite:!1})}function Sg(){return co("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qd}u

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
	`)}function bg(){return co("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Xd}},`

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
	`)}function Eg(){return co("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_g}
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
	`)}function Ed(){return co("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function wd(){return co("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function wg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Ua||d===Fa)if(t.has(f)){let _=t.get(f).texture;return a(_,f.mapping)}else{let _=f.image;if(_&&_.height>0){let M=new lo(_.height);return M.fromEquirectangularTexture(i,f),t.set(f,M),f.addEventListener("dispose",c),a(M.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,_=d===Ua||d===Fa,M=d===ms||d===er;if(_||M){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new rr(i)),m=_?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let x=f.image;return _&&x&&x.height>0||M&&x&&l(x)?(n===null&&(n=new rr(i)),m=_?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,d){return d===Ua?f.mapping=ms:d===Fa&&(f.mapping=er),f}function l(f){let d=0,_=6;for(let M=0;M<_;M++)f[M]!==void 0&&d++;return d===_}function c(f){let d=f.target;d.removeEventListener("dispose",c);let _=t.get(d);_!==void 0&&(t.delete(d),_.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let _=e.get(d);_!==void 0&&(e.delete(d),_.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Tg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&as("WebGLRenderer: "+n+" extension not supported."),s}}}function Ag(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(_=>delete s[_]);function a(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let m in _.attributes)t.remove(_.attributes[m]);_.removeEventListener("dispose",a),delete s[_.id],o.unregister(_);let M=r.get(_);M&&(t.remove(M),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,M){return s[M.id]!==void 0||(M.addEventListener("dispose",a),s[M.id]=new WeakRef(M),o.register(M,M.id,M),e.memory.geometries++),M}function h(_){let M=_.attributes;for(let m in M)t.update(M[m],i.ARRAY_BUFFER)}function u(_){let M=_.index,m=_.attributes.position,g=0;if(m===void 0)return;let x=M!==null?M.array.length:m.array.length/3-1,v=m.count>=65535?Pr:Ir,p=new v(Math.ceil(x/3)*6,1),S=p.array;if(M!==null){let y=M.array;g=M.version;for(let b=0,A=0;b<x;b+=3){let T=y[b+0],I=y[b+1],P=y[b+2];S[A++]=T,S[A++]=I,S[A++]=I,S[A++]=P,S[A++]=P,S[A++]=T}}else{g=m.version;for(let y=0,b=0;y<x;y+=3){let A=y+0,T=y+1,I=y+2;S[b++]=A,S[b++]=T,S[b++]=T,S[b++]=I,S[b++]=I,S[b++]=A}}p.version=g;let E=r.get(_);E&&t.remove(E),r.set(_,p)}function f(_){let M=r.get(_);if(M){let m=_.index;m!==null&&M.version<m.version&&u(_)}else u(_);return r.get(_)}function d(){for(let _ in s){let M=s[_].deref();M!==void 0&&l(M)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function Rg(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*o,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let M=0;for(let m=0;m<d;m++)M+=f[m];e.update(M,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Cg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Jt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ig(i,t,e){let n=new WeakMap,s=new Pe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let A=function(){y.dispose(),n.delete(a),a.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],v=0;d===!0&&(v=1),_===!0&&(v=2),M===!0&&(v=3);let p=a.attributes.position.count*v,S=1;p>t.maxTextureSize&&(S=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let E=new Float32Array(p*S*4*u),y=new Rr(E,p,S,u);y.type=Xn,y.needsUpdate=!0;let b=v*4;for(let T=0;T<u;T++){let I=m[T],P=g[T],D=x[T],C=p*S*4*T;for(let N=0;N<I.count;N++){let U=N*b;d===!0&&(s.fromBufferAttribute(I,N),E[C+U+0]=s.x,E[C+U+1]=s.y,E[C+U+2]=s.z,E[C+U+3]=0),_===!0&&(s.fromBufferAttribute(P,N),E[C+U+4]=s.x,E[C+U+5]=s.y,E[C+U+6]=s.z,E[C+U+7]=0),M===!0&&(s.fromBufferAttribute(D,N),E[C+U+8]=s.x,E[C+U+9]=s.y,E[C+U+10]=s.z,E[C+U+11]=D.itemSize===4?s.w:1)}}f={count:u,texture:y,size:new ht(p,S)},n.set(a,f),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let M=0;M<c.length;M++)d+=c[M];let _=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Pg(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Lg={[Uc]:"LINEAR_TONE_MAPPING",[Fc]:"REINHARD_TONE_MAPPING",[Oc]:"CINEON_TONE_MAPPING",[Bc]:"ACES_FILMIC_TONE_MAPPING",[Hc]:"AGX_TONE_MAPPING",[kc]:"NEUTRAL_TONE_MAPPING",[zc]:"CUSTOM_TONE_MAPPING"};function Ng(i,t,e,n,s,r){let o=new Dn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new He;h.setAttribute("position",new ie([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ie([0,2,0,0,2,0],2));let u=new _a({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new fe(h,u),d=new $r(-1,1,1,-1,0,1),_=null,M=null,m=!1,g,x=null,v=[],p=!1;this.setSize=function(S,E){o.setSize(S,E),a!==null&&a.setSize(S,E),l!==null&&l.setSize(S,E);for(let y=0;y<v.length;y++){let b=v[y];b.setSize&&b.setSize(S,E)}},this.setEffects=function(S){v=S,p=v.length>0&&v[0].isRenderPass===!0;let E=o.width,y=o.height;v.length>0&&a===null&&(a=new Dn(E,y,{type:ii,depthBuffer:!1,stencilBuffer:!1}),l=new Dn(E,y,{type:ii,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&v.some(A=>A.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new Ri(E,y),r===!0&&(c.format=Li,c.type=gs)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let A=0;A<v.length;A++){let T=v[A];T.setSize&&T.setSize(E,y),b&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(S,E){if(m||S.toneMapping===qn&&v.length===0)return!1;if(x=E,E!==null){let y=E.width,b=E.height;(o.width!==y||o.height!==b)&&this.setSize(y,b)}return p===!1&&S.setRenderTarget(o),g=S.toneMapping,S.toneMapping=qn,!0},this.hasRenderPass=function(){return p},this.end=function(S,E){S.toneMapping=g,m=!0;let y=o,b=a;for(let A=0;A<v.length;A++){let T=v[A];T.enabled!==!1&&(T.render(S,b,y,E),T.needsSwap!==!1&&(y=b,b=b===a?l:a))}if(_!==S.outputColorSpace||M!==S.toneMapping){_=S.outputColorSpace,M=S.toneMapping,u.defines={},ge.getTransfer(_)===be&&(u.defines.SRGB_TRANSFER="");let A=Lg[M];A&&(u.defines[A]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=y.texture,S.setRenderTarget(x),S.render(f,d),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Yd=new fn,Zd=new Ri(1,1),$d=new Dr(1),Jd=new Rr,Kd=new ca,Qd=new Nr,Td=[],Ad=[],Rd=new Float32Array(16),Cd=new Float32Array(9),Id=new Float32Array(4);function or(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Td[s];if(r===void 0&&(r=new Float32Array(s),Td[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ze(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function $e(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Tl(i,t){let e=Ad[t];e===void 0&&(e=new Int32Array(t),Ad[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Dg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2fv(this.addr,t),$e(e,t)}}function Fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;i.uniform3fv(this.addr,t),$e(e,t)}}function Og(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4fv(this.addr,t),$e(e,t)}}function Bg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),$e(e,t)}else{if(Ze(e,n))return;Id.set(n),i.uniformMatrix2fv(this.addr,!1,Id),$e(e,n)}}function zg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),$e(e,t)}else{if(Ze(e,n))return;Cd.set(n),i.uniformMatrix3fv(this.addr,!1,Cd),$e(e,n)}}function Hg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),$e(e,t)}else{if(Ze(e,n))return;Rd.set(n),i.uniformMatrix4fv(this.addr,!1,Rd),$e(e,n)}}function kg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Gg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2iv(this.addr,t),$e(e,t)}}function Vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;i.uniform3iv(this.addr,t),$e(e,t)}}function Wg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4iv(this.addr,t),$e(e,t)}}function qg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Xg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2uiv(this.addr,t),$e(e,t)}}function Yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;i.uniform3uiv(this.addr,t),$e(e,t)}}function Zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4uiv(this.addr,t),$e(e,t)}}function Al(i){return i.version===0&&(i.compareFunction=Kc,i.needsUpdate=!0),i}function $g(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Al(Zd):r=Yd,e.setTexture2D(t||r,s)}function Jg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Kd,s)}function Kg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Al($d):r=Qd,e.setTextureCube(t||r,s)}function Qg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Jd,s)}function jg(i){switch(i){case 5126:return Dg;case 35664:return Ug;case 35665:return Fg;case 35666:return Og;case 35674:return Bg;case 35675:return zg;case 35676:return Hg;case 5124:case 35670:return kg;case 35667:case 35671:return Gg;case 35668:case 35672:return Vg;case 35669:case 35673:return Wg;case 5125:return qg;case 36294:return Xg;case 36295:return Yg;case 36296:return Zg;case 35678:case 36198:case 36298:case 36306:case 35682:return $g;case 35679:case 36299:case 36307:return Jg;case 35680:case 36300:case 36308:case 36293:return Kg;case 36289:case 36303:case 36311:case 36292:return Qg}}function tx(i,t){i.uniform1fv(this.addr,t)}function ex(i,t){let e=or(t,this.size,2);i.uniform2fv(this.addr,e)}function nx(i,t){let e=or(t,this.size,3);i.uniform3fv(this.addr,e)}function ix(i,t){let e=or(t,this.size,4);i.uniform4fv(this.addr,e)}function sx(i,t){let e=or(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function rx(i,t){let e=or(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ox(i,t){let e=or(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ax(i,t){i.uniform1iv(this.addr,t)}function lx(i,t){i.uniform2iv(this.addr,t)}function cx(i,t){i.uniform3iv(this.addr,t)}function hx(i,t){i.uniform4iv(this.addr,t)}function ux(i,t){i.uniform1uiv(this.addr,t)}function dx(i,t){i.uniform2uiv(this.addr,t)}function fx(i,t){i.uniform3uiv(this.addr,t)}function px(i,t){i.uniform4uiv(this.addr,t)}function mx(i,t,e){let n=this.cache,s=t.length,r=Tl(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Al(Zd):o=Yd;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function gx(i,t,e){let n=this.cache,s=t.length,r=Tl(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Kd,r[o])}function xx(i,t,e){let n=this.cache,s=t.length,r=Tl(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Al($d):o=Qd;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function _x(i,t,e){let n=this.cache,s=t.length,r=Tl(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Jd,r[o])}function yx(i){switch(i){case 5126:return tx;case 35664:return ex;case 35665:return nx;case 35666:return ix;case 35674:return sx;case 35675:return rx;case 35676:return ox;case 5124:case 35670:return ax;case 35667:case 35671:return lx;case 35668:case 35672:return cx;case 35669:case 35673:return hx;case 5125:return ux;case 36294:return dx;case 36295:return fx;case 36296:return px;case 35678:case 36198:case 36298:case 36306:case 35682:return mx;case 35679:case 36299:case 36307:return gx;case 35680:case 36300:case 36308:case 36293:return xx;case 36289:case 36303:case 36311:case 36292:return _x}}var hh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=jg(e.type)}},uh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=yx(e.type)}},dh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},lh=/(\w+)(\])?(\[|\.)?/g;function Pd(i,t){i.seq.push(t),i.map[t.id]=t}function vx(i,t,e){let n=i.name,s=n.length;for(lh.lastIndex=0;;){let r=lh.exec(n),o=lh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Pd(e,c===void 0?new hh(a,i,t):new uh(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new dh(a),Pd(e,u)),e=u}}}var sr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);vx(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Ld(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Mx=37297,Sx=0;function bx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Nd=new Kt;function Ex(i){ge._getMatrix(Nd,ge.workingColorSpace,i);let t=`mat3( ${Nd.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(i)){case Ar:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return Zt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Dd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+bx(i.getShaderSource(t),a)}else return r}function wx(i,t){let e=Ex(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Tx={[Uc]:"Linear",[Fc]:"Reinhard",[Oc]:"Cineon",[Bc]:"ACESFilmic",[Hc]:"AgX",[kc]:"Neutral",[zc]:"Custom"};function Ax(i,t){let e=Tx[t];return e===void 0?(Zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var El=new B;function Rx(){ge.getLuminanceCoefficients(El);let i=El.x.toFixed(4),t=El.y.toFixed(4),e=El.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ao).join(`
`)}function Ix(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Px(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ao(i){return i!==""}function Ud(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Fd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Lx=/^[ \t]*#include +<([\w\d./]+)>/gm;function fh(i){return i.replace(Lx,Nx)}function Nx(i,t){let e=ee[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return fh(e)}var Dx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Od(i){return i.replace(Dx,Ux)}function Ux(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Fx={[Qr]:"SHADOWMAP_TYPE_PCF",[js]:"SHADOWMAP_TYPE_VSM"};function Ox(i){return Fx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Bx={[er]:"ENVMAP_MODE_REFRACTION"};function zx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Bx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Hx={[Dc]:"ENVMAP_BLENDING_MULTIPLY",[Ju]:"ENVMAP_BLENDING_MIX",[Ku]:"ENVMAP_BLENDING_ADD"};function kx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Hx[i.combine]||"ENVMAP_BLENDING_NONE"}function Gx(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Ox(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=zx(e),u=kx(e),f=Cx(e),d=Ix(r),_=s.createProgram(),M,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ao).join(`
`),M.length>0&&(M+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ao).join(`
`),m.length>0&&(m+=`
`)):(M=[Bd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ao).join(`
`),m=[Bd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qn?"#define TONE_MAPPING":"",e.toneMapping!==qn?ee.tonemapping_pars_fragment:"",e.toneMapping!==qn?Ax("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,wx("linearToOutputTexel",e.outputColorSpace),Rx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ao).join(`
`)),o=fh(o),o=Ud(o,e),o=Fd(o,e),a=fh(a),a=Ud(a,e),a=Fd(a,e),o=Od(o),a=Od(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,M=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,m=["#define varying in",e.glslVersion===Qc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Qc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=g+M+o,v=g+m+a,p=Ld(s,s.VERTEX_SHADER,x),S=Ld(s,s.FRAGMENT_SHADER,v);s.attachShader(_,p),s.attachShader(_,S),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function E(T){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(_)||"",P=s.getShaderInfoLog(p)||"",D=s.getShaderInfoLog(S)||"",C=I.trim(),N=P.trim(),U=D.trim(),O=!0,V=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,p,S);else{let k=Dd(s,p,"vertex"),Y=Dd(s,S,"fragment");Jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+C+`
`+k+`
`+Y)}else C!==""?Zt("WebGLProgram: Program Info Log:",C):(N===""||U==="")&&(V=!1);V&&(T.diagnostics={runnable:O,programLog:C,vertexShader:{log:N,prefix:M},fragmentShader:{log:U,prefix:m}})}s.deleteShader(p),s.deleteShader(S),y=new sr(s,_),b=Px(s,_)}let y;this.getUniforms=function(){return y===void 0&&E(this),y};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(_,Mx)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Sx++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=p,this.fragmentShader=S,this}var Vx=0,ph=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new mh(t),e.set(t,n)),n}},mh=class{constructor(t){this.id=Vx++,this.code=t,this.usedTimes=0}};function Wx(i){return i===$i||i===so||i===ro}function qx(i,t,e,n,s,r){let o=new Cr,a=new ph,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(y){return l.add(y),y===0?"uv":`uv${y}`}function _(y,b,A,T,I,P){let D=T.fog,C=I.geometry,N=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?T.environment:null,U=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,O=t.get(y.envMap||N,U),V=f[y.type],k=n.precision;y.precision!==null&&(k=n.getMaxPrecision(y.precision),k!==y.precision&&Zt("WebGLProgram.getParameters:",y.precision,"not supported, using",k,"instead."));let Y=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,Z=Y!==void 0?Y.length:0,at=0;C.morphAttributes.position!==void 0&&(at=1),C.morphAttributes.normal!==void 0&&(at=2),C.morphAttributes.color!==void 0&&(at=3);let ut,q,lt,st;if(V){let It=mi[V];ut=It.vertexShader,q=It.fragmentShader}else{ut=y.vertexShader,q=y.fragmentShader;let It=a.getVertexShaderStage(y),Ee=a.getFragmentShaderStage(y);a.update(y,It,Ee),lt=It.id,st=Ee.id}let ft=i.getRenderTarget(),ct=i.state.buffers.depth.getReversed(),Ut=I.isInstancedMesh===!0,de=I.isBatchedMesh===!0,zt=!!y.map,Yt=!!y.matcap,jt=!!O,rt=jt&&O.isPMREMTexture===!0,bt=!!y.aoMap,Mt=!!y.lightMap,Nt=!!y.bumpMap&&y.wireframe===!1,Rt=!!y.normalMap,Qt=!!y.displacementMap,Ht=!!y.emissiveMap,ce=!!y.metalnessMap,he=!!y.roughnessMap,xe=y.anisotropy>0,H=y.clearcoat>0,ze=y.diffuseRoughness>0,tt=y.dispersion>0,pt=y.retroreflectivity>0,Q=y.iridescence>0,dt=y.sheen>0,Et=y.transmission>0,Dt=xe&&!!y.anisotropyMap,L=H&&!!y.clearcoatMap,w=H&&!!y.clearcoatNormalMap,G=H&&!!y.clearcoatRoughnessMap,ot=ze&&!!y.diffuseRoughnessMap,nt=Q&&!!y.iridescenceMap,xt=Q&&!!y.iridescenceThicknessMap,gt=dt&&!!y.sheenColorMap,K=dt&&!!y.sheenRoughnessMap,j=!!y.specularMap,mt=!!y.specularColorMap,F=!!y.specularIntensityMap,it=Et&&!!y.transmissionMap,et=Et&&!!y.thicknessMap,wt=!!y.gradientMap,yt=!!y.alphaMap,Tt=y.alphaTest>0,Vt=!!y.alphaHash,oe=!!y.extensions,_t=qn;y.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(_t=i.toneMapping);let Xt=rt?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,ne={shaderID:V,shaderType:y.type,shaderName:y.name,vertexShader:ut,fragmentShader:q,defines:y.defines,customVertexShaderID:lt,customFragmentShaderID:st,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:k,batching:de,batchingColor:de&&I._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&I.instanceColor!==null,instancingMorph:Ut&&I.morphTexture!==null,outputColorSpace:ft===null?i.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:ge.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:zt,matcap:Yt,envMap:jt,envMapMode:jt&&O.mapping,envMapPMREM:rt,envMapMaxLod:rt?Xt.length-1:null,envMapSize:rt?Xt[0].width:null,aoMap:bt,lightMap:Mt,bumpMap:Nt,normalMap:Rt,displacementMap:Qt,emissiveMap:Ht,normalMapObjectSpace:Rt&&y.normalMapType===td,normalMapTangentSpace:Rt&&y.normalMapType===Ml,packedNormalMap:Rt&&y.normalMapType===Ml&&Wx(y.normalMap.format),metalnessMap:ce,roughnessMap:he,anisotropy:xe,anisotropyMap:Dt,clearcoat:H,clearcoatMap:L,clearcoatNormalMap:w,clearcoatRoughnessMap:G,diffuseRoughness:ze,diffuseRoughnessMap:ot,dispersion:tt,retroreflection:pt,iridescence:Q,iridescenceMap:nt,iridescenceThicknessMap:xt,sheen:dt,sheenColorMap:gt,sheenRoughnessMap:K,specularMap:j,specularColorMap:mt,specularIntensityMap:F,transmission:Et,transmissionMap:it,thicknessMap:et,gradientMap:wt,opaque:y.transparent===!1&&y.blending===tr&&y.alphaToCoverage===!1,alphaMap:yt,alphaTest:Tt,alphaHash:Vt,combine:y.combine,mapUv:zt&&d(y.map.channel),aoMapUv:bt&&d(y.aoMap.channel),lightMapUv:Mt&&d(y.lightMap.channel),bumpMapUv:Nt&&d(y.bumpMap.channel),normalMapUv:Rt&&d(y.normalMap.channel),displacementMapUv:Qt&&d(y.displacementMap.channel),emissiveMapUv:Ht&&d(y.emissiveMap.channel),metalnessMapUv:ce&&d(y.metalnessMap.channel),roughnessMapUv:he&&d(y.roughnessMap.channel),anisotropyMapUv:Dt&&d(y.anisotropyMap.channel),clearcoatMapUv:L&&d(y.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&d(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&d(y.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&d(y.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&d(y.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&d(y.sheenColorMap.channel),sheenRoughnessMapUv:K&&d(y.sheenRoughnessMap.channel),specularMapUv:j&&d(y.specularMap.channel),specularColorMapUv:mt&&d(y.specularColorMap.channel),specularIntensityMapUv:F&&d(y.specularIntensityMap.channel),transmissionMapUv:it&&d(y.transmissionMap.channel),thicknessMapUv:et&&d(y.thicknessMap.channel),alphaMapUv:yt&&d(y.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(Rt||xe),vertexNormals:!!C.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!C.attributes.uv&&(zt||yt),fog:!!D,useFog:y.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||C.attributes.normal===void 0&&Rt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ct,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:at,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:P.filter(It=>It.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:_t,decodeVideoTexture:zt&&y.map.isVideoTexture===!0&&ge.getTransfer(y.map.colorSpace)===be,decodeVideoTextureEmissive:Ht&&y.emissiveMap.isVideoTexture===!0&&ge.getTransfer(y.emissiveMap.colorSpace)===be,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ge,flipSided:y.side===ke,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:oe&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(oe&&y.extensions.multiDraw===!0||de)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ne.vertexUv1s=l.has(1),ne.vertexUv2s=l.has(2),ne.vertexUv3s=l.has(3),l.clear(),ne}function M(y){let b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(let A in y.defines)b.push(A),b.push(y.defines[A]);return y.isRawShaderMaterial===!1&&(m(b,y),g(b,y),b.push(i.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function m(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapPMREM),y.push(b.envMapMaxLod),y.push(b.envMapSize),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.diffuseRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.numSunLights),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numSunLightShadows),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.numLightProbeGrids),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function g(y,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function x(y){let b=f[y.type],A;if(b){let T=mi[b];A=yd.clone(T.uniforms)}else A=y.uniforms;return A}function v(y,b){let A=h.get(b);return A!==void 0?++A.usedTimes:(A=new Gx(i,b,y,s),c.push(A),h.set(b,A)),A}function p(y){if(--y.usedTimes===0){let b=c.indexOf(y);c[b]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function S(y){a.remove(y)}function E(){a.dispose()}return{getParameters:_,getProgramCacheKey:M,getUniforms:x,acquireProgram:v,releaseProgram:p,releaseShaderCache:S,programs:c,dispose:E}}function Xx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Yx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function zd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Hd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,_,M,m,g){let x=i[t];return x===void 0?(x={id:f.id,object:f,geometry:d,material:_,materialVariant:o(f),groupOrder:M,renderOrder:f.renderOrder,z:m,group:g},i[t]=x):(x.id=f.id,x.object=f,x.geometry=d,x.material=_,x.materialVariant=o(f),x.groupOrder=M,x.renderOrder=f.renderOrder,x.z=m,x.group=g),t++,x}function l(f,d,_,M,m,g,x){x.reversedDepth===!0&&(m=-m);let v=a(f,d,_,M,m,g);_.transmission>0?n.push(v):_.transparent===!0?s.push(v):e.push(v)}function c(f,d,_,M,m,g){let x=a(f,d,_,M,m,g);_.transmission>0?n.unshift(x):_.transparent===!0?s.unshift(x):e.unshift(x)}function h(f,d){e.length>1&&e.sort(f||Yx),n.length>1&&n.sort(d||zd),s.length>1&&s.sort(d||zd)}function u(){for(let f=t,d=i.length;f<d;f++){let _=i[f];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Zx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Hd,i.set(n,[o])):s>=r.length?(o=new Hd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function $x(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new Gt};break;case"SpotLight":e={position:new B,direction:new B,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function Jx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Kx=0;function Qx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function jx(i){let t=new $x,e=Jx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);let s=new B,r=new ye,o=new ye;function a(c){let h=0,u=0,f=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let d=0,_=0,M=0,m=0,g=0,x=0,v=0,p=0,S=0,E=0,y=0,b=0,A=0,T=0;c.sort(Qx);for(let P=0,D=c.length;P<D;P++){let C=c[P],N=C.color,U=C.intensity,O=C.distance,V=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===$i?V=C.shadow.map.texture:V=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=N.r*U,u+=N.g*U,f+=N.b*U;else if(C.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(C.sh.coefficients[k],U);T++}else if(C.isSunLight){let k=t.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Y=C.shadow,Z=e.get(C);Z.shadowIntensity=Y.intensity,Z.shadowBias=Y.bias,Z.shadowNormalBias=Y.normalBias,Z.shadowRadius=Y.radius,Z.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[_]=Z,n.sunShadowMap[_]=V;let at=Y.getViewportCount();for(let ut=0;ut<at;ut++)n.sunShadowMatrix[M+ut]=Y.getMatrix(ut),n.sunShadowCascade[M+ut]=Y._cascadeData[ut];M+=at,_++}n.sun[d]=k,d++}else if(C.isDirectionalLight){let k=t.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Y=C.shadow,Z=e.get(C);Z.shadowIntensity=Y.intensity,Z.shadowBias=Y.bias,Z.shadowNormalBias=Y.normalBias,Z.shadowRadius=Y.radius,Z.shadowMapSize=Y.mapSize,n.directionalShadow[m]=Z,n.directionalShadowMap[m]=V,n.directionalShadowMatrix[m]=C.shadow.matrix,S++}n.directional[m]=k,m++}else if(C.isSpotLight){let k=t.get(C);k.position.setFromMatrixPosition(C.matrixWorld),k.color.copy(N).multiplyScalar(U),k.distance=O,k.coneCos=Math.cos(C.angle),k.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),k.decay=C.decay,n.spot[x]=k;let Y=C.shadow;if(C.map&&(n.spotLightMap[b]=C.map,b++,Y.updateMatrices(C),C.castShadow&&A++),n.spotLightMatrix[x]=Y.matrix,C.castShadow){let Z=e.get(C);Z.shadowIntensity=Y.intensity,Z.shadowBias=Y.bias,Z.shadowNormalBias=Y.normalBias,Z.shadowRadius=Y.radius,Z.shadowMapSize=Y.mapSize,n.spotShadow[x]=Z,n.spotShadowMap[x]=V,y++}x++}else if(C.isRectAreaLight){let k=t.get(C);k.color.copy(N).multiplyScalar(U),k.halfWidth.set(C.width*.5,0,0),k.halfHeight.set(0,C.height*.5,0),n.rectArea[v]=k,v++}else if(C.isPointLight){let k=t.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),k.distance=C.distance,k.decay=C.decay,C.castShadow){let Y=C.shadow,Z=e.get(C);Z.shadowIntensity=Y.intensity,Z.shadowBias=Y.bias,Z.shadowNormalBias=Y.normalBias,Z.shadowRadius=Y.radius,Z.shadowMapSize=Y.mapSize,Z.shadowCameraNear=Y.camera.near,Z.shadowCameraFar=Y.camera.far,n.pointShadow[g]=Z,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=C.shadow.matrix,E++}n.point[g]=k,g++}else if(C.isHemisphereLight){let k=t.get(C);k.skyColor.copy(C.color).multiplyScalar(U),k.groundColor.copy(C.groundColor).multiplyScalar(U),n.hemi[p]=k,p++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pt.LTC_FLOAT_1,n.rectAreaLTC2=Pt.LTC_FLOAT_2):(n.rectAreaLTC1=Pt.LTC_HALF_1,n.rectAreaLTC2=Pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let I=n.hash;(I.sunLength!==d||I.directionalLength!==m||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==v||I.hemiLength!==p||I.numSunShadows!==_||I.numDirectionalShadows!==S||I.numPointShadows!==E||I.numSpotShadows!==y||I.numSpotMaps!==b||I.numLightProbes!==T)&&(n.sun.length=d,n.directional.length=m,n.spot.length=x,n.rectArea.length=v,n.point.length=g,n.hemi.length=p,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+b-A,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=T,I.sunLength=d,I.directionalLength=m,I.pointLength=g,I.spotLength=x,I.rectAreaLength=v,I.hemiLength=p,I.numSunShadows=_,I.numDirectionalShadows=S,I.numPointShadows=E,I.numSpotShadows=y,I.numSpotMaps=b,I.numLightProbes=T,n.version=Kx++)}function l(c,h){let u=0,f=0,d=0,_=0,M=0,m=0,g=h.matrixWorldInverse;for(let x=0,v=c.length;x<v;x++){let p=c[x];if(p.isSunLight){let S=n.sun[u];S.direction.setFromMatrixPosition(p.matrixWorld),S.direction.transformDirection(g),u++}else if(p.isDirectionalLight){let S=n.directional[f];S.direction.setFromMatrixPosition(p.matrixWorld),s.setFromMatrixPosition(p.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),f++}else if(p.isSpotLight){let S=n.spot[_];S.position.setFromMatrixPosition(p.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(p.matrixWorld),s.setFromMatrixPosition(p.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),_++}else if(p.isRectAreaLight){let S=n.rectArea[M];S.position.setFromMatrixPosition(p.matrixWorld),S.position.applyMatrix4(g),o.identity(),r.copy(p.matrixWorld),r.premultiply(g),o.extractRotation(r),S.halfWidth.set(p.width*.5,0,0),S.halfHeight.set(0,p.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),M++}else if(p.isPointLight){let S=n.point[d];S.position.setFromMatrixPosition(p.matrixWorld),S.position.applyMatrix4(g),d++}else if(p.isHemisphereLight){let S=n.hemi[m];S.direction.setFromMatrixPosition(p.matrixWorld),S.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function kd(i){let t=new jx(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function t_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new kd(i),t.set(s,[a])):r>=o.length?(a=new kd(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var e_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n_=`uniform sampler2D shadow_pass;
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
}`,i_=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],s_=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Gd=new ye,oo=new B,ch=new B;function r_(i,t,e){let n=new qi,s=new ht,r=new ht,o=new Pe,a=new ya,l=new va,c={},h=e.maxTextureSize,u={[On]:ke,[ke]:On,[Ge]:Ge},f=new Wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:e_,fragmentShader:n_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let _=new He;_.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new fe(_,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qr;let g=this.type;this.render=function(E,y,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===Pu&&(Zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Qr);let A=i.getRenderTarget(),T=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),P=i.state;P.setBlending(fs),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let D=g!==this.type;D&&y.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(N=>N.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,N=E.length;C<N;C++){let U=E[C],O=U.shadow;if(O===void 0){Zt("WebGLShadowMap:",U,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let V=O.getFrameExtents();s.multiply(V),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/V.x),s.x=r.x*V.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/V.y),s.y=r.y*V.y,O.mapSize.y=r.y));let k=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=k,O.map===null||D===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===js){if(U.isPointLight){Zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Dn(s.x,s.y,{format:$i,type:ii,minFilter:Mn,magFilter:Mn,generateMipmaps:!1}),O.map.texture.name=U.name+".shadowMap",O.map.depthTexture=new Ri(s.x,s.y,Xn),O.map.depthTexture.name=U.name+".shadowMapDepth",O.map.depthTexture.format=Ti,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=en,O.map.depthTexture.magFilter=en}else U.isPointLight?(O.map=new lo(s.x),O.map.depthTexture=new Dr(s.x,ni)):(O.map=new Dn(s.x,s.y),O.map.depthTexture=new Ri(s.x,s.y,ni)),O.map.depthTexture.name=U.name+".shadowMap",O.map.depthTexture.format=Ti,this.type===Qr?(O.map.depthTexture.compareFunction=k?Jc:$c,O.map.depthTexture.minFilter=Mn,O.map.depthTexture.magFilter=Mn):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=en,O.map.depthTexture.magFilter=en);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let Y=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();U.isPointLight!==!0&&O.updateMatrices(U,b);let Z=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:b.layers;for(let at=0;at<Y;at++){let ut=O.getCamera(at);if(U.isPointLight){let q=O.camera,lt=O.matrix,st=U.distance||q.far;st!==q.far&&(q.far=st,q.updateProjectionMatrix()),oo.setFromMatrixPosition(U.matrixWorld),q.position.copy(oo),ch.copy(q.position),ch.add(i_[at]),q.up.copy(s_[at]),q.lookAt(ch),q.updateMatrixWorld(),lt.makeTranslation(-oo.x,-oo.y,-oo.z),Gd.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Gd,q.coordinateSystem,q.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,at),i.clear();else{at===0&&(i.setRenderTarget(O.map),i.clear());let q=O.getViewport(at);o.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),P.viewport(o)}n=O.getFrustum(at),p(y,b,ut,U,Z,this.type)}O.isPointLightShadow!==!0&&this.type===js&&x(O,b),O.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(A,T,I)};function x(E,y){let b=t.update(M);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new Dn(s.x,s.y,{format:$i,type:ii}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(y,null,b,f,M,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(y,null,b,d,M,null)}function v(E,y,b,A){let T=null,I=b.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)T=I;else if(T=b.isPointLight===!0?l:a,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let P=T.uuid,D=y.uuid,C=c[P];C===void 0&&(C={},c[P]=C);let N=C[D];N===void 0&&(N=T.clone(),C[D]=N,y.addEventListener("dispose",S)),T=N}if(T.visible=y.visible,T.wireframe=y.wireframe,A===js?T.side=y.shadowSide!==null?y.shadowSide:y.side:T.side=y.shadowSide!==null?y.shadowSide:u[y.side],T.alphaMap=y.alphaMap,T.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,T.map=y.map,T.clipShadows=y.clipShadows,T.clippingPlanes=y.clippingPlanes,T.clipIntersection=y.clipIntersection,T.displacementMap=y.displacementMap,T.displacementScale=y.displacementScale,T.displacementBias=y.displacementBias,T.wireframeLinewidth=y.wireframeLinewidth,T.linewidth=y.linewidth,b.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let P=i.properties.get(T);P.light=b}return T}function p(E,y,b,A,T,I){if(E.visible===!1)return;if(E.layers.test(T)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&I===js)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,E.matrixWorld);let C=t.update(E),N=E.material;if(Array.isArray(N)){let U=C.groups;for(let O=0,V=U.length;O<V;O++){let k=U[O],Y=N[k.materialIndex];if(Y&&Y.visible){let Z=v(E,Y,A,I);E.onBeforeShadow(i,E,y,b,C,Z,k),i.renderBufferDirect(b,null,C,Z,E,k),E.onAfterShadow(i,E,y,b,C,Z,k)}}}else if(N.visible){let U=v(E,N,A,I);E.onBeforeShadow(i,E,y,b,C,U,null),i.renderBufferDirect(b,null,C,U,E,null),E.onAfterShadow(i,E,y,b,C,U,null)}}let D=E.children;for(let C=0,N=D.length;C<N;C++)p(D[C],y,b,A,T,I)}function S(E){E.target.removeEventListener("dispose",S);for(let b in c){let A=c[b],T=E.target.uuid;T in A&&(A[T].dispose(),delete A[T])}}}function o_(i,t){function e(){let F=!1,it=new Pe,et=null,wt=new Pe(0,0,0,0);return{setMask:function(yt){et!==yt&&!F&&(i.colorMask(yt,yt,yt,yt),et=yt)},setLocked:function(yt){F=yt},setClear:function(yt,Tt,Vt,oe,_t){_t===!0&&(yt*=oe,Tt*=oe,Vt*=oe),it.set(yt,Tt,Vt,oe),wt.equals(it)===!1&&(i.clearColor(yt,Tt,Vt,oe),wt.copy(it))},reset:function(){F=!1,et=null,wt.set(-1,0,0,0)}}}function n(){let F=!1,it=!1,et=null,wt=null,yt=null;return{setReversed:function(Tt){if(it!==Tt){let Vt=t.get("EXT_clip_control");Tt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),it=Tt;let oe=yt;yt=null,this.setClear(oe)}},getReversed:function(){return it},setTest:function(Tt){Tt?ct(i.DEPTH_TEST):Ut(i.DEPTH_TEST)},setMask:function(Tt){et!==Tt&&!F&&(i.depthMask(Tt),et=Tt)},setFunc:function(Tt){if(it&&(Tt=ud[Tt]),wt!==Tt){switch(Tt){case Qo:i.depthFunc(i.NEVER);break;case jo:i.depthFunc(i.ALWAYS);break;case ta:i.depthFunc(i.LESS);break;case zs:i.depthFunc(i.LEQUAL);break;case ea:i.depthFunc(i.EQUAL);break;case na:i.depthFunc(i.GEQUAL);break;case ia:i.depthFunc(i.GREATER);break;case sa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}wt=Tt}},setLocked:function(Tt){F=Tt},setClear:function(Tt){yt!==Tt&&(yt=Tt,it&&(Tt=1-Tt),i.clearDepth(Tt))},reset:function(){F=!1,et=null,wt=null,yt=null,it=!1}}}function s(){let F=!1,it=null,et=null,wt=null,yt=null,Tt=null,Vt=null,oe=null,_t=null;return{setTest:function(Xt){F||(Xt?ct(i.STENCIL_TEST):Ut(i.STENCIL_TEST))},setMask:function(Xt){it!==Xt&&!F&&(i.stencilMask(Xt),it=Xt)},setFunc:function(Xt,ne,It){(et!==Xt||wt!==ne||yt!==It)&&(i.stencilFunc(Xt,ne,It),et=Xt,wt=ne,yt=It)},setOp:function(Xt,ne,It){(Tt!==Xt||Vt!==ne||oe!==It)&&(i.stencilOp(Xt,ne,It),Tt=Xt,Vt=ne,oe=It)},setLocked:function(Xt){F=Xt},setClear:function(Xt){_t!==Xt&&(i.clearStencil(Xt),_t=Xt)},reset:function(){F=!1,it=null,et=null,wt=null,yt=null,Tt=null,Vt=null,oe=null,_t=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,_=[],M=null,m=!1,g=null,x=null,v=null,p=null,S=null,E=null,y=null,b=new Gt(0,0,0),A=0,T=!1,I=null,P=null,D=null,C=null,N=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,V=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(k)[1]),O=V>=1):k.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),O=V>=2);let Y=null,Z={},at=i.getParameter(i.SCISSOR_BOX),ut=i.getParameter(i.VIEWPORT),q=new Pe().fromArray(at),lt=new Pe().fromArray(ut);function st(F,it,et,wt){let yt=new Uint8Array(4),Tt=i.createTexture();i.bindTexture(F,Tt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Vt=0;Vt<et;Vt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(it,0,i.RGBA,1,1,wt,0,i.RGBA,i.UNSIGNED_BYTE,yt):i.texImage2D(it+Vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,yt);return Tt}let ft={};ft[i.TEXTURE_2D]=st(i.TEXTURE_2D,i.TEXTURE_2D,1),ft[i.TEXTURE_CUBE_MAP]=st(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ft[i.TEXTURE_2D_ARRAY]=st(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ft[i.TEXTURE_3D]=st(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ct(i.DEPTH_TEST),o.setFunc(zs),Nt(!1),Rt(Ac),ct(i.CULL_FACE),bt(fs);function ct(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function Ut(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function de(F,it){return f[F]!==it?(i.bindFramebuffer(F,it),f[F]=it,F===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=it),F===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=it),!0):!1}function zt(F,it){let et=_,wt=!1;if(F){et=d.get(it),et===void 0&&(et=[],d.set(it,et));let yt=F.textures;if(et.length!==yt.length||et[0]!==i.COLOR_ATTACHMENT0){for(let Tt=0,Vt=yt.length;Tt<Vt;Tt++)et[Tt]=i.COLOR_ATTACHMENT0+Tt;et.length=yt.length,wt=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,wt=!0);wt&&i.drawBuffers(et)}function Yt(F){return M!==F?(i.useProgram(F),M=F,!0):!1}let jt={[ps]:i.FUNC_ADD,[Nu]:i.FUNC_SUBTRACT,[Du]:i.FUNC_REVERSE_SUBTRACT};jt[Uu]=i.MIN,jt[Fu]=i.MAX;let rt={[Ou]:i.ZERO,[Bu]:i.ONE,[zu]:i.SRC_COLOR,[Lc]:i.SRC_ALPHA,[qu]:i.SRC_ALPHA_SATURATE,[Vu]:i.DST_COLOR,[ku]:i.DST_ALPHA,[Hu]:i.ONE_MINUS_SRC_COLOR,[Nc]:i.ONE_MINUS_SRC_ALPHA,[Wu]:i.ONE_MINUS_DST_COLOR,[Gu]:i.ONE_MINUS_DST_ALPHA,[Xu]:i.CONSTANT_COLOR,[Yu]:i.ONE_MINUS_CONSTANT_COLOR,[Zu]:i.CONSTANT_ALPHA,[$u]:i.ONE_MINUS_CONSTANT_ALPHA};function bt(F,it,et,wt,yt,Tt,Vt,oe,_t,Xt){if(F===fs){m===!0&&(Ut(i.BLEND),m=!1);return}if(m===!1&&(ct(i.BLEND),m=!0),F!==Lu){if(F!==g||Xt!==T){if((x!==ps||S!==ps)&&(i.blendEquation(i.FUNC_ADD),x=ps,S=ps),Xt)switch(F){case tr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cc:i.blendFunc(i.ONE,i.ONE);break;case Ic:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Pc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Jt("WebGLState: Invalid blending: ",F);break}else switch(F){case tr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ic:Jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pc:Jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Jt("WebGLState: Invalid blending: ",F);break}v=null,p=null,E=null,y=null,b.set(0,0,0),A=0,g=F,T=Xt}return}yt=yt||it,Tt=Tt||et,Vt=Vt||wt,(it!==x||yt!==S)&&(i.blendEquationSeparate(jt[it],jt[yt]),x=it,S=yt),(et!==v||wt!==p||Tt!==E||Vt!==y)&&(i.blendFuncSeparate(rt[et],rt[wt],rt[Tt],rt[Vt]),v=et,p=wt,E=Tt,y=Vt),(oe.equals(b)===!1||_t!==A)&&(i.blendColor(oe.r,oe.g,oe.b,_t),b.copy(oe),A=_t),g=F,T=!1}function Mt(F,it){F.side===Ge?Ut(i.CULL_FACE):ct(i.CULL_FACE);let et=F.side===ke;it&&(et=!et),Nt(et),F.blending===tr&&F.transparent===!1?bt(fs):bt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let wt=F.stencilWrite;a.setTest(wt),wt&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Ht(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ct(i.SAMPLE_ALPHA_TO_COVERAGE):Ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function Nt(F){I!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),I=F)}function Rt(F){F!==Cu?(ct(i.CULL_FACE),F!==P&&(F===Ac?i.cullFace(i.BACK):F===Iu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ut(i.CULL_FACE),P=F}function Qt(F){F!==D&&(O&&i.lineWidth(F),D=F)}function Ht(F,it,et){F?(ct(i.POLYGON_OFFSET_FILL),(C!==it||N!==et)&&(C=it,N=et,o.getReversed()&&(it=-it,et=-et),i.polygonOffset(it,et))):Ut(i.POLYGON_OFFSET_FILL)}function ce(F){F?ct(i.SCISSOR_TEST):Ut(i.SCISSOR_TEST)}function he(F){F===void 0&&(F=i.TEXTURE0+U-1),Y!==F&&(i.activeTexture(F),Y=F)}function xe(F,it,et){et===void 0&&(Y===null?et=i.TEXTURE0+U-1:et=Y);let wt=Z[et];wt===void 0&&(wt={type:void 0,texture:void 0},Z[et]=wt),(wt.type!==F||wt.texture!==it)&&(Y!==et&&(i.activeTexture(et),Y=et),i.bindTexture(F,it||ft[F]),wt.type=F,wt.texture=it)}function H(){let F=Z[Y];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function ze(){try{i.compressedTexImage2D(...arguments)}catch(F){Jt("WebGLState:",F)}}function tt(){try{i.compressedTexImage3D(...arguments)}catch(F){Jt("WebGLState:",F)}}function pt(){try{i.texSubImage2D(...arguments)}catch(F){Jt("WebGLState:",F)}}function Q(){try{i.texSubImage3D(...arguments)}catch(F){Jt("WebGLState:",F)}}function dt(){try{i.compressedTexSubImage2D(...arguments)}catch(F){Jt("WebGLState:",F)}}function Et(){try{i.compressedTexSubImage3D(...arguments)}catch(F){Jt("WebGLState:",F)}}function Dt(){try{i.texStorage2D(...arguments)}catch(F){Jt("WebGLState:",F)}}function L(){try{i.texStorage3D(...arguments)}catch(F){Jt("WebGLState:",F)}}function w(){try{i.texImage2D(...arguments)}catch(F){Jt("WebGLState:",F)}}function G(){try{i.texImage3D(...arguments)}catch(F){Jt("WebGLState:",F)}}function ot(F){return u[F]!==void 0?u[F]:i.getParameter(F)}function nt(F,it){u[F]!==it&&(i.pixelStorei(F,it),u[F]=it)}function xt(F){q.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),q.copy(F))}function gt(F){lt.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),lt.copy(F))}function K(F,it){let et=c.get(it);et===void 0&&(et=new WeakMap,c.set(it,et));let wt=et.get(F);wt===void 0&&(wt=i.getUniformBlockIndex(it,F.name),i.uniformBlockBinding(it,wt,wt),et.set(F,wt))}function j(F,it,et){let yt=c.get(it).get(F);l[yt]!==et&&(i.bindBufferBase(i.UNIFORM_BUFFER,yt,et),l[yt]=et)}function mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},Y=null,Z={},f={},l={},d=new WeakMap,_=[],M=null,m=!1,g=null,x=null,v=null,p=null,S=null,E=null,y=null,b=new Gt(0,0,0),A=0,T=!1,I=null,P=null,D=null,C=null,N=null,q.set(0,0,i.canvas.width,i.canvas.height),lt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ct,disable:Ut,bindFramebuffer:de,drawBuffers:zt,useProgram:Yt,setBlending:bt,setMaterial:Mt,setFlipSided:Nt,setCullFace:Rt,setLineWidth:Qt,setPolygonOffset:Ht,setScissorTest:ce,activeTexture:he,bindTexture:xe,unbindTexture:H,compressedTexImage2D:ze,compressedTexImage3D:tt,texImage2D:w,texImage3D:G,pixelStorei:nt,getParameter:ot,updateUBOMapping:K,uniformBlockBinding:j,texStorage2D:Dt,texStorage3D:L,texSubImage2D:pt,texSubImage3D:Q,compressedTexSubImage2D:dt,compressedTexSubImage3D:Et,scissor:xt,viewport:gt,reset:mt}}function a_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ht,h=new WeakMap,u=new Set,f,d=new WeakMap,_=new Set,M=new FinalizationRegistry(L=>_.delete(L)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,w){return m?new OffscreenCanvas(L,w):ks("canvas")}function x(L,w,G){let ot=1,nt=Dt(L);if((nt.width>G||nt.height>G)&&(ot=G/Math.max(nt.width,nt.height)),ot<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let xt=Math.floor(ot*nt.width),gt=Math.floor(ot*nt.height);f===void 0&&(f=g(xt,gt));let K=w?g(xt,gt):f;return K.width=xt,K.height=gt,K.getContext("2d").drawImage(L,0,0,xt,gt),Zt("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+xt+"x"+gt+")."),K}else return"data"in L&&Zt("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),L;return L}function v(L){return L.generateMipmaps}function p(L){i.generateMipmap(L)}function S(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(L,w,G,ot,nt,xt=!1){if(L!==null){if(i[L]!==void 0)return i[L];Zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let gt;ot&&(gt=t.get("EXT_texture_norm16"),gt||Zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=w;if(w===i.RED&&(G===i.FLOAT&&(K=i.R32F),G===i.HALF_FLOAT&&(K=i.R16F),G===i.UNSIGNED_BYTE&&(K=i.R8),G===i.UNSIGNED_SHORT&&gt&&(K=gt.R16_EXT),G===i.SHORT&&gt&&(K=gt.R16_SNORM_EXT)),w===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.R8UI),G===i.UNSIGNED_SHORT&&(K=i.R16UI),G===i.UNSIGNED_INT&&(K=i.R32UI),G===i.BYTE&&(K=i.R8I),G===i.SHORT&&(K=i.R16I),G===i.INT&&(K=i.R32I)),w===i.RG&&(G===i.FLOAT&&(K=i.RG32F),G===i.HALF_FLOAT&&(K=i.RG16F),G===i.UNSIGNED_BYTE&&(K=i.RG8),G===i.UNSIGNED_SHORT&&gt&&(K=gt.RG16_EXT),G===i.SHORT&&gt&&(K=gt.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RG8UI),G===i.UNSIGNED_SHORT&&(K=i.RG16UI),G===i.UNSIGNED_INT&&(K=i.RG32UI),G===i.BYTE&&(K=i.RG8I),G===i.SHORT&&(K=i.RG16I),G===i.INT&&(K=i.RG32I)),w===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RGB8UI),G===i.UNSIGNED_SHORT&&(K=i.RGB16UI),G===i.UNSIGNED_INT&&(K=i.RGB32UI),G===i.BYTE&&(K=i.RGB8I),G===i.SHORT&&(K=i.RGB16I),G===i.INT&&(K=i.RGB32I)),w===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),G===i.UNSIGNED_INT&&(K=i.RGBA32UI),G===i.BYTE&&(K=i.RGBA8I),G===i.SHORT&&(K=i.RGBA16I),G===i.INT&&(K=i.RGBA32I)),w===i.RGB&&(G===i.UNSIGNED_SHORT&&gt&&(K=gt.RGB16_EXT),G===i.SHORT&&gt&&(K=gt.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),w===i.RGBA){let j=xt?Ar:ge.getTransfer(nt);G===i.FLOAT&&(K=i.RGBA32F),G===i.HALF_FLOAT&&(K=i.RGBA16F),G===i.UNSIGNED_BYTE&&(K=j===be?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&gt&&(K=gt.RGBA16_EXT),G===i.SHORT&&gt&&(K=gt.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function y(L,w){let G;return L?w===null||w===ni||w===gs?G=i.DEPTH24_STENCIL8:w===Xn?G=i.DEPTH32F_STENCIL8:w===nr&&(G=i.DEPTH24_STENCIL8,Zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ni||w===gs?G=i.DEPTH_COMPONENT24:w===Xn?G=i.DEPTH_COMPONENT32F:w===nr&&(G=i.DEPTH_COMPONENT16),G}function b(L,w){return v(L)===!0||L.isFramebufferTexture&&L.minFilter!==en&&L.minFilter!==Mn?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function A(L){let w=new WeakRef(L);n.get(L).__ref=w,_.add(w),M.register(L,w,w)}function T(L){let w=n.get(L).__ref;w!==void 0&&(_.delete(w),M.unregister(w))}function I(L){D(L.target)}function P(L){C(L.target)}function D(L){L.removeEventListener("dispose",I),T(L),U(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&u.delete(L)}function C(L){L.removeEventListener("dispose",P),T(L),V(L)}function N(){for(let L of _){let w=L.deref();w!==void 0&&(w.isRenderTarget===!0?C(w):D(w))}_.clear(),u.clear()}function U(L){let w=n.get(L);if(w.__webglInit===void 0)return;let G=L.source,ot=d.get(G);if(ot){let nt=ot[w.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&O(L),Object.keys(ot).length===0&&d.delete(G)}n.remove(L)}function O(L){let w=n.get(L);i.deleteTexture(w.__webglTexture);let G=L.source,ot=d.get(G);delete ot[w.__cacheKey],o.memory.textures--}function V(L){let w=n.get(L);w.__depthDisposeCallback&&w.__depthDisposeCallback();let G=L.depthTexture;if(G&&G.renderTarget===L&&D(G),L.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(w.__webglFramebuffer[nt]))for(let xt=0;xt<w.__webglFramebuffer[nt].length;xt++)i.deleteFramebuffer(w.__webglFramebuffer[nt][xt]);else i.deleteFramebuffer(w.__webglFramebuffer[nt]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[nt])}else{if(Array.isArray(w.__webglFramebuffer))for(let nt=0;nt<w.__webglFramebuffer.length;nt++)i.deleteFramebuffer(w.__webglFramebuffer[nt]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let nt=0;nt<w.__webglColorRenderbuffer.length;nt++)w.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[nt]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ot=L.textures;for(let nt=0,xt=ot.length;nt<xt;nt++){let gt=n.get(ot[nt]);gt.__webglTexture&&(i.deleteTexture(gt.__webglTexture),o.memory.textures--),n.remove(ot[nt])}n.remove(L)}let k=0;function Y(){k=0}function Z(){return k}function at(L){k=L}function ut(){let L=k;return L>=s.maxTextures&&Zt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,L}function q(L){let w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.mipmapsAutoUpdate),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function lt(L,w){let G=n.get(L);if(L.isVideoTexture&&dt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&G.__version!==L.version){let ot=L.image;if(ot===null)Zt("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)Zt("WebGLRenderer: Texture marked for update but image is incomplete");else{Mt(G,L,w);return}}else L.isExternalTexture&&(G.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+w)}function st(L,w){let G=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&G.__version!==L.version){Mt(G,L,w);return}else L.isExternalTexture&&(G.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+w)}function ft(L,w){let G=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&G.__version!==L.version){Mt(G,L,w);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+w)}function ct(L,w){let G=n.get(L);if(L.version>0&&G.__version!==L.version){Nt(G,L,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+w)}let Ut={[Nn]:i.REPEAT,[ci]:i.CLAMP_TO_EDGE,[ra]:i.MIRRORED_REPEAT},de={[en]:i.NEAREST,[Qu]:i.NEAREST_MIPMAP_NEAREST,[jr]:i.NEAREST_MIPMAP_LINEAR,[Mn]:i.LINEAR,[Oa]:i.LINEAR_MIPMAP_NEAREST,[Pi]:i.LINEAR_MIPMAP_LINEAR},zt={[nd]:i.NEVER,[Kc]:i.ALWAYS,[id]:i.LESS,[$c]:i.LEQUAL,[sd]:i.EQUAL,[Jc]:i.GEQUAL,[rd]:i.GREATER,[od]:i.NOTEQUAL};function Yt(L,w){if(w.type===Xn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Mn||w.magFilter===Oa||w.magFilter===jr||w.magFilter===Pi||w.minFilter===Mn||w.minFilter===Oa||w.minFilter===jr||w.minFilter===Pi)&&Zt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,Ut[w.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,Ut[w.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,Ut[w.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,de[w.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,de[w.minFilter]),w.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,zt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===en||w.minFilter!==jr&&w.minFilter!==Pi||w.type===Xn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function jt(L,w){let G=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",I),A(w));let ot=w.source,nt=d.get(ot);nt===void 0&&(nt={},d.set(ot,nt));let xt=q(w);if(xt!==L.__cacheKey){nt[xt]===void 0&&(nt[xt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),nt[xt].usedTimes++;let gt=nt[L.__cacheKey];gt!==void 0&&(nt[L.__cacheKey].usedTimes--,gt.usedTimes===0&&O(w)),L.__cacheKey=xt,L.__webglTexture=nt[xt].texture}return G}function rt(L,w,G){return Math.floor(Math.floor(L/G)/w)}function bt(L,w,G,ot){let xt=L.updateRanges;if(xt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,G,ot,w.data);else{xt.sort((F,it)=>F.start-it.start);let gt=0;for(let F=1;F<xt.length;F++){let it=xt[gt],et=xt[F],wt=it.start+it.count,yt=rt(et.start,w.width,4),Tt=rt(it.start,w.width,4);et.start<=wt+1&&yt===Tt&&rt(et.start+et.count-1,w.width,4)===yt?it.count=Math.max(it.count,et.start+et.count-it.start):(++gt,xt[gt]=et)}xt.length=gt+1;let K=e.getParameter(i.UNPACK_ROW_LENGTH),j=e.getParameter(i.UNPACK_SKIP_PIXELS),mt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let F=0,it=xt.length;F<it;F++){let et=xt[F],wt=Math.floor(et.start/4),yt=Math.ceil(et.count/4),Tt=wt%w.width,Vt=Math.floor(wt/w.width),oe=yt,_t=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Vt),e.texSubImage2D(i.TEXTURE_2D,0,Tt,Vt,oe,_t,G,ot,w.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,K),e.pixelStorei(i.UNPACK_SKIP_PIXELS,j),e.pixelStorei(i.UNPACK_SKIP_ROWS,mt)}}function Mt(L,w,G){let ot=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ot=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ot=i.TEXTURE_3D);let nt=jt(L,w),xt=w.source;e.bindTexture(ot,L.__webglTexture,i.TEXTURE0+G);let gt=n.get(xt);if(xt.version!==gt.__version||nt===!0){if(e.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let _t=ge.getPrimaries(ge.workingColorSpace),Xt=w.colorSpace===Ni?null:ge.getPrimaries(w.colorSpace),ne=w.colorSpace===Ni||_t===Xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let j=x(w.image,!1,s.maxTextureSize);j=Et(w,j);let mt=r.convert(w.format,w.colorSpace),F=r.convert(w.type),it=E(w.internalFormat,mt,F,w.normalized,w.colorSpace,w.isVideoTexture);Yt(ot,w);let et,wt=w.mipmaps,yt=w.isVideoTexture!==!0,Tt=gt.__version===void 0||nt===!0,Vt=xt.dataReady,oe=b(w,j);if(w.isDepthTexture)it=y(w.format===Li,w.type),Tt&&(yt?e.texStorage2D(i.TEXTURE_2D,1,it,j.width,j.height):e.texImage2D(i.TEXTURE_2D,0,it,j.width,j.height,0,mt,F,null));else if(w.isDataTexture)if(wt.length>0){yt&&Tt&&e.texStorage2D(i.TEXTURE_2D,oe,it,wt[0].width,wt[0].height);for(let _t=0,Xt=wt.length;_t<Xt;_t++)et=wt[_t],yt?Vt&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,et.width,et.height,mt,F,et.data):e.texImage2D(i.TEXTURE_2D,_t,it,et.width,et.height,0,mt,F,et.data);w.generateMipmaps=!1}else yt?(Tt&&e.texStorage2D(i.TEXTURE_2D,oe,it,j.width,j.height),Vt&&bt(w,j,mt,F)):e.texImage2D(i.TEXTURE_2D,0,it,j.width,j.height,0,mt,F,j.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){yt&&Tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,oe,it,wt[0].width,wt[0].height,j.depth);for(let _t=0,Xt=wt.length;_t<Xt;_t++)if(et=wt[_t],w.format!==si)if(mt!==null)if(yt){if(Vt)if(w.layerUpdates.size>0){let ne=ah(et.width,et.height,w.format,w.type);for(let It of w.layerUpdates){let Ee=et.data.subarray(It*ne/et.data.BYTES_PER_ELEMENT,(It+1)*ne/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,It,et.width,et.height,1,mt,Ee)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,et.width,et.height,j.depth,mt,et.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_t,it,et.width,et.height,j.depth,0,et.data,0,0);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else yt?Vt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,et.width,et.height,j.depth,mt,F,et.data):e.texImage3D(i.TEXTURE_2D_ARRAY,_t,it,et.width,et.height,j.depth,0,mt,F,et.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{yt&&Tt&&e.texStorage2D(i.TEXTURE_2D,oe,it,wt[0].width,wt[0].height);for(let _t=0,Xt=wt.length;_t<Xt;_t++)et=wt[_t],w.format!==si?mt!==null?yt?Vt&&e.compressedTexSubImage2D(i.TEXTURE_2D,_t,0,0,et.width,et.height,mt,et.data):e.compressedTexImage2D(i.TEXTURE_2D,_t,it,et.width,et.height,0,et.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):yt?Vt&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,et.width,et.height,mt,F,et.data):e.texImage2D(i.TEXTURE_2D,_t,it,et.width,et.height,0,mt,F,et.data)}else if(w.isDataArrayTexture)if(yt){if(Tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,oe,it,j.width,j.height,j.depth),Vt)if(w.layerUpdates.size>0){let _t=ah(j.width,j.height,w.format,w.type);for(let Xt of w.layerUpdates){let ne=j.data.subarray(Xt*_t/j.data.BYTES_PER_ELEMENT,(Xt+1)*_t/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Xt,j.width,j.height,1,mt,F,ne)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,mt,F,j.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,it,j.width,j.height,j.depth,0,mt,F,j.data);else if(w.isData3DTexture)yt?(Tt&&e.texStorage3D(i.TEXTURE_3D,oe,it,j.width,j.height,j.depth),Vt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,mt,F,j.data)):e.texImage3D(i.TEXTURE_3D,0,it,j.width,j.height,j.depth,0,mt,F,j.data);else if(w.isFramebufferTexture){if(Tt)if(yt)e.texStorage2D(i.TEXTURE_2D,oe,it,j.width,j.height);else{let _t=j.width,Xt=j.height;for(let ne=0;ne<oe;ne++)e.texImage2D(i.TEXTURE_2D,ne,it,_t,Xt,0,mt,F,null),_t>>=1,Xt>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){let _t=i.canvas;if(_t.hasAttribute("layoutsubtree")||_t.setAttribute("layoutsubtree","true"),j.parentNode!==_t){_t.appendChild(j),u.add(w),_t.onpaint=Xt=>{let ne=Xt.changedElements;for(let It of u)ne.includes(It.image)&&(It.needsUpdate=!0)},_t.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,j);else{let ne=i.RGBA,It=i.RGBA,Ee=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ne,It,Ee,j)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(wt.length>0){if(yt&&Tt){let _t=Dt(wt[0]);e.texStorage2D(i.TEXTURE_2D,oe,it,_t.width,_t.height)}for(let _t=0,Xt=wt.length;_t<Xt;_t++)et=wt[_t],yt?Vt&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,mt,F,et):e.texImage2D(i.TEXTURE_2D,_t,it,mt,F,et);w.generateMipmaps=!1}else if(yt){if(Tt){let _t=Dt(j);e.texStorage2D(i.TEXTURE_2D,oe,it,_t.width,_t.height)}Vt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,mt,F,j)}else e.texImage2D(i.TEXTURE_2D,0,it,mt,F,j);v(w)&&w.mipmapsAutoUpdate===!0&&p(ot),gt.__version=xt.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function Nt(L,w,G){if(w.image.length!==6)return;let ot=jt(L,w),nt=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+G);let xt=n.get(nt);if(nt.version!==xt.__version||ot===!0){e.activeTexture(i.TEXTURE0+G);let gt=ge.getPrimaries(ge.workingColorSpace),K=w.colorSpace===Ni?null:ge.getPrimaries(w.colorSpace),j=w.colorSpace===Ni||gt===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let mt=w.isCompressedTexture||w.image[0].isCompressedTexture,F=w.image[0]&&w.image[0].isDataTexture,it=[];for(let It=0;It<6;It++)!mt&&!F?it[It]=x(w.image[It],!0,s.maxCubemapSize):it[It]=F?w.image[It].image:w.image[It],it[It]=Et(w,it[It]);let et=it[0],wt=r.convert(w.format,w.colorSpace),yt=r.convert(w.type),Tt=E(w.internalFormat,wt,yt,w.normalized,w.colorSpace),Vt=w.isVideoTexture!==!0,oe=xt.__version===void 0||ot===!0,_t=nt.dataReady,Xt=b(w,et);Yt(i.TEXTURE_CUBE_MAP,w);let ne;if(w.isDepthTexture){if(Tt=y(w.format===Li,w.type),oe)if(Vt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Tt,et.width,et.height);else for(let It=0;It<6;It++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Tt,et.width,et.height,0,wt,yt,null)}else if(mt){Vt&&oe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,Tt,et.width,et.height);for(let It=0;It<6;It++){ne=it[It].mipmaps;for(let Ee=0;Ee<ne.length;Ee++){let Ke=ne[Ee];w.format!==si?wt!==null?Vt?_t&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Ee,0,0,Ke.width,Ke.height,wt,Ke.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Ee,Tt,Ke.width,Ke.height,0,Ke.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Ee,0,0,Ke.width,Ke.height,wt,yt,Ke.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Ee,Tt,Ke.width,Ke.height,0,wt,yt,Ke.data)}}}else{if(ne=w.mipmaps,Vt&&oe){ne.length>0&&Xt++;let It=Dt(it[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,Tt,It.width,It.height)}for(let It=0;It<6;It++)if(F){Vt?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,it[It].width,it[It].height,wt,yt,it[It].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Tt,it[It].width,it[It].height,0,wt,yt,it[It].data);for(let Ee=0;Ee<ne.length;Ee++){let Fi=ne[Ee].image[It].image;Vt?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Ee+1,0,0,Fi.width,Fi.height,wt,yt,Fi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Ee+1,Tt,Fi.width,Fi.height,0,wt,yt,Fi.data)}}else{Vt?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,wt,yt,it[It]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Tt,wt,yt,it[It]);for(let Ee=0;Ee<ne.length;Ee++){let Ke=ne[Ee];Vt?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Ee+1,0,0,wt,yt,Ke.image[It]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Ee+1,Tt,wt,yt,Ke.image[It])}}}v(w)&&w.mipmapsAutoUpdate===!0&&p(i.TEXTURE_CUBE_MAP),xt.__version=nt.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function Rt(L,w,G,ot,nt,xt){let gt=r.convert(G.format,G.colorSpace),K=r.convert(G.type),j=E(G.internalFormat,gt,K,G.normalized,G.colorSpace),mt=n.get(w),F=n.get(G);if(F.__renderTarget=w,!mt.__hasExternalTextures){let it=Math.max(1,w.width>>xt),et=Math.max(1,w.height>>xt);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,xt,j,it,et,w.depth,0,gt,K,null):e.texImage2D(nt,xt,j,it,et,0,gt,K,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),Q(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,nt,F.__webglTexture,0,pt(w)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ot,nt,F.__webglTexture,xt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Qt(L,w,G){if(i.bindRenderbuffer(i.RENDERBUFFER,L),w.depthBuffer){let ot=w.depthTexture,nt=ot&&ot.isDepthTexture?ot.type:null,xt=y(w.stencilBuffer,nt),gt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Q(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt(w),xt,w.width,w.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt(w),xt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,xt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,L)}else{let ot=w.textures;for(let nt=0;nt<ot.length;nt++){let xt=ot[nt],gt=r.convert(xt.format,xt.colorSpace),K=r.convert(xt.type),j=E(xt.internalFormat,gt,K,xt.normalized,xt.colorSpace);Q(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt(w),j,w.width,w.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt(w),j,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,j,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ht(L,w,G){let ot=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=n.get(w.depthTexture);nt.__renderTarget=w;let xt=ot?w.depthTexture.image[0]:w.depthTexture.image;(!nt.__webglTexture||xt.width!==w.width||xt.height!==w.height)&&(xt.width=w.width,xt.height=w.height,w.depthTexture.needsUpdate=!0),ot?ct(w.depthTexture,0):lt(w.depthTexture,0);let gt=nt.__webglTexture,K=pt(w),j=ot?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,mt=w.depthTexture.format===Li?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Ti)Q(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,j,gt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,mt,j,gt,0);else if(w.depthTexture.format===Li)Q(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,j,gt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,mt,j,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ce(L){let w=n.get(L),G=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){let ot=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ot){let nt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ot.removeEventListener("dispose",nt)};ot.addEventListener("dispose",nt),w.__depthDisposeCallback=nt}w.__boundDepthTexture=ot}if(L.depthTexture&&!w.__autoAllocateDepthBuffer)if(G)for(let ot=0;ot<6;ot++)Ht(w.__webglFramebuffer[ot],L,ot);else L.texture.mipmaps.length>0?Ht(w.__webglFramebuffer[0],L,0):Ht(w.__webglFramebuffer,L,0);else if(G){w.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ot]),w.__webglDepthbuffer[ot]===void 0)w.__webglDepthbuffer[ot]=i.createRenderbuffer(),Qt(w.__webglDepthbuffer[ot],L,!1);else{let nt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=w.__webglDepthbuffer[ot];i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,xt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Qt(w.__webglDepthbuffer,L,!1);else{let nt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,xt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function he(L,w,G){let ot=n.get(L);w!==void 0&&Rt(ot.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&ce(L)}function xe(L){let w=L.texture,G=n.get(L),ot=n.get(w);L.addEventListener("dispose",P),A(L);let nt=L.textures,xt=L.isWebGLCubeRenderTarget===!0,gt=nt.length>1;if(gt||(ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture()),ot.__version=w.version,o.memory.textures++),xt){G.__webglFramebuffer=[];for(let K=0;K<6;K++)if(w.mipmaps.length>0){G.__webglFramebuffer[K]=[];for(let j=0;j<w.mipmaps.length;j++)G.__webglFramebuffer[K][j]=i.createFramebuffer()}else G.__webglFramebuffer[K]=i.createFramebuffer()}else{if(w.mipmaps.length>0){G.__webglFramebuffer=[];for(let K=0;K<w.mipmaps.length;K++)G.__webglFramebuffer[K]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(gt)for(let K=0,j=nt.length;K<j;K++){let mt=n.get(nt[K]);mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&Q(L)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let K=0;K<nt.length;K++){let j=nt[K];G.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[K]);let mt=r.convert(j.format,j.colorSpace),F=r.convert(j.type),it=E(j.internalFormat,mt,F,j.normalized,j.colorSpace,L.isXRRenderTarget===!0),et=pt(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,et,it,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,G.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Qt(G.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xt){e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture),Yt(i.TEXTURE_CUBE_MAP,w);for(let K=0;K<6;K++)if(w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)Rt(G.__webglFramebuffer[K][j],L,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,j);else Rt(G.__webglFramebuffer[K],L,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);v(w)?p(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(gt){for(let K=0,j=nt.length;K<j;K++){let mt=nt[K],F=n.get(mt),it=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(it=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,F.__webglTexture),Yt(it,mt),Rt(G.__webglFramebuffer,L,mt,i.COLOR_ATTACHMENT0+K,it,0),v(mt)&&p(it)}e.unbindTexture()}else{let K=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(K=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(K,ot.__webglTexture),Yt(K,w),w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)Rt(G.__webglFramebuffer[j],L,w,i.COLOR_ATTACHMENT0,K,j);else Rt(G.__webglFramebuffer,L,w,i.COLOR_ATTACHMENT0,K,0);v(w)?p(K):w.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&ce(L)}function H(L){let w=L.textures;for(let G=0,ot=w.length;G<ot;G++){let nt=w[G];if(v(nt)&&nt.mipmapsAutoUpdate===!0){let xt=S(L),gt=n.get(nt).__webglTexture;e.bindTexture(xt,gt),p(xt),e.unbindTexture()}}}let ze=[];function tt(L){if(L.samples>0){if(Q(L)===!1){let w=L.textures,G=L.width,ot=L.height,nt=i.COLOR_BUFFER_BIT,xt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=n.get(L),K=w.length>1;if(K)for(let mt=0;mt<w.length;mt++)e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let mt=0;mt<w.length;mt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,gt.__webglColorRenderbuffer[mt]);let F=n.get(w[mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,F,0)}i.blitFramebuffer(0,0,G,ot,0,0,G,ot,nt,i.NEAREST),l===!0&&(ze.length=0,ze.push(i.COLOR_ATTACHMENT0+mt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&ze.push(xt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ze))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let mt=0;mt<w.length;mt++){e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,gt.__webglColorRenderbuffer[mt]);let F=n.get(w[mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,F,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let w=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function pt(L){return Math.min(s.maxSamples,L.samples)}function Q(L){let w=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function dt(L){let w=o.render.frame;h.get(L)!==w&&(h.set(L,w),L.update())}function Et(L,w){let G=L.colorSpace,ot=L.format,nt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||G!==Tr&&G!==Ni&&(ge.getTransfer(G)===be?(ot!==si||nt!==Tn)&&Zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Jt("WebGLTextures: Unsupported texture color space:",G)),w}function Dt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=ut,this.resetTextureUnits=Y,this.getTextureUnits=Z,this.setTextureUnits=at,this.setTexture2D=lt,this.setTexture2DArray=st,this.setTexture3D=ft,this.setTextureCube=ct,this.rebindTextures=he,this.setupRenderTarget=xe,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=Q,this.dispose=N}function l_(i,t){function e(n,s=Ni){let r,o=ge.getTransfer(s);if(n===Tn)return i.UNSIGNED_BYTE;if(n===za)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ha)return i.UNSIGNED_SHORT_5_5_5_1;if(n===qc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Xc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Vc)return i.BYTE;if(n===Wc)return i.SHORT;if(n===nr)return i.UNSIGNED_SHORT;if(n===Ba)return i.INT;if(n===ni)return i.UNSIGNED_INT;if(n===Xn)return i.FLOAT;if(n===ii)return i.HALF_FLOAT;if(n===Yc)return i.ALPHA;if(n===Zc)return i.RGB;if(n===si)return i.RGBA;if(n===Ti)return i.DEPTH_COMPONENT;if(n===Li)return i.DEPTH_STENCIL;if(n===ka)return i.RED;if(n===Ga)return i.RED_INTEGER;if(n===$i)return i.RG;if(n===Va)return i.RG_INTEGER;if(n===Wa)return i.RGBA_INTEGER;if(n===to||n===eo||n===no||n===io)if(o===be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===to)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===to)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===qa||n===Xa||n===Ya||n===Za)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===qa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ya)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Za)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$a||n===Ja||n===Ka||n===Qa||n===ja||n===so||n===tl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$a||n===Ja)return o===be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ka)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Qa)return r.COMPRESSED_R11_EAC;if(n===ja)return r.COMPRESSED_SIGNED_R11_EAC;if(n===so)return r.COMPRESSED_RG11_EAC;if(n===tl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===el||n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===ll||n===cl||n===hl||n===ul||n===dl||n===fl||n===pl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===el)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===nl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===il)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===sl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===rl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ol)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===al)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ll)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===cl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===hl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ul)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===dl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ml||n===gl||n===xl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ml)return o===be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===gl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_l||n===yl||n===ro||n===vl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===_l)return r.COMPRESSED_RED_RGTC1_EXT;if(n===yl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ro)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var c_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,h_=`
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

}`,gh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ur(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Wn({vertexShader:c_,fragmentShader:h_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new fe(new Ae(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xh=class extends ui{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,_=null,M=typeof XRWebGLBinding<"u",m=new gh,g={},x=e.getContextAttributes(),v=null,p=null,S=[],E=[],y=new ht,b=null,A=null,T=new vn;T.viewport=new Pe;let I=new vn;I.viewport=new Pe;let P=[T,I],D=new Na,C=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let lt=S[q];return lt===void 0&&(lt=new qs,S[q]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(q){let lt=S[q];return lt===void 0&&(lt=new qs,S[q]=lt),lt.getGripSpace()},this.getHand=function(q){let lt=S[q];return lt===void 0&&(lt=new qs,S[q]=lt),lt.getHandSpace()};function U(q){let lt=E.indexOf(q.inputSource);if(lt===-1)return;let st=S[lt];st!==void 0&&(st.update(q.inputSource,q.frame,c||o),st.dispatchEvent({type:q.type,data:q.inputSource}))}function O(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",V);for(let q=0;q<S.length;q++){let lt=E[q];lt!==null&&(E[q]=null,S[q].disconnect(lt))}C=null,N=null,m.reset();for(let q in g)delete g[q];if(t.setRenderTarget(v),d=null,f=null,u=null,s=null,p=null,ut.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(y.width,y.height,!1),A!==null){let q=A.camera;q.fov=A.fov,q.zoom=A.zoom,q.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&Zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&Zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&M&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",O),s.addEventListener("inputsourceschange",V),x.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(y),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let st=null,ft=null,ct=null;x.depth&&(ct=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=x.stencil?Li:Ti,ft=x.stencil?gs:ni);let Ut={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ut),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),p=new Dn(f.textureWidth,f.textureHeight,{format:si,type:Tn,depthTexture:new Ri(f.textureWidth,f.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let st={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,st),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),p=new Dn(d.framebufferWidth,d.framebufferHeight,{format:si,type:Tn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}p.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ut.setContext(s),ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(q){for(let lt=0;lt<q.removed.length;lt++){let st=q.removed[lt],ft=E.indexOf(st);ft>=0&&(E[ft]=null,S[ft].disconnect(st))}for(let lt=0;lt<q.added.length;lt++){let st=q.added[lt],ft=E.indexOf(st);if(ft===-1){for(let Ut=0;Ut<S.length;Ut++)if(Ut>=E.length){E.push(st),ft=Ut;break}else if(E[Ut]===null){E[Ut]=st,ft=Ut;break}if(ft===-1)break}let ct=S[ft];ct&&ct.connect(st)}}function k(q,lt){lt===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(lt.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let lt=q.near,st=q.far;m.texture!==null&&(m.depthNear>0&&(lt=m.depthNear),m.depthFar>0&&(st=m.depthFar)),D.near=I.near=T.near=lt,D.far=I.far=T.far=st,(C!==D.near||N!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),C=D.near,N=D.far),D.layers.mask=q.layers.mask|6,T.layers.mask=D.layers.mask&-5,I.layers.mask=D.layers.mask&-3;let ft=q.parent,ct=D.cameras;k(D,ft);for(let Ut=0;Ut<ct.length;Ut++)k(ct[Ut],ft);D.projectionMatrix.copy(T.projectionMatrix),D.projectionMatrixInverse.copy(T.projectionMatrixInverse),A===null&&q.isPerspectiveCamera&&(A={camera:q,fov:q.fov,zoom:q.zoom}),Y(q,D,ft)};function Y(q,lt,st){st===null?q.matrix.copy(lt.matrixWorld):(q.matrix.copy(st.matrixWorld),q.matrix.invert(),q.matrix.multiply(lt.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(lt.projectionMatrix),q.projectionMatrixInverse.copy(lt.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Vs*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(q){return g[q]};let Z=null;function at(q,lt){if(h=lt.getViewerPose(c||o),_=lt,h!==null){let st=h.views;d!==null&&(t.setRenderTargetFramebuffer(p,d.framebuffer),t.setRenderTarget(p));let ft=!1;st.length!==D.cameras.length&&(D.cameras.length=0,ft=!0);for(let zt=0;zt<st.length;zt++){let Yt=st[zt],jt=null;if(d!==null)jt=d.getViewport(Yt);else{let bt=u.getViewSubImage(f,Yt);jt=bt.viewport,zt===0&&(t.setRenderTargetTextures(p,bt.colorTexture,bt.depthStencilTexture),t.setRenderTarget(p))}let rt=P[zt];rt===void 0&&(rt=new vn,rt.layers.enable(zt),rt.viewport=new Pe,P[zt]=rt),rt.matrix.fromArray(Yt.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(Yt.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(jt.x,jt.y,jt.width,jt.height),zt===0&&(D.matrix.copy(rt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ft===!0&&D.cameras.push(rt)}let ct=s.enabledFeatures;if(ct&&ct.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){u=n.getBinding();let zt=u.getDepthInformation(st[0]);zt&&zt.isValid&&zt.texture&&m.init(zt,s.renderState)}if(ct&&ct.includes("camera-access")&&M){t.state.unbindTexture(),u=n.getBinding();for(let zt=0;zt<st.length;zt++){let Yt=st[zt].camera;if(Yt){let jt=g[Yt];jt||(jt=new Ur,g[Yt]=jt);let rt=u.getCameraImage(Yt);jt.sourceTexture=rt}}}}for(let st=0;st<S.length;st++){let ft=E[st],ct=S[st];ft!==null&&ct!==void 0&&ct.update(ft,lt,c||o)}Z&&Z(q,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),_=null}let ut=new Vd;ut.setAnimationLoop(at),this.setAnimationLoop=function(q){Z=q},this.dispose=function(){}}},u_=new ye,jd=new Kt;jd.set(-1,0,0,0,1,0,0,0,1);function d_(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,sh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,x,v,p){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,p)):g.isMeshMatcapMaterial?(r(m,g),_(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),M(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,x,v):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===ke&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===ke&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let x=t.get(g),v=x.envMap,p=x.envMapRotation;v&&(m.envMap.value=v,m.envMapRotation.value.setFromMatrix4(u_.makeRotationFromEuler(p)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(jd),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,x,v){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*x,m.scale.value=v*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,x){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ke&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,g){g.matcap&&(m.matcap.value=g.matcap)}function M(m,g){let x=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function f_(i,t,e,n){let s={},r={};function o(x,v){let p=v.program;n.uniformBlockBinding(x,p,s[x.id])}function a(x,v){let p=s[x.id];p===void 0&&(_(x),p=l(x),s[x.id]=p,x.addEventListener("dispose",m));let S=v.program;n.updateUBOMapping(x,S);let E=t.render.frame;r[x.id]!==E&&(c(x),r[x.id]=E)}function l(x){let v=i.createBuffer(),p=x.__size,S=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,p,S),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function c(x){let v=s[x.id],p=x.uniforms,S=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let E=0,y=p.length;E<y;E++){let b=p[E];if(Array.isArray(b))for(let A=0,T=b.length;A<T;A++)h(b[A],E,A,S);else h(b,E,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,v,p,S){if(f(x,v,p,S)===!0){let E=x.__offset,y=x.value;if(Array.isArray(y)){let b=0;for(let A=0;A<y.length;A++){let T=y[A],I=M(T,!0);u(T,x.__data,b),b+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,x.__data)}}function u(x,v,p){typeof x=="number"||typeof x=="boolean"?v[p]=x:x.isMatrix3?(v[p]=x.elements[0],v[p+1]=x.elements[1],v[p+2]=x.elements[2],v[p+3]=0,v[p+4]=x.elements[3],v[p+5]=x.elements[4],v[p+6]=x.elements[5],v[p+7]=0,v[p+8]=x.elements[6],v[p+9]=x.elements[7],v[p+10]=x.elements[8],v[p+11]=0):ArrayBuffer.isView(x)?v.set(x.subarray(0,v.length-p),p):x.toArray(v,p)}function f(x,v,p,S){let E=x.value,y=v+"_"+p;if(Array.isArray(E)){S[y]===void 0&&(S[y]=[]);let b=S[y],A=!1;for(let T=0;T<E.length;T++)d(E[T],b,T)===!0&&(A=!0);return A}return d(E,S,y)}function d(x,v,p){if(v[p]===void 0)return typeof x=="number"||typeof x=="boolean"?v[p]=x:ArrayBuffer.isView(x)?v[p]=x.slice():v[p]=x.clone(),!0;{let S=v[p];if(typeof x=="number"||typeof x=="boolean"){if(S!==x)return v[p]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(S.equals(x)===!1)return S.copy(x),!0}}return!1}function _(x){let v=x.uniforms,p=0,S=16;for(let y=0,b=v.length;y<b;y++){let A=Array.isArray(v[y])?v[y]:[v[y]];for(let T=0,I=A.length;T<I;T++){let P=A[T],D=Array.isArray(P.value)?P.value:[P.value],C=Array.isArray(v[y])||Array.isArray(P.value),N=p;for(let O=0,V=D.length;O<V;O++){let k=D[O],Y=M(k,C),Z=p%S,at=Z%Y.boundary,ut=Z+at;p+=at,ut!==0&&S-ut<Y.storage&&(p+=S-ut),O===0&&(N=p),p+=Y.storage}let U=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new U((p-N)/Float32Array.BYTES_PER_ELEMENT),P.__offset=N}}let E=p%S;return E>0&&(p+=S-E),x.__size=p,x.__cache={},this}function M(x,v){let p={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(p.boundary=4,p.storage=4):x.isVector2?(p.boundary=8,p.storage=8):x.isVector3||x.isColor?(p.boundary=16,p.storage=12):x.isVector4?(p.boundary=16,p.storage=16):x.isMatrix3?(p.boundary=16,p.storage=48):x.isMatrix4?(p.boundary=16,p.storage=64):x.isTexture?Zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(p.boundary=16,p.storage=x.byteLength):Zt("WebGLRenderer: Unsupported uniform value type.",x),v===!0&&(p.boundary=16,p.storage=Math.ceil(p.storage/16)*16),p}function m(x){let v=x.target;v.removeEventListener("dispose",m),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function g(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:g}}var p_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),pi=null;function m_(){return pi===null&&(pi=new Lr(p_,16,16,$i,ii),pi.name="DFG_LUT",pi.minFilter=Mn,pi.magFilter=Mn,pi.wrapS=ci,pi.wrapT=ci,pi.generateMipmaps=!1,pi.needsUpdate=!0),pi}var wl=class{constructor(t={}){let{canvas:e=ld(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Tn}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=o;let M=d,m=new Set([Wa,Va,Ga]),g=new Set([Tn,ni,nr,gs,za,Ha]),x=new Uint32Array(4),v=new Int32Array(4),p={textures:[],min:[],max:[],resolution:[]},S=null,E=null,y=[],b=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,I=!1,P=null,D=null,C=null,N=null;this._outputColorSpace=qe;let U=0,O=0,V=null,k=-1,Y=null,Z=new Pe,at=new Pe,ut=null,q=new Gt(0),lt=0,st=e.width,ft=e.height,ct=1,Ut=null,de=null,zt=new Pe(0,0,st,ft),Yt=new Pe(0,0,st,ft),jt=!1,rt=new qi,bt=new ua,Mt=!1,Nt=!1,Rt=new ye,Qt=new B,Ht=new Pe,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},he=!1;function xe(){return V===null?ct:1}let H=n;function ze(R,z){return e.getContext(R,z)}let tt,pt,Q,dt,Et,Dt,L,w,G,ot,nt,xt,gt,K,j,mt,F,it,et,wt,yt,Tt,Vt;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Xt,!1),e.addEventListener("webglcontextrestored",ne,!1),e.addEventListener("webglcontextcreationerror",It,!1),H===null){let z="webgl2";if(H=ze(z,R),H===null)throw ze(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}oe()}catch(R){throw e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",ne,!1),e.removeEventListener("webglcontextcreationerror",It,!1),Jt("WebGLRenderer: "+R.message),R}function oe(){tt=new Tg(H),tt.init(),yt=new l_(H,tt),pt=new mg(H,tt,t,yt),Q=new o_(H,tt),pt.reversedDepthBuffer&&f&&Q.buffers.depth.setReversed(!0),D=H.createFramebuffer(),C=H.createFramebuffer(),N=H.createFramebuffer(),dt=new Cg(H),Et=new Xx,Dt=new a_(H,tt,Q,Et,pt,yt,dt),L=new wg(T),w=new Pm(H),Tt=new fg(H,w),G=new Ag(H,w,dt,Tt),ot=new Pg(H,G,w,Tt,dt),it=new Ig(H,pt,Dt),j=new gg(Et),nt=new qx(T,L,tt,pt,Tt,j),xt=new d_(T,Et),gt=new Zx,K=new t_(tt),F=new dg(T,L,Q,ot,_,l),mt=new r_(T,ot,pt),Vt=new f_(H,dt,pt,Q),et=new pg(H,tt,dt),wt=new Rg(H,tt,dt),dt.programs=nt.programs,T.capabilities=pt,T.extensions=tt,T.properties=Et,T.renderLists=gt,T.shadowMap=mt,T.state=Q,T.info=dt}M!==Tn&&(A=new Ng(M,e.width,e.height,a,s,r));let _t=new xh(T,H);this.xr=_t,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let R=tt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=tt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ct},this.setPixelRatio=function(R){R!==void 0&&(ct=R,this.setSize(st,ft,!1))},this.getSize=function(R){return R.set(st,ft)},this.setSize=function(R,z,J=!0){if(_t.isPresenting){Zt("WebGLRenderer: Can't change size while VR device is presenting.");return}st=R,ft=z,e.width=Math.floor(R*ct),e.height=Math.floor(z*ct),J===!0&&(e.style.width=R+"px",e.style.height=z+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,R,z)},this.getDrawingBufferSize=function(R){return R.set(st*ct,ft*ct).floor()},this.setDrawingBufferSize=function(R,z,J){st=R,ft=z,ct=J,e.width=Math.floor(R*J),e.height=Math.floor(z*J),this.setViewport(0,0,R,z)},this.setEffects=function(R){if(M===Tn){Jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let z=0;z<R.length;z++)if(R[z].isOutputPass===!0){Zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(Z)},this.getViewport=function(R){return R.copy(zt)},this.setViewport=function(R,z,J,W){R.isVector4?zt.set(R.x,R.y,R.z,R.w):zt.set(R,z,J,W),Q.viewport(Z.copy(zt).multiplyScalar(xe()).round())},this.getScissor=function(R){return R.copy(Yt)},this.setScissor=function(R,z,J,W){R.isVector4?Yt.set(R.x,R.y,R.z,R.w):Yt.set(R,z,J,W),Q.scissor(at.copy(Yt).multiplyScalar(xe()).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(R){Q.setScissorTest(jt=R)},this.setOpaqueSort=function(R){Ut=R},this.setTransparentSort=function(R){de=R},this.getClearColor=function(R){return R.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(R=!0,z=!0,J=!0){let W=0;if(R){let X=!1;if(V!==null){let Ct=V.texture.format;X=m.has(Ct)}if(X){let Ct=V.texture.type,Ft=g.has(Ct),At=F.getClearColor(),Lt=F.getClearAlpha(),kt=At.r,te=At.g,pe=At.b;Ft?(x[0]=kt,x[1]=te,x[2]=pe,x[3]=Lt,H.clearBufferuiv(H.COLOR,0,x)):(v[0]=kt,v[1]=te,v[2]=pe,v[3]=Lt,H.clearBufferiv(H.COLOR,0,v))}else W|=H.COLOR_BUFFER_BIT}z&&(W|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(W|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&H.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),P=R},this.dispose=function(){e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",ne,!1),e.removeEventListener("webglcontextcreationerror",It,!1),F.dispose(),gt.dispose(),K.dispose(),Dt.dispose(),Et.dispose(),L.dispose(),ot.dispose(),G.dispose(),Tt.dispose(),Vt.dispose(),nt.dispose(),_t.dispose(),_t.removeEventListener("sessionstart",zh),_t.removeEventListener("sessionend",Hh),ts.stop()};function Xt(R){R.preventDefault(),jc("WebGLRenderer: Context Lost."),I=!0}function ne(){jc("WebGLRenderer: Context Restored."),I=!1;let R=dt.autoReset,z=mt.enabled,J=mt.autoUpdate,W=mt.needsUpdate,X=mt.type;oe(),dt.autoReset=R,mt.enabled=z,mt.autoUpdate=J,mt.needsUpdate=W,mt.type=X}function It(R){Jt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Ee(R){let z=R.target;z.removeEventListener("dispose",Ee),Ke(z)}function Ke(R){Fi(R),Et.remove(R)}function Fi(R){let z=Et.get(R).programs;z!==void 0&&(z.forEach(function(J){nt.releaseProgram(J)}),R.isShaderMaterial&&nt.releaseShaderCache(R))}this.renderBufferDirect=function(R,z,J,W,X,Ct){z===null&&(z=ce);let Ft=X.isMesh&&X.matrixWorld.determinantAffine()<0,At=tp(R,z,J,W,X);Q.setMaterial(W,Ft);let Lt=J.index,kt=1;if(W.wireframe===!0){if(Lt=G.getWireframeAttribute(J),Lt===void 0)return;kt=2}let te=J.drawRange,pe=J.attributes.position,Ot=te.start*kt,me=(te.start+te.count)*kt;Ct!==null&&(Ot=Math.max(Ot,Ct.start*kt),me=Math.min(me,(Ct.start+Ct.count)*kt)),Lt!==null?(Ot=Math.max(Ot,0),me=Math.min(me,Lt.count)):pe!=null&&(Ot=Math.max(Ot,0),me=Math.min(me,pe.count));let Ve=me-Ot;if(Ve<0||Ve===1/0)return;Tt.setup(X,W,At,J,Lt);let Ie,Te=et;if(Lt!==null&&(Ie=w.get(Lt),Te=wt,Te.setIndex(Ie)),X.isMesh)W.wireframe===!0?(Q.setLineWidth(W.wireframeLinewidth*xe()),Te.setMode(H.LINES)):Te.setMode(H.TRIANGLES);else if(X.isLine){let cn=W.linewidth;cn===void 0&&(cn=1),Q.setLineWidth(cn*xe()),X.isLineSegments?Te.setMode(H.LINES):X.isLineLoop?Te.setMode(H.LINE_LOOP):Te.setMode(H.LINE_STRIP)}else X.isPoints?Te.setMode(H.POINTS):X.isSprite&&Te.setMode(H.TRIANGLES);if(X.isBatchedMesh)if(tt.get("WEBGL_multi_draw"))Te.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let cn=X._multiDrawStarts,Bt=X._multiDrawCounts,yn=X._multiDrawCount,Me=Lt?w.get(Lt).bytesPerElement:1,es=Et.get(W).currentProgram.getUniforms();for(let hn=0;hn<yn;hn++)es.setValue(H,"_gl_DrawID",hn),Te.render(cn[hn]/Me,Bt[hn])}else if(X.isInstancedMesh)Te.renderInstances(Ot,Ve,X.count);else if(J.isInstancedBufferGeometry){let cn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Bt=Math.min(J.instanceCount,cn);Te.renderInstances(Ot,Ve,Bt)}else Te.render(Ot,Ve)};function Bh(R,z,J,W){P!==null&&R.isNodeMaterial&&P.setObject(W,R),Mt===!0&&j.setState(R,J,!1),R.transparent===!0&&R.side===Ge&&R.forceSinglePass===!1?(R.side=ke,R.needsUpdate=!0,fr(R,z,W),R.side=On,R.needsUpdate=!0,fr(R,z,W),R.side=Ge):fr(R,z,W)}this.compile=function(R,z,J=null){J===null&&(J=R),P!==null&&P.renderStart(R,z,J),E=K.get(J),E.init(z),b.push(E),J.traverseVisible(function(X){X.isLight&&X.layers.test(z.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),R!==J&&R.traverseVisible(function(X){X.isLight&&X.layers.test(z.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),E.setupLights(),P!==null&&P.updateLights(E.state.lightsArray),Nt=this.localClippingEnabled,Mt=j.init(this.clippingPlanes,Nt),Mt===!0&&j.setGlobalState(this.clippingPlanes,z),P!==null&&mt.render(E.state.shadowsArray,J,z);let W=new Set;return R.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Ct=X.material;if(Ct)if(Array.isArray(Ct))for(let Ft=0;Ft<Ct.length;Ft++){let At=Ct[Ft];Bh(At,J,z,X),W.add(At)}else Bh(Ct,J,z,X),W.add(Ct)}),E=b.pop(),P!==null&&P.renderEnd(),W},this.compileAsync=function(R,z,J=null){let W=this.compile(R,z,J);return new Promise(X=>{function Ct(){if(W.forEach(function(Ft){let Lt=Et.get(Ft).currentProgram;(Lt===void 0||Lt.isReady())&&W.delete(Ft)}),W.size===0){X(R);return}setTimeout(Ct,10)}tt.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let ql=null;function Qf(R){ql&&ql(R)}function zh(){ts.stop()}function Hh(){ts.start()}let ts=new Vd;ts.setAnimationLoop(Qf),typeof self<"u"&&ts.setContext(self),this.setAnimationLoop=function(R){ql=R,_t.setAnimationLoop(R),R===null?ts.stop():ts.start()},_t.addEventListener("sessionstart",zh),_t.addEventListener("sessionend",Hh),this.render=function(R,z){if(z!==void 0&&z.isCamera!==!0){Jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;P!==null&&P.renderStart(R,z);let J=_t.enabled===!0&&_t.isPresenting===!0,W=A!==null&&(V===null||J)&&A.begin(T,V);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(z),z=_t.getCamera()),R.isScene===!0&&R.onBeforeRender(T,R,z,V),E=K.get(R,b.length),E.init(z),E.state.textureUnits=Dt.getTextureUnits(),b.push(E),Rt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?bt.setFromArrayCamera(z):rt.setFromProjectionMatrix(Rt,kn,z.reversedDepth),Nt=this.localClippingEnabled,Mt=j.init(this.clippingPlanes,Nt),S=gt.get(R,y.length),S.init(),y.push(S),this.info.render.frame++,_t.enabled===!0&&_t.isPresenting===!0){let Ft=T.xr.getDepthSensingMesh();Ft!==null&&Xl(Ft,z,-1/0,T.sortObjects)}Xl(R,z,0,T.sortObjects),S.finish(),P!==null&&P.updateLights(E.state.lightsArray),T.sortObjects===!0&&S.sort(Ut,de),he=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1,he&&F.addToRenderList(S,R),this.info.autoReset===!0&&this.info.reset(),Mt===!0&&j.beginShadows();let X=E.state.shadowsArray;if(mt.render(X,R,z),Mt===!0&&j.endShadows(),(W&&A.hasRenderPass())===!1){let Ft=S.opaque,At=S.transmissive;if(E.setupLights(),z.isArrayCamera){let Lt=z.cameras;if(At.length>0)for(let kt=0,te=Lt.length;kt<te;kt++){let pe=Lt[kt];Gh(Ft,At,R,pe)}he&&F.render(R);for(let kt=0,te=Lt.length;kt<te;kt++){let pe=Lt[kt];kh(S,R,pe,pe.viewport)}}else At.length>0&&Gh(Ft,At,R,z),he&&F.render(R),kh(S,R,z)}V!==null&&O===0&&(Dt.updateMultisampleRenderTarget(V),Dt.updateRenderTargetMipmap(V)),W&&A.end(T),R.isScene===!0&&R.onAfterRender(T,R,z),Tt.resetDefaultState(),k=-1,Y=null,b.pop(),b.length>0?(E=b[b.length-1],Dt.setTextureUnits(E.state.textureUnits),Mt===!0&&j.setGlobalState(T.clippingPlanes,E.state.camera)):E=null,y.pop(),y.length>0?S=y[y.length-1]:S=null,P!==null&&P.renderEnd()};function Xl(R,z,J,W){if(R.visible===!1)return;if(R.layers.test(z.layers)){if(R.isGroup)J=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(z);else if(R.isLight)E.pushLight(R),R.castShadow&&E.pushShadow(R);else if(R.isSprite){let Ft=z.isArrayCamera?bt:rt;if(!R.frustumCulled||R.intersectsFrustum(Ft)){W&&Ht.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Rt);let At=ot.update(R),Lt=R.material;Lt.visible&&S.push(R,At,Lt,J,Ht.z,null,z)}}else if(R.isMesh||R.isLine||R.isPoints){let Ft=z.isArrayCamera?bt:rt;if(!R.frustumCulled||R.intersectsFrustum(Ft)){let At=ot.update(R),Lt=R.material;if(W&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ht.copy(R.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Ht.copy(At.boundingSphere.center)),Ht.applyMatrix4(R.matrixWorld).applyMatrix4(Rt)),Array.isArray(Lt)){let kt=At.groups;for(let te=0,pe=kt.length;te<pe;te++){let Ot=kt[te],me=Lt[Ot.materialIndex];me&&me.visible&&S.push(R,At,me,J,Ht.z,Ot,z)}}else Lt.visible&&S.push(R,At,Lt,J,Ht.z,null,z)}}}let Ct=R.children;for(let Ft=0,At=Ct.length;Ft<At;Ft++)Xl(Ct[Ft],z,J,W)}function kh(R,z,J,W){let{opaque:X,transmissive:Ct,transparent:Ft}=R;E.setupLightsView(J),Mt===!0&&j.setGlobalState(T.clippingPlanes,J),W&&Q.viewport(Z.copy(W)),X.length>0&&wo(X,z,J),Ct.length>0&&wo(Ct,z,J),Ft.length>0&&wo(Ft,z,J),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function Gh(R,z,J,W){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[W.id]===void 0){let Ot=tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[W.id]=new Dn(1,1,{generateMipmaps:!0,type:Ot?ii:Tn,minFilter:Pi,samples:Math.max(4,pt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ge.workingColorSpace})}let Ct=E.state.transmissionRenderTarget[W.id],Ft=W.viewport||Z;Ct.setSize(Ft.z*T.transmissionResolutionScale,Ft.w*T.transmissionResolutionScale);let At=T.getRenderTarget(),Lt=T.getActiveCubeFace(),kt=T.getActiveMipmapLevel();T.setRenderTarget(Ct),T.getClearColor(q),lt=T.getClearAlpha(),lt<1&&T.setClearColor(16777215,.5),T.clear(),he&&F.render(J);let te=T.toneMapping;T.toneMapping=qn;let pe=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),E.setupLightsView(W),Mt===!0&&j.setGlobalState(T.clippingPlanes,W),wo(R,J,W),Dt.updateMultisampleRenderTarget(Ct),Dt.updateRenderTargetMipmap(Ct),tt.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let me=0,Ve=z.length;me<Ve;me++){let Ie=z[me],{object:Te,geometry:cn,material:Bt,group:yn}=Ie;if(Bt.side===Ge&&Te.layers.test(W.layers)){let Me=Bt.side;Bt.side=ke,Bt.needsUpdate=!0,Vh(Te,J,W,cn,Bt,yn),Bt.side=Me,Bt.needsUpdate=!0,Ot=!0}}Ot===!0&&(Dt.updateMultisampleRenderTarget(Ct),Dt.updateRenderTargetMipmap(Ct))}T.setRenderTarget(At,Lt,kt),T.setClearColor(q,lt),pe!==void 0&&(W.viewport=pe),T.toneMapping=te}function wo(R,z,J){let W=z.isScene===!0?z.overrideMaterial:null;for(let X=0,Ct=R.length;X<Ct;X++){let Ft=R[X],{object:At,geometry:Lt,group:kt}=Ft,te=Ft.material;te.allowOverride===!0&&W!==null&&(te=W),At.layers.test(J.layers)&&Vh(At,z,J,Lt,te,kt)}}function Vh(R,z,J,W,X,Ct){P!==null&&X.isNodeMaterial&&P.setObject(R,X),R.onBeforeRender(T,z,J,W,X,Ct),R.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),X.onBeforeRender(T,z,J,W,R,Ct),X.transparent===!0&&X.side===Ge&&X.forceSinglePass===!1?(X.side=ke,X.needsUpdate=!0,T.renderBufferDirect(J,z,W,X,R,Ct),X.side=On,X.needsUpdate=!0,T.renderBufferDirect(J,z,W,X,R,Ct),X.side=Ge):T.renderBufferDirect(J,z,W,X,R,Ct),R.onAfterRender(T,z,J,W,X,Ct)}function Wh(R){let z=0;for(let J of R)J.texture!==null&&z++;return z}function fr(R,z,J){z.isScene!==!0&&(z=ce);let W=Et.get(R),X=E.state.lights,Ct=E.state.shadowsArray,Ft=X.state.version,At=nt.getParameters(R,X.state,Ct,z,J,E.state.lightProbeGridArray),Lt=nt.getProgramCacheKey(At),kt=W.programs;W.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?z.environment:null,W.fog=z.fog;let te=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;W.envMap=L.get(R.envMap||W.environment,te),W.envMapRotation=W.environment!==null&&R.envMap===null?z.environmentRotation:R.envMapRotation,kt===void 0&&(R.addEventListener("dispose",Ee),kt=new Map,W.programs=kt,W.programVariants=new Map);let pe=kt.get(Lt);if(pe!==void 0){if(W.currentProgram===pe&&W.lightsStateVersion===Ft)return Xh(R,At),pe}else At.uniforms=nt.getUniforms(R),P!==null&&R.isNodeMaterial&&P.build(R,J,At),R.onBeforeCompile(At,T),pe=nt.acquireProgram(At,Lt),kt.set(Lt,pe),W.uniforms=At.uniforms;let Ot=W.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ot.clippingPlanes=j.uniform),Xh(R,At),W.needsLights=np(R),W.lightsStateVersion=Ft,W.needsLights&&(Ot.ambientLightColor.value=X.state.ambient,Ot.lightProbe.value=X.state.probe,Ot.sunLights.value=X.state.sun,Ot.sunLightShadows.value=X.state.sunShadow,Ot.directionalLights.value=X.state.directional,Ot.directionalLightShadows.value=X.state.directionalShadow,Ot.spotLights.value=X.state.spot,Ot.spotLightShadows.value=X.state.spotShadow,Ot.rectAreaLights.value=X.state.rectArea,Ot.ltc_1.value=X.state.rectAreaLTC1,Ot.ltc_2.value=X.state.rectAreaLTC2,Ot.pointLights.value=X.state.point,Ot.pointLightShadows.value=X.state.pointShadow,Ot.hemisphereLights.value=X.state.hemi,Ot.sunShadowMatrix.value=X.state.sunShadowMatrix,Ot.sunShadowCascade.value=X.state.sunShadowCascade,Ot.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ot.spotLightMatrix.value=X.state.spotLightMatrix,Ot.spotLightMap.value=X.state.spotLightMap,Ot.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=Wh(E.state.lightProbeGridArray),W.currentProgram=pe,W.uniformsList=null,pe}function jf(R,z,J,W,X){let Ct=Et.get(R),Ft=Ct.currentProgram.id+","+W+","+X,At=Ct.programVariants.get(Ft);return At===void 0?(At=fr(R,z,J),Ct.programVariants.set(Ft,At)):(Ct.currentProgram=At,Ct.uniformsList=null,Ct.outputColorSpace=W,Ct.toneMapping=X),At}function qh(R){if(R.uniformsList===null){let z=R.currentProgram.getUniforms();R.uniformsList=sr.seqWithValue(z.seq,R.uniforms)}return R.uniformsList}function Xh(R,z){let J=Et.get(R);J.outputColorSpace=z.outputColorSpace,J.batching=z.batching,J.batchingColor=z.batchingColor,J.instancing=z.instancing,J.instancingColor=z.instancingColor,J.instancingMorph=z.instancingMorph,J.skinning=z.skinning,J.morphTargets=z.morphTargets,J.morphNormals=z.morphNormals,J.morphColors=z.morphColors,J.morphTargetsCount=z.morphTargetsCount,J.numClippingPlanes=z.numClippingPlanes,J.numIntersection=z.numClipIntersection,J.vertexAlphas=z.vertexAlphas,J.vertexTangents=z.vertexTangents,J.toneMapping=z.toneMapping}function tp(R,z,J,W,X){z.isScene!==!0&&(z=ce),Dt.resetTextureUnits();let Ct=z.fog,Ft=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?z.environment:null,At=V===null?T.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:ge.workingColorSpace,Lt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,kt=L.get(W.envMap||Ft,Lt),te=W.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pe=!!J.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ot=!!J.morphAttributes.position,me=!!J.morphAttributes.normal,Ve=!!J.morphAttributes.color,Ie=qn;W.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Ie=T.toneMapping);let Te=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,cn=Te!==void 0?Te.length:0,Bt=Et.get(W),yn=E.state.lights;if(Mt===!0&&(Nt===!0||R!==Y)){let Fe=R===Y&&W.id===k;j.setState(W,R,Fe)}let Me=!1,es=!1;W.version===Bt.__version?Bt.needsLights&&Bt.lightsStateVersion!==yn.state.version||X.isBatchedMesh&&Bt.batching===!1||!X.isBatchedMesh&&Bt.batching===!0||X.isBatchedMesh&&Bt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Bt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Bt.instancing===!1||!X.isInstancedMesh&&Bt.instancing===!0||X.isSkinnedMesh&&Bt.skinning===!1||!X.isSkinnedMesh&&Bt.skinning===!0||X.isInstancedMesh&&Bt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Bt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Bt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Bt.instancingMorph===!1&&X.morphTexture!==null||Bt.envMap!==kt||W.fog===!0&&Bt.fog!==Ct||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==j.numPlanes||Bt.numIntersection!==j.numIntersection)||Bt.vertexAlphas!==te||Bt.vertexTangents!==pe||Bt.morphTargets!==Ot||Bt.morphNormals!==me||Bt.morphColors!==Ve||Bt.morphTargetsCount!==cn||Bt.numLightProbeGrids!==Wh(E.state.lightProbeGridArray)?Me=!0:(Bt.outputColorSpace!==At||Bt.toneMapping!==Ie)&&(es=!0):(Me=!0,Bt.__version=W.version);let hn=Bt.currentProgram;(Me===!0||es===!0)&&(hn=es===!0?jf(W,z,X,At,Ie):fr(W,z,X),P&&W.isNodeMaterial&&P.onUpdateProgram(W,hn,Bt));let To=!1,Oi=!1,ns=!1,_e=hn.getUniforms(),sn=Bt.uniforms;if(Q.useProgram(hn.program)&&(To=!0,Oi=!0,ns=!0),W.id!==k&&(k=W.id,Oi=!0),To||Y!==R){Q.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),_e.setValue(H,"projectionMatrix",R.projectionMatrix),_e.setValue(H,"viewMatrix",R.matrixWorldInverse);let Qe=_e.map.cameraPosition;Qe!==void 0&&Qe.setValue(H,Qt.setFromMatrixPosition(R.matrixWorld)),pt.logarithmicDepthBuffer&&_e.setValue(H,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&_e.setValue(H,"isOrthographic",R.isOrthographicCamera===!0),Y!==R&&(Y=R,Oi=!0,ns=!0)}if(Bt.needsLights&&(yn.state.sunShadowMap.length>0&&_e.setValue(H,"sunShadowMap",yn.state.sunShadowMap,Dt),yn.state.directionalShadowMap.length>0&&_e.setValue(H,"directionalShadowMap",yn.state.directionalShadowMap,Dt),yn.state.spotShadowMap.length>0&&_e.setValue(H,"spotShadowMap",yn.state.spotShadowMap,Dt),yn.state.pointShadowMap.length>0&&_e.setValue(H,"pointShadowMap",yn.state.pointShadowMap,Dt)),X.isSkinnedMesh){_e.setOptional(H,X,"bindMatrix"),_e.setOptional(H,X,"bindMatrixInverse");let Fe=X.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),_e.setValue(H,"boneTexture",Fe.boneTexture,Dt))}X.isBatchedMesh&&(_e.setOptional(H,X,"batchingTexture"),_e.setValue(H,"batchingTexture",X._matricesTexture,Dt),_e.setOptional(H,X,"batchingIdTexture"),_e.setValue(H,"batchingIdTexture",X._indirectTexture,Dt),_e.setOptional(H,X,"batchingColorTexture"),X._colorsTexture!==null&&_e.setValue(H,"batchingColorTexture",X._colorsTexture,Dt));let $n=J.morphAttributes;if(($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0)&&it.update(X,J,hn),(Oi||Bt.receiveShadow!==X.receiveShadow)&&(Bt.receiveShadow=X.receiveShadow,_e.setValue(H,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&z.environment!==null&&(sn.envMapIntensity.value=z.environmentIntensity),sn.dfgLUT!==void 0&&(sn.dfgLUT.value=m_()),Oi){if(_e.setValue(H,"toneMappingExposure",T.toneMappingExposure),Bt.needsLights&&ep(sn,ns),Ct&&W.fog===!0&&xt.refreshFogUniforms(sn,Ct),xt.refreshMaterialUniforms(sn,W,ct,ft,E.state.transmissionRenderTarget[R.id]),Bt.needsLights&&Bt.numLightProbeGrids>0){let Fe=p,Qe=0;for(let _i of E.state.lightProbeGridArray)_i.texture!==null&&(Fe.textures[Qe]=_i.texture,Fe.min[Qe]=_i.boundingBox.min,Fe.max[Qe]=_i.boundingBox.max,Fe.resolution[Qe]=_i.resolution,Qe++);for(let _i in Fe)Fe[_i].length=Qe;sn.probesSH.value=Fe.textures,sn.probesMin.value=Fe.min,sn.probesMax.value=Fe.max,sn.probesResolution.value=Fe.resolution}sr.upload(H,qh(Bt),sn,Dt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(sr.upload(H,qh(Bt),sn,Dt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&_e.setValue(H,"center",X.center),_e.setValue(H,"modelViewMatrix",X.modelViewMatrix),_e.setValue(H,"normalMatrix",X.normalMatrix),_e.setValue(H,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let Fe=W.uniformsGroups;for(let Qe=0,_i=Fe.length;Qe<_i;Qe++){let Zh=Fe[Qe];Vt.update(Zh,hn),Vt.bind(Zh,hn)}}return hn}function ep(R,z){R.ambientLightColor.needsUpdate=z,R.lightProbe.needsUpdate=z,R.sunLights.needsUpdate=z,R.sunLightShadows.needsUpdate=z,R.directionalLights.needsUpdate=z,R.directionalLightShadows.needsUpdate=z,R.pointLights.needsUpdate=z,R.pointLightShadows.needsUpdate=z,R.spotLights.needsUpdate=z,R.spotLightShadows.needsUpdate=z,R.rectAreaLights.needsUpdate=z,R.hemisphereLights.needsUpdate=z}function np(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(R,z,J){let W=Et.get(R);W.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Et.get(R.texture).__webglTexture=z,Et.get(R.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:J,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,z){let J=Et.get(R);J.__webglFramebuffer=z,J.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(R,z=0,J=0){V=R,U=z,O=J;let W=null,X=!1,Ct=!1;if(R){let At=Et.get(R);if(At.__useDefaultFramebuffer!==void 0){Q.bindFramebuffer(H.FRAMEBUFFER,At.__webglFramebuffer),Z.copy(R.viewport),at.copy(R.scissor),ut=R.scissorTest,Q.viewport(Z),Q.scissor(at),Q.setScissorTest(ut),k=-1;return}else if(At.__webglFramebuffer===void 0)Dt.setupRenderTarget(R);else if(At.__hasExternalTextures)Dt.rebindTextures(R,Et.get(R.texture).__webglTexture,Et.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let te=R.depthTexture;if(At.__boundDepthTexture!==te){if(te!==null&&Et.has(te)&&(R.width!==te.image.width||R.height!==te.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Dt.setupDepthRenderbuffer(R)}}let Lt=R.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(Ct=!0);let kt=Et.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(kt[z])?W=kt[z][J]:W=kt[z],X=!0):R.samples>0&&Dt.useMultisampledRTT(R)===!1?W=Et.get(R).__webglMultisampledFramebuffer:Array.isArray(kt)?W=kt[J]:W=kt,Z.copy(R.viewport),at.copy(R.scissor),ut=R.scissorTest}else Z.copy(zt).multiplyScalar(ct).floor(),at.copy(Yt).multiplyScalar(ct).floor(),ut=jt;if(J!==0&&(W=D),Q.bindFramebuffer(H.FRAMEBUFFER,W)&&Q.drawBuffers(R,W),Q.viewport(Z),Q.scissor(at),Q.setScissorTest(ut),X){let At=Et.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+z,At.__webglTexture,J)}else if(Ct){let At=z;for(let Lt=0;Lt<R.textures.length;Lt++){let kt=Et.get(R.textures[Lt]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Lt,kt.__webglTexture,J,At)}}else if(R!==null&&J!==0){let At=Et.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,At.__webglTexture,J)}k=-1};function Yh(R){let z=Et.get(R);return(z.__readFormat!==R.format||z.__readType!==R.type)&&(z.__readFormat=R.format,z.__readType=R.type,z.__formatReadable=pt.textureFormatReadable(R.format),z.__typeReadable=pt.textureTypeReadable(R.type)),z}this.readRenderTargetPixels=function(R,z,J,W,X,Ct,Ft,At=0){if(!(R&&R.isWebGLRenderTarget)){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=Et.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ft!==void 0&&(Lt=Lt[Ft],Array.isArray(Lt)&&(Lt=Lt[0])),Lt){Q.bindFramebuffer(H.FRAMEBUFFER,Lt);try{let kt=R.textures[At],te=kt.format,pe=kt.type;R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+At);let Ot=Yh(kt);if(Ot.__formatReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ot.__typeReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=R.width-W&&J>=0&&J<=R.height-X&&H.readPixels(z,J,W,X,yt.convert(te),yt.convert(pe),Ct)}finally{let kt=V!==null?Et.get(V).__webglFramebuffer:null;Q.bindFramebuffer(H.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(R,z,J,W,X,Ct,Ft,At=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=Et.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ft!==void 0&&(Lt=Lt[Ft],Array.isArray(Lt)&&(Lt=Lt[0])),Lt)if(z>=0&&z<=R.width-W&&J>=0&&J<=R.height-X){Q.bindFramebuffer(H.FRAMEBUFFER,Lt);let kt=R.textures[At],te=kt.format,pe=kt.type;R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+At);let Ot=Yh(kt);if(Ot.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ot.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let me=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,me),H.bufferData(H.PIXEL_PACK_BUFFER,Ct.byteLength,H.STREAM_READ),H.readPixels(z,J,W,X,yt.convert(te),yt.convert(pe),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let Ve=V!==null?Et.get(V).__webglFramebuffer:null;Q.bindFramebuffer(H.FRAMEBUFFER,Ve);let Ie=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await hd(H,Ie,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,me),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Ct),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(me),H.deleteSync(Ie),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,z=null,J=0){let W=Math.pow(2,-J),X=Math.floor(R.image.width*W),Ct=Math.floor(R.image.height*W),Ft=z!==null?z.x:0,At=z!==null?z.y:0;Dt.setTexture2D(R,0),H.copyTexSubImage2D(H.TEXTURE_2D,J,0,0,Ft,At,X,Ct),Q.unbindTexture()},this.copyTextureToTexture=function(R,z,J=null,W=null,X=0,Ct=0){let Ft,At,Lt,kt,te,pe,Ot,me,Ve,Ie=R.isCompressedTexture?R.mipmaps[Ct]:R.image;if(J!==null)Ft=J.max.x-J.min.x,At=J.max.y-J.min.y,Lt=J.isBox3?J.max.z-J.min.z:1,kt=J.min.x,te=J.min.y,pe=J.isBox3?J.min.z:0;else{let _e=Math.pow(2,-X);Ft=Math.floor(Ie.width*_e),At=Math.floor(Ie.height*_e),R.isDataArrayTexture?Lt=Ie.depth:R.isData3DTexture?Lt=Math.floor(Ie.depth*_e):Lt=1,kt=0,te=0,pe=0}W!==null?(Ot=W.x,me=W.y,Ve=W.z):(Ot=0,me=0,Ve=0);let Te=yt.convert(z.format),cn=yt.convert(z.type),Bt;z.isData3DTexture?(Dt.setTexture3D(z,0),Bt=H.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Dt.setTexture2DArray(z,0),Bt=H.TEXTURE_2D_ARRAY):(Dt.setTexture2D(z,0),Bt=H.TEXTURE_2D),Q.activeTexture(H.TEXTURE0),Q.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,z.flipY),Q.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),Q.pixelStorei(H.UNPACK_ALIGNMENT,z.unpackAlignment);let yn=Q.getParameter(H.UNPACK_ROW_LENGTH),Me=Q.getParameter(H.UNPACK_IMAGE_HEIGHT),es=Q.getParameter(H.UNPACK_SKIP_PIXELS),hn=Q.getParameter(H.UNPACK_SKIP_ROWS),To=Q.getParameter(H.UNPACK_SKIP_IMAGES);Q.pixelStorei(H.UNPACK_ROW_LENGTH,Ie.width),Q.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ie.height),Q.pixelStorei(H.UNPACK_SKIP_PIXELS,kt),Q.pixelStorei(H.UNPACK_SKIP_ROWS,te),Q.pixelStorei(H.UNPACK_SKIP_IMAGES,pe);let Oi=R.isDataArrayTexture||R.isData3DTexture,ns=z.isDataArrayTexture||z.isData3DTexture;if(R.isDepthTexture){let _e=Et.get(R),sn=Et.get(z),$n=Et.get(_e.__renderTarget),Fe=Et.get(sn.__renderTarget);Q.bindFramebuffer(H.READ_FRAMEBUFFER,$n.__webglFramebuffer),Q.bindFramebuffer(H.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let Qe=0;Qe<Lt;Qe++)Oi&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Et.get(R).__webglTexture,X,pe+Qe),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Et.get(z).__webglTexture,Ct,Ve+Qe)),H.blitFramebuffer(kt,te,kt+Ft,te+At,Ot,me,Ot+Ft,me+At,H.DEPTH_BUFFER_BIT,H.NEAREST);Q.bindFramebuffer(H.READ_FRAMEBUFFER,null),Q.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(X!==0||R.isRenderTargetTexture||Et.has(R)){let _e=Et.get(R),sn=Et.get(z);Q.bindFramebuffer(H.READ_FRAMEBUFFER,C),Q.bindFramebuffer(H.DRAW_FRAMEBUFFER,N);for(let $n=0;$n<Lt;$n++)Oi?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,_e.__webglTexture,X,pe+$n):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,_e.__webglTexture,X),ns?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,sn.__webglTexture,Ct,Ve+$n):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,sn.__webglTexture,Ct),X!==0?H.blitFramebuffer(kt,te,kt+Ft,te+At,Ot,me,Ot+Ft,me+At,H.COLOR_BUFFER_BIT,H.NEAREST):ns?H.copyTexSubImage3D(Bt,Ct,Ot,me,Ve+$n,kt,te,Ft,At):H.copyTexSubImage2D(Bt,Ct,Ot,me,kt,te,Ft,At);Q.bindFramebuffer(H.READ_FRAMEBUFFER,null),Q.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else ns?R.isDataTexture||R.isData3DTexture?H.texSubImage3D(Bt,Ct,Ot,me,Ve,Ft,At,Lt,Te,cn,Ie.data):z.isCompressedArrayTexture?H.compressedTexSubImage3D(Bt,Ct,Ot,me,Ve,Ft,At,Lt,Te,Ie.data):H.texSubImage3D(Bt,Ct,Ot,me,Ve,Ft,At,Lt,Te,cn,Ie):R.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Ct,Ot,me,Ft,At,Te,cn,Ie.data):R.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Ct,Ot,me,Ie.width,Ie.height,Te,Ie.data):H.texSubImage2D(H.TEXTURE_2D,Ct,Ot,me,Ft,At,Te,cn,Ie);Q.pixelStorei(H.UNPACK_ROW_LENGTH,yn),Q.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Me),Q.pixelStorei(H.UNPACK_SKIP_PIXELS,es),Q.pixelStorei(H.UNPACK_SKIP_ROWS,hn),Q.pixelStorei(H.UNPACK_SKIP_IMAGES,To),Ct===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&H.generateMipmap(Bt),Q.unbindTexture()},this.initRenderTarget=function(R){Et.get(R).__webglFramebuffer===void 0&&Dt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Dt.setTextureCube(R,0):R.isData3DTexture?Dt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Dt.setTexture2DArray(R,0):Dt.setTexture2D(R,0),Q.unbindTexture()},this.resetState=function(){U=0,O=0,V=null,Q.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}};var tf="1.3.30";function sf(i,t,e){return Math.max(i,Math.min(t,e))}function g_(i,t,e){return(1-e)*i+e*t}function x_(i,t,e,n){return g_(i,t,1-Math.exp(-e*n))}function __(i,t){return(i%t+t)%t}var y_=.05,v_=class{isRunning=!1;value=0;from=0;to=0;currentTime=0;lerp;duration;easing;onUpdate;advance(i){if(!this.isRunning)return;let t=!1;if(this.duration&&this.easing){this.currentTime+=i;let e=sf(0,this.currentTime/this.duration,1);t=e>=1;let n=t?1:this.easing(e);this.value=this.from+(this.to-this.from)*n}else this.lerp?(this.value=x_(this.value,this.to,this.lerp*60,i),Math.abs(this.to-this.value)<y_&&(this.value=this.to,t=!0)):(this.value=this.to,t=!0);t&&this.stop(),this.onUpdate?.(this.value,t)}stop(){this.isRunning=!1}fromTo(i,t,{lerp:e,duration:n,easing:s,onStart:r,onUpdate:o}){this.from=this.value=i,this.to=t,this.lerp=e,this.duration=n,this.easing=s,this.currentTime=0,this.isRunning=!0,r?.(),this.onUpdate=o}};function M_(i,t){let e;return function(...n){clearTimeout(e),e=setTimeout(()=>{e=void 0,i.apply(this,n)},t)}}var S_=class{wrapper;content;width=0;height=0;scrollHeight=0;scrollWidth=0;debouncedResize;wrapperResizeObserver;contentResizeObserver;constructor(i,t,{autoResize:e=!0,debounce:n=250}={}){this.wrapper=i,this.content=t,e&&(this.debouncedResize=M_(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}resize=()=>{this.onWrapperResize(),this.onContentResize()};onWrapperResize=()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)};onContentResize=()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)};get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},rf=class{events={};emit(i,...t){let e=this.events[i]||[];for(let n=0,s=e.length;n<s;n++)e[n]?.(...t)}on(i,t){return this.events[i]?this.events[i].push(t):this.events[i]=[t],()=>{this.events[i]=this.events[i]?.filter(e=>t!==e)}}off(i,t){this.events[i]=this.events[i]?.filter(e=>t!==e)}destroy(){this.events={}}},b_=100/6,Ji={passive:!1};function ef(i,t){return i===1?b_:i===2?t:1}var E_=class{element;options;touchStart={x:0,y:0};lastDelta={x:0,y:0};window={width:0,height:0};emitter=new rf;constructor(i,t={wheelMultiplier:1,touchMultiplier:1}){this.element=i,this.options=t,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,Ji),this.element.addEventListener("touchstart",this.onTouchStart,Ji),this.element.addEventListener("touchmove",this.onTouchMove,Ji),this.element.addEventListener("touchend",this.onTouchEnd,Ji)}on(i,t){return this.emitter.on(i,t)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,Ji),this.element.removeEventListener("touchstart",this.onTouchStart,Ji),this.element.removeEventListener("touchmove",this.onTouchMove,Ji),this.element.removeEventListener("touchend",this.onTouchEnd,Ji)}onTouchStart=i=>{let{clientX:t,clientY:e}=i.targetTouches?i.targetTouches[0]:i;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:i})};onTouchMove=i=>{let{clientX:t,clientY:e}=i.targetTouches?i.targetTouches[0]:i,n=-(t-this.touchStart.x)*this.options.touchMultiplier,s=-(e-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:n,y:s},this.emitter.emit("scroll",{deltaX:n,deltaY:s,event:i})};onTouchEnd=i=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:i})};onWheel=i=>{let{deltaX:t,deltaY:e,deltaMode:n}=i,s=ef(n,this.window.width),r=ef(n,this.window.height);t*=s,e*=r,t*=this.options.wheelMultiplier,e*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:t,deltaY:e,event:i})};onWindowResize=()=>{this.window={width:window.innerWidth,height:window.innerHeight}}},nf=i=>Math.min(1,1.001-2**(-10*i)),ho=new WeakMap,of=class af{_isScrolling=!1;_isStopped=!1;_isLocked=!1;_isManuallyLocked=!1;_preventNextNativeScrollEvent=!1;_resetVelocityTimeout=null;_rafId=null;_isDraggingSelection=!1;nestedInstances=new Set;_nestedSweepFrame=0;_adopter=null;reducedMotionMediaQuery=window.matchMedia("(prefers-reduced-motion: reduce)");isTouching;isIos;time=0;userData={};lastVelocity=0;velocity=0;direction=0;options;targetScroll;animatedScroll;animate=new v_;emitter=new rf;dimensions;virtualScroll;static get(t){return ho.get(t)}constructor({wrapper:t=window,content:e=document.documentElement,eventsTarget:n=t,smoothWheel:s=!0,syncTouch:r=!1,syncTouchLerp:o=.075,touchInertiaExponent:a=1.7,duration:l,easing:c,lerp:h=.1,infinite:u=!1,orientation:f="vertical",gestureOrientation:d=f==="horizontal"?"both":"vertical",touchMultiplier:_=1,wheelMultiplier:M=1,autoResize:m=!0,prevent:g,virtualScroll:x,overscroll:v=!0,autoRaf:p=!1,anchors:S=!1,autoToggle:E=!1,allowNestedScroll:y=!1,__experimental__naiveDimensions:b=!1,naiveDimensions:A=b,stopInertiaOnNavigate:T=!1,respectReducedMotion:I=!0}={}){window.lenisVersion=tf,window.lenis||(window.lenis={}),window.lenis.version=tf,f==="horizontal"&&(window.lenis.horizontal=!0),r===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!t||t===document.documentElement)&&(t=window),typeof l=="number"&&typeof c!="function"?c=nf:typeof c=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:t,content:e,eventsTarget:n,smoothWheel:s,syncTouch:r,syncTouchLerp:o,touchInertiaExponent:a,duration:l,easing:c,lerp:h,infinite:u,gestureOrientation:d,orientation:f,touchMultiplier:_,wheelMultiplier:M,autoResize:m,prevent:g,virtualScroll:x,overscroll:v,autoRaf:p,anchors:S,autoToggle:E,allowNestedScroll:y,naiveDimensions:A,stopInertiaOnNavigate:T,respectReducedMotion:I},this.dimensions=new S_(t,e,{autoResize:m}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new E_(n,{touchMultiplier:_,wheelMultiplier:M}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),ho.set(this.rootElement,this)}destroy(){for(let t of this.nestedInstances)t.destroy();this.nestedInstances.clear(),ho.get(this.rootElement)===this&&ho.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(t,e){return this.emitter.on(t,e)}off(t,e){return this.emitter.off(t,e)}onScrollEnd=t=>{t instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&t.stopPropagation()};dispatchScrollendEvent=()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))};get overflow(){let t=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[t]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}onTransitionEnd=t=>{t.propertyName?.includes("overflow")&&t.target===this.rootElement&&this.checkOverflow()};setScroll(t){this.isHorizontal?this.options.wrapper.scrollTo({left:t,behavior:"instant"}):this.options.wrapper.scrollTo({top:t,behavior:"instant"})}onClick=t=>{let e=t.composedPath().filter(s=>s instanceof HTMLAnchorElement&&s.href).map(s=>new URL(s.href)),n=new URL(window.location.href);if(this.options.anchors){let s=e.find(r=>n.host===r.host&&n.pathname===r.pathname&&r.hash);if(s){let r=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,o=decodeURIComponent(s.hash);this.scrollTo(o,r);return}}if(this.options.stopInertiaOnNavigate&&e.some(s=>n.host===s.host&&n.pathname!==s.pathname)){this.internalReset();return}};onPointerDown=t=>{t.button===1&&this.internalReset()};isTouchOnSelectionHandle(t){let e=window.getSelection();if(!e||e.isCollapsed||e.rangeCount===0)return!1;let n=t.targetTouches[0]??t.changedTouches[0];if(!n)return!1;let s=e.getRangeAt(0).getClientRects();if(s.length===0)return!1;let r=s[0],o=s[s.length-1],a=40,l=Math.hypot(n.clientX-r.left,n.clientY-r.top)<=a,c=Math.hypot(n.clientX-o.right,n.clientY-o.bottom)<=a;return l||c}onVirtualScroll=t=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(t)===!1)return;let{deltaX:e,deltaY:n,event:s}=t;if(this.emitter.emit("virtual-scroll",{deltaX:e,deltaY:n,event:s}),s.ctrlKey||s.lenisStopPropagation)return;let r=s.type.includes("touch"),o=s.type.includes("wheel");if(r&&this.isIos&&(s.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(s)),this._isDraggingSelection)){s.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=s.type==="touchstart"||s.type==="touchmove";let a=e===0&&n===0;if(this.options.syncTouch&&r&&s.type==="touchstart"&&a&&!this.isStopped&&!this.isLocked){this.internalReset();return}let l=this.options.gestureOrientation==="vertical"&&n===0||this.options.gestureOrientation==="horizontal"&&e===0,c=this.options.allowNestedScroll==="smooth";if(a||l&&!c)return;let h=Math.abs(e)>=Math.abs(n)?"horizontal":"vertical";if(this._adopter&&h!==(this.isHorizontal?"horizontal":"vertical"))return;let u=s.composedPath();u=u.slice(0,u.indexOf(this.rootElement));let f=this.options.prevent,d=p=>typeof f=="function"&&f?.(p)||p.hasAttribute?.("data-lenis-prevent")||h==="vertical"&&p.hasAttribute?.("data-lenis-prevent-vertical")||h==="horizontal"&&p.hasAttribute?.("data-lenis-prevent-horizontal")||r&&p.hasAttribute?.("data-lenis-prevent-touch")||o&&p.hasAttribute?.("data-lenis-prevent-wheel"),_=u.find(p=>p instanceof HTMLElement&&(d(p)||this.options.allowNestedScroll&&this.hasNestedScroll(p,{deltaX:e,deltaY:n})));if(_){c&&(o&&this.options.smoothWheel||r&&this.options.syncTouch)&&!u.slice(u.indexOf(_)).some(p=>p instanceof HTMLElement&&d(p))&&this.isNestedAdoptable(_)&&this.adoptNestedScroller(_,t);return}if(l)return;let M=this.options.syncTouch&&r||this.options.smoothWheel&&o,m=!M&&s.type==="touchmove"&&!s.cancelable;if(this.isStopped||this.isLocked&&!m){s.cancelable&&s.preventDefault();return}if(!M){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),s.lenisStopPropagation=!0;return}let g=n;this.options.gestureOrientation==="both"?g=Math.abs(n)>Math.abs(e)?n:e:this.options.gestureOrientation==="horizontal"&&(g=e),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?g:n)>0||this.animatedScroll===this.limit&&(this._adopter?g:n)<0))&&(s.lenisStopPropagation=!0),s.cancelable&&s.preventDefault();let x=r&&this.options.syncTouch,v=r&&s.type==="touchend";v&&(g=Math.sign(g)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+g,{programmatic:!1,...x?{lerp:v?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})};resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}onNativeScroll=()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let t=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-t,this.direction=Math.sign(this.animatedScroll-t),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}};settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}raf=t=>{let e=this.time||t;if(this.time=t,this.animate.advance((t-e)*.001),this.nestedInstances.size>0){for(let n of this.nestedInstances)n.time=e,n.raf(t);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)};get isAnimating(){if(this.animate.isRunning)return!0;for(let t of this.nestedInstances)if(t.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(t=>{this.time=t-1e3/60,this.raf(t)}))}scrollTo(t,{offset:e=0,immediate:n=!1,lock:s=!1,programmatic:r=!0,lerp:o=r?this.options.lerp:void 0,duration:a=r?this.options.duration:void 0,easing:l=r?this.options.easing:void 0,onStart:c,onComplete:h,force:u=!1,userData:f}={}){if(this.prefersReducedMotion&&(r?n=!0:(o=1,a=void 0,l=void 0)),(this.isStopped||this._isLocked)&&!u)return;let d=t,_=e;if(typeof d=="string"&&["top","left","start","#"].includes(d))d=0;else if(typeof d=="string"&&["bottom","right","end"].includes(d))d=this.limit;else{let M=null;if(typeof d=="string"?(M=d.startsWith("#")?document.getElementById(d.slice(1)):document.querySelector(d),M||(d==="#top"?d=0:console.warn("Lenis: Target not found",d))):d instanceof Element&&(M=d),M){if(this.options.wrapper!==window){let S=this.rootElement.getBoundingClientRect();_-=this.isHorizontal?S.left:S.top}let m=M.getBoundingClientRect(),g=getComputedStyle(M),x=this.isHorizontal?Number.parseFloat(g.scrollMarginLeft):Number.parseFloat(g.scrollMarginTop),v=getComputedStyle(this.rootElement),p=this.isHorizontal?Number.parseFloat(v.scrollPaddingLeft):Number.parseFloat(v.scrollPaddingTop);d=(this.isHorizontal?m.left:m.top)+this.animatedScroll-(Number.isNaN(x)?0:x)-(Number.isNaN(p)?0:p)}}if(typeof d=="number"){if(d+=_,this.options.infinite){if(r){this.targetScroll=this.animatedScroll=this.scroll;let M=d-this.animatedScroll;M>this.limit/2?d-=this.limit:M<-this.limit/2&&(d+=this.limit)}}else d=sf(0,d,this.limit);if(d===this.targetScroll){c?.(this),h?.(this);return}if(this.userData=f??{},n){this.animatedScroll=this.targetScroll=d,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}r||(this.targetScroll=d),typeof a=="number"&&typeof l!="function"?l=nf:typeof l=="function"&&typeof a!="number"&&(a=1),this.animate.fromTo(this.animatedScroll,d,{duration:a,easing:l,lerp:o,onStart:()=>{s&&(this.isLocked=!0),this.isScrolling="smooth",c?.(this)},onUpdate:(M,m)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=M-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=M,this.setScroll(this.scroll),r&&(this.targetScroll=M),m||this.emit(),m&&(this.internalReset(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let t of this.nestedInstances)t.rootElement.isConnected||(this.nestedInstances.delete(t),t.destroy())}isNestedAdoptable(t){return!(ho.has(t)||t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement||t.isContentEditable)}adoptNestedScroller(t,e){let n=getComputedStyle(t),s=["auto","overlay","scroll"].includes(n.overflowX)&&t.scrollWidth>t.clientWidth,r=["auto","overlay","scroll"].includes(n.overflowY)&&t.scrollHeight>t.clientHeight,o=s&&!r?"horizontal":"vertical",a=window.lenis?.horizontal,l=new af({wrapper:t,content:t.firstElementChild??t,eventsTarget:t,orientation:o,gestureOrientation:o,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._adopter=this,window.lenis&&(window.lenis.horizontal=a),this.nestedInstances.add(l),e.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(e)}hasNestedScroll(t,{deltaX:e,deltaY:n}){let s=Date.now();t._lenis||(t._lenis={});let r=t._lenis,o,a,l,c,h,u,f,d,_,M;if(s-(r.time??0)>2e3){r.time=Date.now();let y=window.getComputedStyle(t);if(r.computedStyle=y,o=["auto","overlay","scroll"].includes(y.overflowX),a=["auto","overlay","scroll"].includes(y.overflowY),h=["auto"].includes(y.overscrollBehaviorX),u=["auto"].includes(y.overscrollBehaviorY),r.hasOverflowX=o,r.hasOverflowY=a,!(o||a))return!1;f=t.scrollWidth,d=t.scrollHeight,_=t.clientWidth,M=t.clientHeight,l=f>_,c=d>M,r.isScrollableX=l,r.isScrollableY=c,r.scrollWidth=f,r.scrollHeight=d,r.clientWidth=_,r.clientHeight=M,r.hasOverscrollBehaviorX=h,r.hasOverscrollBehaviorY=u}else l=r.isScrollableX,c=r.isScrollableY,o=r.hasOverflowX,a=r.hasOverflowY,f=r.scrollWidth,d=r.scrollHeight,_=r.clientWidth,M=r.clientHeight,h=r.hasOverscrollBehaviorX,u=r.hasOverscrollBehaviorY;if(!(o&&l||a&&c))return!1;let m=Math.abs(e)>=Math.abs(n)?"horizontal":"vertical",g,x,v,p,S,E;if(m==="horizontal")g=Math.round(t.scrollLeft),x=f-_,v=e,p=o,S=l,E=h;else if(m==="vertical")g=Math.round(t.scrollTop),x=d-M,v=n,p=a,S=c,E=u;else return!1;return!E&&(g>=x||g<=0)?!0:(v>0?g<x:g>0)&&p&&S}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let t=this.options.wrapper;return this.isHorizontal?t.scrollX??t.scrollLeft:t.scrollY??t.scrollTop}get scroll(){return this.options.infinite?__(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(t){this._isScrolling!==t&&(this._isScrolling=t,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(t){this._isStopped!==t&&(this._isStopped=t,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(t){this._isLocked!==t&&(this._isLocked=t,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let t="lenis";return this.options.autoToggle&&(t+=" lenis-autoToggle"),this.isStopped&&(t+=" lenis-stopped"),this.isLocked&&(t+=" lenis-locked"),this.isScrolling&&(t+=" lenis-scrolling"),this.isScrolling==="smooth"&&(t+=" lenis-smooth"),t}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(t=>{this.rootElement.classList.add(t)})}cleanUpClassName(){for(let t of Array.from(this.rootElement.classList))(t==="lenis"||t.startsWith("lenis-"))&&this.rootElement.classList.remove(t)}};var Rl=class extends Ii{constructor(t){super(t)}load(t,e,n,s){let r=this,o=new Yr(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(a){let l=r.parse(JSON.parse(a));e&&e(l)},n,s)}parse(t){return new uo(t)}},uo=class{constructor(t){this.isFont=!0,this.type="Font",this.data=t}generateShapes(t,e=100,n="ltr"){let s=[],r=w_(t,e,this.data,n);for(let o=0,a=r.length;o<a;o++)s.push(...r[o].toShapes());return s}};function w_(i,t,e,n){let s=Array.from(i),r=t/e.resolution,o=(e.boundingBox.yMax-e.boundingBox.yMin+e.underlineThickness)*r,a=[],l=0,c=0;(n=="rtl"||n=="tb")&&s.reverse();for(let h=0;h<s.length;h++){let u=s[h];if(u===`
`)l=0,c-=o;else{let f=T_(u,r,l,c,e);n=="tb"?(l=0,c+=e.ascender*r):l+=f.offsetX,a.push(f.path)}}return a}function T_(i,t,e,n,s){let r=s.glyphs[i]||s.glyphs["?"];if(!r){console.error('THREE.Font: character "'+i+'" does not exists in font family '+s.familyName+".");return}let o=new Kr,a,l,c,h,u,f,d,_;if(r.o){let M=r._cachedOutline||(r._cachedOutline=r.o.split(" "));for(let m=0,g=M.length;m<g;)switch(M[m++]){case"m":a=M[m++]*t+e,l=M[m++]*t+n,o.moveTo(a,l);break;case"l":a=M[m++]*t+e,l=M[m++]*t+n,o.lineTo(a,l);break;case"q":c=M[m++]*t+e,h=M[m++]*t+n,u=M[m++]*t+e,f=M[m++]*t+n,o.quadraticCurveTo(u,f,c,h);break;case"b":c=M[m++]*t+e,h=M[m++]*t+n,u=M[m++]*t+e,f=M[m++]*t+n,d=M[m++]*t+e,_=M[m++]*t+n,o.bezierCurveTo(u,f,d,_,c,h);break}}return{offsetX:r.ha*t,path:o}}var Cl=class i extends pn{constructor(t,e={}){let n=e.font;if(n===void 0)super();else{let s=n.generateShapes(t,e.size,e.direction);e.depth===void 0&&(e.depth=50),e.bevelThickness===void 0&&(e.bevelThickness=10),e.bevelSize===void 0&&(e.bevelSize=8),e.bevelEnabled===void 0&&(e.bevelEnabled=!1),super(s,e)}this.type="TextGeometry"}toJSON(){return super.toJSON()}static fromJSON(t){let e=t.options;return e.font=new uo(e.font.data),new i(e.text,e)}};var lf={glyphs:{0:{ha:776,x_min:0,x_max:0,o:"m 381 -8 q 640 48 555 -8 q 725 224 725 103 l 725 449 q 640 625 725 570 q 381 681 555 681 q 121 625 206 681 q 35 449 35 570 l 35 224 q 120 48 35 103 q 381 -8 205 -8 m 381 148 q 294 168 319 148 q 269 229 269 188 l 269 444 q 294 506 269 486 q 381 525 319 525 q 465 505 440 525 q 491 444 491 485 l 491 229 q 465 168 491 188 q 381 148 439 148"},1:{ha:742,x_min:0,x_max:0,o:"m 38 0 l 706 0 l 706 155 l 493 155 l 493 676 l 302 676 l 38 603 l 38 435 l 260 489 l 260 155 l 38 155"},2:{ha:798,x_min:0,x_max:0,o:"m 48 0 l 747 0 l 747 155 l 293 155 q 340 187 293 172 q 487 227 387 201 q 675 316 601 261 q 748 466 748 370 q 680 613 748 546 q 410 681 612 681 q 128 610 211 681 q 45 435 45 540 l 278 435 q 314 507 278 488 q 409 525 349 525 q 486 512 459 525 q 513 460 513 498 q 487 410 513 428 q 323 359 461 393 q 115 270 181 322 q 48 138 48 219"},3:{ha:797,x_min:0,x_max:0,o:"m 399 -8 q 678 51 602 -8 q 754 200 754 110 q 705 302 754 266 q 570 340 656 337 q 705 381 656 344 q 754 486 754 419 q 678 628 754 574 q 399 681 602 681 q 123 614 205 681 q 40 434 40 547 l 273 434 q 307 513 273 497 q 400 529 341 529 q 488 517 456 529 q 521 456 521 504 q 487 418 521 429 q 365 405 454 406 l 365 268 q 487 257 454 267 q 521 219 521 246 q 489 158 521 172 q 400 144 456 144 q 308 160 343 144 q 273 235 273 176 l 40 235 q 122 56 40 121 q 399 -8 205 -8"},4:{ha:775,x_min:0,x_max:0,o:"m 407 0 l 640 0 l 640 133 l 741 133 l 741 277 l 640 277 l 640 675 l 313 675 l 27 282 l 27 133 l 407 133 m 261 277 l 406 512 l 407 512 l 407 277"},5:{ha:786,x_min:0,x_max:0,o:"m 370 -7 q 649 54 562 -7 q 735 241 735 116 q 667 400 735 347 q 470 452 598 452 q 250 410 351 452 q 133 281 148 368 l 267 276 q 302 309 270 297 q 384 321 333 321 q 466 305 437 321 q 496 235 496 289 q 467 159 496 176 q 383 142 437 142 q 300 153 330 142 q 267 210 269 165 l 34 210 q 120 51 34 109 q 370 -7 206 -7 m 34 276 l 267 276 l 267 520 l 712 520 l 712 675 l 34 675"},6:{ha:796,x_min:0,x_max:0,o:"m 379 -7 q 668 61 591 -7 q 745 241 745 130 q 678 397 745 345 q 471 449 611 449 q 254 396 344 449 q 157 303 164 344 l 266 250 q 308 300 274 281 q 396 319 341 319 q 479 302 451 319 q 506 230 506 285 q 479 159 506 177 q 395 141 451 141 q 304 167 340 141 q 267 312 267 193 q 306 498 267 462 q 402 535 344 535 q 468 520 447 535 q 493 474 489 506 l 728 474 q 657 615 728 550 q 402 681 586 681 q 111 584 189 681 q 33 325 33 488 q 103 79 33 164 q 379 -7 174 -7"},7:{ha:716,x_min:0,x_max:0,o:"m 154 0 l 406 0 q 489 295 405 172 q 702 522 573 418 l 702 675 l 13 675 l 13 520 l 452 520 l 451 518 q 241 311 328 444 q 154 0 154 179"},8:{ha:784,x_min:0,x_max:0,o:"m 391 -8 q 652 56 566 -8 q 737 216 737 120 q 644 356 737 308 q 391 405 551 405 q 137 357 230 405 q 43 216 43 309 q 122 56 43 120 q 391 -8 201 -8 m 390 144 q 305 160 334 144 q 275 219 275 177 q 306 278 275 263 q 390 293 336 293 q 475 278 445 293 q 505 219 505 263 q 476 160 505 177 q 390 144 446 144 m 391 313 q 639 355 554 313 q 723 484 723 396 q 640 626 723 571 q 391 681 557 681 q 134 626 212 681 q 57 484 57 571 q 142 355 57 396 q 391 313 227 313 m 390 418 q 308 431 336 418 q 280 479 280 444 q 309 521 280 507 q 390 534 338 534 q 472 521 443 534 q 501 479 501 507 q 473 431 501 444 q 390 418 444 418"},9:{ha:799,x_min:0,x_max:0,o:"m 390 -7 q 681 92 603 -7 q 759 349 759 191 q 688 593 759 504 q 414 681 618 681 q 123 616 201 681 q 46 444 46 552 q 113 282 46 339 q 320 225 180 225 q 538 278 447 225 q 635 371 628 330 l 526 424 q 486 377 521 393 q 396 361 450 361 q 310 378 340 361 q 280 446 280 394 q 313 512 280 495 q 403 529 346 529 q 491 503 458 529 q 524 362 524 477 q 488 174 524 208 q 390 139 451 139 q 324 154 345 139 q 298 198 302 168 l 64 198 q 129 64 64 136 q 390 -7 195 -7"},J:{ha:858,x_min:0,x_max:0,o:"m 411 -6 q 696 55 601 -6 q 791 228 791 117 l 791 675 l 555 675 l 555 256 q 524 175 555 201 q 411 148 493 148 q 299 178 328 148 q 270 263 270 207 l 270 309 l 34 309 l 34 244 q 129 56 34 118 q 411 -6 224 -6"},U:{ha:898,x_min:0,x_max:0,o:"m 444 -3 q 740 61 642 -3 q 838 276 838 125 l 838 675 l 602 675 l 602 298 q 566 186 602 220 q 444 152 530 152 q 322 186 358 152 q 286 298 286 221 l 286 675 l 50 675 l 50 276 q 148 61 50 125 q 444 -3 246 -3"},S:{ha:870,x_min:0,x_max:0,o:"m 432 -3 q 726 58 634 -3 q 818 227 818 119 q 751 351 818 315 q 501 412 685 388 q 331 435 400 424 q 262 477 262 445 q 308 514 262 501 q 423 527 355 527 q 533 510 484 527 q 581 440 581 494 l 817 440 q 722 616 817 550 q 426 682 627 682 q 131 621 225 682 q 37 457 37 560 q 106 326 37 366 q 349 263 175 286 q 521 241 453 251 q 588 200 588 231 q 542 162 588 173 q 430 151 495 151 q 318 168 365 151 q 271 240 271 186 l 36 240 q 129 61 36 125 q 432 -3 222 -3"},T:{ha:832,x_min:0,x_max:0,o:"m 298 0 l 534 0 l 534 520 l 785 520 l 785 675 l 46 675 l 46 520 l 298 520"},P:{ha:823,x_min:0,x_max:0,o:"m 51 0 l 287 0 l 287 165 l 528 165 q 731 235 674 165 q 788 421 788 305 q 732 606 788 536 q 528 675 675 675 l 51 675 m 287 321 l 287 520 l 463 520 q 532 498 510 520 q 555 420 555 477 q 533 342 555 364 q 463 321 511 321"},R:{ha:852,x_min:0,x_max:0,o:"m 51 0 l 287 0 l 287 241 l 542 241 q 735 298 675 241 q 795 455 795 356 q 738 615 795 556 q 555 675 682 675 l 51 675 m 553 0 l 814 0 l 587 318 l 351 314 m 287 384 l 287 520 l 481 520 q 541 503 523 520 q 558 451 558 486 q 541 400 558 417 q 481 384 524 384"},I:{ha:406,x_min:0,x_max:0,o:"m 82 0 l 316 0 l 316 675 l 82 675"},N:{ha:1007,x_min:0,x_max:0,o:"m 51 0 l 286 0 l 286 511 l 288 511 l 565 0 l 935 0 l 935 675 l 700 675 l 699 178 l 698 178 l 428 675 l 51 675"},a:{ha:854,x_min:0,x_max:0,o:"m 327 -8 q 409 -1 370 -8 q 481 16 449 5 q 537 42 514 27 q 573 72 561 56 l 592 0 l 791 0 l 791 355 q 748 492 791 439 q 621 571 705 545 q 414 596 537 596 q 297 588 356 596 q 188 565 239 580 q 99 524 137 549 q 44 466 61 500 l 267 384 q 301 420 279 406 q 355 440 324 434 q 416 446 385 446 q 492 439 460 446 q 541 415 523 431 q 558 372 558 399 l 558 361 l 337 361 q 205 351 262 361 q 110 318 148 340 q 53 262 72 296 q 34 181 34 228 q 53 95 34 131 q 111 36 73 59 q 203 3 149 14 q 327 -8 257 -8 m 374 133 q 330 136 350 133 q 297 145 311 139 q 276 162 283 151 q 269 188 269 172 q 275 215 269 204 q 295 231 282 225 q 328 239 308 237 q 375 242 348 242 l 553 242 l 553 194 q 511 163 539 177 q 447 141 483 149 q 374 133 411 133"},b:{ha:854,x_min:0,x_max:0,o:"m 51 0 l 269 0 l 284 83 l 284 785 l 51 785 m 515 -4 q 735 75 657 -4 q 812 297 812 155 q 735 517 812 439 q 515 595 657 595 q 282 540 380 595 q 183 433 183 486 l 284 336 q 331 409 284 377 q 438 440 378 440 q 540 408 504 440 q 576 295 576 377 q 540 182 576 213 q 438 151 504 151 q 331 182 378 151 q 284 256 284 213 l 183 157 q 282 50 183 105 q 515 -4 380 -4"},c:{ha:796,x_min:0,x_max:0,o:"m 409 -6 q 652 45 567 -6 q 753 146 736 97 l 555 243 q 508 174 548 200 q 409 149 468 149 q 307 179 351 149 q 263 294 263 209 q 306 410 263 379 q 409 440 350 440 q 509 414 469 440 q 555 343 548 389 l 753 437 q 652 541 736 487 q 409 596 567 596 q 121 518 218 596 q 24 294 24 441 q 121 70 24 146 q 409 -6 218 -6"},A:{ha:940,x_min:0,x_max:0,o:"m 37 0 l 281 0 l 331 144 l 610 144 l 660 0 l 904 0 l 631 676 l 310 676 m 380 293 l 470 548 l 472 548 l 562 293"},B:{ha:870,x_min:0,x_max:0,o:"m 51 0 l 565 0 q 765 53 721 0 q 809 191 809 107 q 761 309 809 267 q 649 354 713 351 q 749 401 713 357 q 785 510 785 445 q 739 626 785 577 q 538 675 693 675 l 51 675 m 287 155 l 287 284 l 509 284 q 562 269 552 284 q 573 219 573 253 q 563 170 573 185 q 512 155 553 155 m 287 417 l 287 520 l 491 520 q 536 508 525 520 q 547 472 547 497 q 536 431 547 446 q 489 417 525 417"},C:{ha:862,x_min:0,x_max:0,o:"m 429 -4 q 730 82 642 -4 q 818 275 818 168 l 578 275 q 537 181 578 210 q 426 151 496 151 q 307 186 354 151 q 261 339 261 221 q 308 492 261 457 q 426 526 354 526 q 537 498 496 526 q 578 403 578 469 l 818 403 q 730 597 818 512 q 428 682 643 682 q 119 592 217 682 q 21 339 21 502 q 119 86 21 177 q 429 -4 217 -4"}," ":{ha:326,x_min:0,x_max:0,o:""}},familyName:"Anybody",ascender:900,descender:-200,underlinePosition:-100,underlineThickness:50,boundingBox:{yMin:-200,xMin:0,yMax:900,xMax:1e3},resolution:1e3,original_font_information:{}},_h=[{c:"white",p:[354.5,-78.5,210,-78.8,203,-111.8,203.5,-114.2,254,-115,230,-225.8,229.2,-234.5,270.8,-234.2,296,-115.5,297.5,-114.2,346.5,-114.2,350.8,-100.2],h:[]},{c:"white",p:[24.2,-78.5,-17,-78.8,-46,-218.8,-48,-223.5,-48.8,-234.5,-7.2,-233.8,12.8,-135,24.8,-83.2],h:[]},{c:"white",p:[-209.5,-87.5,-218,-81.5,-228.2,-78.5,-348.8,-78.5,-382,-234.2,-340.2,-234.5,-332.2,-198,-330.2,-196.2,-252.5,-196.2,-239,-192.2,-228.5,-185.2,-223.2,-179,-217.2,-166.2,-205.2,-110.2,-205.2,-97.8],h:[[-315.2,-116,-313.5,-114.2,-257.8,-114.2,-253.8,-116.2,-251,-120.8,-251.2,-129,-256,-151.8,-260,-159.8,-268,-164.5,-324,-164.5,-325,-163.2,-324.2,-158,-322.2,-153.2]]},{c:"white",p:[184.8,-91,177.2,-83.5,167.8,-79.5,158.2,-77.5,154,-78.5,45.2,-78.5,12,-234.2,53.5,-234.5,54.8,-233,76.8,-125,78.8,-120.2,78.8,-116,80.5,-114.2,135.2,-114.2,138.5,-115.2,143,-120,143,-128.8,120,-234.2,161.5,-234.5,164.8,-224.2,186.8,-116,188.8,-111.8,187.8,-108,188.8,-103],h:[]},{c:"white",p:[-42.2,-90,-51.8,-81.5,-67.8,-77.5,-72.5,-78.5,-182.8,-78.5,-185,-83.8,-192,-120.8,-194,-125,-196,-139.8,-198,-144.5,-203,-172.8,-215,-224.5,-216,-234.2,-174.8,-234.5,-162.2,-176.2,-161.2,-175.2,-149.8,-175.2,-120.5,-234.5,-73.5,-234.5,-74.2,-229.2,-100,-175.8,-83.2,-173.2,-69.8,-169.2,-58,-162.2,-53.5,-157.5,-46.2,-141.8,-44.2,-127,-40.2,-112,-40,-98],h:[[-155,-142.8,-148.5,-114.2,-90.8,-114.2,-87,-117,-85,-122.2,-86.2,-129.8,-89.2,-136.8,-93.8,-141.2,-98.5,-143.2]]},{c:"white",p:[221.5,98.5,78,98.5,77,97.5,70,64.2,70.5,61.8,121,61,96,-53.8,96.2,-58.2,137.8,-57.8,162.8,62,213.8,62,220.8,89.8],h:[]},{c:"white",p:[65.8,98,-46.8,98.5,-62,96.5,-76.5,90.5,-86,81,-90,72.5,-97,43.5,-98,27.8,-97,23,-91.8,13.8,-87,9,-80.8,5.8,-69,2.8,-6.2,2.8,0,-1,1,-3.8,-1,-16.8,-5.5,-21.5,-14,-24.5,-111,-24.5,-118,-58,-1.5,-58.2,12.8,-54.2,25.8,-46,31.8,-39.8,37.8,-30,45.8,2,46,16.5,44.8,22,40.8,27.2,34.5,31.5,17.8,35.5,-48.5,35.5,-53.2,39.2,-54.2,46.8,-50,56.5,-44.5,61.8,-41.5,62.8,57.2,61.8,59.8,67],h:[]},{c:"white",p:[-251.8,98.5,-254,94.5,-255,85.2,-257,80.5,-259,66.2,-263,53,-265,38.2,-267,33.5,-279,-24.8,-278,-39.2,-274,-47,-267.2,-53,-260.8,-56.2,-252,-58.2,-136.5,-58.2,-135.2,-57,-124.2,-1,-119.2,17.8,-103.2,98.2,-143.8,98.5,-145,97.2,-170.2,-21.8,-222,-22.5,-230.8,-19.5,-234.2,-13.8,-211,98.2],h:[]},{c:"white",p:[-272.5,98.5,-312.8,98.5,-314,97.2,-331,14.2,-333,9.5,-335,-4.8,-337,-11.8,-340.2,-16.8,-348.5,-22.5,-357,-24.5,-420,-24.5,-424,-39.5,-426.8,-58.2,-338.5,-58.2,-329.2,-56.2,-313.5,-48.2,-306.2,-41,-299.2,-29.2,-295.2,-15.2,-294.2,-6,-292.2,-1.2,-287.2,27,-274.2,84],h:[]},{c:"magenta",p:[418.5,100.2,410,106.8,406.8,106.2,403.5,102.5,397.8,102.5,390.5,104.2,378,114.2,357.2,115.5,346,108,344,85.5,341.5,81.5,338.2,81,329.8,84,332.8,90.8,333.5,96.5,329,101.2,324.8,101.5,318,94.2,312,67.8,307,56,297,47.5,285,32.5,278,32.5,276.2,31,271,21.5,268.8,8.5,250.5,-9.8,243.2,-14.5,243.2,-17.2,247.2,-19.8,249.2,-24.5,250.8,-24.5,257,-20.5,267.2,-16.8,275.2,-10.2,290.5,-3,297.2,1.8,305,1.8,311,6.8,321.5,8.8,334.5,14.5,346,15.8,351.5,23.2,364.2,23.2,375.2,32.8,380,34.5,384.5,39.5,394.2,38.2,406.8,49.8,422.5,56,425.8,59.8,425.8,63.5,423.8,67,414.8,74.8,411.8,81.5,412.2,86,418.8,96.8],h:[]},{c:"yellow",p:[351.5,178,349.2,177,346.8,168.2,341.2,163.8,336.5,162.8,323.8,177.8,318.8,181.5,280,190.2,272,159.5,277,142.8,268,121.2,258.2,78.5,254.8,54.2,228,-10.5,228.2,-12.8,238.8,-13.5,244,4,249.5,12.5,253,23.8,288.5,73.2,296,95.2,305.8,102.5,317.2,107,316.2,111.2,306,114.8,304.8,117.8,308.5,120.5,322.2,125,333,139.5,347,147.2,352.8,153.8,355.8,161.2,356,166.2],h:[]},{c:"yellow",p:[331.2,195,334.5,184.5,343.5,186.8,343,197.2,336,197.5],h:[]},{c:"yellow",p:[324.2,229.8,311,235.5,307,235.5,295,228.8,295,218.5,301.5,212.8,308.5,212.2,317.2,223.8,324.2,226.8],h:[]},{c:"green",p:[427.8,-19.5,423.8,-12.2,421.8,-3.8,412.5,12.8,407,15.5,396,15.5,390.8,13.5,380.2,12.5,370.8,6.5,332,-3.5,313.8,-4.8,309,-8.2,303,-8.5,296.2,-14.8,288.5,-27.5,278,-30.5,264.2,-30.5,253,-35.5,250.2,-40.2,250,-43.5,252,-45.2,273.2,-45,295.8,-40.2,313,-40.5,325.5,-43,368,-43.2,395.8,-46.2,401.8,-48.5,408,-53.5,410.8,-53.5,420.8,-46.5],h:[]},{c:"cyan",p:[221.5,-20,216,-36.5,214.8,-44.5,213,-47,213.5,-50.5,238.5,-47,244,-41.2,243.8,-37.2,241.8,-33.8,232.2,-24.8,225.2,-20.5],h:[]}],yh=[[-89.362,14.415,-89.355,14.475,-89.246,14.573,-89.16,14.581,-89.144,14.708,-89.232,14.848,-89.169,14.952,-89.189,14.996,-89.161,15.06,-88.973,15.14,-88.399,15.573,-88.317,15.675,-88.242,15.688,-88.221,15.726,-88.145,15.684,-88.036,15.771,-88.042,15.787,-87.992,15.785,-87.934,15.819,-87.924,15.842,-87.951,15.867,-87.76,15.899,-87.722,15.923,-87.626,15.888,-87.636,15.903,-87.591,15.935,-87.617,15.895,-87.479,15.786,-87.345,15.85,-86.953,15.763,-86.879,15.764,-86.771,15.806,-86.699,15.789,-86.471,15.804,-86.375,15.771,-86.172,15.887,-85.995,15.901,-85.933,15.937,-85.903,15.983,-85.919,16.004,-86.008,16.031,-85.703,15.976,-85.687,15.935,-85.656,15.949,-85.608,15.907,-85.489,15.87,-85.254,15.884,-85.076,15.986,-85,15.988,-84.662,15.866,-84.681,15.794,-84.66,15.774,-84.616,15.78,-84.609,15.809,-84.575,15.784,-84.477,15.779,-84.453,15.796,-84.578,15.822,-84.642,15.863,-84.295,15.811,-83.894,15.485,-83.73,15.402,-83.751,15.387,-83.863,15.449,-83.906,15.452,-83.946,15.518,-84.004,15.537,-84.055,15.511,-84.089,15.525,-84.069,15.548,-84.104,15.551,-84.076,15.49,-84.089,15.483,-84.13,15.551,-84.213,15.551,-84.18,15.514,-84.186,15.483,-84.147,15.535,-84.128,15.533,-84.092,15.451,-84.124,15.43,-84.082,15.36,-84.035,15.342,-84.035,15.38,-84,15.309,-83.932,15.312,-83.959,15.292,-83.922,15.248,-83.822,15.271,-83.892,15.323,-84.001,15.36,-84.035,15.401,-83.994,15.421,-83.814,15.322,-83.795,15.298,-83.816,15.278,-83.775,15.286,-83.76,15.202,-83.747,15.223,-83.731,15.203,-83.69,15.246,-83.634,15.256,-83.623,15.296,-83.528,15.284,-83.533,15.211,-83.593,15.237,-83.621,15.176,-83.596,15.209,-83.574,15.16,-83.482,15.216,-83.53,15.301,-83.61,15.305,-83.61,15.325,-83.725,15.376,-83.703,15.402,-83.408,15.266,-83.356,15.23,-83.284,15.068,-83.13,14.997,-83.266,14.982,-83.286,14.992,-83.273,15.003,-83.349,14.997,-83.39,15.031,-83.415,14.997,-83.459,14.982,-83.509,15.011,-83.527,14.948,-83.547,14.955,-83.54,14.941,-83.604,14.909,-83.616,14.873,-83.692,14.887,-83.714,14.867,-83.705,14.838,-83.746,14.852,-83.765,14.829,-83.821,14.825,-83.801,14.804,-83.869,14.777,-83.925,14.804,-83.925,14.763,-84.041,14.76,-84.112,14.793,-84.123,14.784,-84.095,14.736,-84.168,14.715,-84.262,14.758,-84.267,14.678,-84.338,14.675,-84.363,14.716,-84.408,14.649,-84.483,14.619,-84.534,14.634,-84.527,14.66,-84.699,14.675,-84.792,14.821,-84.904,14.817,-85.016,14.728,-85.033,14.669,-85.054,14.663,-85.02,14.634,-85.048,14.606,-85.022,14.606,-85.086,14.544,-85.119,14.574,-85.145,14.564,-85.152,14.486,-85.206,14.407,-85.159,14.361,-85.17,14.322,-85.321,14.281,-85.384,14.226,-85.432,14.133,-85.511,14.094,-85.528,14.051,-85.594,14.033,-85.651,13.982,-85.727,13.965,-85.747,13.888,-85.723,13.863,-85.742,13.824,-85.824,13.848,-85.862,13.904,-85.929,13.912,-86.028,13.996,-86.02,14.055,-86.122,14.027,-86.34,13.757,-86.41,13.749,-86.448,13.773,-86.491,13.759,-86.542,13.782,-86.727,13.768,-86.761,13.749,-86.774,13.655,-86.751,13.624,-86.757,13.559,-86.724,13.439,-86.74,13.382,-86.71,13.349,-86.704,13.299,-86.749,13.261,-86.85,13.289,-86.911,13.239,-86.935,13.185,-86.923,13.086,-87.035,12.98,-87.085,12.996,-87.314,12.982,-87.269,13.029,-87.317,13.034,-87.353,13.072,-87.351,13.088,-87.304,13.098,-87.419,13.111,-87.436,13.189,-87.512,13.287,-87.44,13.359,-87.379,13.372,-87.401,13.411,-87.447,13.42,-87.482,13.359,-87.547,13.355,-87.543,13.372,-87.581,13.383,-87.618,13.372,-87.606,13.407,-87.624,13.466,-87.66,13.441,-87.651,13.412,-87.693,13.366,-87.739,13.362,-87.817,13.406,-87.721,13.461,-87.733,13.508,-87.779,13.51,-87.79,13.533,-87.704,13.815,-87.791,13.87,-87.818,13.916,-87.861,13.89,-87.955,13.892,-88.015,13.866,-88.099,13.99,-88.235,13.993,-88.236,13.938,-88.285,13.906,-88.355,13.891,-88.36,13.872,-88.497,13.851,-88.504,13.984,-88.691,14.01,-88.705,14.038,-88.747,14.052,-88.746,14.111,-88.839,14.1,-88.881,14.184,-88.906,14.2,-88.966,14.191,-89.033,14.324,-89.094,14.345,-89.107,14.396,-89.154,14.351],[-86.606,16.285,-86.57,16.332,-86.44,16.396,-86.332,16.429,-86.182,16.428,-86.312,16.413,-86.548,16.313,-86.6,16.269],[-85.947,16.403,-85.884,16.503,-85.851,16.517,-85.817,16.498],[-87.615,13.29,-87.624,13.253,-87.667,13.256,-87.674,13.284]];var fo=new B;function Yn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;fo.copy(t),fo[n]=0,fo.normalize();let c=.5*o/(o+a),h=1-fo.angleTo(i)/l;return Math.sign(fo[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Il=class i extends De{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new B,c=new B,h=new B(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,_=u.length/6,M=new B,m=.5/o;for(let g=0,x=0;g<u.length;g+=3,x+=2)switch(l.fromArray(u,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[g+0]=h.x*Math.sign(l.x)+c.x*r,u[g+1]=h.y*Math.sign(l.y)+c.y*r,u[g+2]=h.z*Math.sign(l.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/_)){case 0:M.set(1,0,0),d[x+0]=Yn(M,c,"z","y",r,n),d[x+1]=1-Yn(M,c,"y","z",r,e);break;case 1:M.set(-1,0,0),d[x+0]=1-Yn(M,c,"z","y",r,n),d[x+1]=1-Yn(M,c,"y","z",r,e);break;case 2:M.set(0,1,0),d[x+0]=1-Yn(M,c,"x","z",r,t),d[x+1]=Yn(M,c,"z","x",r,n);break;case 3:M.set(0,-1,0),d[x+0]=1-Yn(M,c,"x","z",r,t),d[x+1]=1-Yn(M,c,"z","x",r,n);break;case 4:M.set(0,0,1),d[x+0]=1-Yn(M,c,"x","y",r,t),d[x+1]=1-Yn(M,c,"y","x",r,e);break;case 5:M.set(0,0,-1),d[x+0]=Yn(M,c,"x","y",r,t),d[x+1]=1-Yn(M,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function cf(i,t=Math.PI/3){let e=i.index?i.toNonIndexed():i,n=e.attributes.position,s=n.count,r;if(n.isBufferAttribute===!0&&n.itemSize===3&&n.normalized===!1)r=n.array;else{r=new Float64Array(s*3);for(let p=0;p<s;p++)r[3*p+0]=n.getX(p),r[3*p+1]=n.getY(p),r[3*p+2]=n.getZ(p)}let o=Math.cos(t),a=(1+1e-10)*100,l=s/3,c=new Float64Array(l*3);for(let p=0;p<l;p++){let S=9*p,E=r[S+0],y=r[S+1],b=r[S+2],A=r[S+3],T=r[S+4],I=r[S+5],P=r[S+6],D=r[S+7],C=r[S+8],N=P-A,U=D-T,O=C-I,V=E-A,k=y-T,Y=b-I,Z=U*Y-O*k,at=O*V-N*Y,ut=N*k-U*V,q=1/(Math.sqrt(Z*Z+at*at+ut*ut)||1);c[3*p+0]=Z*q,c[3*p+1]=at*q,c[3*p+2]=ut*q}let h=new Int32Array(s),u=new Float64Array(s*3),f=1;for(;f<s*2;)f<<=1;let d=f-1,_=new Int32Array(f),M=0;for(let p=0;p<s;p++){let S=3*p,E=Math.trunc(r[S+0]*a),y=Math.trunc(r[S+1]*a),b=Math.trunc(r[S+2]*a),A=(Math.imul(E,73856093)^Math.imul(y,19349663)^Math.imul(b,83492791))&d;for(;;){let T=_[A];if(T===0){let P=3*M;u[P+0]=E,u[P+1]=y,u[P+2]=b,_[A]=M+1,h[p]=M++;break}let I=3*(T-1);if(u[I+0]===E&&u[I+1]===y&&u[I+2]===b){h[p]=T-1;break}A=A+1&d}}let m=new Int32Array(M+1);for(let p=0;p<s;p++)m[h[p]+1]++;for(let p=0;p<M;p++)m[p+1]+=m[p];let g=new Int32Array(s),x=m.slice(0,M);for(let p=0;p<l;p++){let S=3*p;g[x[h[S+0]]++]=p,g[x[h[S+1]]++]=p,g[x[h[S+2]]++]=p}let v=new Float32Array(s*3);for(let p=0;p<l;p++){let S=3*p,E=c[S+0],y=c[S+1],b=c[S+2];for(let A=0;A<3;A++){let T=S+A,I=h[T],P=0,D=0,C=0;for(let U=m[I],O=m[I+1];U<O;U++){let V=3*g[U],k=c[V+0],Y=c[V+1],Z=c[V+2];E*k+y*Y+b*Z>o&&(P+=k,D+=Y,C+=Z)}let N=1/(Math.sqrt(P*P+D*D+C*C)||1);v[3*T+0]=P*N,v[3*T+1]=D*N,v[3*T+2]=C*N}}return e.setAttribute("normal",new tn(v,3,!1)),e}function Mh(i){let t=i>>>0,e=()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296};return e.in=(n,s)=>n+(s-n)*e(),e.int=(n,s)=>Math.floor(e.in(n,s+1)),e.pick=n=>n[Math.floor(e()*n.length)],e.shuffle=n=>{let s=[...n];for(let r=s.length-1;r>0;r--){let o=Math.floor(e()*(r+1));[s[r],s[o]]=[s[o],s[r]]}return s},e}var Pl=(i,t,e)=>{let n=Math.imul(i,374761393)+Math.imul(t,668265263)+Math.imul(e,1274126177);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296};function Bn(i,t,e=0){let n=Math.floor(i),s=Math.floor(t),r=i-n,o=t-s,a=r*r*(3-2*r),l=o*o*(3-2*o),c=Pl(n,s,e),h=Pl(n+1,s,e),u=Pl(n,s+1,e),f=Pl(n+1,s+1,e);return c+(h-c)*a+(u-c)*l+(c-h-u+f)*a*l}var mo=(i,t,e=0,n=4)=>{let s=0,r=.5;for(let o=0;o<n;o++)s+=r*Bn(i,t,e+o*17),i*=2.03,t*=2.03,r*=.5;return s},vh=new Map,Nl=(i,t)=>(vh.has(i)||vh.set(i,t()),vh.get(i));function Dl(i,t,e,{color:n,rep:s=[1,1]}={}){let r=document.createElement("canvas");r.width=i,r.height=t;let o=r.getContext("2d"),a=o.createImageData(i,t);for(let c=0;c<t;c++)for(let h=0;h<i;h++){let u=e(h,c),f=(c*i+h)*4;if(n){let d=n(u,h,c);a.data[f]=d[0],a.data[f+1]=d[1],a.data[f+2]=d[2]}else a.data[f]=a.data[f+1]=a.data[f+2]=Math.max(0,Math.min(255,u*255));a.data[f+3]=255}o.putImageData(a,0,0);let l=new cs(r);return l.wrapS=l.wrapT=Nn,l.repeat.set(...s),l.anisotropy=4,n&&(l.colorSpace=qe),l}var Sh=(i,t)=>(e,n)=>{let s=e/t,r=n/t,o=i(e,n),a=i(e-t,n),l=i(e,n-t),c=i(e-t,n-t);return(o*(1-s)+a*s)*(1-r)+(l*(1-s)+c*s)*r},hf=(i=14)=>Nl("weave"+i,()=>Dl(64,64,(t,e)=>{let n=Math.floor(t/8),s=Math.floor(e/8),r=(n+s)%2,o=t%8/8,a=e%8/8;return .25+.6*Math.sin((r?o:a)*Math.PI)*(.75+.25*Math.sin((r?a:o)*Math.PI))+Bn(t*.7,e*.7)*.12},{rep:[i,i]})),uf=(i=4)=>Nl("grain"+i,()=>Dl(128,128,Sh((t,e)=>mo(t*.22,e*.22,5)*.7+Bn(t,e,8)*.3,128),{rep:[i,i]})),Ul=(i=2)=>Nl("brush"+i,()=>Dl(256,64,Sh((t,e)=>.35+Bn(t*.035,e*1.7,3)*.4+Bn(t*.12,e*3.1,9)*.25,256),{rep:[i,i*2]})),bh=()=>Nl("wood",()=>Dl(256,256,Sh((t,e)=>{let n=t/256,s=e/256,r=mo(n*2.2,s*9,2)*1.8;return(Math.sin((s*9+r)*6.283)*.5+.5)*.55+Bn(t*.05,e*1.4,4)*.3+Bn(t*.3,e*.9,6)*.15},256),{color:t=>[214-t*62,160-t*62,104-t*52]})),se={navy:"#062f5e",blue:"#35a2db",yellow:"#ffe100",magenta:"#de087c",green:"#96be2a",orange:"#f58220",white:"#ffffff"},A_=[[se.yellow,se.magenta,se.green,se.blue,se.navy],[se.blue,se.yellow,se.orange,se.magenta,se.navy],[se.green,se.yellow,se.blue,se.magenta,se.navy],[se.magenta,se.orange,se.yellow,se.blue,se.navy],[se.orange,se.yellow,se.magenta,se.blue,se.navy]];function Ll(i,t,e,n,s,r,o){i.fillStyle=r;for(let a=0,l=0;a<=s;a+=o*.5,l++)for(let c=l%2*o/2;c<n+o;c+=o){let h=o*.5*(a/s);h>.5&&(i.beginPath(),i.arc(t+c,e+a,h,0,7),i.fill())}}var df={olas(i,t,e,n,s,r,o){let a=d=>d.in(0,6.28),l=o.in(4.5,7.5),c=s*o.in(.3,.5),h=a(o),u=o()<.5?-1:1;Ll(i,0,n-s*1.4,t,s*1.9,r[3],s*.15);let f=(e-n)/5.4;r.forEach((d,_)=>{i.fillStyle=d,i.beginPath(),i.moveTo(0,e);for(let M=0;M<=90;M++){let m=M/90;i.lineTo(m*t,n+_*f*(1+.25*Math.sin(m*5+_))+Math.sin(u*m*l+h+_*.25)*c+Math.sin(m*l*1.8+h*2+_*.45)*c*.25)}i.lineTo(t,e),i.fill()})},mosaico(i,t,e,n,s,r,o){let a=Math.max(5,Math.round(t/s/.92)),l=t/a,c=n-l*.9,h=Math.ceil((e-c)/l),u=[...r,se.white];for(let f=0;f<a;f++)for(let d=0;d<h;d++){if(d<2&&Bn(f*.9,d*2,o.seed)>(d?.72:.42))continue;let _=f*l,M=c+d*l,[m,g,x]=o.shuffle(u),v=o.int(0,7),p=o.int(0,3);i.save(),i.beginPath(),i.rect(_-.5,M-.5,l+1,l+1),i.clip(),i.translate(_+l/2,M+l/2),i.rotate(p*Math.PI/2),i.translate(-l/2,-l/2),i.fillStyle=m,i.fillRect(-1,-1,l+2,l+2),i.fillStyle=g;let S=(E,y,b)=>{i.beginPath(),i.arc(E,y,b,0,7),i.fill()};if(v===0)S(0,0,l);else if(v===1)S(l/2,l/2,l*.4),i.fillStyle=x,S(l/2,l/2,l*.18);else if(v===2)for(let[E,y]of[[1,g],[.75,m],[.5,x],[.25,m]])i.fillStyle=y,S(0,0,l*E);else if(v===3)i.beginPath(),i.moveTo(0,0),i.lineTo(l,0),i.lineTo(0,l),i.fill();else if(v===4)for(let E=0;E<4;E++)for(let y=0;y<4;y++)(E+y)%2&&i.fillRect(E*l/4,y*l/4,l/4+.5,l/4+.5);else if(v===5)for(let E=0;E<4;E++)i.fillRect(0,E*l/4,l,l/8);else v===6?(S(l/2,0,l/2),i.fillStyle=x,S(l/2,l,l/2)):Ll(i,0,0,l,l,g,l/5);i.restore()}},relieve(i,t,e,n,s,r,o){Ll(i,0,n-s*1.1,t,s*1.6,r[0],s*.15),i.save(),i.beginPath(),i.moveTo(0,e);let a=o.in(0,6);for(let c=0;c<=80;c++)i.lineTo(c/80*t,n+Math.sin(c/80*5+a)*s*.3);i.lineTo(t,e),i.clip(),i.fillStyle=r[4],i.fillRect(0,0,t,e);let l=[r[3],se.white,r[1],r[0],r[2],r[4],r[3],r[0]];for(let c=0;c<4;c++){let h=t*(c+o.in(.1,.9))/4,u=o.in(n+s*.3,e),f=o.int(0,9999),d=s*o.in(1.5,2.4);for(let _=0;_<9;_++){let M=d*(1-_/9);i.fillStyle=l[(_+c)%l.length],i.beginPath();for(let m=0;m<=100;m++){let g=m/100*6.2832,x=M*(.72+.6*Bn(Math.cos(g)*1.3+5+_*.05,Math.sin(g)*1.3+5,f));i.lineTo(h+Math.cos(g)*x*1.35,u+Math.sin(g)*x)}i.fill()}}i.restore()},corrientes(i,t,e,n,s,r,o){let a=o.int(0,9999),l=Math.round(t/s*15);i.lineCap="round";for(let c=0;c<l*2;c++){let h=o.in(-.1,1.05)*t,u=n+Math.pow(o(),.8)*(e-n+s*.4),f=Math.floor(Bn(h/t*3.2,u/e*4,a+3)*6.4);i.strokeStyle=[...r,se.magenta,se.yellow][f%7],i.lineWidth=s*o.in(.035,.12),i.beginPath(),i.moveTo(h,u);for(let d=0;d<46;d++){let _=(Bn(h/s*.32,u/s*.42,a)-.5)*3.4;if(h+=Math.cos(_)*s*.06,u+=Math.sin(_)*s*.06,u<n-s*.75)break;i.lineTo(h,u)}i.stroke()}},tropico(i,t,e,n,s,r,o){let a=i.createLinearGradient(0,n-s*.2,0,e),l=o.pick([[se.yellow,se.orange,se.magenta],[se.blue,"#8fd3f5",se.yellow],[se.magenta,"#ff7a3c",se.yellow]]);l.forEach((_,M)=>a.addColorStop(M/2,_)),Ll(i,0,n-s*1.2,t,s*1.25,l[0],s*.15),i.fillStyle=a,i.fillRect(0,n-1,t,e);let c=o.in(.3,.75)*t,h=s*o.in(.75,1.05),u=n+(e-n)*.42;i.fillStyle=se.white,i.beginPath(),i.arc(c,u,h,0,7),i.fill();let f=o.int(0,9999);[se.blue,se.green,"#0e5aa0",se.navy].forEach((_,M)=>{i.fillStyle=_,i.beginPath(),i.moveTo(0,e);for(let m=0;m<=120;m++){let g=m/120;i.lineTo(g*t,n+(e-n)*(.42+M*.16)-(mo(g*(3+M),M*7,f)-.4)*s*1.8)}i.lineTo(t,e),i.fill()});let d=(_,M,m,g)=>{i.strokeStyle=i.fillStyle=g,i.lineWidth=m*.07,i.lineCap="round";let x=o.in(-.25,.25)*m;i.beginPath(),i.moveTo(_,M),i.quadraticCurveTo(_+x*.2,M-m*.5,_+x,M-m),i.stroke();for(let v=0;v<11;v++){let p=-Math.PI*(v/10)+o.in(-.1,.1),S=m*o.in(.5,.68),E=_+x+Math.cos(p)*S,y=M-m+Math.sin(p)*S*.62+S*.42;i.beginPath(),i.moveTo(_+x,M-m),i.quadraticCurveTo(_+x+Math.cos(p)*S*.55,M-m+Math.sin(p)*S*.9-m*.05,E,y),i.quadraticCurveTo(_+x+Math.cos(p)*S*.45,M-m+Math.sin(p)*S*.78+m*.015,_+x,M-m),i.fill()}};for(let _=0;_<7;_++)d(t*(_+o.in(.15,.85))/7,e+s*.1,s*o.in(1.1,1.9),_%2?"#04224a":se.navy)}},po=Object.keys(df);function Fl(i,t,e,n,s,r){let o=Mh(r);o.seed=r%997;let a=po[r%po.length];i.save(),df[a](i,t,e,n,s,o.pick(A_),o),i.restore()}function ff(i,t,e,n,s){let r=new Map,o=(m,g)=>Math.round(m*512)+"_"+Math.round(g*512),a=(m,g)=>m<0||g<0||m>=t||g>=e?-1:i[g*t+m],l=(m,g)=>{let x=o(...m);r.has(x)||r.set(x,[]),r.get(x).push([m,g])};for(let m=-1;m<e;m++)for(let g=-1;g<t;g++){let x=a(g,m),v=a(g+1,m),p=a(g+1,m+1),S=a(g,m+1),E=x>n|(v>n)<<1|(p>n)<<2|(S>n)<<3;if(!E||E===15)continue;let y=(P,D)=>(n-P)/(D-P),b=[g+y(x,v),m],A=[g+1,m+y(v,p)],T=[g+y(S,p),m+1],I=[g,m+y(x,S)];({1:[[b,I]],2:[[A,b]],3:[[A,I]],4:[[T,A]],5:[[b,I],[T,A]],6:[[T,b]],7:[[T,I]],8:[[I,T]],9:[[b,T]],10:[[A,b],[I,T]],11:[[A,T]],12:[[I,A]],13:[[b,A]],14:[[I,b]]})[E].forEach(P=>l(...P))}let c=[];for(;r.size;){let[m,g]=r.entries().next().value,x=[],v=g[0][0],p=m;for(let S=0;S<2e4;S++){let E=r.get(p);if(!E)break;let y=E.pop();if(E.length||r.delete(p),x.push(v),v=y[1],p=o(...v),p===m)break}x.length>7&&c.push(x)}let h=m=>m.map((g,x)=>{let v=m[(x+m.length-1)%m.length],p=m[(x+1)%m.length];return new ht(...s((v[0]+g[0]*2+p[0])/4,(v[1]+g[1]*2+p[1])/4))}),u=c.map(h).map(m=>({p:m,a:hi.area(m)})),f=u.reduce((m,g)=>Math.abs(g.a)>Math.abs(m)?g.a:m,0),d=Math.sign(f),_=u.filter(m=>m.a*d>.012).map(m=>({shape:new rn(m.p),p:m.p})),M=(m,g)=>{let x=!1;for(let v=0,p=g.length-1;v<g.length;p=v++)g[v].y>m.y!=g[p].y>m.y&&m.x<(g[p].x-g[v].x)*(m.y-g[v].y)/(g[p].y-g[v].y)+g[v].x&&(x=!x);return x};return u.filter(m=>m.a*d<-.012).forEach(m=>{let g=_.find(x=>M(m.p[0],x.p));g&&g.shape.holes.push(new ei(m.p))}),_.map(m=>m.shape)}function pf(){let i=new ls,t=(e,n,s,r,o,a,l,c="#fff")=>{let h=new fe(new De(e,n,s),new Be({color:new Gt(c).multiplyScalar(l)}));return h.position.set(r,o,a),h.lookAt(0,0,0),i.add(h),h};return i.add(new fe(new on(30,32,16),new Be({color:new Gt(.62,.65,.7),side:ke}))),t(11,7,.2,-9,13,9,7),t(2.2,14,.2,15,2,6,5,"#e8f3ff"),t(2,12,.2,-16,0,4,3.2,"#fff4e2"),t(9,2,.2,5,15,-6,4),t(16,16,.2,0,-14,4,.75,"#dfeaf5"),i}function mf(i){let t="shadowmap_pars_fragment",e=ee[t],n="float getShadow( sampler2D shadowMap",s=e.lastIndexOf(n);if(s<0)return!1;let r=e.indexOf("{",s),o=1,a=r+1;for(;o&&a<e.length;)e[a]==="{"&&o++,e[a]==="}"&&o--,a++;let l=`{
    shadowCoord.xyz /= shadowCoord.w; shadowCoord.z += shadowBias;
    if ( shadowCoord.x < 0. || shadowCoord.x > 1. || shadowCoord.y < 0. || shadowCoord.y > 1. || shadowCoord.z > 1. ) return 1.;
    vec2 px = 1. / shadowMapSize; float phi = 6.2832 * fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( .06711056, .00583715 ) ) ) );
    float sum = 0., n = 0., search = shadowRadius * .055;
    for ( int i = 0; i < 9; i ++ ) { float f = float( i ), r = sqrt( ( f + .5 ) / 9. ), a = f * 2.39996 + phi; float z = textureLod( shadowMap, shadowCoord.xy + vec2( cos( a ), sin( a ) ) * r * search * px, 0. ).r; if ( z < shadowCoord.z ) { sum += z; n += 1.; } }
    if ( n < .5 ) return 1.;
    float pen = clamp( ( shadowCoord.z - sum / n ) * shadowRadius, 1.3, search ), lit = 0.;
    for ( int i = 0; i < ${i}; i ++ ) { float f = float( i ), r = sqrt( ( f + .5 ) / ${i}. ), a = f * 2.39996 + phi; lit += step( shadowCoord.z, textureLod( shadowMap, shadowCoord.xy + vec2( cos( a ), sin( a ) ) * r * pen * px, 0. ).r ); }
    return mix( 1., lit / ${i}., shadowIntensity );
  }`;return ee[t]=e.slice(0,r)+l+e.slice(a),!0}var $={navy:"#062f5e",blue:"#35a2db",yellow:"#ffe100",magenta:"#de087c",green:"#96be2a",white:"#ffffff"},Ol=856,xf=471,Ah="../assets/img/",Eh=new Map;function St(i,t={}){let e=i+JSON.stringify(t);return Eh.has(e)||Eh.set(e,new Xe({color:i,roughness:.55,metalness:0,...t})),Eh.get(e)}var R_={},xo=(i,t)=>R_[i]||=t(),Se=()=>xo("steel",()=>new Xe({color:"#c3ccd4",metalness:1,roughness:.34,roughnessMap:Ul(),bumpMap:Ul(),bumpScale:.25})),Di=()=>xo("alu",()=>new Xe({color:"#e6ebef",metalness:.9,roughness:.42,bumpMap:Ul(3),bumpScale:.3})),ys=()=>xo("wood",()=>new mn({map:bh(),roughness:.6,bumpMap:bh(),bumpScale:.6,clearcoat:.25,clearcoatRoughness:.5})),lr=i=>xo("p"+i,()=>new mn({color:i,roughness:.42,clearcoat:.7,clearcoatRoughness:.22,bumpMap:uf(6),bumpScale:.12})),zn=i=>xo("l"+i,()=>new mn({color:i,roughness:.28,clearcoat:1,clearcoatRoughness:.06})),_f=i=>new mn({map:i,roughness:.9,specularIntensity:.2,bumpMap:hf(16),bumpScale:.9}),Re=(i,t={})=>new mn({map:i,roughness:.8,specularIntensity:.12,side:Ge,shadowSide:Ge,...t}),cr=(i="#dff3ff",t=.3)=>new mn({color:i,transparent:!0,opacity:t,roughness:.04,clearcoat:1,side:Ge,depthWrite:!1});function Wt(i,t,e=0,n=0,s=0){let r=new fe(i,t);return r.position.set(e,n,s),r.castShadow=r.receiveShadow=!0,r}var vt=(i,t,e,n,s,r,o,a=Math.min(i,t,e)*.12)=>Wt(new Il(i,t,e,3,a),n,s,r,o),Ce=(i,t,e,n,s,r,o=i,a=32)=>Wt(new En(i,o,t,a),e,n,s,r),xn=(i,t,e,n,s,r,o=1,a=1)=>Wt(new Ae(i,t,o,a),e,n,s,r);function Ue(i,t,e,n,s=8){let r=new B(...i),o=new B(...t),a=o.clone().sub(r),l=Wt(new En(e,e,a.length(),s),n);return l.position.copy(r).addScaledVector(a,.5),l.quaternion.setFromUnitVectors(new B(0,1,0),a.normalize()),l}function Le(...i){let t=new qt;return t.add(...i.flat()),t}var ue=(i,t=0,e=0,n=0,s=0,r=0,o=0)=>(i.position.set(t,e,n),i.rotation.set(s,r,o),i),Rh=8,yf=i=>{Rh=i};function we(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new cs(n);return s.colorSpace=qe,s.anisotropy=Rh,s}var C_=new ds,wh=new Map;function _o(i,t){let e=i+(t||"");if(wh.has(e))return wh.get(e);let n=C_.load(Ah+i,s=>{t&&Ch(s,t)});return n.colorSpace=qe,n.anisotropy=Rh,wh.set(e,n),n}function Ch(i,t){if(!i.image)return;let e=i.image.width/i.image.height;i.repeat.set(Math.min(1,t/e),Math.min(1,e/t)),i.offset.set((1-i.repeat.x)/2,(1-i.repeat.y)/2)}function bn(i,t,e,n,s=$.white,r){let o=n/Ol;i.save(),i.translate(t,e),i.scale(o,-o);for(let a of _h){i.beginPath();for(let l of[a.p,...a.h]){for(let c=0;c<l.length;c+=2)i[c?"lineTo":"moveTo"](l[c],l[c+1]);i.closePath()}i.fillStyle=r||(a.c==="white"?s:{magenta:$.magenta,yellow:$.yellow,green:$.green,cyan:$.blue}[a.c]),i.fill("evenodd")}i.restore()}function Ih(){return _h.map(i=>{let t=n=>{let s=[];for(let r=0;r<n.length;r+=2)s.push(new ht(n[r],n[r+1]));return s},e=new rn(t(i.p));return e.holes=i.h.map(n=>new ei(t(n))),{color:i.c,shape:e}})}function yo(i,t,e,n,s,r,o,a=1){i.fillStyle=r;for(let l=0,c=0;l<s+o;l+=o*.5,c++)for(let h=c%2*o/2;h<n+o;h+=o){let u=a>0?l/s:1-l/s,f=o*.52*Math.max(0,Math.min(1,u));f>.4&&(i.beginPath(),i.arc(t+h,e+l,f,0,7),i.fill())}}function vf(i,t,e,n,s,r,o,a=0){s.forEach((l,c)=>{i.fillStyle=l,i.beginPath(),i.moveTo(0,e);for(let h=0;h<=60;h++){let u=h/60,f=u*t;i.lineTo(f,n+c*r*(1+.25*Math.sin(u*5+c))+Math.sin(u*6.3+a+c*.22)*o+Math.sin(u*11+a*2+c*.4)*o*.25)}i.lineTo(t,e),i.fill()})}var gf=[["#ffffff",[$.yellow,$.magenta,$.navy,$.blue]],[$.yellow,[$.magenta,"#ffffff",$.blue,$.navy]],[$.magenta,[$.yellow,$.green,"#ffffff",$.navy]],[$.navy,[$.blue,"#ffffff",$.yellow,$.magenta]],[$.green,[$.navy,$.yellow,"#ffffff",$.magenta]],[$.blue,["#ffffff",$.navy,$.yellow,$.magenta]]],Th=new Map;function Je(i=1,t=0,e=null){let n=[i,t,e].join();if(Th.has(n))return Th.get(n);let s=i>=1?1024:Math.round(1024*i),r=Math.round(s/i),o=we(s,r,(a,l,c)=>{let[h,u]=gf[t%gf.length],f=Math.min(l,c);if(a.fillStyle=h,a.fillRect(0,0,l,c),yo(a,0,0,l,c*.4,u[0],f/22,-1),Fl(a,l,c,c*.34,f/3.1,[240,101,502,13,84,60][t%6]+Math.round(i*100)*5),e){let d=Math.min(l*.78,c*1.1),_=d*xf/Ol;a.fillStyle=$.navy,a.beginPath(),a.roundRect(l/2-d*.56,c*e-_*.66,d*1.12,_*1.32,d*.06),a.fill(),bn(a,l/2,c*e,d)}});return Th.set(n,o),o}var go=null;function I_(i){return go||(go=new Map),go.has(i)||go.set(i,Ih().map(({color:t,shape:e})=>({color:t,geo:cf(new pn(e,{depth:i,bevelEnabled:!0,bevelThickness:4,bevelSize:3,bevelOffset:-3,bevelSegments:2,curveSegments:1}),.6)}))),go.get(i)}function vs(i,{depth:t=46,side:e="#dfe6ec",halo:n="#bfe6ff",metal:s=.6}={}){let r=new qt,o=new qt,a=i/Ol,l={},c=new Xe({color:e,metalness:s,roughness:.35});for(let{color:M,geo:m}of I_(t)){let g={white:"#ffffff",magenta:$.magenta,yellow:$.yellow,green:$.green,cyan:$.blue}[M];l[M]||=new Xe({color:g,emissive:g,emissiveIntensity:0,roughness:.35}),o.add(Wt(m,[l[M],c]))}o.scale.setScalar(a),r.add(o);let h=i*1.5,u=h*.75,f=we(768,576,(M,m,g)=>{let x=m/1.5;M.shadowColor=n;for(let v of[90,50,24])M.shadowBlur=v,M.globalAlpha=.75,bn(M,m/2,g/2,x,n,n)}),d=new Be({map:f,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}),_=new fe(new Ae(h,u),d);return _.position.z=-.03,r.add(_),r.userData={inner:o,k:a,halo:_,glow(M){d.opacity=M,_.visible=M>.01;for(let m in l)l[m].emissiveIntensity=M*(m==="white"?.9:.3)}},r.userData.glow(0),r}function Bl(i,t=1.5){let e=new qt,n=lr($.navy),s=lr("#f4f7f9"),r=St("#0a1626",{roughness:.6}),o=St("#1a2532",{roughness:.8}),a=Math.min(i*.12,1.25),l=i-a*2,c=t/1.5;e.add(vt(l+.1,t*.46,1.5,s,0,t*.25,-.1,.12*c),vt(l+.1,t*.3,1.5,n,0,-t*.36,-.1,.12*c),vt(l,t*.4,.9,r,0,-t*.08,-.45,.02)),e.add(vt(l*.985,t*.012,1.3,o,0,t*.485,-.1,.005),vt(l+.08,t*.02,.02,o,0,t*.09,.655,.005));for(let S of[-.02,-.075])e.add(Ue([-l/2,t*S,.16],[l/2,t*S,.16],.022*c+.008,Se(),16));let h=vt(l,t*.045,.012,o,0,t*.045,.13,.004);e.add(h);let u=Math.max(4,Math.round(l/(.55*c)));for(let S=0;S<u;S++){let E=Ce(.055*c,.16*c,o,(S+.5-u/2)*l/u,-t*.17,.22,.055*c,16);E.rotation.z=Math.PI/2,e.add(E)}let f=new fe(new De(l*.97,t*.014,.012),new Be({color:"#bfeaff"}));f.position.set(0,t*.115,.652),e.add(f);for(let S of[-1,1]){let E=S*(i/2-a/2);e.add(vt(a,t,1.75,S<0?n:s,E,0,-.05,.17*c),vt(a*.9,t*.03,.02,S<0?lr($.blue):n,E,-t*.33,.83,.005));for(let y=0;y<5;y++)e.add(vt(a*.5,t*.012,.015,o,E,-t*(.385+y*.022),.81-y*.004,.003))}let d=["#00a0dc",$.magenta,$.yellow,"#16181d"],_=[.8,.62,.9,.5];e.add(vt(a*.76,t*.86,.06,r,i/2-a/2,t*.02,.81,.05*c)),d.forEach((S,E)=>{let y=t*.33-E*t*.19,b=i/2-a/2,A=a*.64;e.add(Wt(new Ys(t*.062,A-t*.124,6,20).rotateZ(Math.PI/2),cr("#f2fbff",.28),b,y,.86)),e.add(Wt(new Ys(t*.05,Math.max(.01,(A-t*.124)*_[E]),6,20).rotateZ(Math.PI/2),zn(S),b-(A-t*.124)*(1-_[E])/2,y,.86))});let M=Math.min(a*.78,t*.9),m=new fe(new Ae(M,M*xf/Ol),new Be({transparent:!0,map:we(512,282,(S,E,y)=>bn(S,E/2,y/2,E*.98))}));m.position.set(-i/2+a/2,t*.24,.835),e.add(m);let g=we(256,150,(S,E,y)=>{S.fillStyle="#0b2740",S.fillRect(0,0,E,y),d.forEach((b,A)=>{S.fillStyle=b==="#16181d"?"#e9eef2":b,S.fillRect(24,26+A*27,200*_[A],15)})});e.add(vt(a*.62,a*.38,.05,o,-i/2+a/2,-t*.12,.82,.03*c));let x=new fe(new Ae(a*.54,a*.31),new Be({map:g}));x.position.set(-i/2+a/2,-t*.12,.85),e.add(x);let v=Le(vt(t*.5,t*.42,.5,n,0,0,0,.06*c),vt(t*.5,t*.07,.52,zn($.yellow),0,t*.1,0,.02),vt(t*.3,t*.05,.3,o,0,t*.22,-.05,.02));d.forEach((S,E)=>v.add(vt(t*.075,t*.08,.03,zn(S==="#16181d"?"#e9eef2":S),(E-1.5)*t*.105,-t*.06,.255,.01)));let p=new fe(new Ae(t*.46,t*.05),new Be({color:"#a9e6ff",transparent:!0,opacity:.8}));return p.position.set(0,-t*.2,.256),v.add(p),v.position.set(0,t*-.02,.34),e.add(v),e.userData={head:v,beam:p,range:l/2-t*.3,w:i,h:t},e}function Ph(i,t,e,n=10){let s=new Ae(i,1,n,t),r=Wt(s,e);return r.frustumCulled=!1,r}var Ki=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,vo=i=>1-Math.pow(1-i,4),$t=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),ve=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n));var Hl=class extends fe{constructor(t,e,n=!1,s=!1,r=1e4){let o=new He;super(o,e),this.isMarchingCubes=!0;let a=this,l=new Float32Array(36),c=new Float32Array(36),h=new Float32Array(36);this.enableUvs=n,this.enableColors=s,this.init=function(x){this.resolution=x,this.isolation=80,this.size=x,this.size2=this.size*this.size,this.size3=this.size2*this.size,this.halfsize=this.size/2,this.delta=2/this.size,this.yd=this.size,this.zd=this.size2,this.field=new Float32Array(this.size3),this.normal_cache=new Float32Array(this.size3*3),this.palette=new Float32Array(this.size3*3),this.count=0;let v=r*3;this.positionArray=new Float32Array(v*3);let p=new tn(this.positionArray,3);p.setUsage(ir),o.setAttribute("position",p),this.normalArray=new Float32Array(v*3);let S=new tn(this.normalArray,3);if(S.setUsage(ir),o.setAttribute("normal",S),this.enableUvs){this.uvArray=new Float32Array(v*2);let E=new tn(this.uvArray,2);E.setUsage(ir),o.setAttribute("uv",E)}if(this.enableColors){this.colorArray=new Float32Array(v*3);let E=new tn(this.colorArray,3);E.setUsage(ir),o.setAttribute("color",E)}o.boundingSphere=new di(new B,1)};function u(x,v,p){return x+(v-x)*p}function f(x,v,p,S,E,y,b,A,T,I){let P=(p-b)/(A-b),D=a.normal_cache;l[v+0]=S+P*a.delta,l[v+1]=E,l[v+2]=y,c[v+0]=u(D[x+0],D[x+3],P),c[v+1]=u(D[x+1],D[x+4],P),c[v+2]=u(D[x+2],D[x+5],P),h[v+0]=u(a.palette[T*3+0],a.palette[I*3+0],P),h[v+1]=u(a.palette[T*3+1],a.palette[I*3+1],P),h[v+2]=u(a.palette[T*3+2],a.palette[I*3+2],P)}function d(x,v,p,S,E,y,b,A,T,I){let P=(p-b)/(A-b),D=a.normal_cache;l[v+0]=S,l[v+1]=E+P*a.delta,l[v+2]=y;let C=x+a.yd*3;c[v+0]=u(D[x+0],D[C+0],P),c[v+1]=u(D[x+1],D[C+1],P),c[v+2]=u(D[x+2],D[C+2],P),h[v+0]=u(a.palette[T*3+0],a.palette[I*3+0],P),h[v+1]=u(a.palette[T*3+1],a.palette[I*3+1],P),h[v+2]=u(a.palette[T*3+2],a.palette[I*3+2],P)}function _(x,v,p,S,E,y,b,A,T,I){let P=(p-b)/(A-b),D=a.normal_cache;l[v+0]=S,l[v+1]=E,l[v+2]=y+P*a.delta;let C=x+a.zd*3;c[v+0]=u(D[x+0],D[C+0],P),c[v+1]=u(D[x+1],D[C+1],P),c[v+2]=u(D[x+2],D[C+2],P),h[v+0]=u(a.palette[T*3+0],a.palette[I*3+0],P),h[v+1]=u(a.palette[T*3+1],a.palette[I*3+1],P),h[v+2]=u(a.palette[T*3+2],a.palette[I*3+2],P)}function M(x){let v=x*3;a.normal_cache[v]===0&&(a.normal_cache[v+0]=a.field[x-1]-a.field[x+1],a.normal_cache[v+1]=a.field[x-a.yd]-a.field[x+a.yd],a.normal_cache[v+2]=a.field[x-a.zd]-a.field[x+a.zd])}function m(x,v,p,S,E){let y=S+1,b=S+a.yd,A=S+a.zd,T=y+a.yd,I=y+a.zd,P=S+a.yd+a.zd,D=y+a.yd+a.zd,C=0,N=a.field[S],U=a.field[y],O=a.field[b],V=a.field[T],k=a.field[A],Y=a.field[I],Z=a.field[P],at=a.field[D];N<E&&(C|=1),U<E&&(C|=2),O<E&&(C|=8),V<E&&(C|=4),k<E&&(C|=16),Y<E&&(C|=32),Z<E&&(C|=128),at<E&&(C|=64);let ut=P_[C];if(ut===0)return 0;let q=a.delta,lt=x+q,st=v+q,ft=p+q;ut&1&&(M(S),M(y),f(S*3,0,E,x,v,p,N,U,S,y)),ut&2&&(M(y),M(T),d(y*3,3,E,lt,v,p,U,V,y,T)),ut&4&&(M(b),M(T),f(b*3,6,E,x,st,p,O,V,b,T)),ut&8&&(M(S),M(b),d(S*3,9,E,x,v,p,N,O,S,b)),ut&16&&(M(A),M(I),f(A*3,12,E,x,v,ft,k,Y,A,I)),ut&32&&(M(I),M(D),d(I*3,15,E,lt,v,ft,Y,at,I,D)),ut&64&&(M(P),M(D),f(P*3,18,E,x,st,ft,Z,at,P,D)),ut&128&&(M(A),M(P),d(A*3,21,E,x,v,ft,k,Z,A,P)),ut&256&&(M(S),M(A),_(S*3,24,E,x,v,p,N,k,S,A)),ut&512&&(M(y),M(I),_(y*3,27,E,lt,v,p,U,Y,y,I)),ut&1024&&(M(T),M(D),_(T*3,30,E,lt,st,p,V,at,T,D)),ut&2048&&(M(b),M(P),_(b*3,33,E,x,st,p,O,Z,b,P)),C<<=4;let ct,Ut,de,zt=0,Yt=0;for(;zl[C+Yt]!=-1;)ct=C+Yt,Ut=ct+1,de=ct+2,g(l,c,h,3*zl[ct],3*zl[Ut],3*zl[de]),Yt+=3,zt++;return zt}function g(x,v,p,S,E,y){let b=a.count*3;if(a.positionArray[b+0]=x[S],a.positionArray[b+1]=x[S+1],a.positionArray[b+2]=x[S+2],a.positionArray[b+3]=x[E],a.positionArray[b+4]=x[E+1],a.positionArray[b+5]=x[E+2],a.positionArray[b+6]=x[y],a.positionArray[b+7]=x[y+1],a.positionArray[b+8]=x[y+2],a.material.flatShading===!0){let A=(v[S+0]+v[E+0]+v[y+0])/3,T=(v[S+1]+v[E+1]+v[y+1])/3,I=(v[S+2]+v[E+2]+v[y+2])/3;a.normalArray[b+0]=A,a.normalArray[b+1]=T,a.normalArray[b+2]=I,a.normalArray[b+3]=A,a.normalArray[b+4]=T,a.normalArray[b+5]=I,a.normalArray[b+6]=A,a.normalArray[b+7]=T,a.normalArray[b+8]=I}else a.normalArray[b+0]=v[S+0],a.normalArray[b+1]=v[S+1],a.normalArray[b+2]=v[S+2],a.normalArray[b+3]=v[E+0],a.normalArray[b+4]=v[E+1],a.normalArray[b+5]=v[E+2],a.normalArray[b+6]=v[y+0],a.normalArray[b+7]=v[y+1],a.normalArray[b+8]=v[y+2];if(a.enableUvs){let A=a.count*2;a.uvArray[A+0]=x[S+0],a.uvArray[A+1]=x[S+2],a.uvArray[A+2]=x[E+0],a.uvArray[A+3]=x[E+2],a.uvArray[A+4]=x[y+0],a.uvArray[A+5]=x[y+2]}a.enableColors&&(a.colorArray[b+0]=p[S+0],a.colorArray[b+1]=p[S+1],a.colorArray[b+2]=p[S+2],a.colorArray[b+3]=p[E+0],a.colorArray[b+4]=p[E+1],a.colorArray[b+5]=p[E+2],a.colorArray[b+6]=p[y+0],a.colorArray[b+7]=p[y+1],a.colorArray[b+8]=p[y+2]),a.count+=3}this.addBall=function(x,v,p,S,E,y){let b=Math.sign(S);S=Math.abs(S);let A=y!=null,T=new Gt(x,v,p);if(A)try{T=y instanceof Gt?y:Array.isArray(y)?new Gt(Math.min(Math.abs(y[0]),1),Math.min(Math.abs(y[1]),1),Math.min(Math.abs(y[2]),1)):new Gt(y)}catch{T=new Gt(x,v,p)}let I=this.size*Math.sqrt(S/E),P=p*this.size,D=v*this.size,C=x*this.size,N=Math.floor(P-I);N<1&&(N=1);let U=Math.floor(P+I);U>this.size-1&&(U=this.size-1);let O=Math.floor(D-I);O<1&&(O=1);let V=Math.floor(D+I);V>this.size-1&&(V=this.size-1);let k=Math.floor(C-I);k<1&&(k=1);let Y=Math.floor(C+I);Y>this.size-1&&(Y=this.size-1);let Z,at,ut,q,lt,st,ft,ct,Ut,de,zt;for(ut=N;ut<U;ut++)for(lt=this.size2*ut,ct=ut/this.size-p,Ut=ct*ct,at=O;at<V;at++)for(q=lt+this.size*at,ft=at/this.size-v,de=ft*ft,Z=k;Z<Y;Z++)if(st=Z/this.size-x,zt=S/(1e-6+st*st+de+Ut)-E,zt>0){this.field[q+Z]+=zt*b;let Yt=Math.sqrt((Z-C)*(Z-C)+(at-D)*(at-D)+(ut-P)*(ut-P))/I,jt=1-Yt*Yt*Yt*(Yt*(Yt*6-15)+10);this.palette[(q+Z)*3+0]+=T.r*jt,this.palette[(q+Z)*3+1]+=T.g*jt,this.palette[(q+Z)*3+2]+=T.b*jt}},this.addPlaneX=function(x,v){let p=this.size,S=this.yd,E=this.zd,y=this.field,b,A,T,I,P,D,C,N=p*Math.sqrt(x/v);for(N>p&&(N=p),b=0;b<N;b++)if(D=b/p,I=D*D,P=x/(1e-4+I)-v,P>0)for(A=0;A<p;A++)for(C=b+A*S,T=0;T<p;T++)y[E*T+C]+=P},this.addPlaneY=function(x,v){let p=this.size,S=this.yd,E=this.zd,y=this.field,b,A,T,I,P,D,C,N,U=p*Math.sqrt(x/v);for(U>p&&(U=p),A=0;A<U;A++)if(D=A/p,I=D*D,P=x/(1e-4+I)-v,P>0)for(C=A*S,b=0;b<p;b++)for(N=C+b,T=0;T<p;T++)y[E*T+N]+=P},this.addPlaneZ=function(x,v){let p=this.size,S=this.yd,E=this.zd,y=this.field,b,A,T,I,P,D,C,N,U=p*Math.sqrt(x/v);for(U>p&&(U=p),T=0;T<U;T++)if(D=T/p,I=D*D,P=x/(1e-4+I)-v,P>0)for(C=E*T,A=0;A<p;A++)for(N=C+A*S,b=0;b<p;b++)y[N+b]+=P},this.setCell=function(x,v,p,S){let E=this.size2*p+this.size*v+x;this.field[E]=S},this.getCell=function(x,v,p){let S=this.size2*p+this.size*v+x;return this.field[S]},this.blur=function(x=1){let v=this.field,p=v.slice(),S=this.size,E=this.size2;for(let y=0;y<S;y++)for(let b=0;b<S;b++)for(let A=0;A<S;A++){let T=E*A+S*b+y,I=p[T],P=1;for(let D=-1;D<=1;D+=2){let C=D+y;if(!(C<0||C>=S))for(let N=-1;N<=1;N+=2){let U=N+b;if(!(U<0||U>=S))for(let O=-1;O<=1;O+=2){let V=O+A;if(V<0||V>=S)continue;let k=E*V+S*U+C,Y=p[k];P++,I+=x*(Y-I)/P}}}v[T]=I}},this.reset=function(){for(let x=0;x<this.size3;x++)this.normal_cache[x*3]=0,this.field[x]=0,this.palette[x*3]=this.palette[x*3+1]=this.palette[x*3+2]=0},this.update=function(){this.count=0;let x=this.size-2;for(let v=1;v<x;v++){let p=this.size2*v,S=(v-this.halfsize)/this.halfsize;for(let E=1;E<x;E++){let y=p+this.size*E,b=(E-this.halfsize)/this.halfsize;for(let A=1;A<x;A++){let T=(A-this.halfsize)/this.halfsize,I=y+A;m(T,b,S,I,this.isolation)}}}this.geometry.setDrawRange(0,this.count),o.getAttribute("position").needsUpdate=!0,o.getAttribute("normal").needsUpdate=!0,this.enableUvs&&(o.getAttribute("uv").needsUpdate=!0),this.enableColors&&(o.getAttribute("color").needsUpdate=!0),this.count/3>r&&console.warn("THREE.MarchingCubes: Geometry buffers too small for rendering. Please create an instance with a higher poly count.")},this.init(t)}},P_=new Int32Array([0,265,515,778,1030,1295,1541,1804,2060,2309,2575,2822,3082,3331,3593,3840,400,153,915,666,1430,1183,1941,1692,2460,2197,2975,2710,3482,3219,3993,3728,560,825,51,314,1590,1855,1077,1340,2620,2869,2111,2358,3642,3891,3129,3376,928,681,419,170,1958,1711,1445,1196,2988,2725,2479,2214,4010,3747,3497,3232,1120,1385,1635,1898,102,367,613,876,3180,3429,3695,3942,2154,2403,2665,2912,1520,1273,2035,1786,502,255,1013,764,3580,3317,4095,3830,2554,2291,3065,2800,1616,1881,1107,1370,598,863,85,348,3676,3925,3167,3414,2650,2899,2137,2384,1984,1737,1475,1226,966,719,453,204,4044,3781,3535,3270,3018,2755,2505,2240,2240,2505,2755,3018,3270,3535,3781,4044,204,453,719,966,1226,1475,1737,1984,2384,2137,2899,2650,3414,3167,3925,3676,348,85,863,598,1370,1107,1881,1616,2800,3065,2291,2554,3830,4095,3317,3580,764,1013,255,502,1786,2035,1273,1520,2912,2665,2403,2154,3942,3695,3429,3180,876,613,367,102,1898,1635,1385,1120,3232,3497,3747,4010,2214,2479,2725,2988,1196,1445,1711,1958,170,419,681,928,3376,3129,3891,3642,2358,2111,2869,2620,1340,1077,1855,1590,314,51,825,560,3728,3993,3219,3482,2710,2975,2197,2460,1692,1941,1183,1430,666,915,153,400,3840,3593,3331,3082,2822,2575,2309,2060,1804,1541,1295,1030,778,515,265,0]),zl=new Int32Array([-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,8,3,9,8,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,1,2,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,2,10,0,2,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,8,3,2,10,8,10,9,8,-1,-1,-1,-1,-1,-1,-1,3,11,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,11,2,8,11,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,9,0,2,3,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,11,2,1,9,11,9,8,11,-1,-1,-1,-1,-1,-1,-1,3,10,1,11,10,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,10,1,0,8,10,8,11,10,-1,-1,-1,-1,-1,-1,-1,3,9,0,3,11,9,11,10,9,-1,-1,-1,-1,-1,-1,-1,9,8,10,10,8,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,7,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,3,0,7,3,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,8,4,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,1,9,4,7,1,7,3,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,8,4,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,4,7,3,0,4,1,2,10,-1,-1,-1,-1,-1,-1,-1,9,2,10,9,0,2,8,4,7,-1,-1,-1,-1,-1,-1,-1,2,10,9,2,9,7,2,7,3,7,9,4,-1,-1,-1,-1,8,4,7,3,11,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,4,7,11,2,4,2,0,4,-1,-1,-1,-1,-1,-1,-1,9,0,1,8,4,7,2,3,11,-1,-1,-1,-1,-1,-1,-1,4,7,11,9,4,11,9,11,2,9,2,1,-1,-1,-1,-1,3,10,1,3,11,10,7,8,4,-1,-1,-1,-1,-1,-1,-1,1,11,10,1,4,11,1,0,4,7,11,4,-1,-1,-1,-1,4,7,8,9,0,11,9,11,10,11,0,3,-1,-1,-1,-1,4,7,11,4,11,9,9,11,10,-1,-1,-1,-1,-1,-1,-1,9,5,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,5,4,0,8,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,5,4,1,5,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,5,4,8,3,5,3,1,5,-1,-1,-1,-1,-1,-1,-1,1,2,10,9,5,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,8,1,2,10,4,9,5,-1,-1,-1,-1,-1,-1,-1,5,2,10,5,4,2,4,0,2,-1,-1,-1,-1,-1,-1,-1,2,10,5,3,2,5,3,5,4,3,4,8,-1,-1,-1,-1,9,5,4,2,3,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,11,2,0,8,11,4,9,5,-1,-1,-1,-1,-1,-1,-1,0,5,4,0,1,5,2,3,11,-1,-1,-1,-1,-1,-1,-1,2,1,5,2,5,8,2,8,11,4,8,5,-1,-1,-1,-1,10,3,11,10,1,3,9,5,4,-1,-1,-1,-1,-1,-1,-1,4,9,5,0,8,1,8,10,1,8,11,10,-1,-1,-1,-1,5,4,0,5,0,11,5,11,10,11,0,3,-1,-1,-1,-1,5,4,8,5,8,10,10,8,11,-1,-1,-1,-1,-1,-1,-1,9,7,8,5,7,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,3,0,9,5,3,5,7,3,-1,-1,-1,-1,-1,-1,-1,0,7,8,0,1,7,1,5,7,-1,-1,-1,-1,-1,-1,-1,1,5,3,3,5,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,7,8,9,5,7,10,1,2,-1,-1,-1,-1,-1,-1,-1,10,1,2,9,5,0,5,3,0,5,7,3,-1,-1,-1,-1,8,0,2,8,2,5,8,5,7,10,5,2,-1,-1,-1,-1,2,10,5,2,5,3,3,5,7,-1,-1,-1,-1,-1,-1,-1,7,9,5,7,8,9,3,11,2,-1,-1,-1,-1,-1,-1,-1,9,5,7,9,7,2,9,2,0,2,7,11,-1,-1,-1,-1,2,3,11,0,1,8,1,7,8,1,5,7,-1,-1,-1,-1,11,2,1,11,1,7,7,1,5,-1,-1,-1,-1,-1,-1,-1,9,5,8,8,5,7,10,1,3,10,3,11,-1,-1,-1,-1,5,7,0,5,0,9,7,11,0,1,0,10,11,10,0,-1,11,10,0,11,0,3,10,5,0,8,0,7,5,7,0,-1,11,10,5,7,11,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,6,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,5,10,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,0,1,5,10,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,8,3,1,9,8,5,10,6,-1,-1,-1,-1,-1,-1,-1,1,6,5,2,6,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,6,5,1,2,6,3,0,8,-1,-1,-1,-1,-1,-1,-1,9,6,5,9,0,6,0,2,6,-1,-1,-1,-1,-1,-1,-1,5,9,8,5,8,2,5,2,6,3,2,8,-1,-1,-1,-1,2,3,11,10,6,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,0,8,11,2,0,10,6,5,-1,-1,-1,-1,-1,-1,-1,0,1,9,2,3,11,5,10,6,-1,-1,-1,-1,-1,-1,-1,5,10,6,1,9,2,9,11,2,9,8,11,-1,-1,-1,-1,6,3,11,6,5,3,5,1,3,-1,-1,-1,-1,-1,-1,-1,0,8,11,0,11,5,0,5,1,5,11,6,-1,-1,-1,-1,3,11,6,0,3,6,0,6,5,0,5,9,-1,-1,-1,-1,6,5,9,6,9,11,11,9,8,-1,-1,-1,-1,-1,-1,-1,5,10,6,4,7,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,3,0,4,7,3,6,5,10,-1,-1,-1,-1,-1,-1,-1,1,9,0,5,10,6,8,4,7,-1,-1,-1,-1,-1,-1,-1,10,6,5,1,9,7,1,7,3,7,9,4,-1,-1,-1,-1,6,1,2,6,5,1,4,7,8,-1,-1,-1,-1,-1,-1,-1,1,2,5,5,2,6,3,0,4,3,4,7,-1,-1,-1,-1,8,4,7,9,0,5,0,6,5,0,2,6,-1,-1,-1,-1,7,3,9,7,9,4,3,2,9,5,9,6,2,6,9,-1,3,11,2,7,8,4,10,6,5,-1,-1,-1,-1,-1,-1,-1,5,10,6,4,7,2,4,2,0,2,7,11,-1,-1,-1,-1,0,1,9,4,7,8,2,3,11,5,10,6,-1,-1,-1,-1,9,2,1,9,11,2,9,4,11,7,11,4,5,10,6,-1,8,4,7,3,11,5,3,5,1,5,11,6,-1,-1,-1,-1,5,1,11,5,11,6,1,0,11,7,11,4,0,4,11,-1,0,5,9,0,6,5,0,3,6,11,6,3,8,4,7,-1,6,5,9,6,9,11,4,7,9,7,11,9,-1,-1,-1,-1,10,4,9,6,4,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,10,6,4,9,10,0,8,3,-1,-1,-1,-1,-1,-1,-1,10,0,1,10,6,0,6,4,0,-1,-1,-1,-1,-1,-1,-1,8,3,1,8,1,6,8,6,4,6,1,10,-1,-1,-1,-1,1,4,9,1,2,4,2,6,4,-1,-1,-1,-1,-1,-1,-1,3,0,8,1,2,9,2,4,9,2,6,4,-1,-1,-1,-1,0,2,4,4,2,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,3,2,8,2,4,4,2,6,-1,-1,-1,-1,-1,-1,-1,10,4,9,10,6,4,11,2,3,-1,-1,-1,-1,-1,-1,-1,0,8,2,2,8,11,4,9,10,4,10,6,-1,-1,-1,-1,3,11,2,0,1,6,0,6,4,6,1,10,-1,-1,-1,-1,6,4,1,6,1,10,4,8,1,2,1,11,8,11,1,-1,9,6,4,9,3,6,9,1,3,11,6,3,-1,-1,-1,-1,8,11,1,8,1,0,11,6,1,9,1,4,6,4,1,-1,3,11,6,3,6,0,0,6,4,-1,-1,-1,-1,-1,-1,-1,6,4,8,11,6,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,10,6,7,8,10,8,9,10,-1,-1,-1,-1,-1,-1,-1,0,7,3,0,10,7,0,9,10,6,7,10,-1,-1,-1,-1,10,6,7,1,10,7,1,7,8,1,8,0,-1,-1,-1,-1,10,6,7,10,7,1,1,7,3,-1,-1,-1,-1,-1,-1,-1,1,2,6,1,6,8,1,8,9,8,6,7,-1,-1,-1,-1,2,6,9,2,9,1,6,7,9,0,9,3,7,3,9,-1,7,8,0,7,0,6,6,0,2,-1,-1,-1,-1,-1,-1,-1,7,3,2,6,7,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,11,10,6,8,10,8,9,8,6,7,-1,-1,-1,-1,2,0,7,2,7,11,0,9,7,6,7,10,9,10,7,-1,1,8,0,1,7,8,1,10,7,6,7,10,2,3,11,-1,11,2,1,11,1,7,10,6,1,6,7,1,-1,-1,-1,-1,8,9,6,8,6,7,9,1,6,11,6,3,1,3,6,-1,0,9,1,11,6,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,8,0,7,0,6,3,11,0,11,6,0,-1,-1,-1,-1,7,11,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,6,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,8,11,7,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,11,7,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,1,9,8,3,1,11,7,6,-1,-1,-1,-1,-1,-1,-1,10,1,2,6,11,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,10,3,0,8,6,11,7,-1,-1,-1,-1,-1,-1,-1,2,9,0,2,10,9,6,11,7,-1,-1,-1,-1,-1,-1,-1,6,11,7,2,10,3,10,8,3,10,9,8,-1,-1,-1,-1,7,2,3,6,2,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,0,8,7,6,0,6,2,0,-1,-1,-1,-1,-1,-1,-1,2,7,6,2,3,7,0,1,9,-1,-1,-1,-1,-1,-1,-1,1,6,2,1,8,6,1,9,8,8,7,6,-1,-1,-1,-1,10,7,6,10,1,7,1,3,7,-1,-1,-1,-1,-1,-1,-1,10,7,6,1,7,10,1,8,7,1,0,8,-1,-1,-1,-1,0,3,7,0,7,10,0,10,9,6,10,7,-1,-1,-1,-1,7,6,10,7,10,8,8,10,9,-1,-1,-1,-1,-1,-1,-1,6,8,4,11,8,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,6,11,3,0,6,0,4,6,-1,-1,-1,-1,-1,-1,-1,8,6,11,8,4,6,9,0,1,-1,-1,-1,-1,-1,-1,-1,9,4,6,9,6,3,9,3,1,11,3,6,-1,-1,-1,-1,6,8,4,6,11,8,2,10,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,3,0,11,0,6,11,0,4,6,-1,-1,-1,-1,4,11,8,4,6,11,0,2,9,2,10,9,-1,-1,-1,-1,10,9,3,10,3,2,9,4,3,11,3,6,4,6,3,-1,8,2,3,8,4,2,4,6,2,-1,-1,-1,-1,-1,-1,-1,0,4,2,4,6,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,9,0,2,3,4,2,4,6,4,3,8,-1,-1,-1,-1,1,9,4,1,4,2,2,4,6,-1,-1,-1,-1,-1,-1,-1,8,1,3,8,6,1,8,4,6,6,10,1,-1,-1,-1,-1,10,1,0,10,0,6,6,0,4,-1,-1,-1,-1,-1,-1,-1,4,6,3,4,3,8,6,10,3,0,3,9,10,9,3,-1,10,9,4,6,10,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,9,5,7,6,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,4,9,5,11,7,6,-1,-1,-1,-1,-1,-1,-1,5,0,1,5,4,0,7,6,11,-1,-1,-1,-1,-1,-1,-1,11,7,6,8,3,4,3,5,4,3,1,5,-1,-1,-1,-1,9,5,4,10,1,2,7,6,11,-1,-1,-1,-1,-1,-1,-1,6,11,7,1,2,10,0,8,3,4,9,5,-1,-1,-1,-1,7,6,11,5,4,10,4,2,10,4,0,2,-1,-1,-1,-1,3,4,8,3,5,4,3,2,5,10,5,2,11,7,6,-1,7,2,3,7,6,2,5,4,9,-1,-1,-1,-1,-1,-1,-1,9,5,4,0,8,6,0,6,2,6,8,7,-1,-1,-1,-1,3,6,2,3,7,6,1,5,0,5,4,0,-1,-1,-1,-1,6,2,8,6,8,7,2,1,8,4,8,5,1,5,8,-1,9,5,4,10,1,6,1,7,6,1,3,7,-1,-1,-1,-1,1,6,10,1,7,6,1,0,7,8,7,0,9,5,4,-1,4,0,10,4,10,5,0,3,10,6,10,7,3,7,10,-1,7,6,10,7,10,8,5,4,10,4,8,10,-1,-1,-1,-1,6,9,5,6,11,9,11,8,9,-1,-1,-1,-1,-1,-1,-1,3,6,11,0,6,3,0,5,6,0,9,5,-1,-1,-1,-1,0,11,8,0,5,11,0,1,5,5,6,11,-1,-1,-1,-1,6,11,3,6,3,5,5,3,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,9,5,11,9,11,8,11,5,6,-1,-1,-1,-1,0,11,3,0,6,11,0,9,6,5,6,9,1,2,10,-1,11,8,5,11,5,6,8,0,5,10,5,2,0,2,5,-1,6,11,3,6,3,5,2,10,3,10,5,3,-1,-1,-1,-1,5,8,9,5,2,8,5,6,2,3,8,2,-1,-1,-1,-1,9,5,6,9,6,0,0,6,2,-1,-1,-1,-1,-1,-1,-1,1,5,8,1,8,0,5,6,8,3,8,2,6,2,8,-1,1,5,6,2,1,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,3,6,1,6,10,3,8,6,5,6,9,8,9,6,-1,10,1,0,10,0,6,9,5,0,5,6,0,-1,-1,-1,-1,0,3,8,5,6,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,5,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,5,10,7,5,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,5,10,11,7,5,8,3,0,-1,-1,-1,-1,-1,-1,-1,5,11,7,5,10,11,1,9,0,-1,-1,-1,-1,-1,-1,-1,10,7,5,10,11,7,9,8,1,8,3,1,-1,-1,-1,-1,11,1,2,11,7,1,7,5,1,-1,-1,-1,-1,-1,-1,-1,0,8,3,1,2,7,1,7,5,7,2,11,-1,-1,-1,-1,9,7,5,9,2,7,9,0,2,2,11,7,-1,-1,-1,-1,7,5,2,7,2,11,5,9,2,3,2,8,9,8,2,-1,2,5,10,2,3,5,3,7,5,-1,-1,-1,-1,-1,-1,-1,8,2,0,8,5,2,8,7,5,10,2,5,-1,-1,-1,-1,9,0,1,5,10,3,5,3,7,3,10,2,-1,-1,-1,-1,9,8,2,9,2,1,8,7,2,10,2,5,7,5,2,-1,1,3,5,3,7,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,7,0,7,1,1,7,5,-1,-1,-1,-1,-1,-1,-1,9,0,3,9,3,5,5,3,7,-1,-1,-1,-1,-1,-1,-1,9,8,7,5,9,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5,8,4,5,10,8,10,11,8,-1,-1,-1,-1,-1,-1,-1,5,0,4,5,11,0,5,10,11,11,3,0,-1,-1,-1,-1,0,1,9,8,4,10,8,10,11,10,4,5,-1,-1,-1,-1,10,11,4,10,4,5,11,3,4,9,4,1,3,1,4,-1,2,5,1,2,8,5,2,11,8,4,5,8,-1,-1,-1,-1,0,4,11,0,11,3,4,5,11,2,11,1,5,1,11,-1,0,2,5,0,5,9,2,11,5,4,5,8,11,8,5,-1,9,4,5,2,11,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,5,10,3,5,2,3,4,5,3,8,4,-1,-1,-1,-1,5,10,2,5,2,4,4,2,0,-1,-1,-1,-1,-1,-1,-1,3,10,2,3,5,10,3,8,5,4,5,8,0,1,9,-1,5,10,2,5,2,4,1,9,2,9,4,2,-1,-1,-1,-1,8,4,5,8,5,3,3,5,1,-1,-1,-1,-1,-1,-1,-1,0,4,5,1,0,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,4,5,8,5,3,9,0,5,0,3,5,-1,-1,-1,-1,9,4,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,11,7,4,9,11,9,10,11,-1,-1,-1,-1,-1,-1,-1,0,8,3,4,9,7,9,11,7,9,10,11,-1,-1,-1,-1,1,10,11,1,11,4,1,4,0,7,4,11,-1,-1,-1,-1,3,1,4,3,4,8,1,10,4,7,4,11,10,11,4,-1,4,11,7,9,11,4,9,2,11,9,1,2,-1,-1,-1,-1,9,7,4,9,11,7,9,1,11,2,11,1,0,8,3,-1,11,7,4,11,4,2,2,4,0,-1,-1,-1,-1,-1,-1,-1,11,7,4,11,4,2,8,3,4,3,2,4,-1,-1,-1,-1,2,9,10,2,7,9,2,3,7,7,4,9,-1,-1,-1,-1,9,10,7,9,7,4,10,2,7,8,7,0,2,0,7,-1,3,7,10,3,10,2,7,4,10,1,10,0,4,0,10,-1,1,10,2,8,7,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,9,1,4,1,7,7,1,3,-1,-1,-1,-1,-1,-1,-1,4,9,1,4,1,7,0,8,1,8,7,1,-1,-1,-1,-1,4,0,3,7,4,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,8,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,10,8,10,11,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,9,3,9,11,11,9,10,-1,-1,-1,-1,-1,-1,-1,0,1,10,0,10,8,8,10,11,-1,-1,-1,-1,-1,-1,-1,3,1,10,11,3,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,11,1,11,9,9,11,8,-1,-1,-1,-1,-1,-1,-1,3,0,9,3,9,11,1,2,9,2,11,9,-1,-1,-1,-1,0,2,11,8,0,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,2,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,8,2,8,10,10,8,9,-1,-1,-1,-1,-1,-1,-1,9,10,2,0,9,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,8,2,8,10,0,1,8,1,10,8,-1,-1,-1,-1,1,10,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,3,8,9,1,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,9,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,3,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1]);var Mf=(i,t,e,n=!1)=>Wt(new Ci(new fi(i.map(s=>new B(...s)),n),40,t,8,n),e);function L_(i,t,e){let n=new fi(t.map(([l,c])=>new B(0,l,c))),s=50,r=new Ae(i,1,1,s),o=r.attributes.position,a=new B;for(let l=0;l<=s;l++){n.getPointAt(l/s,a);for(let c=0;c<2;c++)o.setXYZ(l*2+c,c?i/2:-i/2,a.y,a.z)}return r.computeVertexNormals(),Wt(r,e)}var Sf={"gran-formato"(){let i=Bl(4.1,.95);i.position.y=2.35;let t=[-1,1].flatMap(r=>[vt(.16,1.9,.16,St($.navy),r*1.6,.98,-.1),vt(.2,.12,1.3,St($.navy),r*1.6,.08,0)]),e=L_(2.7,[[2.2,.2],[2.16,.55],[1.8,.74],[1.1,.76],[.45,.8],[.16,.98],[.08,1.3],[.07,1.75]],Re(Je(2.7/3.2,0))),n=Ce(.2,3,St("#fff"),0,1.2,-.5);n.rotation.z=Math.PI/2;let s=Le(i,t,e,n);return s.userData.tick=r=>{i.userData.head.position.x=Math.sin(r*1.6)*i.userData.range},s},lona(){let i=new qt;i.add(vt(4.1,2.05,.16,St($.navy),0,2.3,0,.04),xn(3.94,1.9,Re(Je(2.07,1,.4)),0,2.3,.09)),i.add(Ce(.11,1.4,Se(),0,.7,-.12),vt(1,.1,.7,Se(),0,.06,-.1),vt(4.3,.07,.5,Se(),0,1.2,.2));for(let t of[-1.4,0,1.4])i.add(Ue([t,1.22,.1],[t,1.12,.75],.025,Se()),ue(vt(.3,.1,.16,St("#1b2836")),t,1.15,.8,-.7));for(let t of[-1.92,1.92])for(let e of[1.42,3.18])i.add(ue(Wt(new wn(.04,.016,8,16),Se()),t,e,.1));return i},viniles(){let t=new rn,e=.52,n=St("#141b24",{roughness:.8}),s=Se(),r=new mn({color:"#0d1c2e",roughness:.05,metalness:.2,clearcoat:1});t.moveTo(-1.95,.42),t.lineTo(-1.95,1.8),t.quadraticCurveTo(-1.93,2.12,-1.62,2.14),t.lineTo(.5,2.12),t.quadraticCurveTo(.86,2.1,1.06,1.82),t.lineTo(1.4,1.32),t.quadraticCurveTo(1.9,1.22,1.95,.92),t.lineTo(1.95,.42),t.lineTo(1.22+e,.42),t.absarc(1.22,.42,e,0,Math.PI,!1),t.lineTo(-1.2+e,.42),t.absarc(-1.2,.42,e,0,Math.PI,!1),t.closePath();let o=we(2048,1120,(d,_,M)=>{d.drawImage(Je(1.83,1).image,0,0,_,M);let m=x=>(x/3.9+.5)*_,g=x=>M-x/2.13*M;d.fillStyle=$.navy,d.beginPath(),d.roundRect(m(-1.72),g(1.93),_*.4,M*.42,40),d.fill(),bn(d,m(-.94),g(1.48),_*.35),d.strokeStyle="rgba(4,20,42,.55)",d.lineWidth=5;for(let[x,v]of[[-.02,.98],[-.62,.02]])d.strokeRect(m(x),g(2),(v-x)/3.9*_,M*.7)});o.wrapS=o.wrapT=Nn,o.repeat.set(1/3.9,1/2.13),o.offset.set(.5,0);let a=new mn({map:o,roughness:.3,clearcoat:1,clearcoatRoughness:.08}),l=new qt;l.add(Wt(new pn(t,{depth:1.44,bevelSize:.07,bevelThickness:.11,bevelSegments:6,curveSegments:20}),[a,zn($.yellow)],0,0,-.72),vt(3.7,.75,1.3,n,0,.82,0,.05));let c=new rn;c.moveTo(.08,1.32),c.lineTo(.08,1.9),c.lineTo(.6,1.9),c.quadraticCurveTo(.78,1.88,.88,1.72),c.lineTo(1.13,1.32),c.closePath();for(let d of[.84,-.86])l.add(Wt(new pn(c,{depth:.02,bevelEnabled:!0,bevelSize:.015,bevelThickness:.008,bevelSegments:1}),r,0,0,d));let h=vt(.04,.7,1.36,r,1.3,1.62,0,.02);h.rotation.z=.6,l.add(h,vt(.02,.5,1.1,r,-2.02,1.55,0,.01));for(let d of[-1.2,1.22])for(let _ of[-1,1]){let M=new qt,m=Wt(new wn(.33,.115,18,44),St("#15181c",{roughness:.92})),g=Ce(.25,.16,Di(),0,0,0,.25,40);m.scale.z=1.25,g.rotation.x=Math.PI/2,M.add(m,g,ue(Ce(.2,.02,n,0,0,0),0,0,.085,Math.PI/2));for(let x=0;x<5;x++){let v=x*1.2566;M.add(ue(vt(.065,.22,.03,s),Math.sin(v)*.11,Math.cos(v)*.11,.1,0,0,-v))}M.add(ue(Ce(.05,.04,s),0,0,.11,Math.PI/2)),ue(M,d,.43,_*.74,0,_<0?Math.PI:0),l.add(M)}let u=St("#ffffff",{emissive:"#fff3cc",emissiveIntensity:.7,roughness:.1}),f=St("#d3122b",{emissive:"#d3122b",emissiveIntensity:.35,roughness:.2});l.add(vt(.18,.22,1.62,n,1.98,.5,0,.07),vt(.05,.2,.8,n,2.03,.86,0,.03),vt(.16,.2,1.6,n,-2,.5,0,.06),vt(.02,.13,.42,St("#fff"),2.075,.52,0,.01));for(let d=0;d<4;d++)l.add(vt(.03,.012,.76,s,2.055,.8+d*.04,0,.004));for(let d of[-1,1])l.add(vt(.1,.17,.3,u,1.98,.92,d*.57,.05),vt(.05,.42,.12,f,-2.02,1.12,d*.7,.02),vt(.16,.2,.09,n,1.06,1.42,d*.98,.04),Ue([1,1.36,d*.84],[1.05,1.38,d*.95],.02,n),vt(.16,.035,.03,s,.16,1.16,d*.84,.012),vt(.16,.035,.03,s,-.14,1.16,d*.84,.012),Ue([-1.6,2.24,d*.6],[.3,2.24,d*.6],.025,s),Ue([-1.4,2.12,d*.6],[-1.4,2.24,d*.6],.02,s),Ue([.1,2.12,d*.6],[.1,2.24,d*.6],.02,s));for(let d of[-1.2,-.5,.1])l.add(Ue([d,2.25,-.6],[d,2.25,.6],.02,s));return l},canvas(){let i=we(1280,900,(e,n,s)=>{let r=e.createLinearGradient(0,0,0,s*.7);r.addColorStop(0,"#2b2a78"),r.addColorStop(.45,"#e0417a"),r.addColorStop(.8,"#ff9d3c"),r.addColorStop(1,"#ffe08a"),e.fillStyle=r,e.fillRect(0,0,n,s),e.fillStyle="#fff3c4",e.beginPath(),e.arc(n*.56,s*.47,s*.12,0,7),e.fill(),["#8a2f86","#54287f","#2a2166","#0f1d4a"].forEach((o,a)=>{e.fillStyle=o,e.beginPath(),e.moveTo(0,s);for(let l=0;l<=n;l+=16)e.lineTo(l,s*(.52+a*.12)-Math.abs(Math.sin(l*.0042*(1+a*.35)+a*2))*s*(.2-a*.035)-Math.sin(l*.021+a)*8);e.lineTo(n,s),e.fill()})}),t=new qt;return[[-1.42,2.3],[0,3],[1.42,2.3]].forEach(([e,n])=>{let s=i.clone();s.repeat.set(1.28/4.1,n/3),s.offset.set((e+2.05-.64)/4.1,(1-n/3)/2),s.needsUpdate=!0;let r=Wt(new De(1.28,n,.16),[...Array(4).fill(St("#f3efe8")),_f(s),ys()],e,1.85,0);t.add(r,Ue([e-.4,0,.3],[e-.12,3.1,-.15],.04,ys()),Ue([e+.4,0,.3],[e+.12,3.1,-.15],.04,ys()),vt(1,.07,.3,ys(),e,1.85-n/2-.04,.05))}),t},offset(){let i=new qt;for(let s=0;s<16;s++)i.add(ue(vt(1.7,.035,1.25,St(["#fff","#fff",$.blue,"#fff",$.yellow,"#fff",$.magenta,"#fff"][s%8]),0,0,0,.008),-1,.04+s*.04,.35,0,Math.sin(s*2.1)*.06+.25));i.add(ue(xn(1.66,1.2,Re(Je(1.38,5,.42))),-1,.68,.35,-Math.PI/2,0,.25)),[[-.62,.5,2],[0,-.5,0],[.62,.5,3]].forEach(([s,r,o],a)=>i.add(ue(Wt(new De(.72,2.1,.02),Re(Je(.34,o,a===1?.4:null))),-.55+s,1.72,-.75,0,r))),i.add(vt(2.3,.64,.7,St("#fff"),-.55,.33,-.75));let t=we(800,620,(s,r,o)=>{s.fillStyle="#fff",s.fillRect(0,0,r,o),s.drawImage(Je(1.9,2).image,0,0,r,o*.42);for(let a=0;a<5;a++)for(let l=0;l<7;l++)s.fillStyle=l===6?$.magenta:$.navy,s.beginPath(),s.roundRect(60+l*100,o*.5+a*56,70,34,8),s.globalAlpha=l===6||a*7+l===17?1:.45,s.fill();s.globalAlpha=1}),e=ue(vt(1.75,1.4,.03,St($.navy),0,0,0,.01),1.15,.7,.35,-.35),n=ue(xn(1.7,1.32,Re(t)),0,0,.02);e.add(n),i.add(e,ue(vt(1.75,1.4,.03,St($.navy),0,0,0,.01),1.15,.7,-.14,.35));for(let s=0;s<12;s++)i.add(ue(Wt(new wn(.06,.012,6,14),Se()),.4+s*.136,1.37,.11,0,Math.PI/2));return i},estructuras(){let i=new qt,t=Se(),e=.16,n=(r,o,a,l)=>{let c=l==="y"?[[-e,0,-e],[e,0,-e],[e,0,e],[-e,0,e]]:[[0,-e,-e],[0,e,-e],[0,e,e],[0,-e,e]],h=(u,f)=>[0,1,2].map(d=>r[d]+(o[d]-r[d])*f+u[d]);c.forEach((u,f)=>{i.add(Ue(h(u,0),h(u,1),.035,t));let d=c[(f+1)%4];for(let _=0;_<a;_++)i.add(Ue(h(_%2?u:d,_/a),h(_%2?d:u,(_+1)/a),.016,t,5))})};n([-1.75,.1,0],[-1.75,3.1,0],9,"y"),n([1.75,.1,0],[1.75,3.1,0],9,"y"),n([-1.9,3.1,0],[1.9,3.1,0],11,"x");for(let r of[-1.75,1.75])i.add(vt(.8,.08,.9,St($.navy),r,.05,0));let s=Le(vt(2.5,1.5,.18,St("#fff"),0,-.95,0,.05),xn(2.36,1.36,Re(Je(1.73,4,.42)),0,-.95,.1),Ue([-.9,0,0],[-.9,-.25,0],.02,t),Ue([.9,0,0],[.9,-.25,0],.02,t));return s.position.y=2.95,i.add(s),i.userData.tick=r=>{s.rotation.x=Math.sin(r*1.3)*.05},i},letras(){let i=new qt,t=vs(3.7,{depth:60,halo:"#fff0b8"});return t.position.set(0,1.85,.14),i.add(vt(4.3,2.75,.14,St($.navy,{roughness:.4}),0,1.85,0,.05),t,vt(.12,.6,.12,Se(),-1.5,.3,-.05),vt(.12,.6,.12,Se(),1.5,.3,-.05)),i.userData.tick=(e,n)=>t.userData.glow(.55+n*.45),i},muebleria(){let i=new qt,t=St("#fbfcfd",{roughness:.3}),e=ys(),n=St("#17a2a2");i.add(vt(3.4,1.05,1,t,0,.6,.35,.05),vt(3.55,.1,1.15,e,0,1.17,.35,.03),vt(3.4,.1,1,St($.navy),0,.06,.35)),i.add(xn(3.2,.8,Re(Je(4,5)),0,.6,.86));for(let o of[-1.65,1.65])i.add(vt(.12,3.1,.5,e,o,1.6,-.5));for(let o of[1.5,2.1])i.add(vt(3.3,.07,.5,e,0,o,-.5,.02));let s=[$.magenta,$.yellow,$.green,$.blue,"#f58220","#fff"];for(let o=0;o<2;o++)for(let a=0;a<9;a++){let l=.26+(a*7+o*5)%4*.05;i.add(a%3===1?Ce(.1,l,St(s[(a+o)%6]),-1.36+a*.34,1.54+o*.6+l/2,-.45):vt(.22,l,.2,St(s[(a*5+o)%6]),-1.36+a*.34,1.54+o*.6+l/2,-.45,.02))}let r=we(1024,190,(o,a,l)=>{o.fillStyle=$.navy,o.fillRect(0,0,a,l),bn(o,a/2,l/2,270)});i.add(vt(3.7,.74,.62,n,0,3.05,-.45,.05),xn(3.5,.64,Re(r),0,3.05,-.13)),i.add(Wt(new De(1.5,.5,.8),cr(),.8,1.47,.35));for(let o=0;o<4;o++)i.add(Ce(.11,.16,St(s[o]),.32+o*.32,1.3,.38,.13));return i},acrilicos(){let i=new qt,t=new rn;t.moveTo(-.62,0),t.lineTo(-.62,1.25),t.absarc(0,1.25,.62,Math.PI,0,!0),t.lineTo(.62,0),t.closePath();let e=new pn(t,{depth:.1,bevelSize:.015,bevelThickness:.015,bevelSegments:2,curveSegments:24});return[[-1.35,-.35,$.blue,.78],[1.35,-.35,$.green,.78],[0,.25,"#f58220",1.05]].forEach(([n,s,r,o])=>{let a=new fi(t.getPoints(24).slice(1).map(u=>new B(u.x,u.y,.1)),!1,"catmullrom",.05),l=Le(Wt(e,cr("#e8f7ff",.16),0,.62,0),Wt(new Ci(a,90,.02,6),St("#ffffff",{emissive:r,emissiveIntensity:.35,roughness:.2}),0,.62,0),vt(1.45,.62,.5,ys(),0,.31,.05,.05)),c=Ce(.46,.05,St(r,{roughness:.25}),0,1.86,.05);c.rotation.x=Math.PI/2;let h=new rn;for(let u=0;u<10;u++){let f=u*Math.PI/5+Math.PI/2,d=u%2?.12:.28;h[u?"lineTo":"moveTo"](Math.cos(f)*d,Math.sin(f)*d)}l.add(c,Wt(new pn(h,{depth:.03,bevelEnabled:!1}),St("#fff"),0,1.86,.08),vt(.8,.16,.02,Se(),0,.32,.31)),ue(l,n,0,s,0,-n*.22),l.scale.setScalar(o*1.2),i.add(l)}),i},copiado(){let i=new qt;for(let e=0;e<7;e++)i.add(ue(Wt(new De(1.75,.025,1),[...Array(2).fill(St("#fff")),Re(e===6?Je(1.75,2,.42):Je(1.75,2)),...Array(3).fill(St("#fff"))]),-.95+Math.sin(e*.16)*.4,.05+e*.03,.55,0,.75-e*.13));let t=(e,n,s,r,o)=>{let a=we(400,620,(c,h,u)=>{c.drawImage(Je(.645,e).image,0,0,h,u),c.fillStyle="#fff",c.beginPath(),c.roundRect(40,190,h-80,360,24),c.fill(),c.fillStyle=$.blue,c.beginPath(),c.arc(h/2,300,72,0,7),c.fill(),c.fillStyle="#fff",c.beginPath(),c.arc(h/2,284,26,0,7),c.fill(),c.beginPath(),c.arc(h/2,362,46,Math.PI,0),c.fill(),c.fillStyle=$.navy,c.fillRect(100,400,200,22),c.globalAlpha=.4,c.fillRect(130,438,140,12),c.globalAlpha=1;for(let f=0;f<24;f++)f%3&&c.fillRect(110+f*7.6,480,4,44);bn(c,h/2,98,190,e===1?$.navy:"#fff")}),l=ue(vt(1.25,1.94,.05,St("#fff"),0,0,0,.02),n,s,r,-.12,o,o*-.3);return l.add(ue(xn(1.2,1.88,Re(a)),0,0,.028),ue(vt(.32,.07,.06,Se()),0,.9,.01)),l};i.add(t(3,.25,1.35,-.35,.22),t(1,1.35,1.2,0,-.18)),i.add(Mf([[1.25,2.1,0],[.9,3,-.4],[.1,3.3,-.7],[-.5,2.9,-.6],[.05,2.25,-.35]],.035,St($.magenta))),i.add(ue(vt(1.5,2,.16,St($.navy),0,0,0,.04),-1.15,1.05,-.6,-.15,.25));for(let e=0;e<13;e++)i.add(ue(Wt(new wn(.1,.016,6,14),Se()),-1.85,.2+e*.14,-.42,Math.PI/2,0,.2));return i},display(){let i=(e,n)=>{let s=xn(1.3,3.05,Re(Je(.42622950819672134,e,n)),0,1.68,0,8,1),r=s.geometry.attributes.position;for(let o=0;o<r.count;o++)r.setZ(o,-Math.pow(r.getX(o)*1.1,2)*.12);return s.geometry.computeVertexNormals(),Le(vt(1.45,.2,.42,Di(),0,.12,0,.07),s,vt(1.36,.06,.07,Di(),0,3.22,0),Ue([0,.2,-.12],[0,3.2,-.06],.02,Di()),vt(.1,.04,.8,Di(),-.5,.02,0),vt(.1,.04,.8,Di(),.5,.02,0))},t=Le(xn(1.15,2.6,Re(Je(.44,2)),0,1.5,.05),Ue([-.56,.25,0],[.56,2.78,-.02],.022,St("#222b36")),Ue([.56,.25,0],[-.56,2.78,-.02],.022,St("#222b36")),Ue([0,1.5,-.02],[0,.02,-.8],.022,St("#222b36")));return Le(ue(i(5,.3),-.85,0,.35,0,.18),ue(i(3,.3),.75,0,-.15,0,-.12),ue(t,1.75,0,.5,0,-.45))},promocionales(){let i=new qt,t=St("#fff",{roughness:.25}),e=St("#5b2d8e"),n=new qt;for(let l=0;l<8;l++){let c=Wt(new on(1.55,6,10,l*Math.PI/4,Math.PI/4,0,1.15),St([$.magenta,$.yellow,$.blue,"#fff"][l%4],{side:Ge,roughness:.6}));c.scale.y=.72,n.add(c)}n.add(Ce(.025,2.6,Se(),0,-.1,0),Ce(.03,.25,Se(),0,1.2,0),Mf([[0,-1.3,0],[0,-1.6,0],[.14,-1.76,0],[.28,-1.6,0]],.05,e)),ue(n,-.55,2.05,-.5,-.3,0,.28),i.add(n);let s=we(1024,420,(l,c,h)=>{l.fillStyle="#fff",l.fillRect(0,0,c,h),r(l,c,h),bn(l,c*.25,h*.45,330,$.navy),bn(l,c*.75,h*.45,330,$.navy)});function r(l,c,h){l.fillStyle=$.magenta,l.fillRect(0,h*.86,c,h),l.fillStyle=$.yellow,l.fillRect(0,h*.82,c,h*.05)}let o=Le(Wt(new En(.5,.5,1.1,48,1,!0),new Xe({map:s,roughness:.2,side:Ge}),0,.55,0),Ce(.49,.04,t,0,.03,0),Ce(.46,.02,St("#4a2511",{roughness:.15}),0,.92,0),ue(Wt(new wn(.5,.025,8,48),t),0,1.1,0,Math.PI/2),ue(Wt(new wn(.3,.07,10,24,Math.PI),t),.48,.55,0,0,0,-Math.PI/2));ue(o,.95,0,.75,0,.25),o.children[0].rotation.y=-1.6,i.add(o);let a=ue(vt(1.15,1.6,.16,St($.navy),0,0,0,.04),1.35,.82,-.4,-.18,-.3);return a.add(ue(vt(.09,1.62,.18,St($.magenta),0,0,0,.02),.36),ue(new fe(new Ae(.66,.36),new Be({transparent:!0,map:we(400,220,(l,c,h)=>bn(l,c/2,h/2,c*.96))})),-.16,.2,.085)),i.add(a),i.add(ue(N_(),-1.15,.02,1,0,.35)),[$.magenta,$.green,$.blue].forEach((l,c)=>i.add(ue(Le(Ce(.05,1.1,St(l),0,0,0),Ce(.05,.14,Se(),0,-.62,0,.01),Ce(.03,.1,Se(),0,.6,0)),-.18+c*.2,.07,1.35+c*.06,Math.PI/2,0,-.4+c*.2))),i}};function N_(){let i=$.magenta,t=St(i,{roughness:.85}),e=new qt,n=Wt(new on(.52,40,20,0,Math.PI*2,0,Math.PI/2),t);n.scale.set(1,.88,1.08);let s=new rn;s.absarc(0,0,.5,Math.PI*1.08,Math.PI*1.92,!1),s.bezierCurveTo(.5,-.75,.3,-.98,0,-.98),s.bezierCurveTo(-.3,-.98,-.5,-.75,-.476,-.12);let r=Wt(new pn(s,{depth:.03,bevelSize:.015,bevelThickness:.012,bevelSegments:2,curveSegments:24}),St($.navy,{roughness:.8}));r.rotation.x=-Math.PI/2+.12,r.position.y=.03,r.rotation.z=0;let o=new fe(new on(.53,24,12,Math.PI*.5-.5,1,.62,.62),new Be({transparent:!0,map:we(400,260,(a,l,c)=>bn(a,l/2,c/2,l*.8))}));return o.scale.set(1,.88,1.08),o.rotation.y=0,e.add(n,r,o,Ce(.05,.03,St($.navy),0,.47,0)),e}function Lh(i){return(Sf[i]||Sf.lona)()}var Qi=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.i=[]}quad(t,e,n,s=[0,0,1,1],r=null){let o=this.p.length/3,a=new B().crossVectors(new B(...e),new B(...n)).normalize();for(let[l,c]of[[0,0],[1,0],[1,1],[0,1]])this.p.push(t[0]+e[0]*l+n[0]*c,t[1]+e[1]*l+n[1]*c,t[2]+e[2]*l+n[2]*c),this.n.push(a.x,a.y,a.z),this.u.push(s[0]+(s[2]-s[0])*l,s[1]+(s[3]-s[1])*c),r&&this.c.push(r.r,r.g,r.b);this.i.push(o,o+1,o+2,o,o+2,o+3)}box(t,e,n,s,r,o,a,{sides:l=!0,top:c=!0,uv:h=null}={}){let u=t-s/2,f=n-o/2,d=(_,M)=>h?[0,0,_*h,M*h]:void 0;l&&(this.quad([u,e,f+o],[s,0,0],[0,r,0],d(s,r),a),this.quad([u+s,e,f+o],[0,0,-o],[0,r,0],d(o,r),a),this.quad([u+s,e,f],[-s,0,0],[0,r,0],d(s,r),a),this.quad([u,e,f],[0,0,o],[0,r,0],d(o,r),a)),c&&this.quad([u,e+r,f+o],[s,0,0],[0,0,-o],void 0,a)}mesh(t){let e=new He,n=(s,r,o)=>e.setAttribute(s,new ie(r,o));return n("position",this.p,3),n("normal",this.n,3),n("uv",this.u,2),this.c.length&&n("color",this.c,3),e.setIndex(this.i),Wt(e,t)}};function D_(i,t){let r=[...Array(64)].map(()=>t()<.46?.4+t()*.6:0),o=(h,u)=>{for(let f=0;f<8;f++)for(let d=0;d<8;d++)u(h,d*32,f*32,f*8+d)},a=(h,u,f)=>i===0?h.fillRect(u+7,f+6,18,20):i===1?h.fillRect(u+1,f+8,30,15):i===2?h.fillRect(u+5,f+3,9,26)||h.fillRect(u+18,f+3,9,26):h.fillRect(u+1.5,f+1.5,29,29),l=we(256,256,h=>{h.fillStyle="#fff",h.fillRect(0,0,256,256),o(h,(u,f,d,_)=>{let M=u.createLinearGradient(0,d,0,d+32),m=40+_*37%30;M.addColorStop(0,`rgb(${m+40},${m+84},${m+122})`),M.addColorStop(1,`rgb(${m},${m+34},${m+66})`),u.fillStyle=M,a(u,f,d),u.fillStyle="rgba(6,47,94,.18)",u.fillRect(f,d+32-1.5,32,1.5)})}),c=we(256,256,h=>{h.fillStyle="#000",h.fillRect(0,0,256,256),o(h,(u,f,d,_)=>{r[_]&&(u.fillStyle=`rgba(255,${200+_%5*10},${120+_%7*12},${r[_]})`,a(u,f,d))})});return l.wrapS=l.wrapT=c.wrapS=c.wrapT=Nn,new Xe({map:l,emissiveMap:c,emissive:"#fff",emissiveIntensity:0,vertexColors:!0,roughness:.55})}function U_(i,t){let e=Mh(i),n=new qt,s=t?5:7,r=t?4:5,o=1.5,a=.62,l=o+a,c=s*l+a,h=r*l+a,u=[0,1,2,3].map(tt=>D_(tt,e)),f=u.map(()=>new Qi),d=new Qi,_=new Qi,M=[...Array(6)].map(()=>new Qi),m=new Qi,g=tt=>new Gt(tt),x=g("#ffffff"),v=["#ffffff","#ffffff","#eaf4fb","#fdf3d8","#fbe3ee","#e9f3d3","#d5ebf8"].map(g),p=[$.magenta,$.yellow,$.blue,$.green,"#f58220",$.navy].map(g),S=g("#b9c7d4"),E=g("#dfe8ef"),y=g("#a9cf4a"),b=tt=>-c/2+a+o/2+tt*l,A=tt=>-h/2+a+o/2+tt*l,T=vt(c+.3,.34,h+.3,St("#ffffff",{roughness:.5}),0,-.19,0,.08),I=Wt(new Ae(c,h),St("#33475e",{roughness:.85}),0,.001,0);I.rotation.x=-Math.PI/2,I.castShadow=!1,n.add(T,I);let P=g("#f4f7fa");for(let tt=0;tt<=s;tt++)for(let pt=-h/2+.15;pt<h/2;pt+=.42)d.quad([-c/2+a/2+tt*l-.015,.004,pt+.2],[.03,0,0],[0,0,-.2],void 0,P);for(let tt=0;tt<=r;tt++)for(let pt=-c/2+.15;pt<c/2;pt+=.42)d.quad([pt,.004,-h/2+a/2+tt*l+.015],[.2,0,0],[0,0,-.03],void 0,P);let D=[],C=[],N=[],U=[],O={h:0},V=(tt,pt,Q)=>{let dt=e.int(0,5);M[dt].quad(tt,pt,Q)};function k(tt,pt,Q,dt,Et){let Dt=e.int(0,3),L=e.pick(v),w=.3,G=.05;d.box(tt,G,pt,Q,w,dt,e.pick(p),{top:!1});for(let[gt,K,j,mt,F]of[[tt-Q/2+.05,pt+dt/2+.004,1,0,Q-.1],[tt+Q/2+.004,pt+dt/2-.05,0,-1,dt-.1]]){_.quad([gt,G+.03,K],[j*F,0,mt*F],[0,.17,0]);let it=e.pick(p);d.quad([gt,G+.2,K+(j?.13:0)].map((et,wt)=>wt===0&&!j?et+.13:et),[j*F,0,mt*F],[j?0:-.13,.07,j?-.13:0],void 0,it)}f[Dt].box(tt,G+w,pt,Q,Et,dt,L,{top:!1,uv:Dt===3?.55:.7});let ot=G+w+Et;d.box(tt,ot,pt,Q+.04,.05,dt+.04,L),Et>O.h&&(O={h:Et,x:tt,z:pt,w:Q,d:dt,t:ot+.05});let nt=e();if(Et>.7&&nt<.5){let gt=Q*.74,K=Math.min(Et*.62,gt*1.3),j=e()<.55,mt=ot-.1-K;if(j)V([tt-gt/2,mt,pt+dt/2+.02],[gt,0,0],[0,K,0]);else{let F=dt*.74;V([tt+Q/2+.02,mt,pt+F/2],[0,0,-F],[0,K,0])}}let xt=e();if(xt<.34){let gt=e()<.6,K=Math.min(1.25,(gt?Q:dt)*1.1),j=K*.5,mt=ot+.24;for(let F of[-.36,.36])d.box(tt+(gt?F*K:0),ot,pt+(gt?0:F*K),.035,.26,.035,S);gt?(V([tt-K/2,mt,pt+.03],[K,0,0],[0,j,0]),d.box(tt,mt-.02,pt,K+.05,j+.04,.05,g($.navy))):(V([tt+.03,mt,pt+K/2],[0,0,-K],[0,j,0]),d.box(tt,mt-.02,pt,.05,j+.04,K+.05,g($.navy)))}else xt<.8&&(d.box(tt+Q*e.in(-.2,.2),ot+.05,pt+dt*e.in(-.2,.1),.24,.13,.2,S),d.box(tt+Q*.22,ot+.05,pt-dt*.22,.16,.1,.16,x)),e()<.5&&U.push([tt-Q*.25,ot+.05,pt-dt*.2])}for(let tt=0;tt<s;tt++)for(let pt=0;pt<r;pt++){let Q=b(tt),dt=A(pt),Et=(tt-(s-1)/2)/s,Dt=(pt-(r-1)/2)/r,L=Math.exp(-(Et*Et*9+(Dt+.12)*(Dt+.12)*9)),G=Bn(tt*1.3,pt*1.3,i%991)<.23&&L<.8||tt===s-1&&pt===r-1;if(d.box(Q,0,dt,o,.05,o,G?y:E),N.push([Q+o/2-.06,dt+o/2-.06]),G){for(let xt=0;xt<6;xt++)(e()<.55?D:C).push([Q+e.in(-.6,.6),dt+e.in(-.6,.6),e.in(.75,1.25)]);d.box(Q,.05,dt,.5,.03,.5,g("#8fd0f0"));continue}let ot=xt=>Math.max(.35,(.35+L*2.9*e.in(.55,1.1))*xt)*(1-pt/r*.42),nt=e();nt<.38?k(Q,dt,1.24,1.2,ot(1)):nt<.7?(k(Q-.33,dt,.6,1.22,ot(1.1)),k(Q+.33,dt,.6,1.22,ot(.72))):(k(Q-.32,dt-.32,.6,.6,ot(1.2)),k(Q+.33,dt-.32,.58,.6,ot(.8)),k(Q,dt+.34,1.24,.54,ot(.5))),e()<.6&&D.push([Q-o/2+.07,dt+o/2-.07,e.in(.6,.85)])}f.forEach((tt,pt)=>tt.i.length&&n.add(tt.mesh(u[pt]))),n.add(d.mesh(new Xe({vertexColors:!0,roughness:.6,side:Ge,shadowSide:Ge})));let Y=new Xe({color:"#12263c",roughness:.15,metalness:.3,emissive:"#ffd58a",emissiveIntensity:0});n.add(_.mesh(Y));let Z=M.map((tt,pt)=>{let Q=Je(1.7,pt,pt%2?.42:null),dt=new Xe({map:Q,emissiveMap:Q,emissive:"#fff",emissiveIntensity:0,roughness:.6});return tt.i.length&&n.add(tt.mesh(dt)),dt}),at=new ye,ut=new Gn,q=new ti,lt=(tt,pt,Q,dt)=>{if(!Q.length)return null;let Et=new Wi(tt,pt,Q.length);return Q.forEach((Dt,L)=>{dt(Dt,L),Et.setMatrixAt(L,at)}),Et.castShadow=Et.receiveShadow=!0,Et.frustumCulled=!1,n.add(Et),Et},st=(tt,pt,Q,dt,Et=0)=>at.compose(new B(tt,pt,Q),ut.setFromEuler(q.set(0,Et,0)),new B(dt,dt,dt)),ft=new En(.018,.032,.62,6);ft.translate(0,.31,0),lt(ft,St("#9a7350",{roughness:.9}),D,(tt,pt)=>st(tt[0],.05,tt[1],tt[2],pt));let ct=new Qi;for(let tt=0;tt<9;tt++){let pt=tt/9*6.283,Q=Math.cos(pt),dt=Math.sin(pt),Et=0,Dt=.62;for(let L=0;L<4;L++){let w=[.05,.1,.085,.045,0][L],G=Et+.1,ot=Dt+[.05,.005,-.05,-.1][L];ct.quad([Q*Et-dt*w/2,Dt,dt*Et+Q*w/2],[dt*w,0,-Q*w],[Q*.1,ot-Dt,dt*.1]),Et=G,Dt=ot}}let Ut=ct.mesh(St("#fff")).geometry;lt(Ut,St("#5c9a1e",{roughness:.7,side:Ge}),D,(tt,pt)=>st(tt[0],.05,tt[1],tt[2],pt*1.7));let de=new Wr(.17,1);de.translate(0,.3,0),lt(de,St("#7fb52a",{roughness:.85,flatShading:!0}),C,(tt,pt)=>st(tt[0],.05,tt[1],tt[2],pt));let zt=new En(.02,.025,.2,6);zt.translate(0,.1,0),lt(zt,St("#9a7350"),C,tt=>st(tt[0],.05,tt[1],tt[2]));let Yt=new En(.07,.075,.16,14);Yt.translate(0,.08,0),lt(Yt,St("#1d2a38",{roughness:.4}),U,tt=>st(tt[0],tt[1],tt[2],1));let jt=new En(.01,.012,.5,6);jt.translate(0,.25,0),lt(jt,St("#5b6d80"),N,tt=>st(tt[0],.05,tt[1],1));let rt=new Be({color:"#dfe6ec"});lt(new on(.032,10,8).translate(0,.57,0),rt,N,tt=>st(tt[0],.05,tt[1],1));let bt=new Be({color:"#ffd98a",transparent:!0,opacity:0,depthWrite:!1,map:we(64,64,tt=>{let pt=tt.createRadialGradient(32,32,0,32,32,32);pt.addColorStop(0,"rgba(255,255,255,.75)"),pt.addColorStop(1,"rgba(255,255,255,0)"),tt.fillStyle=pt,tt.fillRect(0,0,64,64)})}),Mt=lt(new Ae(1.1,1.1).rotateX(-Math.PI/2),bt,N,tt=>st(tt[0],.062,tt[1],1));Mt.castShadow=Mt.receiveShadow=!1;let Nt=vs(1.35,{depth:60,halo:"#fff0b8"}),Rt=Qt(1.3,O);Nt.position.set(O.x,O.t+.55,O.z+.05),n.add(Nt,Rt);function Qt(tt,pt){let Q=new qt;for(let dt of[-.4,0,.4])Q.add(vt(.03,.7,.03,St("#5b6d80"),pt.x+dt*tt,pt.t+.3,pt.z,.005));return Q}let Ht=[],ce=["#ffffff",$.yellow,$.magenta,$.blue,$.green,"#f58220","#ffffff"],he=St("#15181c"),xe=St("#0c1a2c",{roughness:.1}),H=new Be({color:"#fff7d6"});for(let tt=0;tt<(t?9:18);tt++){let pt=tt%3===0,Q=new qt,dt=pt?.42:.34,Et=pt?.2:.1,Dt=St(ce[tt%7],{roughness:.3});if(pt){let nt=new Xe({map:Je(1.9,tt%6,.4),roughness:.4});Q.add(Wt(new De(dt*.72,Et,.19),[Dt,Dt,Dt,Dt,nt,nt],-.05,.15,0),vt(dt*.3,Et*.72,.18,Dt,dt*.34,.122,0,.025),vt(.05,.07,.165,xe,dt*.43,.155,0,.01))}else Q.add(vt(dt,Et,.17,Dt,0,.09,0,.035),vt(dt*.52,.075,.15,xe,-.02,.165,0,.03));for(let nt of[-.3,.3])Q.add(vt(.075,.075,.2,he,nt*dt,.042,0,.03));for(let nt of[-.055,.055])Q.add(Wt(new on(.014,8,6),H,dt/2+(pt?.015:0),.1,nt));let L=tt%2===0,w=e.int(0,L?r:s),G=e()<.5?1:-1,ot=L?c:h;n.add(Q),Ht.push({o:Q,alongX:L,dir:G,L:ot,at:e()*ot,v:e.in(.35,.7),c:(L?-h:-c)/2+a/2+w*l})}let ze=new ht(c,h);return{group:n,size:ze,tick(tt,pt,Q){for(let dt of Ht){dt.at=(dt.at+dt.v*pt)%dt.L;let Et=(dt.at-dt.L/2)*dt.dir,Dt=dt.dir*.14,L=$t((dt.L/2-Math.abs(Et))*5);dt.o.position.set(dt.alongX?Et:dt.c-Dt,.005,dt.alongX?dt.c+Dt:Et),dt.o.rotation.y=dt.alongX?dt.dir>0?0:Math.PI:dt.dir>0?-Math.PI/2:Math.PI/2,dt.o.scale.setScalar(Math.max(.001,L))}u.forEach(dt=>{dt.emissiveIntensity=Q*1.15}),Z.forEach(dt=>{dt.emissiveIntensity=Q*.62}),Y.emissiveIntensity=Q*.8,bt.opacity=Q*.55,rt.color.set("#dfe6ec").lerp(new Gt("#ffe9b0"),Q),Nt.userData.glow(.35+Q*.65)}}}function bf(i,{dragger:t,still:e}){let n=new qt,s=innerWidth<720,r=U_(Math.random()*1e9|0,s),o=-.62,a=-.62,l=0;n.add(r.group),t(i,{onMove(h){a+=h*.005},onEnd(h){a+=h*.35}});let c=r.size.x*.82+r.size.y*.57;return{group:n,size:[c*1.06,c*(s?.82:.6)],update(h){l=e?1:ve(l,h.vis>.12?1:l,2,h.dt),o=ve(o,a,7,h.dt),r.group.rotation.y=o+(e?0:(h.p-.5)*-.35+h.mx*.05),n.rotation.x=.56-h.my*.04,r.group.position.y=-.35,r.group.scale.y=Math.max(.02,1-Math.pow(1-l,3)),r.tick(h.t,e?0:h.dt,h.night)}}}var le=matchMedia("(prefers-reduced-motion: reduce)").matches,Mo=B;function So(i,{onMove:t,onEnd:e,onTap:n}){let s=null;i.addEventListener("pointerdown",o=>{o.button||o.target.closest("a,button")||(s={x:o.clientX,lx:o.clientX,lt:o.timeStamp,v:0,moved:!1})}),addEventListener("pointermove",o=>{if(!s)return;if(!s.moved&&Math.abs(o.clientX-s.x)>6){s.moved=!0,i.classList.add("is-grabbing");try{i.setPointerCapture(o.pointerId)}catch{}}if(!s.moved)return;let a=o.clientX-s.lx,l=Math.max(1,o.timeStamp-s.lt);s.v=s.v*.6+a/l*.4,s.lx=o.clientX,s.lt=o.timeStamp,t(a)});let r=o=>{if(!s)return;let a=s;s=null,i.classList.remove("is-grabbing"),a.moved?e(o.timeStamp-a.lt>80?0:$t(a.v,-1.6,1.6)):o.type==="pointerup"&&n?.(o)};addEventListener("pointerup",r),addEventListener("pointercancel",r)}function Ef(i,{lines:t,onLayout:e,zoom:n}){let s=new qt,r=120,o=30,a=.85,l={y:0,z:0},c={map2:{value:null},uMix:{value:0},uCells:{value:new ht(90,70)}},h,u,f,d,_,M=null,m=null,g=0,x=Math.random()*1e6|0,v=0,p=null,S=0,E=0,y=0,b=0,A={reprint(){if(c.uMix.value||!p)return;let P=x%po.length;do x=Math.random()*1e6|0;while(x%po.length===P);c.map2.value=T(...p),c.uMix.value=.001}};function T(P,D,C){let N=Math.min(2048,Math.round(P*200))/P;return we(Math.round(P*N),Math.round(D*N),(U,O,V)=>{let k=C?.86:.95;U.fillStyle="#fff",U.fillRect(0,0,O,V);let Y=V*(C?.77:.66);Fl(U,O,V,Y,C?.62*N:N,x),["#00a0dc",$.magenta,$.yellow,"#16181d",$.green,$.navy].forEach((st,ft)=>{U.fillStyle=st,U.fillRect((.22+ft*.2)*N,.26*N,.2*N,.13*N)}),U.strokeStyle=$.navy,U.lineWidth=.012*N;let Z=O-.32*N,at=.33*N,ut=.09*N;U.beginPath(),U.arc(Z,at,ut,0,7),U.moveTo(Z-ut*1.6,at),U.lineTo(Z+ut*1.6,at),U.moveTo(Z,at-ut*1.6),U.lineTo(Z,at+ut*1.6),U.stroke();let q=st=>`900 ${st}px "JP Wide"`;U.font=q(100);let lt=Math.min(...t.map(st=>(O-(C?.5:.9)*N)/U.measureText(st).width*100),1.5*N);U.font=q(lt),U.fillStyle=$.navy,U.textBaseline="alphabetic",t.forEach((st,ft)=>U.fillText(st,(C?.25:.45)*N,k*N+lt*(.78+ft))),g=k+lt/N*t.length})}function I(P,D,C){let U=Math.min(P,.8640500000000001),O=d-.55*(1-Math.cos(U/.55)),V=.2+.55*Math.sin(U/.55);if(P>U&&(O-=P-U,V+=(P-U)*.02),D<a&&P>U){let Y=(a-D)/.3;O+=a-D-.3*Math.sin(Y),V+=.3*(1-Math.cos(Y))}C.y=O,C.z=V}return{group:s,size:null,api:A,layout(P,D){s.clear();let C=P<7,N=Math.min(P*(C?.98:.88),14),U=C?.95:$t(D*.16,1.1,1.6);h=Bl(N,U),h.position.set(0,D/2-.78-U/2,0),s.add(h),_=(N-Math.min(N*.12,1.25)*2)*.96,d=h.position.y-U*.1,f=d+D/2+(C?.2:.55),m?.dispose(),c.map2.value?.dispose(),c.map2.value=null,c.uMix.value=0,p=[_,f,C],m=T(_,f,C),c.uCells.value.set(_*11,f*11);let O=Re(m,{side:On,specularIntensity:.04});O.onBeforeCompile=at=>{Object.assign(at.uniforms,c),at.fragmentShader=`uniform sampler2D map2; uniform float uMix; uniform vec2 uCells;
`+at.fragmentShader.replace("#include <map_fragment>",`
          vec4 A = texture2D( map, vMapUv );
          if ( uMix > 0. ) { vec4 B = texture2D( map2, vMapUv ); vec2 q = mat2( .7071, -.7071, .7071, .7071 ) * ( vMapUv * uCells ); float k = clamp( uMix * 1.6 - ( 1. - vMapUv.y ) * .6, 0., 1. ); A = mix( A, B, smoothstep( 0., .05, k * .8 - length( fract( q ) - .5 ) ) ); }
          diffuseColor *= A;`)},u=Ph(_,r,O,o);let V=new fe(u.geometry,St($.navy,{side:ke,roughness:.6}));V.frustumCulled=!1,u.add(V),s.add(u);let k=n(.78),Y=_/2-(C?.25:.45),Z=d+.24-g;e?.({left:P/2-Y*k,top:D/2-Z*k,width:Y*2*k})},update(P){M??=P.t;let D=le?1:$t((P.t-M-.35)/2.5),C=7,N=D*C,U=D>=1?1:(Math.floor(N)+Ki($t(N%1*1.5-.25)))/C,O=Math.max(.35,f*U),V=h.userData;c.uMix.value&&(c.uMix.value=Math.min(1,c.uMix.value+P.dt/(le?.01:2.1)),c.uMix.value>=1&&(m.dispose(),m=c.map2.value,u.material.map=m,c.map2.value=null,c.uMix.value=0)),b=D<1?N*Math.PI:Math.max(b,C*Math.PI)+P.dt*(le?0:c.uMix.value?7.5:.8),V.head.position.x=Math.cos(b)*V.range,V.beam.material.opacity=D<1||c.uMix.value?.95:.25,S=ve(S,$t(Math.hypot(P.wx-E,P.wy-y)/Math.max(P.dt,.004)*.012,0,.2),3,P.dt),E=ve(E,P.wx,9,P.dt),y=ve(y,P.wy,9,P.dt);let k=u.geometry.attributes.position,Y=u.geometry.attributes.uv;for(let Z=0;Z<=r;Z++){let at=O*Z/r;I(at,O-at,l);let ut=le?0:Math.sin(P.t*1.1-at*.9)*.035*$t(at/3);for(let q=0;q<=o;q++){let lt=Z*(o+1)+q,st=q/o-.5,ft=st*_,ct=Math.hypot(ft-E,l.y-y);k.setXYZ(lt,ft,l.y,l.z+ut+P.mx*.02*at*st+(le||ct>3?0:S*$t(at/1.5)*Math.exp(-ct*ct*.55)*Math.cos(ct*3.2-P.t*8))),Y.setXY(lt,st+.5,(O-at)/f)}}k.needsUpdate=Y.needsUpdate=!0,u.geometry.computeVertexNormals(),i.classList.toggle("is-printed",D>.72)}}}function wf(i,{words:t}){let e=new qt,n=260,s=1.25,r=[$.magenta,$.blue,$.navy,$.green],o,a,l=we(4096,160,(h,u,f)=>{h.fillStyle=$.yellow,h.fillRect(0,0,u,f);let d=74,_=93,M;do _--,h.font=`900 ${_}px "JP Wide"`,M=t.reduce((x,v)=>x+h.measureText(v).width+d,0);while(M>u);let m=(u-M)/t.length,g=d/2;h.textBaseline="middle",t.forEach((x,v)=>{h.fillStyle=$.navy,h.fillText(x,g,f/2+_*.04),g+=h.measureText(x).width,h.fillStyle=r[v%4],h.beginPath(),h.arc(g+(d+m)/2,f/2,13,0,7),h.fill(),g+=d+m}),h.fillStyle=$.navy,h.fillRect(0,0,u,5),h.fillRect(0,f-5,u,5)}),c=we(1024,64,(h,u,f)=>{h.fillStyle=$.magenta,h.fillRect(0,0,u,f),yo(h,0,0,u,f,$.yellow,14)});return l.wrapS=c.wrapS=Nn,c.repeat.x=3,{group:e,size:null,layout(h){a=h+3,e.clear(),o=Ph(1,n,Re(l,{side:On}),4);let u=new fe(o.geometry,Re(c,{side:ke}));u.frustumCulled=!1,o.add(u),e.add(o);let f=o.geometry.index.array;for(let d=0;d<f.length;d+=3){let _=f[d];f[d]=f[d+1],f[d+1]=_}},update(h){let u=o.geometry.attributes.position,f=o.geometry.attributes.uv,d=le?0:h.t,_=Math.min(1,a/11),M=25.6*1.25*_,m=s*_/2,g=($t(h.p*1.25-.1)*2-1)*a*.62;for(let x=0;x<=n;x++){let v=(x/n-.5)*a,p=(v-g)/(1.5*_+.5),S=(le?0:(Math.tanh(p)+1)*Math.PI)+Math.sin(v*.55+d*.7)*.28,E=Math.sin(v*.5+d*.5)*.42*_,y=Math.sin(v*.8+d*.4)*.4+Math.exp(-p*p)*.5;for(let b=0;b<5;b++){let A=1-b/2,T=x*5+b;u.setXYZ(T,v,E+Math.cos(S)*A*m,y+Math.sin(S)*A*m),f.setXY(T,v/M+d*.012+h.p*.28,1-b/4)}}u.needsUpdate=f.needsUpdate=!0,o.geometry.computeVertexNormals()}}}var F_=()=>new Ks([[0,0],[2.24,0],[2.31,-.015],[2.35,-.06],[2.35,-.12],[2.31,-.165],[2.24,-.18],[2.12,-.18],[2.12,-.27],[2.2,-.3],[2.2,-.36],[0,-.36]].map(i=>new ht(...i)).reverse(),96),O_,B_=new Be({color:"#ffffff"}),Tf=()=>{let i=new fe(new wn(2.135,.035,8,96),B_);return i.rotation.x=Math.PI/2,i.position.y=-.225,Le(Wt(O_||=F_(),lr("#f6f8fa")),i)};function Af(i,{services:t,onChange:e,onOpen:n}){let s=new qt,r=t.length,o=0,a=0,l=!1,c=-1,h=10,u=6,f=1,d=0,_=0,M=x=>(x%r+r*1.5)%r-r/2,m={detail:0,go(x){a=Math.round(a+M(x-a)),l=!1},step(x){a=Math.round(a)+x},get index(){return c}},g=t.map(x=>{let v=new qt,p=new qt;return v.add(p),v.visible=!1,s.add(v),{h:v,turn:p,ready:null,load(){this.ready||(this.ready=Lh(x.id),p.add(Tf(),this.ready),this.tick=this.ready.userData.tick)}}});return So(i,{onMove(x){l=!0,o-=x/(h*100)*2.6,a=o},onEnd(x){l=!1,a=Math.round(o-x*.9)},onTap(x){if(!i.contains(x.target))return;let v=i.getBoundingClientRect(),p=(x.clientX-v.left)/v.width;p<.27?m.step(-1):p>.73?m.step(1):n(c)}}),i.addEventListener("pointermove",x=>{x.pointerType==="mouse"&&(_=(x.clientX-i.getBoundingClientRect().left)/i.clientWidth-.5)}),i.addEventListener("pointerleave",()=>{_=0}),{group:s,size:null,api:m,layout(x,v){h=x,u=v,f=Math.min(v/5.3,x/4.9),g[0].load()},warm(x){g[x%r].load()},update(x){l||(o=le?a:ve(o,a,6,x.dt));let v=(Math.round(o)%r+r)%r;v!==c&&(c=v,e(c)),d=le?m.detail:ve(d,m.detail,6,x.dt);let p=h>8;g.forEach((S,E)=>{let y=M(E-o),b=Math.abs(y);if(S.h.visible=b<2.45,!S.h.visible)return;S.load();let A=y*.62,T=Math.max(h*.46,5.2),I=$t(1-b),P=f*(.42+.58*Ki(I))*$t((2.45-b)*2)*(1-d*$t(b*1.6))*(1-d*(p?.04:.28));S.h.position.set(Math.sin(A)*T-d*(p?h*.24:0),-u*.27+(1-I)*.25*f+d*(p?0:u*.4),(Math.cos(A)-1)*T*.5+I*.6),S.h.scale.setScalar(Math.max(.001,P)),S.h.rotation.x=.17,S.turn.rotation.y=-.32-y*.7+I*(_*1.5+(le?0:Math.sin(x.t*.5)*.16)),S.tick?.(x.t,x.night)})}}}function Rf(){let i=new qt,t={step:0},e=5.6,n=3.5,s=4.5,r=s/856,o=0;i.add(Wt(new De(e,n,.1),St("#fff",{roughness:.6})));let a=we(1120,700,(A,T,I)=>{A.fillStyle="#fff",A.fillRect(0,0,T,I),A.strokeStyle="#cfe3f2",A.lineWidth=2;for(let P=0;P<=T;P+=35)A.globalAlpha=P%175?.5:1,A.beginPath(),A.moveTo(P,0),A.lineTo(P,I),A.moveTo(0,P),A.lineTo(T,P),A.stroke()});i.add(xn(e,n,new Xe({map:a,roughness:.7}),0,0,.052));let l=Ih().flatMap(({shape:A})=>[A,...A.holes].map(T=>T.getPoints().map(I=>new Mo(I.x*r,I.y*r,.075)))),c=new Be({color:$.magenta}),h=new qt,u=[],f=0;for(let A of l){let T=new fi(A,!0,"catmullrom",.1),I=T.getLength(),P=new fe(new Ci(T,Math.min(220,A.length*3),.016,5,!0),c);u.push({m:P,c:T,a:f,l:I,n:P.geometry.index.count}),f+=I,h.add(P)}let d=l.filter(A=>new Vn().setFromPoints(A).getSize(new Mo).x>.3).flatMap(A=>A.filter((T,I)=>I%Math.ceil(A.length/7)===0)),_=new ye,M=new Wi(new De(.075,.075,.03),St($.blue),d.length);d.forEach((A,T)=>M.setMatrixAt(T,_.makeTranslation(A.x,A.y,A.z))),h.add(M),i.add(h);let m=Le(Ce(.11,1.7,St($.navy,{roughness:.3}),0,1.25,0),Ce(.11,.34,Di(),0,.24,0,.012),Ce(.114,.14,St($.yellow),0,.7,0));m.rotation.set(.75,0,-.6);let g=Le(m);i.add(g);let x=we(1600,1e3,(A,T,I)=>{A.fillStyle=$.blue,A.fillRect(0,0,T,I),yo(A,0,I*.3,T,I*.7,"#1f86c2",30),bn(A,T/2,I/2,T*s/e)}),v=new Ae(1,n);v.translate(.5,0,0);let p=Wt(v,Re(x),-e/2,0,.058);i.add(p);let S=Le(vt(.55,n+.9,.5,St($.yellow),0,0,0,.08),vt(.57,.4,.52,St($.navy),0,n/2+.1,0,.06),vt(.57,.4,.52,St($.navy),0,-n/2-.1,0,.06));i.add(S);let E=vs(s,{depth:60,halo:"#fff3c4"});E.position.z=.07,i.add(E);let y=[];for(let A of[-1,1])for(let T of[-1,1]){let I=Ce(.09,.16,Se(),A*(e/2-.22),T*(n/2-.22),.1);I.rotation.x=Math.PI/2,y.push(I),i.add(I)}let b=[-1.6,1.6].map(A=>{let T=Le(Ue([0,0,-.1],[0,.35,.75],.035,Se()),ue(vt(.5,.16,.26,St($.yellow)),0,.34,.82,.5));return T.position.set(A,n/2,0),i.add(T),T});return{group:i,size:[7,5],api:t,update(A){o=le?t.step:ve(o,t.step,2.6,A.dt),Math.abs(o-t.step)<.002&&(o=t.step);let T=o<.02&&!le?$t(A.t*.16%1.4):1,I=Ki($t(o*1.15-.05)),P=Ki($t(o-1)),D=Ki($t(o/2)),C=null;for(let N of u){let U=$t((T*f-N.a)/N.l);N.m.visible=U>0,N.m.geometry.setDrawRange(0,Math.floor(N.n*U/30)*30),U>0&&U<1&&(C=N.c.getPointAt(U))}h.visible=I<.99,g.visible=o<.6,C&&g.position.lerp(C,.35),g.position.z=.1+o*6,p.visible=I>.001,p.scale.x=Math.max(.001,e*I),x.repeat.x=Math.max(.001,I),S.visible=o>.01&&I<.995,S.scale.setScalar(Math.max(.001,$t((1-I)*9))),S.position.set(-e/2-.6+(e+1.2)*I,0,.45+$t(o-1)*6+$t(.15-o)*12),E.visible=P>.001,E.scale.z=Math.max(.001,P),E.userData.glow(P*(.5+A.night*.4)),y.forEach((N,U)=>{let O=vo($t(o*2-2-U*.15));N.visible=O>0,N.position.z=.1+(1-O)*3,N.rotation.y=O*9}),b.forEach(N=>N.scale.setScalar(Math.max(.001,P))),i.rotation.set(-.38*(1-D)-A.my*.06,-.42+D*.22+A.mx*.1,.05*(1-D))}}}function Cf(){let i=new qt,t=new qt,e=.3;i.add(t);let n=le?1.25:0,s=(D,C)=>[(D+86.25)*1.03,(C-14.85)*1.06],r=[$.magenta,$.blue,"#f58220"],o=[lr("#ffffff"),St($.navy)];for(let D of yh){let C=[];for(let N=0;N<D.length;N+=2)C.push(new ht(...s(D[N],D[N+1])));t.add(Wt(new pn(new rn(C),{depth:e-.04,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:2}),o))}let a=yh[0],l=190,c=104,h=-89.45,u=-83.05,f=12.9,d=16.1,_=new Float32Array(l*c),M=a.length/2,m=(D,C)=>{let N=!1,U=9;for(let Y=0,Z=M-1;Y<M;Z=Y++){let at=a[Y*2],ut=a[Y*2+1],q=a[Z*2],lt=a[Z*2+1];ut>C!=lt>C&&D<(q-at)*(C-ut)/(lt-ut)+at&&(N=!N);let st=q-at,ft=lt-ut,ct=$t(((D-at)*st+(C-ut)*ft)/(st*st+ft*ft||1));U=Math.min(U,Math.hypot(D-at-st*ct,C-ut-ft*ct))}if(!N)return 0;let O=1-Math.abs(2*mo(D*1.5+60,C*1.9+20,11,4)-.95)*1.5,V=$t((-84.1-D)/1.7),k=1-.85*Math.exp(-((D+87.9)**2*14+(C-15.45)**2*5));return $t((U-.035)/.24)*(.25+.75*O)*(.12+.88*V)*k};for(let D=0;D<c;D++)for(let C=0;C<l;C++)_[D*l+C]=m(h+(u-h)*C/(l-1),f+(d-f)*D/(c-1));let g=[.2,.34,.48,.6,.71,.81],x=["#e4f1c3","#c6e07f","#a3cb3e","#7fae1f","#5b8d1c","#2f6b2b"],v=.075,p=[];g.forEach((D,C)=>{let N=ff(_,l,c,D,(O,V)=>s(h+(u-h)*O/(l-1),f+(d-f)*V/(c-1)));if(!N.length)return;let U=Wt(new pn(N,{depth:v,bevelEnabled:!1,curveSegments:1}),St(x[C],{roughness:.75}));U.userData.z=e+C*v,p.push(U),t.add(U)});let S=(D,C)=>e+g.filter(N=>m(D,C)>N).length*v+.01,[E,y]=s(-88.025,15.525),b=S(-88.025,15.525),A=[[-87.2,14.1],[-86.8,15.75],[-87.2,13.3],[-88.6,14.6],[-86.2,14.8],[-85.9,15.9],[-84.4,15.4],[-85.6,14.2],[-86.5,16.33]].map(([D,C],N)=>{let[U,O]=s(D,C),V=S(D,C),k=Math.hypot(U-E,O-y),Y=new hs(new Mo(E,y,b),new Mo((U+E)/2,(O+y)/2,Math.max(V,b)+.7+k*.5),new Mo(U,O,V)),Z=Wt(new Ci(Y,48,.032,10),zn(r[N%3])),at=Ce(.12,.1,zn(r[N%3]),U,O,V+.03),ut=Wt(new on(.07,16,12),St("#fff"));return at.rotation.x=Math.PI/2,t.add(Z,at,ut),{t:Z,dot:at,go:ut,c:Y,n:Z.geometry.index.count,o:N*.37}}),T=zn($.magenta),I=Wt(new Fr(.3,.85,40),T,0,0,.48);I.rotation.x=-Math.PI/2;let P=Le(Wt(new on(.36,40,28),T,0,0,1.05),Wt(new on(.15,24,16),St("#fff"),0,-.1,1.33),I);return t.add(P),{group:i,size:[7.2,4.8],update(D){!le&&D.vis>.35&&(n=ve(n,1.25,1.1,D.dt)),p.forEach((C,N)=>{let U=vo($t(n*2.4-N*.16));C.position.z=C.userData.z+(1-U)*(1.2+N*.5),C.visible=U>.01}),A.forEach((C,N)=>{let U=Ki($t(n*2-1-N*.08));C.t.geometry.setDrawRange(0,Math.floor(C.n*U/60)*60),C.dot.scale.setScalar(Math.max(.001,vo($t(U*3-2))));let O=(D.t*.32+C.o)%1.6;C.go.visible=!le&&U>.98&&O<1,C.go.visible&&C.c.getPoint(O,C.go.position)}),P.position.set(E,y,b-.05+(1-vo($t(n*2.2-.5)))*4+(le?0:Math.abs(Math.sin(D.t*1.8))*.06)),t.rotation.set(-.78-D.my*.1,0,D.mx*.12+(D.p-.5)*-.3)}}}function If(i,{colors:t}){let e=new qt,n=new Rl().parse(lf),s=0,r=0,o=new Cl(String(t.length),{font:n,size:3.1,depth:.1,curveSegments:12,bevelEnabled:!1});o.center();let a=t.map(l=>{let c=Wt(o,St(l,{roughness:.4}));return e.add(c),c});return i.addEventListener("pointerenter",()=>{r=1}),i.addEventListener("pointerleave",()=>{r=0}),{group:e,size:[5.8,4.4],update(l){s=le?.5:ve(s,.35+l.vis*.35+r*.6,3,l.dt),a.forEach((c,h)=>{let u=h-(a.length-1)/2;c.position.set(u*.088*s,u*-.064*s,u*.24*s)}),e.rotation.set(.16-l.my*.15,-.5+l.mx*.25,0)}}}function Pf(i,{onSize:t}){let e=new qt,n=1.25,s=36,r=20,o=new ye,a=9,l=6,c=3,h=1.8,u=3,f=1.8,d=0,_=0,M=!1,m=!1,g=null,x=new ds().load(Ah+"story-printer.webp",()=>{g=!0,_=0});x.colorSpace=qe,x.anisotropy=8;let v=new Ae(1,1,s,r),p=v.attributes.position.array.slice(),S=Wt(v,Re(x));S.frustumCulled=!1,e.add(S);let E=new Wi(new wn(.055,.022,8,18),Se(),60);E.castShadow=!0,E.frustumCulled=!1,e.add(E);let y=[[1,1],[1,-1],[-1,1],[-1,-1]].map(([N,U])=>{let O=Wt(new on(.17,24,16),St($.magenta,{roughness:.25}));return e.add(O),{m:O,x:N,y:U}}),b=[...Array(6)].map(()=>{let N=Wt(new De(1,1,.03),St($.navy));return e.add(N),N}),A=()=>[Math.min(a*.84,a-1.3)/n,l/n*.74];function T(N,U){let[O,V]=A();u=$t(N,.8,O),f=$t(U,.6,V)}let I=N=>{let U=i.getBoundingClientRect();return[Math.abs(N.clientX-U.left-U.width/2)/100,Math.abs(N.clientY-U.top-U.height/2)/100]},P=([N,U])=>Math.hypot(N-c*n/2,U-h*n/2)<.6;i.addEventListener("pointerdown",N=>{P(I(N))&&(m=M=!0,i.setPointerCapture(N.pointerId),i.classList.add("is-grabbing"),N.preventDefault())}),i.addEventListener("touchstart",N=>{m&&N.preventDefault()},{passive:!1}),i.addEventListener("pointermove",N=>{let U=I(N);m?T(U[0]*2/n,U[1]*2/n):i.classList.toggle("is-handle",P(U))});let D=()=>{m=!1,i.classList.remove("is-grabbing")};return i.addEventListener("pointerup",D),i.addEventListener("pointercancel",D),{group:e,size:null,api:{nudge(N,U){M=!0,T(u+N,f+U)}},layout(N,U){a=N,l=U,M&&T(u,f)},update(N){if(!M){let[st,ft]=A(),ct=le?1:Ki($t(N.vis*1.4-.2));u=st*(.4+.52*ct),f=Math.min(ft*(.5+.4*ct),u*.62)}let U=c;c=le?u:ve(c,u,12,N.dt),h=le?f:ve(h,f,12,N.dt),d=ve(d,$t(Math.abs(c-U)*14),3,N.dt);let O=c*n,V=h*n,k=v.attributes.position;for(let st=0;st<k.count;st++){let ft=p[st*3],ct=p[st*3+1],Ut=(1-4*ft*ft)*(1-4*ct*ct);k.setXYZ(st,ft*O,ct*V,.12+Ut*(.1+(le?0:Math.sin(ft*9+N.t*2.2)*.03+Math.sin(ct*8-N.t*3+ft*6)*(.02+d*.16))))}k.needsUpdate=!0,v.computeVertexNormals(),g&&Math.abs(O/V-_)>.002&&(_=O/V,Ch(x,_));let Y=0,Z=Math.max(2,Math.round(O/.8)),at=Math.max(1,Math.round(V/.8)),ut=(st,ft)=>{Y<60&&E.setMatrixAt(Y++,o.makeTranslation(st,ft,.16))};for(let st of[-1,1]){for(let ft=0;ft<=Z;ft++)ut((ft/Z-.5)*(O-.26),st*(V/2-.13));for(let ft=1;ft<at;ft++)ut(st*(O/2-.13),(ft/at-.5)*(V-.26))}E.count=Y,E.instanceMatrix.needsUpdate=!0,y.forEach(st=>{st.m.position.set(st.x*O/2,st.y*V/2,.2),st.m.scale.setScalar(m?1.25:1)});let q=.34,lt=.035;[[0,V/2+q,O,lt],[-O/2,V/2+q,lt,.26],[O/2,V/2+q,lt,.26],[-O/2-q,0,lt,V],[-O/2-q,V/2,.26,lt],[-O/2-q,-V/2,.26,lt]].forEach(([st,ft,ct,Ut],de)=>{b[de].position.set(st,ft,.05),b[de].scale.set(ct,Ut,1)}),t(c,h,O,V,q)}}}function Lf(i,{items:t,onChange:e}){let n=new qt,s=t.length,r=22,o=12,a=0,l=0,c=0,h=-1,u=14,f=6,d=!1,_={step(x){l=$t(Math.round(l)+x,0,s-1)}},M=new Ae(1,1,r,o).attributes.position.array,m=Ue([-30,0,0],[30,0,0],.03,Se());n.add(m);let g=t.map(()=>{let x=new qt,v=new Ae(1,1,r,o),p=Wt(v,Re(null));p.frustumCulled=!1;let S=[-1,1].map(()=>vt(.16,.34,.16,St($.yellow),0,.02,.02,.03));return x.add(p,...S),n.add(x),{h:x,geo:v,c:p,clips:S,loaded:!1}});return So(i,{onMove(x){d=!0,a=$t(a-x/(f*112),-.4,s-.6),l=a},onEnd(x){d=!1,l=$t(Math.round(a-x*1.1),0,s-1)},onTap(x){if(!i.contains(x.target))return;let v=i.getBoundingClientRect(),p=Math.round((x.clientX-v.left-v.width/2)/100/(f*1.1));p&&_.step(p)}}),{group:n,size:null,api:_,layout(x,v){u=x,f=Math.min(x*.84,(v-1.5)*1.98,9.4)},update(x){let v=a;d||(a=le?l:ve(a,l,5,x.dt)),c=ve(c,$t((a-v)/Math.max(x.dt,.004),-5,5),7,x.dt);let p=$t(Math.round(a),0,s-1);p!==h&&(h=p,e(p));let S=f/1.975,E=S/2+.12,y=le?0:x.t;m.position.y=E,g.forEach((b,A)=>{let T=A-a,I=Math.abs(T);if(b.h.visible=I<u/f/2+1.1,!b.h.visible)return;b.loaded||(b.loaded=!0,b.c.material.map=_o(t[A].img,1.975),b.c.material.needsUpdate=!0);let P=$t(1-I)*.5,D=b.geo.attributes.position;b.h.position.set(T*f*1.1,E,0),b.clips.forEach((C,N)=>{C.position.x=(N?.4:-.4)*f});for(let C=0;C<D.count;C++){let N=M[C*3],U=M[C*3+1],O=.5-U,V=O*O;D.setXYZ(C,N*f+c*V*.22,-O*S,V*(P+Math.abs(c)*.28)+O*(Math.sin(N*7+y*1.3+A)*.07+Math.sin(N*12+y*3+A+c)*.05*Math.min(2,Math.abs(c)))+Math.abs(Math.sin((N+.1)*Math.PI*2.5))*.03)}D.needsUpdate=!0,b.geo.computeVertexNormals()})}}}function Nf(i,{images:t}){let e=new qt,n=t.length,s=0,r=0,o=t.map(a=>{let l=Le(vt(4.3,2.35,.1,St("#fff"),0,0,0,.03),xn(4.1,2.15,Re(_o(a,1.9069767441860463)),0,0,.056),Wt(new De(4.5,2.55,.05),cr("#eaf7ff",.05),0,0,.16));for(let c of[-1,1])for(let h of[-1,1]){let u=Ce(.085,.34,Se(),c*2.1,h*1.12,.08);u.rotation.x=Math.PI/2,l.add(u)}return e.add(l),l});return i.addEventListener("click",()=>{s=(s+1)%n}),{group:e,size:[6.9,5.4],update(a){r=le?1:ve(r,$t(a.vis*1.6),3,a.dt);let l=le?1e3:5;o.forEach((c,h)=>{let u=((h-s)%n+n)%n;c.position.set(ve(c.position.x,[.1,.95,-.95,.55,-.4][u]*r,l,a.dt),ve(c.position.y,(-1.15+u*.62)*r,l,a.dt),ve(c.position.z,1.5-u*.55,l,a.dt)),c.rotation.z=ve(c.rotation.z,[0,.05,-.06,.035,-.03][u]*r,l,a.dt)}),e.rotation.set(-a.my*.08+.06,a.mx*.14-.26,0)}}}function Df(i,{onTurn:t}){let e=new qt,n=new qt,s=2.75,r=3.82,o=s/r,a=24;e.add(n);let l=[["cat-1","cat-2"],["m-granformato","m-letras"],["m-viniles","m-muebleria"],["m-acrilicos","m-promo"],["m-canvas","cat-3"]],c=l.length,h=0,u=!1,f=-s/2,d={go(g){u=!0,h=$t(g,0,c),t?.(h,c)},step(g){d.go(h+g)}},_=l.map(([g,x],v)=>{let p=new Ae(1,r,a,1),S=v===0||v===c-1,E=p.attributes.uv,y=p.clone();for(let T=0;T<E.count;T++)y.attributes.uv.setX(T,1-E.getX(T));y.setAttribute("position",p.attributes.position);let b=Wt(p,Re(_o(g+".webp",o),{side:On,roughness:.5})),A=Wt(y,Re(_o(x+".webp",o),{side:ke,roughness:.5}));return b.frustumCulled=A.frustumCulled=!1,n.add(b,A),{geo:p,back:y,a:0,hard:S}}),M=vt(s-.08,r-.1,.1,St("#f4f7fa"),s/2,0,-.1,.01),m=vt(s-.08,r-.1,.1,St("#f4f7fa"),-s/2,0,-.1,.01);return n.add(M,m),So(i,{onMove(){},onEnd(g){Math.abs(g)>.05&&d.step(g<0?1:-1)},onTap(g){if(!i.contains(g.target))return;let x=i.getBoundingClientRect();d.step(g.clientX>x.left+x.width/2?1:-1)}}),{group:e,size:[6.7,4.9],api:d,update(g){!u&&g.vis>.75&&d.go(1),_.forEach((x,v)=>{let p=v<h?1:0;x.a=le?p:ve(x.a,p,3.2+v*.15,g.dt),Math.abs(x.a-p)<8e-4&&(x.a=p);let S=x.a*Math.PI,E=Math.sin(S)*(x.hard?.35:1.15)*(p?1:-1),y=x.geo.attributes.position,b=s/a,A=0,T=Sl.lerp((c-v)*.022,v*.022,x.a);for(let I=0;I<=a;I++){y.setXYZ(I,A,r/2,T),y.setXYZ(I+a+1,A,-r/2,T);let P=I/a,D=S-E*(P-.35)+.16*Math.cos(S)*(1-P)*(1-P);A+=Math.cos(D)*b,T+=Math.sin(D)*b}y.needsUpdate=!0,x.geo.computeVertexNormals(),x.back.setAttribute("normal",x.geo.attributes.normal)}),M.visible=h<c,m.visible=h>0&&_[0].a>.9,f=ve(f,h===0?-s/2:h===c?s/2:0,le?1e3:3,g.dt),n.position.x=f,e.rotation.set(-.42-g.my*.08,g.mx*.1+.1,.04)}}}function Uf(){let i=vs(5.4,{depth:70,halo:"#8fd3ff"}),t=Le(i),e=0;for(let n of[-1.5,1.5])t.add(Ue([n,-.2,-1.2],[n,-.2,-.02],.05,Se()));return{group:t,size:[6.4,4],update(n){!e&&n.vis>.45&&(e=n.t),e&&n.vis<.05&&(e=0);let s=e?n.t-e:0;i.userData.glow(le?1:e?s<.9?[0,.7,.1,0,.9,.2,1][Math.floor(s*7.7)]??1:1:0),t.rotation.set(-n.my*.1,-.22+n.mx*.22,0)}}}function Ff(){let i=new qt,t=Je(1.5,2),e=ue(vt(3.5,2.35,.06,St("#fff"),0,0,0,.02),-.1,-.1,0,0,0,-.06);e.add(xn(3.4,2.25,Re(t),0,0,.032));let n=we(512,512,(o,a,l)=>{o.fillStyle="#fff",o.fillRect(0,0,a,l),o.globalCompositeOperation="multiply",[["#00a0dc",.26,15],[$.magenta,1.31,13],[$.yellow,0,17],["#30343c",.785,7]].forEach(([c,h,u])=>{o.save(),o.translate(a/2,l/2),o.rotate(h),o.fillStyle=c;for(let f=-10;f<11;f++)for(let d=-10;d<11;d++)o.beginPath(),o.arc(f*44,d*44,u*(1+.35*Math.sin(f*.5+d*.3)),0,7),o.fill();o.restore()})});n.wrapS=n.wrapT=Nn;let s=new fe(new Zs(.86,48),new mn({map:n,roughness:.1,clearcoat:1})),r=Le(s,Wt(new wn(.9,.085,16,64),Se()),Ue([.66,-.66,0],[.95,-.95,0],.07,Se(),16),Ue([.92,-.92,0],[1.75,-1.75,0],.125,zn($.navy),20));return s.rotation.z=.1,i.add(e,r),{group:i,size:[4.6,3.5],update(o){let a=le?.3:Math.sin(o.t*.6)*.75+o.mx*.3,l=le?.2:Math.cos(o.t*.43)*.35;r.position.set(a,l,.75),n.offset.set(a*.8,l*.8),i.rotation.set(-.3-o.my*.1,-.25+o.mx*.15,0)}}}function Of(){let i=new qt,t=we(512,512,(r,o)=>{r.fillStyle="#fff",r.fillRect(0,0,o,o),r.translate(o/2,o/2),r.fillStyle=$.blue,r.beginPath(),r.moveTo(0,0),r.arc(0,0,205,-Math.PI/2,-Math.PI/2+1.35),r.fill();for(let a=0;a<60;a++)r.save(),r.rotate(a*Math.PI/30),r.fillStyle=$.navy,r.fillRect(a%5?-2:-5,-238,a%5?4:10,a%5?16:36),r.restore()}),e=Wt(new Ks([[0,-.2],[1.2,-.2],[1.36,-.1],[1.4,.05],[1.36,.18],[1.24,.24],[1.2,.2],[1.2,.15],[0,.15]].map(r=>new ht(...r)),72),zn($.magenta));e.rotation.x=Math.PI/2;let n=Le(vt(.07,1.05,.04,St($.navy),0,.42,.24,.015),ue(Ce(.13,.08,Se()),0,0,.25,Math.PI/2)),s=new fe(new Zs(1.2,64),Re(t,{side:On}));return s.position.z=.155,s.receiveShadow=!0,i.add(e,s,n,vt(.34,.34,.3,Se(),0,1.5,0,.05),vt(.56,.24,.42,zn($.navy),0,1.74,0,.08),ue(vt(.24,.3,.26,zn($.navy),0,0,0,.06),1.05,1.1,0,0,0,-.76)),{group:i,size:[4.6,3.8],update(r){n.rotation.z=le?-.9:-r.t*1.05,i.position.y=-.25,i.rotation.set(-.18-r.my*.12,-.38+r.mx*.2+(le?0:Math.sin(r.t*.5)*.08),.08)}}}function Bf(){let i=new qt,t=["#de087c","#e3262e","#f58220","#ffe100","#96be2a","#12703a","#17a2a2","#35a2db","#0d4c9e","#5b2d8e"],e=new qt,n=0,s=t.map((o,a)=>{let l=we(150,440,(u,f,d)=>{u.fillStyle="#fff",u.fillRect(0,0,f,d);for(let _=0;_<5;_++)u.fillStyle=new Gt(o).lerp(new Gt("#ffffff"),_*.16).getStyle(),u.fillRect(8,8+_*74,f-16,66);u.fillStyle="#c3d0db",u.fillRect(14,390,80,9),u.fillRect(14,408,52,9)}),c=vt(.86,2.6,.035,St("#fff"),0,1.05,0,.015);c.add(xn(.84,2.56,Re(l),0,0,.0185));let h=Le(c);return h.position.z=a*.042,e.add(h),h}),r=Ce(.09,.55,Se(),0,0,.2);return r.rotation.x=Math.PI/2,e.add(r),e.position.set(0,-1.35,0),i.add(e),{group:i,size:[4.8,3.6],update(o){n=le?1:ve(n,$t(o.vis*1.8-.2),3,o.dt),s.forEach((a,l)=>{a.rotation.z=-(l-(t.length-1)/2)*(.225+(le?0:Math.sin(o.t*.8)*.012))*n}),i.rotation.set(-.25-o.my*.1,-.2+o.mx*.2,0)}}}function zf(i){let t=innerWidth<720,e=new mn({vertexColors:!0,roughness:.12,clearcoat:1,clearcoatRoughness:.04}),n=new Hl(t?30:46,e,!1,!0,t?16e3:4e4),s=Le(n);n.castShadow=!0,n.receiveShadow=!1,n.frustumCulled=!1,n.isolation=60,n.scale.setScalar(2.5);let r=["#00a0dc","#de087c","#ffe100","#96be2a","#062f5e","#de087c","#00a0dc","#ffe100"].map(c=>new Gt(c)),o=.5,a=.5,l=0;return{group:s,size:[5,4.6],update(c){let h=s.parent.scale.x||1,u=Math.abs(c.wx)<3.2*h&&Math.abs(c.wy)<2.8*h;if(o=ve(o,u?$t(.5+c.wx/h/5,.2,.8):.5,4,c.dt),a=ve(a,u?$t(.5+c.wy/h/5,.2,.8):.5,4,c.dt),t&&l++%2)return;let f=le?2:c.t*.55;n.reset(),r.forEach((d,_)=>{let M=f*(.6+_*.09)+_*2.1,m=.13+.13*(.5+.5*Math.sin(f*.8+_*1.7)),g=_===0?1:0;n.addBall(g?o:.5+Math.cos(M)*m*1.35+(o-.5)*.35,g?a:.5+Math.sin(M*1.13)*m*1.25+(a-.5)*.35,.5+Math.sin(M*.7+_)*.09,.3+_%3*.13,12,d)}),n.update(),s.rotation.y=c.mx*.2}}}var Hf=i=>bf(i,{dragger:So,still:le});function kf(i,{phone:t,email:e}){let n=new qt,s=4.6,r=2.7,o=we(1380,810,(u,f,d)=>{u.fillStyle="#fff",u.fillRect(0,0,f,d),vf(u,f,d,d*.8,[$.yellow,$.magenta,$.green,$.navy],34,34,.4),bn(u,300,190,430,$.navy),u.fillStyle=$.navy,u.font='900 72px "JP Wide"',u.fillText(t,88,452),u.font='700 47px "JP Display"',u.fillText(e,90,530)}),a=we(1380,810,(u,f,d)=>{u.fillStyle=$.navy,u.fillRect(0,0,f,d),yo(u,0,d*.4,f,d*.6,$.blue,40),bn(u,f/2,d/2-20,760)}),l=u=>Le(vt(s,r,.07,St("#fff"),0,0,0,.01),xn(s-.02,r-.02,Re(u),0,0,.037)),c=[a,a,o].map(u=>{let f=l(u);return n.add(f),f}),h=0;return{group:n,size:[6.2,5],update(u){h=le?1:ve(h,$t(u.vis*1.5),2.5,u.dt),[[-.55,1,-.7,.2],[.5,.35,-.25,-.07],[0,-.55,.5,.09]].forEach(([f,d,_,M],m)=>{c[m].position.set(f*h,d*h,_),c[m].rotation.z=M*h}),n.rotation.set(-.2-u.my*.16,-.28+u.mx*.28,0)}}}function Gf(i,{id:t}){let e=Lh(t),n=Le(Tf(),e),s=Le(n);n.position.y=-1.5;let r=-.4,o=-.4;return So(i,{onMove(a){o+=a*.009},onEnd(a){o+=a*.6}}),{group:s,size:[5,4.5],update(a){r=ve(r,o,9,a.dt),n.rotation.y=r+(le?0:Math.sin(a.t*.5)*.14),s.rotation.x=.17,e.userData.tick?.(a.t,a.night)}}}function Vf({services:i,svcUrl:t,esc:e,$:n}){let s=new URLSearchParams(location.search).get("id"),r=Math.max(0,i.findIndex(u=>u.id===s)),o=i[r],a=i.length,l=i[(r+a-1)%a],c=i[(r+1)%a],h=[1,2,3].map(u=>i[(r+u)%a]);document.title=`${o.title} en Honduras | Just Print`,document.body.dataset.service=o.id,n("#contenido").innerHTML=`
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
    <div><p class="kicker">Sobre este servicio</p><h2>${e(o.title)}</h2>${o.text.map(u=>`<p>${e(u)}</p>`).join("")}
      <h3>Incluye</h3><ul>${o.list.map(u=>`<li>${e(u)}</li>`).join("")}</ul><a class="btn" href="index.html#contacto">Pedir cotizaci\xF3n</a></div>
  </div></section>
  <section class="oth" style="--c:#cfeafa"><div class="wrap up"><h2>Otros servicios</h2>
    <div class="oth__g">${h.map(u=>`<a href="${t(u.id)}"><img src="../assets/img/c-${u.img}.webp" alt="" width="800" height="407" loading="lazy"><strong>${e(u.title)}</strong><span>${e(u.sub)}</span></a>`).join("")}</div>
    <div class="pager"><a href="${t(l.id)}"><small>Anterior</small>${e(l.title)}</a><a href="${t(c.id)}"><small>Siguiente</small>${e(c.title)}</a></div></div></section>
  <section class="ask" style="--c:#ffe100"><div class="wrap up"><h2>\xBFListo para empezar tu proyecto?</h2><p>Cu\xE9ntanos qu\xE9 necesitas y te enviamos una cotizaci\xF3n.</p><a class="btn" href="index.html#contacto">Pedir cotizaci\xF3n</a></div></section>`}var re=(i,t=document)=>t.querySelector(i),ri=(i,t=document)=>[...t.querySelectorAll(i)],ln=i=>String(i).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Zn=SERVICES,_n=CONFIG,xi=document.documentElement,Vl=le,Jf=document.body.dataset.page==="home",ur=i=>`servicio.html?id=${i}`,kl=i=>{let t=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4;return .2126*t(i[0])+.7152*t(i[1])+.0722*t(i[2])},Wf=i=>[1,3,5].map(t=>parseInt(i.slice(t,t+2),16)/255),Nh=(i,t)=>(Math.max(i,t)+.05)/(Math.min(i,t)+.05);function H_(i){let t=kl(Wf($.navy)),e=Wf(i),n=Nh(1,kl(e))>=Nh(kl(e),t);for(let s=0;s<30&&Nh(n?1:t,kl(e))<4.6;s++)e=e.map(r=>n?r*.97:r+(1-r)*.05);return{bg:"#"+e.map(s=>Math.round(s*255).toString(16).padStart(2,"0")).join(""),ink:n?"#ffffff":$.navy}}function Fh(i,t){let e=H_(t);i.style.setProperty("--c",e.bg),i.style.setProperty("--day-ink",e.ink),i.style.setProperty("--day-inv",e.ink==="#ffffff"?$.navy:"#ffffff");let n=i.nextElementSibling||i.parentElement.tagName==="MAIN"&&re("footer.foot");n&&n.matches?.("section,footer")&&n.style.setProperty("--prev",e.bg)}Jf||Vf({services:Zn,svcUrl:ur,esc:ln,$:re});ri("section,footer.foot").forEach(i=>{let t=i.style.getPropertyValue("--c");t&&Fh(i,t.trim())});var dr=Vl?null:new of({lerp:.12,anchors:!0,prevent:i=>!!i.closest?.("dialog")}),k_=(i,t={})=>dr?dr.scrollTo(i,t):i.scrollIntoView({block:"center"}),In=.01,Oh=32,Wl=[],oi={},An={x:0,y:0,tx:0,ty:0},Kf=new Gt("#fffaf2"),G_=new Gt("#c4dcff"),Rn,ji,gi,Cn,hr,Ms=xi.dataset.theme==="dark"?1:0,ai=0,Ye=0,bo=1.75;function V_(){try{Rn=new wl({canvas:re("#gl"),alpha:!0,antialias:!0,powerPreference:"high-performance"})}catch{return xi.classList.add("no-gl"),!1}mf(innerWidth<720?10:18),yf(Math.min(8,Rn.capabilities.getMaxAnisotropy())),Rn.setClearColor(0,0),Rn.toneMapping=qn,Rn.shadowMap.enabled=!0,Rn.shadowMap.type=Rc,ji=new ls,gi=new vn(Oh,1,1,120);let i=new rr(Rn);return ji.environment=i.fromScene(pf(),.03).texture,i.dispose(),Cn=new Jr(Kf,2.2),Cn.position.set(-5,8,13),Cn.castShadow=!0,Cn.shadow.bias=-.0011,Cn.shadow.normalBias=.035,hr=new fe(new Ae(90,60),new qr({color:"#03152b",opacity:.3,depthWrite:!1})),hr.position.z=-1.5,hr.receiveShadow=!0,hr.renderOrder=-10,ji.add(Cn,Cn.target,hr),!0}function qf(){let i=xi.clientWidth,t=innerHeight;if(i===ai&&Ye&&Math.abs(t-Ye)<130&&matchMedia("(pointer: coarse)").matches)return;ai=i,Ye=t,Rn.setPixelRatio(Math.min(devicePixelRatio,bo)),Rn.setSize(ai,Ye),gi.aspect=ai/Ye,gi.position.z=Ye*In/2/Math.tan(Oh*Math.PI/360),gi.far=gi.position.z+40,gi.updateProjectionMatrix();let e=ai*In/2+2,n=Ye*In/2+3,s=Cn.shadow.camera;Object.assign(s,{left:-e,right:e,top:n,bottom:-n,near:1,far:34}),s.updateProjectionMatrix();let r=(ai<720?1280:2048)/2/Math.max(e,n);Cn.shadow.mapSize.set(Math.round(e*2*r),Math.round(n*2*r)),Cn.shadow.radius=33*.15*r,Cn.shadow.map?.dispose(),Cn.shadow.map=null}function nn(i,t,e={}){let n={el:i,def:null,w:0,h:0,group:new qt};return n.build=()=>{n.def||(n.def=t(i,e),n.group.add(n.def.group),n.group.visible=!1,ji.add(n.group))},Wl.push(n),n}var Ui=null,Eo=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});Eo.canvas.width=Eo.canvas.height=1;var W_=i=>(Eo.fillStyle=i,Eo.fillRect(0,0,1,1),[...Eo.getImageData(0,0,1,1).data].slice(0,3).map(t=>t/255));function q_(i,t,e){let n=i.getBoundingClientRect();if(Ui?.end(),!Rn||Vl||!Ye||n.bottom<0||n.top>Ye){Fh(i,e);return}let s=getComputedStyle(i).backgroundColor;Fh(i,e);let r=getComputedStyle(i).backgroundColor;if(s===r)return;i.style.backgroundColor=s;let o=new fe(new Ae(1,1),new Wn({depthWrite:!1,depthTest:!1,uniforms:{uP:{value:new Pe},uT:{value:0},uC:{value:new B(...W_(r))},uS:{value:new ht},uO:{value:new ht},uR:{value:1},uZ:{value:Math.random()*50}},vertexShader:"uniform vec2 uS; uniform vec4 uP; varying vec2 p; void main(){ p = position.xy * uS; gl_Position = vec4( uP.xy + position.xy * uP.zw, 0., 1. ); }",fragmentShader:`uniform float uT, uR, uZ; uniform vec3 uC; uniform vec2 uO; varying vec2 p;
      float h( vec2 v ){ return fract( sin( dot( v, vec2( 127.1, 311.7 ) ) ) * 43758.5453 ); }
      float n( vec2 v ){ vec2 i = floor( v ), f = fract( v ); f = f * f * ( 3. - 2. * f ); return mix( mix( h( i ), h( i + vec2( 1, 0 ) ), f.x ), mix( h( i + vec2( 0, 1 ) ), h( i + 1. ), f.x ), f.y ); }
      void main(){ vec2 d = p - uO; float r = length( d ), e = uT * uR * 1.25; float w = ( n( d * .75 + uZ ) - .5 ) * 2.6 + ( n( d * 2.1 + uZ ) - .5 ) * 1.1; float k = e + w * min( 1., e * .5 ) - r;
        vec2 c = fract( d * 5.5 ) - .5; float drop = smoothstep( .0, .06, clamp( k + 1.5, 0., 1.5 ) * .5 - length( c ) );
        float a = max( smoothstep( 0., .02, k ), drop ); if ( a < .5 ) discard; gl_FragColor = vec4( uC, 1. ); }`}));o.renderOrder=-20,o.frustumCulled=!1,ji.add(o),Ui={m:o,el:i,stage:t,t:0,end(){i.style.backgroundColor="",ji.remove(o),o.geometry.dispose(),o.material.dispose(),Ui=null}}}function X_(i){if(!Ui)return;let{m:t,el:e,stage:n}=Ui,s=t.material.uniforms,r=e.getBoundingClientRect(),o=n.getBoundingClientRect(),a=r.left+r.width/2,l=r.top+r.height/2;if(Ui.t+=i/.75,Ui.t>=1){Ui.end();return}s.uP.value.set(a/ai*2-1,1-l/Ye*2,r.width/ai*2,r.height/Ye*2),s.uS.value.set(r.width*In,r.height*In),s.uO.value.set(0,-(o.top+o.height*.55-l)*In),s.uR.value=Math.hypot(ai/2,Ye)*In,s.uT.value=1-Math.pow(1-Ui.t,2.2)}var Xf=0,Dh=0,Yf=0;function Y_(i){let t=i/1e3,e=Math.min(.05,Math.max(.001,t-Xf));Xf=t,dr?.raf(i),Ms=ve(Ms,xi.dataset.theme==="dark"?1:0,5,e),An.x=ve(An.x,An.tx,4,e),An.y=ve(An.y,An.ty,4,e),Cn.intensity=1.9-.75*Ms,ji.environmentIntensity=.58-.33*Ms,Cn.color.copy(Kf).lerp(G_,Ms),hr.material.opacity=.3+.25*Ms,gi.position.x=An.x*.5,gi.position.y=An.y*.3,gi.lookAt(0,0,0);let n=An.tx*ai*In/2,s=An.ty*Ye*In/2;X_(e);for(let r of Wl){let o=r.el.getBoundingClientRect();if(!(o.width>0&&o.bottom>-Ye*.35&&o.top<Ye*1.35)){r.def&&(r.group.visible=!1);continue}r.build(),r.group.visible=!0;let l=o.width*In,c=o.height*In,h=o.top+o.height/2;(Math.abs(l-r.w)>.02||Math.abs(c-r.h)>.02)&&(r.w=l,r.h=c,r.def.layout?.(l,c)),r.def.size&&r.group.scale.setScalar(Math.min(l/r.def.size[0],c/r.def.size[1])),r.group.position.set((o.left+o.width/2-ai/2)*In,-(h-Ye/2)*In,0),r.def.update({t,dt:e,night:Ms,wx:n-r.group.position.x,wy:s-r.group.position.y,mx:An.x,my:An.y,vis:$t(1-Math.abs(h-Ye/2)/(Ye*.5+o.height*.3)),p:$t((Ye-o.top)/(Ye+o.height))})}Rn.render(ji,gi),t>6&&e<.05&&(Dh+=e,++Yf===90&&(Dh/90>.024&&bo>1&&(bo=Math.max(1,bo-.35),Rn.setPixelRatio(Math.min(devicePixelRatio,bo))),Dh=Yf=0))}function Z_(){ri("[data-year]").forEach(o=>{o.textContent=new Date().getFullYear()}),re("[data-foot-services]").innerHTML=Zn.map(o=>`<a href="${ur(o.id)}">${ln(o.title)}</a>`).join("");let i={facebook:"Facebook",instagram:"Instagram"};re("[data-social]").innerHTML=Object.entries(SOCIAL).filter(([,o])=>o).map(([o,a])=>`<a class="link" href="${ln(a)}" target="_blank" rel="noopener">${i[o]||ln(o)}</a>`).join("");let t=re("#burger"),e=re("#navLinks"),n=o=>{e.classList.toggle("is-open",o),t.setAttribute("aria-expanded",o),t.setAttribute("aria-label",o?"Cerrar men\xFA":"Abrir men\xFA")};t.addEventListener("click",()=>n(!e.classList.contains("is-open"))),e.addEventListener("click",()=>n(!1)),addEventListener("keydown",o=>{o.key==="Escape"&&e.classList.contains("is-open")&&(n(!1),t.focus())});let s=re("#lamp"),r=()=>s.setAttribute("aria-label",xi.dataset.theme==="dark"?"Cambiar a modo claro":"Cambiar a modo oscuro");s.addEventListener("click",()=>{xi.dataset.theme=xi.dataset.theme==="dark"?"light":"dark",r();try{localStorage.setItem("jp3d-theme",xi.dataset.theme)}catch{}}),r()}var Zf,$f=i=>{let t=re("#toast");t.textContent=i,t.classList.add("is-on"),clearTimeout(Zf),Zf=setTimeout(()=>t.classList.remove("is-on"),2200)},Gl=(i,t)=>ri(`[data-${i}]`).forEach(e=>e.addEventListener("click",()=>t(+e.dataset[i]))),$_={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1],Enter:[0,0]},Uh=(i,t)=>i.addEventListener("keydown",e=>{let n=$_[e.key];n&&e.target===i&&t(n[0],n[1],e.key)!==!1&&e.preventDefault()}),an=i=>oi[i]?.def?.api;function J_(){let i=p=>re(`[data-scene="${p}"]`),t=innerWidth<720,e=p=>Zn.findIndex(S=>S.id===p);re("#reprint").addEventListener("click",()=>oi.hero?.def?.api.reprint());let n=re("#say"),s=n.textContent.trim();n.innerHTML=`<span class="sr">${ln(s)}</span>`+s.split(/\s+/).map(p=>`<i aria-hidden="true">${ln(p)}</i>`).join(" ");let r=ri("i",n),o=()=>{let p=n.getBoundingClientRect(),S=Vl?1e3:$t((innerHeight*.86-p.top)/(p.height+innerHeight*.2))*r.length*1.1;r.forEach((E,y)=>E.classList.toggle("on",y<S))};addEventListener("scroll",o,{passive:!0}),o(),oi.hero=nn(i("hero"),Ef,{lines:t?["Expertos","en lo que","hacemos."]:["Expertos en","lo que hacemos."],zoom:p=>{let S=innerHeight*In/2/Math.tan(Oh*Math.PI/360);return S/(S-p)},onLayout(p){let S=re("#inicio").style;S.setProperty("--x",p.left*100+"px"),S.setProperty("--y",p.top*100+"px"),S.setProperty("--w",p.width*100+"px")}}),nn(i("ribbon"),wf,{words:["Gran formato","Lonas","Viniles","Canvas","Offset","Letras encajueladas","Estructuras met\xE1licas","Muebler\xEDa","Acr\xEDlicos","Centro de copiado","Display publicitario","Promocionales"]});let a=re("#servicios"),l=re("#svcList");l.innerHTML=Zn.map(p=>`<li><a href="${ur(p.id)}" data-id="${p.id}"><strong>${ln(p.title)}</strong><span>${ln(p.sub)}</span></a></li>`).join("");let c=p=>{let S=Zn[p];q_(a,i("ring"),S.color),re("#svcName").textContent=S.title,re("#svcSub").textContent=S.sub,ri("a",l).forEach((E,y)=>y===p?E.setAttribute("aria-current","true"):E.removeAttribute("aria-current"))};c(0),oi.ring=nn(i("ring"),Af,{services:Zn,onChange:c,onOpen:p=>u(p)}),Gl("ring",p=>an("ring")?.step(p)),Uh(i("ring"),(p,S,E)=>{if(E==="Enter")u(an("ring")?.index??0);else if(p)an("ring")?.step(p);else return!1}),re("#svcOpen").addEventListener("click",()=>u(Math.max(0,an("ring")?.index??0))),l.addEventListener("click",p=>{let S=p.target.closest("a");!S||p.ctrlKey||p.metaKey||p.shiftKey||(p.preventDefault(),u(e(S.dataset.id)))}),l.addEventListener("focusin",p=>{let S=p.target.closest("a");S&&an("ring")?.go(e(S.dataset.id))});let h=re("#sheet");function u(p){let S=Zn[p],E=i("ring"),y=E.getBoundingClientRect();an("ring")?.go(p),h.style.setProperty("--tag",S.color),re("#sheetBody").innerHTML=`<p class="kicker">${ln(S.tag)}</p><h2 id="sheetTitle">${ln(S.title)}</h2>${S.text.map(b=>`<p>${ln(b)}</p>`).join("")}
      <ul>${S.list.map(b=>`<li>${ln(b)}</li>`).join("")}</ul>
      <div class="row"><a class="btn" href="#contacto" data-close>Pedir cotizaci\xF3n</a><a class="btn btn--line" href="${ur(S.id)}">Ver p\xE1gina completa</a></div>
      <img src="../assets/img/m-${S.img}.webp" alt="${ln(S.title)}" width="800" height="1245" loading="lazy">`,k_(E,{offset:innerWidth<820?0:-(innerHeight-64-y.height)/2,duration:.7}),an("ring")&&(an("ring").detail=1),h.showModal(),re("#sheetBody").scrollTop=0}h.addEventListener("close",()=>{an("ring")&&(an("ring").detail=0)}),h.addEventListener("click",p=>{let S=h.getBoundingClientRect();(p.target.closest("[data-close]")||p.target===h&&(p.clientX<S.left||p.clientY<S.top))&&h.close()});let f=ri("#steps li"),d=0;oi.process=nn(i("process"),Rf);let _=p=>{d=(p+3)%3,an("process")&&(an("process").step=d),f.forEach((S,E)=>{S.classList.toggle("is-on",E===d),re("button",S).setAttribute("aria-expanded",E===d)})};f.forEach((p,S)=>re("button",p).addEventListener("click",()=>_(S))),Gl("step",p=>_(d+p)),nn(i("honduras"),Cf),nn(i("twelve"),If,{colors:Zn.map(p=>p.color)}),re("[data-count]").textContent=Zn.length;let M=re("#sizeW"),m=re("#sizeH"),g="";oi.measure=nn(i("measure"),Pf,{onSize(p,S,E,y,b){let A=[p.toFixed(2),S.toFixed(2),E.toFixed(2)].join();A!==g&&(g=A,M.textContent=p.toFixed(2)+" m",m.textContent=S.toFixed(2)+" m",M.style.transform=`translate(-50%,-50%) translateY(${-(y/2+b)*100-22}px)`,m.style.transform=`translate(-50%,-50%) translateX(${-(E/2+b)*100-20}px) rotate(-90deg)`)}}),Uh(i("measure"),(p,S,E)=>{if(E==="Enter")return!1;an("measure")?.nudge(p*.1,S*.1)}),oi.gallery=nn(i("gallery"),Lf,{items:GALLERY,onChange(p){let S=GALLERY[p],E=Zn.find(y=>y.id===S.service);re("#workTitle").textContent=S.title,re("#workTag").textContent=E?E.title:"",re("#workLink").href=ur(S.service)}}),Gl("work",p=>an("gallery")?.step(p)),Uh(i("gallery"),p=>{if(!p)return!1;an("gallery")?.step(p)}),nn(i("frames"),Nf,{images:["lona","letras","canvas","acrilicos","muebleria"].map(p=>`c-${p}.webp`)}),oi.book=nn(i("book"),Df),Gl("book",p=>an("book")?.step(p)),re("#catIdx").innerHTML=[["gran-formato",1],["letras",2],["viniles",2],["muebleria",3],["acrilicos",3],["promocionales",4]].map(([p,S])=>`<li><a class="link" href="${ur(p)}" data-p="${S}">${ln(Zn[e(p)].title)}</a></li>`).join("");for(let p of["pointerover","focusin"])re("#catIdx").addEventListener(p,S=>{let E=S.target.closest("a");E&&an("book")?.go(+E.dataset.p)});re("#catMail").href=`mailto:${_n.email}?subject=${encodeURIComponent("Solicitud del cat\xE1logo 2026")}&body=${encodeURIComponent(`Hola, me gustar\xEDa recibir el cat\xE1logo 2026 de Just Print.

Nombre:
Empresa:
Tel\xE9fono:`)}`,re("#faqList").innerHTML=FAQS.map(p=>`<details name="faq"><summary>${ln(p.q)}</summary><p>${ln(p.a)}</p></details>`).join(""),re("[data-tel]").textContent=_n.phoneLabel,re("[data-mail]").textContent=_n.email,ri("[data-tel],[data-tel-btn]").forEach(p=>{p.href=`tel:+${_n.phone}`}),ri("[data-mail],[data-mail-btn]").forEach(p=>{p.href=`mailto:${_n.email}`}),re("[data-address]").textContent=_n.address,re("[data-hours]").innerHTML=_n.hours.map(ln).join("<br>"),re("[data-maps]").href=_n.mapsLink||`https://www.google.com/maps/search/?api=1&query=${_n.mapsLat},${_n.mapsLng}`,re("[data-map]").src=`https://maps.google.com/maps?q=${_n.mapsLat},${_n.mapsLng}&z=16&output=embed&hl=es`,ri("[data-copy]").forEach(p=>p.addEventListener("click",async()=>{let S=p.dataset.copy==="tel"?_n.phoneLabel:_n.email;try{await navigator.clipboard.writeText(S),$f(`Copiado: ${S}`)}catch{$f("No se pudo copiar")}})),nn(i("city"),Hf),nn(i("loupe"),Ff),nn(i("watch"),Of),nn(i("swatches"),Bf),nn(i("ink"),zf),nn(i("card"),kf,{phone:_n.phoneLabel,email:_n.email});let x=ri("#navLinks a"),v=new IntersectionObserver(p=>p.forEach(S=>{S.isIntersecting&&x.forEach(E=>E.hash==="#"+S.target.id?E.setAttribute("aria-current","true"):E.removeAttribute("aria-current"))}),{rootMargin:"-45% 0px -50% 0px"});ri("main section[id]").forEach(p=>v.observe(p))}(function(){let n="";for(let s=0;s<12;s++){let r=s*26/2,o=26*.74*Math.pow(1-s/12,.8);for(let a of s%2?[26/2]:[0,26])n+=`<circle cx='${a}' cy='${r}' r='${o.toFixed(2)}'/>`}xi.style.setProperty("--dots",`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='26' height='156'>${n}</svg>`)}")`),xi.style.setProperty("--dots-h","156px")})();Z_();Jf?J_():nn(re('[data-scene="single"]'),Gf,{id:document.body.dataset.service});nn(re('[data-scene="sign"]'),Uf);if(V_()){qf(),addEventListener("resize",qf),addEventListener("pointermove",t=>{t.pointerType==="mouse"&&(An.tx=t.clientX/innerWidth*2-1,An.ty=1-t.clientY/innerHeight*2)});let i=()=>{Rn.setAnimationLoop(Y_);let t=window.requestIdleCallback||(o=>setTimeout(o,60)),e=0,n=0,s=()=>{oi.ring&&n<Zn.length&&(oi.ring.def.warm(n++),t(s))},r=()=>{let o=Wl[e++];o?(o.build(),t(r)):s()};setTimeout(()=>t(r),Vl?100:3200)};Promise.race([Promise.all([document.fonts.load('900 100px "JP Wide"',"Expertos"),document.fonts.load('700 40px "JP Display"',"a")]),new Promise(t=>setTimeout(t,2500))]).then(i,i)}else dr&&requestAnimationFrame(function i(t){dr.raf(t),requestAnimationFrame(i)});window.__jp={apis:oi,stages:Wl,lenis:dr,get renderer(){return Rn}};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
