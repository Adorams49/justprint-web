var ld=0,ch=1,cd=2;var hh=0,Po=1,hd=2,Ar=3,Kn=0,en=1,Oe=2,Vs=0,Rr=1,uh=2,dh=3,fh=4,Cr=5;var Qi=100,ud=101,dd=102,fd=103,pd=104,md=200,_s=201,gd=202,xd=203,ph=204,mh=205,_d=206,vd=207,yd=208,Md=209,Sd=210,bd=211,Ed=212,wd=213,Td=214,Ba=0,za=1,Ha=2,mr=3,ka=4,Ga=5,Va=6,Wa=7,yl=0,Ad=1,Rd=2,ai=0,gh=1,xh=2,_h=3,vh=4,yh=5,Mh=6,Sh=7;var bh=300,Ws=301,Pr=302,Ml=303,Sl=304,Cn=1e3,Pi=1001,qa=1002,xn=1003,Cd=1004;var Io=1005;var Sn=1006,bl=1007;var jn=1008;var kn=1009,Eh=1010,wh=1011,Ir=1012,El=1013,Qn=1014,li=1015,ti=1016,wl=1017,Tl=1018,qs=1020,Th=35902,Ah=35899,Rh=1021,Ch=1022,Si=1023,Ki=1026,ts=1027,Al=1028,Rl=1029,vs=1030,Cl=1031;var Pl=1033,Lo=33776,No=33777,Do=33778,Uo=33779,Il=35840,Ll=35841,Nl=35842,Dl=35843,Ul=36196,Fl=37492,Ol=37496,Bl=37488,zl=37489,Fo=37490,Hl=37491,kl=37808,Gl=37809,Vl=37810,Wl=37811,ql=37812,Xl=37813,Yl=37814,$l=37815,Zl=37816,Jl=37817,Kl=37818,jl=37819,Ql=37820,tc=37821,ec=36492,nc=36494,ic=36495,sc=36283,rc=36284,Oo=36285,oc=36286;var eo=2300,Xa=2301,Fa=2302,jc=2303,Qc=2400,th=2401,eh=2402;var Pd=3200;var Bo=0,Id=1,bi="",rn="srgb",no="srgb-linear",io="linear",Fe="srgb";var Oa=7680;var Ld=519,Nd=512,Dd=513,Ud=514,Ph=515,Fd=516,Od=517,Ih=518,Lh=519,Bd=35044;var Nh="300 es",ii=2e3,gr=2001;function Yp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function $p(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function xr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function zd(){let i=xr("canvas");return i.style.display="block",i}var Ru={},_r=null;function Dh(...i){let t="THREE."+i.shift();_r?_r("log",t,...i):console.log(t,...i)}function Hd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ie(...i){i=Hd(i);let t="THREE."+i.shift();if(_r)_r("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ce(...i){i=Hd(i);let t="THREE."+i.shift();if(_r)_r("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ds(...i){let t=i.join(" ");t in Ru||(Ru[t]=!0,ie(...i))}function kd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Gd={[Ba]:Ba,[Ha]:Va,[ka]:ka,[mr]:Ga,[za]:za,[Va]:Ha,[Wa]:Wa,[Ga]:mr},Ii=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Cu=1234567,Kr=Math.PI/180,vr=180/Math.PI;function Xs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]+"-"+An[t&255]+An[t>>8&255]+"-"+An[t>>16&15|64]+An[t>>24&255]+"-"+An[e&63|128]+An[e>>8&255]+"-"+An[e>>16&255]+An[e>>24&255]+An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]).toLowerCase()}function Me(i,t,e){return Math.max(t,Math.min(e,i))}function Uh(i,t){return(i%t+t)%t}function Zp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Jp(i,t,e){return i!==t?(e-i)/(t-i):0}function jr(i,t,e){return(1-e)*i+e*t}function Kp(i,t,e,n){return jr(i,t,1-Math.exp(-e*n))}function jp(i,t=1){return t-Math.abs(Uh(i,t*2)-t)}function Qp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function tm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function em(i,t){return i+Math.floor(Math.random()*(t-i+1))}function nm(i,t){return i+Math.random()*(t-i)}function im(i){return i*(.5-Math.random())}function sm(i){i!==void 0&&(Cu=i);let t=Cu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function rm(i){return i*Kr}function om(i){return i*vr}function am(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function lm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Fh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function cm(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*h,a*c);break;default:ie("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Oh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Vd(i,t){if(t.constructor===Float32Array)return i;let e=Oh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Wd(i,t){if(t.constructor===Float32Array)return i;let e=Oh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var zo={DEG2RAD:Kr,RAD2DEG:vr,generateUUID:Xs,clamp:Me,euclideanModulo:Uh,mapLinear:Zp,inverseLerp:Jp,lerp:jr,damp:Kp,pingpong:jp,smoothstep:Qp,smootherstep:tm,randInt:em,randFloat:nm,randFloatSpread:im,seededRandom:sm,degToRad:rm,radToDeg:om,isPowerOfTwo:am,ceilPowerOfTwo:lm,floorPowerOfTwo:Fh,setQuaternionFromProperEuler:cm,normalize:Wd,denormalize:Vd},pt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Hn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],v=r[o+3];if(u!==v||l!==f||c!==d||h!==p){let m=l*f+c*d+h*p+u*v;m<0&&(f=-f,d=-d,p=-p,v=-v,m=-m);let g=1-a;if(m<.9995){let x=Math.acos(m),S=Math.sin(x);g=Math.sin(g*x)/S,a=Math.sin(a*x)/S,l=l*g+f*a,c=c*g+d*a,h=h*g+p*a,u=u*g+v*a}else{l=l*g+f*a,c=c*g+d*a,h=h*g+p*a,u=u*g+v*a;let x=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=x,c*=x,h*=x,u*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-a*d,t[e+2]=c*p+h*d+a*f-l*u,t[e+3]=h*p-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:ie("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Me(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Pu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Pu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this.z=Me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this.z=Me(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Cc.copy(this).projectOnVector(t),this.sub(Cc)}reflect(t){return this.sub(Cc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Cc=new F,Pu=new Hn,pe=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],v=s[0],m=s[3],g=s[6],x=s[1],S=s[4],y=s[7],b=s[2],E=s[5],_=s[8];return r[0]=o*v+a*x+l*b,r[3]=o*m+a*S+l*E,r[6]=o*g+a*y+l*_,r[1]=c*v+h*x+u*b,r[4]=c*m+h*S+u*E,r[7]=c*g+h*y+u*_,r[2]=f*v+d*x+p*b,r[5]=f*m+d*S+p*E,r[8]=f*g+d*y+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,p=e*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Ds("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Pc.makeScale(t,e)),this}rotate(t){return Ds("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Pc.makeRotation(-t)),this}translate(t,e){return Ds("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Pc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Pc=new pe,Iu=new pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lu=new pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hm(){let i={enabled:!0,workingColorSpace:no,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Fe&&(s.r=Ji(s.r),s.g=Ji(s.g),s.b=Ji(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Fe&&(s.r=fr(s.r),s.g=fr(s.g),s.b=fr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bi?io:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[no]:{primaries:t,whitePoint:n,transfer:io,toXYZ:Iu,fromXYZ:Lu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:t,whitePoint:n,transfer:Fe,toXYZ:Iu,fromXYZ:Lu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),i}var Ee=hm();function Ji(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var js,Ya=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{js===void 0&&(js=xr("canvas")),js.width=t.width,js.height=t.height;let s=js.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=js}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=xr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ji(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ji(e[n]/255)*255):e[n]=Ji(e[n]);return{data:e,width:t.width,height:t.height}}else return ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},um=0,yr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=Xs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ic(s[o].image)):r.push(Ic(s[o]))}else r=Ic(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ic(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ya.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ie("Texture: Unable to serialize Texture."),{})}var dm=0,Lc=new F,Pn=class i extends Ii{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Pi,s=Pi,r=Sn,o=jn,a=Si,l=kn,c=i.DEFAULT_ANISOTROPY,h=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=Xs(),this.name="",this.source=new yr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Lc).x}get height(){return this.source.getSize(Lc).y}get depth(){return this.source.getSize(Lc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ie(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ie(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==bh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Cn:t.x=t.x-Math.floor(t.x);break;case Pi:t.x=t.x<0?0:1;break;case qa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Cn:t.y=t.y-Math.floor(t.y);break;case Pi:t.y=t.y<0?0:1;break;case qa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=bh;Pn.DEFAULT_ANISOTROPY=1;var Ue=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,y=(d+1)/2,b=(g+1)/2,E=(h+f)/4,_=(u+v)/4,M=(p+m)/4;return S>y&&S>b?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=E/n,r=_/n):y>b?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=E/s,r=M/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=_/r,s=M/r),this.set(n,s,r,e),this}let x=Math.sqrt((m-p)*(m-p)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(m-p)/x,this.y=(u-v)/x,this.z=(f-h)/x,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this.z=Me(this.z,t.z,e.z),this.w=Me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this.z=Me(this.z,t,e),this.w=Me(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$a=class extends Ii{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Pn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Sn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new yr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},On=class extends $a{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},so=class extends Pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Za=class extends Pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var we=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,u,f,d,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,d,p,v,m)}set(t,e,n,s,r,o,a,l,c,h,u,f,d,p,v,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Qs.setFromMatrixColumn(t,0).length(),r=1/Qs.setFromMatrixColumn(t,1).length(),o=1/Qs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,p=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-v*c,e[9]=-a*l,e[2]=v-f*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,p=c*h,v=c*u;e[0]=f+v*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=v+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,p=c*h,v=c*u;e[0]=f-v*a,e[4]=-o*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=v-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,p=a*h,v=a*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,p=a*l,v=a*c;e[0]=l*h,e[4]=v-f*u,e[8]=p*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-v*u}else if(t.order==="XZY"){let f=o*l,d=o*c,p=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=o*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(fm,t,pm)}lookAt(t,e,n){let s=this.elements;return qn.subVectors(t,e),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),os.crossVectors(n,qn),os.lengthSq()===0&&(Math.abs(n.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),os.crossVectors(n,qn)),os.normalize(),fa.crossVectors(qn,os),s[0]=os.x,s[4]=fa.x,s[8]=qn.x,s[1]=os.y,s[5]=fa.y,s[9]=qn.y,s[2]=os.z,s[6]=fa.z,s[10]=qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],v=n[6],m=n[10],g=n[14],x=n[3],S=n[7],y=n[11],b=n[15],E=s[0],_=s[4],M=s[8],R=s[12],A=s[1],I=s[5],O=s[9],z=s[13],P=s[2],L=s[6],V=s[10],D=s[14],j=s[3],q=s[7],W=s[11],Z=s[15];return r[0]=o*E+a*A+l*P+c*j,r[4]=o*_+a*I+l*L+c*q,r[8]=o*M+a*O+l*V+c*W,r[12]=o*R+a*z+l*D+c*Z,r[1]=h*E+u*A+f*P+d*j,r[5]=h*_+u*I+f*L+d*q,r[9]=h*M+u*O+f*V+d*W,r[13]=h*R+u*z+f*D+d*Z,r[2]=p*E+v*A+m*P+g*j,r[6]=p*_+v*I+m*L+g*q,r[10]=p*M+v*O+m*V+g*W,r[14]=p*R+v*z+m*D+g*Z,r[3]=x*E+S*A+y*P+b*j,r[7]=x*_+S*I+y*L+b*q,r[11]=x*M+S*O+y*V+b*W,r[15]=x*R+S*z+y*D+b*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],v=t[7],m=t[11],g=t[15],x=l*d-c*f,S=a*d-c*u,y=a*f-l*u,b=o*d-c*h,E=o*f-l*h,_=o*u-a*h;return e*(v*x-m*S+g*y)-n*(p*x-m*b+g*E)+s*(p*S-v*b+g*_)-r*(p*y-v*E+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],v=t[13],m=t[14],g=t[15],x=e*a-n*o,S=e*l-s*o,y=e*c-r*o,b=n*l-s*a,E=n*c-r*a,_=s*c-r*l,M=h*v-u*p,R=h*m-f*p,A=h*g-d*p,I=u*m-f*v,O=u*g-d*v,z=f*g-d*m,P=x*z-S*O+y*I+b*A-E*R+_*M;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/P;return t[0]=(a*z-l*O+c*I)*L,t[1]=(s*O-n*z-r*I)*L,t[2]=(v*_-m*E+g*b)*L,t[3]=(f*E-u*_-d*b)*L,t[4]=(l*A-o*z-c*R)*L,t[5]=(e*z-s*A+r*R)*L,t[6]=(m*y-p*_-g*S)*L,t[7]=(h*_-f*y+d*S)*L,t[8]=(o*O-a*A+c*M)*L,t[9]=(n*A-e*O-r*M)*L,t[10]=(p*E-v*y+g*x)*L,t[11]=(u*y-h*E-d*x)*L,t[12]=(a*R-o*I-l*M)*L,t[13]=(e*I-n*R+s*M)*L,t[14]=(v*S-p*b-m*x)*L,t[15]=(h*b-u*S+f*x)*L,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,p=r*u,v=o*h,m=o*u,g=a*u,x=l*c,S=l*h,y=l*u,b=n.x,E=n.y,_=n.z;return s[0]=(1-(v+g))*b,s[1]=(d+y)*b,s[2]=(p-S)*b,s[3]=0,s[4]=(d-y)*E,s[5]=(1-(f+g))*E,s[6]=(m+x)*E,s[7]=0,s[8]=(p+S)*_,s[9]=(m-x)*_,s[10]=(1-(f+v))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Qs.set(s[0],s[1],s[2]).length(),a=Qs.set(s[4],s[5],s[6]).length(),l=Qs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),mi.copy(this);let c=1/o,h=1/a,u=1/l;return mi.elements[0]*=c,mi.elements[1]*=c,mi.elements[2]*=c,mi.elements[4]*=h,mi.elements[5]*=h,mi.elements[6]*=h,mi.elements[8]*=u,mi.elements[9]*=u,mi.elements[10]*=u,e.setFromRotationMatrix(mi),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=ii,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),p,v;if(l)p=r/(o-r),v=o*r/(o-r);else if(a===ii)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===gr)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ii,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),p,v;if(l)p=1/(o-r),v=o/(o-r);else if(a===ii)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===gr)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Qs=new F,mi=new we,fm=new F(0,0,0),pm=new F(1,1,1),os=new F,fa=new F,qn=new F,Nu=new we,Du=new Hn,si=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Me(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Me(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Me(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Me(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Nu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Nu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Du.setFromEuler(this),this.setFromQuaternion(Du,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};si.DEFAULT_ORDER="XYZ";var ro=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},mm=0,Uu=new F,tr=new Hn,Wi=new we,pa=new F,Wr=new F,gm=new F,xm=new Hn,Fu=new F(1,0,0),Ou=new F(0,1,0),Bu=new F(0,0,1),zu={type:"added"},_m={type:"removed"},er={type:"childadded",child:null},Nc={type:"childremoved",child:null},In=class i extends Ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=Xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new si,n=new Hn,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new we},normalMatrix:{value:new pe}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ro,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return tr.setFromAxisAngle(t,e),this.quaternion.multiply(tr),this}rotateOnWorldAxis(t,e){return tr.setFromAxisAngle(t,e),this.quaternion.premultiply(tr),this}rotateX(t){return this.rotateOnAxis(Fu,t)}rotateY(t){return this.rotateOnAxis(Ou,t)}rotateZ(t){return this.rotateOnAxis(Bu,t)}translateOnAxis(t,e){return Uu.copy(t).applyQuaternion(this.quaternion),this.position.add(Uu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Fu,t)}translateY(t){return this.translateOnAxis(Ou,t)}translateZ(t){return this.translateOnAxis(Bu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Wi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?pa.copy(t):pa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wi.lookAt(Wr,pa,this.up):Wi.lookAt(pa,Wr,this.up),this.quaternion.setFromRotationMatrix(Wi),s&&(Wi.extractRotation(s.matrixWorld),tr.setFromRotationMatrix(Wi),this.quaternion.premultiply(tr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ce("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(zu),er.child=t,this.dispatchEvent(er),er.child=null):ce("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_m),Nc.child=t,this.dispatchEvent(Nc),Nc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Wi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Wi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Wi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(zu),er.child=t,this.dispatchEvent(er),er.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,t,gm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,xm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};In.DEFAULT_UP=new F(0,1,0);In.DEFAULT_MATRIX_AUTO_UPDATE=!0;In.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qt=class extends In{constructor(){super(),this.isGroup=!0,this.type="Group"}},vm={type:"move"},Mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(vm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Qt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},qd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},as={h:0,s:0,l:0},ma={h:0,s:0,l:0};function Dc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ht=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ee.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ee.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ee.workingColorSpace){if(t=Uh(t,1),e=Me(e,0,1),n=Me(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Dc(o,r,t+1/3),this.g=Dc(o,r,t),this.b=Dc(o,r,t-1/3)}return Ee.colorSpaceToWorking(this,s),this}setStyle(t,e=rn){function n(r){r!==void 0&&parseFloat(r)<1&&ie("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ie("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ie("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){let n=qd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ie("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ji(t.r),this.g=Ji(t.g),this.b=Ji(t.b),this}copyLinearToSRGB(t){return this.r=fr(t.r),this.g=fr(t.g),this.b=fr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return Ee.workingToColorSpace(Rn.copy(this),t),Math.round(Me(Rn.r*255,0,255))*65536+Math.round(Me(Rn.g*255,0,255))*256+Math.round(Me(Rn.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ee.workingColorSpace){Ee.workingToColorSpace(Rn.copy(this),e);let n=Rn.r,s=Rn.g,r=Rn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ee.workingColorSpace){return Ee.workingToColorSpace(Rn.copy(this),e),t.r=Rn.r,t.g=Rn.g,t.b=Rn.b,t}getStyle(t=rn){Ee.workingToColorSpace(Rn.copy(this),t);let e=Rn.r,n=Rn.g,s=Rn.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(as),this.setHSL(as.h+t,as.s+e,as.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(as),t.getHSL(ma);let n=jr(as.h,ma.h,e),s=jr(as.s,ma.s,e),r=jr(as.l,ma.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rn=new Ht;Ht.NAMES=qd;var oo=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ht(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ri=class extends In{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new si,this.environmentIntensity=1,this.environmentRotation=new si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},gi=new F,qi=new F,Uc=new F,Xi=new F,nr=new F,ir=new F,Hu=new F,Fc=new F,Oc=new F,Bc=new F,zc=new Ue,Hc=new Ue,kc=new Ue,us=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),gi.subVectors(t,e),s.cross(gi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){gi.subVectors(s,e),qi.subVectors(n,e),Uc.subVectors(t,e);let o=gi.dot(gi),a=gi.dot(qi),l=gi.dot(Uc),c=qi.dot(qi),h=qi.dot(Uc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Xi)===null?!1:Xi.x>=0&&Xi.y>=0&&Xi.x+Xi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Xi.x),l.addScaledVector(o,Xi.y),l.addScaledVector(a,Xi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return zc.setScalar(0),Hc.setScalar(0),kc.setScalar(0),zc.fromBufferAttribute(t,e),Hc.fromBufferAttribute(t,n),kc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(zc,r.x),o.addScaledVector(Hc,r.y),o.addScaledVector(kc,r.z),o}static isFrontFacing(t,e,n,s){return gi.subVectors(n,e),qi.subVectors(t,e),gi.cross(qi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gi.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),gi.cross(qi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;nr.subVectors(s,n),ir.subVectors(r,n),Fc.subVectors(t,n);let l=nr.dot(Fc),c=ir.dot(Fc);if(l<=0&&c<=0)return e.copy(n);Oc.subVectors(t,s);let h=nr.dot(Oc),u=ir.dot(Oc);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(nr,o);Bc.subVectors(t,r);let d=nr.dot(Bc),p=ir.dot(Bc);if(p>=0&&d<=p)return e.copy(r);let v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(ir,a);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return Hu.subVectors(r,s),a=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(Hu,a);let g=1/(m+v+f);return o=v*g,a=f*g,e.copy(n).addScaledVector(nr,o).addScaledVector(ir,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Li=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(xi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(xi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=xi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,xi):xi.fromBufferAttribute(r,o),xi.applyMatrix4(t.matrixWorld),this.expandByPoint(xi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ga.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ga.copy(n.boundingBox)),ga.applyMatrix4(t.matrixWorld),this.union(ga)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,xi),xi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(qr),xa.subVectors(this.max,qr),sr.subVectors(t.a,qr),rr.subVectors(t.b,qr),or.subVectors(t.c,qr),ls.subVectors(rr,sr),cs.subVectors(or,rr),Ps.subVectors(sr,or);let e=[0,-ls.z,ls.y,0,-cs.z,cs.y,0,-Ps.z,Ps.y,ls.z,0,-ls.x,cs.z,0,-cs.x,Ps.z,0,-Ps.x,-ls.y,ls.x,0,-cs.y,cs.x,0,-Ps.y,Ps.x,0];return!Gc(e,sr,rr,or,xa)||(e=[1,0,0,0,1,0,0,0,1],!Gc(e,sr,rr,or,xa))?!1:(_a.crossVectors(ls,cs),e=[_a.x,_a.y,_a.z],Gc(e,sr,rr,or,xa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Yi=[new F,new F,new F,new F,new F,new F,new F,new F],xi=new F,ga=new Li,sr=new F,rr=new F,or=new F,ls=new F,cs=new F,Ps=new F,qr=new F,xa=new F,_a=new F,Is=new F;function Gc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Is.fromArray(i,r);let a=s.x*Math.abs(Is.x)+s.y*Math.abs(Is.y)+s.z*Math.abs(Is.z),l=t.dot(Is),c=e.dot(Is),h=n.dot(Is);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var an=new F,va=new pt,ym=0,zn=class extends Ii{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ym++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Bd,this.updateRanges=[],this.gpuType=li,this.version=0,this._normalizationScale=t!==void 0?Oh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)va.fromBufferAttribute(this,e),va.applyMatrix3(t),this.setXY(e,va.x,va.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix3(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix4(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyNormalMatrix(t),this.setXYZ(e,an.x,an.y,an.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.transformDirection(t),this.setXYZ(e,an.x,an.y,an.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Vd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Wd(t,this.array)}};var ao=class extends zn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var lo=class extends zn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var re=class extends zn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Mm=new Li,Xr=new F,Vc=new F,ds=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Mm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xr.subVectors(t,this.center);let e=Xr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Xr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Vc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xr.copy(t.center).add(Vc)),this.expandByPoint(Xr.copy(t.center).sub(Vc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Sm=0,ni=new we,Wc=new In,ar=new F,Xn=new Li,Yr=new Li,gn=new F,ze=class i extends Ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=Xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Yp(t)?lo:ao)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new pe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ni.makeRotationFromQuaternion(t),this.applyMatrix4(ni),this}rotateX(t){return ni.makeRotationX(t),this.applyMatrix4(ni),this}rotateY(t){return ni.makeRotationY(t),this.applyMatrix4(ni),this}rotateZ(t){return ni.makeRotationZ(t),this.applyMatrix4(ni),this}translate(t,e,n){return ni.makeTranslation(t,e,n),this.applyMatrix4(ni),this}scale(t,e,n){return ni.makeScale(t,e,n),this.applyMatrix4(ni),this}lookAt(t){return Wc.lookAt(t),Wc.updateMatrix(),this.applyMatrix4(Wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ar).negate(),this.translate(ar.x,ar.y,ar.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new re(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ce("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Xn.setFromBufferAttribute(r),this.morphTargetsRelative?(gn.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(gn),gn.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(gn)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ce('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ds);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ce("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(Xn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Yr.setFromBufferAttribute(a),this.morphTargetsRelative?(gn.addVectors(Xn.min,Yr.min),Xn.expandByPoint(gn),gn.addVectors(Xn.max,Yr.max),Xn.expandByPoint(gn)):(Xn.expandByPoint(Yr.min),Xn.expandByPoint(Yr.max))}Xn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)gn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(gn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)gn.fromBufferAttribute(a,c),l&&(ar.fromBufferAttribute(t,c),gn.add(ar)),s=Math.max(s,n.distanceToSquared(gn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ce('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ce("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new zn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new F,l[R]=new F;let h=new F,u=new F,f=new F,d=new pt,p=new pt,v=new pt,m=new F,g=new F;function x(R,A,I){c[R]=c[A]=c[I]=1,h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,A),f.fromBufferAttribute(n,I),d.fromBufferAttribute(r,R),p.fromBufferAttribute(r,A),v.fromBufferAttribute(r,I),u.sub(h),f.sub(h),p.sub(d),v.sub(d);let O=1/(p.x*v.y-v.x*p.y);isFinite(O)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(f,-p.y).multiplyScalar(O),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(O),a[R].add(m),a[A].add(m),a[I].add(m),l[R].add(g),l[A].add(g),l[I].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let R=0,A=S.length;R<A;++R){let I=S[R],O=I.start,z=I.count;for(let P=O,L=O+z;P<L;P+=3)x(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let y=new F,b=new F,E=new F,_=new F;function M(R){E.fromBufferAttribute(s,R),_.copy(E);let A=a[R];y.copy(A),y.sub(E.multiplyScalar(E.dot(A))).normalize(),b.crossVectors(_,A);let O=b.dot(l[R])<0?-1:1;o.setXYZW(R,y.x,y.y,y.z,O)}for(let R=0,A=n.count;R<A;++R)c[R]&&M(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new zn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,h=new F,u=new F;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)gn.fromBufferAttribute(t,e),gn.normalize(),t.setXYZ(e,gn.x,gn.y,gn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let g=0;g<h;g++)f[p++]=c[d++]}return new zn(f,h,u)}if(this.index===null)return ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var qc=new F,bm=new F,Em=new pe,Yn=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=qc.subVectors(n,e).cross(bm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(qc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Em.getNormalMatrix(t),s=this.coplanarPoint(qc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},wm=0,Ni=class extends Ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=Xs(),this.name="",this.type="Material",this.blending=Rr,this.side=Kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ph,this.blendDst=mh,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ld,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oa,this.stencilZFail=Oa,this.stencilZPass=Oa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ie(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ie(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ht().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Yn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new pt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var $i=new F,Xc=new F,ya=new F,Ma=new F,Ja=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=$i.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):($i.copy(this.origin).addScaledVector(this.direction,e),$i.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Xc.copy(t).add(e).multiplyScalar(.5),ya.copy(e).sub(t).normalize(),Ma.copy(this.origin).sub(Xc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ya),a=Ma.dot(this.direction),l=-Ma.dot(ya),c=Ma.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Xc).addScaledVector(ya,f),d}intersectSphere(t,e){if(t.radius<0)return null;$i.subVectors(t.center,this.origin);let n=$i.dot(this.direction),s=$i.dot($i)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,$i)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,d=t.z-o.z,p=e.x-o.x,v=e.y-o.y,m=e.z-o.z,g=n.x-o.x,x=n.y-o.y,S=n.z-o.z,y=Math.abs(l),b=Math.abs(c),E=Math.abs(h),_,M,R,A,I,O,z,P,L,V,D,j;if(y>=b&&y>=E?(R=l,O=u,L=p,j=g,l>=0?(_=c,M=h,A=f,I=d,z=v,P=m,V=x,D=S):(_=h,M=c,A=d,I=f,z=m,P=v,V=S,D=x)):b>=E?(R=c,O=f,L=v,j=x,c>=0?(_=h,M=l,A=d,I=u,z=m,P=p,V=S,D=g):(_=l,M=h,A=u,I=d,z=p,P=m,V=g,D=S)):(R=h,O=d,L=m,j=S,h>=0?(_=l,M=c,A=u,I=f,z=p,P=v,V=g,D=x):(_=c,M=l,A=f,I=u,z=v,P=p,V=x,D=g)),R===0)return null;let q=_/R,W=M/R,Z=1/R,st=A-q*O,It=I-W*O,Q=z-q*L,vt=P-W*L,Tt=V-q*j,zt=D-W*j,ht=Tt*vt-zt*Q,Mt=st*zt-It*Tt,he=Q*It-vt*st;if(s){if(ht<0||Mt<0||he<0)return null}else if((ht<0||Mt<0||he<0)&&(ht>0||Mt>0||he>0))return null;let qt=ht+Mt+he;if(qt===0)return null;let ee=Z*(ht*O+Mt*L+he*j);return(qt>0?ee<0:ee>0)?null:this.at(ee/qt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Le=class extends Ni{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ku=new we,Ls=new Ja,Sa=new ds,Gu=new F,ba=new F,Ea=new F,wa=new F,Yc=new F,Ta=new F,Vu=new F,Aa=new F,ae=class extends In{constructor(t=new ze,e=new Le){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ta.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Yc.fromBufferAttribute(u,t),o?Ta.addScaledVector(Yc,h):Ta.addScaledVector(Yc.sub(e),h))}e.add(Ta)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Sa.copy(n.boundingSphere),Sa.applyMatrix4(r),Ls.copy(t.ray).recast(t.near),!(Sa.containsPoint(Ls.origin)===!1&&(Ls.intersectSphere(Sa,Gu)===null||Ls.origin.distanceToSquared(Gu)>(t.far-t.near)**2))&&(ku.copy(r).invert(),Ls.copy(t.ray).applyMatrix4(ku),!(n.boundingBox!==null&&Ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ls)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){let m=f[p],g=o[m.materialIndex],x=Math.max(m.start,d.start),S=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=x,b=S;y<b;y+=3){let E=a.getX(y),_=a.getX(y+1),M=a.getX(y+2);s=Ra(this,g,t,n,c,h,u,E,_,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let x=a.getX(m),S=a.getX(m+1),y=a.getX(m+2);s=Ra(this,o,t,n,c,h,u,x,S,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){let m=f[p],g=o[m.materialIndex],x=Math.max(m.start,d.start),S=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=x,b=S;y<b;y+=3){let E=y,_=y+1,M=y+2;s=Ra(this,g,t,n,c,h,u,E,_,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let x=m,S=m+1,y=m+2;s=Ra(this,o,t,n,c,h,u,x,S,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Tm(i,t,e,n,s,r,o,a){let l;if(t.side===en?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Kn,a),l===null)return null;Aa.copy(a),Aa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Aa);return c<e.near||c>e.far?null:{distance:c,point:Aa.clone(),object:i}}function Ra(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,ba),i.getVertexPosition(l,Ea),i.getVertexPosition(c,wa);let h=Tm(i,t,e,n,ba,Ea,wa,Vu);if(h){let u=new F;us.getBarycoord(Vu,ba,Ea,wa,u),s&&(h.uv=us.getInterpolatedAttribute(s,a,l,c,u,new pt)),r&&(h.uv1=us.getInterpolatedAttribute(r,a,l,c,u,new pt)),o&&(h.normal=us.getInterpolatedAttribute(o,a,l,c,u,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new F,materialIndex:0};us.getNormal(ba,Ea,wa,f.normal),h.face=f,h.barycoord=u}return h}var Us=class extends Pn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=xn,h=xn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Sr=class extends zn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},lr=new we,Wu=new we,Ca=[],qu=new Li,Am=new we,$r=new ae,Zr=new ds,fs=class extends ae{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Sr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Am)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Li),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,lr),qu.copy(t.boundingBox).applyMatrix4(lr),this.boundingBox.union(qu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ds),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,lr),Zr.copy(t.boundingSphere).applyMatrix4(lr),this.boundingSphere.union(Zr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if($r.geometry=this.geometry,$r.material=this.material,$r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zr.copy(this.boundingSphere),Zr.applyMatrix4(n),t.ray.intersectsSphere(Zr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,lr),Wu.multiplyMatrices(n,lr),$r.matrixWorld=Wu,$r.raycast(t,Ca);for(let o=0,a=Ca.length;o<a;o++){let l=Ca[o];l.instanceId=r,l.object=this,e.push(l)}Ca.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Sr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Us(new Float32Array(s*this.count),s,this.count,Al,li));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ns=new ds,Rm=new pt(.5,.5),Pa=new F,ps=class{constructor(t=new Yn,e=new Yn,n=new Yn,s=new Yn,r=new Yn,o=new Yn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ii,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],v=r[9],m=r[10],g=r[11],x=r[12],S=r[13],y=r[14],b=r[15];if(s[0].setComponents(c-o,d-h,g-p,b-x).normalize(),s[1].setComponents(c+o,d+h,g+p,b+x).normalize(),s[2].setComponents(c+a,d+u,g+v,b+S).normalize(),s[3].setComponents(c-a,d-u,g-v,b-S).normalize(),n)s[4].setComponents(l,f,m,y).normalize(),s[5].setComponents(c-l,d-f,g-m,b-y).normalize();else if(s[4].setComponents(c-l,d-f,g-m,b-y).normalize(),e===ii)s[5].setComponents(c+l,d+f,g+m,b+y).normalize();else if(e===gr)s[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ns)}intersectsSprite(t){Ns.center.set(0,0,0);let e=Rm.distanceTo(t.center);return Ns.radius=.7071067811865476+e,Ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ns)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Pa.x=s.normal.x>0?t.max.x:t.min.x,Pa.y=s.normal.y>0?t.max.y:t.min.y,Pa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Pa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Xu=new we,Ka=class i{constructor(){this.coordinateSystem=ii,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Xu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ps),n[s].setFromProjectionMatrix(Xu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ps),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var co=class extends Pn{constructor(t=[],e=Ws,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Fs=class extends Pn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var _i=class extends Pn{constructor(t,e,n=Qn,s,r,o,a=xn,l=xn,c,h=Ki,u=1){if(h!==Ki&&h!==ts)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new yr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ho=class extends _i{constructor(t,e=Qn,n=Ws,s,r,o=xn,a=xn,l,c=Ki){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},uo=class extends Pn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},nn=class i extends ze{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(u,2));function p(v,m,g,x,S,y,b,E,_,M,R){let A=y/_,I=b/M,O=y/2,z=b/2,P=E/2,L=_+1,V=M+1,D=0,j=0,q=new F;for(let W=0;W<V;W++){let Z=W*I-z;for(let st=0;st<L;st++){let It=st*A-O;q[v]=It*x,q[m]=Z*S,q[g]=P,c.push(q.x,q.y,q.z),q[v]=0,q[m]=0,q[g]=E>0?1:-1,h.push(q.x,q.y,q.z),u.push(st/_),u.push(1-W/M),D+=1}}for(let W=0;W<M;W++)for(let Z=0;Z<_;Z++){let st=f+Z+L*W,It=f+Z+L*(W+1),Q=f+(Z+1)+L*(W+1),vt=f+(Z+1)+L*W;l.push(st,It,vt),l.push(It,Q,vt),j+=6}a.addGroup(d,j,R),d+=j,f+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},br=class i extends ze{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,p=n*2+r,v=s+1,m=new F,g=new F;for(let x=0;x<=p;x++){let S=0,y=0,b=0,E=0;if(x<=n){let R=x/n,A=R*Math.PI/2;y=-h-t*Math.cos(A),b=t*Math.sin(A),E=-t*Math.cos(A),S=R*u}else if(x<=n+r){let R=(x-n)/r;y=-h+R*e,b=t,E=0,S=u+R*f}else{let R=(x-n-r)/n,A=R*Math.PI/2;y=h+t*Math.sin(A),b=t*Math.cos(A),E=t*Math.sin(A),S=u+f+R*u}let _=Math.max(0,Math.min(1,S/d)),M=0;x===0?M=.5/s:x===p&&(M=-.5/s);for(let R=0;R<=s;R++){let A=R/s,I=A*Math.PI*2,O=Math.sin(I),z=Math.cos(I);g.x=-b*z,g.y=y,g.z=b*O,a.push(g.x,g.y,g.z),m.set(-b*z,E,b*O),m.normalize(),l.push(m.x,m.y,m.z),c.push(A+M,_)}if(x>0){let R=(x-1)*v;for(let A=0;A<s;A++){let I=R+A,O=R+A+1,z=x*v+A,P=x*v+A+1;o.push(I,O,z),o.push(O,P,z)}}}this.setIndex(o),this.setAttribute("position",new re(a,3)),this.setAttribute("normal",new re(l,3)),this.setAttribute("uv",new re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},oi=class i extends ze{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new F,h=new pt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new re(o,3)),this.setAttribute("normal",new re(a,3)),this.setAttribute("uv",new re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Qe=class i extends ze{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,v=[],m=n/2,g=0;x(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new re(u,3)),this.setAttribute("normal",new re(f,3)),this.setAttribute("uv",new re(d,2));function x(){let y=new F,b=new F,E=0,_=(e-t)/n;for(let M=0;M<=r;M++){let R=[],A=M/r,I=A*(e-t)+t;for(let O=0;O<=s;O++){let z=O/s,P=z*l+a,L=Math.sin(P),V=Math.cos(P);b.x=I*L,b.y=-A*n+m,b.z=I*V,u.push(b.x,b.y,b.z),y.set(L,_,V).normalize(),f.push(y.x,y.y,y.z),d.push(z,1-A),R.push(p++)}v.push(R)}for(let M=0;M<s;M++)for(let R=0;R<r;R++){let A=v[R][M],I=v[R+1][M],O=v[R+1][M+1],z=v[R][M+1];(t>0||R!==0)&&(h.push(A,I,z),E+=3),(e>0||R!==r-1)&&(h.push(I,O,z),E+=3)}c.addGroup(g,E,0),g+=E}function S(y){let b=p,E=new pt,_=new F,M=0,R=y===!0?t:e,A=y===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,m*A,0),f.push(0,A,0),d.push(.5,.5),p++;let I=p;for(let O=0;O<=s;O++){let P=O/s*l+a,L=Math.cos(P),V=Math.sin(P);_.x=R*V,_.y=m*A,_.z=R*L,u.push(_.x,_.y,_.z),f.push(0,A,0),E.x=L*.5+.5,E.y=V*.5*A+.5,d.push(E.x,E.y),p++}for(let O=0;O<s;O++){let z=b+O,P=I+O;y===!0?h.push(P,P+1,z):h.push(P+1,P,z),M+=3}c.addGroup(g,M,y===!0?1:2),g+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Os=class i extends Qe{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ja=class i extends ze{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new re(r,3)),this.setAttribute("normal",new re(r.slice(),3)),this.setAttribute("uv",new re(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let S=new F,y=new F,b=new F;for(let E=0;E<e.length;E+=3)d(e[E+0],S),d(e[E+1],y),d(e[E+2],b),l(S,y,b,x)}function l(x,S,y,b){let E=b+1,_=[];for(let M=0;M<=E;M++){_[M]=[];let R=x.clone().lerp(y,M/E),A=S.clone().lerp(y,M/E),I=E-M;for(let O=0;O<=I;O++)O===0&&M===E?_[M][O]=R:_[M][O]=R.clone().lerp(A,O/I)}for(let M=0;M<E;M++)for(let R=0;R<2*(E-M)-1;R++){let A=Math.floor(R/2);R%2===0?(f(_[M][A+1]),f(_[M+1][A]),f(_[M][A])):(f(_[M][A+1]),f(_[M+1][A+1]),f(_[M+1][A]))}}function c(x){let S=new F;for(let y=0;y<r.length;y+=3)S.x=r[y+0],S.y=r[y+1],S.z=r[y+2],S.normalize().multiplyScalar(x),r[y+0]=S.x,r[y+1]=S.y,r[y+2]=S.z}function h(){let x=new F;for(let S=0;S<r.length;S+=3){x.x=r[S+0],x.y=r[S+1],x.z=r[S+2];let y=m(x)/2/Math.PI+.5,b=g(x)/Math.PI+.5;o.push(y,1-b)}p(),u()}function u(){for(let x=0;x<o.length;x+=6){let S=o[x+0],y=o[x+2],b=o[x+4],E=Math.max(S,y,b),_=Math.min(S,y,b);E>.9&&_<.1&&(S<.2&&(o[x+0]+=1),y<.2&&(o[x+2]+=1),b<.2&&(o[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function d(x,S){let y=x*3;S.x=t[y+0],S.y=t[y+1],S.z=t[y+2]}function p(){let x=new F,S=new F,y=new F,b=new F,E=new pt,_=new pt,M=new pt;for(let R=0,A=0;R<r.length;R+=9,A+=6){x.set(r[R+0],r[R+1],r[R+2]),S.set(r[R+3],r[R+4],r[R+5]),y.set(r[R+6],r[R+7],r[R+8]),E.set(o[A+0],o[A+1]),_.set(o[A+2],o[A+3]),M.set(o[A+4],o[A+5]),b.copy(x).add(S).add(y).divideScalar(3);let I=m(b);v(E,A+0,x,I),v(_,A+2,S,I),v(M,A+4,y,I)}}function v(x,S,y,b){b<0&&x.x===1&&(o[S]=x.x-1),y.x===0&&y.z===0&&(o[S]=b/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ie("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new pt:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new F,s=[],r=[],o=[],a=new F,l=new we;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new F)}r[0]=new F,o[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Me(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Me(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Er=class extends Zn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new pt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Qa=class extends Er{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Bh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Yu=new F,$u=new F,$c=new Bh,Zc=new Bh,Jc=new Bh,vi=class extends Zn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:($u.subVectors(s[0],s[1]).add(s[0]),c=$u);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Yu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Yu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),$c.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,v,m),Zc.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,v,m),Jc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,v,m)}else this.curveType==="catmullrom"&&($c.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Zc.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Jc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set($c.calc(l),Zc.calc(l),Jc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Zu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Cm(i,t){let e=1-i;return e*e*t}function Pm(i,t){return 2*(1-i)*i*t}function Im(i,t){return i*i*t}function Qr(i,t,e,n){return Cm(i,t)+Pm(i,e)+Im(i,n)}function Lm(i,t){let e=1-i;return e*e*e*t}function Nm(i,t){let e=1-i;return 3*e*e*i*t}function Dm(i,t){return 3*(1-i)*i*i*t}function Um(i,t){return i*i*i*t}function to(i,t,e,n,s){return Lm(i,t)+Nm(i,e)+Dm(i,n)+Um(i,s)}var fo=class extends Zn{constructor(t=new pt,e=new pt,n=new pt,s=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new pt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(to(t,s.x,r.x,o.x,a.x),to(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},tl=class extends Zn{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(to(t,s.x,r.x,o.x,a.x),to(t,s.y,r.y,o.y,a.y),to(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},po=class extends Zn{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},el=class extends Zn{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},mo=class extends Zn{constructor(t=new pt,e=new pt,n=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new pt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Qr(t,s.x,r.x,o.x),Qr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Bs=class extends Zn{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Qr(t,s.x,r.x,o.x),Qr(t,s.y,r.y,o.y),Qr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},go=class extends Zn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Zu(a,l.x,c.x,h.x,u.x),Zu(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new pt().fromArray(s))}return this}},nl=Object.freeze({__proto__:null,ArcCurve:Qa,CatmullRomCurve3:vi,CubicBezierCurve:fo,CubicBezierCurve3:tl,EllipseCurve:Er,LineCurve:po,LineCurve3:el,QuadraticBezierCurve:mo,QuadraticBezierCurve3:Bs,SplineCurve:go}),il=class extends Zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new nl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new nl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},yi=class extends il{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new po(this.currentPoint.clone(),new pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new mo(this.currentPoint.clone(),new pt(t,e),new pt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new fo(this.currentPoint.clone(),new pt(t,e),new pt(n,s),new pt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new go(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Er(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ln=class extends yi{constructor(t){super(t),this.uuid=Xs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new yi().fromJSON(s))}return this}};function Fm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Xd(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=km(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,u=l;for(let f=e;f<s;f+=e){let d=i[f],p=i[f+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return xo(r,o,e,a,l,c,0),o}function Xd(i,t,e,n,s){let r;if(s===jm(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Ju(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Ju(o/n|0,i[o],i[o+1],r);return r&&wr(r,r.next)&&(vo(r),r=r.next),r}function zs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(wr(e,e.next)||je(e.prev,e,e.next)===0)){if(vo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function xo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Xm(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Bm(i,n,s,r):Om(i)){t.push(l.i,i.i,c.i),vo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=zm(zs(i),t),xo(i,t,e,n,s,r,2)):o===2&&Hm(i,t,e,n,s,r):xo(zs(i),t,e,n,s,r,1);break}}}function Om(i){let t=i.prev,e=i,n=i.next;if(je(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Jr(s,a,r,l,o,c,p.x,p.y)&&je(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Bm(i,t,e,n){let s=i.prev,r=i,o=i.next;if(je(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(h,u,f),v=Math.max(a,l,c),m=Math.max(h,u,f),g=nh(d,p,t,e,n),x=nh(v,m,t,e,n),S=i.prevZ,y=i.nextZ;for(;S&&S.z>=g&&y&&y.z<=x;){if(S.x>=d&&S.x<=v&&S.y>=p&&S.y<=m&&S!==s&&S!==o&&Jr(a,h,l,u,c,f,S.x,S.y)&&je(S.prev,S,S.next)>=0||(S=S.prevZ,y.x>=d&&y.x<=v&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&Jr(a,h,l,u,c,f,y.x,y.y)&&je(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;S&&S.z>=g;){if(S.x>=d&&S.x<=v&&S.y>=p&&S.y<=m&&S!==s&&S!==o&&Jr(a,h,l,u,c,f,S.x,S.y)&&je(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;y&&y.z<=x;){if(y.x>=d&&y.x<=v&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&Jr(a,h,l,u,c,f,y.x,y.y)&&je(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function zm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!wr(n,s)&&$d(n,e,e.next,s)&&_o(n,s)&&_o(s,n)&&(t.push(n.i,e.i,s.i),vo(e),vo(e.next),e=i=s),e=e.next}while(e!==i);return zs(e)}function Hm(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Zm(o,a)){let l=Zd(o,a);o=zs(o,o.next),l=zs(l,l.next),xo(o,t,e,n,s,r,0),xo(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function km(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Xd(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push($m(c))}s.sort(Gm);for(let r=0;r<s.length;r++)e=Vm(s[r],e);return e}function Gm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Vm(i,t){let e=Wm(i,t);if(!e)return t;let n=Zd(e,i);return zs(n,n.next),zs(e,e.next)}function Wm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(wr(i,e))return e;do{if(wr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Yd(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);_o(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&qm(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function qm(i,t){return je(i.prev,i,t.prev)<0&&je(t.next,i,i.next)<0}function Xm(i,t,e,n){let s=i;do s.z===0&&(s.z=nh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ym(s)}function Ym(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function nh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function $m(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Yd(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Jr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Yd(i,t,e,n,s,r,o,a)}function Zm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Jm(i,t)&&(_o(i,t)&&_o(t,i)&&Km(i,t)&&(je(i.prev,i,t.prev)||je(i,t.prev,t))||wr(i,t)&&je(i.prev,i,i.next)>0&&je(t.prev,t,t.next)>0)}function je(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function wr(i,t){return i.x===t.x&&i.y===t.y}function $d(i,t,e,n){let s=La(je(i,t,e)),r=La(je(i,t,n)),o=La(je(e,n,i)),a=La(je(e,n,t));return!!(s!==r&&o!==a||s===0&&Ia(i,e,t)||r===0&&Ia(i,n,t)||o===0&&Ia(e,i,n)||a===0&&Ia(e,t,n))}function Ia(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function La(i){return i>0?1:i<0?-1:0}function Jm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&$d(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function _o(i,t){return je(i.prev,i,i.next)<0?je(i,t,i.next)>=0&&je(i,i.prev,t)>=0:je(i,t,i.prev)<0||je(i,i.next,t)<0}function Km(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Zd(i,t){let e=ih(i.i,i.x,i.y),n=ih(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ju(i,t,e,n){let s=ih(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function vo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ih(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function jm(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var sh=class{static triangulate(t,e,n=2){return Fm(t,e,n)}},$n=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Ku(t),ju(n,t);let o=t.length;e.forEach(Ku);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,ju(n,e[l]);let a=sh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Ku(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ju(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var _n=class i extends ze{constructor(t=new ln([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new re(s,3)),this.setAttribute("uv",new re(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:Qm,S,y=!1,b,E,_,M;if(g){S=g.getSpacedPoints(h),y=!0,f=!1;let N=g.isCatmullRomCurve3?g.closed:!1;b=g.computeFrenetFrames(h,N),E=new F,_=new F,M=new F}f||(m=0,d=0,p=0,v=0);let R=a.extractPoints(c),A=R.shape,I=R.holes;if(!$n.isClockWise(A)){A=A.reverse();for(let N=0,J=I.length;N<J;N++){let tt=I[N];$n.isClockWise(tt)&&(I[N]=tt.reverse())}}function z(N){let tt=10000000000000001e-36,at=N[0];for(let ut=1;ut<=N.length;ut++){let Ot=ut%N.length,et=N[Ot],Lt=et.x-at.x,Et=et.y-at.y,Nt=Lt*Lt+Et*Et,k=Math.max(Math.abs(et.x),Math.abs(et.y),Math.abs(at.x),Math.abs(at.y)),ue=tt*k*k;if(Nt<=ue){N.splice(Ot,1),ut--;continue}at=et}}z(A),I.forEach(z);let P=I.length,L=A;for(let N=0;N<P;N++){let J=I[N];A=A.concat(J)}function V(N,J,tt){return J||ce("ExtrudeGeometry: vec does not exist"),N.clone().addScaledVector(J,tt)}let D=A.length;function j(N,J,tt){let at,ut,Ot,et=N.x-J.x,Lt=N.y-J.y,Et=tt.x-N.x,Nt=tt.y-N.y,k=et*et+Lt*Lt,ue=et*Nt-Lt*Et;if(Math.abs(ue)>Number.EPSILON){let ne=Math.sqrt(k),oe=Math.sqrt(Et*Et+Nt*Nt),At=J.x-Lt/ne,le=J.y+et/ne,Gt=tt.x-Nt/oe,Yt=tt.y+Et/oe,C=((Gt-At)*Nt-(Yt-le)*Et)/(et*Nt-Lt*Et);at=At+et*C-N.x,ut=le+Lt*C-N.y;let T=at*at+ut*ut;if(T<=2)return new pt(at,ut);Ot=Math.sqrt(T/2)}else{let ne=!1;et>Number.EPSILON?Et>Number.EPSILON&&(ne=!0):et<-Number.EPSILON?Et<-Number.EPSILON&&(ne=!0):Math.sign(Lt)===Math.sign(Nt)&&(ne=!0),ne?(at=-Lt,ut=et,Ot=Math.sqrt(k)):(at=et,ut=Lt,Ot=Math.sqrt(k/2))}return new pt(at/Ot,ut/Ot)}let q=[];for(let N=0,J=L.length,tt=J-1,at=N+1;N<J;N++,tt++,at++)tt===J&&(tt=0),at===J&&(at=0),q[N]=j(L[N],L[tt],L[at]);let W=[],Z,st=q.concat();for(let N=0,J=P;N<J;N++){let tt=I[N];Z=[];for(let at=0,ut=tt.length,Ot=ut-1,et=at+1;at<ut;at++,Ot++,et++)Ot===ut&&(Ot=0),et===ut&&(et=0),Z[at]=j(tt[at],tt[Ot],tt[et]);W.push(Z),st=st.concat(Z)}let It;if(m===0)It=$n.triangulateShape(L,I);else{let N=[],J=[];for(let tt=0;tt<m;tt++){let at=tt/m,ut=d*Math.cos(at*Math.PI/2),Ot=p*Math.sin(at*Math.PI/2)+v;for(let et=0,Lt=L.length;et<Lt;et++){let Et=V(L[et],q[et],Ot);Mt(Et.x,Et.y,-ut),at===0&&N.push(Et)}for(let et=0,Lt=P;et<Lt;et++){let Et=I[et];Z=W[et];let Nt=[];for(let k=0,ue=Et.length;k<ue;k++){let ne=V(Et[k],Z[k],Ot);Mt(ne.x,ne.y,-ut),at===0&&Nt.push(ne)}at===0&&J.push(Nt)}}It=$n.triangulateShape(N,J)}let Q=It.length,vt=p+v;for(let N=0;N<D;N++){let J=f?V(A[N],st[N],vt):A[N];y?(_.copy(b.normals[0]).multiplyScalar(J.x),E.copy(b.binormals[0]).multiplyScalar(J.y),M.copy(S[0]).add(_).add(E),Mt(M.x,M.y,M.z)):Mt(J.x,J.y,0)}for(let N=1;N<=h;N++)for(let J=0;J<D;J++){let tt=f?V(A[J],st[J],vt):A[J];y?(_.copy(b.normals[N]).multiplyScalar(tt.x),E.copy(b.binormals[N]).multiplyScalar(tt.y),M.copy(S[N]).add(_).add(E),Mt(M.x,M.y,M.z)):Mt(tt.x,tt.y,u/h*N)}for(let N=m-1;N>=0;N--){let J=N/m,tt=d*Math.cos(J*Math.PI/2),at=p*Math.sin(J*Math.PI/2)+v;for(let ut=0,Ot=L.length;ut<Ot;ut++){let et=V(L[ut],q[ut],at);Mt(et.x,et.y,u+tt)}for(let ut=0,Ot=I.length;ut<Ot;ut++){let et=I[ut];Z=W[ut];for(let Lt=0,Et=et.length;Lt<Et;Lt++){let Nt=V(et[Lt],Z[Lt],at);y?Mt(Nt.x,Nt.y+S[h-1].y,S[h-1].x+tt):Mt(Nt.x,Nt.y,u+tt)}}}Tt(),zt();function Tt(){let N=s.length/3;if(f){let J=0,tt=D*J;for(let at=0;at<Q;at++){let ut=It[at];he(ut[2]+tt,ut[1]+tt,ut[0]+tt)}J=h+m*2,tt=D*J;for(let at=0;at<Q;at++){let ut=It[at];he(ut[0]+tt,ut[1]+tt,ut[2]+tt)}}else{for(let J=0;J<Q;J++){let tt=It[J];he(tt[2],tt[1],tt[0])}for(let J=0;J<Q;J++){let tt=It[J];he(tt[0]+D*h,tt[1]+D*h,tt[2]+D*h)}}n.addGroup(N,s.length/3-N,0)}function zt(){let N=s.length/3,J=0;ht(L,J),J+=L.length;for(let tt=0,at=I.length;tt<at;tt++){let ut=I[tt];ht(ut,J),J+=ut.length}n.addGroup(N,s.length/3-N,1)}function ht(N,J){let tt=N.length;for(;--tt>=0;){let at=tt,ut=tt-1;ut<0&&(ut=N.length-1);for(let Ot=0,et=h+m*2;Ot<et;Ot++){let Lt=D*Ot,Et=D*(Ot+1),Nt=J+at+Lt,k=J+ut+Lt,ue=J+ut+Et,ne=J+at+Et;qt(Nt,k,ue,ne)}}}function Mt(N,J,tt){l.push(N),l.push(J),l.push(tt)}function he(N,J,tt){ee(N),ee(J),ee(tt);let at=s.length/3,ut=x.generateTopUV(n,s,at-3,at-2,at-1);te(ut[0]),te(ut[1]),te(ut[2])}function qt(N,J,tt,at){ee(N),ee(J),ee(at),ee(J),ee(tt),ee(at);let ut=s.length/3,Ot=x.generateSideWallUV(n,s,ut-6,ut-3,ut-2,ut-1);te(Ot[0]),te(Ot[1]),te(Ot[3]),te(Ot[1]),te(Ot[2]),te(Ot[3])}function ee(N){s.push(l[N*3+0]),s.push(l[N*3+1]),s.push(l[N*3+2])}function te(N){r.push(N.x),r.push(N.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return t0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new nl[s.type]().fromJSON(s)),new i(n,t.options)}},Qm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new pt(r,o),new pt(a,l),new pt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],p=t[s*3+2],v=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new pt(o,1-l),new pt(c,1-u),new pt(f,1-p),new pt(v,1-g)]:[new pt(a,1-l),new pt(h,1-u),new pt(d,1-p),new pt(m,1-g)]}};function t0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var yo=class i extends ja{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Di=class i extends ze{constructor(t=[new pt(0,-.5),new pt(.5,0),new pt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Me(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new F,f=new pt,d=new F,p=new F,v=new F,m=0,g=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,g=t[x+1].y-t[x].y,d.x=g*1,d.y=-m,d.z=g*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=t[x+1].x-t[x].x,g=t[x+1].y-t[x].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(p)}for(let x=0;x<=e;x++){let S=n+x*h*s,y=Math.sin(S),b=Math.cos(S);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*y,u.y=t[E].y,u.z=t[E].x*b,o.push(u.x,u.y,u.z),f.x=x/e,f.y=E/(t.length-1),a.push(f.x,f.y);let _=l[3*E+0]*y,M=l[3*E+1],R=l[3*E+0]*b;c.push(_,M,R)}}for(let x=0;x<e;x++)for(let S=0;S<t.length-1;S++){let y=S+x*t.length,b=y,E=y+t.length,_=y+t.length+1,M=y+1;r.push(b,E,M),r.push(_,M,E)}this.setIndex(r),this.setAttribute("position",new re(o,3)),this.setAttribute("uv",new re(a,2)),this.setAttribute("normal",new re(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Re=class i extends ze{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],p=[],v=[],m=[];for(let g=0;g<h;g++){let x=g*f-o;for(let S=0;S<c;S++){let y=S*u-r;p.push(y,-x,0),v.push(0,0,1),m.push(S/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<a;x++){let S=x+c*g,y=x+c*(g+1),b=x+1+c*(g+1),E=x+1+c*g;d.push(S,y,E),d.push(y,b,E)}this.setIndex(d),this.setAttribute("position",new re(p,3)),this.setAttribute("normal",new re(v,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Mo=class i extends ze{constructor(t=new ln([new pt(0,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new re(s,3)),this.setAttribute("normal",new re(r,3)),this.setAttribute("uv",new re(o,2));function c(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,p=f.holes;$n.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let x=p[m];$n.isClockWise(x)===!0&&(p[m]=x.reverse())}let v=$n.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let x=p[m];d=d.concat(x)}for(let m=0,g=d.length;m<g;m++){let x=d[m];s.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let m=0,g=v.length;m<g;m++){let x=v[m],S=x[0]+u,y=x[1]+u,b=x[2]+u;n.push(S,y,b),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return e0(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function e0(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Xe=class i extends ze{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new F,f=new F,d=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){let x=[],S=g/n,y=o+S*a,b=t*Math.cos(y),E=Math.sqrt(t*t-b*b),_=0;g===0&&o===0?_=.5/e:g===n&&l===Math.PI&&(_=-.5/e);for(let M=0;M<=e;M++){let R=M/e,A=s+R*r;u.x=-E*Math.cos(A),u.y=b,u.z=E*Math.sin(A),p.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(R+_,1-S),x.push(c++)}h.push(x)}for(let g=0;g<n;g++)for(let x=0;x<e;x++){let S=h[g][x+1],y=h[g][x],b=h[g+1][x],E=h[g+1][x+1];(g!==0||o>0)&&d.push(S,y,E),(g!==n-1||l<Math.PI)&&d.push(y,b,E)}this.setIndex(d),this.setAttribute("position",new re(p,3)),this.setAttribute("normal",new re(v,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ln=class i extends ze{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new F,d=new F,p=new F;for(let v=0;v<=n;v++){let m=o+v/n*a;for(let g=0;g<=s;g++){let x=g/s*r;d.x=(t+e*Math.cos(m))*Math.cos(x),d.y=(t+e*Math.cos(m))*Math.sin(x),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),f.x=t*Math.cos(x),f.y=t*Math.sin(x),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){let g=(s+1)*v+m-1,x=(s+1)*(v-1)+m-1,S=(s+1)*(v-1)+m,y=(s+1)*v+m;l.push(g,x,y),l.push(x,S,y)}this.setIndex(l),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Mi=class i extends ze{constructor(t=new Bs(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new F,l=new F,c=new pt,h=new F,u=[],f=[],d=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new re(u,3)),this.setAttribute("normal",new re(f,3)),this.setAttribute("uv",new re(d,2));function v(){for(let S=0;S<e;S++)m(S);m(r===!1?e:0),x(),g()}function m(S){h=t.getPointAt(S/e,h);let y=o.normals[S],b=o.binormals[S];for(let E=0;E<=s;E++){let _=E/s*Math.PI*2,M=Math.sin(_),R=-Math.cos(_);l.x=R*y.x+M*b.x,l.y=R*y.y+M*b.y,l.z=R*y.z+M*b.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function g(){for(let S=1;S<=e;S++)for(let y=1;y<=s;y++){let b=(s+1)*(S-1)+(y-1),E=(s+1)*S+(y-1),_=(s+1)*S+y,M=(s+1)*(S-1)+y;p.push(b,E,M),p.push(E,_,M)}}function x(){for(let S=0;S<=e;S++)for(let y=0;y<=s;y++)c.x=S/e,c.y=y/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new nl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var So=class extends Ni{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ht(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function Ys(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Qu(s))s.isRenderTargetTexture?(ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Qu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Nn(i){let t={};for(let e=0;e<i.length;e++){let n=Ys(i[e]);for(let s in n)t[s]=n[s]}return t}function Qu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function n0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function zh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ee.workingColorSpace}var Jd={clone:Ys,merge:Nn},i0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,s0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,cn=class extends Ni{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=i0,this.fragmentShader=s0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ys(t.uniforms),this.uniformsGroups=n0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ht().setHex(s.value);break;case"v2":this.uniforms[n].value=new pt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ue().fromArray(s.value);break;case"m3":this.uniforms[n].value=new pe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new we().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},sl=class extends cn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},He=class extends Ni{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bo,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},tn=class extends He{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Me(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ht(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ht(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ht(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Ds('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Ds('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var bo=class extends Ni{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bo,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=yl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},rl=class extends Ni{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ol=class extends Ni{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function cr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Na(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ms=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},al=class extends ms{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qc,endingEnd:Qc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case th:r=t,a=2*e-n;break;case eh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case th:o=t,l=2*n-e;break;case eh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),v=p*p,m=v*p,g=-f*m+2*f*v-f*p,x=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*p+1,S=(-1-d)*m+(1.5+d)*v+.5*p,y=d*m-d*v;for(let b=0;b!==a;++b)r[b]=g*o[h+b]+x*o[c+b]+S*o[l+b]+y*o[u+b];return r}},ll=class extends ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},cl=class extends ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},hl=class extends ms{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(s-e),v=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*p;return r}let f=a*2,d=t-1;for(let p=0;p!==a;++p){let v=o[c+p],m=o[l+p],g=d*f+p*2,x=u[g],S=u[g+1],y=t*f+p*2,b=h[y],E=h[y+1],_=o0(n,e,x,b,s);r[p]=Kd(_,v,S,E,m)}return r}};function Kd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function r0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function o0(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Kd(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=r0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Jn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=cr(e,this.TimeBufferType),this.values=cr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:cr(t.times,Array),values:cr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Na(t.settings)&&(n.settings={inTangents:cr(t.settings.inTangents,Array),outTangents:cr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ll(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new hl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case eo:e=this.InterpolantFactoryMethodDiscrete;break;case Xa:e=this.InterpolantFactoryMethodLinear;break;case Fa:e=this.InterpolantFactoryMethodSmooth;break;case jc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ie("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return eo;case this.InterpolantFactoryMethodLinear:return Xa;case this.InterpolantFactoryMethodSmooth:return Fa;case this.InterpolantFactoryMethodBezier:return jc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Na(this.settings)&&(td(this.settings.inTangents,t),td(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Na(this.settings)&&(ed(this.settings.inTangents,t),ed(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ce("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ce("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ce("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ce("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&$p(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ce("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Fa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let v=e[u+p];if(v!==e[f+p]||v!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Na(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function td(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function ed(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Jn.prototype.ValueTypeName="";Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=Xa;var gs=class extends Jn{constructor(t,e,n){super(t,e,n)}};gs.prototype.ValueTypeName="bool";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=eo;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var ul=class extends Jn{constructor(t,e,n,s){super(t,e,n,s)}};ul.prototype.ValueTypeName="color";var dl=class extends Jn{constructor(t,e,n,s){super(t,e,n,s)}};dl.prototype.ValueTypeName="number";var fl=class extends ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Hn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Eo=class extends Jn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new fl(this.times,this.values,this.getValueSize(),t)}};Eo.prototype.ValueTypeName="quaternion";Eo.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends Jn{constructor(t,e,n){super(t,e,n)}};xs.prototype.ValueTypeName="string";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=eo;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var pl=class extends Jn{constructor(t,e,n,s){super(t,e,n,s)}};pl.prototype.ValueTypeName="vector";var pr={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(nd(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!nd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function nd(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var ml=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},jd=new ml,ji=class{constructor(t){this.manager=t!==void 0?t:jd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ji.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zi={},rh=class extends Error{constructor(t,e){super(t),this.response=e}},wo=class extends ji{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=pr.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(Zi[t]!==void 0){Zi[t].push({onLoad:e,onProgress:n,onError:s});return}Zi[t]=[],Zi[t].push({onLoad:e,onProgress:n,onError:s});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&ie("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Zi[t],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,v=0,m=new ReadableStream({start(g){x();function x(){u.read().then(({done:S,value:y})=>{if(S)g.close();else{v+=y.byteLength;let b=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:d});for(let E=0,_=h.length;E<_;E++){let M=h[E];M.onProgress&&M.onProgress(b)}g.enqueue(y),x()}},S=>{g.error(S)})}}});return new Response(m)}else throw new rh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{pr.add(`file:${t}`,c);let h=Zi[t];delete Zi[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Zi[t];if(h===void 0)throw this.manager.itemError(t),c;delete Zi[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var hr=new WeakMap,gl=class extends ji{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=pr.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=hr.get(o);u===void 0&&(u=[],hr.set(o,u)),u.push({onLoad:e,onError:s})}return o}let a=xr("img");function l(){h(),e&&e(this);let u=hr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}hr.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),pr.remove(`image:${t}`);let f=hr.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(u)}hr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),pr.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var Hs=class extends ji{constructor(t){super(t)}load(t,e,n,s){let r=new Pn,o=new gl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},To=class extends In{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ao=class extends To{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Kc=new we,id=new F,sd=new F,xl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.mapType=kn,this.map=null,this.mapPass=null,this.matrix=new we,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ps,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new Ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;id.setFromMatrixPosition(t.matrixWorld),e.position.copy(id),sd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(sd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Kc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Kc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===gr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Kc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Da=new F,Ua=new Hn,Ci=new F,Ro=class extends In{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Da,Ua,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Da,Ua,Ci.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Da,Ua,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Da,Ua,Ci.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},hs=new F,rd=new pt,od=new pt,dn=class extends Ro{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=vr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Kr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vr*2*Math.atan(Math.tan(Kr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(hs.x,hs.y).multiplyScalar(-t/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hs.x,hs.y).multiplyScalar(-t/hs.z)}getViewSize(t,e){return this.getViewBounds(t,rd,od),e.subVectors(od,rd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Kr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ks=class extends Ro{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},oh=class extends xl{constructor(){super(new ks(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gs=class extends To{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.target=new In,this.shadow=new oh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ur=-90,dr=1,Tr=class extends In{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(ur,dr,t,e);s.layers=this.layers,this.add(s);let r=new dn(ur,dr,t,e);r.layers=this.layers,this.add(r);let o=new dn(ur,dr,t,e);o.layers=this.layers,this.add(o);let a=new dn(ur,dr,t,e);a.layers=this.layers,this.add(a);let l=new dn(ur,dr,t,e);l.layers=this.layers,this.add(l);let c=new dn(ur,dr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ii)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===gr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},_l=class extends dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Hh="\\[\\]\\.:\\/",a0=new RegExp("["+Hh+"]","g"),kh="[^"+Hh+"]",l0="[^"+Hh.replace("\\.","")+"]",c0=/((?:WC+[\/:])*)/.source.replace("WC",kh),h0=/(WCOD+)?/.source.replace("WCOD",l0),u0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kh),d0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kh),f0=new RegExp("^"+c0+h0+u0+d0+"$"),p0=["material","materials","bones","map"],ah=class{constructor(t,e,n){let s=n||qe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},qe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(a0,"")}static parseTrackName(t){let e=f0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);p0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ie("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ce("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ce("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ce("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ce("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ce("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ce("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qe.Composite=ah;qe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qe.prototype.GetterByBindingType=[qe.prototype._getValue_direct,qe.prototype._getValue_array,qe.prototype._getValue_arrayElement,qe.prototype._getValue_toArray];qe.prototype.SetterByBindingTypeAndVersioning=[[qe.prototype._setValue_direct,qe.prototype._setValue_direct_setNeedsUpdate,qe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_array,qe.prototype._setValue_array_setNeedsUpdate,qe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_arrayElement,qe.prototype._setValue_arrayElement_setNeedsUpdate,qe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_fromArray,qe.prototype._setValue_fromArray_setNeedsUpdate,qe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ty=new Float32Array(1);var lh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}},ad=new pt,vl=class{constructor(t=new pt(1/0,1/0),e=new pt(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ad.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ad).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}};var Co=class{constructor(){this.type="ShapePath",this.color=new Ht,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(t,e){return this.currentPath=new yi,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,s){return this.currentPath.quadraticCurveTo(t,e,n,s),this}bezierCurveTo(t,e,n,s,r,o){return this.currentPath.bezierCurveTo(t,e,n,s,r,o),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(){function t(l,c){let h=!1,u=c.length;for(let f=0,d=u-1;f<u;d=f++){let p=c[f],v=c[d];p.y>l.y!=v.y>l.y&&l.x<(v.x-p.x)*(l.y-p.y)/(v.y-p.y)+p.x&&(h=!h)}return h}function e(l,c){let h=c.getCenter(new pt);if(t(h,l))return h;let u=h.y,f=[],d=l.length;for(let p=0;p<d;p++){let v=l[p],m=l[(p+1)%d];if(v.y>u!=m.y>u){let g=v.x+(u-v.y)*(m.x-v.x)/(m.y-v.y);f.push(g)}}return f.length>1&&(f.sort((p,v)=>p-v),h.x=(f[0]+f[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(ie('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let s=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=$n.area(c);if(h===0)continue;let u=new vl;for(let f=0;f<c.length;f++)u.expandByPoint(c[f]);r.push({subPath:l,points:c,boundingBox:u,interiorPoint:e(c,u),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let u=l-1;u>=0;u--){let f=r[u];if(f.boundingBox.containsBox(c.boundingBox)&&t(c.interiorPoint,f.points)){c.container=f.exclude?f.container:f,h=f.winding,c.winding+=h;break}}s(c.winding)===s(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let o=[],a=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new ln;c.curves=l.subPath.curves,o.push(c),a.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=a.get(l.container);if(!c)continue;let h=new yi;h.curves=l.subPath.curves,c.holes.push(h)}return o}};function Gh(i,t,e,n){let s=m0(n);switch(e){case Rh:return i*t;case Al:return i*t/s.components*s.byteLength;case Rl:return i*t/s.components*s.byteLength;case vs:return i*t*2/s.components*s.byteLength;case Cl:return i*t*2/s.components*s.byteLength;case Ch:return i*t*3/s.components*s.byteLength;case Si:return i*t*4/s.components*s.byteLength;case Pl:return i*t*4/s.components*s.byteLength;case Lo:case No:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Do:case Uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ll:case Dl:return Math.max(i,16)*Math.max(t,8)/4;case Il:case Nl:return Math.max(i,8)*Math.max(t,8)/2;case Ul:case Fl:case Bl:case zl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ol:case Fo:case Hl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case kl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Gl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Vl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ql:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Xl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Yl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case $l:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Zl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Kl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case jl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ql:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case tc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ec:case nc:case ic:return Math.ceil(i/4)*Math.ceil(t/4)*16;case sc:case rc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Oo:case oc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function m0(i){switch(i){case kn:case Eh:return{byteLength:1,components:1};case Ir:case wh:case ti:return{byteLength:2,components:1};case wl:case Tl:return{byteLength:2,components:4};case Qn:case El:case li:return{byteLength:4,components:1};case Th:case Ah:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Mf(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function S0(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],v=u[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let v=u[d];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var b0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,E0=`#ifdef USE_ALPHAHASH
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
#endif`,w0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,T0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,A0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,R0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,C0=`#ifdef USE_AOMAP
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
#endif`,P0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,I0=`#ifdef USE_BATCHING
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
#endif`,L0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,N0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,D0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,U0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,F0=`#ifdef USE_IRIDESCENCE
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
#endif`,O0=`#ifdef USE_BUMPMAP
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
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,H0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,G0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,V0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,W0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,q0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,X0=`#define PI 3.141592653589793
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
} // validated`,Y0=`vec3 transformedNormal = objectNormal;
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
#endif`,$0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Z0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,J0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,K0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,j0="gl_FragColor = linearToOutputTexel( gl_FragColor );",Q0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tg=`#ifdef USE_ENVMAP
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
#endif`,eg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ng=`#ifdef USE_ENVMAP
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
#endif`,ig=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sg=`#ifdef USE_ENVMAP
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
#endif`,rg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,og=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ag=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cg=`#ifdef USE_GRADIENTMAP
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
}`,hg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ug=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,pg=`#ifdef USE_ENVMAP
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
#endif`,mg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vg=`PhysicalMaterial material;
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
#endif`,yg=`uniform sampler2D dfgLUT;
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
}`,Mg=`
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
#endif`,Sg=`#if defined( RE_IndirectDiffuse )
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
#endif`,bg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Eg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,wg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ag=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ig=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lg=`#if defined( USE_POINTS_UV )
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
#endif`,Ng=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ug=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Og=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bg=`#ifdef USE_MORPHTARGETS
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
#endif`,zg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,kg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qg=`#ifdef USE_NORMALMAP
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
#endif`,Xg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$g=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,t1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,e1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,n1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,i1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,s1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,r1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,o1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,a1=`float getShadowMask() {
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
}`,l1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,c1=`#ifdef USE_SKINNING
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
#endif`,h1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,u1=`#ifdef USE_SKINNING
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
#endif`,d1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,f1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,p1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,m1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,g1=`#ifdef USE_TRANSMISSION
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
#endif`,x1=`#ifdef USE_TRANSMISSION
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
#endif`,_1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,S1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,b1=`uniform sampler2D t2D;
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
}`,E1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w1=`uniform float backgroundBlurriness;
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
}`,T1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R1=`#include <common>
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
}`,C1=`#if DEPTH_PACKING == 3200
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
}`,P1=`#define DISTANCE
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
}`,I1=`#define DISTANCE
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
}`,L1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,N1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D1=`uniform float scale;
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
}`,U1=`uniform vec3 diffuse;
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
}`,F1=`#include <common>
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
}`,O1=`uniform vec3 diffuse;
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
}`,B1=`#define LAMBERT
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
}`,z1=`#define LAMBERT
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
}`,H1=`#define MATCAP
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
}`,k1=`#define MATCAP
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
}`,G1=`#define NORMAL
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
}`,V1=`#define NORMAL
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
}`,W1=`#define PHONG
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
}`,q1=`#define PHONG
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
}`,X1=`#define STANDARD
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
}`,Y1=`#define STANDARD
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
}`,$1=`#define TOON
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
}`,Z1=`#define TOON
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
}`,J1=`uniform float size;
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
}`,K1=`uniform vec3 diffuse;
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
}`,j1=`#include <common>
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
}`,Q1=`uniform vec3 color;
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
}`,tx=`uniform float rotation;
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
}`,ex=`uniform vec3 diffuse;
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
}`,xe={alphahash_fragment:b0,alphahash_pars_fragment:E0,alphamap_fragment:w0,alphamap_pars_fragment:T0,alphatest_fragment:A0,alphatest_pars_fragment:R0,aomap_fragment:C0,aomap_pars_fragment:P0,batching_pars_vertex:I0,batching_vertex:L0,begin_vertex:N0,beginnormal_vertex:D0,bsdfs:U0,iridescence_fragment:F0,bumpmap_pars_fragment:O0,clipping_planes_fragment:B0,clipping_planes_pars_fragment:z0,clipping_planes_pars_vertex:H0,clipping_planes_vertex:k0,color_fragment:G0,color_pars_fragment:V0,color_pars_vertex:W0,color_vertex:q0,common:X0,defaultnormal_vertex:Y0,displacementmap_pars_vertex:$0,displacementmap_vertex:Z0,emissivemap_fragment:J0,emissivemap_pars_fragment:K0,colorspace_fragment:j0,colorspace_pars_fragment:Q0,envmap_fragment:tg,envmap_common_pars_fragment:eg,envmap_pars_fragment:ng,envmap_pars_vertex:ig,envmap_physical_pars_fragment:pg,envmap_vertex:sg,fog_vertex:rg,fog_pars_vertex:og,fog_fragment:ag,fog_pars_fragment:lg,gradientmap_pars_fragment:cg,lightmap_pars_fragment:hg,lights_lambert_fragment:ug,lights_lambert_pars_fragment:dg,lights_pars_begin:fg,lights_toon_fragment:mg,lights_toon_pars_fragment:gg,lights_phong_fragment:xg,lights_phong_pars_fragment:_g,lights_physical_fragment:vg,lights_physical_pars_fragment:yg,lights_fragment_begin:Mg,lights_fragment_maps:Sg,lights_fragment_end:bg,lightprobes_pars_fragment:Eg,logdepthbuf_fragment:wg,logdepthbuf_pars_fragment:Tg,logdepthbuf_pars_vertex:Ag,logdepthbuf_vertex:Rg,map_fragment:Cg,map_pars_fragment:Pg,map_particle_fragment:Ig,map_particle_pars_fragment:Lg,metalnessmap_fragment:Ng,metalnessmap_pars_fragment:Dg,morphinstance_vertex:Ug,morphcolor_vertex:Fg,morphnormal_vertex:Og,morphtarget_pars_vertex:Bg,morphtarget_vertex:zg,normal_fragment_begin:Hg,normal_fragment_maps:kg,normal_pars_fragment:Gg,normal_pars_vertex:Vg,normal_vertex:Wg,normalmap_pars_fragment:qg,clearcoat_normal_fragment_begin:Xg,clearcoat_normal_fragment_maps:Yg,clearcoat_pars_fragment:$g,iridescence_pars_fragment:Zg,opaque_fragment:Jg,packing:Kg,premultiplied_alpha_fragment:jg,project_vertex:Qg,dithering_fragment:t1,dithering_pars_fragment:e1,roughnessmap_fragment:n1,roughnessmap_pars_fragment:i1,shadowmap_pars_fragment:s1,shadowmap_pars_vertex:r1,shadowmap_vertex:o1,shadowmask_pars_fragment:a1,skinbase_vertex:l1,skinning_pars_vertex:c1,skinning_vertex:h1,skinnormal_vertex:u1,specularmap_fragment:d1,specularmap_pars_fragment:f1,tonemapping_fragment:p1,tonemapping_pars_fragment:m1,transmission_fragment:g1,transmission_pars_fragment:x1,uv_pars_fragment:_1,uv_pars_vertex:v1,uv_vertex:y1,worldpos_vertex:M1,background_vert:S1,background_frag:b1,backgroundCube_vert:E1,backgroundCube_frag:w1,cube_vert:T1,cube_frag:A1,depth_vert:R1,depth_frag:C1,distance_vert:P1,distance_frag:I1,equirect_vert:L1,equirect_frag:N1,linedashed_vert:D1,linedashed_frag:U1,meshbasic_vert:F1,meshbasic_frag:O1,meshlambert_vert:B1,meshlambert_frag:z1,meshmatcap_vert:H1,meshmatcap_frag:k1,meshnormal_vert:G1,meshnormal_frag:V1,meshphong_vert:W1,meshphong_frag:q1,meshphysical_vert:X1,meshphysical_frag:Y1,meshtoon_vert:$1,meshtoon_frag:Z1,points_vert:J1,points_frag:K1,shadow_vert:j1,shadow_frag:Q1,sprite_vert:tx,sprite_frag:ex},Wt={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pe}},envmap:{envMap:{value:null},envMapRotation:{value:new pe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pe},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0},uvTransform:{value:new pe}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}}},Fi={basic:{uniforms:Nn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:Nn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new Ht(0)},envMapIntensity:{value:1}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:Nn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:Nn([Wt.common,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.roughnessmap,Wt.metalnessmap,Wt.fog,Wt.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:Nn([Wt.common,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.gradientmap,Wt.fog,Wt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:Nn([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:Nn([Wt.points,Wt.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:Nn([Wt.common,Wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:Nn([Wt.common,Wt.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:Nn([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:Nn([Wt.sprite,Wt.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pe}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distance:{uniforms:Nn([Wt.common,Wt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distance_vert,fragmentShader:xe.distance_frag},shadow:{uniforms:Nn([Wt.lights,Wt.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};Fi.physical={uniforms:Nn([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pe},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new pe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pe},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pe},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pe},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pe},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pe}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};var ac={r:0,b:0,g:0},nx=new we,Sf=new pe;Sf.set(-1,0,0,0,1,0,0,0,1);function ix(i,t,e,n,s,r){let o=new Ht(0),a=s===!0?0:1,l,c,h=null,u=0,f=null;function d(x){let S=x.isScene===!0?x.background:null;if(S&&S.isTexture){let y=x.backgroundBlurriness>0;S=t.get(S,y)}return S}function p(x){let S=!1,y=d(x);y===null?m(o,a):y&&y.isColor&&(m(y,1),S=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(x,S){let y=d(S);y&&y.isCubeTexture?(c===void 0&&(c=new ae(new nn(1,1,1),new cn({name:"BackgroundCubeMaterial",uniforms:Ys(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,E,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(nx.makeRotationFromEuler(S.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Sf),c.material.toneMapped=Ee.getTransfer(y.colorSpace)!==Fe,(h!==y||u!==y.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,f=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new ae(new Re(2,2),new cn({name:"BackgroundMaterial",uniforms:Ys(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Ee.getTransfer(y.colorSpace)!==Fe,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,f=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,S){x.getRGB(ac,zh(i)),e.buffers.color.setClear(ac.r,ac.g,ac.b,S,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,S=1){o.set(x),a=S,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,m(o,a)},render:p,addToRenderList:v,dispose:g}}function sx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(I,O,z,P,L){let V=!1,D=u(I,P,z,O);r!==D&&(r=D,c(r.object)),V=d(I,P,z,L),V&&p(I,P,z,L),L!==null&&t.update(L,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,y(I,O,z,P),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function u(I,O,z,P){let L=P.wireframe===!0,V=n[O.id];V===void 0&&(V={},n[O.id]=V);let D=I.isInstancedMesh===!0?I.id:0,j=V[D];j===void 0&&(j={},V[D]=j);let q=j[z.id];q===void 0&&(q={},j[z.id]=q);let W=q[L];return W===void 0&&(W=f(l()),q[L]=W),W}function f(I){let O=[],z=[],P=[];for(let L=0;L<e;L++)O[L]=0,z[L]=0,P[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:z,attributeDivisors:P,object:I,attributes:{},index:null}}function d(I,O,z,P){let L=r.attributes,V=O.attributes,D=0,j=z.getAttributes();for(let q in j)if(j[q].location>=0){let Z=L[q],st=V[q];if(st===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(st=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(st=I.instanceColor)),Z===void 0||Z.attribute!==st||st&&Z.data!==st.data)return!0;D++}return r.attributesNum!==D||r.index!==P}function p(I,O,z,P){let L={},V=O.attributes,D=0,j=z.getAttributes();for(let q in j)if(j[q].location>=0){let Z=V[q];Z===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(Z=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(Z=I.instanceColor));let st={};st.attribute=Z,Z&&Z.data&&(st.data=Z.data),L[q]=st,D++}r.attributes=L,r.attributesNum=D,r.index=P}function v(){let I=r.newAttributes;for(let O=0,z=I.length;O<z;O++)I[O]=0}function m(I){g(I,0)}function g(I,O){let z=r.newAttributes,P=r.enabledAttributes,L=r.attributeDivisors;z[I]=1,P[I]===0&&(i.enableVertexAttribArray(I),P[I]=1),L[I]!==O&&(i.vertexAttribDivisor(I,O),L[I]=O)}function x(){let I=r.newAttributes,O=r.enabledAttributes;for(let z=0,P=O.length;z<P;z++)O[z]!==I[z]&&(i.disableVertexAttribArray(z),O[z]=0)}function S(I,O,z,P,L,V,D){D===!0?i.vertexAttribIPointer(I,O,z,L,V):i.vertexAttribPointer(I,O,z,P,L,V)}function y(I,O,z,P){v();let L=P.attributes,V=z.getAttributes(),D=O.defaultAttributeValues;for(let j in V){let q=V[j];if(q.location>=0){let W=L[j];if(W===void 0&&(j==="instanceMatrix"&&I.instanceMatrix&&(W=I.instanceMatrix),j==="instanceColor"&&I.instanceColor&&(W=I.instanceColor)),W!==void 0){let Z=W.normalized,st=W.itemSize,It=t.get(W);if(It===void 0)continue;let Q=It.buffer,vt=It.type,Tt=It.bytesPerElement,zt=vt===i.INT||vt===i.UNSIGNED_INT||W.gpuType===El;if(W.isInterleavedBufferAttribute){let ht=W.data,Mt=ht.isInterleavedBuffer===!0?ht.stride:ht.itemSize,he=W.offset;if(ht.isInstancedInterleavedBuffer||ht.isInstancedBufferAttribute){for(let qt=0;qt<q.locationSize;qt++)g(q.location+qt,ht.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let qt=0;qt<q.locationSize;qt++)m(q.location+qt);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let qt=0;qt<q.locationSize;qt++)S(q.location+qt,st/q.locationSize,vt,Z,Mt*Tt,(he+st/q.locationSize*qt)*Tt,zt)}else{if(W.isInstancedBufferAttribute){for(let ht=0;ht<q.locationSize;ht++)g(q.location+ht,W.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let ht=0;ht<q.locationSize;ht++)m(q.location+ht);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let ht=0;ht<q.locationSize;ht++)S(q.location+ht,st/q.locationSize,vt,Z,st*Tt,st/q.locationSize*ht*Tt,zt)}}else if(D!==void 0){let Z=D[j];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(q.location,Z);break;case 3:i.vertexAttrib3fv(q.location,Z);break;case 4:i.vertexAttrib4fv(q.location,Z);break;default:i.vertexAttrib1fv(q.location,Z)}}}}x()}function b(){R();for(let I in n){let O=n[I];for(let z in O){let P=O[z];for(let L in P){let V=P[L];for(let D in V)h(V[D].object),delete V[D];delete P[L]}}delete n[I]}}function E(I){if(n[I.id]===void 0)return;let O=n[I.id];for(let z in O){let P=O[z];for(let L in P){let V=P[L];for(let D in V)h(V[D].object),delete V[D];delete P[L]}}delete n[I.id]}function _(I){for(let O in n){let z=n[O];for(let P in z){let L=z[P];if(L[I.id]===void 0)continue;let V=L[I.id];for(let D in V)h(V[D].object),delete V[D];delete L[I.id]}}}function M(I){for(let O in n){let z=n[O],P=I.isInstancedMesh===!0?I.id:0,L=z[P];if(L!==void 0){for(let V in L){let D=L[V];for(let j in D)h(D[j].object),delete D[j];delete L[V]}delete z[P],Object.keys(z).length===0&&delete n[O]}}}function R(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:A,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function rx(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function ox(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Si&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let M=_===ti&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==kn&&_!==li&&!M&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ie("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:y,maxSamples:b,samples:E}}function ax(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Yn,a=new pe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let x=r?0:n,S=x*4,y=g.clippingState||null;l.value=y,y=h(p,f,S,d);for(let b=0;b!==S;++b)y[b]=e[b];g.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,p!==!0||m===null){let g=d+v*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<g)&&(m=new Float32Array(g));for(let S=0,y=d;S!==v;++S,y+=4)o.copy(u[S]).applyMatrix4(x,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var Go=class extends On{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new co(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new nn(5,5,5),r=new cn({name:"CubemapFromEquirect",uniforms:Ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:Vs});r.uniforms.tEquirect.value=e;let o=new ae(s,r),a=e.minFilter;return e.minFilter===jn&&(e.minFilter=Sn),new Tr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Qd=256,lx=3,cx=20,bf=256,Ef=16,hx=3,ux=new F,dx=new Ht,ys=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Tr(1,10,null),this._boxMesh=new ae(new nn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=ux}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(dx));let m=new Tr(n,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ef(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Qd,Fh(t))}_fromTexture(t,e){t.mapping===Ws||t.mapping===Pr?this._setSize(t.image.length===0?Qd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=tf(t,!1,!1),n=Math.log2(t)-lx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=tf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ws||t.mapping===Pr?(this._cubemapMaterial===null&&(this._cubemapMaterial=nf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ef()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=fx(),this._integrationMaterial=px());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ef);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-hx)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(bf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=mx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function tf(i,t,e){return new Go(i,{minFilter:jn,generateMipmaps:t,type:ti,colorSpace:no,depthBuffer:e})}function Vo(i,t,e){return new cn({name:i,uniforms:t,vertexShader:xe.cube_vert,fragmentShader:e,side:en,blending:Vs,depthTest:!1,depthWrite:!1})}function fx(){return Vo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${bf}u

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
	`)}function px(){return Vo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ef}},`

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
	`)}function mx(){return Vo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${cx}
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
	`)}function ef(){return Vo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function nf(){return Vo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function gx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Ml||d===Sl)if(t.has(f)){let p=t.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let v=new Go(p.height);return v.fromEquirectangularTexture(i,f),t.set(f,v),f.addEventListener("dispose",c),a(v.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===Ml||d===Sl,v=d===Ws||d===Pr;if(p||v){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new ys(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let x=f.image;return p&&x&&x.height>0||v&&x&&l(x)?(n===null&&(n=new ys(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,d){return d===Ml?f.mapping=Ws:d===Sl&&(f.mapping=Pr),f}function l(f){let d=0,p=6;for(let v=0;v<p;v++)f[v]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function xx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ds("WebGLRenderer: "+n+" extension not supported."),s}}}function _x(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function h(p){let v=p.attributes;for(let m in v)t.update(v[m],i.ARRAY_BUFFER)}function u(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let x=v!==null?v.array.length:m.array.length/3-1,S=m.count>=65535?lo:ao,y=new S(Math.ceil(x/3)*6,1),b=y.array;if(v!==null){let _=v.array;g=v.version;for(let M=0,R=0;M<x;M+=3){let A=_[M+0],I=_[M+1],O=_[M+2];b[R++]=A,b[R++]=I,b[R++]=I,b[R++]=O,b[R++]=O,b[R++]=A}}else{g=m.version;for(let _=0,M=0;_<x;_+=3){let R=_+0,A=_+1,I=_+2;b[M++]=R,b[M++]=A,b[M++]=A,b[M++]=I,b[M++]=I,b[M++]=R}}y.version=g;let E=r.get(p);E&&t.remove(E),r.set(p,y)}function f(p){let v=r.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function vx(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*o,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let v=0;for(let m=0;m<d;m++)v+=f[m];e.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function yx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:ce("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Mx(i,t,e){let n=new WeakMap,s=new Ue;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let R=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",R)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],S=0;d===!0&&(S=1),p===!0&&(S=2),v===!0&&(S=3);let y=a.attributes.position.count*S,b=1;y>t.maxTextureSize&&(b=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let E=new Float32Array(y*b*4*u),_=new so(E,y,b,u);_.type=li,_.needsUpdate=!0;let M=S*4;for(let A=0;A<u;A++){let I=m[A],O=g[A],z=x[A],P=y*b*4*A;for(let L=0;L<I.count;L++){let V=L*M;d===!0&&(s.fromBufferAttribute(I,L),E[P+V+0]=s.x,E[P+V+1]=s.y,E[P+V+2]=s.z,E[P+V+3]=0),p===!0&&(s.fromBufferAttribute(O,L),E[P+V+4]=s.x,E[P+V+5]=s.y,E[P+V+6]=s.z,E[P+V+7]=0),v===!0&&(s.fromBufferAttribute(z,L),E[P+V+8]=s.x,E[P+V+9]=s.y,E[P+V+10]=s.z,E[P+V+11]=z.itemSize===4?s.w:1)}}f={count:u,texture:_,size:new pt(y,b)},n.set(a,f),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Sx(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var bx={[gh]:"LINEAR_TONE_MAPPING",[xh]:"REINHARD_TONE_MAPPING",[_h]:"CINEON_TONE_MAPPING",[vh]:"ACES_FILMIC_TONE_MAPPING",[Mh]:"AGX_TONE_MAPPING",[Sh]:"NEUTRAL_TONE_MAPPING",[yh]:"CUSTOM_TONE_MAPPING"};function Ex(i,t,e,n,s,r){let o=new On(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new ze;h.setAttribute("position",new re([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new re([0,2,0,0,2,0],2));let u=new sl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ae(h,u),d=new ks(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,x=null,S=[],y=!1;this.setSize=function(b,E){o.setSize(b,E),a!==null&&a.setSize(b,E),l!==null&&l.setSize(b,E);for(let _=0;_<S.length;_++){let M=S[_];M.setSize&&M.setSize(b,E)}},this.setEffects=function(b){S=b,y=S.length>0&&S[0].isRenderPass===!0;let E=o.width,_=o.height;S.length>0&&a===null&&(a=new On(E,_,{type:ti,depthBuffer:!1,stencilBuffer:!1}),l=new On(E,_,{type:ti,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&S.some(R=>R.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&c===null&&(c=new _i(E,_),r===!0&&(c.format=ts,c.type=qs)),o.dispose(),o.depthTexture=M?c:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let R=0;R<S.length;R++){let A=S[R];A.setSize&&A.setSize(E,_),M&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(b,E){if(m||b.toneMapping===ai&&S.length===0)return!1;if(x=E,E!==null){let _=E.width,M=E.height;(o.width!==_||o.height!==M)&&this.setSize(_,M)}return y===!1&&b.setRenderTarget(o),g=b.toneMapping,b.toneMapping=ai,!0},this.hasRenderPass=function(){return y},this.end=function(b,E){b.toneMapping=g,m=!0;let _=o,M=a;for(let R=0;R<S.length;R++){let A=S[R];A.enabled!==!1&&(A.render(b,M,_,E),A.needsSwap!==!1&&(_=M,M=M===a?l:a))}if(p!==b.outputColorSpace||v!==b.toneMapping){p=b.outputColorSpace,v=b.toneMapping,u.defines={},Ee.getTransfer(p)===Fe&&(u.defines.SRGB_TRANSFER="");let R=bx[v];R&&(u.defines[R]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,b.setRenderTarget(x),b.render(f,d),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var wf=new Pn,Tf=new _i(1,1),Af=new ho(1),Rf=new so,Cf=new Za,Pf=new co,sf=[],rf=[],of=new Float32Array(16),af=new Float32Array(9),lf=new Float32Array(4);function Nr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=sf[s];if(r===void 0&&(r=new Float32Array(s),sf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function fn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function pn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function hc(i,t){let e=rf[t];e===void 0&&(e=new Int32Array(t),rf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function wx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Tx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;i.uniform2fv(this.addr,t),pn(e,t)}}function Ax(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(fn(e,t))return;i.uniform3fv(this.addr,t),pn(e,t)}}function Rx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;i.uniform4fv(this.addr,t),pn(e,t)}}function Cx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),pn(e,t)}else{if(fn(e,n))return;lf.set(n),i.uniformMatrix2fv(this.addr,!1,lf),pn(e,n)}}function Px(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),pn(e,t)}else{if(fn(e,n))return;af.set(n),i.uniformMatrix3fv(this.addr,!1,af),pn(e,n)}}function Ix(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),pn(e,t)}else{if(fn(e,n))return;of.set(n),i.uniformMatrix4fv(this.addr,!1,of),pn(e,n)}}function Lx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Nx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;i.uniform2iv(this.addr,t),pn(e,t)}}function Dx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;i.uniform3iv(this.addr,t),pn(e,t)}}function Ux(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;i.uniform4iv(this.addr,t),pn(e,t)}}function Fx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ox(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;i.uniform2uiv(this.addr,t),pn(e,t)}}function Bx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;i.uniform3uiv(this.addr,t),pn(e,t)}}function zx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;i.uniform4uiv(this.addr,t),pn(e,t)}}function uc(i){return i.version===0&&(i.compareFunction=Lh,i.needsUpdate=!0),i}function Hx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=uc(Tf):r=wf,e.setTexture2D(t||r,s)}function kx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Cf,s)}function Gx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=uc(Af):r=Pf,e.setTextureCube(t||r,s)}function Vx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Rf,s)}function Wx(i){switch(i){case 5126:return wx;case 35664:return Tx;case 35665:return Ax;case 35666:return Rx;case 35674:return Cx;case 35675:return Px;case 35676:return Ix;case 5124:case 35670:return Lx;case 35667:case 35671:return Nx;case 35668:case 35672:return Dx;case 35669:case 35673:return Ux;case 5125:return Fx;case 36294:return Ox;case 36295:return Bx;case 36296:return zx;case 35678:case 36198:case 36298:case 36306:case 35682:return Hx;case 35679:case 36299:case 36307:return kx;case 35680:case 36300:case 36308:case 36293:return Gx;case 36289:case 36303:case 36311:case 36292:return Vx}}function qx(i,t){i.uniform1fv(this.addr,t)}function Xx(i,t){let e=Nr(t,this.size,2);i.uniform2fv(this.addr,e)}function Yx(i,t){let e=Nr(t,this.size,3);i.uniform3fv(this.addr,e)}function $x(i,t){let e=Nr(t,this.size,4);i.uniform4fv(this.addr,e)}function Zx(i,t){let e=Nr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Jx(i,t){let e=Nr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Kx(i,t){let e=Nr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function jx(i,t){i.uniform1iv(this.addr,t)}function Qx(i,t){i.uniform2iv(this.addr,t)}function t_(i,t){i.uniform3iv(this.addr,t)}function e_(i,t){i.uniform4iv(this.addr,t)}function n_(i,t){i.uniform1uiv(this.addr,t)}function i_(i,t){i.uniform2uiv(this.addr,t)}function s_(i,t){i.uniform3uiv(this.addr,t)}function r_(i,t){i.uniform4uiv(this.addr,t)}function o_(i,t,e){let n=this.cache,s=t.length,r=hc(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=uc(Tf):o=wf;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function a_(i,t,e){let n=this.cache,s=t.length,r=hc(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Cf,r[o])}function l_(i,t,e){let n=this.cache,s=t.length,r=hc(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=uc(Af):o=Pf;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function c_(i,t,e){let n=this.cache,s=t.length,r=hc(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Rf,r[o])}function h_(i){switch(i){case 5126:return qx;case 35664:return Xx;case 35665:return Yx;case 35666:return $x;case 35674:return Zx;case 35675:return Jx;case 35676:return Kx;case 5124:case 35670:return jx;case 35667:case 35671:return Qx;case 35668:case 35672:return t_;case 35669:case 35673:return e_;case 5125:return n_;case 36294:return i_;case 36295:return s_;case 36296:return r_;case 35678:case 36198:case 36298:case 36306:case 35682:return o_;case 35679:case 36299:case 36307:return a_;case 35680:case 36300:case 36308:case 36293:return l_;case 36289:case 36303:case 36311:case 36292:return c_}}var qh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Wx(e.type)}},Xh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=h_(e.type)}},Yh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Vh=/(\w+)(\])?(\[|\.)?/g;function cf(i,t){i.seq.push(t),i.map[t.id]=t}function u_(i,t,e){let n=i.name,s=n.length;for(Vh.lastIndex=0;;){let r=Vh.exec(n),o=Vh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){cf(e,c===void 0?new qh(a,i,t):new Xh(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Yh(a),cf(e,u)),e=u}}}var Lr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);u_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function hf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var d_=37297,f_=0;function p_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var uf=new pe;function m_(i){Ee._getMatrix(uf,Ee.workingColorSpace,i);let t=`mat3( ${uf.elements.map(e=>e.toFixed(4))} )`;switch(Ee.getTransfer(i)){case io:return[t,"LinearTransferOETF"];case Fe:return[t,"sRGBTransferOETF"];default:return ie("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function df(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+p_(i.getShaderSource(t),a)}else return r}function g_(i,t){let e=m_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var x_={[gh]:"Linear",[xh]:"Reinhard",[_h]:"Cineon",[vh]:"ACESFilmic",[Mh]:"AgX",[Sh]:"Neutral",[yh]:"Custom"};function __(i,t){let e=x_[t];return e===void 0?(ie("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var lc=new F;function v_(){Ee.getLuminanceCoefficients(lc);let i=lc.x.toFixed(4),t=lc.y.toFixed(4),e=lc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function y_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ko).join(`
`)}function M_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function S_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ko(i){return i!==""}function ff(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function pf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var b_=/^[ \t]*#include +<([\w\d./]+)>/gm;function $h(i){return i.replace(b_,E_)}function E_(i,t){let e=xe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return $h(e)}var w_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mf(i){return i.replace(w_,T_)}function T_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var A_={[Po]:"SHADOWMAP_TYPE_PCF",[Ar]:"SHADOWMAP_TYPE_VSM"};function R_(i){return A_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var C_={[Pr]:"ENVMAP_MODE_REFRACTION"};function P_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":C_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var I_={[yl]:"ENVMAP_BLENDING_MULTIPLY",[Ad]:"ENVMAP_BLENDING_MIX",[Rd]:"ENVMAP_BLENDING_ADD"};function L_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":I_[i.combine]||"ENVMAP_BLENDING_NONE"}function N_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=R_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=P_(e),u=L_(e),f=y_(e),d=M_(r),p=s.createProgram(),v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ko).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ko).join(`
`),m.length>0&&(m+=`
`)):(v=[gf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ko).join(`
`),m=[gf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ai?"#define TONE_MAPPING":"",e.toneMapping!==ai?xe.tonemapping_pars_fragment:"",e.toneMapping!==ai?__("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,g_("linearToOutputTexel",e.outputColorSpace),v_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ko).join(`
`)),o=$h(o),o=ff(o,e),o=pf(o,e),a=$h(a),a=ff(a,e),a=pf(a,e),o=mf(o),a=mf(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Nh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=g+v+o,S=g+m+a,y=hf(s,s.VERTEX_SHADER,x),b=hf(s,s.FRAGMENT_SHADER,S);s.attachShader(p,y),s.attachShader(p,b),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function E(A){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(p)||"",O=s.getShaderInfoLog(y)||"",z=s.getShaderInfoLog(b)||"",P=I.trim(),L=O.trim(),V=z.trim(),D=!0,j=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,b);else{let q=df(s,y,"vertex"),W=df(s,b,"fragment");ce("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+P+`
`+q+`
`+W)}else P!==""?ie("WebGLProgram: Program Info Log:",P):(L===""||V==="")&&(j=!1);j&&(A.diagnostics={runnable:D,programLog:P,vertexShader:{log:L,prefix:v},fragmentShader:{log:V,prefix:m}})}s.deleteShader(y),s.deleteShader(b),_=new Lr(s,p),M=S_(s,p)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,d_)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=f_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=b,this}var D_=0,Zh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Jh(t),e.set(t,n)),n}},Jh=class{constructor(t){this.id=D_++,this.code=t,this.usedTimes=0}};function U_(i){return i===vs||i===Fo||i===Oo}function F_(i,t,e,n,s,r){let o=new ro,a=new Zh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,M,R,A,I,O){let z=A.fog,P=I.geometry,L=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,D=t.get(_.envMap||L,V),j=f[_.type],q=n.precision;_.precision!==null&&(q=n.getMaxPrecision(_.precision),q!==_.precision&&ie("WebGLProgram.getParameters:",_.precision,"not supported, using",q,"instead."));let W=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,Z=W!==void 0?W.length:0,st=0;P.morphAttributes.position!==void 0&&(st=1),P.morphAttributes.normal!==void 0&&(st=2),P.morphAttributes.color!==void 0&&(st=3);let It,Q,vt,Tt;if(j){let kt=Fi[j];It=kt.vertexShader,Q=kt.fragmentShader}else{It=_.vertexShader,Q=_.fragmentShader;let kt=a.getVertexShaderStage(_),Te=a.getFragmentShaderStage(_);a.update(_,kt,Te),vt=kt.id,Tt=Te.id}let zt=i.getRenderTarget(),ht=i.state.buffers.depth.getReversed(),Mt=I.isInstancedMesh===!0,he=I.isBatchedMesh===!0,qt=!!_.map,ee=!!_.matcap,te=!!D,N=te&&D.isPMREMTexture===!0,J=!!_.aoMap,tt=!!_.lightMap,at=!!_.bumpMap&&_.wireframe===!1,ut=!!_.normalMap,Ot=!!_.displacementMap,et=!!_.emissiveMap,Lt=!!_.metalnessMap,Et=!!_.roughnessMap,Nt=_.anisotropy>0,k=_.clearcoat>0,ue=_.diffuseRoughness>0,ne=_.dispersion>0,oe=_.retroreflectivity>0,At=_.iridescence>0,le=_.sheen>0,Gt=_.transmission>0,Yt=Nt&&!!_.anisotropyMap,C=k&&!!_.clearcoatMap,T=k&&!!_.clearcoatNormalMap,X=k&&!!_.clearcoatRoughnessMap,dt=ue&&!!_.diffuseRoughnessMap,rt=At&&!!_.iridescenceMap,wt=At&&!!_.iridescenceThicknessMap,Ft=le&&!!_.sheenColorMap,nt=le&&!!_.sheenRoughnessMap,ct=!!_.specularMap,Dt=!!_.specularColorMap,B=!!_.specularIntensityMap,lt=Gt&&!!_.transmissionMap,it=Gt&&!!_.thicknessMap,ft=!!_.gradientMap,mt=!!_.alphaMap,St=_.alphaTest>0,$t=!!_.alphaHash,ge=!!_.extensions,Rt=ai;_.toneMapped&&(zt===null||zt.isXRRenderTarget===!0)&&(Rt=i.toneMapping);let jt=N?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,de={shaderID:j,shaderType:_.type,shaderName:_.name,vertexShader:It,fragmentShader:Q,defines:_.defines,customVertexShaderID:vt,customFragmentShaderID:Tt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:q,batching:he,batchingColor:he&&I._colorsTexture!==null,instancing:Mt,instancingColor:Mt&&I.instanceColor!==null,instancingMorph:Mt&&I.morphTexture!==null,outputColorSpace:zt===null?i.outputColorSpace:zt.isXRRenderTarget===!0?zt.texture.colorSpace:Ee.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:qt,matcap:ee,envMap:te,envMapMode:te&&D.mapping,envMapPMREM:N,envMapMaxLod:N?jt.length-1:null,envMapSize:N?jt[0].width:null,aoMap:J,lightMap:tt,bumpMap:at,normalMap:ut,displacementMap:Ot,emissiveMap:et,normalMapObjectSpace:ut&&_.normalMapType===Id,normalMapTangentSpace:ut&&_.normalMapType===Bo,packedNormalMap:ut&&_.normalMapType===Bo&&U_(_.normalMap.format),metalnessMap:Lt,roughnessMap:Et,anisotropy:Nt,anisotropyMap:Yt,clearcoat:k,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:X,diffuseRoughness:ue,diffuseRoughnessMap:dt,dispersion:ne,retroreflection:oe,iridescence:At,iridescenceMap:rt,iridescenceThicknessMap:wt,sheen:le,sheenColorMap:Ft,sheenRoughnessMap:nt,specularMap:ct,specularColorMap:Dt,specularIntensityMap:B,transmission:Gt,transmissionMap:lt,thicknessMap:it,gradientMap:ft,opaque:_.transparent===!1&&_.blending===Rr&&_.alphaToCoverage===!1,alphaMap:mt,alphaTest:St,alphaHash:$t,combine:_.combine,mapUv:qt&&d(_.map.channel),aoMapUv:J&&d(_.aoMap.channel),lightMapUv:tt&&d(_.lightMap.channel),bumpMapUv:at&&d(_.bumpMap.channel),normalMapUv:ut&&d(_.normalMap.channel),displacementMapUv:Ot&&d(_.displacementMap.channel),emissiveMapUv:et&&d(_.emissiveMap.channel),metalnessMapUv:Lt&&d(_.metalnessMap.channel),roughnessMapUv:Et&&d(_.roughnessMap.channel),anisotropyMapUv:Yt&&d(_.anisotropyMap.channel),clearcoatMapUv:C&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:dt&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:nt&&d(_.sheenRoughnessMap.channel),specularMapUv:ct&&d(_.specularMap.channel),specularColorMapUv:Dt&&d(_.specularColorMap.channel),specularIntensityMapUv:B&&d(_.specularIntensityMap.channel),transmissionMapUv:lt&&d(_.transmissionMap.channel),thicknessMapUv:it&&d(_.thicknessMap.channel),alphaMapUv:mt&&d(_.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(ut||Nt),vertexNormals:!!P.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!P.attributes.uv&&(qt||mt),fog:!!z,useFog:_.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||P.attributes.normal===void 0&&ut===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ht,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:st,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:O.filter(kt=>kt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Rt,decodeVideoTexture:qt&&_.map.isVideoTexture===!0&&Ee.getTransfer(_.map.colorSpace)===Fe,decodeVideoTextureEmissive:et&&_.emissiveMap.isVideoTexture===!0&&Ee.getTransfer(_.emissiveMap.colorSpace)===Fe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Oe,flipSided:_.side===en,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ge&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ge&&_.extensions.multiDraw===!0||he)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return de.vertexUv1s=l.has(1),de.vertexUv2s=l.has(2),de.vertexUv3s=l.has(3),l.clear(),de}function v(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)M.push(R),M.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(m(M,_),g(M,_),M.push(i.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function m(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function g(_,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function x(_){let M=f[_.type],R;if(M){let A=Fi[M];R=Jd.clone(A.uniforms)}else R=_.uniforms;return R}function S(_,M){let R=h.get(M);return R!==void 0?++R.usedTimes:(R=new N_(i,M,_,s),c.push(R),h.set(M,R)),R}function y(_){if(--_.usedTimes===0){let M=c.indexOf(_);c[M]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function b(_){a.remove(_)}function E(){a.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:x,acquireProgram:S,releaseProgram:y,releaseShaderCache:b,programs:c,dispose:E}}function O_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function B_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function xf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function _f(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,v,m,g){let x=i[t];return x===void 0?(x={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:v,renderOrder:f.renderOrder,z:m,group:g},i[t]=x):(x.id=f.id,x.object=f,x.geometry=d,x.material=p,x.materialVariant=o(f),x.groupOrder=v,x.renderOrder=f.renderOrder,x.z=m,x.group=g),t++,x}function l(f,d,p,v,m,g,x){x.reversedDepth===!0&&(m=-m);let S=a(f,d,p,v,m,g);p.transmission>0?n.push(S):p.transparent===!0?s.push(S):e.push(S)}function c(f,d,p,v,m,g){let x=a(f,d,p,v,m,g);p.transmission>0?n.unshift(x):p.transparent===!0?s.unshift(x):e.unshift(x)}function h(f,d){e.length>1&&e.sort(f||B_),n.length>1&&n.sort(d||xf),s.length>1&&s.sort(d||xf)}function u(){for(let f=t,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function z_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new _f,i.set(n,[o])):s>=r.length?(o=new _f,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function H_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new Ht};break;case"SpotLight":e={position:new F,direction:new F,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function k_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var G_=0;function V_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function W_(i){let t=new H_,e=k_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let s=new F,r=new we,o=new we;function a(c){let h=0,u=0,f=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let d=0,p=0,v=0,m=0,g=0,x=0,S=0,y=0,b=0,E=0,_=0,M=0,R=0,A=0;c.sort(V_);for(let O=0,z=c.length;O<z;O++){let P=c[O],L=P.color,V=P.intensity,D=P.distance,j=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===vs?j=P.shadow.map.texture:j=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=L.r*V,u+=L.g*V,f+=L.b*V;else if(P.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(P.sh.coefficients[q],V);A++}else if(P.isSunLight){let q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,Z=e.get(P);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[p]=Z,n.sunShadowMap[p]=j;let st=W.getViewportCount();for(let It=0;It<st;It++)n.sunShadowMatrix[v+It]=W.getMatrix(It),n.sunShadowCascade[v+It]=W._cascadeData[It];v+=st,p++}n.sun[d]=q,d++}else if(P.isDirectionalLight){let q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,Z=e.get(P);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize=W.mapSize,n.directionalShadow[m]=Z,n.directionalShadowMap[m]=j,n.directionalShadowMatrix[m]=P.shadow.matrix,b++}n.directional[m]=q,m++}else if(P.isSpotLight){let q=t.get(P);q.position.setFromMatrixPosition(P.matrixWorld),q.color.copy(L).multiplyScalar(V),q.distance=D,q.coneCos=Math.cos(P.angle),q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),q.decay=P.decay,n.spot[x]=q;let W=P.shadow;if(P.map&&(n.spotLightMap[M]=P.map,M++,W.updateMatrices(P),P.castShadow&&R++),n.spotLightMatrix[x]=W.matrix,P.castShadow){let Z=e.get(P);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize=W.mapSize,n.spotShadow[x]=Z,n.spotShadowMap[x]=j,_++}x++}else if(P.isRectAreaLight){let q=t.get(P);q.color.copy(L).multiplyScalar(V),q.halfWidth.set(P.width*.5,0,0),q.halfHeight.set(0,P.height*.5,0),n.rectArea[S]=q,S++}else if(P.isPointLight){let q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),q.distance=P.distance,q.decay=P.decay,P.castShadow){let W=P.shadow,Z=e.get(P);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize=W.mapSize,Z.shadowCameraNear=W.camera.near,Z.shadowCameraFar=W.camera.far,n.pointShadow[g]=Z,n.pointShadowMap[g]=j,n.pointShadowMatrix[g]=P.shadow.matrix,E++}n.point[g]=q,g++}else if(P.isHemisphereLight){let q=t.get(P);q.skyColor.copy(P.color).multiplyScalar(V),q.groundColor.copy(P.groundColor).multiplyScalar(V),n.hemi[y]=q,y++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Wt.LTC_FLOAT_1,n.rectAreaLTC2=Wt.LTC_FLOAT_2):(n.rectAreaLTC1=Wt.LTC_HALF_1,n.rectAreaLTC2=Wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let I=n.hash;(I.sunLength!==d||I.directionalLength!==m||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==S||I.hemiLength!==y||I.numSunShadows!==p||I.numDirectionalShadows!==b||I.numPointShadows!==E||I.numSpotShadows!==_||I.numSpotMaps!==M||I.numLightProbes!==A)&&(n.sun.length=d,n.directional.length=m,n.spot.length=x,n.rectArea.length=S,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+M-R,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=A,I.sunLength=d,I.directionalLength=m,I.pointLength=g,I.spotLength=x,I.rectAreaLength=S,I.hemiLength=y,I.numSunShadows=p,I.numDirectionalShadows=b,I.numPointShadows=E,I.numSpotShadows=_,I.numSpotMaps=M,I.numLightProbes=A,n.version=G_++)}function l(c,h){let u=0,f=0,d=0,p=0,v=0,m=0,g=h.matrixWorldInverse;for(let x=0,S=c.length;x<S;x++){let y=c[x];if(y.isSunLight){let b=n.sun[u];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(g),u++}else if(y.isDirectionalLight){let b=n.directional[f];b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),f++}else if(y.isSpotLight){let b=n.spot[p];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let b=n.rectArea[v];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),v++}else if(y.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let b=n.hemi[m];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function vf(i){let t=new W_(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function q_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new vf(i),t.set(s,[a])):r>=o.length?(a=new vf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var X_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Y_=`uniform sampler2D shadow_pass;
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
}`,$_=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Z_=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],yf=new we,Ho=new F,Wh=new F;function J_(i,t,e){let n=new ps,s=new pt,r=new pt,o=new Ue,a=new rl,l=new ol,c={},h=e.maxTextureSize,u={[Kn]:en,[en]:Kn,[Oe]:Oe},f=new cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:X_,fragmentShader:Y_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new ze;p.setAttribute("position",new zn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ae(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Po;let g=this.type;this.render=function(E,_,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===hd&&(ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Po);let R=i.getRenderTarget(),A=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Vs),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let z=g!==this.type;z&&_.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(L=>L.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,L=E.length;P<L;P++){let V=E[P],D=V.shadow;if(D===void 0){ie("WebGLShadowMap:",V,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let j=D.getFrameExtents();s.multiply(j),r.copy(D.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,D.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,D.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(D.camera._reversedDepth=q,D.map===null||z===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===Ar){if(V.isPointLight){ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new On(s.x,s.y,{format:vs,type:ti,minFilter:Sn,magFilter:Sn,generateMipmaps:!1}),D.map.texture.name=V.name+".shadowMap",D.map.depthTexture=new _i(s.x,s.y,li),D.map.depthTexture.name=V.name+".shadowMapDepth",D.map.depthTexture.format=Ki,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=xn,D.map.depthTexture.magFilter=xn}else V.isPointLight?(D.map=new Go(s.x),D.map.depthTexture=new ho(s.x,Qn)):(D.map=new On(s.x,s.y),D.map.depthTexture=new _i(s.x,s.y,Qn)),D.map.depthTexture.name=V.name+".shadowMap",D.map.depthTexture.format=Ki,this.type===Po?(D.map.depthTexture.compareFunction=q?Ih:Ph,D.map.depthTexture.minFilter=Sn,D.map.depthTexture.magFilter=Sn):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=xn,D.map.depthTexture.magFilter=xn);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let W=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();V.isPointLight!==!0&&D.updateMatrices(V,M);let Z=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:M.layers;for(let st=0;st<W;st++){let It=D.getCamera(st);if(V.isPointLight){let Q=D.camera,vt=D.matrix,Tt=V.distance||Q.far;Tt!==Q.far&&(Q.far=Tt,Q.updateProjectionMatrix()),Ho.setFromMatrixPosition(V.matrixWorld),Q.position.copy(Ho),Wh.copy(Q.position),Wh.add($_[st]),Q.up.copy(Z_[st]),Q.lookAt(Wh),Q.updateMatrixWorld(),vt.makeTranslation(-Ho.x,-Ho.y,-Ho.z),yf.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),D._frustum.setFromProjectionMatrix(yf,Q.coordinateSystem,Q.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)i.setRenderTarget(D.map,st),i.clear();else{st===0&&(i.setRenderTarget(D.map),i.clear());let Q=D.getViewport(st);o.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),O.viewport(o)}n=D.getFrustum(st),y(_,M,It,V,Z,this.type)}D.isPointLightShadow!==!0&&this.type===Ar&&x(D,M),D.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(R,A,I)};function x(E,_){let M=t.update(v);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new On(s.x,s.y,{format:vs,type:ti}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(_,null,M,f,v,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(_,null,M,d,v,null)}function S(E,_,M,R){let A=null,I=M.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)A=I;else if(A=M.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let O=A.uuid,z=_.uuid,P=c[O];P===void 0&&(P={},c[O]=P);let L=P[z];L===void 0&&(L=A.clone(),P[z]=L,_.addEventListener("dispose",b)),A=L}if(A.visible=_.visible,A.wireframe=_.wireframe,R===Ar?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:u[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let O=i.properties.get(A);O.light=M}return A}function y(E,_,M,R,A,I){if(E.visible===!1)return;if(E.layers.test(A)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&I===Ar)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,E.matrixWorld);let P=t.update(E),L=E.material;if(Array.isArray(L)){let V=P.groups;for(let D=0,j=V.length;D<j;D++){let q=V[D],W=L[q.materialIndex];if(W&&W.visible){let Z=S(E,W,R,I);E.onBeforeShadow(i,E,_,M,P,Z,q),i.renderBufferDirect(M,null,P,Z,E,q),E.onAfterShadow(i,E,_,M,P,Z,q)}}}else if(L.visible){let V=S(E,L,R,I);E.onBeforeShadow(i,E,_,M,P,V,null),i.renderBufferDirect(M,null,P,V,E,null),E.onAfterShadow(i,E,_,M,P,V,null)}}let z=E.children;for(let P=0,L=z.length;P<L;P++)y(z[P],_,M,R,A,I)}function b(E){E.target.removeEventListener("dispose",b);for(let M in c){let R=c[M],A=E.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function K_(i,t){function e(){let B=!1,lt=new Ue,it=null,ft=new Ue(0,0,0,0);return{setMask:function(mt){it!==mt&&!B&&(i.colorMask(mt,mt,mt,mt),it=mt)},setLocked:function(mt){B=mt},setClear:function(mt,St,$t,ge,Rt){Rt===!0&&(mt*=ge,St*=ge,$t*=ge),lt.set(mt,St,$t,ge),ft.equals(lt)===!1&&(i.clearColor(mt,St,$t,ge),ft.copy(lt))},reset:function(){B=!1,it=null,ft.set(-1,0,0,0)}}}function n(){let B=!1,lt=!1,it=null,ft=null,mt=null;return{setReversed:function(St){if(lt!==St){let $t=t.get("EXT_clip_control");St?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),lt=St;let ge=mt;mt=null,this.setClear(ge)}},getReversed:function(){return lt},setTest:function(St){St?ht(i.DEPTH_TEST):Mt(i.DEPTH_TEST)},setMask:function(St){it!==St&&!B&&(i.depthMask(St),it=St)},setFunc:function(St){if(lt&&(St=Gd[St]),ft!==St){switch(St){case Ba:i.depthFunc(i.NEVER);break;case za:i.depthFunc(i.ALWAYS);break;case Ha:i.depthFunc(i.LESS);break;case mr:i.depthFunc(i.LEQUAL);break;case ka:i.depthFunc(i.EQUAL);break;case Ga:i.depthFunc(i.GEQUAL);break;case Va:i.depthFunc(i.GREATER);break;case Wa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ft=St}},setLocked:function(St){B=St},setClear:function(St){mt!==St&&(mt=St,lt&&(St=1-St),i.clearDepth(St))},reset:function(){B=!1,it=null,ft=null,mt=null,lt=!1}}}function s(){let B=!1,lt=null,it=null,ft=null,mt=null,St=null,$t=null,ge=null,Rt=null;return{setTest:function(jt){B||(jt?ht(i.STENCIL_TEST):Mt(i.STENCIL_TEST))},setMask:function(jt){lt!==jt&&!B&&(i.stencilMask(jt),lt=jt)},setFunc:function(jt,de,kt){(it!==jt||ft!==de||mt!==kt)&&(i.stencilFunc(jt,de,kt),it=jt,ft=de,mt=kt)},setOp:function(jt,de,kt){(St!==jt||$t!==de||ge!==kt)&&(i.stencilOp(jt,de,kt),St=jt,$t=de,ge=kt)},setLocked:function(jt){B=jt},setClear:function(jt){Rt!==jt&&(i.clearStencil(jt),Rt=jt)},reset:function(){B=!1,lt=null,it=null,ft=null,mt=null,St=null,$t=null,ge=null,Rt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],v=null,m=!1,g=null,x=null,S=null,y=null,b=null,E=null,_=null,M=new Ht(0,0,0),R=0,A=!1,I=null,O=null,z=null,P=null,L=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,j=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(q)[1]),D=j>=1):q.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),D=j>=2);let W=null,Z={},st=i.getParameter(i.SCISSOR_BOX),It=i.getParameter(i.VIEWPORT),Q=new Ue().fromArray(st),vt=new Ue().fromArray(It);function Tt(B,lt,it,ft){let mt=new Uint8Array(4),St=i.createTexture();i.bindTexture(B,St),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $t=0;$t<it;$t++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(lt,0,i.RGBA,1,1,ft,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(lt+$t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return St}let zt={};zt[i.TEXTURE_2D]=Tt(i.TEXTURE_2D,i.TEXTURE_2D,1),zt[i.TEXTURE_CUBE_MAP]=Tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),zt[i.TEXTURE_2D_ARRAY]=Tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),zt[i.TEXTURE_3D]=Tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ht(i.DEPTH_TEST),o.setFunc(mr),at(!1),ut(ch),ht(i.CULL_FACE),J(Vs);function ht(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function Mt(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function he(B,lt){return f[B]!==lt?(i.bindFramebuffer(B,lt),f[B]=lt,B===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=lt),B===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=lt),!0):!1}function qt(B,lt){let it=p,ft=!1;if(B){it=d.get(lt),it===void 0&&(it=[],d.set(lt,it));let mt=B.textures;if(it.length!==mt.length||it[0]!==i.COLOR_ATTACHMENT0){for(let St=0,$t=mt.length;St<$t;St++)it[St]=i.COLOR_ATTACHMENT0+St;it.length=mt.length,ft=!0}}else it[0]!==i.BACK&&(it[0]=i.BACK,ft=!0);ft&&i.drawBuffers(it)}function ee(B){return v!==B?(i.useProgram(B),v=B,!0):!1}let te={[Qi]:i.FUNC_ADD,[ud]:i.FUNC_SUBTRACT,[dd]:i.FUNC_REVERSE_SUBTRACT};te[fd]=i.MIN,te[pd]=i.MAX;let N={[md]:i.ZERO,[_s]:i.ONE,[gd]:i.SRC_COLOR,[ph]:i.SRC_ALPHA,[Sd]:i.SRC_ALPHA_SATURATE,[yd]:i.DST_COLOR,[_d]:i.DST_ALPHA,[xd]:i.ONE_MINUS_SRC_COLOR,[mh]:i.ONE_MINUS_SRC_ALPHA,[Md]:i.ONE_MINUS_DST_COLOR,[vd]:i.ONE_MINUS_DST_ALPHA,[bd]:i.CONSTANT_COLOR,[Ed]:i.ONE_MINUS_CONSTANT_COLOR,[wd]:i.CONSTANT_ALPHA,[Td]:i.ONE_MINUS_CONSTANT_ALPHA};function J(B,lt,it,ft,mt,St,$t,ge,Rt,jt){if(B===Vs){m===!0&&(Mt(i.BLEND),m=!1);return}if(m===!1&&(ht(i.BLEND),m=!0),B!==Cr){if(B!==g||jt!==A){if((x!==Qi||b!==Qi)&&(i.blendEquation(i.FUNC_ADD),x=Qi,b=Qi),jt)switch(B){case Rr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case uh:i.blendFunc(i.ONE,i.ONE);break;case dh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ce("WebGLState: Invalid blending: ",B);break}else switch(B){case Rr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case uh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case dh:ce("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fh:ce("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ce("WebGLState: Invalid blending: ",B);break}S=null,y=null,E=null,_=null,M.set(0,0,0),R=0,g=B,A=jt}return}mt=mt||lt,St=St||it,$t=$t||ft,(lt!==x||mt!==b)&&(i.blendEquationSeparate(te[lt],te[mt]),x=lt,b=mt),(it!==S||ft!==y||St!==E||$t!==_)&&(i.blendFuncSeparate(N[it],N[ft],N[St],N[$t]),S=it,y=ft,E=St,_=$t),(ge.equals(M)===!1||Rt!==R)&&(i.blendColor(ge.r,ge.g,ge.b,Rt),M.copy(ge),R=Rt),g=B,A=!1}function tt(B,lt){B.side===Oe?Mt(i.CULL_FACE):ht(i.CULL_FACE);let it=B.side===en;lt&&(it=!it),at(it),B.blending===Rr&&B.transparent===!1?J(Vs):J(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let ft=B.stencilWrite;a.setTest(ft),ft&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),et(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ht(i.SAMPLE_ALPHA_TO_COVERAGE):Mt(i.SAMPLE_ALPHA_TO_COVERAGE)}function at(B){I!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),I=B)}function ut(B){B!==ld?(ht(i.CULL_FACE),B!==O&&(B===ch?i.cullFace(i.BACK):B===cd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Mt(i.CULL_FACE),O=B}function Ot(B){B!==z&&(D&&i.lineWidth(B),z=B)}function et(B,lt,it){B?(ht(i.POLYGON_OFFSET_FILL),(P!==lt||L!==it)&&(P=lt,L=it,o.getReversed()&&(lt=-lt,it=-it),i.polygonOffset(lt,it))):Mt(i.POLYGON_OFFSET_FILL)}function Lt(B){B?ht(i.SCISSOR_TEST):Mt(i.SCISSOR_TEST)}function Et(B){B===void 0&&(B=i.TEXTURE0+V-1),W!==B&&(i.activeTexture(B),W=B)}function Nt(B,lt,it){it===void 0&&(W===null?it=i.TEXTURE0+V-1:it=W);let ft=Z[it];ft===void 0&&(ft={type:void 0,texture:void 0},Z[it]=ft),(ft.type!==B||ft.texture!==lt)&&(W!==it&&(i.activeTexture(it),W=it),i.bindTexture(B,lt||zt[B]),ft.type=B,ft.texture=lt)}function k(){let B=Z[W];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function ue(){try{i.compressedTexImage2D(...arguments)}catch(B){ce("WebGLState:",B)}}function ne(){try{i.compressedTexImage3D(...arguments)}catch(B){ce("WebGLState:",B)}}function oe(){try{i.texSubImage2D(...arguments)}catch(B){ce("WebGLState:",B)}}function At(){try{i.texSubImage3D(...arguments)}catch(B){ce("WebGLState:",B)}}function le(){try{i.compressedTexSubImage2D(...arguments)}catch(B){ce("WebGLState:",B)}}function Gt(){try{i.compressedTexSubImage3D(...arguments)}catch(B){ce("WebGLState:",B)}}function Yt(){try{i.texStorage2D(...arguments)}catch(B){ce("WebGLState:",B)}}function C(){try{i.texStorage3D(...arguments)}catch(B){ce("WebGLState:",B)}}function T(){try{i.texImage2D(...arguments)}catch(B){ce("WebGLState:",B)}}function X(){try{i.texImage3D(...arguments)}catch(B){ce("WebGLState:",B)}}function dt(B){return u[B]!==void 0?u[B]:i.getParameter(B)}function rt(B,lt){u[B]!==lt&&(i.pixelStorei(B,lt),u[B]=lt)}function wt(B){Q.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),Q.copy(B))}function Ft(B){vt.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),vt.copy(B))}function nt(B,lt){let it=c.get(lt);it===void 0&&(it=new WeakMap,c.set(lt,it));let ft=it.get(B);ft===void 0&&(ft=i.getUniformBlockIndex(lt,B.name),i.uniformBlockBinding(lt,ft,ft),it.set(B,ft))}function ct(B,lt,it){let mt=c.get(lt).get(B);l[mt]!==it&&(i.bindBufferBase(i.UNIFORM_BUFFER,mt,it),l[mt]=it)}function Dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},W=null,Z={},f={},l={},d=new WeakMap,p=[],v=null,m=!1,g=null,x=null,S=null,y=null,b=null,E=null,_=null,M=new Ht(0,0,0),R=0,A=!1,I=null,O=null,z=null,P=null,L=null,Q.set(0,0,i.canvas.width,i.canvas.height),vt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ht,disable:Mt,bindFramebuffer:he,drawBuffers:qt,useProgram:ee,setBlending:J,setMaterial:tt,setFlipSided:at,setCullFace:ut,setLineWidth:Ot,setPolygonOffset:et,setScissorTest:Lt,activeTexture:Et,bindTexture:Nt,unbindTexture:k,compressedTexImage2D:ue,compressedTexImage3D:ne,texImage2D:T,texImage3D:X,pixelStorei:rt,getParameter:dt,updateUBOMapping:nt,uniformBlockBinding:ct,texStorage2D:Yt,texStorage3D:C,texSubImage2D:oe,texSubImage3D:At,compressedTexSubImage2D:le,compressedTexSubImage3D:Gt,scissor:wt,viewport:Ft,reset:Dt}}function j_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,v=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,T){return m?new OffscreenCanvas(C,T):xr("canvas")}function x(C,T,X){let dt=1,rt=Yt(C);if((rt.width>X||rt.height>X)&&(dt=X/Math.max(rt.width,rt.height)),dt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let wt=Math.floor(dt*rt.width),Ft=Math.floor(dt*rt.height);f===void 0&&(f=g(wt,Ft));let nt=T?g(wt,Ft):f;return nt.width=wt,nt.height=Ft,nt.getContext("2d").drawImage(C,0,0,wt,Ft),ie("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+wt+"x"+Ft+")."),nt}else return"data"in C&&ie("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),C;return C}function S(C){return C.generateMipmaps}function y(C){i.generateMipmap(C)}function b(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(C,T,X,dt,rt,wt=!1){if(C!==null){if(i[C]!==void 0)return i[C];ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Ft;dt&&(Ft=t.get("EXT_texture_norm16"),Ft||ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=T;if(T===i.RED&&(X===i.FLOAT&&(nt=i.R32F),X===i.HALF_FLOAT&&(nt=i.R16F),X===i.UNSIGNED_BYTE&&(nt=i.R8),X===i.UNSIGNED_SHORT&&Ft&&(nt=Ft.R16_EXT),X===i.SHORT&&Ft&&(nt=Ft.R16_SNORM_EXT)),T===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(nt=i.R8UI),X===i.UNSIGNED_SHORT&&(nt=i.R16UI),X===i.UNSIGNED_INT&&(nt=i.R32UI),X===i.BYTE&&(nt=i.R8I),X===i.SHORT&&(nt=i.R16I),X===i.INT&&(nt=i.R32I)),T===i.RG&&(X===i.FLOAT&&(nt=i.RG32F),X===i.HALF_FLOAT&&(nt=i.RG16F),X===i.UNSIGNED_BYTE&&(nt=i.RG8),X===i.UNSIGNED_SHORT&&Ft&&(nt=Ft.RG16_EXT),X===i.SHORT&&Ft&&(nt=Ft.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(nt=i.RG8UI),X===i.UNSIGNED_SHORT&&(nt=i.RG16UI),X===i.UNSIGNED_INT&&(nt=i.RG32UI),X===i.BYTE&&(nt=i.RG8I),X===i.SHORT&&(nt=i.RG16I),X===i.INT&&(nt=i.RG32I)),T===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),X===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),X===i.UNSIGNED_INT&&(nt=i.RGB32UI),X===i.BYTE&&(nt=i.RGB8I),X===i.SHORT&&(nt=i.RGB16I),X===i.INT&&(nt=i.RGB32I)),T===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),X===i.UNSIGNED_INT&&(nt=i.RGBA32UI),X===i.BYTE&&(nt=i.RGBA8I),X===i.SHORT&&(nt=i.RGBA16I),X===i.INT&&(nt=i.RGBA32I)),T===i.RGB&&(X===i.UNSIGNED_SHORT&&Ft&&(nt=Ft.RGB16_EXT),X===i.SHORT&&Ft&&(nt=Ft.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(nt=i.R11F_G11F_B10F)),T===i.RGBA){let ct=wt?io:Ee.getTransfer(rt);X===i.FLOAT&&(nt=i.RGBA32F),X===i.HALF_FLOAT&&(nt=i.RGBA16F),X===i.UNSIGNED_BYTE&&(nt=ct===Fe?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&Ft&&(nt=Ft.RGBA16_EXT),X===i.SHORT&&Ft&&(nt=Ft.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function _(C,T){let X;return C?T===null||T===Qn||T===qs?X=i.DEPTH24_STENCIL8:T===li?X=i.DEPTH32F_STENCIL8:T===Ir&&(X=i.DEPTH24_STENCIL8,ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Qn||T===qs?X=i.DEPTH_COMPONENT24:T===li?X=i.DEPTH_COMPONENT32F:T===Ir&&(X=i.DEPTH_COMPONENT16),X}function M(C,T){return S(C)===!0||C.isFramebufferTexture&&C.minFilter!==xn&&C.minFilter!==Sn?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function R(C){let T=new WeakRef(C);n.get(C).__ref=T,p.add(T),v.register(C,T,T)}function A(C){let T=n.get(C).__ref;T!==void 0&&(p.delete(T),v.unregister(T))}function I(C){z(C.target)}function O(C){P(C.target)}function z(C){C.removeEventListener("dispose",I),A(C),V(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function P(C){C.removeEventListener("dispose",O),A(C),j(C)}function L(){for(let C of p){let T=C.deref();T!==void 0&&(T.isRenderTarget===!0?P(T):z(T))}p.clear(),u.clear()}function V(C){let T=n.get(C);if(T.__webglInit===void 0)return;let X=C.source,dt=d.get(X);if(dt){let rt=dt[T.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&D(C),Object.keys(dt).length===0&&d.delete(X)}n.remove(C)}function D(C){let T=n.get(C);i.deleteTexture(T.__webglTexture);let X=C.source,dt=d.get(X);delete dt[T.__cacheKey],o.memory.textures--}function j(C){let T=n.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();let X=C.depthTexture;if(X&&X.renderTarget===C&&z(X),C.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(T.__webglFramebuffer[rt]))for(let wt=0;wt<T.__webglFramebuffer[rt].length;wt++)i.deleteFramebuffer(T.__webglFramebuffer[rt][wt]);else i.deleteFramebuffer(T.__webglFramebuffer[rt]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[rt])}else{if(Array.isArray(T.__webglFramebuffer))for(let rt=0;rt<T.__webglFramebuffer.length;rt++)i.deleteFramebuffer(T.__webglFramebuffer[rt]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let rt=0;rt<T.__webglColorRenderbuffer.length;rt++)T.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[rt]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let dt=C.textures;for(let rt=0,wt=dt.length;rt<wt;rt++){let Ft=n.get(dt[rt]);Ft.__webglTexture&&(i.deleteTexture(Ft.__webglTexture),o.memory.textures--),n.remove(dt[rt])}n.remove(C)}let q=0;function W(){q=0}function Z(){return q}function st(C){q=C}function It(){let C=q;return C>=s.maxTextures&&ie("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,C}function Q(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function vt(C,T){let X=n.get(C);if(C.isVideoTexture&&le(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&X.__version!==C.version){let dt=C.image;if(dt===null)ie("WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)ie("WebGLRenderer: Texture marked for update but image is incomplete");else{tt(X,C,T);return}}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+T)}function Tt(C,T){let X=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){tt(X,C,T);return}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+T)}function zt(C,T){let X=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){tt(X,C,T);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+T)}function ht(C,T){let X=n.get(C);if(C.version>0&&X.__version!==C.version){at(X,C,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+T)}let Mt={[Cn]:i.REPEAT,[Pi]:i.CLAMP_TO_EDGE,[qa]:i.MIRRORED_REPEAT},he={[xn]:i.NEAREST,[Cd]:i.NEAREST_MIPMAP_NEAREST,[Io]:i.NEAREST_MIPMAP_LINEAR,[Sn]:i.LINEAR,[bl]:i.LINEAR_MIPMAP_NEAREST,[jn]:i.LINEAR_MIPMAP_LINEAR},qt={[Nd]:i.NEVER,[Lh]:i.ALWAYS,[Dd]:i.LESS,[Ph]:i.LEQUAL,[Ud]:i.EQUAL,[Ih]:i.GEQUAL,[Fd]:i.GREATER,[Od]:i.NOTEQUAL};function ee(C,T){if(T.type===li&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Sn||T.magFilter===bl||T.magFilter===Io||T.magFilter===jn||T.minFilter===Sn||T.minFilter===bl||T.minFilter===Io||T.minFilter===jn)&&ie("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Mt[T.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Mt[T.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Mt[T.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,he[T.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,he[T.minFilter]),T.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,qt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===xn||T.minFilter!==Io&&T.minFilter!==jn||T.type===li&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function te(C,T){let X=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",I),R(T));let dt=T.source,rt=d.get(dt);rt===void 0&&(rt={},d.set(dt,rt));let wt=Q(T);if(wt!==C.__cacheKey){rt[wt]===void 0&&(rt[wt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),rt[wt].usedTimes++;let Ft=rt[C.__cacheKey];Ft!==void 0&&(rt[C.__cacheKey].usedTimes--,Ft.usedTimes===0&&D(T)),C.__cacheKey=wt,C.__webglTexture=rt[wt].texture}return X}function N(C,T,X){return Math.floor(Math.floor(C/X)/T)}function J(C,T,X,dt){let wt=C.updateRanges;if(wt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,X,dt,T.data);else{wt.sort((B,lt)=>B.start-lt.start);let Ft=0;for(let B=1;B<wt.length;B++){let lt=wt[Ft],it=wt[B],ft=lt.start+lt.count,mt=N(it.start,T.width,4),St=N(lt.start,T.width,4);it.start<=ft+1&&mt===St&&N(it.start+it.count-1,T.width,4)===mt?lt.count=Math.max(lt.count,it.start+it.count-lt.start):(++Ft,wt[Ft]=it)}wt.length=Ft+1;let nt=e.getParameter(i.UNPACK_ROW_LENGTH),ct=e.getParameter(i.UNPACK_SKIP_PIXELS),Dt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let B=0,lt=wt.length;B<lt;B++){let it=wt[B],ft=Math.floor(it.start/4),mt=Math.ceil(it.count/4),St=ft%T.width,$t=Math.floor(ft/T.width),ge=mt,Rt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,St),e.pixelStorei(i.UNPACK_SKIP_ROWS,$t),e.texSubImage2D(i.TEXTURE_2D,0,St,$t,ge,Rt,X,dt,T.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,nt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,Dt)}}function tt(C,T,X){let dt=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(dt=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(dt=i.TEXTURE_3D);let rt=te(C,T),wt=T.source;e.bindTexture(dt,C.__webglTexture,i.TEXTURE0+X);let Ft=n.get(wt);if(wt.version!==Ft.__version||rt===!0){if(e.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let Rt=Ee.getPrimaries(Ee.workingColorSpace),jt=T.colorSpace===bi?null:Ee.getPrimaries(T.colorSpace),de=T.colorSpace===bi||Rt===jt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,de)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let ct=x(T.image,!1,s.maxTextureSize);ct=Gt(T,ct);let Dt=r.convert(T.format,T.colorSpace),B=r.convert(T.type),lt=E(T.internalFormat,Dt,B,T.normalized,T.colorSpace,T.isVideoTexture);ee(dt,T);let it,ft=T.mipmaps,mt=T.isVideoTexture!==!0,St=Ft.__version===void 0||rt===!0,$t=wt.dataReady,ge=M(T,ct);if(T.isDepthTexture)lt=_(T.format===ts,T.type),St&&(mt?e.texStorage2D(i.TEXTURE_2D,1,lt,ct.width,ct.height):e.texImage2D(i.TEXTURE_2D,0,lt,ct.width,ct.height,0,Dt,B,null));else if(T.isDataTexture)if(ft.length>0){mt&&St&&e.texStorage2D(i.TEXTURE_2D,ge,lt,ft[0].width,ft[0].height);for(let Rt=0,jt=ft.length;Rt<jt;Rt++)it=ft[Rt],mt?$t&&e.texSubImage2D(i.TEXTURE_2D,Rt,0,0,it.width,it.height,Dt,B,it.data):e.texImage2D(i.TEXTURE_2D,Rt,lt,it.width,it.height,0,Dt,B,it.data);T.generateMipmaps=!1}else mt?(St&&e.texStorage2D(i.TEXTURE_2D,ge,lt,ct.width,ct.height),$t&&J(T,ct,Dt,B)):e.texImage2D(i.TEXTURE_2D,0,lt,ct.width,ct.height,0,Dt,B,ct.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){mt&&St&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ge,lt,ft[0].width,ft[0].height,ct.depth);for(let Rt=0,jt=ft.length;Rt<jt;Rt++)if(it=ft[Rt],T.format!==Si)if(Dt!==null)if(mt){if($t)if(T.layerUpdates.size>0){let de=Gh(it.width,it.height,T.format,T.type);for(let kt of T.layerUpdates){let Te=it.data.subarray(kt*de/it.data.BYTES_PER_ELEMENT,(kt+1)*de/it.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Rt,0,0,kt,it.width,it.height,1,Dt,Te)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Rt,0,0,0,it.width,it.height,ct.depth,Dt,it.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Rt,lt,it.width,it.height,ct.depth,0,it.data,0,0);else ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else mt?$t&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Rt,0,0,0,it.width,it.height,ct.depth,Dt,B,it.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Rt,lt,it.width,it.height,ct.depth,0,Dt,B,it.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{mt&&St&&e.texStorage2D(i.TEXTURE_2D,ge,lt,ft[0].width,ft[0].height);for(let Rt=0,jt=ft.length;Rt<jt;Rt++)it=ft[Rt],T.format!==Si?Dt!==null?mt?$t&&e.compressedTexSubImage2D(i.TEXTURE_2D,Rt,0,0,it.width,it.height,Dt,it.data):e.compressedTexImage2D(i.TEXTURE_2D,Rt,lt,it.width,it.height,0,it.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):mt?$t&&e.texSubImage2D(i.TEXTURE_2D,Rt,0,0,it.width,it.height,Dt,B,it.data):e.texImage2D(i.TEXTURE_2D,Rt,lt,it.width,it.height,0,Dt,B,it.data)}else if(T.isDataArrayTexture)if(mt){if(St&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ge,lt,ct.width,ct.height,ct.depth),$t)if(T.layerUpdates.size>0){let Rt=Gh(ct.width,ct.height,T.format,T.type);for(let jt of T.layerUpdates){let de=ct.data.subarray(jt*Rt/ct.data.BYTES_PER_ELEMENT,(jt+1)*Rt/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,jt,ct.width,ct.height,1,Dt,B,de)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,Dt,B,ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,lt,ct.width,ct.height,ct.depth,0,Dt,B,ct.data);else if(T.isData3DTexture)mt?(St&&e.texStorage3D(i.TEXTURE_3D,ge,lt,ct.width,ct.height,ct.depth),$t&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,Dt,B,ct.data)):e.texImage3D(i.TEXTURE_3D,0,lt,ct.width,ct.height,ct.depth,0,Dt,B,ct.data);else if(T.isFramebufferTexture){if(St)if(mt)e.texStorage2D(i.TEXTURE_2D,ge,lt,ct.width,ct.height);else{let Rt=ct.width,jt=ct.height;for(let de=0;de<ge;de++)e.texImage2D(i.TEXTURE_2D,de,lt,Rt,jt,0,Dt,B,null),Rt>>=1,jt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let Rt=i.canvas;if(Rt.hasAttribute("layoutsubtree")||Rt.setAttribute("layoutsubtree","true"),ct.parentNode!==Rt){Rt.appendChild(ct),u.add(T),Rt.onpaint=jt=>{let de=jt.changedElements;for(let kt of u)de.includes(kt.image)&&(kt.needsUpdate=!0)},Rt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ct);else{let de=i.RGBA,kt=i.RGBA,Te=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,de,kt,Te,ct)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ft.length>0){if(mt&&St){let Rt=Yt(ft[0]);e.texStorage2D(i.TEXTURE_2D,ge,lt,Rt.width,Rt.height)}for(let Rt=0,jt=ft.length;Rt<jt;Rt++)it=ft[Rt],mt?$t&&e.texSubImage2D(i.TEXTURE_2D,Rt,0,0,Dt,B,it):e.texImage2D(i.TEXTURE_2D,Rt,lt,Dt,B,it);T.generateMipmaps=!1}else if(mt){if(St){let Rt=Yt(ct);e.texStorage2D(i.TEXTURE_2D,ge,lt,Rt.width,Rt.height)}$t&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Dt,B,ct)}else e.texImage2D(i.TEXTURE_2D,0,lt,Dt,B,ct);S(T)&&T.mipmapsAutoUpdate===!0&&y(dt),Ft.__version=wt.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function at(C,T,X){if(T.image.length!==6)return;let dt=te(C,T),rt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+X);let wt=n.get(rt);if(rt.version!==wt.__version||dt===!0){e.activeTexture(i.TEXTURE0+X);let Ft=Ee.getPrimaries(Ee.workingColorSpace),nt=T.colorSpace===bi?null:Ee.getPrimaries(T.colorSpace),ct=T.colorSpace===bi||Ft===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let Dt=T.isCompressedTexture||T.image[0].isCompressedTexture,B=T.image[0]&&T.image[0].isDataTexture,lt=[];for(let kt=0;kt<6;kt++)!Dt&&!B?lt[kt]=x(T.image[kt],!0,s.maxCubemapSize):lt[kt]=B?T.image[kt].image:T.image[kt],lt[kt]=Gt(T,lt[kt]);let it=lt[0],ft=r.convert(T.format,T.colorSpace),mt=r.convert(T.type),St=E(T.internalFormat,ft,mt,T.normalized,T.colorSpace),$t=T.isVideoTexture!==!0,ge=wt.__version===void 0||dt===!0,Rt=rt.dataReady,jt=M(T,it);ee(i.TEXTURE_CUBE_MAP,T);let de;if(T.isDepthTexture){if(St=_(T.format===ts,T.type),ge)if($t)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,St,it.width,it.height);else for(let kt=0;kt<6;kt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,St,it.width,it.height,0,ft,mt,null)}else if(Dt){$t&&ge&&e.texStorage2D(i.TEXTURE_CUBE_MAP,jt,St,it.width,it.height);for(let kt=0;kt<6;kt++){de=lt[kt].mipmaps;for(let Te=0;Te<de.length;Te++){let ke=de[Te];T.format!==Si?ft!==null?$t?Rt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Te,0,0,ke.width,ke.height,ft,ke.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Te,St,ke.width,ke.height,0,ke.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$t?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Te,0,0,ke.width,ke.height,ft,mt,ke.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Te,St,ke.width,ke.height,0,ft,mt,ke.data)}}}else{if(de=T.mipmaps,$t&&ge){de.length>0&&jt++;let kt=Yt(lt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,jt,St,kt.width,kt.height)}for(let kt=0;kt<6;kt++)if(B){$t?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,0,0,lt[kt].width,lt[kt].height,ft,mt,lt[kt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,St,lt[kt].width,lt[kt].height,0,ft,mt,lt[kt].data);for(let Te=0;Te<de.length;Te++){let Wn=de[Te].image[kt].image;$t?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Te+1,0,0,Wn.width,Wn.height,ft,mt,Wn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Te+1,St,Wn.width,Wn.height,0,ft,mt,Wn.data)}}else{$t?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,0,0,ft,mt,lt[kt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,St,ft,mt,lt[kt]);for(let Te=0;Te<de.length;Te++){let ke=de[Te];$t?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Te+1,0,0,ft,mt,ke.image[kt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Te+1,St,ft,mt,ke.image[kt])}}}S(T)&&T.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),wt.__version=rt.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function ut(C,T,X,dt,rt,wt){let Ft=r.convert(X.format,X.colorSpace),nt=r.convert(X.type),ct=E(X.internalFormat,Ft,nt,X.normalized,X.colorSpace),Dt=n.get(T),B=n.get(X);if(B.__renderTarget=T,!Dt.__hasExternalTextures){let lt=Math.max(1,T.width>>wt),it=Math.max(1,T.height>>wt);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,wt,ct,lt,it,T.depth,0,Ft,nt,null):e.texImage2D(rt,wt,ct,lt,it,0,Ft,nt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),At(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,rt,B.__webglTexture,0,oe(T)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,dt,rt,B.__webglTexture,wt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ot(C,T,X){if(i.bindRenderbuffer(i.RENDERBUFFER,C),T.depthBuffer){let dt=T.depthTexture,rt=dt&&dt.isDepthTexture?dt.type:null,wt=_(T.stencilBuffer,rt),Ft=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;At(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe(T),wt,T.width,T.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe(T),wt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,wt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ft,i.RENDERBUFFER,C)}else{let dt=T.textures;for(let rt=0;rt<dt.length;rt++){let wt=dt[rt],Ft=r.convert(wt.format,wt.colorSpace),nt=r.convert(wt.type),ct=E(wt.internalFormat,Ft,nt,wt.normalized,wt.colorSpace);At(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe(T),ct,T.width,T.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe(T),ct,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ct,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function et(C,T,X){let dt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rt=n.get(T.depthTexture);rt.__renderTarget=T;let wt=dt?T.depthTexture.image[0]:T.depthTexture.image;(!rt.__webglTexture||wt.width!==T.width||wt.height!==T.height)&&(wt.width=T.width,wt.height=T.height,T.depthTexture.needsUpdate=!0),dt?ht(T.depthTexture,0):vt(T.depthTexture,0);let Ft=rt.__webglTexture,nt=oe(T),ct=dt?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,Dt=T.depthTexture.format===ts?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ki)At(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Dt,ct,Ft,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,Dt,ct,Ft,0);else if(T.depthTexture.format===ts)At(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Dt,ct,Ft,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,Dt,ct,Ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Lt(C){let T=n.get(C),X=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let dt=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),dt){let rt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,dt.removeEventListener("dispose",rt)};dt.addEventListener("dispose",rt),T.__depthDisposeCallback=rt}T.__boundDepthTexture=dt}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(X)for(let dt=0;dt<6;dt++)et(T.__webglFramebuffer[dt],C,dt);else C.texture.mipmaps.length>0?et(T.__webglFramebuffer[0],C,0):et(T.__webglFramebuffer,C,0);else if(X){T.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[dt]),T.__webglDepthbuffer[dt]===void 0)T.__webglDepthbuffer[dt]=i.createRenderbuffer(),Ot(T.__webglDepthbuffer[dt],C,!1);else{let rt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=T.__webglDepthbuffer[dt];i.bindRenderbuffer(i.RENDERBUFFER,wt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,wt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Ot(T.__webglDepthbuffer,C,!1);else{let rt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,wt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,wt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Et(C,T,X){let dt=n.get(C);T!==void 0&&ut(dt.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&Lt(C)}function Nt(C){let T=C.texture,X=n.get(C),dt=n.get(T);C.addEventListener("dispose",O),R(C);let rt=C.textures,wt=C.isWebGLCubeRenderTarget===!0,Ft=rt.length>1;if(Ft||(dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture()),dt.__version=T.version,o.memory.textures++),wt){X.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(T.mipmaps.length>0){X.__webglFramebuffer[nt]=[];for(let ct=0;ct<T.mipmaps.length;ct++)X.__webglFramebuffer[nt][ct]=i.createFramebuffer()}else X.__webglFramebuffer[nt]=i.createFramebuffer()}else{if(T.mipmaps.length>0){X.__webglFramebuffer=[];for(let nt=0;nt<T.mipmaps.length;nt++)X.__webglFramebuffer[nt]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(Ft)for(let nt=0,ct=rt.length;nt<ct;nt++){let Dt=n.get(rt[nt]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&At(C)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let nt=0;nt<rt.length;nt++){let ct=rt[nt];X.__webglColorRenderbuffer[nt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[nt]);let Dt=r.convert(ct.format,ct.colorSpace),B=r.convert(ct.type),lt=E(ct.internalFormat,Dt,B,ct.normalized,ct.colorSpace,C.isXRRenderTarget===!0),it=oe(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,it,lt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,X.__webglColorRenderbuffer[nt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),Ot(X.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(wt){e.bindTexture(i.TEXTURE_CUBE_MAP,dt.__webglTexture),ee(i.TEXTURE_CUBE_MAP,T);for(let nt=0;nt<6;nt++)if(T.mipmaps.length>0)for(let ct=0;ct<T.mipmaps.length;ct++)ut(X.__webglFramebuffer[nt][ct],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,ct);else ut(X.__webglFramebuffer[nt],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);S(T)?y(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Ft){for(let nt=0,ct=rt.length;nt<ct;nt++){let Dt=rt[nt],B=n.get(Dt),lt=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(lt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,B.__webglTexture),ee(lt,Dt),ut(X.__webglFramebuffer,C,Dt,i.COLOR_ATTACHMENT0+nt,lt,0),S(Dt)&&y(lt)}e.unbindTexture()}else{let nt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(nt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,dt.__webglTexture),ee(nt,T),T.mipmaps.length>0)for(let ct=0;ct<T.mipmaps.length;ct++)ut(X.__webglFramebuffer[ct],C,T,i.COLOR_ATTACHMENT0,nt,ct);else ut(X.__webglFramebuffer,C,T,i.COLOR_ATTACHMENT0,nt,0);S(T)?y(nt):T.mipmaps.length>0&&i.texParameteri(nt,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&Lt(C)}function k(C){let T=C.textures;for(let X=0,dt=T.length;X<dt;X++){let rt=T[X];if(S(rt)&&rt.mipmapsAutoUpdate===!0){let wt=b(C),Ft=n.get(rt).__webglTexture;e.bindTexture(wt,Ft),y(wt),e.unbindTexture()}}}let ue=[];function ne(C){if(C.samples>0){if(At(C)===!1){let T=C.textures,X=C.width,dt=C.height,rt=i.COLOR_BUFFER_BIT,wt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ft=n.get(C),nt=T.length>1;if(nt)for(let Dt=0;Dt<T.length;Dt++)e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let Dt=0;Dt<T.length;Dt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),nt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ft.__webglColorRenderbuffer[Dt]);let B=n.get(T[Dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,B,0)}i.blitFramebuffer(0,0,X,dt,0,0,X,dt,rt,i.NEAREST),l===!0&&(ue.length=0,ue.push(i.COLOR_ATTACHMENT0+Dt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&ue.push(wt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ue))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),nt)for(let Dt=0;Dt<T.length;Dt++){e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,Ft.__webglColorRenderbuffer[Dt]);let B=n.get(T[Dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,B,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let T=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function oe(C){return Math.min(s.maxSamples,C.samples)}function At(C){let T=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function le(C){let T=o.render.frame;h.get(C)!==T&&(h.set(C,T),C.update())}function Gt(C,T){let X=C.colorSpace,dt=C.format,rt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||X!==no&&X!==bi&&(Ee.getTransfer(X)===Fe?(dt!==Si||rt!==kn)&&ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ce("WebGLTextures: Unsupported texture color space:",X)),T}function Yt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=It,this.resetTextureUnits=W,this.getTextureUnits=Z,this.setTextureUnits=st,this.setTexture2D=vt,this.setTexture2DArray=Tt,this.setTexture3D=zt,this.setTextureCube=ht,this.rebindTextures=Et,this.setupRenderTarget=Nt,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=Lt,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=At,this.dispose=L}function Q_(i,t){function e(n,s=bi){let r,o=Ee.getTransfer(s);if(n===kn)return i.UNSIGNED_BYTE;if(n===wl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Tl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Th)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ah)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Eh)return i.BYTE;if(n===wh)return i.SHORT;if(n===Ir)return i.UNSIGNED_SHORT;if(n===El)return i.INT;if(n===Qn)return i.UNSIGNED_INT;if(n===li)return i.FLOAT;if(n===ti)return i.HALF_FLOAT;if(n===Rh)return i.ALPHA;if(n===Ch)return i.RGB;if(n===Si)return i.RGBA;if(n===Ki)return i.DEPTH_COMPONENT;if(n===ts)return i.DEPTH_STENCIL;if(n===Al)return i.RED;if(n===Rl)return i.RED_INTEGER;if(n===vs)return i.RG;if(n===Cl)return i.RG_INTEGER;if(n===Pl)return i.RGBA_INTEGER;if(n===Lo||n===No||n===Do||n===Uo)if(o===Fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Lo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Lo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Uo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Il||n===Ll||n===Nl||n===Dl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Il)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ll)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Nl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Dl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ul||n===Fl||n===Ol||n===Bl||n===zl||n===Fo||n===Hl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ul||n===Fl)return o===Fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ol)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Bl)return r.COMPRESSED_R11_EAC;if(n===zl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Fo)return r.COMPRESSED_RG11_EAC;if(n===Hl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===kl||n===Gl||n===Vl||n===Wl||n===ql||n===Xl||n===Yl||n===$l||n===Zl||n===Jl||n===Kl||n===jl||n===Ql||n===tc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===kl)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Gl)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Vl)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wl)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ql)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xl)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Yl)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$l)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Zl)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Jl)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Kl)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jl)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ql)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===tc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ec||n===nc||n===ic)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ec)return o===Fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===nc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ic)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sc||n===rc||n===Oo||n===oc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===sc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===rc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Oo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===oc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===qs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var tv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ev=`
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

}`,Kh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new uo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new cn({vertexShader:tv,fragmentShader:ev,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ae(new Re(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jh=class extends Ii{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,v=typeof XRWebGLBinding<"u",m=new Kh,g={},x=e.getContextAttributes(),S=null,y=null,b=[],E=[],_=new pt,M=null,R=null,A=new dn;A.viewport=new Ue;let I=new dn;I.viewport=new Ue;let O=[A,I],z=new _l,P=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let vt=b[Q];return vt===void 0&&(vt=new Mr,b[Q]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function(Q){let vt=b[Q];return vt===void 0&&(vt=new Mr,b[Q]=vt),vt.getGripSpace()},this.getHand=function(Q){let vt=b[Q];return vt===void 0&&(vt=new Mr,b[Q]=vt),vt.getHandSpace()};function V(Q){let vt=E.indexOf(Q.inputSource);if(vt===-1)return;let Tt=b[vt];Tt!==void 0&&(Tt.update(Q.inputSource,Q.frame,c||o),Tt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function D(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",j);for(let Q=0;Q<b.length;Q++){let vt=E[Q];vt!==null&&(E[Q]=null,b[Q].disconnect(vt))}P=null,L=null,m.reset();for(let Q in g)delete g[Q];if(t.setRenderTarget(S),d=null,f=null,u=null,s=null,y=null,It.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(_.width,_.height,!1),R!==null){let Q=R.camera;Q.fov=R.fov,Q.zoom=R.zoom,Q.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",D),s.addEventListener("inputsourceschange",j),x.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Tt=null,zt=null,ht=null;x.depth&&(ht=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Tt=x.stencil?ts:Ki,zt=x.stencil?qs:Qn);let Mt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Mt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new On(f.textureWidth,f.textureHeight,{format:Si,type:kn,depthTexture:new _i(f.textureWidth,f.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,Tt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Tt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Tt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new On(d.framebufferWidth,d.framebufferHeight,{format:Si,type:kn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),It.setContext(s),It.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(Q){for(let vt=0;vt<Q.removed.length;vt++){let Tt=Q.removed[vt],zt=E.indexOf(Tt);zt>=0&&(E[zt]=null,b[zt].disconnect(Tt))}for(let vt=0;vt<Q.added.length;vt++){let Tt=Q.added[vt],zt=E.indexOf(Tt);if(zt===-1){for(let Mt=0;Mt<b.length;Mt++)if(Mt>=E.length){E.push(Tt),zt=Mt;break}else if(E[Mt]===null){E[Mt]=Tt,zt=Mt;break}if(zt===-1)break}let ht=b[zt];ht&&ht.connect(Tt)}}function q(Q,vt){vt===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(vt.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let vt=Q.near,Tt=Q.far;m.texture!==null&&(m.depthNear>0&&(vt=m.depthNear),m.depthFar>0&&(Tt=m.depthFar)),z.near=I.near=A.near=vt,z.far=I.far=A.far=Tt,(P!==z.near||L!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),P=z.near,L=z.far),z.layers.mask=Q.layers.mask|6,A.layers.mask=z.layers.mask&-5,I.layers.mask=z.layers.mask&-3;let zt=Q.parent,ht=z.cameras;q(z,zt);for(let Mt=0;Mt<ht.length;Mt++)q(ht[Mt],zt);z.projectionMatrix.copy(A.projectionMatrix),z.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&Q.isPerspectiveCamera&&(R={camera:Q,fov:Q.fov,zoom:Q.zoom}),W(Q,z,zt)};function W(Q,vt,Tt){Tt===null?Q.matrix.copy(vt.matrixWorld):(Q.matrix.copy(Tt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(vt.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(vt.projectionMatrix),Q.projectionMatrixInverse.copy(vt.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=vr*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Q){l=Q,f!==null&&(f.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(Q){return g[Q]};let Z=null;function st(Q,vt){if(h=vt.getViewerPose(c||o),p=vt,h!==null){let Tt=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let zt=!1;Tt.length!==z.cameras.length&&(z.cameras.length=0,zt=!0);for(let qt=0;qt<Tt.length;qt++){let ee=Tt[qt],te=null;if(d!==null)te=d.getViewport(ee);else{let J=u.getViewSubImage(f,ee);te=J.viewport,qt===0&&(t.setRenderTargetTextures(y,J.colorTexture,J.depthStencilTexture),t.setRenderTarget(y))}let N=O[qt];N===void 0&&(N=new dn,N.layers.enable(qt),N.viewport=new Ue,O[qt]=N),N.matrix.fromArray(ee.transform.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale),N.projectionMatrix.fromArray(ee.projectionMatrix),N.projectionMatrixInverse.copy(N.projectionMatrix).invert(),N.viewport.set(te.x,te.y,te.width,te.height),qt===0&&(z.matrix.copy(N.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),zt===!0&&z.cameras.push(N)}let ht=s.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let qt=u.getDepthInformation(Tt[0]);qt&&qt.isValid&&qt.texture&&m.init(qt,s.renderState)}if(ht&&ht.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let qt=0;qt<Tt.length;qt++){let ee=Tt[qt].camera;if(ee){let te=g[ee];te||(te=new uo,g[ee]=te);let N=u.getCameraImage(ee);te.sourceTexture=N}}}}for(let Tt=0;Tt<b.length;Tt++){let zt=E[Tt],ht=b[Tt];zt!==null&&ht!==void 0&&ht.update(zt,vt,c||o)}Z&&Z(Q,vt),vt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:vt}),p=null}let It=new Mf;It.setAnimationLoop(st),this.setAnimationLoop=function(Q){Z=Q},this.dispose=function(){}}},nv=new we,If=new pe;If.set(-1,0,0,0,1,0,0,0,1);function iv(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,zh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,x,S,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,x,S):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===en&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===en&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let x=t.get(g),S=x.envMap,y=x.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(nv.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(If),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,x,S){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*x,m.scale.value=S*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,x){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===en&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let x=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function sv(i,t,e,n){let s={},r={};function o(x,S){let y=S.program;n.uniformBlockBinding(x,y,s[x.id])}function a(x,S){let y=s[x.id];y===void 0&&(p(x),y=l(x),s[x.id]=y,x.addEventListener("dispose",m));let b=S.program;n.updateUBOMapping(x,b);let E=t.render.frame;r[x.id]!==E&&(c(x),r[x.id]=E)}function l(x){let S=i.createBuffer(),y=x.__size,b=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,y,b),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(x){let S=s[x.id],y=x.uniforms,b=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let E=0,_=y.length;E<_;E++){let M=y[E];if(Array.isArray(M))for(let R=0,A=M.length;R<A;R++)h(M[R],E,R,b);else h(M,E,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,S,y,b){if(f(x,S,y,b)===!0){let E=x.__offset,_=x.value;if(Array.isArray(_)){let M=0;for(let R=0;R<_.length;R++){let A=_[R],I=v(A,!0);u(A,x.__data,M),M+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,x.__data)}}function u(x,S,y){typeof x=="number"||typeof x=="boolean"?S[y]=x:x.isMatrix3?(S[y]=x.elements[0],S[y+1]=x.elements[1],S[y+2]=x.elements[2],S[y+3]=0,S[y+4]=x.elements[3],S[y+5]=x.elements[4],S[y+6]=x.elements[5],S[y+7]=0,S[y+8]=x.elements[6],S[y+9]=x.elements[7],S[y+10]=x.elements[8],S[y+11]=0):ArrayBuffer.isView(x)?S.set(x.subarray(0,S.length-y),y):x.toArray(S,y)}function f(x,S,y,b){let E=x.value,_=S+"_"+y;if(Array.isArray(E)){b[_]===void 0&&(b[_]=[]);let M=b[_],R=!1;for(let A=0;A<E.length;A++)d(E[A],M,A)===!0&&(R=!0);return R}return d(E,b,_)}function d(x,S,y){if(S[y]===void 0)return typeof x=="number"||typeof x=="boolean"?S[y]=x:ArrayBuffer.isView(x)?S[y]=x.slice():S[y]=x.clone(),!0;{let b=S[y];if(typeof x=="number"||typeof x=="boolean"){if(b!==x)return S[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(b.equals(x)===!1)return b.copy(x),!0}}return!1}function p(x){let S=x.uniforms,y=0,b=16;for(let _=0,M=S.length;_<M;_++){let R=Array.isArray(S[_])?S[_]:[S[_]];for(let A=0,I=R.length;A<I;A++){let O=R[A],z=Array.isArray(O.value)?O.value:[O.value],P=Array.isArray(S[_])||Array.isArray(O.value),L=y;for(let D=0,j=z.length;D<j;D++){let q=z[D],W=v(q,P),Z=y%b,st=Z%W.boundary,It=Z+st;y+=st,It!==0&&b-It<W.storage&&(y+=b-It),D===0&&(L=y),y+=W.storage}let V=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new V((y-L)/Float32Array.BYTES_PER_ELEMENT),O.__offset=L}}let E=y%b;return E>0&&(y+=b-E),x.__size=y,x.__cache={},this}function v(x,S){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):ie("WebGLRenderer: Unsupported uniform value type.",x),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(x){let S=x.target;S.removeEventListener("dispose",m),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:g}}var rv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ui=null;function ov(){return Ui===null&&(Ui=new Us(rv,16,16,vs,ti),Ui.name="DFG_LUT",Ui.minFilter=Sn,Ui.magFilter=Sn,Ui.wrapS=Pi,Ui.wrapT=Pi,Ui.generateMipmaps=!1,Ui.needsUpdate=!0),Ui}var cc=class{constructor(t={}){let{canvas:e=zd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=kn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let v=d,m=new Set([Pl,Cl,Rl]),g=new Set([kn,Qn,Ir,qs,wl,Tl]),x=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,E=null,_=[],M=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,I=!1,O=null,z=null,P=null,L=null;this._outputColorSpace=rn;let V=0,D=0,j=null,q=-1,W=null,Z=new Ue,st=new Ue,It=null,Q=new Ht(0),vt=0,Tt=e.width,zt=e.height,ht=1,Mt=null,he=null,qt=new Ue(0,0,Tt,zt),ee=new Ue(0,0,Tt,zt),te=!1,N=new ps,J=new Ka,tt=!1,at=!1,ut=new we,Ot=new F,et=new Ue,Lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Et=!1;function Nt(){return j===null?ht:1}let k=n;function ue(w,U){return e.getContext(w,U)}let ne,oe,At,le,Gt,Yt,C,T,X,dt,rt,wt,Ft,nt,ct,Dt,B,lt,it,ft,mt,St,$t;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",jt,!1),e.addEventListener("webglcontextrestored",de,!1),e.addEventListener("webglcontextcreationerror",kt,!1),k===null){let U="webgl2";if(k=ue(U,w),k===null)throw ue(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ge()}catch(w){throw e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",de,!1),e.removeEventListener("webglcontextcreationerror",kt,!1),ce("WebGLRenderer: "+w.message),w}function ge(){ne=new xx(k),ne.init(),mt=new Q_(k,ne),oe=new ox(k,ne,t,mt),At=new K_(k,ne),oe.reversedDepthBuffer&&f&&At.buffers.depth.setReversed(!0),z=k.createFramebuffer(),P=k.createFramebuffer(),L=k.createFramebuffer(),le=new yx(k),Gt=new O_,Yt=new j_(k,ne,At,Gt,oe,mt,le),C=new gx(A),T=new S0(k),St=new sx(k,T),X=new _x(k,T,le,St),dt=new Sx(k,X,T,St,le),lt=new Mx(k,oe,Yt),ct=new ax(Gt),rt=new F_(A,C,ne,oe,St,ct),wt=new iv(A,Gt),Ft=new z_,nt=new q_(ne),B=new ix(A,C,At,dt,p,l),Dt=new J_(A,dt,oe),$t=new sv(k,le,oe,At),it=new rx(k,ne,le),ft=new vx(k,ne,le),le.programs=rt.programs,A.capabilities=oe,A.extensions=ne,A.properties=Gt,A.renderLists=Ft,A.shadowMap=Dt,A.state=At,A.info=le}v!==kn&&(R=new Ex(v,e.width,e.height,a,s,r));let Rt=new jh(A,k);this.xr=Rt,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let w=ne.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ne.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ht},this.setPixelRatio=function(w){w!==void 0&&(ht=w,this.setSize(Tt,zt,!1))},this.getSize=function(w){return w.set(Tt,zt)},this.setSize=function(w,U,Y=!0){if(Rt.isPresenting){ie("WebGLRenderer: Can't change size while VR device is presenting.");return}Tt=w,zt=U,e.width=Math.floor(w*ht),e.height=Math.floor(U*ht),Y===!0&&(e.style.width=w+"px",e.style.height=U+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(Tt*ht,zt*ht).floor()},this.setDrawingBufferSize=function(w,U,Y){Tt=w,zt=U,ht=Y,e.width=Math.floor(w*Y),e.height=Math.floor(U*Y),this.setViewport(0,0,w,U)},this.setEffects=function(w){if(v===kn){ce("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let U=0;U<w.length;U++)if(w[U].isOutputPass===!0){ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(Z)},this.getViewport=function(w){return w.copy(qt)},this.setViewport=function(w,U,Y,G){w.isVector4?qt.set(w.x,w.y,w.z,w.w):qt.set(w,U,Y,G),At.viewport(Z.copy(qt).multiplyScalar(Nt()).round())},this.getScissor=function(w){return w.copy(ee)},this.setScissor=function(w,U,Y,G){w.isVector4?ee.set(w.x,w.y,w.z,w.w):ee.set(w,U,Y,G),At.scissor(st.copy(ee).multiplyScalar(Nt()).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(w){At.setScissorTest(te=w)},this.setOpaqueSort=function(w){Mt=w},this.setTransparentSort=function(w){he=w},this.getClearColor=function(w){return w.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(w=!0,U=!0,Y=!0){let G=0;if(w){let $=!1;if(j!==null){let yt=j.texture.format;$=m.has(yt)}if($){let yt=j.texture.type,Bt=g.has(yt),gt=B.getClearColor(),Ut=B.getClearAlpha(),Vt=gt.r,se=gt.g,Se=gt.b;Bt?(x[0]=Vt,x[1]=se,x[2]=Se,x[3]=Ut,k.clearBufferuiv(k.COLOR,0,x)):(S[0]=Vt,S[1]=se,S[2]=Se,S[3]=Ut,k.clearBufferiv(k.COLOR,0,S))}else G|=k.COLOR_BUFFER_BIT}U&&(G|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(G|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&k.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),O=w},this.dispose=function(){e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",de,!1),e.removeEventListener("webglcontextcreationerror",kt,!1),B.dispose(),Ft.dispose(),nt.dispose(),Yt.dispose(),Gt.dispose(),C.dispose(),dt.dispose(),X.dispose(),St.dispose(),$t.dispose(),rt.dispose(),Rt.dispose(),Rt.removeEventListener("sessionstart",ei),Rt.removeEventListener("sessionend",Hr),Ri.stop()};function jt(w){w.preventDefault(),Dh("WebGLRenderer: Context Lost."),I=!0}function de(){Dh("WebGLRenderer: Context Restored."),I=!1;let w=le.autoReset,U=Dt.enabled,Y=Dt.autoUpdate,G=Dt.needsUpdate,$=Dt.type;ge(),le.autoReset=w,Dt.enabled=U,Dt.autoUpdate=Y,Dt.needsUpdate=G,Dt.type=$}function kt(w){ce("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Te(w){let U=w.target;U.removeEventListener("dispose",Te),ke(U)}function ke(w){Wn(w),Gt.remove(w)}function Wn(w){let U=Gt.get(w).programs;U!==void 0&&(U.forEach(function(Y){rt.releaseProgram(Y)}),w.isShaderMaterial&&rt.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,Y,G,$,yt){U===null&&(U=Lt);let Bt=$.isMesh&&$.matrixWorld.determinantAffine()<0,gt=ot(w,U,Y,G,$);At.setMaterial(G,Bt);let Ut=Y.index,Vt=1;if(G.wireframe===!0){if(Ut=X.getWireframeAttribute(Y),Ut===void 0)return;Vt=2}let se=Y.drawRange,Se=Y.attributes.position,Zt=se.start*Vt,be=(se.start+se.count)*Vt;yt!==null&&(Zt=Math.max(Zt,yt.start*Vt),be=Math.min(be,(yt.start+yt.count)*Vt)),Ut!==null?(Zt=Math.max(Zt,0),be=Math.min(be,Ut.count)):Se!=null&&(Zt=Math.max(Zt,0),be=Math.min(be,Se.count));let on=be-Zt;if(on<0||on===1/0)return;St.setup($,G,gt,Y,Ut);let Ve,Ge=it;if(Ut!==null&&(Ve=T.get(Ut),Ge=ft,Ge.setIndex(Ve)),$.isMesh)G.wireframe===!0?(At.setLineWidth(G.wireframeLinewidth*Nt()),Ge.setMode(k.LINES)):Ge.setMode(k.TRIANGLES);else if($.isLine){let wn=G.linewidth;wn===void 0&&(wn=1),At.setLineWidth(wn*Nt()),$.isLineSegments?Ge.setMode(k.LINES):$.isLineLoop?Ge.setMode(k.LINE_LOOP):Ge.setMode(k.LINE_STRIP)}else $.isPoints?Ge.setMode(k.POINTS):$.isSprite&&Ge.setMode(k.TRIANGLES);if($.isBatchedMesh)if(ne.get("WEBGL_multi_draw"))Ge.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let wn=$._multiDrawStarts,Jt=$._multiDrawCounts,Fn=$._multiDrawCount,De=Ut?T.get(Ut).bytesPerElement:1,Rs=Gt.get(G).currentProgram.getUniforms();for(let Tn=0;Tn<Fn;Tn++)Rs.setValue(k,"_gl_DrawID",Tn),Ge.render(wn[Tn]/De,Jt[Tn])}else if($.isInstancedMesh)Ge.renderInstances(Zt,on,$.count);else if(Y.isInstancedBufferGeometry){let wn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Jt=Math.min(Y.instanceCount,wn);Ge.renderInstances(Zt,on,Jt)}else Ge.render(Zt,on)};function aa(w,U,Y,G){O!==null&&w.isNodeMaterial&&O.setObject(G,w),tt===!0&&ct.setState(w,Y,!1),w.transparent===!0&&w.side===Oe&&w.forceSinglePass===!1?(w.side=en,w.needsUpdate=!0,As(w,U,G),w.side=Kn,w.needsUpdate=!0,As(w,U,G),w.side=Oe):As(w,U,G)}this.compile=function(w,U,Y=null){Y===null&&(Y=w),O!==null&&O.renderStart(w,U,Y),E=nt.get(Y),E.init(U),M.push(E),Y.traverseVisible(function($){$.isLight&&$.layers.test(U.layers)&&(E.pushLight($),$.castShadow&&E.pushShadow($))}),w!==Y&&w.traverseVisible(function($){$.isLight&&$.layers.test(U.layers)&&(E.pushLight($),$.castShadow&&E.pushShadow($))}),E.setupLights(),O!==null&&O.updateLights(E.state.lightsArray),at=this.localClippingEnabled,tt=ct.init(this.clippingPlanes,at),tt===!0&&ct.setGlobalState(this.clippingPlanes,U),O!==null&&Dt.render(E.state.shadowsArray,Y,U);let G=new Set;return w.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let yt=$.material;if(yt)if(Array.isArray(yt))for(let Bt=0;Bt<yt.length;Bt++){let gt=yt[Bt];aa(gt,Y,U,$),G.add(gt)}else aa(yt,Y,U,$),G.add(yt)}),E=M.pop(),O!==null&&O.renderEnd(),G},this.compileAsync=function(w,U,Y=null){let G=this.compile(w,U,Y);return new Promise($=>{function yt(){if(G.forEach(function(Bt){let Ut=Gt.get(Bt).currentProgram;(Ut===void 0||Ut.isReady())&&G.delete(Bt)}),G.size===0){$(w);return}setTimeout(yt,10)}ne.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let Ts=null;function Rc(w){Ts&&Ts(w)}function ei(){Ri.stop()}function Hr(){Ri.start()}let Ri=new Mf;Ri.setAnimationLoop(Rc),typeof self<"u"&&Ri.setContext(self),this.setAnimationLoop=function(w){Ts=w,Rt.setAnimationLoop(w),w===null?Ri.stop():Ri.start()},Rt.addEventListener("sessionstart",ei),Rt.addEventListener("sessionend",Hr),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){ce("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;O!==null&&O.renderStart(w,U);let Y=Rt.enabled===!0&&Rt.isPresenting===!0,G=R!==null&&(j===null||Y)&&R.begin(A,j);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Rt.enabled===!0&&Rt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(Rt.cameraAutoUpdate===!0&&Rt.updateCamera(U),U=Rt.getCamera()),w.isScene===!0&&w.onBeforeRender(A,w,U,j),E=nt.get(w,M.length),E.init(U),E.state.textureUnits=Yt.getTextureUnits(),M.push(E),ut.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?J.setFromArrayCamera(U):N.setFromProjectionMatrix(ut,ii,U.reversedDepth),at=this.localClippingEnabled,tt=ct.init(this.clippingPlanes,at),b=Ft.get(w,_.length),b.init(),_.push(b),this.info.render.frame++,Rt.enabled===!0&&Rt.isPresenting===!0){let Bt=A.xr.getDepthSensingMesh();Bt!==null&&kr(Bt,U,-1/0,A.sortObjects)}kr(w,U,0,A.sortObjects),b.finish(),O!==null&&O.updateLights(E.state.lightsArray),A.sortObjects===!0&&b.sort(Mt,he),Et=Rt.enabled===!1||Rt.isPresenting===!1||Rt.hasDepthSensing()===!1,Et&&B.addToRenderList(b,w),this.info.autoReset===!0&&this.info.reset(),tt===!0&&ct.beginShadows();let $=E.state.shadowsArray;if(Dt.render($,w,U),tt===!0&&ct.endShadows(),(G&&R.hasRenderPass())===!1){let Bt=b.opaque,gt=b.transmissive;if(E.setupLights(),U.isArrayCamera){let Ut=U.cameras;if(gt.length>0)for(let Vt=0,se=Ut.length;Vt<se;Vt++){let Se=Ut[Vt];ca(Bt,gt,w,Se)}Et&&B.render(w);for(let Vt=0,se=Ut.length;Vt<se;Vt++){let Se=Ut[Vt];la(b,w,Se,Se.viewport)}}else gt.length>0&&ca(Bt,gt,w,U),Et&&B.render(w),la(b,w,U)}j!==null&&D===0&&(Yt.updateMultisampleRenderTarget(j),Yt.updateRenderTargetMipmap(j)),G&&R.end(A),w.isScene===!0&&w.onAfterRender(A,w,U),St.resetDefaultState(),q=-1,W=null,M.pop(),M.length>0?(E=M[M.length-1],Yt.setTextureUnits(E.state.textureUnits),tt===!0&&ct.setGlobalState(A.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?b=_[_.length-1]:b=null,O!==null&&O.renderEnd()};function kr(w,U,Y,G){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)Y=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)E.pushLight(w),w.castShadow&&E.pushShadow(w);else if(w.isSprite){let Bt=U.isArrayCamera?J:N;if(!w.frustumCulled||w.intersectsFrustum(Bt)){G&&et.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ut);let gt=dt.update(w),Ut=w.material;Ut.visible&&b.push(w,gt,Ut,Y,et.z,null,U)}}else if(w.isMesh||w.isLine||w.isPoints){let Bt=U.isArrayCamera?J:N;if(!w.frustumCulled||w.intersectsFrustum(Bt)){let gt=dt.update(w),Ut=w.material;if(G&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),et.copy(w.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),et.copy(gt.boundingSphere.center)),et.applyMatrix4(w.matrixWorld).applyMatrix4(ut)),Array.isArray(Ut)){let Vt=gt.groups;for(let se=0,Se=Vt.length;se<Se;se++){let Zt=Vt[se],be=Ut[Zt.materialIndex];be&&be.visible&&b.push(w,gt,be,Y,et.z,Zt,U)}}else Ut.visible&&b.push(w,gt,Ut,Y,et.z,null,U)}}}let yt=w.children;for(let Bt=0,gt=yt.length;Bt<gt;Bt++)kr(yt[Bt],U,Y,G)}function la(w,U,Y,G){let{opaque:$,transmissive:yt,transparent:Bt}=w;E.setupLightsView(Y),tt===!0&&ct.setGlobalState(A.clippingPlanes,Y),G&&At.viewport(Z.copy(G)),$.length>0&&Gi($,U,Y),yt.length>0&&Gi(yt,U,Y),Bt.length>0&&Gi(Bt,U,Y),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function ca(w,U,Y,G){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[G.id]===void 0){let Zt=ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[G.id]=new On(1,1,{generateMipmaps:!0,type:Zt?ti:kn,minFilter:jn,samples:Math.max(4,oe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ee.workingColorSpace})}let yt=E.state.transmissionRenderTarget[G.id],Bt=G.viewport||Z;yt.setSize(Bt.z*A.transmissionResolutionScale,Bt.w*A.transmissionResolutionScale);let gt=A.getRenderTarget(),Ut=A.getActiveCubeFace(),Vt=A.getActiveMipmapLevel();A.setRenderTarget(yt),A.getClearColor(Q),vt=A.getClearAlpha(),vt<1&&A.setClearColor(16777215,.5),A.clear(),Et&&B.render(Y);let se=A.toneMapping;A.toneMapping=ai;let Se=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),E.setupLightsView(G),tt===!0&&ct.setGlobalState(A.clippingPlanes,G),Gi(w,Y,G),Yt.updateMultisampleRenderTarget(yt),Yt.updateRenderTargetMipmap(yt),ne.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let be=0,on=U.length;be<on;be++){let Ve=U[be],{object:Ge,geometry:wn,material:Jt,group:Fn}=Ve;if(Jt.side===Oe&&Ge.layers.test(G.layers)){let De=Jt.side;Jt.side=en,Jt.needsUpdate=!0,Gr(Ge,Y,G,wn,Jt,Fn),Jt.side=De,Jt.needsUpdate=!0,Zt=!0}}Zt===!0&&(Yt.updateMultisampleRenderTarget(yt),Yt.updateRenderTargetMipmap(yt))}A.setRenderTarget(gt,Ut,Vt),A.setClearColor(Q,vt),Se!==void 0&&(G.viewport=Se),A.toneMapping=se}function Gi(w,U,Y){let G=U.isScene===!0?U.overrideMaterial:null;for(let $=0,yt=w.length;$<yt;$++){let Bt=w[$],{object:gt,geometry:Ut,group:Vt}=Bt,se=Bt.material;se.allowOverride===!0&&G!==null&&(se=G),gt.layers.test(Y.layers)&&Gr(gt,U,Y,Ut,se,Vt)}}function Gr(w,U,Y,G,$,yt){O!==null&&$.isNodeMaterial&&O.setObject(w,$),w.onBeforeRender(A,U,Y,G,$,yt),w.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),$.onBeforeRender(A,U,Y,G,w,yt),$.transparent===!0&&$.side===Oe&&$.forceSinglePass===!1?($.side=en,$.needsUpdate=!0,A.renderBufferDirect(Y,U,G,$,w,yt),$.side=Kn,$.needsUpdate=!0,A.renderBufferDirect(Y,U,G,$,w,yt),$.side=Oe):A.renderBufferDirect(Y,U,G,$,w,yt),w.onAfterRender(A,U,Y,G,$,yt)}function Vr(w){let U=0;for(let Y of w)Y.texture!==null&&U++;return U}function As(w,U,Y){U.isScene!==!0&&(U=Lt);let G=Gt.get(w),$=E.state.lights,yt=E.state.shadowsArray,Bt=$.state.version,gt=rt.getParameters(w,$.state,yt,U,Y,E.state.lightProbeGridArray),Ut=rt.getProgramCacheKey(gt),Vt=G.programs;G.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?U.environment:null,G.fog=U.fog;let se=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;G.envMap=C.get(w.envMap||G.environment,se),G.envMapRotation=G.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,Vt===void 0&&(w.addEventListener("dispose",Te),Vt=new Map,G.programs=Vt,G.programVariants=new Map);let Se=Vt.get(Ut);if(Se!==void 0){if(G.currentProgram===Se&&G.lightsStateVersion===Bt)return H(w,gt),Se}else gt.uniforms=rt.getUniforms(w),O!==null&&w.isNodeMaterial&&O.build(w,Y,gt),w.onBeforeCompile(gt,A),Se=rt.acquireProgram(gt,Ut),Vt.set(Ut,Se),G.uniforms=gt.uniforms;let Zt=G.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Zt.clippingPlanes=ct.uniform),H(w,gt),G.needsLights=Ct(w),G.lightsStateVersion=Bt,G.needsLights&&(Zt.ambientLightColor.value=$.state.ambient,Zt.lightProbe.value=$.state.probe,Zt.sunLights.value=$.state.sun,Zt.sunLightShadows.value=$.state.sunShadow,Zt.directionalLights.value=$.state.directional,Zt.directionalLightShadows.value=$.state.directionalShadow,Zt.spotLights.value=$.state.spot,Zt.spotLightShadows.value=$.state.spotShadow,Zt.rectAreaLights.value=$.state.rectArea,Zt.ltc_1.value=$.state.rectAreaLTC1,Zt.ltc_2.value=$.state.rectAreaLTC2,Zt.pointLights.value=$.state.point,Zt.pointLightShadows.value=$.state.pointShadow,Zt.hemisphereLights.value=$.state.hemi,Zt.sunShadowMatrix.value=$.state.sunShadowMatrix,Zt.sunShadowCascade.value=$.state.sunShadowCascade,Zt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Zt.spotLightMatrix.value=$.state.spotLightMatrix,Zt.spotLightMap.value=$.state.spotLightMap,Zt.pointShadowMatrix.value=$.state.pointShadowMatrix),G.numLightProbeGrids=Vr(E.state.lightProbeGridArray),G.currentProgram=Se,G.uniformsList=null,Se}function ha(w,U,Y,G,$){let yt=Gt.get(w),Bt=yt.currentProgram.id+","+G+","+$,gt=yt.programVariants.get(Bt);return gt===void 0?(gt=As(w,U,Y),yt.programVariants.set(Bt,gt)):(yt.currentProgram=gt,yt.uniformsList=null,yt.outputColorSpace=G,yt.toneMapping=$),gt}function ua(w){if(w.uniformsList===null){let U=w.currentProgram.getUniforms();w.uniformsList=Lr.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function H(w,U){let Y=Gt.get(w);Y.outputColorSpace=U.outputColorSpace,Y.batching=U.batching,Y.batchingColor=U.batchingColor,Y.instancing=U.instancing,Y.instancingColor=U.instancingColor,Y.instancingMorph=U.instancingMorph,Y.skinning=U.skinning,Y.morphTargets=U.morphTargets,Y.morphNormals=U.morphNormals,Y.morphColors=U.morphColors,Y.morphTargetsCount=U.morphTargetsCount,Y.numClippingPlanes=U.numClippingPlanes,Y.numIntersection=U.numClipIntersection,Y.vertexAlphas=U.vertexAlphas,Y.vertexTangents=U.vertexTangents,Y.toneMapping=U.toneMapping}function ot(w,U,Y,G,$){U.isScene!==!0&&(U=Lt),Yt.resetTextureUnits();let yt=U.fog,Bt=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?U.environment:null,gt=j===null?A.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Ee.workingColorSpace,Ut=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Vt=C.get(G.envMap||Bt,Ut),se=G.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Se=!!Y.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Zt=!!Y.morphAttributes.position,be=!!Y.morphAttributes.normal,on=!!Y.morphAttributes.color,Ve=ai;G.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ve=A.toneMapping);let Ge=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,wn=Ge!==void 0?Ge.length:0,Jt=Gt.get(G),Fn=E.state.lights;if(tt===!0&&(at===!0||w!==W)){let Ke=w===W&&G.id===q;ct.setState(G,w,Ke)}let De=!1,Rs=!1;G.version===Jt.__version?Jt.needsLights&&Jt.lightsStateVersion!==Fn.state.version||$.isBatchedMesh&&Jt.batching===!1||!$.isBatchedMesh&&Jt.batching===!0||$.isBatchedMesh&&Jt.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Jt.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Jt.instancing===!1||!$.isInstancedMesh&&Jt.instancing===!0||$.isSkinnedMesh&&Jt.skinning===!1||!$.isSkinnedMesh&&Jt.skinning===!0||$.isInstancedMesh&&Jt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Jt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Jt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Jt.instancingMorph===!1&&$.morphTexture!==null||Jt.envMap!==Vt||G.fog===!0&&Jt.fog!==yt||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==ct.numPlanes||Jt.numIntersection!==ct.numIntersection)||Jt.vertexAlphas!==se||Jt.vertexTangents!==Se||Jt.morphTargets!==Zt||Jt.morphNormals!==be||Jt.morphColors!==on||Jt.morphTargetsCount!==wn||Jt.numLightProbeGrids!==Vr(E.state.lightProbeGridArray)?De=!0:(Jt.outputColorSpace!==gt||Jt.toneMapping!==Ve)&&(Rs=!0):(De=!0,Jt.__version=G.version);let Tn=Jt.currentProgram;(De===!0||Rs===!0)&&(Tn=Rs===!0?ha(G,U,$,gt,Ve):As(G,U,$),O&&G.isNodeMaterial&&O.onUpdateProgram(G,Tn,Jt));let da=!1,rs=!1,Cs=!1,Pe=Tn.getUniforms(),Mn=Jt.uniforms;if(At.useProgram(Tn.program)&&(da=!0,rs=!0,Cs=!0),G.id!==q&&(q=G.id,rs=!0),da||W!==w){At.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Pe.setValue(k,"projectionMatrix",w.projectionMatrix),Pe.setValue(k,"viewMatrix",w.matrixWorldInverse);let mn=Pe.map.cameraPosition;mn!==void 0&&mn.setValue(k,Ot.setFromMatrixPosition(w.matrixWorld)),oe.logarithmicDepthBuffer&&Pe.setValue(k,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Pe.setValue(k,"isOrthographic",w.isOrthographicCamera===!0),W!==w&&(W=w,rs=!0,Cs=!0)}if(Jt.needsLights&&(Fn.state.sunShadowMap.length>0&&Pe.setValue(k,"sunShadowMap",Fn.state.sunShadowMap,Yt),Fn.state.directionalShadowMap.length>0&&Pe.setValue(k,"directionalShadowMap",Fn.state.directionalShadowMap,Yt),Fn.state.spotShadowMap.length>0&&Pe.setValue(k,"spotShadowMap",Fn.state.spotShadowMap,Yt),Fn.state.pointShadowMap.length>0&&Pe.setValue(k,"pointShadowMap",Fn.state.pointShadowMap,Yt)),$.isSkinnedMesh){Pe.setOptional(k,$,"bindMatrix"),Pe.setOptional(k,$,"bindMatrixInverse");let Ke=$.skeleton;Ke&&(Ke.boneTexture===null&&Ke.computeBoneTexture(),Pe.setValue(k,"boneTexture",Ke.boneTexture,Yt))}$.isBatchedMesh&&(Pe.setOptional(k,$,"batchingTexture"),Pe.setValue(k,"batchingTexture",$._matricesTexture,Yt),Pe.setOptional(k,$,"batchingIdTexture"),Pe.setValue(k,"batchingIdTexture",$._indirectTexture,Yt),Pe.setOptional(k,$,"batchingColorTexture"),$._colorsTexture!==null&&Pe.setValue(k,"batchingColorTexture",$._colorsTexture,Yt));let pi=Y.morphAttributes;if((pi.position!==void 0||pi.normal!==void 0||pi.color!==void 0)&&lt.update($,Y,Tn),(rs||Jt.receiveShadow!==$.receiveShadow)&&(Jt.receiveShadow=$.receiveShadow,Pe.setValue(k,"receiveShadow",$.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&U.environment!==null&&(Mn.envMapIntensity.value=U.environmentIntensity),Mn.dfgLUT!==void 0&&(Mn.dfgLUT.value=ov()),rs){if(Pe.setValue(k,"toneMappingExposure",A.toneMappingExposure),Jt.needsLights&&xt(Mn,Cs),yt&&G.fog===!0&&wt.refreshFogUniforms(Mn,yt),wt.refreshMaterialUniforms(Mn,G,ht,zt,E.state.transmissionRenderTarget[w.id]),Jt.needsLights&&Jt.numLightProbeGrids>0){let Ke=y,mn=0;for(let Vi of E.state.lightProbeGridArray)Vi.texture!==null&&(Ke.textures[mn]=Vi.texture,Ke.min[mn]=Vi.boundingBox.min,Ke.max[mn]=Vi.boundingBox.max,Ke.resolution[mn]=Vi.resolution,mn++);for(let Vi in Ke)Ke[Vi].length=mn;Mn.probesSH.value=Ke.textures,Mn.probesMin.value=Ke.min,Mn.probesMax.value=Ke.max,Mn.probesResolution.value=Ke.resolution}Lr.upload(k,ua(Jt),Mn,Yt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Lr.upload(k,ua(Jt),Mn,Yt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Pe.setValue(k,"center",$.center),Pe.setValue(k,"modelViewMatrix",$.modelViewMatrix),Pe.setValue(k,"normalMatrix",$.normalMatrix),Pe.setValue(k,"modelMatrix",$.matrixWorld),G.uniformsGroups!==void 0){let Ke=G.uniformsGroups;for(let mn=0,Vi=Ke.length;mn<Vi;mn++){let Au=Ke[mn];$t.update(Au,Tn),$t.bind(Au,Tn)}}return Tn}function xt(w,U){w.ambientLightColor.needsUpdate=U,w.lightProbe.needsUpdate=U,w.sunLights.needsUpdate=U,w.sunLightShadows.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function Ct(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(w,U,Y){let G=Gt.get(w);G.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Gt.get(w.texture).__webglTexture=U,Gt.get(w.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:Y,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,U){let Y=Gt.get(w);Y.__webglFramebuffer=U,Y.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(w,U=0,Y=0){j=w,V=U,D=Y;let G=null,$=!1,yt=!1;if(w){let gt=Gt.get(w);if(gt.__useDefaultFramebuffer!==void 0){At.bindFramebuffer(k.FRAMEBUFFER,gt.__webglFramebuffer),Z.copy(w.viewport),st.copy(w.scissor),It=w.scissorTest,At.viewport(Z),At.scissor(st),At.setScissorTest(It),q=-1;return}else if(gt.__webglFramebuffer===void 0)Yt.setupRenderTarget(w);else if(gt.__hasExternalTextures)Yt.rebindTextures(w,Gt.get(w.texture).__webglTexture,Gt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let se=w.depthTexture;if(gt.__boundDepthTexture!==se){if(se!==null&&Gt.has(se)&&(w.width!==se.image.width||w.height!==se.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Yt.setupDepthRenderbuffer(w)}}let Ut=w.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(yt=!0);let Vt=Gt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Vt[U])?G=Vt[U][Y]:G=Vt[U],$=!0):w.samples>0&&Yt.useMultisampledRTT(w)===!1?G=Gt.get(w).__webglMultisampledFramebuffer:Array.isArray(Vt)?G=Vt[Y]:G=Vt,Z.copy(w.viewport),st.copy(w.scissor),It=w.scissorTest}else Z.copy(qt).multiplyScalar(ht).floor(),st.copy(ee).multiplyScalar(ht).floor(),It=te;if(Y!==0&&(G=z),At.bindFramebuffer(k.FRAMEBUFFER,G)&&At.drawBuffers(w,G),At.viewport(Z),At.scissor(st),At.setScissorTest(It),$){let gt=Gt.get(w.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+U,gt.__webglTexture,Y)}else if(yt){let gt=U;for(let Ut=0;Ut<w.textures.length;Ut++){let Vt=Gt.get(w.textures[Ut]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ut,Vt.__webglTexture,Y,gt)}}else if(w!==null&&Y!==0){let gt=Gt.get(w.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,gt.__webglTexture,Y)}q=-1};function Pt(w){let U=Gt.get(w);return(U.__readFormat!==w.format||U.__readType!==w.type)&&(U.__readFormat=w.format,U.__readType=w.type,U.__formatReadable=oe.textureFormatReadable(w.format),U.__typeReadable=oe.textureTypeReadable(w.type)),U}this.readRenderTargetPixels=function(w,U,Y,G,$,yt,Bt,gt=0){if(!(w&&w.isWebGLRenderTarget)){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=Gt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Bt!==void 0&&(Ut=Ut[Bt],Array.isArray(Ut)&&(Ut=Ut[0])),Ut){At.bindFramebuffer(k.FRAMEBUFFER,Ut);try{let Vt=w.textures[gt],se=Vt.format,Se=Vt.type;w.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+gt);let Zt=Pt(Vt);if(Zt.__formatReadable===!1){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Zt.__typeReadable===!1){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-G&&Y>=0&&Y<=w.height-$&&k.readPixels(U,Y,G,$,mt.convert(se),mt.convert(Se),yt)}finally{let Vt=j!==null?Gt.get(j).__webglFramebuffer:null;At.bindFramebuffer(k.FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(w,U,Y,G,$,yt,Bt,gt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=Gt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Bt!==void 0&&(Ut=Ut[Bt],Array.isArray(Ut)&&(Ut=Ut[0])),Ut)if(U>=0&&U<=w.width-G&&Y>=0&&Y<=w.height-$){At.bindFramebuffer(k.FRAMEBUFFER,Ut);let Vt=w.textures[gt],se=Vt.format,Se=Vt.type;w.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+gt);let Zt=Pt(Vt);if(Zt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Zt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let be=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,be),k.bufferData(k.PIXEL_PACK_BUFFER,yt.byteLength,k.STREAM_READ),k.readPixels(U,Y,G,$,mt.convert(se),mt.convert(Se),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let on=j!==null?Gt.get(j).__webglFramebuffer:null;At.bindFramebuffer(k.FRAMEBUFFER,on);let Ve=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await kd(k,Ve,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,be),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,yt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(be),k.deleteSync(Ve),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,U=null,Y=0){let G=Math.pow(2,-Y),$=Math.floor(w.image.width*G),yt=Math.floor(w.image.height*G),Bt=U!==null?U.x:0,gt=U!==null?U.y:0;Yt.setTexture2D(w,0),k.copyTexSubImage2D(k.TEXTURE_2D,Y,0,0,Bt,gt,$,yt),At.unbindTexture()},this.copyTextureToTexture=function(w,U,Y=null,G=null,$=0,yt=0){let Bt,gt,Ut,Vt,se,Se,Zt,be,on,Ve=w.isCompressedTexture?w.mipmaps[yt]:w.image;if(Y!==null)Bt=Y.max.x-Y.min.x,gt=Y.max.y-Y.min.y,Ut=Y.isBox3?Y.max.z-Y.min.z:1,Vt=Y.min.x,se=Y.min.y,Se=Y.isBox3?Y.min.z:0;else{let Pe=Math.pow(2,-$);Bt=Math.floor(Ve.width*Pe),gt=Math.floor(Ve.height*Pe),w.isDataArrayTexture?Ut=Ve.depth:w.isData3DTexture?Ut=Math.floor(Ve.depth*Pe):Ut=1,Vt=0,se=0,Se=0}G!==null?(Zt=G.x,be=G.y,on=G.z):(Zt=0,be=0,on=0);let Ge=mt.convert(U.format),wn=mt.convert(U.type),Jt;U.isData3DTexture?(Yt.setTexture3D(U,0),Jt=k.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Yt.setTexture2DArray(U,0),Jt=k.TEXTURE_2D_ARRAY):(Yt.setTexture2D(U,0),Jt=k.TEXTURE_2D),At.activeTexture(k.TEXTURE0),At.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,U.flipY),At.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),At.pixelStorei(k.UNPACK_ALIGNMENT,U.unpackAlignment);let Fn=At.getParameter(k.UNPACK_ROW_LENGTH),De=At.getParameter(k.UNPACK_IMAGE_HEIGHT),Rs=At.getParameter(k.UNPACK_SKIP_PIXELS),Tn=At.getParameter(k.UNPACK_SKIP_ROWS),da=At.getParameter(k.UNPACK_SKIP_IMAGES);At.pixelStorei(k.UNPACK_ROW_LENGTH,Ve.width),At.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ve.height),At.pixelStorei(k.UNPACK_SKIP_PIXELS,Vt),At.pixelStorei(k.UNPACK_SKIP_ROWS,se),At.pixelStorei(k.UNPACK_SKIP_IMAGES,Se);let rs=w.isDataArrayTexture||w.isData3DTexture,Cs=U.isDataArrayTexture||U.isData3DTexture;if(w.isDepthTexture){let Pe=Gt.get(w),Mn=Gt.get(U),pi=Gt.get(Pe.__renderTarget),Ke=Gt.get(Mn.__renderTarget);At.bindFramebuffer(k.READ_FRAMEBUFFER,pi.__webglFramebuffer),At.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ke.__webglFramebuffer);for(let mn=0;mn<Ut;mn++)rs&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Gt.get(w).__webglTexture,$,Se+mn),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Gt.get(U).__webglTexture,yt,on+mn)),k.blitFramebuffer(Vt,se,Vt+Bt,se+gt,Zt,be,Zt+Bt,be+gt,k.DEPTH_BUFFER_BIT,k.NEAREST);At.bindFramebuffer(k.READ_FRAMEBUFFER,null),At.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if($!==0||w.isRenderTargetTexture||Gt.has(w)){let Pe=Gt.get(w),Mn=Gt.get(U);At.bindFramebuffer(k.READ_FRAMEBUFFER,P),At.bindFramebuffer(k.DRAW_FRAMEBUFFER,L);for(let pi=0;pi<Ut;pi++)rs?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Pe.__webglTexture,$,Se+pi):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Pe.__webglTexture,$),Cs?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Mn.__webglTexture,yt,on+pi):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Mn.__webglTexture,yt),$!==0?k.blitFramebuffer(Vt,se,Vt+Bt,se+gt,Zt,be,Zt+Bt,be+gt,k.COLOR_BUFFER_BIT,k.NEAREST):Cs?k.copyTexSubImage3D(Jt,yt,Zt,be,on+pi,Vt,se,Bt,gt):k.copyTexSubImage2D(Jt,yt,Zt,be,Vt,se,Bt,gt);At.bindFramebuffer(k.READ_FRAMEBUFFER,null),At.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Cs?w.isDataTexture||w.isData3DTexture?k.texSubImage3D(Jt,yt,Zt,be,on,Bt,gt,Ut,Ge,wn,Ve.data):U.isCompressedArrayTexture?k.compressedTexSubImage3D(Jt,yt,Zt,be,on,Bt,gt,Ut,Ge,Ve.data):k.texSubImage3D(Jt,yt,Zt,be,on,Bt,gt,Ut,Ge,wn,Ve):w.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,yt,Zt,be,Bt,gt,Ge,wn,Ve.data):w.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,yt,Zt,be,Ve.width,Ve.height,Ge,Ve.data):k.texSubImage2D(k.TEXTURE_2D,yt,Zt,be,Bt,gt,Ge,wn,Ve);At.pixelStorei(k.UNPACK_ROW_LENGTH,Fn),At.pixelStorei(k.UNPACK_IMAGE_HEIGHT,De),At.pixelStorei(k.UNPACK_SKIP_PIXELS,Rs),At.pixelStorei(k.UNPACK_SKIP_ROWS,Tn),At.pixelStorei(k.UNPACK_SKIP_IMAGES,da),yt===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&k.generateMipmap(Jt),At.unbindTexture()},this.initRenderTarget=function(w){Gt.get(w).__webglFramebuffer===void 0&&Yt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Yt.setTextureCube(w,0):w.isData3DTexture?Yt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Yt.setTexture2DArray(w,0):Yt.setTexture2D(w,0),At.unbindTexture()},this.resetState=function(){V=0,D=0,j=null,At.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ee._getUnpackColorSpace()}};var Lf="1.3.30";function Uf(i,t,e){return Math.max(i,Math.min(t,e))}function av(i,t,e){return(1-e)*i+e*t}function lv(i,t,e,n){return av(i,t,1-Math.exp(-e*n))}function cv(i,t){return(i%t+t)%t}var hv=.05,uv=class{isRunning=!1;value=0;from=0;to=0;currentTime=0;lerp;duration;easing;onUpdate;advance(i){if(!this.isRunning)return;let t=!1;if(this.duration&&this.easing){this.currentTime+=i;let e=Uf(0,this.currentTime/this.duration,1);t=e>=1;let n=t?1:this.easing(e);this.value=this.from+(this.to-this.from)*n}else this.lerp?(this.value=lv(this.value,this.to,this.lerp*60,i),Math.abs(this.to-this.value)<hv&&(this.value=this.to,t=!0)):(this.value=this.to,t=!0);t&&this.stop(),this.onUpdate?.(this.value,t)}stop(){this.isRunning=!1}fromTo(i,t,{lerp:e,duration:n,easing:s,onStart:r,onUpdate:o}){this.from=this.value=i,this.to=t,this.lerp=e,this.duration=n,this.easing=s,this.currentTime=0,this.isRunning=!0,r?.(),this.onUpdate=o}};function dv(i,t){let e;return function(...n){clearTimeout(e),e=setTimeout(()=>{e=void 0,i.apply(this,n)},t)}}var fv=class{wrapper;content;width=0;height=0;scrollHeight=0;scrollWidth=0;debouncedResize;wrapperResizeObserver;contentResizeObserver;constructor(i,t,{autoResize:e=!0,debounce:n=250}={}){this.wrapper=i,this.content=t,e&&(this.debouncedResize=dv(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}resize=()=>{this.onWrapperResize(),this.onContentResize()};onWrapperResize=()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)};onContentResize=()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)};get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},Ff=class{events={};emit(i,...t){let e=this.events[i]||[];for(let n=0,s=e.length;n<s;n++)e[n]?.(...t)}on(i,t){return this.events[i]?this.events[i].push(t):this.events[i]=[t],()=>{this.events[i]=this.events[i]?.filter(e=>t!==e)}}off(i,t){this.events[i]=this.events[i]?.filter(e=>t!==e)}destroy(){this.events={}}},pv=100/6,Ms={passive:!1};function Nf(i,t){return i===1?pv:i===2?t:1}var mv=class{element;options;touchStart={x:0,y:0};lastDelta={x:0,y:0};window={width:0,height:0};emitter=new Ff;constructor(i,t={wheelMultiplier:1,touchMultiplier:1}){this.element=i,this.options=t,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,Ms),this.element.addEventListener("touchstart",this.onTouchStart,Ms),this.element.addEventListener("touchmove",this.onTouchMove,Ms),this.element.addEventListener("touchend",this.onTouchEnd,Ms)}on(i,t){return this.emitter.on(i,t)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,Ms),this.element.removeEventListener("touchstart",this.onTouchStart,Ms),this.element.removeEventListener("touchmove",this.onTouchMove,Ms),this.element.removeEventListener("touchend",this.onTouchEnd,Ms)}onTouchStart=i=>{let{clientX:t,clientY:e}=i.targetTouches?i.targetTouches[0]:i;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:i})};onTouchMove=i=>{let{clientX:t,clientY:e}=i.targetTouches?i.targetTouches[0]:i,n=-(t-this.touchStart.x)*this.options.touchMultiplier,s=-(e-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:n,y:s},this.emitter.emit("scroll",{deltaX:n,deltaY:s,event:i})};onTouchEnd=i=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:i})};onWheel=i=>{let{deltaX:t,deltaY:e,deltaMode:n}=i,s=Nf(n,this.window.width),r=Nf(n,this.window.height);t*=s,e*=r,t*=this.options.wheelMultiplier,e*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:t,deltaY:e,event:i})};onWindowResize=()=>{this.window={width:window.innerWidth,height:window.innerHeight}}},Df=i=>Math.min(1,1.001-2**(-10*i)),Wo=new WeakMap,Of=class Bf{_isScrolling=!1;_isStopped=!1;_isLocked=!1;_isManuallyLocked=!1;_preventNextNativeScrollEvent=!1;_resetVelocityTimeout=null;_rafId=null;_isDraggingSelection=!1;nestedInstances=new Set;_nestedSweepFrame=0;_adopter=null;reducedMotionMediaQuery=window.matchMedia("(prefers-reduced-motion: reduce)");isTouching;isIos;time=0;userData={};lastVelocity=0;velocity=0;direction=0;options;targetScroll;animatedScroll;animate=new uv;emitter=new Ff;dimensions;virtualScroll;static get(t){return Wo.get(t)}constructor({wrapper:t=window,content:e=document.documentElement,eventsTarget:n=t,smoothWheel:s=!0,syncTouch:r=!1,syncTouchLerp:o=.075,touchInertiaExponent:a=1.7,duration:l,easing:c,lerp:h=.1,infinite:u=!1,orientation:f="vertical",gestureOrientation:d=f==="horizontal"?"both":"vertical",touchMultiplier:p=1,wheelMultiplier:v=1,autoResize:m=!0,prevent:g,virtualScroll:x,overscroll:S=!0,autoRaf:y=!1,anchors:b=!1,autoToggle:E=!1,allowNestedScroll:_=!1,__experimental__naiveDimensions:M=!1,naiveDimensions:R=M,stopInertiaOnNavigate:A=!1,respectReducedMotion:I=!0}={}){window.lenisVersion=Lf,window.lenis||(window.lenis={}),window.lenis.version=Lf,f==="horizontal"&&(window.lenis.horizontal=!0),r===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!t||t===document.documentElement)&&(t=window),typeof l=="number"&&typeof c!="function"?c=Df:typeof c=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:t,content:e,eventsTarget:n,smoothWheel:s,syncTouch:r,syncTouchLerp:o,touchInertiaExponent:a,duration:l,easing:c,lerp:h,infinite:u,gestureOrientation:d,orientation:f,touchMultiplier:p,wheelMultiplier:v,autoResize:m,prevent:g,virtualScroll:x,overscroll:S,autoRaf:y,anchors:b,autoToggle:E,allowNestedScroll:_,naiveDimensions:R,stopInertiaOnNavigate:A,respectReducedMotion:I},this.dimensions=new fv(t,e,{autoResize:m}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new mv(n,{touchMultiplier:p,wheelMultiplier:v}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),Wo.set(this.rootElement,this)}destroy(){for(let t of this.nestedInstances)t.destroy();this.nestedInstances.clear(),Wo.get(this.rootElement)===this&&Wo.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(t,e){return this.emitter.on(t,e)}off(t,e){return this.emitter.off(t,e)}onScrollEnd=t=>{t instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&t.stopPropagation()};dispatchScrollendEvent=()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))};get overflow(){let t=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[t]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}onTransitionEnd=t=>{t.propertyName?.includes("overflow")&&t.target===this.rootElement&&this.checkOverflow()};setScroll(t){this.isHorizontal?this.options.wrapper.scrollTo({left:t,behavior:"instant"}):this.options.wrapper.scrollTo({top:t,behavior:"instant"})}onClick=t=>{let e=t.composedPath().filter(s=>s instanceof HTMLAnchorElement&&s.href).map(s=>new URL(s.href)),n=new URL(window.location.href);if(this.options.anchors){let s=e.find(r=>n.host===r.host&&n.pathname===r.pathname&&r.hash);if(s){let r=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,o=decodeURIComponent(s.hash);this.scrollTo(o,r);return}}if(this.options.stopInertiaOnNavigate&&e.some(s=>n.host===s.host&&n.pathname!==s.pathname)){this.internalReset();return}};onPointerDown=t=>{t.button===1&&this.internalReset()};isTouchOnSelectionHandle(t){let e=window.getSelection();if(!e||e.isCollapsed||e.rangeCount===0)return!1;let n=t.targetTouches[0]??t.changedTouches[0];if(!n)return!1;let s=e.getRangeAt(0).getClientRects();if(s.length===0)return!1;let r=s[0],o=s[s.length-1],a=40,l=Math.hypot(n.clientX-r.left,n.clientY-r.top)<=a,c=Math.hypot(n.clientX-o.right,n.clientY-o.bottom)<=a;return l||c}onVirtualScroll=t=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(t)===!1)return;let{deltaX:e,deltaY:n,event:s}=t;if(this.emitter.emit("virtual-scroll",{deltaX:e,deltaY:n,event:s}),s.ctrlKey||s.lenisStopPropagation)return;let r=s.type.includes("touch"),o=s.type.includes("wheel");if(r&&this.isIos&&(s.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(s)),this._isDraggingSelection)){s.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=s.type==="touchstart"||s.type==="touchmove";let a=e===0&&n===0;if(this.options.syncTouch&&r&&s.type==="touchstart"&&a&&!this.isStopped&&!this.isLocked){this.internalReset();return}let l=this.options.gestureOrientation==="vertical"&&n===0||this.options.gestureOrientation==="horizontal"&&e===0,c=this.options.allowNestedScroll==="smooth";if(a||l&&!c)return;let h=Math.abs(e)>=Math.abs(n)?"horizontal":"vertical";if(this._adopter&&h!==(this.isHorizontal?"horizontal":"vertical"))return;let u=s.composedPath();u=u.slice(0,u.indexOf(this.rootElement));let f=this.options.prevent,d=y=>typeof f=="function"&&f?.(y)||y.hasAttribute?.("data-lenis-prevent")||h==="vertical"&&y.hasAttribute?.("data-lenis-prevent-vertical")||h==="horizontal"&&y.hasAttribute?.("data-lenis-prevent-horizontal")||r&&y.hasAttribute?.("data-lenis-prevent-touch")||o&&y.hasAttribute?.("data-lenis-prevent-wheel"),p=u.find(y=>y instanceof HTMLElement&&(d(y)||this.options.allowNestedScroll&&this.hasNestedScroll(y,{deltaX:e,deltaY:n})));if(p){c&&(o&&this.options.smoothWheel||r&&this.options.syncTouch)&&!u.slice(u.indexOf(p)).some(y=>y instanceof HTMLElement&&d(y))&&this.isNestedAdoptable(p)&&this.adoptNestedScroller(p,t);return}if(l)return;let v=this.options.syncTouch&&r||this.options.smoothWheel&&o,m=!v&&s.type==="touchmove"&&!s.cancelable;if(this.isStopped||this.isLocked&&!m){s.cancelable&&s.preventDefault();return}if(!v){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),s.lenisStopPropagation=!0;return}let g=n;this.options.gestureOrientation==="both"?g=Math.abs(n)>Math.abs(e)?n:e:this.options.gestureOrientation==="horizontal"&&(g=e),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?g:n)>0||this.animatedScroll===this.limit&&(this._adopter?g:n)<0))&&(s.lenisStopPropagation=!0),s.cancelable&&s.preventDefault();let x=r&&this.options.syncTouch,S=r&&s.type==="touchend";S&&(g=Math.sign(g)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+g,{programmatic:!1,...x?{lerp:S?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})};resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}onNativeScroll=()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let t=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-t,this.direction=Math.sign(this.animatedScroll-t),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}};settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}raf=t=>{let e=this.time||t;if(this.time=t,this.animate.advance((t-e)*.001),this.nestedInstances.size>0){for(let n of this.nestedInstances)n.time=e,n.raf(t);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)};get isAnimating(){if(this.animate.isRunning)return!0;for(let t of this.nestedInstances)if(t.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(t=>{this.time=t-1e3/60,this.raf(t)}))}scrollTo(t,{offset:e=0,immediate:n=!1,lock:s=!1,programmatic:r=!0,lerp:o=r?this.options.lerp:void 0,duration:a=r?this.options.duration:void 0,easing:l=r?this.options.easing:void 0,onStart:c,onComplete:h,force:u=!1,userData:f}={}){if(this.prefersReducedMotion&&(r?n=!0:(o=1,a=void 0,l=void 0)),(this.isStopped||this._isLocked)&&!u)return;let d=t,p=e;if(typeof d=="string"&&["top","left","start","#"].includes(d))d=0;else if(typeof d=="string"&&["bottom","right","end"].includes(d))d=this.limit;else{let v=null;if(typeof d=="string"?(v=d.startsWith("#")?document.getElementById(d.slice(1)):document.querySelector(d),v||(d==="#top"?d=0:console.warn("Lenis: Target not found",d))):d instanceof Element&&(v=d),v){if(this.options.wrapper!==window){let b=this.rootElement.getBoundingClientRect();p-=this.isHorizontal?b.left:b.top}let m=v.getBoundingClientRect(),g=getComputedStyle(v),x=this.isHorizontal?Number.parseFloat(g.scrollMarginLeft):Number.parseFloat(g.scrollMarginTop),S=getComputedStyle(this.rootElement),y=this.isHorizontal?Number.parseFloat(S.scrollPaddingLeft):Number.parseFloat(S.scrollPaddingTop);d=(this.isHorizontal?m.left:m.top)+this.animatedScroll-(Number.isNaN(x)?0:x)-(Number.isNaN(y)?0:y)}}if(typeof d=="number"){if(d+=p,this.options.infinite){if(r){this.targetScroll=this.animatedScroll=this.scroll;let v=d-this.animatedScroll;v>this.limit/2?d-=this.limit:v<-this.limit/2&&(d+=this.limit)}}else d=Uf(0,d,this.limit);if(d===this.targetScroll){c?.(this),h?.(this);return}if(this.userData=f??{},n){this.animatedScroll=this.targetScroll=d,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}r||(this.targetScroll=d),typeof a=="number"&&typeof l!="function"?l=Df:typeof l=="function"&&typeof a!="number"&&(a=1),this.animate.fromTo(this.animatedScroll,d,{duration:a,easing:l,lerp:o,onStart:()=>{s&&(this.isLocked=!0),this.isScrolling="smooth",c?.(this)},onUpdate:(v,m)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=v-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=v,this.setScroll(this.scroll),r&&(this.targetScroll=v),m||this.emit(),m&&(this.internalReset(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let t of this.nestedInstances)t.rootElement.isConnected||(this.nestedInstances.delete(t),t.destroy())}isNestedAdoptable(t){return!(Wo.has(t)||t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement||t.isContentEditable)}adoptNestedScroller(t,e){let n=getComputedStyle(t),s=["auto","overlay","scroll"].includes(n.overflowX)&&t.scrollWidth>t.clientWidth,r=["auto","overlay","scroll"].includes(n.overflowY)&&t.scrollHeight>t.clientHeight,o=s&&!r?"horizontal":"vertical",a=window.lenis?.horizontal,l=new Bf({wrapper:t,content:t.firstElementChild??t,eventsTarget:t,orientation:o,gestureOrientation:o,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._adopter=this,window.lenis&&(window.lenis.horizontal=a),this.nestedInstances.add(l),e.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(e)}hasNestedScroll(t,{deltaX:e,deltaY:n}){let s=Date.now();t._lenis||(t._lenis={});let r=t._lenis,o,a,l,c,h,u,f,d,p,v;if(s-(r.time??0)>2e3){r.time=Date.now();let _=window.getComputedStyle(t);if(r.computedStyle=_,o=["auto","overlay","scroll"].includes(_.overflowX),a=["auto","overlay","scroll"].includes(_.overflowY),h=["auto"].includes(_.overscrollBehaviorX),u=["auto"].includes(_.overscrollBehaviorY),r.hasOverflowX=o,r.hasOverflowY=a,!(o||a))return!1;f=t.scrollWidth,d=t.scrollHeight,p=t.clientWidth,v=t.clientHeight,l=f>p,c=d>v,r.isScrollableX=l,r.isScrollableY=c,r.scrollWidth=f,r.scrollHeight=d,r.clientWidth=p,r.clientHeight=v,r.hasOverscrollBehaviorX=h,r.hasOverscrollBehaviorY=u}else l=r.isScrollableX,c=r.isScrollableY,o=r.hasOverflowX,a=r.hasOverflowY,f=r.scrollWidth,d=r.scrollHeight,p=r.clientWidth,v=r.clientHeight,h=r.hasOverscrollBehaviorX,u=r.hasOverscrollBehaviorY;if(!(o&&l||a&&c))return!1;let m=Math.abs(e)>=Math.abs(n)?"horizontal":"vertical",g,x,S,y,b,E;if(m==="horizontal")g=Math.round(t.scrollLeft),x=f-p,S=e,y=o,b=l,E=h;else if(m==="vertical")g=Math.round(t.scrollTop),x=d-v,S=n,y=a,b=c,E=u;else return!1;return!E&&(g>=x||g<=0)?!0:(S>0?g<x:g>0)&&y&&b}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let t=this.options.wrapper;return this.isHorizontal?t.scrollX??t.scrollLeft:t.scrollY??t.scrollTop}get scroll(){return this.options.infinite?cv(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(t){this._isScrolling!==t&&(this._isScrolling=t,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(t){this._isStopped!==t&&(this._isStopped=t,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(t){this._isLocked!==t&&(this._isLocked=t,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let t="lenis";return this.options.autoToggle&&(t+=" lenis-autoToggle"),this.isStopped&&(t+=" lenis-stopped"),this.isLocked&&(t+=" lenis-locked"),this.isScrolling&&(t+=" lenis-scrolling"),this.isScrolling==="smooth"&&(t+=" lenis-smooth"),t}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(t=>{this.rootElement.classList.add(t)})}cleanUpClassName(){for(let t of Array.from(this.rootElement.classList))(t==="lenis"||t.startsWith("lenis-"))&&this.rootElement.classList.remove(t)}};var dc=class extends ji{constructor(t){super(t)}load(t,e,n,s){let r=this,o=new wo(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(a){let l=r.parse(JSON.parse(a));e&&e(l)},n,s)}parse(t){return new qo(t)}},qo=class{constructor(t){this.isFont=!0,this.type="Font",this.data=t}generateShapes(t,e=100,n="ltr"){let s=[],r=gv(t,e,this.data,n);for(let o=0,a=r.length;o<a;o++)s.push(...r[o].toShapes());return s}};function gv(i,t,e,n){let s=Array.from(i),r=t/e.resolution,o=(e.boundingBox.yMax-e.boundingBox.yMin+e.underlineThickness)*r,a=[],l=0,c=0;(n=="rtl"||n=="tb")&&s.reverse();for(let h=0;h<s.length;h++){let u=s[h];if(u===`
`)l=0,c-=o;else{let f=xv(u,r,l,c,e);n=="tb"?(l=0,c+=e.ascender*r):l+=f.offsetX,a.push(f.path)}}return a}function xv(i,t,e,n,s){let r=s.glyphs[i]||s.glyphs["?"];if(!r){console.error('THREE.Font: character "'+i+'" does not exists in font family '+s.familyName+".");return}let o=new Co,a,l,c,h,u,f,d,p;if(r.o){let v=r._cachedOutline||(r._cachedOutline=r.o.split(" "));for(let m=0,g=v.length;m<g;)switch(v[m++]){case"m":a=v[m++]*t+e,l=v[m++]*t+n,o.moveTo(a,l);break;case"l":a=v[m++]*t+e,l=v[m++]*t+n,o.lineTo(a,l);break;case"q":c=v[m++]*t+e,h=v[m++]*t+n,u=v[m++]*t+e,f=v[m++]*t+n,o.quadraticCurveTo(u,f,c,h);break;case"b":c=v[m++]*t+e,h=v[m++]*t+n,u=v[m++]*t+e,f=v[m++]*t+n,d=v[m++]*t+e,p=v[m++]*t+n,o.bezierCurveTo(u,f,d,p,c,h);break}}return{offsetX:r.ha*t,path:o}}var fc=class i extends _n{constructor(t,e={}){let n=e.font;if(n===void 0)super();else{let s=n.generateShapes(t,e.size,e.direction);e.depth===void 0&&(e.depth=50),e.bevelThickness===void 0&&(e.bevelThickness=10),e.bevelSize===void 0&&(e.bevelSize=8),e.bevelEnabled===void 0&&(e.bevelEnabled=!1),super(s,e)}this.type="TextGeometry"}toJSON(){return super.toJSON()}static fromJSON(t){let e=t.options;return e.font=new qo(e.font.data),new i(e.text,e)}};var zf={glyphs:{0:{ha:776,x_min:0,x_max:0,o:"m 381 -8 q 640 48 555 -8 q 725 224 725 103 l 725 449 q 640 625 725 570 q 381 681 555 681 q 121 625 206 681 q 35 449 35 570 l 35 224 q 120 48 35 103 q 381 -8 205 -8 m 381 148 q 294 168 319 148 q 269 229 269 188 l 269 444 q 294 506 269 486 q 381 525 319 525 q 465 505 440 525 q 491 444 491 485 l 491 229 q 465 168 491 188 q 381 148 439 148"},1:{ha:742,x_min:0,x_max:0,o:"m 38 0 l 706 0 l 706 155 l 493 155 l 493 676 l 302 676 l 38 603 l 38 435 l 260 489 l 260 155 l 38 155"},2:{ha:798,x_min:0,x_max:0,o:"m 48 0 l 747 0 l 747 155 l 293 155 q 340 187 293 172 q 487 227 387 201 q 675 316 601 261 q 748 466 748 370 q 680 613 748 546 q 410 681 612 681 q 128 610 211 681 q 45 435 45 540 l 278 435 q 314 507 278 488 q 409 525 349 525 q 486 512 459 525 q 513 460 513 498 q 487 410 513 428 q 323 359 461 393 q 115 270 181 322 q 48 138 48 219"},3:{ha:797,x_min:0,x_max:0,o:"m 399 -8 q 678 51 602 -8 q 754 200 754 110 q 705 302 754 266 q 570 340 656 337 q 705 381 656 344 q 754 486 754 419 q 678 628 754 574 q 399 681 602 681 q 123 614 205 681 q 40 434 40 547 l 273 434 q 307 513 273 497 q 400 529 341 529 q 488 517 456 529 q 521 456 521 504 q 487 418 521 429 q 365 405 454 406 l 365 268 q 487 257 454 267 q 521 219 521 246 q 489 158 521 172 q 400 144 456 144 q 308 160 343 144 q 273 235 273 176 l 40 235 q 122 56 40 121 q 399 -8 205 -8"},4:{ha:775,x_min:0,x_max:0,o:"m 407 0 l 640 0 l 640 133 l 741 133 l 741 277 l 640 277 l 640 675 l 313 675 l 27 282 l 27 133 l 407 133 m 261 277 l 406 512 l 407 512 l 407 277"},5:{ha:786,x_min:0,x_max:0,o:"m 370 -7 q 649 54 562 -7 q 735 241 735 116 q 667 400 735 347 q 470 452 598 452 q 250 410 351 452 q 133 281 148 368 l 267 276 q 302 309 270 297 q 384 321 333 321 q 466 305 437 321 q 496 235 496 289 q 467 159 496 176 q 383 142 437 142 q 300 153 330 142 q 267 210 269 165 l 34 210 q 120 51 34 109 q 370 -7 206 -7 m 34 276 l 267 276 l 267 520 l 712 520 l 712 675 l 34 675"},6:{ha:796,x_min:0,x_max:0,o:"m 379 -7 q 668 61 591 -7 q 745 241 745 130 q 678 397 745 345 q 471 449 611 449 q 254 396 344 449 q 157 303 164 344 l 266 250 q 308 300 274 281 q 396 319 341 319 q 479 302 451 319 q 506 230 506 285 q 479 159 506 177 q 395 141 451 141 q 304 167 340 141 q 267 312 267 193 q 306 498 267 462 q 402 535 344 535 q 468 520 447 535 q 493 474 489 506 l 728 474 q 657 615 728 550 q 402 681 586 681 q 111 584 189 681 q 33 325 33 488 q 103 79 33 164 q 379 -7 174 -7"},7:{ha:716,x_min:0,x_max:0,o:"m 154 0 l 406 0 q 489 295 405 172 q 702 522 573 418 l 702 675 l 13 675 l 13 520 l 452 520 l 451 518 q 241 311 328 444 q 154 0 154 179"},8:{ha:784,x_min:0,x_max:0,o:"m 391 -8 q 652 56 566 -8 q 737 216 737 120 q 644 356 737 308 q 391 405 551 405 q 137 357 230 405 q 43 216 43 309 q 122 56 43 120 q 391 -8 201 -8 m 390 144 q 305 160 334 144 q 275 219 275 177 q 306 278 275 263 q 390 293 336 293 q 475 278 445 293 q 505 219 505 263 q 476 160 505 177 q 390 144 446 144 m 391 313 q 639 355 554 313 q 723 484 723 396 q 640 626 723 571 q 391 681 557 681 q 134 626 212 681 q 57 484 57 571 q 142 355 57 396 q 391 313 227 313 m 390 418 q 308 431 336 418 q 280 479 280 444 q 309 521 280 507 q 390 534 338 534 q 472 521 443 534 q 501 479 501 507 q 473 431 501 444 q 390 418 444 418"},9:{ha:799,x_min:0,x_max:0,o:"m 390 -7 q 681 92 603 -7 q 759 349 759 191 q 688 593 759 504 q 414 681 618 681 q 123 616 201 681 q 46 444 46 552 q 113 282 46 339 q 320 225 180 225 q 538 278 447 225 q 635 371 628 330 l 526 424 q 486 377 521 393 q 396 361 450 361 q 310 378 340 361 q 280 446 280 394 q 313 512 280 495 q 403 529 346 529 q 491 503 458 529 q 524 362 524 477 q 488 174 524 208 q 390 139 451 139 q 324 154 345 139 q 298 198 302 168 l 64 198 q 129 64 64 136 q 390 -7 195 -7"},J:{ha:858,x_min:0,x_max:0,o:"m 411 -6 q 696 55 601 -6 q 791 228 791 117 l 791 675 l 555 675 l 555 256 q 524 175 555 201 q 411 148 493 148 q 299 178 328 148 q 270 263 270 207 l 270 309 l 34 309 l 34 244 q 129 56 34 118 q 411 -6 224 -6"},U:{ha:898,x_min:0,x_max:0,o:"m 444 -3 q 740 61 642 -3 q 838 276 838 125 l 838 675 l 602 675 l 602 298 q 566 186 602 220 q 444 152 530 152 q 322 186 358 152 q 286 298 286 221 l 286 675 l 50 675 l 50 276 q 148 61 50 125 q 444 -3 246 -3"},S:{ha:870,x_min:0,x_max:0,o:"m 432 -3 q 726 58 634 -3 q 818 227 818 119 q 751 351 818 315 q 501 412 685 388 q 331 435 400 424 q 262 477 262 445 q 308 514 262 501 q 423 527 355 527 q 533 510 484 527 q 581 440 581 494 l 817 440 q 722 616 817 550 q 426 682 627 682 q 131 621 225 682 q 37 457 37 560 q 106 326 37 366 q 349 263 175 286 q 521 241 453 251 q 588 200 588 231 q 542 162 588 173 q 430 151 495 151 q 318 168 365 151 q 271 240 271 186 l 36 240 q 129 61 36 125 q 432 -3 222 -3"},T:{ha:832,x_min:0,x_max:0,o:"m 298 0 l 534 0 l 534 520 l 785 520 l 785 675 l 46 675 l 46 520 l 298 520"},P:{ha:823,x_min:0,x_max:0,o:"m 51 0 l 287 0 l 287 165 l 528 165 q 731 235 674 165 q 788 421 788 305 q 732 606 788 536 q 528 675 675 675 l 51 675 m 287 321 l 287 520 l 463 520 q 532 498 510 520 q 555 420 555 477 q 533 342 555 364 q 463 321 511 321"},R:{ha:852,x_min:0,x_max:0,o:"m 51 0 l 287 0 l 287 241 l 542 241 q 735 298 675 241 q 795 455 795 356 q 738 615 795 556 q 555 675 682 675 l 51 675 m 553 0 l 814 0 l 587 318 l 351 314 m 287 384 l 287 520 l 481 520 q 541 503 523 520 q 558 451 558 486 q 541 400 558 417 q 481 384 524 384"},I:{ha:406,x_min:0,x_max:0,o:"m 82 0 l 316 0 l 316 675 l 82 675"},N:{ha:1007,x_min:0,x_max:0,o:"m 51 0 l 286 0 l 286 511 l 288 511 l 565 0 l 935 0 l 935 675 l 700 675 l 699 178 l 698 178 l 428 675 l 51 675"},a:{ha:854,x_min:0,x_max:0,o:"m 327 -8 q 409 -1 370 -8 q 481 16 449 5 q 537 42 514 27 q 573 72 561 56 l 592 0 l 791 0 l 791 355 q 748 492 791 439 q 621 571 705 545 q 414 596 537 596 q 297 588 356 596 q 188 565 239 580 q 99 524 137 549 q 44 466 61 500 l 267 384 q 301 420 279 406 q 355 440 324 434 q 416 446 385 446 q 492 439 460 446 q 541 415 523 431 q 558 372 558 399 l 558 361 l 337 361 q 205 351 262 361 q 110 318 148 340 q 53 262 72 296 q 34 181 34 228 q 53 95 34 131 q 111 36 73 59 q 203 3 149 14 q 327 -8 257 -8 m 374 133 q 330 136 350 133 q 297 145 311 139 q 276 162 283 151 q 269 188 269 172 q 275 215 269 204 q 295 231 282 225 q 328 239 308 237 q 375 242 348 242 l 553 242 l 553 194 q 511 163 539 177 q 447 141 483 149 q 374 133 411 133"},b:{ha:854,x_min:0,x_max:0,o:"m 51 0 l 269 0 l 284 83 l 284 785 l 51 785 m 515 -4 q 735 75 657 -4 q 812 297 812 155 q 735 517 812 439 q 515 595 657 595 q 282 540 380 595 q 183 433 183 486 l 284 336 q 331 409 284 377 q 438 440 378 440 q 540 408 504 440 q 576 295 576 377 q 540 182 576 213 q 438 151 504 151 q 331 182 378 151 q 284 256 284 213 l 183 157 q 282 50 183 105 q 515 -4 380 -4"},c:{ha:796,x_min:0,x_max:0,o:"m 409 -6 q 652 45 567 -6 q 753 146 736 97 l 555 243 q 508 174 548 200 q 409 149 468 149 q 307 179 351 149 q 263 294 263 209 q 306 410 263 379 q 409 440 350 440 q 509 414 469 440 q 555 343 548 389 l 753 437 q 652 541 736 487 q 409 596 567 596 q 121 518 218 596 q 24 294 24 441 q 121 70 24 146 q 409 -6 218 -6"},A:{ha:940,x_min:0,x_max:0,o:"m 37 0 l 281 0 l 331 144 l 610 144 l 660 0 l 904 0 l 631 676 l 310 676 m 380 293 l 470 548 l 472 548 l 562 293"},B:{ha:870,x_min:0,x_max:0,o:"m 51 0 l 565 0 q 765 53 721 0 q 809 191 809 107 q 761 309 809 267 q 649 354 713 351 q 749 401 713 357 q 785 510 785 445 q 739 626 785 577 q 538 675 693 675 l 51 675 m 287 155 l 287 284 l 509 284 q 562 269 552 284 q 573 219 573 253 q 563 170 573 185 q 512 155 553 155 m 287 417 l 287 520 l 491 520 q 536 508 525 520 q 547 472 547 497 q 536 431 547 446 q 489 417 525 417"},C:{ha:862,x_min:0,x_max:0,o:"m 429 -4 q 730 82 642 -4 q 818 275 818 168 l 578 275 q 537 181 578 210 q 426 151 496 151 q 307 186 354 151 q 261 339 261 221 q 308 492 261 457 q 426 526 354 526 q 537 498 496 526 q 578 403 578 469 l 818 403 q 730 597 818 512 q 428 682 643 682 q 119 592 217 682 q 21 339 21 502 q 119 86 21 177 q 429 -4 217 -4"}," ":{ha:326,x_min:0,x_max:0,o:""}},familyName:"Anybody",ascender:900,descender:-200,underlinePosition:-100,underlineThickness:50,boundingBox:{yMin:-200,xMin:0,yMax:900,xMax:1e3},resolution:1e3,original_font_information:{}},Qh=[{c:"white",p:[354.5,-78.5,210,-78.8,203,-111.8,203.5,-114.2,254,-115,230,-225.8,229.2,-234.5,270.8,-234.2,296,-115.5,297.5,-114.2,346.5,-114.2,350.8,-100.2],h:[]},{c:"white",p:[24.2,-78.5,-17,-78.8,-46,-218.8,-48,-223.5,-48.8,-234.5,-7.2,-233.8,12.8,-135,24.8,-83.2],h:[]},{c:"white",p:[-209.5,-87.5,-218,-81.5,-228.2,-78.5,-348.8,-78.5,-382,-234.2,-340.2,-234.5,-332.2,-198,-330.2,-196.2,-252.5,-196.2,-239,-192.2,-228.5,-185.2,-223.2,-179,-217.2,-166.2,-205.2,-110.2,-205.2,-97.8],h:[[-315.2,-116,-313.5,-114.2,-257.8,-114.2,-253.8,-116.2,-251,-120.8,-251.2,-129,-256,-151.8,-260,-159.8,-268,-164.5,-324,-164.5,-325,-163.2,-324.2,-158,-322.2,-153.2]]},{c:"white",p:[184.8,-91,177.2,-83.5,167.8,-79.5,158.2,-77.5,154,-78.5,45.2,-78.5,12,-234.2,53.5,-234.5,54.8,-233,76.8,-125,78.8,-120.2,78.8,-116,80.5,-114.2,135.2,-114.2,138.5,-115.2,143,-120,143,-128.8,120,-234.2,161.5,-234.5,164.8,-224.2,186.8,-116,188.8,-111.8,187.8,-108,188.8,-103],h:[]},{c:"white",p:[-42.2,-90,-51.8,-81.5,-67.8,-77.5,-72.5,-78.5,-182.8,-78.5,-185,-83.8,-192,-120.8,-194,-125,-196,-139.8,-198,-144.5,-203,-172.8,-215,-224.5,-216,-234.2,-174.8,-234.5,-162.2,-176.2,-161.2,-175.2,-149.8,-175.2,-120.5,-234.5,-73.5,-234.5,-74.2,-229.2,-100,-175.8,-83.2,-173.2,-69.8,-169.2,-58,-162.2,-53.5,-157.5,-46.2,-141.8,-44.2,-127,-40.2,-112,-40,-98],h:[[-155,-142.8,-148.5,-114.2,-90.8,-114.2,-87,-117,-85,-122.2,-86.2,-129.8,-89.2,-136.8,-93.8,-141.2,-98.5,-143.2]]},{c:"white",p:[221.5,98.5,78,98.5,77,97.5,70,64.2,70.5,61.8,121,61,96,-53.8,96.2,-58.2,137.8,-57.8,162.8,62,213.8,62,220.8,89.8],h:[]},{c:"white",p:[65.8,98,-46.8,98.5,-62,96.5,-76.5,90.5,-86,81,-90,72.5,-97,43.5,-98,27.8,-97,23,-91.8,13.8,-87,9,-80.8,5.8,-69,2.8,-6.2,2.8,0,-1,1,-3.8,-1,-16.8,-5.5,-21.5,-14,-24.5,-111,-24.5,-118,-58,-1.5,-58.2,12.8,-54.2,25.8,-46,31.8,-39.8,37.8,-30,45.8,2,46,16.5,44.8,22,40.8,27.2,34.5,31.5,17.8,35.5,-48.5,35.5,-53.2,39.2,-54.2,46.8,-50,56.5,-44.5,61.8,-41.5,62.8,57.2,61.8,59.8,67],h:[]},{c:"white",p:[-251.8,98.5,-254,94.5,-255,85.2,-257,80.5,-259,66.2,-263,53,-265,38.2,-267,33.5,-279,-24.8,-278,-39.2,-274,-47,-267.2,-53,-260.8,-56.2,-252,-58.2,-136.5,-58.2,-135.2,-57,-124.2,-1,-119.2,17.8,-103.2,98.2,-143.8,98.5,-145,97.2,-170.2,-21.8,-222,-22.5,-230.8,-19.5,-234.2,-13.8,-211,98.2],h:[]},{c:"white",p:[-272.5,98.5,-312.8,98.5,-314,97.2,-331,14.2,-333,9.5,-335,-4.8,-337,-11.8,-340.2,-16.8,-348.5,-22.5,-357,-24.5,-420,-24.5,-424,-39.5,-426.8,-58.2,-338.5,-58.2,-329.2,-56.2,-313.5,-48.2,-306.2,-41,-299.2,-29.2,-295.2,-15.2,-294.2,-6,-292.2,-1.2,-287.2,27,-274.2,84],h:[]},{c:"magenta",p:[418.5,100.2,410,106.8,406.8,106.2,403.5,102.5,397.8,102.5,390.5,104.2,378,114.2,357.2,115.5,346,108,344,85.5,341.5,81.5,338.2,81,329.8,84,332.8,90.8,333.5,96.5,329,101.2,324.8,101.5,318,94.2,312,67.8,307,56,297,47.5,285,32.5,278,32.5,276.2,31,271,21.5,268.8,8.5,250.5,-9.8,243.2,-14.5,243.2,-17.2,247.2,-19.8,249.2,-24.5,250.8,-24.5,257,-20.5,267.2,-16.8,275.2,-10.2,290.5,-3,297.2,1.8,305,1.8,311,6.8,321.5,8.8,334.5,14.5,346,15.8,351.5,23.2,364.2,23.2,375.2,32.8,380,34.5,384.5,39.5,394.2,38.2,406.8,49.8,422.5,56,425.8,59.8,425.8,63.5,423.8,67,414.8,74.8,411.8,81.5,412.2,86,418.8,96.8],h:[]},{c:"yellow",p:[351.5,178,349.2,177,346.8,168.2,341.2,163.8,336.5,162.8,323.8,177.8,318.8,181.5,280,190.2,272,159.5,277,142.8,268,121.2,258.2,78.5,254.8,54.2,228,-10.5,228.2,-12.8,238.8,-13.5,244,4,249.5,12.5,253,23.8,288.5,73.2,296,95.2,305.8,102.5,317.2,107,316.2,111.2,306,114.8,304.8,117.8,308.5,120.5,322.2,125,333,139.5,347,147.2,352.8,153.8,355.8,161.2,356,166.2],h:[]},{c:"yellow",p:[331.2,195,334.5,184.5,343.5,186.8,343,197.2,336,197.5],h:[]},{c:"yellow",p:[324.2,229.8,311,235.5,307,235.5,295,228.8,295,218.5,301.5,212.8,308.5,212.2,317.2,223.8,324.2,226.8],h:[]},{c:"green",p:[427.8,-19.5,423.8,-12.2,421.8,-3.8,412.5,12.8,407,15.5,396,15.5,390.8,13.5,380.2,12.5,370.8,6.5,332,-3.5,313.8,-4.8,309,-8.2,303,-8.5,296.2,-14.8,288.5,-27.5,278,-30.5,264.2,-30.5,253,-35.5,250.2,-40.2,250,-43.5,252,-45.2,273.2,-45,295.8,-40.2,313,-40.5,325.5,-43,368,-43.2,395.8,-46.2,401.8,-48.5,408,-53.5,410.8,-53.5,420.8,-46.5],h:[]},{c:"cyan",p:[221.5,-20,216,-36.5,214.8,-44.5,213,-47,213.5,-50.5,238.5,-47,244,-41.2,243.8,-37.2,241.8,-33.8,232.2,-24.8,225.2,-20.5],h:[]}],tu=[[-89.362,14.415,-89.355,14.475,-89.246,14.573,-89.16,14.581,-89.144,14.708,-89.232,14.848,-89.169,14.952,-89.189,14.996,-89.161,15.06,-88.973,15.14,-88.399,15.573,-88.317,15.675,-88.242,15.688,-88.221,15.726,-88.145,15.684,-88.036,15.771,-88.042,15.787,-87.992,15.785,-87.934,15.819,-87.924,15.842,-87.951,15.867,-87.76,15.899,-87.722,15.923,-87.626,15.888,-87.636,15.903,-87.591,15.935,-87.617,15.895,-87.479,15.786,-87.345,15.85,-86.953,15.763,-86.879,15.764,-86.771,15.806,-86.699,15.789,-86.471,15.804,-86.375,15.771,-86.172,15.887,-85.995,15.901,-85.933,15.937,-85.903,15.983,-85.919,16.004,-86.008,16.031,-85.703,15.976,-85.687,15.935,-85.656,15.949,-85.608,15.907,-85.489,15.87,-85.254,15.884,-85.076,15.986,-85,15.988,-84.662,15.866,-84.681,15.794,-84.66,15.774,-84.616,15.78,-84.609,15.809,-84.575,15.784,-84.477,15.779,-84.453,15.796,-84.578,15.822,-84.642,15.863,-84.295,15.811,-83.894,15.485,-83.73,15.402,-83.751,15.387,-83.863,15.449,-83.906,15.452,-83.946,15.518,-84.004,15.537,-84.055,15.511,-84.089,15.525,-84.069,15.548,-84.104,15.551,-84.076,15.49,-84.089,15.483,-84.13,15.551,-84.213,15.551,-84.18,15.514,-84.186,15.483,-84.147,15.535,-84.128,15.533,-84.092,15.451,-84.124,15.43,-84.082,15.36,-84.035,15.342,-84.035,15.38,-84,15.309,-83.932,15.312,-83.959,15.292,-83.922,15.248,-83.822,15.271,-83.892,15.323,-84.001,15.36,-84.035,15.401,-83.994,15.421,-83.814,15.322,-83.795,15.298,-83.816,15.278,-83.775,15.286,-83.76,15.202,-83.747,15.223,-83.731,15.203,-83.69,15.246,-83.634,15.256,-83.623,15.296,-83.528,15.284,-83.533,15.211,-83.593,15.237,-83.621,15.176,-83.596,15.209,-83.574,15.16,-83.482,15.216,-83.53,15.301,-83.61,15.305,-83.61,15.325,-83.725,15.376,-83.703,15.402,-83.408,15.266,-83.356,15.23,-83.284,15.068,-83.13,14.997,-83.266,14.982,-83.286,14.992,-83.273,15.003,-83.349,14.997,-83.39,15.031,-83.415,14.997,-83.459,14.982,-83.509,15.011,-83.527,14.948,-83.547,14.955,-83.54,14.941,-83.604,14.909,-83.616,14.873,-83.692,14.887,-83.714,14.867,-83.705,14.838,-83.746,14.852,-83.765,14.829,-83.821,14.825,-83.801,14.804,-83.869,14.777,-83.925,14.804,-83.925,14.763,-84.041,14.76,-84.112,14.793,-84.123,14.784,-84.095,14.736,-84.168,14.715,-84.262,14.758,-84.267,14.678,-84.338,14.675,-84.363,14.716,-84.408,14.649,-84.483,14.619,-84.534,14.634,-84.527,14.66,-84.699,14.675,-84.792,14.821,-84.904,14.817,-85.016,14.728,-85.033,14.669,-85.054,14.663,-85.02,14.634,-85.048,14.606,-85.022,14.606,-85.086,14.544,-85.119,14.574,-85.145,14.564,-85.152,14.486,-85.206,14.407,-85.159,14.361,-85.17,14.322,-85.321,14.281,-85.384,14.226,-85.432,14.133,-85.511,14.094,-85.528,14.051,-85.594,14.033,-85.651,13.982,-85.727,13.965,-85.747,13.888,-85.723,13.863,-85.742,13.824,-85.824,13.848,-85.862,13.904,-85.929,13.912,-86.028,13.996,-86.02,14.055,-86.122,14.027,-86.34,13.757,-86.41,13.749,-86.448,13.773,-86.491,13.759,-86.542,13.782,-86.727,13.768,-86.761,13.749,-86.774,13.655,-86.751,13.624,-86.757,13.559,-86.724,13.439,-86.74,13.382,-86.71,13.349,-86.704,13.299,-86.749,13.261,-86.85,13.289,-86.911,13.239,-86.935,13.185,-86.923,13.086,-87.035,12.98,-87.085,12.996,-87.314,12.982,-87.269,13.029,-87.317,13.034,-87.353,13.072,-87.351,13.088,-87.304,13.098,-87.419,13.111,-87.436,13.189,-87.512,13.287,-87.44,13.359,-87.379,13.372,-87.401,13.411,-87.447,13.42,-87.482,13.359,-87.547,13.355,-87.543,13.372,-87.581,13.383,-87.618,13.372,-87.606,13.407,-87.624,13.466,-87.66,13.441,-87.651,13.412,-87.693,13.366,-87.739,13.362,-87.817,13.406,-87.721,13.461,-87.733,13.508,-87.779,13.51,-87.79,13.533,-87.704,13.815,-87.791,13.87,-87.818,13.916,-87.861,13.89,-87.955,13.892,-88.015,13.866,-88.099,13.99,-88.235,13.993,-88.236,13.938,-88.285,13.906,-88.355,13.891,-88.36,13.872,-88.497,13.851,-88.504,13.984,-88.691,14.01,-88.705,14.038,-88.747,14.052,-88.746,14.111,-88.839,14.1,-88.881,14.184,-88.906,14.2,-88.966,14.191,-89.033,14.324,-89.094,14.345,-89.107,14.396,-89.154,14.351],[-86.606,16.285,-86.57,16.332,-86.44,16.396,-86.332,16.429,-86.182,16.428,-86.312,16.413,-86.548,16.313,-86.6,16.269],[-85.947,16.403,-85.884,16.503,-85.851,16.517,-85.817,16.498],[-87.615,13.29,-87.624,13.253,-87.667,13.256,-87.674,13.284]];var Xo=new F;function ci(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Xo.copy(t),Xo[n]=0,Xo.normalize();let c=.5*o/(o+a),h=1-Xo.angleTo(i)/l;return Math.sign(Xo[e])===1?h*c:a/(o+a)+c+c*(1-h)}var pc=class i extends nn{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new F,c=new F,h=new F(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,v=new F,m=.5/o;for(let g=0,x=0;g<u.length;g+=3,x+=2)switch(l.fromArray(u,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[g+0]=h.x*Math.sign(l.x)+c.x*r,u[g+1]=h.y*Math.sign(l.y)+c.y*r,u[g+2]=h.z*Math.sign(l.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/p)){case 0:v.set(1,0,0),d[x+0]=ci(v,c,"z","y",r,n),d[x+1]=1-ci(v,c,"y","z",r,e);break;case 1:v.set(-1,0,0),d[x+0]=1-ci(v,c,"z","y",r,n),d[x+1]=1-ci(v,c,"y","z",r,e);break;case 2:v.set(0,1,0),d[x+0]=1-ci(v,c,"x","z",r,t),d[x+1]=ci(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),d[x+0]=1-ci(v,c,"x","z",r,t),d[x+1]=1-ci(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),d[x+0]=1-ci(v,c,"x","y",r,t),d[x+1]=1-ci(v,c,"y","x",r,e);break;case 5:v.set(0,0,-1),d[x+0]=ci(v,c,"x","y",r,t),d[x+1]=1-ci(v,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function kf(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new ze;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Hf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][f]);let p=Hf(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Hf(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new zn(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){let v=h.getComponent(f,p);a.setComponent(f+u,p,v)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function Gf(i,t=Math.PI/3){let e=i.index?i.toNonIndexed():i,n=e.attributes.position,s=n.count,r;if(n.isBufferAttribute===!0&&n.itemSize===3&&n.normalized===!1)r=n.array;else{r=new Float64Array(s*3);for(let y=0;y<s;y++)r[3*y+0]=n.getX(y),r[3*y+1]=n.getY(y),r[3*y+2]=n.getZ(y)}let o=Math.cos(t),a=(1+1e-10)*100,l=s/3,c=new Float64Array(l*3);for(let y=0;y<l;y++){let b=9*y,E=r[b+0],_=r[b+1],M=r[b+2],R=r[b+3],A=r[b+4],I=r[b+5],O=r[b+6],z=r[b+7],P=r[b+8],L=O-R,V=z-A,D=P-I,j=E-R,q=_-A,W=M-I,Z=V*W-D*q,st=D*j-L*W,It=L*q-V*j,Q=1/(Math.sqrt(Z*Z+st*st+It*It)||1);c[3*y+0]=Z*Q,c[3*y+1]=st*Q,c[3*y+2]=It*Q}let h=new Int32Array(s),u=new Float64Array(s*3),f=1;for(;f<s*2;)f<<=1;let d=f-1,p=new Int32Array(f),v=0;for(let y=0;y<s;y++){let b=3*y,E=Math.trunc(r[b+0]*a),_=Math.trunc(r[b+1]*a),M=Math.trunc(r[b+2]*a),R=(Math.imul(E,73856093)^Math.imul(_,19349663)^Math.imul(M,83492791))&d;for(;;){let A=p[R];if(A===0){let O=3*v;u[O+0]=E,u[O+1]=_,u[O+2]=M,p[R]=v+1,h[y]=v++;break}let I=3*(A-1);if(u[I+0]===E&&u[I+1]===_&&u[I+2]===M){h[y]=A-1;break}R=R+1&d}}let m=new Int32Array(v+1);for(let y=0;y<s;y++)m[h[y]+1]++;for(let y=0;y<v;y++)m[y+1]+=m[y];let g=new Int32Array(s),x=m.slice(0,v);for(let y=0;y<l;y++){let b=3*y;g[x[h[b+0]]++]=y,g[x[h[b+1]]++]=y,g[x[h[b+2]]++]=y}let S=new Float32Array(s*3);for(let y=0;y<l;y++){let b=3*y,E=c[b+0],_=c[b+1],M=c[b+2];for(let R=0;R<3;R++){let A=b+R,I=h[A],O=0,z=0,P=0;for(let V=m[I],D=m[I+1];V<D;V++){let j=3*g[V],q=c[j+0],W=c[j+1],Z=c[j+2];E*q+_*W+M*Z>o&&(O+=q,z+=W,P+=Z)}let L=1/(Math.sqrt(O*O+z*z+P*P)||1);S[3*A+0]=O*L,S[3*A+1]=z*L,S[3*A+2]=P*L}}return e.setAttribute("normal",new zn(S,3,!1)),e}function $o(i){let t=i>>>0,e=()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296};return e.in=(n,s)=>n+(s-n)*e(),e.int=(n,s)=>Math.floor(e.in(n,s+1)),e.pick=n=>n[Math.floor(e()*n.length)],e.shuffle=n=>{let s=[...n];for(let r=s.length-1;r>0;r--){let o=Math.floor(e()*(r+1));[s[r],s[o]]=[s[o],s[r]]}return s},e}var ns=(i,t,e)=>{let n=Math.imul(i,374761393)+Math.imul(t,668265263)+Math.imul(e,1274126177);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296};function Dn(i,t,e=0){let n=Math.floor(i),s=Math.floor(t),r=i-n,o=t-s,a=r*r*(3-2*r),l=o*o*(3-2*o),c=ns(n,s,e),h=ns(n+1,s,e),u=ns(n,s+1,e),f=ns(n+1,s+1,e);return c+(h-c)*a+(u-c)*l+(c-h-u+f)*a*l}var Ss=(i,t,e=0,n=4)=>{let s=0,r=.5;for(let o=0;o<n;o++)s+=r*Dn(i,t,e+o*17),i*=2.03,t*=2.03,r*=.5;return s},eu=new Map,bs=(i,t)=>(eu.has(i)||eu.set(i,t()),eu.get(i));function xc(i,t,e,{color:n,rep:s=[1,1]}={}){let r=document.createElement("canvas");r.width=i,r.height=t;let o=r.getContext("2d"),a=o.createImageData(i,t);for(let c=0;c<t;c++)for(let h=0;h<i;h++){let u=e(h,c),f=(c*i+h)*4;if(n){let d=n(u,h,c);a.data[f]=d[0],a.data[f+1]=d[1],a.data[f+2]=d[2]}else a.data[f]=a.data[f+1]=a.data[f+2]=Math.max(0,Math.min(255,u*255));a.data[f+3]=255}o.putImageData(a,0,0);let l=new Fs(r);return l.wrapS=l.wrapT=Cn,l.repeat.set(...s),l.anisotropy=4,n&&(l.colorSpace=rn),l}var nu=(i,t)=>(e,n)=>{let s=e/t,r=n/t,o=i(e,n),a=i(e-t,n),l=i(e,n-t),c=i(e-t,n-t);return(o*(1-s)+a*s)*(1-r)+(l*(1-s)+c*s)*r},Vf=(i=14)=>bs("weave"+i,()=>xc(64,64,(t,e)=>{let n=Math.floor(t/8),s=Math.floor(e/8),r=(n+s)%2,o=t%8/8,a=e%8/8;return .25+.6*Math.sin((r?o:a)*Math.PI)*(.75+.25*Math.sin((r?a:o)*Math.PI))+Dn(t*.7,e*.7)*.12},{rep:[i,i]})),Wf=(i=4)=>bs("grain"+i,()=>xc(128,128,nu((t,e)=>Ss(t*.22,e*.22,5)*.7+Dn(t,e,8)*.3,128),{rep:[i,i]})),_c=(i=2)=>bs("brush"+i,()=>xc(256,64,nu((t,e)=>.35+Dn(t*.035,e*1.7,3)*.4+Dn(t*.12,e*3.1,9)*.25,256),{rep:[i,i*2]})),iu=()=>bs("wood",()=>xc(256,256,nu((t,e)=>{let n=t/256,s=e/256,r=Ss(n*2.2,s*9,2)*1.8;return(Math.sin((s*9+r)*6.283)*.5+.5)*.55+Dn(t*.05,e*1.4,4)*.3+Dn(t*.3,e*.9,6)*.15},256),{color:t=>[214-t*62,160-t*62,104-t*52]}));function _v(i,t,e,n){let s=Math.floor(i),r=Math.floor(t),o=i-s,a=t-r,l=o*o*(3-2*o),c=a*a*(3-2*a),h=v=>(v%e+e)%e,u=ns(h(s),h(r),n),f=ns(h(s+1),h(r),n),d=ns(h(s),h(r+1),n),p=ns(h(s+1),h(r+1),n);return u+(f-u)*l+(d-u)*c+(u-f-d+p)*l*c}var is=(i,t,e,n,s=4)=>{let r=0,o=.5;for(let a=0;a<s;a++)r+=o*_v(i*e,t*e,e,n+a*17),e*=2,o*=.5;return r},gc=(i,t,e)=>{let n=new Uint8Array(i*i*4);for(let r=0;r<i*i;r++){let o=t(r%i,r/i|0,r);n[r*4]=o[0],n[r*4+1]=o[1],n[r*4+2]=o[2],n[r*4+3]=255}let s=new Us(n,i,i);return s.wrapS=s.wrapT=Cn,s.magFilter=Sn,s.minFilter=jn,s.generateMipmaps=!0,s.anisotropy=8,e&&(s.colorSpace=rn),s.needsUpdate=!0,s};function su(i,t,e){return gc(i,(n,s)=>{let r=t[s*i+(n+i-1)%i],o=t[s*i+(n+1)%i],a=t[(s+i-1)%i*i+n],l=t[(s+1)%i*i+n],c=(r-o)*e,h=(a-l)*e,u=127.5/Math.hypot(c,h,1);return[127.5+c*u,127.5+h*u,127.5+u]})}var qf=(i,t)=>gc(i,t);function vc(i,t,e,n,s){let r=new Float32Array(i*i),o=new Float32Array(i*i);for(let c=0;c<i*i;c++){let h=t(c%i/i,(c/i|0)/i);r[c]=h[0],o[c]=h[1]}let a=gc(i,(c,h,u)=>{let f=Math.max(0,Math.min(255,e(r[u],o[u])*255));return[f,f,f]},!0),l=gc(i,(c,h,u)=>[0,Math.max(0,Math.min(255,n(r[u],o[u])*255)),0]);return{map:a,normalMap:su(i,r,s),roughnessMap:l}}var Xf=()=>bs("asphalt",()=>vc(256,(i,t)=>{let e=is(i,t,48,3,2),n=is(i,t,4,9,3),s=Math.abs(is(i,t,3,21,4)-.47);return[e*.8-(s<.006?.35:0),n]},(i,t)=>.7+i*.3+(t-.45)*.28,(i,t)=>.95-t*.3,2.2)),Yf=()=>bs("paving",()=>vc(256,(i,t)=>{let e=i*4,n=t*4,s=e%1,r=n%1,o=Math.min(s,r,1-s,1-r),a=ns(e|0,n|0,5);return[Math.min(1,o*26)*.9+is(i,t,32,4,2)*.16+a*.05,a*.5+is(i,t,5,8,3)*.6]},(i,t)=>.62+Math.min(1,i)*.26+(t-.5)*.14,(i,t)=>.82-t*.2,2.4)),$f=()=>bs("plaster",()=>vc(128,(i,t)=>[is(i,t,24,6,3),is(i,t,3,2,3)],(i,t)=>.88+i*.08+(t-.45)*.16,(i,t)=>.72+i*.24,1.1)),Zo=()=>bs("turf",()=>vc(256,(i,t)=>[is(i,t,40,12,3),is(i,t,4,14,4)],(i,t)=>.5+i*.5+(t-.45)*.5,()=>.95,2.6)),ve={navy:"#062f5e",blue:"#35a2db",yellow:"#ffe100",magenta:"#de087c",green:"#96be2a",orange:"#f58220",white:"#ffffff"},vv=[[ve.yellow,ve.magenta,ve.green,ve.blue,ve.navy],[ve.blue,ve.yellow,ve.orange,ve.magenta,ve.navy],[ve.green,ve.yellow,ve.blue,ve.magenta,ve.navy],[ve.magenta,ve.orange,ve.yellow,ve.blue,ve.navy],[ve.orange,ve.yellow,ve.magenta,ve.blue,ve.navy]];function mc(i,t,e,n,s,r,o){i.fillStyle=r;for(let a=0,l=0;a<=s;a+=o*.5,l++)for(let c=l%2*o/2;c<n+o;c+=o){let h=o*.5*(a/s);h>.5&&(i.beginPath(),i.arc(t+c,e+a,h,0,7),i.fill())}}var Zf={olas(i,t,e,n,s,r,o){let a=d=>d.in(0,6.28),l=o.in(4.5,7.5),c=s*o.in(.3,.5),h=a(o),u=o()<.5?-1:1;mc(i,0,n-s*1.4,t,s*1.9,r[3],s*.15);let f=(e-n)/5.4;r.forEach((d,p)=>{i.fillStyle=d,i.beginPath(),i.moveTo(0,e);for(let v=0;v<=90;v++){let m=v/90;i.lineTo(m*t,n+p*f*(1+.25*Math.sin(m*5+p))+Math.sin(u*m*l+h+p*.25)*c+Math.sin(m*l*1.8+h*2+p*.45)*c*.25)}i.lineTo(t,e),i.fill()})},mosaico(i,t,e,n,s,r,o){let a=Math.max(5,Math.round(t/s/.92)),l=t/a,c=n-l*.9,h=Math.ceil((e-c)/l),u=[...r,ve.white];for(let f=0;f<a;f++)for(let d=0;d<h;d++){if(d<2&&Dn(f*.9,d*2,o.seed)>(d?.72:.42))continue;let p=f*l,v=c+d*l,[m,g,x]=o.shuffle(u),S=o.int(0,7),y=o.int(0,3);i.save(),i.beginPath(),i.rect(p-.5,v-.5,l+1,l+1),i.clip(),i.translate(p+l/2,v+l/2),i.rotate(y*Math.PI/2),i.translate(-l/2,-l/2),i.fillStyle=m,i.fillRect(-1,-1,l+2,l+2),i.fillStyle=g;let b=(E,_,M)=>{i.beginPath(),i.arc(E,_,M,0,7),i.fill()};if(S===0)b(0,0,l);else if(S===1)b(l/2,l/2,l*.4),i.fillStyle=x,b(l/2,l/2,l*.18);else if(S===2)for(let[E,_]of[[1,g],[.75,m],[.5,x],[.25,m]])i.fillStyle=_,b(0,0,l*E);else if(S===3)i.beginPath(),i.moveTo(0,0),i.lineTo(l,0),i.lineTo(0,l),i.fill();else if(S===4)for(let E=0;E<4;E++)for(let _=0;_<4;_++)(E+_)%2&&i.fillRect(E*l/4,_*l/4,l/4+.5,l/4+.5);else if(S===5)for(let E=0;E<4;E++)i.fillRect(0,E*l/4,l,l/8);else S===6?(b(l/2,0,l/2),i.fillStyle=x,b(l/2,l,l/2)):mc(i,0,0,l,l,g,l/5);i.restore()}},relieve(i,t,e,n,s,r,o){mc(i,0,n-s*1.1,t,s*1.6,r[0],s*.15),i.save(),i.beginPath(),i.moveTo(0,e);let a=o.in(0,6);for(let c=0;c<=80;c++)i.lineTo(c/80*t,n+Math.sin(c/80*5+a)*s*.3);i.lineTo(t,e),i.clip(),i.fillStyle=r[4],i.fillRect(0,0,t,e);let l=[r[3],ve.white,r[1],r[0],r[2],r[4],r[3],r[0]];for(let c=0;c<4;c++){let h=t*(c+o.in(.1,.9))/4,u=o.in(n+s*.3,e),f=o.int(0,9999),d=s*o.in(1.5,2.4);for(let p=0;p<9;p++){let v=d*(1-p/9);i.fillStyle=l[(p+c)%l.length],i.beginPath();for(let m=0;m<=100;m++){let g=m/100*6.2832,x=v*(.72+.6*Dn(Math.cos(g)*1.3+5+p*.05,Math.sin(g)*1.3+5,f));i.lineTo(h+Math.cos(g)*x*1.35,u+Math.sin(g)*x)}i.fill()}}i.restore()},corrientes(i,t,e,n,s,r,o){let a=o.int(0,9999),l=Math.round(t/s*15);i.lineCap="round";for(let c=0;c<l*2;c++){let h=o.in(-.1,1.05)*t,u=n+Math.pow(o(),.8)*(e-n+s*.4),f=Math.floor(Dn(h/t*3.2,u/e*4,a+3)*6.4);i.strokeStyle=[...r,ve.magenta,ve.yellow][f%7],i.lineWidth=s*o.in(.035,.12),i.beginPath(),i.moveTo(h,u);for(let d=0;d<46;d++){let p=(Dn(h/s*.32,u/s*.42,a)-.5)*3.4;if(h+=Math.cos(p)*s*.06,u+=Math.sin(p)*s*.06,u<n-s*.75)break;i.lineTo(h,u)}i.stroke()}},tropico(i,t,e,n,s,r,o){let a=i.createLinearGradient(0,n-s*.2,0,e),l=o.pick([[ve.yellow,ve.orange,ve.magenta],[ve.blue,"#8fd3f5",ve.yellow],[ve.magenta,"#ff7a3c",ve.yellow]]);l.forEach((p,v)=>a.addColorStop(v/2,p)),mc(i,0,n-s*1.2,t,s*1.25,l[0],s*.15),i.fillStyle=a,i.fillRect(0,n-1,t,e);let c=o.in(.3,.75)*t,h=s*o.in(.75,1.05),u=n+(e-n)*.42;i.fillStyle=ve.white,i.beginPath(),i.arc(c,u,h,0,7),i.fill();let f=o.int(0,9999);[ve.blue,ve.green,"#0e5aa0",ve.navy].forEach((p,v)=>{i.fillStyle=p,i.beginPath(),i.moveTo(0,e);for(let m=0;m<=120;m++){let g=m/120;i.lineTo(g*t,n+(e-n)*(.42+v*.16)-(Ss(g*(3+v),v*7,f)-.4)*s*1.8)}i.lineTo(t,e),i.fill()});let d=(p,v,m,g)=>{i.strokeStyle=i.fillStyle=g,i.lineWidth=m*.07,i.lineCap="round";let x=o.in(-.25,.25)*m;i.beginPath(),i.moveTo(p,v),i.quadraticCurveTo(p+x*.2,v-m*.5,p+x,v-m),i.stroke();for(let S=0;S<11;S++){let y=-Math.PI*(S/10)+o.in(-.1,.1),b=m*o.in(.5,.68),E=p+x+Math.cos(y)*b,_=v-m+Math.sin(y)*b*.62+b*.42;i.beginPath(),i.moveTo(p+x,v-m),i.quadraticCurveTo(p+x+Math.cos(y)*b*.55,v-m+Math.sin(y)*b*.9-m*.05,E,_),i.quadraticCurveTo(p+x+Math.cos(y)*b*.45,v-m+Math.sin(y)*b*.78+m*.015,p+x,v-m),i.fill()}};for(let p=0;p<7;p++)d(t*(p+o.in(.15,.85))/7,e+s*.1,s*o.in(1.1,1.9),p%2?"#04224a":ve.navy)}},Yo=Object.keys(Zf);function yc(i,t,e,n,s,r){let o=$o(r);o.seed=r%997;let a=Yo[r%Yo.length];i.save(),Zf[a](i,t,e,n,s,o.pick(vv),o),i.restore()}function Jf(i,t,e,n,s){let r=new Map,o=(m,g)=>Math.round(m*512)+"_"+Math.round(g*512),a=(m,g)=>m<0||g<0||m>=t||g>=e?-1:i[g*t+m],l=(m,g)=>{let x=o(...m);r.has(x)||r.set(x,[]),r.get(x).push([m,g])};for(let m=-1;m<e;m++)for(let g=-1;g<t;g++){let x=a(g,m),S=a(g+1,m),y=a(g+1,m+1),b=a(g,m+1),E=x>n|(S>n)<<1|(y>n)<<2|(b>n)<<3;if(!E||E===15)continue;let _=(O,z)=>(n-O)/(z-O),M=[g+_(x,S),m],R=[g+1,m+_(S,y)],A=[g+_(b,y),m+1],I=[g,m+_(x,b)];({1:[[M,I]],2:[[R,M]],3:[[R,I]],4:[[A,R]],5:[[M,I],[A,R]],6:[[A,M]],7:[[A,I]],8:[[I,A]],9:[[M,A]],10:[[R,M],[I,A]],11:[[R,A]],12:[[I,R]],13:[[M,R]],14:[[I,M]]})[E].forEach(O=>l(...O))}let c=[];for(;r.size;){let[m,g]=r.entries().next().value,x=[],S=g[0][0],y=m;for(let b=0;b<2e4;b++){let E=r.get(y);if(!E)break;let _=E.pop();if(E.length||r.delete(y),x.push(S),S=_[1],y=o(...S),y===m)break}x.length>7&&c.push(x)}let h=m=>m.map((g,x)=>{let S=m[(x+m.length-1)%m.length],y=m[(x+1)%m.length];return new pt(...s((S[0]+g[0]*2+y[0])/4,(S[1]+g[1]*2+y[1])/4))}),u=c.map(h).map(m=>({p:m,a:$n.area(m)})),f=u.reduce((m,g)=>Math.abs(g.a)>Math.abs(m)?g.a:m,0),d=Math.sign(f),p=u.filter(m=>m.a*d>.012).map(m=>({shape:new ln(m.p),p:m.p})),v=(m,g)=>{let x=!1;for(let S=0,y=g.length-1;S<g.length;y=S++)g[S].y>m.y!=g[y].y>m.y&&m.x<(g[y].x-g[S].x)*(m.y-g[S].y)/(g[y].y-g[S].y)+g[S].x&&(x=!x);return x};return u.filter(m=>m.a*d<-.012).forEach(m=>{let g=p.find(x=>v(m.p[0],x.p));g&&g.shape.holes.push(new yi(m.p))}),p.map(m=>m.shape)}function Kf(){let i=new ri,t=(e,n,s,r,o,a,l,c="#fff")=>{let h=new ae(new nn(e,n,s),new Le({color:new Ht(c).multiplyScalar(l)}));return h.position.set(r,o,a),h.lookAt(0,0,0),i.add(h),h};return i.add(new ae(new Xe(30,32,16),new Le({color:new Ht(.62,.65,.7),side:en}))),t(11,7,.2,-9,13,9,7),t(2.2,14,.2,15,2,6,5,"#e8f3ff"),t(2,12,.2,-16,0,4,3.2,"#fff4e2"),t(9,2,.2,5,15,-6,4),t(16,16,.2,0,-14,4,.75,"#dfeaf5"),i}function jf(i){let t="shadowmap_pars_fragment",e=xe[t],n="float getShadow( sampler2D shadowMap",s=e.lastIndexOf(n);if(s<0)return!1;let r=e.indexOf("{",s),o=1,a=r+1;for(;o&&a<e.length;)e[a]==="{"&&o++,e[a]==="}"&&o--,a++;let l=`{
    shadowCoord.xyz /= shadowCoord.w; shadowCoord.z += shadowBias;
    if ( shadowCoord.x < 0. || shadowCoord.x > 1. || shadowCoord.y < 0. || shadowCoord.y > 1. || shadowCoord.z > 1. ) return 1.;
    vec2 px = 1. / shadowMapSize; const int TB = JP_B, TS = JP_S; float bias = .15 / shadowRadius; float phi = 6.2832 * fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( .06711056, .00583715 ) ) ) );
    float sum = 0., n = 0., search = shadowRadius * .055;
    for ( int i = 0; i < TB; i ++ ) { float f = float( i ), r = sqrt( ( f + .5 ) / float( TB ) ), a = f * 2.39996 + phi; float z = textureLod( shadowMap, shadowCoord.xy + vec2( cos( a ), sin( a ) ) * r * search * px, 0. ).r; if ( z < shadowCoord.z - r * search * bias ) { sum += z; n += 1.; } }
    if ( n < .5 ) return 1.;
    float pen = clamp( ( shadowCoord.z - sum / n ) * shadowRadius, 1.3, search ), lit = 0.;
    for ( int i = 0; i < TS; i ++ ) { float f = float( i ), r = sqrt( ( f + .5 ) / float( TS ) ), a = f * 2.39996 + phi; lit += step( shadowCoord.z - r * pen * bias, textureLod( shadowMap, shadowCoord.xy + vec2( cos( a ), sin( a ) ) * r * pen * px, 0. ).r ); }
    return mix( 1., lit / float( TS ), shadowIntensity );
  }`;return xe[t]=`#ifndef JP_S
#define JP_S ${i}
#define JP_B 10
#endif
`+e.slice(0,r)+l+e.slice(a),!0}var K={navy:"#062f5e",blue:"#35a2db",yellow:"#ffe100",magenta:"#de087c",green:"#96be2a",white:"#ffffff"},Mc=856,tp=471,cu=document.documentElement.dataset.base||"",Ko=cu+"assets/img/",ru=new Map;function bt(i,t={}){let e=i+JSON.stringify(t);return ru.has(e)||ru.set(e,new He({color:i,roughness:.55,metalness:0,...t})),ru.get(e)}var yv={},jo=(i,t)=>yv[i]||=t(),_e=()=>jo("steel",()=>new He({color:"#c3ccd4",metalness:1,roughness:.34,roughnessMap:_c(),bumpMap:_c(),bumpScale:.25})),Oi=()=>jo("alu",()=>new He({color:"#e6ebef",metalness:.9,roughness:.42,bumpMap:_c(3),bumpScale:.3})),$s=()=>jo("wood",()=>new tn({map:iu(),roughness:.6,bumpMap:iu(),bumpScale:.6,clearcoat:.25,clearcoatRoughness:.5})),hi=i=>jo("p"+i,()=>new tn({color:i,roughness:.42,clearcoat:.7,clearcoatRoughness:.22,bumpMap:Wf(6),bumpScale:.12})),Ye=i=>jo("l"+i,()=>new tn({color:i,roughness:.28,clearcoat:1,clearcoatRoughness:.06})),ep=i=>new tn({map:i,roughness:.9,specularIntensity:.2,bumpMap:Vf(16),bumpScale:.9}),Be=(i,t={})=>new tn({map:i,roughness:.8,specularIntensity:.12,side:Oe,shadowSide:Oe,...t}),Dr=(i="#dff3ff",t=.3)=>new tn({color:i,transparent:!0,opacity:t,roughness:.04,clearcoat:1,side:Oe,depthWrite:!1});function Xt(i,t,e=0,n=0,s=0){let r=new ae(i,t);return r.position.set(e,n,s),r.castShadow=r.receiveShadow=!0,r}var _t=(i,t,e,n,s,r,o,a=Math.min(i,t,e)*.12)=>Xt(new pc(i,t,e,3,a),n,s,r,o),ye=(i,t,e,n,s,r,o=i,a=32)=>Xt(new Qe(i,o,t,a),e,n,s,r),Bn=(i,t,e,n,s,r,o=1,a=1)=>Xt(new Re(i,t,o,a),e,n,s,r);function We(i,t,e,n,s=8){let r=new F(...i),o=new F(...t),a=o.clone().sub(r),l=Xt(new Qe(e,e,a.length(),s),n);return l.position.copy(r).addScaledVector(a,.5),l.quaternion.setFromUnitVectors(new F(0,1,0),a.normalize()),l}function Ce(...i){let t=new Qt;return t.add(...i.flat()),t}var me=(i,t=0,e=0,n=0,s=0,r=0,o=0)=>(i.position.set(t,e,n),i.rotation.set(s,r,o),i),hu=8,np=i=>{hu=i};function Ae(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Fs(n);return s.colorSpace=rn,s.anisotropy=hu,s}var Mv=new Hs,ou=new Map,ip=()=>{},sp=i=>{ip=i};function Qo(i,t){let e=i+(t||"");if(ou.has(e))return ou.get(e);let n=Mv.load(Ko+i,s=>{t&&uu(s,t),s.image.decode?.().then(()=>ip(s),()=>{})});return n.colorSpace=rn,n.anisotropy=hu,ou.set(e,n),n}function uu(i,t){if(!i.image)return;let e=i.image.width/i.image.height;i.repeat.set(Math.min(1,t/e),Math.min(1,e/t)),i.offset.set((1-i.repeat.x)/2,(1-i.repeat.y)/2)}function bn(i,t,e,n,s=K.white,r){let o=n/Mc;i.save(),i.translate(t,e),i.scale(o,-o);for(let a of Qh){i.beginPath();for(let l of[a.p,...a.h]){for(let c=0;c<l.length;c+=2)i[c?"lineTo":"moveTo"](l[c],l[c+1]);i.closePath()}i.fillStyle=r||(a.c==="white"?s:{magenta:K.magenta,yellow:K.yellow,green:K.green,cyan:K.blue}[a.c]),i.fill("evenodd")}i.restore()}function du(){return Qh.map(i=>{let t=n=>{let s=[];for(let r=0;r<n.length;r+=2)s.push(new pt(n[r],n[r+1]));return s},e=new ln(t(i.p));return e.holes=i.h.map(n=>new yi(t(n))),{color:i.c,shape:e}})}function Ur(i,t,e,n,s,r,o,a=1){i.fillStyle=r;for(let l=0,c=0;l<s+o;l+=o*.5,c++)for(let h=c%2*o/2;h<n+o;h+=o){let u=a>0?l/s:1-l/s,f=o*.52*Math.max(0,Math.min(1,u));f>.4&&(i.beginPath(),i.arc(t+h,e+l,f,0,7),i.fill())}}function rp(i,t,e,n,s,r,o,a=0){s.forEach((l,c)=>{i.fillStyle=l,i.beginPath(),i.moveTo(0,e);for(let h=0;h<=60;h++){let u=h/60,f=u*t;i.lineTo(f,n+c*r*(1+.25*Math.sin(u*5+c))+Math.sin(u*6.3+a+c*.22)*o+Math.sin(u*11+a*2+c*.4)*o*.25)}i.lineTo(t,e),i.fill()})}var Qf=[["#ffffff",[K.yellow,K.magenta,K.navy,K.blue]],[K.yellow,[K.magenta,"#ffffff",K.blue,K.navy]],[K.magenta,[K.yellow,K.green,"#ffffff",K.navy]],[K.navy,[K.blue,"#ffffff",K.yellow,K.magenta]],[K.green,[K.navy,K.yellow,"#ffffff",K.magenta]],[K.blue,["#ffffff",K.navy,K.yellow,K.magenta]]],au=new Map;function hn(i=1,t=0,e=null){let n=[i,t,e].join();if(au.has(n))return au.get(n);let s=i>=1?1024:Math.round(1024*i),r=Math.round(s/i),o=Ae(s,r,(a,l,c)=>{let[h,u]=Qf[t%Qf.length],f=Math.min(l,c);if(a.fillStyle=h,a.fillRect(0,0,l,c),Ur(a,0,0,l,c*.4,u[0],f/22,-1),yc(a,l,c,c*.34,f/3.1,[240,101,502,13,84,60][t%6]+Math.round(i*100)*5),e){let d=Math.min(l*.78,c*1.1),p=d*tp/Mc;a.fillStyle=K.navy,a.beginPath(),a.roundRect(l/2-d*.56,c*e-p*.66,d*1.12,p*1.32,d*.06),a.fill(),bn(a,l/2,c*e,d)}});return au.set(n,o),o}var Jo=null,lu=new Map;function Sv(i){return Jo||(Jo=new Map),Jo.has(i)||Jo.set(i,du().map(({color:t,shape:e})=>({color:t,geo:Gf(new _n(e,{depth:i,bevelEnabled:!0,bevelThickness:4,bevelSize:3,bevelOffset:-3,bevelSegments:2,curveSegments:1}),.6)}))),Jo.get(i)}function Bi(i,{depth:t=46,side:e="#dfe6ec",halo:n="#bfe6ff",metal:s=.6}={}){let r=new Qt,o=new Qt,a=i/Mc,l={},c=new He({color:e,metalness:s,roughness:.35});for(let{color:p,geo:v}of Sv(t)){let m={white:"#ffffff",magenta:K.magenta,yellow:K.yellow,green:K.green,cyan:K.blue}[p];l[p]||=new He({color:m,emissive:m,emissiveIntensity:0,roughness:.35}),o.add(Xt(v,[l[p],c]))}o.scale.setScalar(a),r.add(o);let h=i*1.5,u=h*.75;lu.has(n)||lu.set(n,Ae(384,288,(p,v,m)=>{let g=v/1.5;p.shadowColor=n;for(let x of[45,25,12])p.shadowBlur=x,p.globalAlpha=.75,bn(p,v/2,m/2,g,n,n)}));let f=new Le({map:lu.get(n),transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}),d=new ae(new Re(h,u),f);return d.position.z=-.03,r.add(d),r.userData={inner:o,k:a,halo:d,glow(p,v=1){f.opacity=p/Math.sqrt(v),d.visible=p>.01;for(let m in l)l[m].emissiveIntensity=p*v*(m==="white"?.9:.3)}},r.userData.glow(0),r}function Fr(i,t=1.5){let e=new Qt,n=hi(K.navy),s=hi("#f4f7f9"),r=bt("#0a1626",{roughness:.6}),o=bt("#1a2532",{roughness:.8}),a=Math.min(i*.12,1.25),l=i-a*2,c=t/1.5;e.add(_t(l+.1,t*.46,1.5,s,0,t*.25,-.1,.12*c),_t(l+.1,t*.3,1.5,n,0,-t*.36,-.1,.12*c),_t(l,t*.4,.9,r,0,-t*.08,-.45,.02)),e.add(_t(l*.985,t*.012,1.3,o,0,t*.485,-.1,.005),_t(l+.08,t*.02,.02,o,0,t*.09,.655,.005));for(let b of[-.02,-.075])e.add(We([-l/2,t*b,.16],[l/2,t*b,.16],.022*c+.008,_e(),16));let h=_t(l,t*.045,.012,o,0,t*.045,.13,.004);e.add(h);let u=Math.max(4,Math.round(l/(.55*c)));for(let b=0;b<u;b++){let E=ye(.055*c,.16*c,o,(b+.5-u/2)*l/u,-t*.17,.22,.055*c,16);E.rotation.z=Math.PI/2,e.add(E)}let f=new ae(new nn(l*.97,t*.014,.012),new Le({color:"#bfeaff"}));f.position.set(0,t*.115,.652),e.add(f);for(let b of[-1,1]){let E=b*(i/2-a/2);e.add(_t(a,t,1.75,b<0?n:s,E,0,-.05,.17*c),_t(a*.9,t*.03,.02,b<0?hi(K.blue):n,E,-t*.33,.83,.005));for(let _=0;_<5;_++)e.add(_t(a*.5,t*.012,.015,o,E,-t*(.385+_*.022),.81-_*.004,.003))}let d=["#00a0dc",K.magenta,K.yellow,"#16181d"],p=[.8,.62,.9,.5];e.add(_t(a*.76,t*.86,.06,r,i/2-a/2,t*.02,.81,.05*c)),d.forEach((b,E)=>{let _=t*.33-E*t*.19,M=i/2-a/2,R=a*.64;e.add(Xt(new br(t*.062,R-t*.124,6,20).rotateZ(Math.PI/2),Dr("#f2fbff",.28),M,_,.86)),e.add(Xt(new br(t*.05,Math.max(.01,(R-t*.124)*p[E]),6,20).rotateZ(Math.PI/2),Ye(b),M-(R-t*.124)*(1-p[E])/2,_,.86))});let v=Math.min(a*.78,t*.9),m=new ae(new Re(v,v*tp/Mc),new Le({transparent:!0,map:Ae(512,282,(b,E,_)=>bn(b,E/2,_/2,E*.98))}));m.position.set(-i/2+a/2,t*.24,.835),e.add(m);let g=Ae(256,150,(b,E,_)=>{b.fillStyle="#0b2740",b.fillRect(0,0,E,_),d.forEach((M,R)=>{b.fillStyle=M==="#16181d"?"#e9eef2":M,b.fillRect(24,26+R*27,200*p[R],15)})});e.add(_t(a*.62,a*.38,.05,o,-i/2+a/2,-t*.12,.82,.03*c));let x=new ae(new Re(a*.54,a*.31),new Le({map:g}));x.position.set(-i/2+a/2,-t*.12,.85),e.add(x);let S=Ce(_t(t*.5,t*.42,.5,n,0,0,0,.06*c),_t(t*.5,t*.07,.52,Ye(K.yellow),0,t*.1,0,.02),_t(t*.3,t*.05,.3,o,0,t*.22,-.05,.02));d.forEach((b,E)=>S.add(_t(t*.075,t*.08,.03,Ye(b==="#16181d"?"#e9eef2":b),(E-1.5)*t*.105,-t*.06,.255,.01)));let y=new ae(new Re(t*.46,t*.05),new Le({color:"#a9e6ff",transparent:!0,opacity:.8}));return y.position.set(0,-t*.2,.256),S.add(y),S.position.set(0,t*-.02,.34),e.add(S),e.userData={head:S,beam:y,range:l/2-t*.3,w:i,h:t},e}function ta(i,t,e,n=10){let s=new Re(i,1,n,t),r=Xt(s,e);return r.frustumCulled=!1,r}var un=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,ui=i=>1-Math.pow(1-i,4),Kt=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),$e=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n));function bv(){let e=[],n=[],s=[],r=new Ht("#2f6b1f"),o=new Ht("#79b23a"),a=new Ht("#b9d97a"),l=new Ht;for(let u=0;u<17;u++){let f=u/16,d=u*2.39996+.5,p=Math.cos(d),v=Math.sin(d),m=.98-f*.42+u%3*.05,g=.1+f*.62,x=.35+f*.95,S=.085+u%4*.008,y=e.length/3,b=.02+f*.07,E=.33;for(let _=0;_<=16;_++){let M=_/16,R=g+x*M*M,A=Math.max(0,(M-.26)/.74),I=.009*(1-M)+S*Math.pow(Math.sin(Math.PI*Math.pow(A,.8)),.8);_&&(b+=Math.sin(R)*m/16,E+=Math.cos(R)*m/16);for(let O=-2;O<=2;O++){let z=O/2,P=Math.abs(z)*I*.38,L=b-Math.cos(R)*P,V=E+Math.sin(R)*P;if(e.push(p*L-v*z*I,V,v*L+p*z*I),l.copy(r).lerp(o,.15+M*.5+u%3*.14),O||l.lerp(a,.55),n.push(l.r,l.g,l.b),_<16&&O<2){let D=y+_*5+O+2;s.push(D,D+5,D+1,D+1,D+5,D+6)}}}}let c=new ze;c.setAttribute("position",new re(e,3)),c.setAttribute("color",new re(n,3)),c.setIndex(s),c.computeVertexNormals();let h=Xt(new Di([[0,0],[.145,0],[.16,.015],[.205,.34],[.222,.345],[.226,.385],[.2,.39],[.192,.33]].map(u=>new pt(...u)),40),bt("#ffffff",{roughness:.4,side:Oe}));return Ce(h,ye(.196,.02,bt("#4a3423",{roughness:1}),0,.335,0),Xt(c,new He({vertexColors:!0,roughness:.5,side:Oe,shadowSide:Oe})))}var op=(i,t,e,n=!1)=>Xt(new Mi(new vi(i.map(s=>new F(...s)),n),40,t,8,n),e);function Ev(i,t,e){let n=new vi(t.map(([l,c])=>new F(0,l,c))),s=50,r=new Re(i,1,1,s),o=r.attributes.position,a=new F;for(let l=0;l<=s;l++){n.getPointAt(l/s,a);for(let c=0;c<2;c++)o.setXYZ(l*2+c,c?i/2:-i/2,a.y,a.z)}return r.computeVertexNormals(),Xt(r,e)}var ap={"gran-formato"(){let i=Fr(4.1,.95);i.position.y=2.35;let t=[-1,1].flatMap(r=>[_t(.16,1.9,.16,bt(K.navy),r*1.6,.98,-.1),_t(.2,.12,1.3,bt(K.navy),r*1.6,.08,0)]),e=Ev(2.7,[[2.2,.2],[2.16,.55],[1.8,.74],[1.1,.76],[.45,.8],[.16,.98],[.08,1.3],[.07,1.75]],Be(hn(2.7/3.2,0))),n=ye(.2,3,bt("#fff"),0,1.2,-.5);n.rotation.z=Math.PI/2;let s=Ce(i,t,e,n);return s.userData.tick=r=>{i.userData.head.position.x=Math.sin(r*1.6)*i.userData.range},s},lona(){let i=new Qt;i.add(_t(4.1,2.05,.16,bt(K.navy),0,2.3,0,.04),Bn(3.94,1.9,Be(hn(2.07,1,.4)),0,2.3,.09)),i.add(ye(.11,1.4,_e(),0,.7,-.12),_t(1,.1,.7,_e(),0,.06,-.1),_t(4.3,.07,.5,_e(),0,1.2,.2));for(let t of[-1.4,0,1.4])i.add(We([t,1.22,.1],[t,1.12,.75],.025,_e()),me(_t(.3,.1,.16,bt("#1b2836")),t,1.15,.8,-.7));for(let t of[-1.92,1.92])for(let e of[1.42,3.18])i.add(me(Xt(new Ln(.04,.016,8,16),_e()),t,e,.1));return i},viniles(){let t=new ln,e=.52,n=bt("#141b24",{roughness:.8}),s=_e(),r=new tn({color:"#0d1c2e",roughness:.05,metalness:.2,clearcoat:1});t.moveTo(-1.95,.42),t.lineTo(-1.95,1.8),t.quadraticCurveTo(-1.93,2.12,-1.62,2.14),t.lineTo(.5,2.12),t.quadraticCurveTo(.86,2.1,1.06,1.82),t.lineTo(1.4,1.32),t.quadraticCurveTo(1.9,1.22,1.95,.92),t.lineTo(1.95,.42),t.lineTo(1.22+e,.42),t.absarc(1.22,.42,e,0,Math.PI,!1),t.lineTo(-1.2+e,.42),t.absarc(-1.2,.42,e,0,Math.PI,!1),t.closePath();let o=Ae(2048,1120,(d,p,v)=>{d.drawImage(hn(1.83,1).image,0,0,p,v);let m=x=>(x/3.9+.5)*p,g=x=>v-x/2.13*v;d.fillStyle=K.navy,d.beginPath(),d.roundRect(m(-1.72),g(1.93),p*.4,v*.42,40),d.fill(),bn(d,m(-.94),g(1.48),p*.35),d.strokeStyle="rgba(4,20,42,.55)",d.lineWidth=5;for(let[x,S]of[[-.02,.98],[-.62,.02]])d.strokeRect(m(x),g(2),(S-x)/3.9*p,v*.7)});o.wrapS=o.wrapT=Cn,o.repeat.set(1/3.9,1/2.13),o.offset.set(.5,0);let a=new tn({map:o,roughness:.3,clearcoat:1,clearcoatRoughness:.08}),l=new Qt;l.add(Xt(new _n(t,{depth:1.44,bevelSize:.07,bevelThickness:.11,bevelSegments:6,curveSegments:20}),[a,Ye(K.yellow)],0,0,-.72),_t(3.7,.75,1.3,n,0,.82,0,.05));let c=new ln;c.moveTo(.08,1.32),c.lineTo(.08,1.9),c.lineTo(.6,1.9),c.quadraticCurveTo(.78,1.88,.88,1.72),c.lineTo(1.13,1.32),c.closePath();for(let d of[.84,-.86])l.add(Xt(new _n(c,{depth:.02,bevelEnabled:!0,bevelSize:.015,bevelThickness:.008,bevelSegments:1}),r,0,0,d));let h=_t(.04,.7,1.36,r,1.3,1.62,0,.02);h.rotation.z=.6,l.add(h,_t(.02,.5,1.1,r,-2.02,1.55,0,.01));for(let d of[-1.2,1.22])for(let p of[-1,1]){let v=new Qt,m=Xt(new Ln(.33,.115,18,44),bt("#15181c",{roughness:.92})),g=ye(.25,.16,Oi(),0,0,0,.25,40);m.scale.z=1.25,g.rotation.x=Math.PI/2,v.add(m,g,me(ye(.2,.02,n,0,0,0),0,0,.085,Math.PI/2));for(let x=0;x<5;x++){let S=x*1.2566;v.add(me(_t(.065,.22,.03,s),Math.sin(S)*.11,Math.cos(S)*.11,.1,0,0,-S))}v.add(me(ye(.05,.04,s),0,0,.11,Math.PI/2)),me(v,d,.43,p*.74,0,p<0?Math.PI:0),v.userData.side=p,(l.userData.wheels||=[]).push(v),l.add(v)}let u=bt("#ffffff",{emissive:"#fff3cc",emissiveIntensity:.7,roughness:.1}),f=bt("#d3122b",{emissive:"#d3122b",emissiveIntensity:.35,roughness:.2});l.add(_t(.18,.22,1.62,n,1.98,.5,0,.07),_t(.05,.2,.8,n,2.03,.86,0,.03),_t(.16,.2,1.6,n,-2,.5,0,.06),_t(.02,.13,.42,bt("#fff"),2.075,.52,0,.01));for(let d=0;d<4;d++)l.add(_t(.03,.012,.76,s,2.055,.8+d*.04,0,.004));for(let d of[-1,1])l.add(_t(.1,.17,.3,u,1.98,.92,d*.57,.05),_t(.05,.42,.12,f,-2.02,1.12,d*.7,.02),_t(.16,.2,.09,n,1.06,1.42,d*.98,.04),We([1,1.36,d*.84],[1.05,1.38,d*.95],.02,n),_t(.16,.035,.03,s,.16,1.16,d*.84,.012),_t(.16,.035,.03,s,-.14,1.16,d*.84,.012),We([-1.6,2.24,d*.6],[.3,2.24,d*.6],.025,s),We([-1.4,2.12,d*.6],[-1.4,2.24,d*.6],.02,s),We([.1,2.12,d*.6],[.1,2.24,d*.6],.02,s));for(let d of[-1.2,-.5,.1])l.add(We([d,2.25,-.6],[d,2.25,.6],.02,s));return l},canvas(){let e=Ae(2200,1400,(h,u,f)=>{let d=h.createLinearGradient(0,0,0,f*.7);d.addColorStop(0,"#2b2a78"),d.addColorStop(.45,"#e0417a"),d.addColorStop(.8,"#ff9d3c"),d.addColorStop(1,"#ffe08a"),h.fillStyle=d,h.fillRect(0,0,u,f),h.fillStyle="#fff3c4",h.beginPath(),h.arc(u*.53,f*.45,f*.13,0,7),h.fill(),["#8a2f86","#54287f","#2a2166","#0f1d4a"].forEach((p,v)=>{h.fillStyle=p,h.beginPath(),h.moveTo(0,f);for(let m=0;m<=u;m+=12)h.lineTo(m,f*(.52+v*.12)-Math.abs(Math.sin(m*.0025*(1+v*.35)+v*2))*f*(.2-v*.035)-Math.sin(m*.013+v)*12);h.lineTo(u,f),h.fill()})}),n=new Qt,s=bt("#f3ead9",{roughness:.9}),r=3.5,o=2,a=.15;n.add(_t(4.1,3.3,.14,s,0,1.65,-.72,.03),_t(4.1,.16,.06,bt("#fff"),0,.1,-.62,.015),_t(4.1,.05,1.7,$s(),0,.025,.1,.015)),[[-1.2,.98,1.55],[0,1.18,2],[1.2,.98,1.55]].forEach(([h,u,f])=>{let d=(y,b,E,_)=>{let M=e.clone();return M.repeat.set(b-y,_-E),M.offset.set(y,E),M.needsUpdate=!0,ep(M)},p=(h-u/2+r/2)/r,v=(h+u/2+r/2)/r,m=(o-f)/2/o,g=1-m,x=.02,S=Xt(new nn(u,f,a),[d(v-x,v,m,g),d(p,p+x,m,g),d(p,v,g-x,g),d(p,v,m,m+x),d(p,v,m,g),bt("#fff")],h,2.02,-.65+a/2+.02);n.add(S)}),n.add(We([-1.7,3.2,-.2],[1.7,3.2,-.2],.025,bt("#1b2836")));for(let h of[-1.2,0,1.2])n.add(me(ye(.07,.2,bt("#1b2836"),0,0,0,.09),h,3.12,-.22,.7),We([h,3.2,-.2],[h,3.2,-.62],.018,bt("#1b2836")));let l=bt("#35a2db",{roughness:.95}),c=$s();n.add(_t(2.2,.26,.72,l,-.35,.3,.1,.1),_t(2.2,.42,.2,l,-.35,.52,-.2,.09),_t(.22,.42,.74,l,-1.42,.38,.1,.09),_t(.22,.42,.74,l,.72,.38,.1,.09));for(let h of[-1.35,.65])for(let u of[-.15,.38])n.add(ye(.03,.16,c,h,.11,u,.02));return n.add(me(_t(.42,.36,.14,bt(K.yellow,{roughness:.9}),0,0,0,.06),-.95,.56,.06,-.25,.15,.1),me(_t(.4,.34,.14,bt(K.magenta,{roughness:.9}),0,0,0,.06),.3,.55,.06,-.25,-.2,-.12)),n.add(me(bv(),1.55,.05,.02)),n},offset(){let i=new Qt;for(let s=0;s<16;s++)i.add(me(_t(1.7,.035,1.25,bt(["#fff","#fff",K.blue,"#fff",K.yellow,"#fff",K.magenta,"#fff"][s%8]),0,0,0,.008),-1,.04+s*.04,.35,0,Math.sin(s*2.1)*.06+.25));i.add(me(Bn(1.66,1.2,Be(hn(1.38,5,.42))),-1,.68,.35,-Math.PI/2,0,.25)),[[-.62,.5,2],[0,-.5,0],[.62,.5,3]].forEach(([s,r,o],a)=>i.add(me(Xt(new nn(.72,2.1,.02),Be(hn(.34,o,a===1?.4:null))),-.55+s,1.72,-.75,0,r))),i.add(_t(2.3,.64,.7,bt("#fff"),-.55,.33,-.75));let t=Ae(800,620,(s,r,o)=>{s.fillStyle="#fff",s.fillRect(0,0,r,o),s.drawImage(hn(1.9,2).image,0,0,r,o*.42);for(let a=0;a<5;a++)for(let l=0;l<7;l++)s.fillStyle=l===6?K.magenta:K.navy,s.beginPath(),s.roundRect(60+l*100,o*.5+a*56,70,34,8),s.globalAlpha=l===6||a*7+l===17?1:.45,s.fill();s.globalAlpha=1}),e=me(_t(1.75,1.4,.03,bt(K.navy),0,0,0,.01),1.15,.7,.35,-.35),n=me(Bn(1.7,1.32,Be(t)),0,0,.02);e.add(n),i.add(e,me(_t(1.75,1.4,.03,bt(K.navy),0,0,0,.01),1.15,.7,-.14,.35));for(let s=0;s<12;s++)i.add(me(Xt(new Ln(.06,.012,6,14),_e()),.4+s*.136,1.37,.11,0,Math.PI/2));return i},estructuras(){let i=new Qt,t=_e(),e=.16,n=(r,o,a,l)=>{let c=l==="y"?[[-e,0,-e],[e,0,-e],[e,0,e],[-e,0,e]]:[[0,-e,-e],[0,e,-e],[0,e,e],[0,-e,e]],h=(u,f)=>[0,1,2].map(d=>r[d]+(o[d]-r[d])*f+u[d]);c.forEach((u,f)=>{i.add(We(h(u,0),h(u,1),.035,t));let d=c[(f+1)%4];for(let p=0;p<a;p++)i.add(We(h(p%2?u:d,p/a),h(p%2?d:u,(p+1)/a),.016,t,5))})};n([-1.75,.1,0],[-1.75,3.1,0],9,"y"),n([1.75,.1,0],[1.75,3.1,0],9,"y"),n([-1.9,3.1,0],[1.9,3.1,0],11,"x");for(let r of[-1.75,1.75])i.add(_t(.8,.08,.9,bt(K.navy),r,.05,0));let s=Ce(_t(2.5,1.5,.18,bt("#fff"),0,-.95,0,.05),Bn(2.36,1.36,Be(hn(1.73,4,.42)),0,-.95,.1),We([-.9,0,0],[-.9,-.25,0],.02,t),We([.9,0,0],[.9,-.25,0],.02,t));return s.position.y=2.95,i.add(s),i.userData.tick=r=>{s.rotation.x=Math.sin(r*1.3)*.05},i},letras(){let i=new Qt,t=Bi(3.7,{depth:60,halo:"#fff0b8"});return t.position.set(0,1.85,.14),i.add(_t(4.3,2.75,.14,bt(K.navy,{roughness:.4}),0,1.85,0,.05),t,_t(.12,.6,.12,_e(),-1.5,.3,-.05),_t(.12,.6,.12,_e(),1.5,.3,-.05)),i.userData.tick=(e,n)=>t.userData.glow(.55+n*.45),i},muebleria(){let i=new Qt,t=bt("#fbfcfd",{roughness:.3}),e=$s(),n=bt("#17a2a2");i.add(_t(3.4,1.05,1,t,0,.6,.35,.05),_t(3.55,.1,1.15,e,0,1.17,.35,.03),_t(3.4,.1,1,bt(K.navy),0,.06,.35)),i.add(Bn(3.2,.8,Be(hn(4,5)),0,.6,.86));for(let o of[-1.65,1.65])i.add(_t(.12,3.1,.5,e,o,1.6,-.5));for(let o of[1.5,2.1])i.add(_t(3.3,.07,.5,e,0,o,-.5,.02));let s=[K.magenta,K.yellow,K.green,K.blue,"#f58220","#fff"];for(let o=0;o<2;o++)for(let a=0;a<9;a++){let l=.26+(a*7+o*5)%4*.05,c=-1.36+a*.34,h=1.54+o*.6,u=s[(a*5+o)%6];if(a%3===1)i.add(ye(.095,l*.72,Ye(u),c,h+l*.36,-.45),ye(.045,l*.18,Ye(u),c,h+l*.8,-.45),ye(.055,l*.12,bt("#fff"),c,h+l*.94,-.45),ye(.097,l*.3,bt("#fff"),c,h+l*.36,-.45));else{let f=new tn({map:hn(.8,(a+o*2)%6),roughness:.45,clearcoat:.5}),d=bt(u);i.add(Xt(new nn(.24,l,.2),[d,d,d,d,f,d],c,h+l/2,-.45))}}let r=Ae(1024,190,(o,a,l)=>{o.fillStyle=K.navy,o.fillRect(0,0,a,l),bn(o,a/2,l/2,270)});i.add(_t(3.7,.74,.62,n,0,3.05,-.45,.05),Bn(3.5,.64,Be(r),0,3.05,-.13)),i.add(Xt(new nn(1.5,.5,.8),Dr("#e8f7ff",.1),.8,1.47,.35));for(let o of[.05,1.55])for(let a of[-.05,.75])i.add(We([o,1.22,a],[o,1.72,a],.016,_e()));for(let o of[-.05,.75])i.add(We([.05,1.72,o],[1.55,1.72,o],.016,_e()));for(let o of[.05,1.55])i.add(We([o,1.72,-.05],[o,1.72,.75],.016,_e()));for(let o=0;o<4;o++)i.add(ye(.12,.13,Ye(s[o]),.32+o*.32,1.29,.38,.09),Xt(new Xe(.125,20,12,0,7,0,1.57),bt("#fff",{roughness:.6}),.32+o*.32,1.35,.38),Xt(new Xe(.035,12,8),Ye(K.magenta),.32+o*.32,1.48,.38));return i},acrilicos(){let i=new Qt,t=new ln;t.moveTo(-.62,0),t.lineTo(-.62,1.25),t.absarc(0,1.25,.62,Math.PI,0,!0),t.lineTo(.62,0),t.closePath();let e=new _n(t,{depth:.1,bevelSize:.015,bevelThickness:.015,bevelSegments:2,curveSegments:24});return[[-1.35,-.35,K.blue,.78],[1.35,-.35,K.green,.78],[0,.25,"#f58220",1.05]].forEach(([n,s,r,o])=>{let a=new vi(t.getPoints(24).slice(1).map(u=>new F(u.x,u.y,.1)),!1,"catmullrom",.05),l=Ce(Xt(e,Dr("#e8f7ff",.16),0,.62,0),Xt(new Mi(a,90,.02,6),bt("#ffffff",{emissive:r,emissiveIntensity:.35,roughness:.2}),0,.62,0),_t(1.45,.62,.5,$s(),0,.31,.05,.05)),c=ye(.46,.05,bt(r,{roughness:.25}),0,1.86,.05);c.rotation.x=Math.PI/2;let h=new ln;for(let u=0;u<10;u++){let f=u*Math.PI/5+Math.PI/2,d=u%2?.12:.28;h[u?"lineTo":"moveTo"](Math.cos(f)*d,Math.sin(f)*d)}l.add(c,Xt(new _n(h,{depth:.03,bevelEnabled:!1}),bt("#fff"),0,1.86,.08),_t(.8,.16,.02,_e(),0,.32,.31)),me(l,n,0,s,0,-n*.22),l.scale.setScalar(o*1.2),i.add(l)}),i},copiado(){let i=new Qt;for(let e=0;e<7;e++)i.add(me(Xt(new nn(1.75,.025,1),[...Array(2).fill(bt("#fff")),Be(e===6?hn(1.75,2,.42):hn(1.75,2)),...Array(3).fill(bt("#fff"))]),-.95+Math.sin(e*.16)*.4,.05+e*.03,.55,0,.75-e*.13));let t=(e,n,s,r,o)=>{let a=Ae(400,620,(c,h,u)=>{c.drawImage(hn(.645,e).image,0,0,h,u),c.fillStyle="#fff",c.beginPath(),c.roundRect(40,190,h-80,360,24),c.fill(),c.fillStyle=K.blue,c.beginPath(),c.arc(h/2,300,72,0,7),c.fill(),c.fillStyle="#fff",c.beginPath(),c.arc(h/2,284,26,0,7),c.fill(),c.beginPath(),c.arc(h/2,362,46,Math.PI,0),c.fill(),c.fillStyle=K.navy,c.fillRect(100,400,200,22),c.globalAlpha=.4,c.fillRect(130,438,140,12),c.globalAlpha=1;for(let f=0;f<24;f++)f%3&&c.fillRect(110+f*7.6,480,4,44);bn(c,h/2,98,190,e===1?K.navy:"#fff")}),l=me(_t(1.25,1.94,.05,bt("#fff"),0,0,0,.02),n,s,r,-.12,o,o*-.3);return l.add(me(Bn(1.2,1.88,Be(a)),0,0,.028),me(_t(.32,.07,.06,_e()),0,.9,.01)),l};i.add(t(3,.25,1.35,-.35,.22),t(1,1.35,1.2,0,-.18)),i.add(op([[1.25,2.1,0],[.9,3,-.4],[.1,3.3,-.7],[-.5,2.9,-.6],[.05,2.25,-.35]],.035,bt(K.magenta))),i.add(me(_t(1.5,2,.16,bt(K.navy),0,0,0,.04),-1.15,1.05,-.6,-.15,.25));for(let e=0;e<13;e++)i.add(me(Xt(new Ln(.1,.016,6,14),_e()),-1.85,.2+e*.14,-.42,Math.PI/2,0,.2));return i},display(){let i=(e,n)=>{let s=Bn(1.3,3.05,Be(hn(.42622950819672134,e,n)),0,1.68,0,8,1),r=s.geometry.attributes.position;for(let o=0;o<r.count;o++)r.setZ(o,-Math.pow(r.getX(o)*1.1,2)*.12);return s.geometry.computeVertexNormals(),Ce(_t(1.45,.2,.42,Oi(),0,.12,0,.07),s,_t(1.36,.06,.07,Oi(),0,3.22,0),We([0,.2,-.12],[0,3.2,-.06],.02,Oi()),_t(.1,.04,.8,Oi(),-.5,.02,0),_t(.1,.04,.8,Oi(),.5,.02,0))},t=Ce(Bn(1.15,2.6,Be(hn(.44,2)),0,1.5,.05),We([-.56,.25,0],[.56,2.78,-.02],.022,bt("#222b36")),We([.56,.25,0],[-.56,2.78,-.02],.022,bt("#222b36")),We([0,1.5,-.02],[0,.02,-.8],.022,bt("#222b36")));return Ce(me(i(5,.3),-.85,0,.35,0,.18),me(i(3,.3),.75,0,-.15,0,-.12),me(t,1.75,0,.5,0,-.45))},promocionales(){let i=new Qt,t=bt("#fff",{roughness:.25}),e=bt("#5b2d8e"),n=new Qt;for(let l=0;l<8;l++){let c=Xt(new Xe(1.55,6,10,l*Math.PI/4,Math.PI/4,0,1.15),bt([K.magenta,K.yellow,K.blue,"#fff"][l%4],{side:Oe,roughness:.6}));c.scale.y=.72,n.add(c)}n.add(ye(.025,2.6,_e(),0,-.1,0),ye(.03,.25,_e(),0,1.2,0),op([[0,-1.3,0],[0,-1.6,0],[.14,-1.76,0],[.28,-1.6,0]],.05,e)),me(n,-.55,2.05,-.5,-.3,0,.28),i.add(n);let s=Ae(1024,420,(l,c,h)=>{l.fillStyle="#fff",l.fillRect(0,0,c,h),r(l,c,h),bn(l,c*.25,h*.45,330,K.navy),bn(l,c*.75,h*.45,330,K.navy)});function r(l,c,h){l.fillStyle=K.magenta,l.fillRect(0,h*.86,c,h),l.fillStyle=K.yellow,l.fillRect(0,h*.82,c,h*.05)}let o=Ce(Xt(new Qe(.5,.5,1.1,48,1,!0),new He({map:s,roughness:.2,side:Oe}),0,.55,0),ye(.49,.04,t,0,.03,0),ye(.46,.02,bt("#4a2511",{roughness:.15}),0,.92,0),me(Xt(new Ln(.5,.025,8,48),t),0,1.1,0,Math.PI/2),me(Xt(new Ln(.3,.07,10,24,Math.PI),t),.48,.55,0,0,0,-Math.PI/2));me(o,.95,0,.75,0,.25),o.children[0].rotation.y=-1.6,i.add(o);let a=me(_t(1.15,1.6,.16,bt(K.navy),0,0,0,.04),1.35,.82,-.4,-.18,-.3);return a.add(me(_t(.09,1.62,.18,bt(K.magenta),0,0,0,.02),.36),me(new ae(new Re(.66,.36),new Le({transparent:!0,map:Ae(400,220,(l,c,h)=>bn(l,c/2,h/2,c*.96))})),-.16,.2,.085)),i.add(a),i.add(me(wv(),-1.15,.02,1,0,.35)),[K.magenta,K.green,K.blue].forEach((l,c)=>i.add(me(Ce(ye(.05,1.1,bt(l),0,0,0),ye(.05,.14,_e(),0,-.62,0,.01),ye(.03,.1,_e(),0,.6,0)),-.18+c*.2,.07,1.35+c*.06,Math.PI/2,0,-.4+c*.2))),i}};function wv(){let i=K.magenta,t=bt(i,{roughness:.85}),e=new Qt,n=Xt(new Xe(.52,40,20,0,Math.PI*2,0,Math.PI/2),t);n.scale.set(1,.88,1.08);let s=new ln;s.absarc(0,0,.5,Math.PI*1.08,Math.PI*1.92,!1),s.bezierCurveTo(.5,-.75,.3,-.98,0,-.98),s.bezierCurveTo(-.3,-.98,-.5,-.75,-.476,-.12);let r=Xt(new _n(s,{depth:.03,bevelSize:.015,bevelThickness:.012,bevelSegments:2,curveSegments:24}),bt(K.navy,{roughness:.8}));r.rotation.x=-Math.PI/2+.12,r.position.y=.03,r.rotation.z=0;let o=new ae(new Xe(.53,24,12,Math.PI*.5-.5,1,.62,.62),new Le({transparent:!0,map:Ae(400,260,(a,l,c)=>bn(a,l/2,c/2,l*.8))}));return o.scale.set(1,.88,1.08),o.rotation.y=0,e.add(n,r,o,ye(.05,.03,bt(K.navy),0,.47,0)),e}function Es(i){return(ap[i]||ap.lona)()}var Ne=matchMedia("(prefers-reduced-motion: reduce)").matches,fu=F;function Sc(i,{onMove:t,onEnd:e,onTap:n}){let s=null;i.addEventListener("pointerdown",o=>{o.button||o.target.closest("a,button")||(s={x:o.clientX,lx:o.clientX,lt:o.timeStamp,v:0,moved:!1})}),addEventListener("pointermove",o=>{if(!s)return;if(!s.moved&&Math.abs(o.clientX-s.x)>6){s.moved=!0,i.classList.add("is-grabbing");try{i.setPointerCapture(o.pointerId)}catch{}}if(!s.moved)return;let a=o.clientX-s.lx,l=Math.max(1,o.timeStamp-s.lt);s.v=s.v*.6+a/l*.4,s.lx=o.clientX,s.lt=o.timeStamp,t(a)});let r=o=>{if(!s)return;let a=s;s=null,i.classList.remove("is-grabbing"),a.moved?e(o.timeStamp-a.lt>80?0:Kt(a.v,-1.6,1.6)):o.type==="pointerup"&&n?.(o)};addEventListener("pointerup",r),addEventListener("pointercancel",r)}function lp(i,{lines:t,onLayout:e,onFeed:n,zoom:s}){let r=new Qt,o=120,a=30,l=.85,c={y:0,z:0},h={map2:{value:null},uMix:{value:0},uCells:{value:new pt(90,70)}},u,f,d,p,v,m=null,g=null,x=0,S=Math.random()*1e6|0,y=0,b=null,E=0,_=0,M=0,R=0,A=null,I=-1,O={reprint(){if(h.uMix.value||!b)return;let D=S%Yo.length;do S=Math.random()*1e6|0;while(S%Yo.length===D);h.map2.value=L(...b),h.uMix.value=.001}},z=(D,j)=>{let q=document.createElement("canvas").getContext("2d");q.font='900 100px "JP Wide"';let W=j?.86:.95,Z=Math.min(...t.map(st=>(D-(j?.5:.9))/(q.measureText(st).width/100)),1.5);return{pad:W,size:Z,textH:W+Z*t.length}},P=0;function L(D,j,q){let W=Math.min(2048,Math.round(D*200))/D;return Ae(Math.round(D*W),Math.round(j*W),(Z,st,It)=>{let{pad:Q,size:vt}=z(D,q);Z.fillStyle="#fff",Z.fillRect(0,0,st,It);let Tt=P*W;yc(Z,st,It,Tt,q?.62*W:W,S),["#00a0dc",K.magenta,K.yellow,"#16181d",K.green,K.navy].forEach((ee,te)=>{Z.fillStyle=ee,Z.fillRect((.22+te*.2)*W,.26*W,.2*W,.13*W)}),Z.strokeStyle=K.navy,Z.lineWidth=.012*W;let zt=st-.32*W,ht=.33*W,Mt=.09*W;Z.beginPath(),Z.arc(zt,ht,Mt,0,7),Z.moveTo(zt-Mt*1.6,ht),Z.lineTo(zt+Mt*1.6,ht),Z.moveTo(zt,ht-Mt*1.6),Z.lineTo(zt,ht+Mt*1.6),Z.stroke();let he=ee=>`900 ${ee}px "JP Wide"`,qt=vt*W;Z.font=he(qt),Z.fillStyle=K.navy,Z.textBaseline="alphabetic",t.forEach((ee,te)=>Z.fillText(ee,(q?.25:.45)*W,Q*W+qt*(.78+te)))})}function V(D,j,q){let Z=Math.min(D,.8640500000000001),st=p-.55*(1-Math.cos(Z/.55)),It=.2+.55*Math.sin(Z/.55);if(D>Z&&(st-=D-Z,It+=(D-Z)*.02),j<l&&D>Z){let vt=(l-j)/.3;st+=l-j-.3*Math.sin(vt),It+=.3*(1-Math.cos(vt))}q.y=st,q.z=It}return{group:r,size:null,api:O,layout(D,j){r.clear();let q=D<7,W=Math.min(D*(q?.98:.88),14),Z=q?.95:Kt(j*.16,1.1,1.6);u=Fr(W,Z),u.position.set(0,j/2-.78-Z/2,0),r.add(u),v=(W-Math.min(W*.12,1.25)*2)*.96,p=u.position.y-Z*.1,d=p+j/2+(q?.2:.55),x=z(v,q).textH;let st=s(.78),It=v/2-(q?.25:.45),Q=p+.24-x,vt=e({left:D/2-It*st,top:j/2-Q*st,width:It*2*st})/st;A={m:st,y1:Q,slot:j/2-(p-.3)*st,top:j/2-Q*st};let Tt=q?.62:1;P=Math.max(d*(q?.74:.66),x+vt+1.32*Tt),g?.dispose(),h.map2.value?.dispose(),h.map2.value=null,h.uMix.value=0,b=[v,d,q],g=L(v,d,q),h.uCells.value.set(v*11,d*11);let zt=Be(g,{side:Kn,specularIntensity:.04});zt.onBeforeCompile=Mt=>{Object.assign(Mt.uniforms,h),Mt.fragmentShader=`uniform sampler2D map2; uniform float uMix; uniform vec2 uCells;
`+Mt.fragmentShader.replace("#include <map_fragment>",`
          vec4 A = texture2D( map, vMapUv );
          if ( uMix > 0. ) { vec4 B = texture2D( map2, vMapUv ); vec2 q = mat2( .7071, -.7071, .7071, .7071 ) * ( vMapUv * uCells ); float k = clamp( uMix * 1.6 - ( 1. - vMapUv.y ) * .6, 0., 1. ); A = mix( A, B, smoothstep( 0., .05, k * .8 - length( fract( q ) - .5 ) ) ); }
          diffuseColor *= A;`)},f=ta(v,o,zt,a);let ht=new ae(f.geometry,bt(K.navy,{side:en,roughness:.6}));ht.frustumCulled=!1,f.add(ht),r.add(f)},update(D){m??=D.t;let j=Ne?1:Kt((D.t-m-.15)/2.2),q=7,W=j*q,Z=j>=1?1:(Math.floor(W)+un(Kt(W%1*1.5-.25)))/q,st=Math.max(.35,d*Z),It=u.userData;h.uMix.value&&(h.uMix.value=Math.min(1,h.uMix.value+D.dt/(Ne?.01:2.1)),h.uMix.value>=1&&(g.dispose(),g=h.map2.value,f.material.map=g,h.map2.value=null,h.uMix.value=0)),R=j<1?W*Math.PI:Math.max(R,q*Math.PI)+D.dt*(Ne?0:h.uMix.value?7.5:.8),It.head.position.x=Math.cos(R)*It.range,It.beam.material.opacity=j<1||h.uMix.value?.95:.25,E=$e(E,Kt(Math.hypot(D.wx-_,D.wy-M)/Math.max(D.dt,.004)*.012,0,.2),3,D.dt),_=$e(_,D.wx,9,D.dt),M=$e(M,D.wy,9,D.dt);let Q=f.geometry.attributes.position,vt=f.geometry.attributes.uv;for(let ht=0;ht<=o;ht++){let Mt=st*ht/o;V(Mt,st-Mt,c);let he=Ne?0:Math.sin(D.t*1.1-Mt*.9)*.035*Kt(Mt/3);for(let qt=0;qt<=a;qt++){let ee=ht*(a+1)+qt,te=qt/a-.5,N=te*v,J=Math.hypot(N-_,c.y-M);Q.setXYZ(ee,N,c.y,c.z+he+D.mx*.02*Mt*te+(Ne||J>3?0:E*Kt(Mt/1.5)*Math.exp(-J*J*.55)*Math.cos(J*3.2-D.t*8))),vt.setXY(ee,te+.5,(st-Mt)/d)}}Q.needsUpdate=vt.needsUpdate=!0,f.geometry.computeVertexNormals();let Tt=Math.max(0,d-st)*A.m*100,zt=Math.max(0,A.slot*100-A.top*100+Tt);Tt!==I&&(I=Tt,n(Tt,Tt?zt:0,j>=1))}}}function cp(i,{words:t}){let e=new Qt,n=260,s=1.25,r=[K.magenta,K.blue,K.navy,K.green],o,a,l=Ae(4096,160,(h,u,f)=>{h.fillStyle=K.yellow,h.fillRect(0,0,u,f);let d=74,p=()=>t.reduce((S,y)=>S+h.measureText(y).width,0);h.font='900 92px "JP Wide"';let v=Math.min(92,Math.floor(92*(u-d*t.length)/p()));h.font=`900 ${v}px "JP Wide"`;let m=p()+d*t.length,g=(u-m)/t.length,x=d/2;h.textBaseline="middle",t.forEach((S,y)=>{h.fillStyle=K.navy,h.fillText(S,x,f/2+v*.04),x+=h.measureText(S).width,h.fillStyle=r[y%4],h.beginPath(),h.arc(x+(d+g)/2,f/2,13,0,7),h.fill(),x+=d+g}),h.fillStyle=K.navy,h.fillRect(0,0,u,5),h.fillRect(0,f-5,u,5)}),c=Ae(1024,64,(h,u,f)=>{h.fillStyle=K.magenta,h.fillRect(0,0,u,f),Ur(h,0,0,u,f,K.yellow,14)});return l.wrapS=c.wrapS=Cn,c.repeat.x=3,{group:e,size:null,layout(h){a=h+3,e.clear(),o=ta(1,n,Be(l,{side:Kn}),4);let u=new ae(o.geometry,Be(c,{side:en}));u.frustumCulled=!1,o.add(u),e.add(o);let f=o.geometry.index.array;for(let d=0;d<f.length;d+=3){let p=f[d];f[d]=f[d+1],f[d+1]=p}},update(h){let u=o.geometry.attributes.position,f=o.geometry.attributes.uv,d=Ne?0:h.t,p=Math.min(1,a/11),v=25.6*1.25*p,m=s*p/2,g=(Kt(h.p*1.25-.1)*2-1)*a*.62;for(let x=0;x<=n;x++){let S=(x/n-.5)*a,y=(S-g)/(1.5*p+.5),b=(Ne?0:(Math.tanh(y)+1)*Math.PI)+Math.sin(S*.55+d*.7)*.28,E=Math.sin(S*.5+d*.5)*.42*p,_=Math.sin(S*.8+d*.4)*.4+Math.exp(-y*y)*.5;for(let M=0;M<5;M++){let R=1-M/2,A=x*5+M;u.setXYZ(A,S,E+Math.cos(b)*R*m,_+Math.sin(b)*R*m),f.setXY(A,S/v+d*.012+h.p*.28,1-M/4)}}u.needsUpdate=f.needsUpdate=!0,o.geometry.computeVertexNormals()}}}var Tv=()=>new Di([[0,0],[2.24,0],[2.31,-.015],[2.35,-.06],[2.35,-.12],[2.31,-.165],[2.24,-.18],[2.12,-.18],[2.12,-.27],[2.2,-.3],[2.2,-.36],[0,-.36]].map(i=>new pt(...i)).reverse(),96),Av,Rv=new Le({color:"#ffffff"}),hp=()=>{let i=new ae(new Ln(2.135,.035,8,96),Rv);return i.rotation.x=Math.PI/2,i.position.y=-.225,Ce(Xt(Av||=Tv(),hi("#f6f8fa")),i)};function up(i,{services:t,onChange:e,onOpen:n}){let s=new Qt,r=t.length,o=0,a=0,l=!1,c=-1,h=10,u=6,f=1,d=0,p=0,v=x=>(x%r+r*1.5)%r-r/2,m={detail:0,go(x){a=Math.round(a+v(x-a)),l=!1},step(x){a=Math.round(a)+x},get index(){return c}},g=t.map(x=>{let S=new Qt,y=new Qt;return S.add(y),S.visible=!1,s.add(S),{h:S,turn:y,ready:null,load(){this.ready||(this.ready=Es(x.id),y.add(hp(),this.ready),this.tick=this.ready.userData.tick)}}});return Sc(i,{onMove(x){l=!0,o-=x/(h*100)*2.6,a=o},onEnd(x){l=!1,a=Math.round(o-x*.9)},onTap(x){if(!i.contains(x.target))return;let S=i.getBoundingClientRect(),y=(x.clientX-S.left)/S.width;y<.27?m.step(-1):y>.73?m.step(1):n(c)}}),i.addEventListener("pointermove",x=>{x.pointerType==="mouse"&&(p=(x.clientX-i.getBoundingClientRect().left)/i.clientWidth-.5)}),i.addEventListener("pointerleave",()=>{p=0}),{group:s,size:null,api:m,layout(x,S){h=x,u=S,f=Math.min(S/5.3,x/4.9),g[0].load()},parts:[0,1,r-1,2,r-2,...[...Array(r-5).keys()].map(x=>x+3)].map(x=>()=>(g[x].load(),g[x].h)),need:5,update(x){l||(o=Ne?a:$e(o,a,6,x.dt));let S=(Math.round(o)%r+r)%r;S!==c&&(c=S,e(c)),d=Ne?m.detail:$e(d,m.detail,6,x.dt);let y=h>8;g.forEach((b,E)=>{let _=v(E-o),M=Math.abs(_);if(b.h.visible=M<2.45,!b.h.visible)return;b.load();let R=_*.62,A=Math.max(h*.46,5.2),I=Kt(1-M),O=f*(.42+.58*un(I))*Kt((2.45-M)*2)*(1-d*Kt(M*1.6))*(1-d*(y?.04:.28));b.h.position.set(Math.sin(R)*A-d*(y?h*.24:0),-u*.27+(1-I)*.25*f+d*(y?0:u*.4),(Math.cos(R)-1)*A*.5+I*.6),b.h.scale.setScalar(Math.max(.001,O)),b.h.rotation.x=.17,b.turn.rotation.y=-.32-_*.7+I*(p*1.5+(Ne?0:Math.sin(x.t*.5)*.16)),b.tick?.(x.t,x.night)})}}}function*dp(){let i=new Qt,t=new Qt,e=.3;i.add(t);let n=Ne?1.25:0,s=(z,P)=>[(z+86.25)*1.03,(P-14.85)*1.06],r=[K.magenta,K.blue,"#f58220"],o=[hi("#ffffff"),bt(K.navy)];for(let z of tu){let P=[];for(let L=0;L<z.length;L+=2)P.push(new pt(...s(z[L],z[L+1])));t.add(Xt(new _n(new ln(P),{depth:e-.04,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:2}),o))}let a=tu[0],l=190,c=104,h=-89.45,u=-83.05,f=12.9,d=16.1,p=new Float32Array(l*c),v=a.length/2,m=(z,P)=>{let L=!1,V=81;for(let W=0,Z=v-1;W<v;Z=W++){let st=a[W*2],It=a[W*2+1],Q=a[Z*2],vt=a[Z*2+1];It>P!=vt>P&&z<(Q-st)*(P-It)/(vt-It)+st&&(L=!L);let Tt=Q-st,zt=vt-It,ht=Kt(((z-st)*Tt+(P-It)*zt)/(Tt*Tt+zt*zt||1)),Mt=z-st-Tt*ht,he=P-It-zt*ht;V=Math.min(V,Mt*Mt+he*he)}if(!L)return 0;V=Math.sqrt(V);let D=1-Math.abs(2*Ss(z*1.5+60,P*1.9+20,11,4)-.95)*1.5,j=Kt((-84.1-z)/1.7),q=1-.85*Math.exp(-((z+87.9)**2*14+(P-15.45)**2*5));return Kt((V-.035)/.24)*(.25+.75*D)*(.12+.88*j)*q};for(let z=0;z<c;z++){yield;for(let P=0;P<l;P++)p[z*l+P]=m(h+(u-h)*P/(l-1),f+(d-f)*z/(c-1))}let g=[.2,.34,.48,.6,.71,.81],x=["#e4f1c3","#c6e07f","#a3cb3e","#7fae1f","#5b8d1c","#2f6b2b"],S=.075,y=[];for(let[z,P]of g.entries()){yield;let L=Jf(p,l,c,P,(D,j)=>s(h+(u-h)*D/(l-1),f+(d-f)*j/(c-1)));if(!L.length)continue;let V=Xt(new _n(L,{depth:S,bevelEnabled:!1,curveSegments:1}),bt(x[z],{roughness:.75}));V.userData.z=e+z*S,y.push(V),t.add(V)}yield;let b=(z,P)=>e+g.filter(L=>m(z,P)>L).length*S+.01,[E,_]=s(-88.025,15.525),M=b(-88.025,15.525),R=[[-87.2,14.1],[-86.8,15.75],[-87.2,13.3],[-88.6,14.6],[-86.2,14.8],[-85.9,15.9],[-84.4,15.4],[-85.6,14.2],[-86.5,16.33]].map(([z,P],L)=>{let[V,D]=s(z,P),j=b(z,P),q=Math.hypot(V-E,D-_),W=new Bs(new fu(E,_,M),new fu((V+E)/2,(D+_)/2,Math.max(j,M)+.7+q*.5),new fu(V,D,j)),Z=Xt(new Mi(W,48,.032,10),Ye(r[L%3])),st=ye(.12,.1,Ye(r[L%3]),V,D,j+.03),It=Xt(new Xe(.07,16,12),bt("#fff"));return st.rotation.x=Math.PI/2,t.add(Z,st,It),{t:Z,dot:st,go:It,c:W,n:Z.geometry.index.count,o:L*.37}}),A=Ye(K.magenta),I=Xt(new Os(.3,.85,40),A,0,0,.48);I.rotation.x=-Math.PI/2;let O=Ce(Xt(new Xe(.36,40,28),A,0,0,1.05),Xt(new Xe(.15,24,16),bt("#fff"),0,-.1,1.33),I);return t.add(O),{group:i,size:[7.2,4.8],update(z){!Ne&&z.vis>.35&&(n=$e(n,1.25,1.1,z.dt)),y.forEach((P,L)=>{let V=ui(Kt(n*2.4-L*.16));P.position.z=P.userData.z+(1-V)*(1.2+L*.5),P.visible=V>.01}),R.forEach((P,L)=>{let V=un(Kt(n*2-1-L*.08));P.t.geometry.setDrawRange(0,Math.floor(P.n*V/60)*60),P.dot.scale.setScalar(Math.max(.001,ui(Kt(V*3-2))));let D=(z.t*.32+P.o)%1.6;P.go.visible=!Ne&&V>.98&&D<1,P.go.visible&&P.c.getPoint(D,P.go.position)}),O.position.set(E,_,M-.05+(1-ui(Kt(n*2.2-.5)))*4+(Ne?0:Math.abs(Math.sin(z.t*1.8))*.06)),t.rotation.set(-.78-z.my*.1,0,z.mx*.12+(z.p-.5)*-.3)}}}function fp(i,{colors:t}){let e=new Qt,n=new dc().parse(zf),s=0,r=0,o=new fc(String(t.length),{font:n,size:3.1,depth:.1,curveSegments:12,bevelEnabled:!1});o.center();let a=t.map(l=>{let c=Xt(o,bt(l,{roughness:.4}));return e.add(c),c});return i.addEventListener("pointerenter",()=>{r=1}),i.addEventListener("pointerleave",()=>{r=0}),{group:e,size:[5.8,4.4],update(l){s=Ne?.5:$e(s,.35+l.vis*.35+r*.6,3,l.dt),a.forEach((c,h)=>{let u=h-(a.length-1)/2;c.position.set(u*.088*s,u*-.064*s,u*.24*s)}),e.rotation.set(.16-l.my*.15,-.5+l.mx*.25,0)}}}function pp(i,{items:t,onChange:e}){let n=new Qt,s=t.length,r=22,o=12,a=0,l=0,c=0,h=-1,u=14,f=6,d=!1,p={step(x){l=Kt(Math.round(l)+x,0,s-1)}},v=new Re(1,1,r,o).attributes.position.array,m=We([-30,0,0],[30,0,0],.03,_e());n.add(m);let g=t.map(x=>{let S=new Qt,y=new Re(1,1,r,o),b=Xt(y,Be(Qo(x.img,1.975)));b.frustumCulled=!1;let E=[-1,1].map(()=>_t(.16,.34,.16,bt(K.yellow),0,.02,.02,.03));return S.add(b,...E),n.add(S),{h:S,geo:y,clips:E}});return Sc(i,{onMove(x){d=!0,a=Kt(a-x/(f*112),-.4,s-.6),l=a},onEnd(x){d=!1,l=Kt(Math.round(a-x*1.1),0,s-1)},onTap(x){if(!i.contains(x.target))return;let S=i.getBoundingClientRect(),y=Math.round((x.clientX-S.left-S.width/2)/100/(f*1.1));y&&p.step(y)}}),{group:n,size:null,api:p,layout(x,S){u=x,f=Math.min(x*.84,(S-1.5)*1.98,9.4)},update(x){let S=a;d||(a=Ne?l:$e(a,l,5,x.dt)),c=$e(c,Kt((a-S)/Math.max(x.dt,.004),-5,5),7,x.dt);let y=Kt(Math.round(a),0,s-1);y!==h&&(h=y,e(y));let b=f/1.975,E=b/2+.12,_=Ne?0:x.t;m.position.y=E,g.forEach((M,R)=>{let A=R-a,I=Math.abs(A);if(M.h.visible=I<u/f/2+1.1,!M.h.visible)return;let O=Kt(1-I)*.5,z=M.geo.attributes.position;M.h.position.set(A*f*1.1,E,0),M.clips.forEach((P,L)=>{P.position.x=(L?.4:-.4)*f});for(let P=0;P<z.count;P++){let L=v[P*3],V=v[P*3+1],D=.5-V,j=D*D;z.setXYZ(P,L*f+c*j*.22,-D*b,j*(O+Math.abs(c)*.28)+D*(Math.sin(L*7+_*1.3+R)*.07+Math.sin(L*12+_*3+R+c)*.05*Math.min(2,Math.abs(c)))+Math.abs(Math.sin((L+.1)*Math.PI*2.5))*.03)}z.needsUpdate=!0,M.geo.computeVertexNormals()})}}}function mp(i,{images:t}){let e=new Qt,n=t.length,s=[.1,.95,-.95,.55,-.4],r=[0,.05,-.06,.035,-.03],o=p=>-1.15+p*.62,a=p=>1.5-p*.55,l=zo.lerp,c=0,h=0,u=1,f=0,d=t.map(p=>{let v=Ce(_t(4.3,2.35,.1,bt("#fff"),0,0,0,.03),Bn(4.1,2.15,Be(Qo(p,1.9069767441860463)),0,0,.056),Xt(new nn(4.5,2.55,.05),Dr("#eaf7ff",.05),0,0,.16));v.children[2].castShadow=!1;for(let m of[-1,1])for(let g of[-1,1]){let x=ye(.085,.34,_e(),m*2.1,g*1.12,.08);x.rotation.x=Math.PI/2,v.add(x)}return e.add(v),v});return i.addEventListener("click",()=>{f=Math.min(f+1,2)}),{group:e,size:[6.9,5.4],update(p){h=Ne?1:$e(h,Kt(p.vis*1.6),3,p.dt),u=Math.min(1,u+p.dt/(f?.65:1.05)),u>=1&&f&&(f--,c=(c+1)%n,u=Ne?1:0),d.forEach((v,m)=>{let g=((m-c)%n+n)%n,x,S,y,b;if(g===n-1){let E=un(Kt(u/.46)),_=un(Kt((u-.54)/.46));x=u<.5?l(s[0],-6.1,E):l(-6.1,s[g],_),S=l(o(0),o(g),un(u)),b=l(r[0],r[g],u)+Math.sin(u*Math.PI)*.07,y=l(a(0)+.35*ui(Kt(u/.2)),a(g),Kt((u-.46)/.08))}else{let E=un(Kt((u-.04-g*.04)/.42));x=l(s[g+1],s[g],E),S=l(o(g+1),o(g),E),y=l(a(g+1),a(g),E),b=l(r[g+1],r[g],E)}v.position.set(x*h,S*h,y),v.rotation.z=b*h}),e.rotation.set(-p.my*.08+.06,p.mx*.14-.26,0)}}}function gp(i,{onTurn:t}){let e=new Qt,n=new Qt,s=2.75,r=3.82,o=s/r,a=24;e.add(n);let l=[["cat-1","cat-2"],["m-granformato","m-letras"],["m-viniles","m-muebleria"],["m-acrilicos","m-promo"],["m-canvas","cat-3"]],c=l.length,h=0,u=!1,f=-s/2,d={go(g){u=!0,h=Kt(g,0,c),t?.(h,c)},step(g){d.go(h+g)}},p=l.map(([g,x],S)=>{let y=new Re(1,r,a,1),b=S===0||S===c-1,E=y.attributes.uv,_=y.clone();for(let A=0;A<E.count;A++)_.attributes.uv.setX(A,1-E.getX(A));_.setAttribute("position",y.attributes.position);let M=Xt(y,Be(Qo(g+".webp",o),{side:Kn,roughness:.5})),R=Xt(_,Be(Qo(x+".webp",o),{side:en,roughness:.5}));return M.frustumCulled=R.frustumCulled=!1,n.add(M,R),{geo:y,back:_,a:0,hard:b}}),v=_t(s-.08,r-.1,.1,bt("#f4f7fa"),s/2,0,-.1,.01),m=_t(s-.08,r-.1,.1,bt("#f4f7fa"),-s/2,0,-.1,.01);return n.add(v,m),Sc(i,{onMove(){},onEnd(g){Math.abs(g)>.05&&d.step(g<0?1:-1)},onTap(g){if(!i.contains(g.target))return;let x=i.getBoundingClientRect();d.step(g.clientX>x.left+x.width/2?1:-1)}}),{group:e,size:[6.7,4.9],api:d,update(g){!u&&g.vis>.75&&d.go(1),p.forEach((x,S)=>{let y=S<h?1:0;x.a=Ne?y:$e(x.a,y,3.2+S*.15,g.dt),Math.abs(x.a-y)<8e-4&&(x.a=y);let b=x.a*Math.PI,E=Math.sin(b)*(x.hard?.35:1.15)*(y?1:-1),_=x.geo.attributes.position,M=s/a,R=0,A=zo.lerp((c-S)*.022,S*.022,x.a);for(let I=0;I<=a;I++){_.setXYZ(I,R,r/2,A),_.setXYZ(I+a+1,R,-r/2,A);let O=I/a,z=b-E*(O-.35)+.16*Math.cos(b)*(1-O)*(1-O);R+=Math.cos(z)*M,A+=Math.sin(z)*M}_.needsUpdate=!0,x.geo.computeVertexNormals(),x.back.setAttribute("normal",x.geo.attributes.normal)}),v.visible=h<c,m.visible=h>0&&p[0].a>.9,f=$e(f,h===0?-s/2:h===c?s/2:0,Ne?1e3:3,g.dt),n.position.x=f,e.rotation.set(-.42-g.my*.08,g.mx*.1+.1,.04)}}}function xp(){let i=Bi(5.4,{depth:70,halo:"#8fd3ff"}),t=Ce(i),e=0;for(let n of[-1.5,1.5])t.add(We([n,-.2,-1.2],[n,-.2,-.02],.05,_e()));return{group:t,size:[6.4,4],update(n){!e&&n.vis>.45&&(e=n.t),e&&n.vis<.05&&(e=0);let s=e?n.t-e:0;i.userData.glow(Ne?1:e?s<.9?[0,.7,.1,0,.9,.2,1][Math.floor(s*7.7)]??1:1:0),t.rotation.set(-n.my*.1,-.22+n.mx*.22,0)}}}function _p(){let i=new Qt,t=hn(1.5,2),e=me(_t(3.5,2.35,.06,bt("#fff"),0,0,0,.02),-.1,-.1,0,0,0,-.06);e.add(Bn(3.4,2.25,Be(t),0,0,.032));let n=Ae(512,512,(o,a,l)=>{o.fillStyle="#fff",o.fillRect(0,0,a,l),o.globalCompositeOperation="multiply",[["#00a0dc",.26,15],[K.magenta,1.31,13],[K.yellow,0,17],["#30343c",.785,7]].forEach(([c,h,u])=>{o.save(),o.translate(a/2,l/2),o.rotate(h),o.fillStyle=c;for(let f=-10;f<11;f++)for(let d=-10;d<11;d++)o.beginPath(),o.arc(f*44,d*44,u*(1+.35*Math.sin(f*.5+d*.3)),0,7),o.fill();o.restore()})});n.wrapS=n.wrapT=Cn;let s=new ae(new oi(.86,48),new tn({map:n,roughness:.1,clearcoat:1})),r=Ce(s,Xt(new Ln(.9,.085,16,64),_e()),We([.66,-.66,0],[.95,-.95,0],.07,_e(),16),We([.92,-.92,0],[1.75,-1.75,0],.125,Ye(K.navy),20));return s.rotation.z=.1,i.add(e,r),{group:i,size:[4.6,3.5],update(o){let a=Ne?.3:Math.sin(o.t*.6)*.75+o.mx*.3,l=Ne?.2:Math.cos(o.t*.43)*.35;r.position.set(a,l,.75),n.offset.set(a*.8,l*.8),i.rotation.set(-.3-o.my*.1,-.25+o.mx*.15,0)}}}function vp(){let i=new Qt,t=Ae(512,512,(r,o)=>{r.fillStyle="#fff",r.fillRect(0,0,o,o),r.translate(o/2,o/2),r.fillStyle=K.blue,r.beginPath(),r.moveTo(0,0),r.arc(0,0,205,-Math.PI/2,-Math.PI/2+1.35),r.fill();for(let a=0;a<60;a++)r.save(),r.rotate(a*Math.PI/30),r.fillStyle=K.navy,r.fillRect(a%5?-2:-5,-238,a%5?4:10,a%5?16:36),r.restore()}),e=Xt(new Di([[0,-.2],[1.2,-.2],[1.36,-.1],[1.4,.05],[1.36,.18],[1.24,.24],[1.2,.2],[1.2,.15],[0,.15]].map(r=>new pt(...r)),72),Ye(K.magenta));e.rotation.x=Math.PI/2;let n=Ce(_t(.07,1.05,.04,bt(K.navy),0,.42,.24,.015),me(ye(.13,.08,_e()),0,0,.25,Math.PI/2)),s=new ae(new oi(1.2,64),Be(t,{side:Kn}));return s.position.z=.155,s.receiveShadow=!0,i.add(e,s,n,_t(.34,.34,.3,_e(),0,1.5,0,.05),_t(.56,.24,.42,Ye(K.navy),0,1.74,0,.08),me(_t(.24,.3,.26,Ye(K.navy),0,0,0,.06),1.05,1.1,0,0,0,-.76)),{group:i,size:[4.6,3.8],update(r){n.rotation.z=Ne?-.9:-r.t*1.05,i.position.y=-.25,i.rotation.set(-.18-r.my*.12,-.38+r.mx*.2+(Ne?0:Math.sin(r.t*.5)*.08),.08)}}}function yp(){let i=new Qt,t=["#de087c","#e3262e","#f58220","#ffe100","#96be2a","#12703a","#17a2a2","#35a2db","#0d4c9e","#5b2d8e"],e=new Qt,n=0,s=t.map((o,a)=>{let l=Ae(150,440,(u,f,d)=>{u.fillStyle="#fff",u.fillRect(0,0,f,d);for(let p=0;p<5;p++)u.fillStyle=new Ht(o).lerp(new Ht("#ffffff"),p*.16).getStyle(),u.fillRect(8,8+p*74,f-16,66);u.fillStyle="#c3d0db",u.fillRect(14,390,80,9),u.fillRect(14,408,52,9)}),c=_t(.86,2.6,.035,bt("#fff"),0,1.05,0,.015);c.add(Bn(.84,2.56,Be(l),0,0,.0185));let h=Ce(c);return h.position.z=a*.042,e.add(h),h}),r=ye(.09,.55,_e(),0,0,.2);return r.rotation.x=Math.PI/2,e.add(r),e.position.set(0,-1.35,0),i.add(e),{group:i,size:[4.8,3.6],update(o){n=Ne?1:$e(n,Kt(o.vis*1.8-.2),3,o.dt),s.forEach((a,l)=>{a.rotation.z=-(l-(t.length-1)/2)*(.225+(Ne?0:Math.sin(o.t*.8)*.012))*n}),i.rotation.set(-.25-o.my*.1,-.2+o.mx*.2,0)}}}function Mp(i,{phone:t,email:e}){let n=new Qt,s=4.6,r=2.7,o=Ae(1380,810,(u,f,d)=>{u.fillStyle="#fff",u.fillRect(0,0,f,d),rp(u,f,d,d*.8,[K.yellow,K.magenta,K.green,K.navy],34,34,.4),bn(u,300,190,430,K.navy),u.fillStyle=K.navy,u.font='900 72px "JP Wide"',u.fillText(t,88,452),u.font='700 47px "JP Display"',u.fillText(e,90,530)}),a=Ae(1380,810,(u,f,d)=>{u.fillStyle=K.navy,u.fillRect(0,0,f,d),Ur(u,0,d*.4,f,d*.6,K.blue,40),bn(u,f/2,d/2-20,760)}),l=u=>Ce(_t(s,r,.07,bt("#fff"),0,0,0,.01),Bn(s-.02,r-.02,Be(u),0,0,.037)),c=[a,a,o].map(u=>{let f=l(u);return n.add(f),f}),h=0;return{group:n,size:[6.2,5],update(u){h=Ne?1:$e(h,Kt(u.vis*1.5),2.5,u.dt),[[-.55,1,-.7,.2],[.5,.35,-.25,-.07],[0,-.55,.5,.09]].forEach(([f,d,p,v],m)=>{c[m].position.set(f*h,d*h,p),c[m].rotation.z=v*h}),n.rotation.set(-.2-u.my*.16,-.28+u.mx*.28,0)}}}function Sp(i,{id:t}){let e=Es(t),n=Ce(hp(),e),s=Ce(n);n.position.y=-1.5;let r=-.4,o=-.4;return Sc(i,{onMove(a){o+=a*.009},onEnd(a){o+=a*.6}}),{group:s,size:[5,4.5],update(a){r=$e(r,o,9,a.dt),n.rotation.y=r+(Ne?0:Math.sin(a.t*.5)*.14),s.rotation.x=.17,e.userData.tick?.(a.t,a.night)}}}var ea=F,vn=(i,t,e)=>Kt((i-t)/(e-t)),pu=i=>1+(1.6+1)*Math.pow(i-1,3)+1.6*Math.pow(i-1,2),bp=3,Ep=8,Pv=[2.2,2.2,1.2];function*wp(i,{still:t,onStep:e}){let n=new Qt,s=4.5,r=2.85,o=3.6,a=o/856,l=N=>(N%3+3)%3,c=0,h=0,u=0,f=bp,d=t?.9:0,p=(N,J)=>{h+=N,u=0,f=J,e(l(h))},v={go(N){p(N-l(h),Ep)},step(N){p(N,Ep)}},m=new Qt,g=Ce(m),x=new Qt,S=Ce(x);n.add(g,S);let y=Ae(1125,712,(N,J,tt)=>{N.fillStyle="#fff",N.fillRect(0,0,J,tt),N.strokeStyle="#cfe3f2",N.lineWidth=2;for(let at=0;at<=J;at+=37.5)N.globalAlpha=Math.round(at/37.5)%5?.5:1,N.beginPath(),N.moveTo(at,0),N.lineTo(at,tt),N.moveTo(0,at),N.lineTo(J,at),N.stroke()});m.add(_t(s,r,.08,bt("#fff"),0,0,0,.02),me(Xt(new Re(s-.04,r-.04),Be(y)),0,0,.042));let b=du(),E=[],_=new Le({color:K.navy}),M={white:K.navy,magenta:K.magenta,yellow:K.yellow,green:K.green,cyan:K.blue},R=0;for(let{shape:N}of b)for(let J of[N,...N.holes]){let tt=new vi(J.getPoints().map(Ot=>new ea(Ot.x*a,Ot.y*a,.07)),!0,"catmullrom",.1),at=tt.getLength(),ut=new ae(new Mi(tt,Math.min(200,Math.round(at*40)),.013,5,!0),_);E.push({m:ut,c:tt,a:R,l:at,n:ut.geometry.index.count}),R+=at,m.add(ut)}yield;let A=b.map(({color:N,shape:J})=>{let tt=new Mo(J,6);tt.computeBoundingBox();let at=tt.boundingBox.getCenter(new ea);tt.translate(-at.x,-at.y,0);let ut=new ae(tt,new He({color:M[N],roughness:.7}));return ut.position.set(at.x*a,at.y*a,.058),ut.scale.setScalar(.001),ut.receiveShadow=!0,m.add(ut),{m:ut,x:at.x}}).sort((N,J)=>N.x-J.x),I=[K.navy,K.magenta,K.yellow,K.green,K.blue].map((N,J)=>{let tt=ye(.17,.06,Ye(N),s/2+.38,.9-J*.45,.05);return tt.rotation.x=Math.PI/2,m.add(tt),tt}),O=Ce(ye(.085,1.35,Ye(K.navy),0,1,0),ye(.087,.16,Ye(K.yellow),0,.52,0),ye(.085,.3,Oi(),0,.3,0,.03),ye(.03,.16,_e(),0,.08,0,.004),ye(.06,.1,_e(),0,1.72,0));O.rotation.set(.7,0,-.55);let z=Ce(O);m.add(z),yield;let P=Fr(6.3,1.2),L=P.userData;n.add(P);let V=Ae(1800,1140,(N,J,tt)=>{N.fillStyle=K.blue,N.fillRect(0,0,J,tt),Ur(N,0,tt*.3,J,tt*.7,"#1c7fba",30),bn(N,J/2,tt/2,J*o/s)});yield;let D=44,j=ta(s,D,Be(V),8),q=j.geometry.attributes.position,W=j.geometry.attributes.uv;x.add(j);let Z=_t(s,r,.08,bt("#fff"),0,0,-.045,.015);x.add(Z),yield;let st=$o(7),It=N=>Ae(1024,704,(J,tt,at)=>{J.fillStyle=N?"#333":"#c9d3dc",J.fillRect(0,0,tt,at);let ut=102.4,Ot=44;for(let et=0;et<16;et++)for(let Lt=-1;Lt<11;Lt++){let Et=st();J.fillStyle=N?`hsl(0 0% ${62+Et*28}%)`:`hsl(${205+Et*14} ${18+Et*16}% ${84+Et*9}%)`,J.beginPath(),J.roundRect(Lt*ut+(et%2?ut/2:0)+3,et*Ot+3,ut-6,Ot-6,5),J.fill()}}),Q=It(!0);Q.colorSpace=bi;let vt=Ce(_t(6.7,4.6,.3,hi("#e4ebf1"),0,0,-.42,.04),Xt(new Re(6.6,4.5),new He({map:It(!1),bumpMap:Q,bumpScale:3,roughness:.85}),0,0,-.265));n.add(vt),yield;let Tt=Bi(o,{depth:62,halo:"#fff0b8"}),zt=[...Tt.userData.inner.children].map(N=>(N.geometry.computeBoundingBox(),{m:N,x:N.geometry.boundingBox.getCenter(new ea).x})).sort((N,J)=>N.x-J.x);Tt.position.z=.012,x.add(Tt);let ht=[];for(let N of[-1,1])for(let J of[1,-1]){let tt=Ce(ye(.075,.07,_e(),0,0,0,.075,24),ye(.045,.03,bt("#5b6875"),0,.035,0,.045,6));tt.rotation.x=Math.PI/2,tt.userData={x:N*(s/2-.18),y:J*(r/2-.18)},ht.push(tt),x.add(tt)}let Mt=Ae(128,256,(N,J,tt)=>{let at=N.createLinearGradient(0,0,0,tt);at.addColorStop(0,"rgba(255,240,190,.85)"),at.addColorStop(1,"rgba(255,240,190,0)"),N.fillStyle=at,N.beginPath(),N.moveTo(J*.4,0),N.lineTo(J*.6,0),N.lineTo(J,tt),N.lineTo(0,tt),N.fill()}),he=[-1.35,0,1.35].map(N=>{let J=new vi([[0,0,-.25],[0,.12,.1],[0,.2,.5],[0,.1,.78],[0,-.02,.82]].map(et=>new ea(...et))),tt=Xt(new Di([[.045,.16],[.07,.12],[.1,.07],[.25,-.06],[.24,-.07],[.08,.05]].map(et=>new pt(...et)),32),Ye(K.yellow),0,-.12,.82);tt.material.side=Oe;let at=new ae(new Xe(.07,16,12),new Le({color:"#8d99a5"}));at.position.set(0,-.14,.82);let ut=new ae(new Re(1.7,2.5),new Le({map:Mt,transparent:!0,opacity:0,depthWrite:!1}));ut.position.set(0,-1.4,.5),ut.rotation.x=-.24;let Ot=Ce(Xt(new Mi(J,24,.026,8),_e()),ye(.1,.04,_e(),0,0,-.25).rotateX(Math.PI/2),tt,at,ut);return Ot.position.set(N,r/2+.3,0),Ot.userData={bulb:at,beam:ut},vt.add(Ot),Ot}),qt=new ea(s/2-.2,-r/2+.25,.1),ee=new Ht("#8d99a5"),te=new Ht("#fff6d6");return{group:n,size:[7.2,5.3],api:v,update(N){!t&&N.vis>.25&&(u+=N.dt)>=f&&p(1,bp);let J=h-c,tt=N.dt/Pv[Math.floor(l(c+Math.sign(J)*1e-6))]*Math.max(1,Math.abs(J))*(J<0?1.8:1);t||Math.abs(J)<=tt?c=h=l(h):c+=Math.sign(J)*tt;let at=l(c),ut=Kt(at),Ot=Kt(at-1),et=Kt(at-2),Lt=un(et),Et=un(vn(et,.06,.9));d=t?.9:et>0&&et<.5?0:Math.min(.9,d+N.dt*.41);let Nt=d,k=un(vn(Nt,0,.55)),ue=un(vn(ut,0,.3))*(1-Lt),ne=et>0?1-un(vn(et,.6,1)):ue,oe=null;for(let ft of E){let mt=Kt((k*R-ft.a)/ft.l);ft.m.visible=mt>0,ft.m.geometry.setDrawRange(0,Math.floor(ft.n*mt/30)*30),mt>0&&mt<1&&(oe=ft.c.getPointAt(mt))}A.forEach((ft,mt)=>{let St=pu(vn(Nt,.52+mt*.018,.62+mt*.018));ft.m.visible=St>0,ft.m.scale.setScalar(Math.max(1e-5,St*a))}),I.forEach((ft,mt)=>{let St=pu(vn(Nt,.5+mt*.05,.6+mt*.05));ft.visible=St>0,ft.scale.setScalar(Math.max(.001,St))}),z.position.lerp(oe||qt,t?1:1-Math.exp(-N.dt*(oe?40:5))),z.position.z=.08+(oe?0:.12)+ne*3,z.visible=ne<.9,m.visible=ut<.34||et>0,g.position.set(0,et>0?0:ue*3.1,et>0?0:-ue),g.rotation.set(-.4*(1-ue),-.38*(1-ue),.05*(1-ue)),m.rotation.y=et>0?(Et-1)*Math.PI:0;let At=Math.sin(Et*Math.PI)*.13,le=Math.cos(Et*Math.PI)*.13;et>0?m.position.set(At*(Et-1),0,le*(Et-1)):m.position.set(0,0,0),et>0?S.rotation.copy(g.rotation):S.rotation.set(0,0,0);let Gt=vn(Et,.5,1);x.rotation.y=Et*Math.PI,x.position.set(At*Et,0,le*Et),x.scale.set(1-Gt*.03,1-Gt*.03,1-Gt*.97);let Yt=ui(vn(ut,.04,.3)),C=un(vn(Ot,0,.26)),T=vn(ut,.32,1),X=9,dt=T*X,rt=T>=1?1:(Math.floor(dt)+un(Kt(dt%1*1.5-.25)))/X,wt=1.62,Ft=Math.max(.02,(r+.12)*rt);P.visible=Yt>.001&&C<1,P.position.set(0,1.78+(1-Yt)*4.6+C*5,.1),L.head.position.x=Math.cos(T<1?dt*Math.PI:X*Math.PI+N.t*.7)*L.range,L.beam.material.opacity=T>0&&T<1?.95:.2;let nt=un(vn(Ot,.08,.34));j.visible=rt>.02;for(let ft=0;ft<=D;ft++){let mt=Ft*ft/D,St=Ft-mt,$t=Math.min(mt,.5)/.5,ge=t?0:Math.sin(N.t*1.3-mt)*.03*mt,Rt=Math.max(0,.45-St)**2*.55,jt=wt-mt,de=.32+Math.sin($t*1.57)*.3+ge+Rt,kt=r/2-r*ft/D,Te=Math.min(1,St/r);for(let ke=0;ke<9;ke++){let Wn=ft*9+ke;q.setXYZ(Wn,(ke/8-.5)*s,jt+(kt-jt)*nt,de+(.004-de)*nt),W.setXY(Wn,ke/8,Te+(1-ft/D-Te)*nt)}}q.needsUpdate=W.needsUpdate=!0,j.geometry.computeVertexNormals(),Z.visible=nt>.6,Z.scale.z=Math.max(.01,vn(nt,.6,1));let ct=ui(vn(Ot,.02,.32)),Dt=un(vn(et,0,.5));vt.visible=Ot>.001&&Dt<1,vt.position.set(0,Dt*.3-(1-ct)*5.6,-Dt*4),vt.scale.setScalar(Math.max(.001,1-Dt)),ht.forEach((ft,mt)=>{let St=vn(Ot,.34+mt*.035,.46+mt*.035);ft.visible=St>0,ft.position.set(ft.userData.x,ft.userData.y,.03+(1-ui(St))*1.8),ft.rotation.y=ui(St)*14}),Tt.visible=Ot>.44,zt.forEach((ft,mt)=>{let St=vn(Ot,.45+mt*.022,.6+mt*.022),$t=pu(St);ft.m.visible=St>0,ft.m.position.z=(1-$t)*900,ft.m.position.y=(1-ui(St))*160,ft.m.rotation.x=(1-ui(St))*-.7});let B=vn(Ot,.84,1),lt=B<=0?0:B>=1?1:[.9,.1,.7,.15,1,.5,1][Math.floor(B*6.9)]*(1-vn(et,0,.15));Tt.userData.glow(lt*(.55+N.night*.4)),he.forEach(ft=>{ft.userData.beam.material.opacity=lt*(.3+N.night*.3),ft.userData.bulb.material.color.copy(ee).lerp(te,lt)});let it=un(Kt(Ot*1.4))*(1-Lt);n.rotation.set(-N.my*.06,-.2*ue+it*-.02+N.mx*.1,0),n.position.y=.05}}}function Tp(i,{onSize:t,still:e}){let n=new Qt,s=1.25,r=36,o=20,a=new we,l=new Hn,c=new F,h=new F,u=new F(0,0,1),f=9,d=6,p=1,v=.3,m=3,g=1.8,x=3,S=1.8,y=0,b=0,E=!1,_=!1,M=0,R=!1,A=new Hs().load(Ko+"story-printer.webp",()=>{R=!0,b=0});A.colorSpace=rn,A.anisotropy=8;let I=new Re(1,1,r,o),O=I.attributes.position.array.slice(),z=Xt(I,Be(A));z.frustumCulled=!1,n.add(z);let P=(N,J,tt)=>{let at=new fs(N,J,tt);return at.castShadow=at.receiveShadow=!0,at.frustumCulled=!1,n.add(at),at},L=P(new Ln(.055,.02,10,22),_e(),70),V=P(new Qe(.014,.014,1,8),bt("#1a2532",{roughness:.7}),70),D=P(new Xe(.05,16,12),Ye(K.yellow),70),j=[0,1,2,3].map(()=>{let N=Xt(new Qe(.075,.075,1,24),Oi());return n.add(N),N}),q=Ae(256,256,(N,J)=>{N.fillStyle=K.yellow,N.fillRect(0,0,J,J),N.strokeStyle=N.fillStyle=K.navy,N.lineWidth=22,N.lineCap=N.lineJoin="round",N.beginPath(),N.moveTo(82,174),N.lineTo(174,82),N.moveTo(116,78),N.lineTo(178,78),N.lineTo(178,140),N.moveTo(78,116),N.lineTo(78,178),N.lineTo(140,178),N.stroke()}),W=new ln;W.moveTo(.15,.15),W.lineTo(-.62,.15),W.absarc(-.62,0,.15,Math.PI/2,Math.PI*1.5,!1),W.lineTo(-.3,-.15),W.quadraticCurveTo(-.15,-.15,-.15,-.3),W.lineTo(-.15,-.62),W.absarc(0,-.62,.15,Math.PI,Math.PI*2,!1),W.closePath();let Z=new _n(W,{depth:.05,bevelSize:.012,bevelThickness:.012,bevelSegments:2,curveSegments:14}),st=[[1,1],[1,-1],[-1,1],[-1,-1]].map(([N,J])=>{let tt=Xt(Z,Ye(K.navy),0,0,.075),at=Ce(tt);tt.rotation.z=Math.atan2(J,N)-Math.PI/4;for(let Lt of[[-.6,0],[0,-.6]]){let Et=me(ye(.055,.05,_e(),0,0,0,.055,6),Lt[0],Lt[1],.065,Math.PI/2);tt.add(Et)}let ut=Xt(new Ln(.2,.04,12,40),_e()),Ot=new ae(new oi(.185,40),new tn({map:q,roughness:.35,clearcoat:1}));Ot.rotation.z=N*J>0?0:Math.PI/2,Ot.position.z=.045;let et=Ce(me(ye(.2,.12,_e(),0,0,0,.2,40),0,0,-.02,Math.PI/2),ut,Ot);return et.position.z=.22,at.add(et),n.add(at),{o:at,knob:et,x:N,y:J}}),It=N=>{let J=Ae(1e3,100,(tt,at,ut)=>{tt.fillStyle="#ffd400",tt.fillRect(0,0,at,ut),tt.fillStyle="#10233c";for(let Ot=0;Ot<100;Ot++)tt.fillRect(Ot*10,0,Ot%10?1.6:3,Ot%10===0?62:Ot%5===0?40:24);tt.font='700 40px "JP Display"';for(let Ot=1;Ot<10;Ot++)tt.fillText(Ot*10,Ot*100+8,90);tt.fillStyle=K.magenta,tt.fillRect(0,0,6,ut),tt.fillRect(6,58,44,36),tt.fillStyle="#fff",tt.fillText("m",12,90)});return J.wrapS=Cn,J},Q=[0,1].map(()=>{let N=It(),J=Xt(new Re(1,.24),new tn({map:N,roughness:.35,clearcoat:.6,side:Oe,shadowSide:Oe})),tt=_t(.035,.3,.1,_e(),0,0,0,.008);return n.add(J,tt),{t:N,o:J,hook:tt}}),vt=Ae(256,256,(N,J)=>{N.fillStyle=K.navy,N.beginPath(),N.arc(J/2,J/2,J/2,0,7),N.fill(),bn(N,J/2,J/2,J*.72)}),Tt=Ce(_t(.74,.74,.34,hi(K.yellow),0,0,0,.12),_t(.8,.16,.37,bt("#1a2532",{roughness:.85}),0,-.3,0,.06),_t(.16,.8,.37,bt("#1a2532",{roughness:.85}),-.3,0,0,.06),me(new ae(new oi(.24,48),new tn({map:vt,transparent:!0,roughness:.4,clearcoat:1})),.05,.06,.175),_t(.16,.1,.2,Ye(K.magenta),.24,.4,0,.03));n.add(Tt);let zt=()=>[Math.max(.9,(f-2.5*p)/s),Math.max(.7,(d-2.1*p)/s)],ht=(N,J)=>{let[tt,at]=zt();x=Kt(N,.8,tt),S=Kt(J,.6,at)},Mt=N=>{let J=i.getBoundingClientRect();return[Math.abs(N.clientX-J.left-J.width/2-.22*p*100)/100,Math.abs(N.clientY-J.top-J.height/2-.22*p*100)/100]},he=([N,J])=>Math.hypot(N-m*s/2-v,J-g*s/2-v)<.55;i.addEventListener("pointerdown",N=>{he(Mt(N))&&(_=E=!0,i.setPointerCapture(N.pointerId),i.classList.add("is-grabbing"),N.preventDefault())}),i.addEventListener("touchstart",N=>{_&&N.preventDefault()},{passive:!1}),i.addEventListener("pointermove",N=>{let J=Mt(N);M=he(J)?1:0,_?ht((J[0]-v)*2/s,(J[1]-v)*2/s):i.classList.toggle("is-handle",!!M)});let qt=()=>{_=!1,i.classList.remove("is-grabbing")};i.addEventListener("pointerup",qt),i.addEventListener("pointercancel",qt),i.addEventListener("pointerleave",()=>{M=0});let ee={nudge(N,J){E=!0,ht(x+N,S+J)}},te=0;return{group:n,size:null,api:ee,layout(N,J){f=N,d=J,p=Kt(N/8,.5,1),v=.34*p,E&&ht(x,S)},update(N){if(!E){let[T,X]=zt(),dt=e?1:un(Kt(N.vis*1.4-.2));x=T*(.45+.55*dt),S=Math.min(X*(.55+.45*dt),x*.62)}let J=m,tt=g;m=e?x:$e(m,x,10,N.dt),g=e?S:$e(g,S,10,N.dt),y=$e(y,Kt((Math.abs(m-J)+Math.abs(g-tt))*12),3,N.dt),te=$e(te,_?1:M*.6,10,N.dt);let at=m*s,ut=g*s,Ot=I.attributes.position,et=at/2+v,Lt=ut/2+v;n.position.set(.22*p,-.22*p,0);for(let T=0;T<Ot.count;T++){let X=O[T*3],dt=O[T*3+1],rt=(1-4*X*X)*(1-4*dt*dt);Ot.setXYZ(T,X*at,dt*ut,.06+rt*(.08+(e?0:Math.sin(X*9+N.t*2.2)*.025+Math.sin(dt*8-N.t*3+X*6)*(.015+y*.2))))}Ot.needsUpdate=!0,I.computeVertexNormals(),R&&Math.abs(at/ut-b)>.002&&(b=at/ut,uu(A,b)),[[0,Lt,et*2,1],[0,-Lt,et*2,1],[-et,0,Lt*2,0],[et,0,Lt*2,0]].forEach(([T,X,dt,rt],wt)=>{j[wt].position.set(T,X,0),j[wt].scale.set(p,dt,p),j[wt].rotation.z=rt?Math.PI/2:0});let Et=0,Nt=Math.max(2,Math.round(at/(.8*p))),k=Math.max(1,Math.round(ut/(.8*p))),ue=.12*p,ne=(T,X,dt,rt)=>{if(Et>=70)return;let wt=v+ue;L.setMatrixAt(Et,a.compose(h.set(T,X,.085),l.identity(),c.setScalar(p)));let Ft=Math.sin(N.t*18+Et)*y*.03;V.setMatrixAt(Et,a.compose(h.set(T+dt*wt/2,X+rt*wt/2+Ft,.09),l.setFromAxisAngle(u,dt?Math.PI/2:0),c.set(p,wt,p))),D.setMatrixAt(Et,a.compose(h.set(T+dt*wt,X+rt*wt,.09+.05*p),l.identity(),c.setScalar(p))),Et++};for(let T of[-1,1]){for(let X=0;X<=Nt;X++){let dt=(X/Nt-.5)*(at-ue*2-.5*p);ne(dt,T*(ut/2-ue),0,T)}for(let X=0;X<=k;X++)ne(T*(at/2-ue),(X/k-.5)*(ut-ue*2-.5*p),T,0)}for(let T of[L,V,D])T.count=Et,T.instanceMatrix.needsUpdate=!0;st.forEach(T=>{T.o.position.set(T.x*et,T.y*Lt,0),T.o.scale.setScalar(p),T.knob.scale.setScalar(1+te*.22),T.knob.position.z=.22+te*.05});let oe=Lt+.42*p,At=-et-.42*p;Tt.position.set(At-.05*p,oe+.05*p,.06),Tt.scale.setScalar(p*.95),Tt.rotation.z=y*.12;let le=Q[0],Gt=Q[1],Yt=at/2-At,C=oe+ut/2;le.o.position.set(At+Yt/2,oe,.02),le.o.scale.set(Yt,p,1),le.t.repeat.x=Yt/s,le.t.offset.x=-(Yt-at)/s,le.hook.position.set(at/2,oe-.02,.03),le.hook.scale.setScalar(p),le.hook.rotation.z=0,Gt.o.position.set(At,oe-C/2,.01),Gt.o.scale.set(C,p,1),Gt.o.rotation.z=-Math.PI/2,Gt.t.repeat.x=C/s,Gt.t.offset.x=-(C-ut)/s,Gt.hook.position.set(At,-ut/2,.03),Gt.hook.scale.setScalar(p),Gt.hook.rotation.z=Math.PI/2,t(m,g,.22*p,oe-.22*p+.2*p,At+.22*p-.2*p,-.22*p)}}}function Ap(i,{still:t}){let s=["#00a3e0","#e6007e","#ffd800","#7ab800","#ff6a13","#5b2d8e"].map(d=>new F(...new Ht(d).convertLinearToSRGB().toArray())),r=[...Array(12)].map(()=>new Ue),o=5,a=4.6,l=innerWidth<720,c={b:{value:r},col:{value:s},t:{value:0},night:{value:0},px:{value:.01}},h=new ae(new Re(o+1.6,a+1.6),new cn({transparent:!0,depthWrite:!1,uniforms:c,vertexShader:"varying vec2 p; void main(){ p = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1. ); }",fragmentShader:`varying vec2 p; uniform vec4 b[12]; uniform vec3 col[6]; uniform float t, night, px;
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
        if ( o.a < .004 ) discard; gl_FragColor = o; }`}));h.frustumCulled=!1;let u=Ce(h),f=s.map((d,p)=>{let v=p/6*6.28;return{x:Math.cos(v)*1.3,y:Math.sin(v)*1.1,z:0,vx:0,vy:0,vz:0,r:[.66,.58,.62,.44,.5,.4][p]}});return{group:u,size:[o,a],update(d){let p=u.parent.scale.x||1,v=d.wx/p,m=d.wy/p,g=Math.abs(v)<2.8&&Math.abs(m)<2.6,x=t?0:2,S=d.dt/2,y=d.t;c.t.value=t?1:y,c.night.value=d.night,c.px.value=.01/p*(l?1:.8);for(let b=0;b<x;b++)for(let E=0;E<6;E++){let _=f[E],M=-_.x*1.1+Math.cos(y*.5+E*1.9)*.85-_.y*.28,R=-_.y*1.25+Math.sin(y*.43+E*2.3)*.85+_.x*.28,A=-_.z*2.5;for(let I=0;I<6;I++)if(I!==E){let O=f[I],z=_.x-O.x,P=_.y-O.y,L=_.z-O.z+(E-I)*.001,V=Math.hypot(z,P,L)||.01,D=_.r+O.r+.1-V;D>0&&(M+=z/V*D*34,R+=P/V*D*34,A+=L/V*D*12)}if(g){let I=_.x-v,O=_.y-m,z=Math.hypot(I,O)||.01,P=1.15-z;P>0&&(M+=I/z*P*16,R+=O/z*P*16)}_.vx=(_.vx+M*S)*(1-1.6*S),_.vy=(_.vy+R*S)*(1-1.6*S),_.vz=(_.vz+A*S)*(1-2.5*S),_.x=Kt(_.x+_.vx*S,-2.1,2.1),_.y=Kt(_.y+_.vy*S,-1.9,1.9),_.z=Kt(_.z+_.vz*S,-.5,.5)}f.forEach((b,E)=>{let _=y*(.7+E*.07)+E*2,M=.8+.62*Math.sin(y*.6+E*1.7);r[E*2].set(b.x,b.y,b.z,b.r),r[E*2+1].set(b.x+Math.cos(_)*b.r*M*1.15,b.y+Math.sin(_)*b.r*M*1.15,b.z+Math.sin(_*.7)*.15,b.r*.46)})}}}var Iv=ti,mu=new ks(-1,1,1,-1,0,1),Rp=new ze;Rp.setAttribute("position",new re([-1,-1,0,3,-1,0,-1,3,0],3));var bc=(i,t,e={})=>new On(i,t,{type:Iv,depthBuffer:!1,...e});function Ec(i,t,e={}){let n={};for(let o in t)n[o]={value:t[o]};let s=new ae(Rp,new cn({uniforms:n,fragmentShader:`varying vec2 q;
`+i,vertexShader:"varying vec2 q; void main(){ q = position.xy * .5 + .5; gl_Position = vec4( position.xy, 0., 1. ); }",depthTest:!1,depthWrite:!1,toneMapped:!1,...e}));s.frustumCulled=!1;let r=new ri;return r.add(s),{s:r,u:n,m:s}}var ws={mTex:{value:null},mMat:{value:new we},mY:{value:0},mOn:{value:0},mWet:{value:0}},Cp=[];function Or(i,{base:t=.04,gain:e=.6,puddle:n=0,blur:s=2,bend:r=.05}={}){return i.onBeforeCompile=o=>{Object.assign(o.uniforms,ws),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 mMat; uniform float mY; varying vec4 vMir; varying vec3 vWp;`).replace("#include <project_vertex>",`#include <project_vertex>
vWp = ( modelMatrix * vec4( transformed, 1. ) ).xyz; vMir = mMat * vec4( vWp.x, 2. * mY - vWp.y, vWp.z, 1. );`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
      uniform sampler2D mTex; uniform float mOn, mWet; varying vec4 vMir; varying vec3 vWp;
      float mh( vec2 v ){ return fract( sin( dot( v, vec2( 127.1, 311.7 ) ) ) * 43758.5453 ); }
      float mn( vec2 v ){ vec2 i = floor( v ), f = fract( v ); f = f * f * ( 3. - 2. * f ); return mix( mix( mh( i ), mh( i + vec2( 1, 0 ) ), f.x ), mix( mh( i + vec2( 0, 1 ) ), mh( i + 1. ), f.x ), f.y ); }`).replace("#include <opaque_fragment>",`if ( mOn > 0. && vMir.w > 0. ) {
        float nv = saturate( dot( nonPerturbedNormal, normalize( vViewPosition ) ) ), fr = ${t.toFixed(3)} + ${e.toFixed(3)} * pow( 1. - nv, 3. );
        float pool = ${n?`smoothstep( .5, .66, mn( vWp.xz * 1.3 ) * .65 + mn( vWp.xz * 4.1 ) * .35 ) * ${n.toFixed(3)} * mWet`:"0."};
        vec2 st = vMir.xy / vMir.w + ( normal - nonPerturbedNormal ).xy * ${r.toFixed(3)} * ( 1. - pool * .85 ); float lod = ${s.toFixed(2)} * ( 1. - pool * .8 ); vec2 e = exp2( lod ) / vec2( textureSize( mTex, 0 ) );
        vec3 rf = textureLod( mTex, st, lod ).rgb * .36 + ( textureLod( mTex, st + e, lod ).rgb + textureLod( mTex, st - e, lod ).rgb + textureLod( mTex, st + vec2( e.x, -e.y ), lod ).rgb + textureLod( mTex, st + vec2( -e.x, e.y ), lod ).rgb ) * .16;
        outgoingLight = mix( outgoingLight * ( 1. - pool * .4 ), min( rf, vec3( 4. ) ), saturate( mix( fr, .22 + fr * 1.1, pool ) ) * mOn );
      }
      #include <opaque_fragment>`)},i.customProgramCacheKey=()=>["mir",t,e,n,s,r].join(),i}var Br=i=>(Cp.push(i),i),Lv=`uniform sampler2D t; uniform vec2 px; uniform float cut;
  vec3 s( vec2 o ){ return clamp( textureLod( t, q + o * px, 0. ).rgb, 0., 12. ); }
  void main(){ vec3 c = s( vec2( 0 ) ) * .125 + ( s( vec2( -1, -1 ) ) + s( vec2( 1, -1 ) ) + s( vec2( -1, 1 ) ) + s( vec2( 1, 1 ) ) ) * .125 + ( s( vec2( -2, 0 ) ) + s( vec2( 2, 0 ) ) + s( vec2( 0, -2 ) ) + s( vec2( 0, 2 ) ) ) * .0625 + ( s( vec2( -2, -2 ) ) + s( vec2( 2, -2 ) ) + s( vec2( -2, 2 ) ) + s( vec2( 2, 2 ) ) ) * .03125;
    if ( cut > 0. ) { float b = max( c.r, max( c.g, c.b ) ), k = clamp( b - cut + .25, 0., .5 ); c *= max( k * k, b - cut ) / max( b, 1e-4 ); }
    gl_FragColor = vec4( c, 1. ); }`,Nv=`uniform sampler2D t; uniform vec2 px; uniform float k;
  vec3 s( float x, float y ){ return textureLod( t, q + vec2( x, y ) * px, 0. ).rgb; }
  void main(){ gl_FragColor = vec4( ( s( 0., 0. ) * 4. + ( s( -1., 0. ) + s( 1., 0. ) + s( 0., -1. ) + s( 0., 1. ) ) * 2. + s( -1., -1. ) + s( 1., -1. ) + s( -1., 1. ) + s( 1., 1. ) ) / 16. * k, 1. ); }`,Dv=`uniform sampler2D dep, sh; uniform mat4 inv, sm; uniform vec3 eye, col; uniform float reach, y0, fall;
  void main(){ vec4 w = inv * vec4( vec3( q, textureLod( dep, q, 0. ).r ) * 2. - 1., 1. ); vec3 d = w.xyz / w.w - eye; float L = length( d ); d /= L; L = min( L, reach );
    float j = fract( 52.9829189 * fract( dot( floor( mod( gl_FragCoord.xy, 4. ) ), vec2( .7548777, .5698403 ) ) ) ), dt = L / float( N ), a = 0.;
    for ( int i = 0; i < N; i ++ ) { vec3 p = eye + d * ( float( i ) + j ) * dt; vec3 s = ( sm * vec4( p, 1. ) ).xyz; vec2 e = min( s.xy, 1. - s.xy ); float m = smoothstep( 0., .16, min( e.x, e.y ) ); if ( m > 0. ) a += m * step( s.z - .001, textureLod( sh, s.xy, 0. ).r ) * exp( - max( p.y - y0, 0. ) * fall ); }
    gl_FragColor = vec4( col * a * dt / reach, 1. ); }`,Uv=`uniform sampler2D t, bl, vo; uniform vec2 vpx; uniform float bloom, n, rays, time, asp;
  void main(){ vec3 c = textureLod( t, q, 0. ).rgb;
    if ( rays > 0. ) { vec3 v = vec3( 0. ); for ( int i = 0; i < 4; i ++ ) for ( int k = 0; k < 4; k ++ ) v += textureLod( vo, q + ( vec2( i, k ) - 1.5 ) * vpx, 0. ).rgb; c += v / 16.; }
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
    c += ( fract( 52.9829189 * fract( dot( gl_FragCoord.xy + fract( time ) * 61., vec2( .06711056, .00583715 ) ) ) ) - .5 ) / 160.;    // grano fino: evita las bandas del cielo
    gl_FragColor = vec4( clamp( c, 0., 1. ), 1. ); }`;function Pp(i){let t=i?4:5,e=bc(4,4,{depthBuffer:!0,samples:4,depthTexture:new _i(4,4,Qn)}),n=bc(4,4,{depthBuffer:!0,generateMipmaps:!0,minFilter:jn}),s=bc(4,4),r=[...Array(t)].map(()=>bc(4,4)),o=Ec(Lv,{t:null,px:new pt,cut:0}),a=Ec(Nv,{t:null,px:new pt,k:1},{blending:Cr,blendSrc:_s,blendDst:_s,blendEquation:Qi,transparent:!0}),l=Ec(Dv,{dep:e.depthTexture,sh:null,inv:new we,sm:null,eye:new F,col:new Ht,reach:1,y0:0,fall:1},{defines:{N:18}}),c=Ec(Uv,{t:e.texture,bl:r[0].texture,vo:s.texture,vpx:new pt,bloom:1,n:0,rays:0,time:0,asp:1.8}),h=new dn,u=new F,f=new F,d=new Yn,p=new Ue,v=new Ue,m=[],g=(L,V,D)=>{L.setRenderTarget(D),L.render(V.s,mu)},x=L=>{L.state.buffers.depth.setMask(!0),L.state.buffers.color.setMask(!0),L.clear()},S=0,y=0,b=i?1:0,E=0,_=0,M=0,R=null,A=0,I=!1;function O(L){if(!I){if(A&&L>A*.9){b--,S=0,I=!0;return}L>23&&b<3?(A=L,b++,S=0):A=0}}function z(L,V){let D=[24e5,15e5,11e5,8e5][b],j=Math.min(1,Math.sqrt(D/(L*V)));if(L=Math.max(8,Math.round(L*j)),V=Math.max(8,Math.round(V*j)),L===S&&V===y)return;S=L,y=V;let q=b?.36:.5;e.setSize(L,V),n.setSize(Math.round(L*q),Math.round(V*q)),s.setSize(L>>1,V>>1),r.forEach((W,Z)=>W.setSize(Math.max(2,L>>Z+1),Math.max(2,V>>Z+1))),c.u.vpx.value.set(1/(L>>1),1/(V>>1)),c.u.asp.value=L/V}function P(L,V,D,j){D.updateMatrixWorld(),h.position.setFromMatrixPosition(D.matrixWorld),u.set(0,0,-1).transformDirection(D.matrixWorld).add(h.position),f.set(0,1,0).transformDirection(D.matrixWorld),h.position.y=2*j-h.position.y,u.y=2*j-u.y,f.y*=-1,h.up.copy(f),h.lookAt(u),h.near=D.near,h.far=D.far,h.updateMatrixWorld();let q=h.projectionMatrix.copy(D.projectionMatrix),W=q.elements;W[8]*=-1,ws.mMat.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(q).multiply(h.matrixWorldInverse),ws.mY.value=j,d.set(u.set(0,1,0),-j-.001).applyMatrix4(h.matrixWorldInverse),p.set(d.normal.x,d.normal.y,d.normal.z,d.constant),v.set((Math.sign(p.x)+W[8])/W[0],(Math.sign(p.y)+W[9])/W[5],-1,(1+W[10])/W[14]),p.multiplyScalar(2/p.dot(v)),W[2]=p.x,W[6]=p.y,W[10]=p.z+1,W[14]=p.w,h.projectionMatrixInverse.copy(q).invert(),m.length=0;for(let st of Cp)st.visible&&(st.visible=!1,m.push(st));let Z=L.shadowMap.autoUpdate;L.shadowMap.autoUpdate=!1,L.setRenderTarget(n),x(L),L.render(V,h),L.shadowMap.autoUpdate=Z;for(let st of m)st.visible=!0}return{target:e,get tier(){return b},set tier(L){b=L,S=0},supported(L){return R??=L.extensions.has("EXT_color_buffer_float")||L.extensions.has("EXT_color_buffer_half_float")},warm(L){for(let[V,D]of[[o,s],[a,s],[l,s],[c,null]])L.setRenderTarget(D),L.compile(V.s,mu);L.setRenderTarget(null)},render(L,V,D,j,q,W,Z,st){let It=performance.now(),Q=It-M;M=It,!st.busy&&Q<90?(E+=Q,++_===75&&(O(E/_),E=_=0)):E=_=0;let vt=L.getPixelRatio();z(W*vt,Z*vt),L.setScissorTest(!1),ws.mOn.value=0,b<3&&st.sun.shadow.map&&(ws.mTex.value=null,P(L,V,D,st.y),ws.mTex.value=n.texture,ws.mOn.value=1,ws.mWet.value=st.wet),L.setRenderTarget(e),x(L),L.render(V,D);let zt=b<1&&st.rays>.001&&st.sun.shadow.map;if(zt){let ht=l.u;ht.sh.value=st.sun.shadow.map.depthTexture,ht.sm.value=st.sun.shadow.matrix,ht.inv.value.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse).invert(),ht.eye.value.setFromMatrixPosition(D.matrixWorld),ht.col.value.copy(st.sun.color).multiplyScalar(st.rays),ht.reach.value=st.reach,ht.y0.value=st.y,ht.fall.value=st.fall,g(L,l,s)}for(let ht=0;ht<t;ht++){let Mt=ht?r[ht-1]:e;o.u.t.value=Mt.texture,o.u.px.value.set(1/Mt.width,1/Mt.height),o.u.cut.value=ht?0:1.05,g(L,o,r[ht])}for(let ht=t-1;ht>0;ht--)a.u.t.value=r[ht].texture,a.u.px.value.set(1/r[ht].width,1/r[ht].height),a.u.k.value=.82,g(L,a,r[ht-1]);c.u.n.value=st.n,c.u.bloom.value=.16+.1*st.n,c.u.rays.value=zt?1:0,c.u.time.value=st.time,L.setRenderTarget(null),L.setScissorTest(!0),L.setScissor(j,q,W,Z-1),L.setViewport(j,q,W,Z),L.render(c.s,mu)}}}var zi=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.i=[]}quad(t,e,n,s=[0,0,1,1],r=null,o=r){let a=this.p.length/3,l=new F().crossVectors(new F(...e),new F(...n)).normalize();for(let[c,h]of[[0,0],[1,0],[1,1],[0,1]]){this.p.push(t[0]+e[0]*c+n[0]*h,t[1]+e[1]*c+n[1]*h,t[2]+e[2]*c+n[2]*h),this.n.push(l.x,l.y,l.z),this.u.push(s[0]+(s[2]-s[0])*c,s[1]+(s[3]-s[1])*h);let u=h?r:o;r&&this.c.push(u.r,u.g,u.b)}this.i.push(a,a+1,a+2,a,a+2,a+3)}box(t,e,n,s,r,o,a,{sides:l=!0,top:c=!0,uv:h=null,ao:u=1}={}){let f=t-s/2,d=n-o/2,p=(m,g)=>h?[0,0,m*h,g*h]:void 0,v=u<1?a.clone().multiplyScalar(u):a;l&&(this.quad([f,e,d+o],[s,0,0],[0,r,0],p(s,r),a,v),this.quad([f+s,e,d+o],[0,0,-o],[0,r,0],p(o,r),a,v),this.quad([f+s,e,d],[-s,0,0],[0,r,0],p(s,r),a,v),this.quad([f,e,d],[0,0,o],[0,r,0],p(o,r),a,v)),c&&this.quad([f,e+r,d+o],[s,0,0],[0,0,-o],p(s,o),a)}mesh(t){let e=new ze,n=(s,r,o)=>e.setAttribute(s,new re(r,o));return n("position",this.p,3),n("normal",this.n,3),n("uv",this.u,2),this.c.length&&n("color",this.c,3),e.setIndex(this.i),Xt(e,t)}};function*Fv(i,t){let r=[...Array(64)].map(()=>t()<.46?.4+t()*.6:0),o=(g,x)=>{for(let S=0;S<8;S++)for(let y=0;y<8;y++)x(g,y*64,S*64,S*8+y)},a=[[[14,12,36,40]],[[2,16,60,30]],[[10,6,18,52],[36,6,18,52]],[[3,3,58,58]]][i],l=(g,x,S,y=0)=>a.forEach(([b,E,_,M])=>g.fillRect(x+b-y,S+E-y,_+y*2,M+y*2)),c=Ae(512,512,g=>{g.fillStyle="#fff",g.fillRect(0,0,512,512),o(g,(x,S,y,b)=>{let E=x.createLinearGradient(0,y,0,y+64),_=40+b*37%30;E.addColorStop(0,`rgb(${_+40},${_+84},${_+122})`),E.addColorStop(1,`rgb(${_},${_+34},${_+66})`),x.fillStyle="rgba(6,47,94,.2)",l(x,S,y,2),x.fillStyle=E,l(x,S,y),x.fillStyle="rgba(235,242,248,.5)";for(let[M,R,A,I]of a)b%3===0&&x.fillRect(S+M,y+R,A,I*(.2+b%5*.09)),i!==2&&x.fillRect(S+M+A/2-1,y+R,2,I);x.fillStyle="rgba(6,47,94,.18)",x.fillRect(S,y+64-3,64,3)})});yield;let h=Ae(512,512,g=>{g.fillStyle="#000",g.fillRect(0,0,512,512),o(g,(x,S,y,b)=>{if(!r[b])return;let E=x.createLinearGradient(0,y,0,y+64),_=`255,${196+b%5*10},${112+b%7*12}`;E.addColorStop(0,`rgba(${_},${r[b]})`),E.addColorStop(1,`rgba(${_},${r[b]*.5})`),x.fillStyle=E,l(x,S,y)})});yield;let u=document.createElement("canvas");u.width=u.height=512;let f=u.getContext("2d",{willReadFrequently:!0});f.fillStyle="#b4b4b4",f.fillRect(0,0,512,512),o(f,(g,x,S)=>{g.fillStyle="#7c7c7c",g.fillRect(x,S+64-3,64,3),g.fillStyle="#fff";for(let[y,b,E,_]of a)g.fillRect(x+y-3,S+b+_,E+6,4);g.fillStyle="#000",l(g,x,S)});let d=f.getImageData(0,0,512,512).data,p=new Float32Array(512*512);for(let g=0;g<512;g++)for(let x=0;x<512;x++)p[(511-g)*512+x]=d[(g*512+x)*4]/255;yield;let v=su(512,p,1.5);yield;let m=qf(512,(g,x,S)=>p[S]<.05?[0,34,150]:[0,200+(Dn(g*.12,x*.12,i)-.5)*60,0]);return c.wrapS=c.wrapT=h.wrapS=h.wrapT=Cn,new He({map:c,emissiveMap:h,emissive:"#fff",emissiveIntensity:0,vertexColors:!0,roughness:1,metalness:1,roughnessMap:m,metalnessMap:m,normalMap:v})}var gu=i=>new cn({uniforms:{c:{value:new Ht(i)},k:{value:0}},transparent:!0,depthWrite:!1,fog:!1,blending:Cr,blendSrc:_s,blendDst:_s,vertexShader:`varying vec3 vN, vE; varying float h; void main(){ vec4 p = vec4( position, 1. ); vec3 n = normal;
    #ifdef USE_INSTANCING
      p = instanceMatrix * p; n = mat3( instanceMatrix ) * n;
    #endif
    p = modelViewMatrix * p; vN = normalMatrix * n; vE = - p.xyz; h = uv.y; gl_Position = projectionMatrix * p; }`,fragmentShader:"uniform vec3 c; uniform float k; varying vec3 vN, vE; varying float h; void main(){ float L = length( vE ), f = pow( abs( dot( normalize( vN ), vE / L ) ), 2.5 ) * pow( max( h, 0. ), 2.2 ) * smoothstep( .05, .5, L ) * exp( - L * .05 ); gl_FragColor = vec4( c * f * k, 0. ); }"});function*Ip(i,t,{NX:e=7,NZ:n=5,reserve:s={},slab:r=!0,skip:o={x:[],z:[]}}={}){let a=$o(i),l=new Qt,c=1.5,h=.62,u=c+h,f=e*u+h,d=n*u+h,p=[];for(let H=0;H<4;H++)p.push(yield*Fv(H,a)),yield;let v=p.map(()=>new zi),m=new zi,g=new zi,x=new zi,S=new zi,y=new zi,b=[...Array(6)].map(()=>new zi),E=H=>new Ht(H),_=E("#ffffff"),M=["#ffffff","#ffffff","#eaf4fb","#fdf3d8","#fbe3ee","#e9f3d3","#d5ebf8"].map(E),R=[K.magenta,K.yellow,K.blue,K.green,"#f58220",K.navy].map(E),A=E("#b9c7d4"),I=E("#dfe8ef"),O=E("#a9cf4a"),z=H=>-f/2+h+c/2+H*u,P=H=>-d/2+h+c/2+H*u,L=_t(f+.3,.34,d+.3,bt("#ffffff",{roughness:.5}),0,-.19,0,.08),V=Xf(),D=Xt(new Re(f,d),Or(new He({color:"#3a4f67",...V,normalScale:new pt(.7,.7)}),{base:.03,gain:.5,puddle:1,blur:2.4}),0,.001,0);Br(D);for(let H=0,ot=D.geometry.attributes.uv;H<ot.count;H++)ot.setXY(H,ot.getX(H)*f/.9,ot.getY(H)*d/.9);D.rotation.x=-Math.PI/2,D.castShadow=!1,l.add(D),r&&l.add(L);let j=E("#f4f7fa");for(let H=0;H<=e;H++)for(let ot=-d/2+.15;ot<d/2;ot+=.42)m.quad([-f/2+h/2+H*u-.015,.004,ot+.2],[.03,0,0],[0,0,-.2],void 0,j);for(let H=0;H<=n;H++)for(let ot=-f/2+.15;ot<f/2;ot+=.42)m.quad([ot,.004,-d/2+h/2+H*u+.015],[.2,0,0],[0,0,-.03],void 0,j);for(let H=1;H<e;H++)for(let ot=1;ot<n;ot++)for(let xt=-2.5;xt<3;xt++)for(let Ct of[-1,1]){let Pt=-f/2+h/2+H*u,w=-d/2+h/2+ot*u,U=Ct*(h/2+.08);m.quad([Pt+xt*.095-.025,.0045,w+U+.055],[.05,0,0],[0,0,-.11],void 0,j),m.quad([Pt+U-.055,.0045,w+xt*.095+.025],[.11,0,0],[0,0,-.05],void 0,j)}let q=[],W=[],Z=[],st=[],It=[],Q=[],vt=[],Tt=[],zt=[],ht=[],Mt={h:0},he=(H,ot,xt)=>{let Ct=a.int(0,5);b[Ct].quad(H,ot,xt)};function qt(H,ot,xt,Ct,Pt){let w=a.int(0,3),U=a.pick(M),Y=.3,G=.05;m.box(H,G,ot,xt,Y,Ct,a.pick(R),{top:!1,uv:2.2,ao:.55});for(let[Bt,gt,Ut,Vt,se]of[[H-xt/2+.05,ot+Ct/2+.004,1,0,xt-.1],[H+xt/2+.004,ot+Ct/2-.05,0,-1,Ct-.1]]){y.quad([Bt,G+.03,gt],[Ut*se,0,Vt*se],[0,.17,0]);let Se=a.pick(R);m.quad([Bt,G+.2,gt+(Ut?.13:0)].map((Zt,be)=>be===0&&!Ut?Zt+.13:Zt),[Ut*se,0,Vt*se],[Ut?0:-.13,.07,Ut?-.13:0],void 0,Se)}v[w].box(H,G+Y,ot,xt,Pt,Ct,U,{top:!1,uv:w===3?.55:.7,ao:.74});let $=G+Y+Pt;m.box(H,$,ot,xt+.04,.05,Ct+.04,U,{uv:2.2});for(let Bt of[-1,1])m.box(H,$+.05,ot+Bt*(Ct/2+.004),xt+.04,.045,.032,U),m.box(H+Bt*(xt/2+.004),$+.05,ot,.032,.045,Ct-.024,U);for(let Bt=0;Bt<Math.min(6,Pt*3);Bt++)a()<.6&&Tt.push([H-xt/2-.028,G+Y+.12+a.int(0,Math.max(0,Math.floor((Pt-.3)/.178)))*.178,ot+a.in(-.38,.38)*Ct]);Pt>Mt.h&&(Mt={h:Pt,x:H,z:ot,w:xt,d:Ct,t:$+.05});let yt=a();if(Pt>.7&&yt<.5){let Bt=xt*.74,gt=Math.min(Pt*.62,Bt*1.3),Ut=a()<.55,Vt=$-.1-gt;if(Ut)he([H-Bt/2,Vt,ot+Ct/2+.02],[Bt,0,0],[0,gt,0]);else{let se=Ct*.74;he([H+xt/2+.02,Vt,ot+se/2],[0,0,-se],[0,gt,0])}}ht.push([H,ot,xt,Ct,$])}function ee(H,ot,xt,Ct,Pt){if(H===Mt.x&&ot===Mt.z)return;let w=Math.abs(H-Mt.x)<1.6&&ot-Mt.z>-.8&&ot-Mt.z<1.9&&Pt+1>Mt.t,U=a();if(U<.34&&!w){let Y=a()<.6,G=Math.min(1.25,(Y?xt:Ct)*1.1),$=G*.5,yt=Pt+.24;for(let Bt of[-.36,.36])m.box(H+(Y?Bt*G:0),Pt,ot+(Y?0:Bt*G),.035,.26,.035,A);Y?(he([H-G/2,yt,ot+.03],[G,0,0],[0,$,0]),m.box(H,yt-.02,ot,G+.05,$+.04,.05,E(K.navy))):(he([H+.03,yt,ot+G/2],[0,0,-G],[0,$,0]),m.box(H,yt-.02,ot,.05,$+.04,G+.05,E(K.navy)))}else U<.8&&(m.box(H+xt*a.in(-.2,.2),Pt+.05,ot+Ct*a.in(-.2,.1),.24,.13,.2,A),m.box(H+xt*.22,Pt+.05,ot-Ct*.22,.16,.1,.16,_)),!w&&Pt>1.5&&zt.push([H+xt*.3,Pt+.05,ot+Ct*.25,a.in(.8,1.3)]),a()<.5&&st.push([H-xt*.25,Pt+.05,ot-Ct*.2])}for(let H=0;H<e;H++)for(let ot=0;ot<n;ot++){yield;let xt=z(H),Ct=P(ot),Pt=(H-(e-1)/2)/e,w=(ot-(n-1)/2)/n,U=Math.exp(-(Pt*Pt*9+(w+.12)*(w+.12)*9)),Y=Dn(H*1.3,ot*1.3,i%991),G=s[H+","+ot],$=G?G==="park":Y<.2&&U<.8;if(($?x:g).box(xt,0,Ct,c,.05,c,$?O:I,{uv:1/.75,ao:.6}),Z.push([xt+c/2-.06,Ct+c/2-.06]),G==="empty"||G==="plaza"){if(G==="plaza"){for(let gt of[-.66,.66])q.push([xt+gt,Ct-.66,.7]);for(let gt=-4;gt<5;gt++)It.push([xt+gt*.12,Ct-.67,a.in(.5,.62)])}continue}if($){for(let gt=0;gt<6;gt++)(a()<.55?q:W).push([xt+a.in(-.6,.6),Ct+a.in(-.6,.6),a.in(.75,1.25)]);g.box(xt,.05,Ct,.6,.022,.6,_,{uv:1/.75}),S.box(xt,.072,Ct,.5,.003,.5,_,{sides:!1,uv:2});for(let gt=0;gt<7;gt++){let Ut=a.in(0,6.283),Vt=a.in(.5,.68);It.push([xt+Math.cos(Ut)*Vt,Ct+Math.sin(Ut)*Vt,a.in(.45,.9)])}for(let gt=0;gt<4;gt++)Q.push([xt+[.4,0,-.4,0][gt],Ct+[0,.4,0,-.4][gt],gt*Math.PI/2+Math.PI/2]);for(let gt=0;gt<(t?60:160);gt++){let Ut=a.in(-.72,.72),Vt=a.in(-.72,.72);Math.max(Math.abs(Ut),Math.abs(Vt))>.34&&vt.push([xt+Ut,Ct+Vt,a.in(.6,1.3)])}continue}let yt=gt=>Math.max(.35,(.35+U*2.9*a.in(.55,1.1))*gt)*(1-ot/n*.42),Bt=a();Bt<.38?qt(xt,Ct,1.24,1.2,yt(1)):Bt<.7?(qt(xt-.33,Ct,.6,1.22,yt(1.1)),qt(xt+.33,Ct,.6,1.22,yt(.72))):(qt(xt-.32,Ct-.32,.6,.6,yt(1.2)),qt(xt+.33,Ct-.32,.58,.6,yt(.8)),qt(xt,Ct+.34,1.24,.54,yt(.5))),a()<.6&&q.push([xt-c/2+.07,Ct+c/2-.07,a.in(.6,.85)])}for(let H of ht)ee(...H);v.forEach((H,ot)=>H.i.length&&l.add(H.mesh(p[ot])));let te=$f();l.add(m.mesh(new He({vertexColors:!0,roughness:.9,roughnessMap:te.roughnessMap,normalMap:te.normalMap,normalScale:new pt(.3,.3),side:Oe,shadowSide:Oe}))),yield,l.add(Br(g.mesh(Or(new He({vertexColors:!0,...Yf()}),{base:.015,gain:.3,puddle:.3,blur:3})))),yield,x.i.length&&l.add(x.mesh(new He({vertexColors:!0,...Zo()})));let N=new He({color:"#4fb4dd",roughness:.12,normalMap:te.normalMap,normalScale:new pt(.25,.25)});if(S.i.length){let H=Br(S.mesh(Or(N,{base:.3,gain:.7,blur:.6,bend:.12})));H.castShadow=!1,l.add(H)}let J=Ae(512,96,(H,ot,xt)=>{let Ct=H.createLinearGradient(0,0,0,xt);Ct.addColorStop(0,"#fff0c8"),Ct.addColorStop(.35,"#e8b765"),Ct.addColorStop(1,"#7a4c22"),H.fillStyle=Ct,H.fillRect(0,0,ot,xt);for(let Pt=0;Pt<26;Pt++){let w=14+Pt*97%38;H.fillStyle=["#5a3216","#8a4a1c","#3a2230","#b06a2a","#24324a"][Pt%5],H.globalAlpha=.8,H.fillRect(Pt*20+3,xt-w,9+Pt*7%8,w)}H.globalAlpha=1,H.fillStyle="#0a1420";for(let Pt=0;Pt<=8;Pt++)H.fillRect(Pt*64-2,0,4,xt);H.fillRect(0,0,ot,4)}),tt=new He({color:"#12263c",roughness:.12,metalness:.3,emissive:"#fff",emissiveMap:J,emissiveIntensity:0});l.add(y.mesh(tt));let at=[];for(let[H,ot]of b.entries()){yield;let xt=hn(1.7,H,H%2?.42:null),Ct=new He({map:xt,emissiveMap:xt,emissive:"#fff",emissiveIntensity:0,roughness:.6});ot.i.length&&l.add(ot.mesh(Ct)),at.push(Ct)}yield;let ut=new we,Ot=new Hn,et=new si,Lt=new Ht,Et=(H,ot,xt,Ct,Pt=0)=>{if(!xt.length)return null;let w=new fs(H,ot,xt.length);return xt.forEach((U,Y)=>{Ct(U,Y),w.setMatrixAt(Y,ut),Pt&&w.setColorAt(Y,Lt.setHSL(0,0,1-Pt*Dn(Y*7.3,1,4)))}),w.castShadow=w.receiveShadow=!0,w.frustumCulled=!1,l.add(w),w},Nt=(H,ot,xt,Ct,Pt=0)=>ut.compose(new F(H,ot,xt),Ot.setFromEuler(et.set(0,Pt,0)),new F(Ct,Ct,Ct)),k=new Qe(.018,.032,.62,6);k.translate(0,.31,0),Et(k,bt("#9a7350",{roughness:.9}),q,(H,ot)=>Nt(H[0],.05,H[1],H[2],ot));let ue=new zi;for(let H=0;H<9;H++){let ot=H/9*6.283,xt=Math.cos(ot),Ct=Math.sin(ot),Pt=0,w=.62;for(let U=0;U<4;U++){let Y=[.05,.1,.085,.045,0][U],G=Pt+.1,$=w+[.05,.005,-.05,-.1][U];ue.quad([xt*Pt-Ct*Y/2,w,Ct*Pt+xt*Y/2],[Ct*Y,0,-xt*Y],[xt*.1,$-w,Ct*.1]),Pt=G,w=$}}let ne=ue.mesh(bt("#fff")).geometry;Et(ne,bt("#5c9a1e",{roughness:.7,side:Oe}),q,(H,ot)=>Nt(H[0],.05,H[1],H[2],ot*1.7),.35);let oe=(H,ot,xt)=>{let Ct=new yo(H,2),Pt=Ct.attributes.position,w=new F;for(let U=0;U<Pt.count;U++)w.fromBufferAttribute(Pt,U).normalize(),w.multiplyScalar(H*(1-xt+xt*2*Dn(w.x*3+7,w.y*3+w.z*4+7,3))),Pt.setXYZ(U,w.x,w.y+ot,w.z);return Ct.computeVertexNormals(),Ct},At=Zo(),le=H=>new He({color:H,...At});Et(oe(.19,.31,.15),le("#86bd2e"),W,(H,ot)=>Nt(H[0],.05,H[1],H[2],ot),.4),Et(oe(.1,.06,.16),le("#6fa829"),It,(H,ot)=>Nt(H[0],.05,H[1],H[2],ot*2.1),.4);let Gt=H=>{H.updateMatrix();let ot=H.geometry.clone().applyMatrix4(H.matrix);return ot.index?ot.toNonIndexed():ot},Yt=H=>kf(H.map(Gt)),C=(H,ot,xt,Ct,Pt,w)=>Xt(new nn(H,ot,xt),null,Ct,Pt,w),T=(H,ot,xt,Ct,Pt)=>{let w=Xt(new Os(H,ot,3),null,xt,ot/2,Ct);return w.rotation.z=Pt,w};Et(Yt([T(.006,.05,0,0,.1),T(.006,.04,.012,.008,-.35),T(.005,.045,-.01,.01,.4),T(.005,.035,.002,-.012,-.1)]),bt("#8fc23a",{roughness:.9}),vt,(H,ot)=>Nt(H[0],.05,H[1],H[2],ot*1.3),.45),Et(Yt([C(.19,.012,.06,0,.05,0),C(.19,.05,.01,0,.085,-.032),C(.012,.05,.055,-.075,.025,0),C(.012,.05,.055,.075,.025,0)]),bt("#a8794c",{roughness:.7}),Q,H=>Nt(H[0],.072,H[1],1,H[2])),yield,Et(Yt([C(.055,.07,.1,0,0,0)]),bt("#e6ebef",{roughness:.5}),Tt,H=>Nt(H[0],H[1],H[2],1),.25),Et(new Qe(.024,.024,.004,14).rotateZ(Math.PI/2).translate(-.029,0,.014),bt("#26323f",{roughness:.8}),Tt,H=>Nt(H[0],H[1],H[2],1)),Et(new Qe(.004,.009,.5,6).translate(0,.25,0),bt("#8b98a6",{roughness:.4,metalness:.7}),zt,H=>Nt(H[0],H[1],H[2],H[3]));let X=new Le({color:"#d3122b"});Et(new Xe(.018,10,8).translate(0,.51,0),X,zt,H=>Nt(H[0],H[1],H[2],H[3]));let dt=new Qe(.02,.025,.2,6);dt.translate(0,.1,0),Et(dt,bt("#9a7350"),W,H=>Nt(H[0],.05,H[1],H[2]));let rt=new Qe(.07,.075,.16,14);rt.translate(0,.08,0),Et(rt,bt("#1d2a38",{roughness:.4}),st,H=>Nt(H[0],H[1],H[2],1));let wt=new Qe(.01,.012,.5,6);wt.translate(0,.25,0),Et(wt,bt("#5b6d80"),Z,H=>Nt(H[0],.05,H[1],1));let Ft=new Le({color:"#dfe6ec"});Et(new Xe(.032,10,8).translate(0,.57,0),Ft,Z,H=>Nt(H[0],.05,H[1],1));let nt=new Le({color:"#ffd98a",transparent:!0,opacity:0,depthWrite:!1,map:Ae(64,64,H=>{let ot=H.createRadialGradient(32,32,0,32,32,32);ot.addColorStop(0,"rgba(255,255,255,.75)"),ot.addColorStop(1,"rgba(255,255,255,0)"),H.fillStyle=ot,H.fillRect(0,0,64,64)})}),ct=Et(new Re(1.1,1.1).rotateX(-Math.PI/2),nt,Z,H=>Nt(H[0],.062,H[1],1));ct.castShadow=ct.receiveShadow=!1;let Dt=gu("#ffcf86"),B=Et(new Qe(.03,.34,.56,20,1,!0).translate(0,.29,0),Dt,Z,H=>Nt(H[0],.05,H[1],1));B.castShadow=B.receiveShadow=!1,yield;let lt=Bi(1.35,{depth:60,halo:"#fff0b8"}),it=St(Math.min(1.3,(Mt.w/2-.05)/.4),Mt);lt.position.set(Mt.x,Mt.t+.55,Mt.z+.05),l.add(lt,it);let ft=gu("#a9cfff"),mt=[-1,1].map(H=>{let ot=new ae(new Qe(.75,.035,7,28,1,!0).translate(0,3.5,0),ft);for(let xt=0,Ct=ot.geometry.attributes.uv;xt<Ct.count;xt++)Ct.setY(xt,1-Ct.getY(xt));return ot.position.set(Mt.x+H*Mt.w*.42,Mt.t+.02,Mt.z-Mt.d*.3),l.add(ot),ot});function St(H,ot){let xt=new Qt;for(let Ct of[-.4,0,.4])xt.add(_t(.03,.7,.03,bt("#5b6d80"),ot.x+Ct*H,ot.t+.3,ot.z,.005));return xt}let $t=[],ge=new Set,Rt=["#ffffff",K.yellow,K.magenta,K.blue,K.green,"#f58220","#ffffff"],jt=bt("#0c1a2c",{roughness:.08,metalness:.4}),de=new Le({color:"#fff7d6"}),kt=new Le({color:"#c0152b"});for(let H=0;H<(t?12:26);H++){let ot=H%3===0,xt=ot?.42:.34,Ct=H%2===0,Pt=Ct?f:d,w=Ct?e:n,U=[...Array((Ct?n:e)+1).keys()].filter(Bt=>!(Ct?o.x:o.z).includes(Bt)),Y,G,$,yt;do Y=a.pick(U),G=a()<.5?1:-1,$=a.int(0,w-1),yt=[Ct,Y,G,$].join();while(ge.has(yt));ge.add(yt),$t.push({m:new we,kind:ot?"van"+H%2:"car",paint:Rt[H%7],alongX:Ct,dir:G,L:Pt,n:w,half:xt/2+.03,s:-Pt/2+h/2+($+.5)*u,v:a.in(.5,.75),sp:.5,c:(Ct?-d:-f)/2+h/2+Y*u})}let Te=[],ke=new tn({color:"#fff",roughness:.35,clearcoat:1,clearcoatRoughness:.08}),Wn=bt("#15181c",{roughness:.85}),aa=bt("#cfd6dc",{roughness:.3,metalness:.8}),Ts=gu("#ffe9bd"),Rc=new Le({color:"#050d18",transparent:!0,opacity:.5,depthWrite:!1,map:nt.map}),ei=(H,ot,xt,{paint:Ct=!1,cast:Pt=!0}={})=>{let w=$t.filter(Y=>Y.kind.startsWith(H));if(!w.length)return;let U=new fs(Yt(ot),xt,w.length);U.castShadow=U.receiveShadow=Pt,U.frustumCulled=!1,Ct&&w.forEach((Y,G)=>U.setColorAt(G,Lt.set(Y.paint))),l.add(U),Te.push([U,w])},Hr=(H,ot,xt,Ct)=>{let Pt=Xt(new Qe(xt,xt,Ct,18),null,H,.042,ot);return Pt.rotation.x=Math.PI/2,Pt},Ri=(H,ot,xt,Ct,Pt,w)=>{let U=Xt(new Re(H,ot),null,xt,Ct,Pt);return U.rotation.y=w,U},kr=(H,ot,xt)=>Xt(new Xe(.014,8,6),null,H,ot,xt),la=(H,ot)=>Xt(new Re(H,ot).rotateX(-Math.PI/2),null,0,.004,0),ca=H=>Xt(new Qe(.13,.018,.8,16,1,!0).translate(0,.4,0).rotateZ(-Math.PI/2-.07),null,H,.1,0);for(let[H,ot,xt,Ct]of[["van",.42,[_t(.302,.2,.188,null,-.05,.15,0,.014),_t(.126,.144,.18,null,.143,.122,0,.025)],[_t(.05,.07,.165,null,.181,.155,0,.01)]],["car",.34,[_t(.34,.1,.17,null,0,.09,0,.035),_t(.15,.012,.13,null,-.02,.204,0,.005)],[_t(.177,.075,.15,null,-.02,.165,0,.03)]]]){ei(H,xt,ke,{paint:!0}),ei(H,Ct,jt);let Pt=[-.3*ot,.3*ot],w=[-.082,.082];ei(H,Pt.flatMap(Y=>w.map(G=>Hr(Y,G,.04,.034))),Wn),ei(H,Pt.flatMap(Y=>w.map(G=>Hr(Y,G*1.03,.022,.034))),aa),yield,ei(H,[-.055,.055].map(Y=>kr(ot/2+(H==="van"?-.002:-.004),.1,Y)),de,{cast:!1}),ei(H,[-.06,.06].map(Y=>C(.008,.022,.03,-ot/2+(H==="van"?.008:.002),.1,Y)),kt,{cast:!1}),ei(H,[la(ot*1.45,.34)],Rc,{cast:!1});let U=ca(ot/2);U.geometry.attributes.uv.array.forEach((Y,G,$)=>{G%2&&($[G]=1-Y)}),ei(H,[U],Ts,{cast:!1})}for(let H of[0,1])ei("van"+H,[Ri(.29,.185,-.05,.15,.0955,0),Ri(.29,.185,-.05,.15,-.0955,Math.PI)],new tn({map:hn(1.9,H*3,.4),roughness:.4,clearcoat:.6}));yield;let Gi=5.5,Gr=2.2,Vr=0,As=$t.map(H=>$t.filter(ot=>ot!==H&&ot.alongX===H.alongX&&ot.dir===H.dir&&ot.c===H.c));function ha(H,ot){Vr+=H;let xt=Vr%(Gi*2),Ct=xt<Gi,Pt=Gi-xt%Gi;$t.forEach((w,U)=>{let Y=1/0,G=1/0;for(let $ of As[U]){let yt=($.s-w.s+w.L)%w.L-$.half;yt<Y&&(Y=yt)}G=Math.max(0,Y-w.half-.1);for(let $=1;$<=w.n;$++){let yt=-w.L/2+h/2+$*u,Bt=yt-h/2-w.half-.03;if(Bt<w.s-1e-6)continue;let gt=yt+h/2+w.half+($===w.n?h:0),Ut=(gt-w.s)/w.v+.5,Vt=yt*w.dir;(w.alongX!==Ct||Pt<Ut||Y<gt-w.s+w.half+.1||ot?.(w.alongX?Vt:w.c,w.alongX?w.c:Vt,Ut))&&(G=Math.min(G,Math.max(0,Bt-w.s)));break}w.sp=Math.min(w.v,w.sp+Gr*H,Math.sqrt(2*Gr*G)),w.s+=Math.min(w.sp*H,G),w.s>=w.L/2&&(w.s-=w.L)})}let ua=new pt(f,d);return{group:l,size:ua,tallest:Mt,drive:ha,glassy:[...p,jt,ke,tt],tick(H,ot,xt,Ct){ha(ot,Ct);for(let Pt of $t){let w=Pt.s*Pt.dir,U=Pt.dir*.14,Y=Kt((Pt.L/2-Math.abs(w))*5);Pt.m.copy(Nt(Pt.alongX?w:Pt.c-U,.005,Pt.alongX?Pt.c+U:w,Math.max(.001,Y),Pt.alongX?Pt.dir>0?0:Math.PI:Pt.dir>0?-Math.PI/2:Math.PI/2))}for(let[Pt,w]of Te)w.forEach((U,Y)=>Pt.setMatrixAt(Y,U.m)),Pt.instanceMatrix.needsUpdate=!0,Pt.material===Ts&&(Pt.visible=xt>.02);B.visible=xt>.02;for(let Pt of mt)Pt.visible=xt>.3;mt.forEach((Pt,w)=>{let U=w?1:-1;Pt.rotation.set(-.22+Math.sin(H*.31+w*2)*.12,0,-U*(.3+Math.sin(H*.23+w)*.22))}),Dt.uniforms.k.value=xt*1.3,Ts.uniforms.k.value=xt,ft.uniforms.k.value=Math.max(0,xt-.3)*.6,de.color.set("#fff7d6").multiplyScalar(1+xt*5),kt.color.set("#c0152b").multiplyScalar(1+xt*4),X.color.set("#d3122b").multiplyScalar(1+xt*7*Math.pow(.5+.5*Math.sin(H*2.6),3)),p.forEach(Pt=>{Pt.emissiveIntensity=xt*2.6}),at.forEach(Pt=>{Pt.emissiveIntensity=xt*.8}),tt.emissiveIntensity=.1+xt*1.3,nt.opacity=xt*.55,Ft.color.set("#dfe6ec").lerp(new Ht("#ffe9b0"),xt).multiplyScalar(1+xt*4),lt.userData.glow(.35+xt*.65,1+xt*1.6)}}}var Lp=[[0,-9,5,11,0,.3,0,9,0,36],[4.6,-5.6,1.75,6.6,-4.24,.95,2.12,2.6,0,36],[8,-4,.8,4.75,-4.2,.88,2.12,2,0,34],[11.4,-2.45,.4,2.12,-2.62,.2,1.2,1,0,36],[14.8,-.42,.24,1.98,-.66,.19,1.2,.9,0,36],[17.6,.02,.4,2.35,0,.5,.73,1.2,0,34],[20,0,.36,1.62,0,.5,.7,1,0,36],[22.4,.1,.27,1.08,-.4,.24,.34,.8,0,42],[24.8,.02,.25,.92,-.43,.23,.34,.7,0,42],[27.2,.08,.27,.12,-.62,.27,-.14,.8,0,42],[29.4,0,.25,-.02,-.64,.26,-.14,.8,0,42],[31.8,-.1,.27,.16,-.12,.2,-.52,.7,0,40],[34,-.02,.22,.04,-.1,.19,-.52,.7,0,40],[36.4,.2,.25,.04,.43,.18,-.46,.7,0,40],[38.6,.27,.2,-.04,.44,.16,-.46,.7,0,40],[41,.17,.28,-.12,.54,.21,-.17,.6,0,38],[43.4,.19,.26,.06,.54,.2,.06,.6,0,38],[45.8,.19,.26,.29,.54,.2,.29,.6,0,38],[48.4,.17,.26,.52,.54,.2,.52,.6,0,38],[50.6,.1,.3,.56,.5,.22,.5,.7,.05,38],[52.8,.04,.84,.22,.04,.4,-.8,1.4,.2,38],[55,.12,1.14,-.08,0,.66,-2.12,1.5,.4,38],[57.2,.22,1,-.62,0,.62,-2.12,1.4,.55,42],[59.4,-.25,.86,-.84,0,.6,-2.12,1.4,.68,46]],na=[["lona",3.6],["viniles",9.6],["letras",16],["display",21.4],["canvas",26],["muebleria",30.6],["gran-formato",35.2],["acrilicos",39.8],["offset",42.3],["copiado",44.7],["promocionales",47.2],["estructuras",54.6]],Ov=61.5,Np=2.5;function Dp(){let i={n:{value:0},t:{value:0}},t=new ae(new Xe(48,32,20),new cn({side:en,depthWrite:!1,fog:!1,uniforms:i,vertexShader:"varying vec3 d; void main(){ d = normalize( position ); gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1. ); }",fragmentShader:`varying vec3 d; uniform float n, t;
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
        gl_FragColor = vec4( pow( max( c, 0. ), vec3( 2.2 ) ) * ( 1. + s * .8 ), 1. ); }`}));return t.renderOrder=-5,t.userData.u=i,t}function*Bv(i){let n=[15.5,19,24],s=new Qt,r=new Ht,o=new Ht("#5f8f3c");for(let a=0;a<3;a++){let l=n[a],c=[],h=[],u=[];for(let d=0;d<=220;d++){let p=d/220*Math.PI*2,v=.55+.45*Math.max(0,-Math.sin(p)),m=(1+a*.9+Ss(Math.cos(p)*3+9,Math.sin(p)*3+a*7,i,5)*(3+a*1.5))*v;for(let g=0;g<=9;g++){let x=g/9,S=l-3*(1-x),y=Math.cos(p)*S,b=Math.sin(p)*S,E=Math.sin(x*Math.PI),_=Ss(y*.9+40,b*.9+40,i+5,4);if(c.push(y,-.3+(m+.3)*x*(.72+.28*x)+(_-.47)*1.5*E*v,b),r.set("#ffffff").lerp(o,Math.min(1,Math.max(0,(_-.42)*4))),h.push(r.r,r.g,r.b),d<220&&g<9){let M=d*10+g;u.push(M,M+1,M+9+1,M+1,M+9+2,M+9+1)}}}let f=new ze;f.setAttribute("position",new re(c,3)),f.setAttribute("color",new re(h,3)),f.setIndex(u),f.computeVertexNormals(),s.add(new ae(f,new bo({color:["#8dbd43","#5a9f4e","#458c78"][a],vertexColors:!0,side:Oe}))),yield}return s}function*zv(){let i=new Qt,t=hi("#f7f9fb"),e=hi(K.navy),n=1.46,s=.6,r=Br(_t(n,.03,n,Or($s().clone(),{base:.1,gain:.55,blur:1.6}),0,.06,0,.006));i.add(r,_t(n,s,.04,t,0,.06+s/2,-n/2+.02,.008),_t(.04,s,n,t,-n/2+.02,.06+s/2,0,.008),_t(.04,s,n,t,n/2-.02,.06+s/2,0,.008)),i.add(_t(n+.06,.23,.07,e,0,.57,n/2,.012),_t(n+.02,.018,.1,bt(K.yellow),0,.452,n/2+.01,.004));for(let h of[-.71,.71])i.add(_t(.05,.42,.05,e,h,.26,n/2,.008));let o=Bi(.34,{depth:70,halo:"#fff0b8"});o.position.set(0,.575,n/2+.037),i.add(o),yield;let a=(h,u,f,d,p,v)=>{let m=Es(h);return m.scale.setScalar(u),m.position.set(f,d,p),m.rotation.y=v,i.add(m),m},l=.077,c=[];for(let h of[["display",.1,-.43,l,.34,.55],["canvas",.125,-.62,l,-.14,Math.PI/2],["muebleria",.115,-.12,l,-.55,0],["gran-formato",.1,.44,l,-.48,-.45]])c.push(a(...h)),yield;for(let[h,u]of[["acrilicos",-.17],["offset",.06],["copiado",.29],["promocionales",.52]])i.add(_t(.206,.08,.2,t,.575,l+.04,u,.006),_t(.212,.008,.207,bt(K.yellow),.575,l+.086,u,.003)),c.push(a(h,.046,.575,l+.092,u,-Math.PI/2+.18)),yield;return{g:i,items:c,logo:o}}function Hv(i){let t=new ri,e=Dp(),n=new ys(i),s=new ae(new oi(40,40).rotateX(-Math.PI/2),new Le({color:"#7d8c99"})),r=new ae(new Xe(2.4,16,12),new Le({color:new Ht(14,12.6,10)}));s.position.y=-1.5,r.position.set(-20,22,25),t.add(e,s,r);let o=n.fromScene(t,.01).texture;return n.dispose(),o}function*Up(i,t){let{onCue:e,still:n,env:s}=t,r=innerWidth<720,o=new ri,a=new dn(36,2,.02,110),l=Math.random()*1e9|0,h=yield*Ip(l,r,{NX:9,NZ:7,reserve:{"4,3":"empty","4,2":"plaza","2,4":"plaza","3,4":"empty","4,4":"empty","2,5":"plaza","1,5":"park","3,5":"park"},slab:!1,skip:{x:[4],z:[4,5]}});o.add(h.group),o.environment=s,o.fog=new oo("#d5edf9",9,27);let u=Xt(new oi(40,48),new He({color:"#9cc64a",roughness:.95}),0,-.03,0);u.rotation.x=-Math.PI/2,u.castShadow=!1;let f=Zo();for(let et of["map","normalMap","roughnessMap"])u.material[et]=f[et].clone(),u.material[et].repeat.set(60,60);yield;let d=Pp(r);if(d.supported(t.renderer)){let et=Hv(t.renderer);for(let Lt of h.glassy)Lt.envMap=et;d.warm(t.renderer)}yield;let p=Dp(),v=new Gs("#fff3df",2.1),m=new Ao("#ffffff","#cfd6dd",.55),g=yield*Bv(l%999),x=g.children.map(et=>et.material.color.clone()),S=new Ht("#1d3f6e");v.castShadow=!0,v.shadow.mapSize.setScalar(r?1024:2048),o.add(u,p,g,v,v.target,m),yield;let y=yield*zv();o.add(y.g);let b=Es("lona");b.scale.setScalar(.45),b.position.set(-4.24,.05,2.12),o.add(b),yield;let E=Es("estructuras");E.scale.setScalar(.33),E.position.set(0,.05,-2.12),o.add(E),yield;let _=Es("viniles");_.scale.setScalar(.115),o.add(_),yield;let M=h.tallest,R=M.x>0?-1:1,A=[...Lp,[62,M.x*.5+R*.8,M.t+1.5,M.z*.5+3.2,M.x,M.t-.1,M.z,4,.85,38],[66,M.x+R*2.4,M.t+2.3,M.z+5.2,M.x,M.t-.25,M.z,5.5,1,38],[70,M.x+R*.9,M.t+1.7,M.z+4.5,M.x,M.t-.05,M.z,5,1,34],[78,-9,5,11,0,.3,0,9,0,36]],I=A[A.length-1][0],O=new Array(9),z=et=>et===Lp.length-1?.12:.8;function P(et){let Lt=0;for(;Lt<A.length-2&&et>=A[Lt+1][0];)Lt++;let Et=A[Lt],Nt=A[Lt+1],k=A[Lt-1]||A[A.length-2],ue=A[Lt+2]||A[1],ne=Nt[0]-Et[0],oe=Lt?Et[0]-k[0]:ne,At=A[Lt+2]?ue[0]-Nt[0]:ne,le=Kt((et-Et[0])/ne),Gt=le*le,Yt=Gt*le;for(let C=1;C<10;C++){let T=(Nt[C]-k[C])/(ne+oe)*ne*z(Lt),X=(ue[C]-Et[C])/(ne+At)*ne*z(Lt+1);O[C-1]=(2*Yt-3*Gt+1)*Et[C]+(Yt-2*Gt+le)*T+(-2*Yt+3*Gt)*Nt[C]+(Yt-Gt)*X}return O}let L=0,V=-2,D=!n,j=null,q=1,W=1,Z=new F,st=new Ht("#d5edf9"),It=new Ht("#f2a08f"),Q=new Ht("#a0628a"),vt=new Ht("#2f4f8c"),Tt=new Ht("#fff3df"),zt=new Ht("#ff9d5c"),ht=new Ht("#86a8f0"),Mt=new Ht("#8a5fa8"),he=new F,qt=new F(-.5,.75,.62).normalize(),ee=new F(-.86,.4,.3).normalize(),te=new F(-.45,.8,.4).normalize(),N={y:0,wet:0,n:0,sun:v,rays:0,reach:1,fall:1,time:0,get busy(){return t.busy}},J={get playing(){return D},toggle(){return D=!D,D},at(et){L=et,tt=!0},seek(et){L=Math.max(0,na[et][1]+1.2),V=-2,tt=!0}},tt=!1,at=et=>Math.abs(et-1.06)<.1,ut=.7,Ot=(et,Lt,Et)=>{if(!at(Lt))return!1;let Nt=6+(et+6.4)/.655;return Nt<22&&((Nt+ut-L)%I+I)%I<Et*Np+ut*2};return n&&(L=6.5),{group:new Qt,size:null,api:J,film:!0,scene:o,cam:a,target:d.supported(t.renderer)?d.target:null,post:d,layout(et,Lt){q=et,W=Lt,a.aspect=et/Lt},update(et){D&&et.vis>.18&&(L=(L+et.dt*Np)%I);let Lt=-1;L<Ov&&na.forEach(([,T],X)=>{L>=T&&(Lt=X)}),Lt!==V&&(V=Lt,e(Lt));let Et=P(L),Nt=Kt(Math.max(Et[7],et.night)),k=Kt((1.5-a.aspect)*.9);a.position.set(Et[0],Et[1],Et[2]),Z.set(Et[3],Et[4],Et[5]),a.position.sub(Z).multiplyScalar(1+k*.28).add(Z),a.position.y=Math.max(.12,a.position.y),a.position.x+=et.mx*.03*Et[6],a.position.y+=et.my*.02*Et[6],a.fov=Et[8]+k*16,a.lookAt(Z),a.aspect>1.3?a.setViewOffset(q,W,-q*.1,-W*.01,q,W):a.setViewOffset(q,W,0,W*.1,q,W);let ue=-6.4+(L-6)*.655;_.visible=L>5.5&&L<21;let ne=L>14&&L<60;for(let T of y.items)T.visible=ne;b.visible=L<22||L>58,E.visible=L<6||L>48,_.position.set(ue,.005,1.2);for(let T of _.userData.wheels)T.rotation.z=-T.userData.side*ue/(.445*.115)*.5;Nt<.5?he.copy(qt).lerp(ee,Nt*2):he.copy(ee).lerp(te,Nt*2-1),he.normalize();let oe=Math.max(.5,Et[6])*1.15,At=v.shadow.mapSize.x/2/oe,le=v.shadow.camera;v.target.position.copy(Z),v.position.copy(Z).addScaledVector(he,12),le.left=le.bottom=-oe,le.right=le.top=oe,le.near=1,le.far=26,le.updateProjectionMatrix(),v.shadow.radius=25*.05*At,v.shadow.normalBias=oe*.004,v.shadow.bias=-4e-4;let Gt=(T,X,dt,rt)=>Nt<.5?T.copy(X).lerp(dt,Nt*2):T.copy(dt).lerp(rt,Nt*2-1);Gt(v.color,Tt,zt,ht),Gt(o.fog.color,st,It,vt),o.fog.color.lerp(Mt,Math.max(0,.55-Math.abs(Nt-.74)*2.2)),v.intensity=2.15-1.25*Nt,m.intensity=.4-.18*Nt,u.material.color.set("#9cc64a").lerp(S,Nt*.8),o.environmentIntensity=.5-.3*Nt;for(let T of h.glassy)T.envMap&&(T.envMapIntensity=1.35-1.15*Nt);g.children.forEach((T,X)=>T.material.color.copy(x[X]).lerp(Q,Math.max(0,.75-Math.abs(Nt-.52)*1.9)).lerp(S,Math.max(0,Nt-.3)*1.1)),p.userData.u.n.value=Nt,p.userData.u.t.value=et.t;let Yt=Z.distanceTo(a.position);if(o.fog.near=7+Yt,o.fog.far=24+Yt,tt){tt=!1;for(let T=0;T<80;T++)h.drive(.05,(X,dt)=>at(dt))}h.tick(et.t,n||!D?0:et.dt,Kt((Nt-.25)*1.5),Ot),y.logo.userData.glow(.55+Nt*.45,1+Nt*1.4);let C=L>15.5&&L<52.4;N.y=C?.075:.001,N.wet=.3+.7*Math.min(1,Nt*1.6),N.n=Nt,N.time=et.t,N.reach=oe*2+Yt,N.fall=C?1.2:.5/oe,N.rays=C?.15:.06+.12*(1-Math.abs(Nt-.5)*2);for(let T of[...y.items,b,E])T.userData.tick?.(et.t,Nt)},render(et,Lt,Et,Nt){let k=Nt-Lt.bottom,ue=et.state.buffers.depth;this.target?d.render(et,o,a,Lt.left,k,Lt.width,Lt.height,N):(et.setScissorTest(!0),et.setScissor(Lt.left,k,Lt.width,Lt.height),et.setViewport(Lt.left,k,Lt.width,Lt.height),et.render(o,a)),ue.setMask(!0),ue.setClear(0),et.clearDepth(),ue.setClear(1),et.setScissorTest(!1),et.setViewport(0,0,Et,Nt)}}}var fe=(i,t=document)=>t.querySelector(i),di=(i,t=document)=>[...t.querySelectorAll(i)],Je=i=>String(i).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Ei=SERVICES,Un=CONFIG,Ti=document.documentElement,ki=Ne,wu=document.body.dataset.page==="home",ia=i=>`${cu}servicios/${i}.html`,wc=i=>{let t=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4;return .2126*t(i[0])+.7152*t(i[1])+.0722*t(i[2])},Fp=i=>[1,3,5].map(t=>parseInt(i.slice(t,t+2),16)/255),xu=(i,t)=>(Math.max(i,t)+.05)/(Math.min(i,t)+.05);function kv(i){let t=wc(Fp(K.navy)),e=Fp(i),n=xu(1,wc(e))>=xu(wc(e),t);for(let s=0;s<30&&xu(n?1:t,wc(e))<4.6;s++)e=e.map(r=>n?r*.97:r+(1-r)*.05);return{bg:"#"+e.map(s=>Math.round(s*255).toString(16).padStart(2,"0")).join(""),ink:n?"#ffffff":K.navy}}function Su(i,t){let e=kv(t);i.id==="servicios"&&Ti.style.setProperty("--svc",e.bg),i.style.setProperty("--c",e.bg),i.style.setProperty("--day-ink",e.ink),i.style.setProperty("--day-inv",e.ink==="#ffffff"?K.navy:"#ffffff");let n=i.nextElementSibling||i.parentElement.tagName==="MAIN"&&fe("footer.foot");n&&n.matches?.("section,footer")&&n.style.setProperty("--prev",e.bg)}if(wu)for(let[i,t,e]of[[typeof TESTIMONIALS>"u"?[]:TESTIMONIALS,"Lo que dicen nuestros clientes.",n=>`<blockquote><p>\u201C${Je(n.text)}\u201D</p><footer>${Je(n.name)}${n.role?", "+Je(n.role):""}</footer></blockquote>`],[typeof CLIENTS>"u"?[]:CLIENTS,"Conf\xEDan en nosotros",n=>n.logo?`<img src="${Je(n.logo)}" alt="${Je(n.name)}" loading="lazy">`:`<strong>${Je(n.name)}</strong>`]])i.length&&fe("#nosotros").insertAdjacentHTML("afterend",`<section class="extra" style="--c:#ffffff"><div class="wrap up"><h2>${t}</h2><div class="extra__g">${i.map(e).join("")}</div></div></section>`);di("section,footer.foot").forEach(i=>{let t=i.style.getPropertyValue("--c");t&&Su(i,t.trim())});var zr=ki?null:new Of({lerp:.12,anchors:!0,prevent:i=>!!i.closest?.("dialog")}),Gv=(i,t={})=>zr?zr.scrollTo(i,t):i.scrollIntoView({block:"center"}),En=.01,Tu=32,Ks=[],Hi={},Gn={x:0,y:0,tx:0,ty:0},Vp=new Ht("#fffaf2"),Vv=new Ht("#c4dcff"),Ie,Ai,wi,Vn,Js,Zs=Ti.dataset.theme==="dark"?1:0,fi=0,Ze=0,sa=1.75;function Wv(){try{Ie=new cc({canvas:fe("#gl"),alpha:!0,antialias:!0,powerPreference:"high-performance"})}catch{return Ti.classList.add("no-gl"),!1}jf(innerWidth<720?10:18),np(Math.min(8,Ie.capabilities.getMaxAnisotropy())),Ie.setClearColor(0,0),Ie.autoClear=!1,Ie.debug.checkShaderErrors=!1,sp(async t=>{await Ac(),Ie.initTexture(t)}),Ie.toneMapping=ai,Ie.shadowMap.enabled=!0,Ie.shadowMap.type=hh,Ai=new ri,wi=new dn(Tu,1,1,120);let i=new ys(Ie);return Ai.environment=i.fromScene(Kf(),.03).texture,i.dispose(),Vn=new Gs(Vp,2.2),Vn.position.set(-5,8,13),Vn.castShadow=!0,Vn.shadow.bias=-.0011,Vn.shadow.normalBias=.035,Js=new ae(new Re(90,60),new So({color:"#03152b",opacity:.3,depthWrite:!1})),Js.material.defines=innerWidth<720?{JP_S:20,JP_B:12}:{JP_S:40,JP_B:18},Js.position.z=-1.5,Js.receiveShadow=!0,Js.renderOrder=-10,Ai.add(Vn,Vn.target,Js),!0}function Op(){let i=Ti.clientWidth,t=innerHeight;if(i===fi&&Ze&&Math.abs(t-Ze)<130&&matchMedia("(pointer: coarse)").matches)return;fi=i,Ze=t,Ie.setPixelRatio(Math.min(devicePixelRatio,sa)),Ie.setSize(fi,Ze),wi.aspect=fi/Ze,wi.position.z=Ze*En/2/Math.tan(Tu*Math.PI/360),wi.far=wi.position.z+40,wi.updateProjectionMatrix();let e=fi*En/2+2,n=Ze*En/2+3,s=Vn.shadow.camera;Object.assign(s,{left:-e,right:e,top:n,bottom:-n,near:1,far:34}),s.updateProjectionMatrix();let r=(fi<720?1280:2048)/2/Math.max(e,n);Vn.shadow.mapSize.set(Math.round(e*2*r),Math.round(n*2*r)),Vn.shadow.radius=33*.15*r,Vn.shadow.map?.dispose(),Vn.shadow.map=null}function yn(i,t,e={}){let n={el:i,def:null,w:0,h:0,live:!1,group:new Qt};return n.build=async()=>{let s=t(i,e);if(s.next){let r;for(;!(r=s.next()).done;)await Eu();s=r.value}n.group.add(s.group),n.group.visible=!1,Ai.add(n.group),n.def=s},n.prep=()=>n.job||=qv(n),Ks.push(n),n}var Ac=()=>new Promise(i=>window.requestIdleCallback?requestIdleCallback(i,{timeout:16}):setTimeout(i,8)),Wp=[],bu=[],ra=!1,Bp=0,qp=!1,Eu=async()=>{performance.now()-Bp>(qp?16:7)&&(await Ac(),Bp=performance.now())};async function _u(i,t=Ai,e=wi,n=null){let s=new Set,r=[],o=[];i.traverse(f=>{f.isMesh&&o.push(f)});let a=f=>{let d=[f.material].flat().filter(p=>!s.has(p));return d.forEach(p=>s.add(p)),d.length};for(let f of o)a(f)&&(await Eu(),Ie.setRenderTarget(n),r.push(Ie.compileAsync(f,e,t)),Ie.setRenderTarget(null));await Promise.race([Promise.all(r),new Promise(f=>setTimeout(f,4e3))]);let l=new Set;i.traverse(f=>{for(let d of[f.material].flat())if(d)for(let p of Object.values(d))p?.isTexture&&p.image?.width&&l.add(p)});for(let f of l)Ie.properties.get(f).__version!==f.version&&(await Eu(),Ie.initTexture(f));if(!Ks.some(f=>f.live))return;s.clear();let c=new Set,h=0,u=()=>new Promise(f=>{Wp.push({set:c,root:i,sc:t,cam:e,rt:n,r:f}),c=new Set,h=0});for(let f of o)c.add(f),h+=a(f),(h>1||c.size>23)&&await u();c.size&&await u()}async function qv(i){await i.build();let t=i.el.getBoundingClientRect();i.w=t.width*En,i.h=t.height*En,i.def.layout?.(i.w,i.h);let{parts:e=[],need:n=0}=i.def;for(let s of e.slice(0,n))await Ac(),s();await(i.def.film?_u(i.def.scene,i.def.scene,i.def.cam,i.def.target):_u(i.group)),i.live=!0;for(let s of e.slice(n))bu.push(async()=>{let r=s();await _u(r)})}function Xv(){let i=Wp.shift();if(!i)return;let t=[],e=[],n=[];for(let s of Ks)s.group.visible&&(e.push(s.group),s.group.visible=!1);for(let s=i.root;s&&s!==Ai;s=s.parent)t.push([s,s.visible,s.frustumCulled]),s.visible=!0;i.root.traverse(s=>{t.push([s,s.visible,s.frustumCulled]),s.visible=!0,s.frustumCulled=!1,s.isMesh&&!i.set.has(s)&&(s.layers.disableAll(),n.push(s))}),i.rt?(Ie.setRenderTarget(i.rt),Ie.render(i.sc,i.cam),Ie.setRenderTarget(null)):(Ie.setScissorTest(!0),Ie.setScissor(0,0,1,1),Ie.render(i.sc,i.cam),Ie.setScissorTest(!1));for(let[s,r,o]of t.reverse())s.visible=r,s.frustumCulled=o;for(let s of n)s.layers.set(0);for(let s of e)s.visible=!0;i.r()}async function Xp(){if(ra)return;ra=!0;let i=t=>{let e=t.el.getBoundingClientRect();return e.top>Ze?e.top-Ze:e.bottom<0?-e.bottom*1.5:0};for(;;){let t=Ks.filter(e=>!e.job).sort((e,n)=>i(e)-i(n))[0];if(!t&&!bu.length)break;qp=!!t&&!i(t),await Ac();try{await(t?t.prep():bu.shift()())}catch(e){console.error(e)}}ra=!1}var ss=null,oa=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});oa.canvas.width=oa.canvas.height=1;var Yv=i=>(oa.fillStyle=i,oa.fillRect(0,0,1,1),[...oa.getImageData(0,0,1,1).data].slice(0,3).map(t=>t/255));function $v(i,t,e){let n=i.getBoundingClientRect();if(ss?.end(),!Ie||ki||!Ze||n.bottom<0||n.top>Ze){Su(i,e);return}let s=getComputedStyle(i).backgroundColor;Su(i,e);let r=getComputedStyle(i).backgroundColor;if(s===r)return;i.style.backgroundColor=s;let o=new ae(new Re(1,1),new cn({depthWrite:!1,depthTest:!1,uniforms:{uP:{value:new Ue},uT:{value:0},uC:{value:new F(...Yv(r))},uS:{value:new pt},uO:{value:new pt},uR:{value:1},uZ:{value:Math.random()*50}},vertexShader:"uniform vec2 uS; uniform vec4 uP; varying vec2 p; void main(){ p = position.xy * uS; gl_Position = vec4( uP.xy + position.xy * uP.zw, 0., 1. ); }",fragmentShader:`uniform float uT, uR, uZ; uniform vec3 uC; uniform vec2 uO; varying vec2 p;
      float h( vec2 v ){ return fract( sin( dot( v, vec2( 127.1, 311.7 ) ) ) * 43758.5453 ); }
      float n( vec2 v ){ vec2 i = floor( v ), f = fract( v ); f = f * f * ( 3. - 2. * f ); return mix( mix( h( i ), h( i + vec2( 1, 0 ) ), f.x ), mix( h( i + vec2( 0, 1 ) ), h( i + 1. ), f.x ), f.y ); }
      void main(){ vec2 d = p - uO; float r = length( d ), e = uT * uR * 1.25; float w = ( n( d * .75 + uZ ) - .5 ) * 2.6 + ( n( d * 2.1 + uZ ) - .5 ) * 1.1; float k = e + w * min( 1., e * .5 ) - r;
        vec2 c = fract( d * 5.5 ) - .5; float drop = smoothstep( .0, .06, clamp( k + 1.5, 0., 1.5 ) * .5 - length( c ) );
        float a = max( smoothstep( 0., .02, k ), drop ); if ( a < .5 ) discard; gl_FragColor = vec4( uC, 1. ); }`}));o.renderOrder=-20,o.frustumCulled=!1,Ai.add(o),ss={m:o,el:i,stage:t,t:0,end(){i.style.backgroundColor="",Ai.remove(o),o.geometry.dispose(),o.material.dispose(),ss=null}}}function Zv(i){if(!ss)return;let{m:t,el:e,stage:n}=ss,s=t.material.uniforms,r=e.getBoundingClientRect(),o=n.getBoundingClientRect(),a=r.left+r.width/2,l=r.top+r.height/2;if(ss.t+=i/.75,ss.t>=1){ss.end();return}s.uP.value.set(a/fi*2-1,1-l/Ze*2,r.width/fi*2,r.height/Ze*2),s.uS.value.set(r.width*En,r.height*En),s.uO.value.set(0,-(o.top+o.height*.55-l)*En),s.uR.value=Math.hypot(fi/2,Ze)*En,s.uT.value=1-Math.pow(1-ss.t,2.2)}var zp=0,vu=0,Hp=0,yu=!1;function Jv(i){let t=i/1e3,e=Math.min(.05,Math.max(.001,t-zp));zp=t,yu&&(yu=!1,sa=Math.max(1,sa-.3),Ie.setPixelRatio(Math.min(devicePixelRatio,sa))),zr?.raf(i),Xv(),Zs=$e(Zs,Ti.dataset.theme==="dark"?1:0,5,e),Gn.x=$e(Gn.x,Gn.tx,4,e),Gn.y=$e(Gn.y,Gn.ty,4,e),Vn.intensity=1.9-.75*Zs,Ai.environmentIntensity=.58-.33*Zs,Vn.color.copy(Vp).lerp(Vv,Zs),Js.material.opacity=.3+.25*Zs,wi.position.x=Gn.x*.5,wi.position.y=Gn.y*.3,wi.lookAt(0,0,0);let n=Gn.tx*fi*En/2,s=Gn.ty*Ze*En/2;Zv(e);let r=null;for(let a of Ks){let l=a.el.getBoundingClientRect(),c=l.width>0&&l.bottom>-Ze*.14&&l.top<Ze*1.14;if(!c||!a.live){a.def&&(a.group.visible=!1),c&&l.top<Ze&&l.bottom>0&&Xp();continue}a.group.visible=!0;let h=l.width*En,u=l.height*En,f=l.top+l.height/2;(Math.abs(h-a.w)>.02||Math.abs(u-a.h)>.02)&&(a.w=h,a.h=u,a.def.layout?.(h,u)),a.def.size&&a.group.scale.setScalar(Math.min(h/a.def.size[0],u/a.def.size[1])),a.group.position.set((l.left+l.width/2-fi/2)*En,-(f-Ze/2)*En,0),a.def.update({t,dt:e,night:Zs,wx:n-a.group.position.x,wy:s-a.group.position.y,mx:Gn.x,my:Gn.y,vis:Kt(1-Math.abs(f-Ze/2)/(Ze*.5+l.height*.3)),p:Kt((Ze-l.top)/(Ze+l.height))}),a.def.film&&l.bottom>0&&l.top<Ze&&(r=[a.def,l])}let o=Ie.state.buffers;o.depth.setMask(!0),o.color.setMask(!0),Ie.clear(),r&&r[0].render(Ie,r[1],fi,Ze),Ie.render(Ai,wi),!ra&&e<.05&&devicePixelRatio>1&&sa>1&&(vu+=e,++Hp===45&&(yu=vu/45>.0195,vu=Hp=0))}function Kv(){di("[data-year]").forEach(o=>{o.textContent=new Date().getFullYear()});let i={facebook:"Facebook",instagram:"Instagram"};fe("[data-social]").innerHTML=Object.entries(SOCIAL).filter(([,o])=>o).map(([o,a])=>`<a class="link" href="${Je(a)}" target="_blank" rel="noopener">${i[o]||Je(o)}</a>`).join("");let t=fe("#burger"),e=fe("#navLinks"),n=o=>{e.classList.toggle("is-open",o),t.setAttribute("aria-expanded",o),t.setAttribute("aria-label",o?"Cerrar men\xFA":"Abrir men\xFA")};t.addEventListener("click",()=>n(!e.classList.contains("is-open"))),e.addEventListener("click",()=>n(!1)),addEventListener("keydown",o=>{o.key==="Escape"&&e.classList.contains("is-open")&&(n(!1),t.focus())});let s=fe("#lamp"),r=()=>s.setAttribute("aria-label",Ti.dataset.theme==="dark"?"Cambiar a modo claro":"Cambiar a modo oscuro");s.addEventListener("click",()=>{Ti.dataset.theme=Ti.dataset.theme==="dark"?"light":"dark",r();try{localStorage.setItem("jp-theme",Ti.dataset.theme)}catch{}}),r()}var kp,Gp=i=>{let t=fe("#toast");t.textContent=i,t.classList.add("is-on"),clearTimeout(kp),kp=setTimeout(()=>t.classList.remove("is-on"),2200)},Tc=(i,t)=>di(`[data-${i}]`).forEach(e=>e.addEventListener("click",()=>t(+e.dataset[i]))),jv={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1],Enter:[0,0]},Mu=(i,t)=>i.addEventListener("keydown",e=>{let n=jv[e.key];n&&e.target===i&&t(n[0],n[1],e.key)!==!1&&e.preventDefault()}),sn=i=>Hi[i]?.def?.api;function Qv(){let i=M=>fe(`[data-scene="${M}"]`),t=innerWidth<720,e=M=>Ei.findIndex(R=>R.id===M);fe("#reprint").addEventListener("click",()=>Hi.hero?.def?.api.reprint());let n=fe("#say"),s=n.textContent.trim();n.innerHTML=`<span class="sr">${Je(s)}</span>`+s.split(/\s+/).map(M=>`<i aria-hidden="true">${Je(M)}</i>`).join(" ");let r=di("i",n),o=()=>{let M=n.getBoundingClientRect(),R=ki?1e3:Kt((innerHeight*.86-M.top)/(M.height+innerHeight*.2))*r.length*1.1;r.forEach((A,I)=>A.classList.toggle("on",I<R))};addEventListener("scroll",o,{passive:!0}),o(),Hi.hero=yn(i("hero"),lp,{lines:t?["Expertos","en lo que","hacemos."]:["Expertos en","lo que hacemos."],zoom:M=>{let R=innerHeight*En/2/Math.tan(Tu*Math.PI/360);return R/(R-M)},onLayout(M){let R=fe("#inicio").style;R.setProperty("--x",M.left*100+"px"),R.setProperty("--y",M.top*100+"px"),R.setProperty("--w",M.width*100+"px");let A=fe("#heroCopy").offsetHeight;return R.setProperty("--need",Math.round(M.top*100+A+250)+"px"),A*En},onFeed(M,R,A){let I=fe("#heroCopy").style;I.transform=M?`translateY(${-M}px)`:"",I.clipPath=M?`inset(${R}px -40px -40px -40px)`:"",fe("#inicio").classList.add("is-live"),fe("#inicio").classList.toggle("is-printed",A)}}),yn(i("ribbon"),cp,{words:["Gran formato","Lonas","Viniles","Canvas","Offset","Letras encajueladas","Estructuras met\xE1licas","Muebler\xEDa","Acr\xEDlicos","Centro de copiado","Display publicitario","Promocionales"]});let a=fe("#servicios"),l=fe("#svcList");l.innerHTML=Ei.map(M=>`<li><a href="${ia(M.id)}" data-id="${M.id}"><strong>${Je(M.title)}</strong><span>${Je(M.sub)}</span></a></li>`).join("");let c=M=>{let R=Ei[M];$v(a,i("ring"),R.color),fe("#svcName").textContent=R.title,fe("#svcSub").textContent=R.sub,di("a",l).forEach((A,I)=>I===M?A.setAttribute("aria-current","true"):A.removeAttribute("aria-current"))};c(0),Hi.ring=yn(i("ring"),up,{services:Ei,onChange:c,onOpen:M=>u(M)}),Tc("ring",M=>sn("ring")?.step(M)),Mu(i("ring"),(M,R,A)=>{if(A==="Enter")u(sn("ring")?.index??0);else if(M)sn("ring")?.step(M);else return!1}),fe("#svcOpen").addEventListener("click",()=>u(Math.max(0,sn("ring")?.index??0))),l.addEventListener("click",M=>{let R=M.target.closest("a");!R||M.ctrlKey||M.metaKey||M.shiftKey||(M.preventDefault(),u(e(R.dataset.id)))}),l.addEventListener("focusin",M=>{let R=M.target.closest("a");R&&sn("ring")?.go(e(R.dataset.id))});let h=fe("#sheet");function u(M){let R=Ei[M],A=i("ring"),I=A.getBoundingClientRect();sn("ring")?.go(M),h.style.setProperty("--tag",R.color),fe("#sheetBody").innerHTML=`<p class="kicker">${Je(R.tag)}</p><h2 id="sheetTitle">${Je(R.title)}</h2>${R.text.map(O=>`<p>${Je(O)}</p>`).join("")}
      <ul>${R.list.map(O=>`<li>${Je(O)}</li>`).join("")}</ul>
      <div class="row"><a class="btn" href="#contacto" data-close>Pedir cotizaci\xF3n</a><a class="btn btn--line" href="${ia(R.id)}">Ver p\xE1gina completa</a></div>
      <img src="${Ko}m-${R.img}.webp" alt="${Je(R.title)}" width="800" height="1245" loading="lazy">`,Gv(A,{offset:innerWidth<820?0:-(innerHeight-64-I.height)/2,duration:.7}),sn("ring")&&(sn("ring").detail=1),h.showModal(),fe("#sheetBody").scrollTop=0}h.addEventListener("close",()=>{sn("ring")&&(sn("ring").detail=0)}),h.addEventListener("click",M=>{let R=h.getBoundingClientRect();(M.target.closest("[data-close]")||M.target===h&&(M.clientX<R.left||M.clientY<R.top))&&h.close()});let f=di("#steps li"),d=0,p=M=>{d=M,f.forEach((R,A)=>{R.classList.toggle("is-on",A===d),fe("button",R).setAttribute("aria-expanded",A===d)})};Hi.process=yn(i("process"),wp,{still:ki,onStep:p}),f.forEach((M,R)=>fe("button",M).addEventListener("click",()=>sn("process")?sn("process").go(R):p(R))),Tc("step",M=>sn("process")?sn("process").step(M):p((d+M+3)%3)),yn(i("honduras"),dp),yn(i("twelve"),fp,{colors:Ei.map(M=>M.color)}),fe("[data-count]").textContent=Ei.length;let v=fe("#sizeW"),m=fe("#sizeH"),g="";Hi.measure=yn(i("measure"),Tp,{still:ki,onSize(M,R,A,I,O,z){let P=[M,R,A,I,O].map(L=>L.toFixed(2)).join();P!==g&&(g=P,v.textContent=M.toFixed(2)+" m",m.textContent=R.toFixed(2)+" m",v.style.transform=`translate(-50%,-50%) translate(${A*100}px,${-I*100-18}px)`,m.style.transform=`translate(-50%,-50%) translate(${O*100-18}px,${-z*100}px) rotate(-90deg)`)}}),Mu(i("measure"),(M,R,A)=>{if(A==="Enter")return!1;sn("measure")?.nudge(M*.1,R*.1)}),Hi.gallery=yn(i("gallery"),pp,{items:GALLERY,onChange(M){let R=GALLERY[M],A=Ei.find(I=>I.id===R.service);fe("#workTitle").textContent=R.title,fe("#workTag").textContent=A?A.title:"",fe("#workLink").href=ia(R.service)}}),Tc("work",M=>sn("gallery")?.step(M)),Mu(i("gallery"),M=>{if(!M)return!1;sn("gallery")?.step(M)}),yn(i("frames"),mp,{images:["lona","letras","canvas","acrilicos","muebleria"].map(M=>`c-${M}.webp`)}),Hi.book=yn(i("book"),gp),Tc("book",M=>sn("book")?.step(M)),fe("#catIdx").innerHTML=[["gran-formato",1],["letras",2],["viniles",2],["muebleria",3],["acrilicos",3],["promocionales",4]].map(([M,R])=>`<li><a class="link" href="${ia(M)}" data-p="${R}">${Je(Ei[e(M)].title)}</a></li>`).join("");for(let M of["pointerover","focusin"])fe("#catIdx").addEventListener(M,R=>{let A=R.target.closest("a");A&&sn("book")?.go(+A.dataset.p)});fe("#catMail").href=`mailto:${Un.email}?subject=${encodeURIComponent("Solicitud del cat\xE1logo 2026")}&body=${encodeURIComponent(`Hola, me gustar\xEDa recibir el cat\xE1logo 2026 de Just Print.

Nombre:
Empresa:
Tel\xE9fono:`)}`,fe("#faqList").innerHTML=FAQS.map(M=>`<details name="faq"><summary>${Je(M.q)}</summary><p>${Je(M.a)}</p></details>`).join(""),fe("[data-tel]").textContent=Un.phoneLabel,fe("[data-mail]").textContent=Un.email,di("[data-tel],[data-tel-btn]").forEach(M=>{M.href=`tel:+${Un.phone}`}),di("[data-mail],[data-mail-btn]").forEach(M=>{M.href=`mailto:${Un.email}`}),fe("[data-address]").textContent=Un.address,fe("[data-hours]").innerHTML=Un.hours.map(Je).join("<br>"),fe("[data-maps]").href=Un.mapsLink||`https://www.google.com/maps/search/?api=1&query=${Un.mapsLat},${Un.mapsLng}`,fe("[data-map]").src=`https://maps.google.com/maps?q=${Un.mapsLat},${Un.mapsLng}&z=16&output=embed&hl=es`,di("[data-copy]").forEach(M=>M.addEventListener("click",async()=>{let R=M.dataset.copy==="tel"?Un.phoneLabel:Un.email;try{await navigator.clipboard.writeText(R),Gp(`Copiado: ${R}`)}catch{Gp("No se pudo copiar")}}));let x=fe("#filmCap"),S=fe("#filmTicks"),y=fe("#filmPause");S.innerHTML=na.map(([M],R)=>`<button type="button" data-i="${R}" aria-label="${Je(Ei[e(M)].title)}"></button>`).join(""),Hi.film=yn(i("film"),Up,{still:ki,get env(){return Ai.environment},get renderer(){return Ie},get busy(){return ra},onCue(M){if(x.classList.toggle("is-on",M>=0),di("button",S).forEach((A,I)=>A.classList.toggle("is-on",I===M)),M<0)return;let R=Ei[e(na[M][0])];x.href=ia(R.id),x.innerHTML=`<strong>${Je(R.title)}</strong><span>${Je(R.sub)}</span>`,x.style.setProperty("--tag",R.color),x.getAnimations().forEach(A=>A.cancel()),ki||x.animate([{transform:"translateY(16px)",opacity:0},{transform:"none",opacity:1}],{duration:320,easing:"cubic-bezier(.22,1,.36,1)"})}}),S.addEventListener("click",M=>{let R=M.target.closest("button");R&&sn("film")?.seek(+R.dataset.i)});let b=M=>{y.classList.toggle("is-paused",M),y.setAttribute("aria-label",M?"Reproducir":"Pausar")};b(ki),y.addEventListener("click",()=>{sn("film")&&b(!sn("film").toggle())}),yn(i("loupe"),_p),yn(i("watch"),vp),yn(i("swatches"),yp),yn(i("ink"),Ap,{still:ki}),yn(i("card"),Mp,{phone:Un.phoneLabel,email:Un.email});let E=di("#navLinks a"),_=new IntersectionObserver(M=>M.forEach(R=>{R.isIntersecting&&E.forEach(A=>A.hash==="#"+R.target.id?A.setAttribute("aria-current","true"):A.removeAttribute("aria-current"))}),{rootMargin:"-45% 0px -50% 0px"});di("main section[id]").forEach(M=>_.observe(M))}(function(){let n="";for(let s=0;s<12;s++){let r=s*26/2,o=26*.74*Math.pow(1-s/12,.8);for(let a of s%2?[26/2]:[0,26])n+=`<circle cx='${a}' cy='${r}' r='${o.toFixed(2)}'/>`}Ti.style.setProperty("--dots",`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='26' height='156'>${n}</svg>`)}")`),Ti.style.setProperty("--dots-h","156px")})();Kv();wu?Qv():document.body.dataset.service&&yn(fe('[data-scene="single"]'),Sp,{id:document.body.dataset.service});yn(fe('[data-scene="sign"]'),xp);if(Wv()){Op(),addEventListener("resize",Op),addEventListener("pointermove",t=>{t.pointerType==="mouse"&&(Gn.tx=t.clientX/innerWidth*2-1,Gn.ty=1-t.clientY/innerHeight*2)});let i=async()=>{await Ks[0].prep(),Ie.setAnimationLoop(Jv),setTimeout(Xp,ki||!wu?100:1200)};Promise.race([Promise.all([document.fonts.load('900 100px "JP Wide"',"Expertos"),document.fonts.load('700 40px "JP Display"',"a")]),new Promise(t=>setTimeout(t,2500))]).then(i,i)}else zr&&requestAnimationFrame(function i(t){zr.raf(t),requestAnimationFrame(i)});window.__jp={apis:Hi,stages:Ks,lenis:zr,get renderer(){return Ie}};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
